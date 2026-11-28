/**
 * 知流 Folio 的本机知识库。
 *
 * 所有数据在一个 JSON 文件里（默认 ~/.dsh/zhiliu-folio/data.json），原子写入；
 * 写入排队，读走内存快照。字段刻意保持薄：能由 agent 补的就让 agent 补，
 * 这里只负责结构、去重、约束与派生统计。
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { randomUUID } from 'node:crypto'

export const VERSION = 1

const ISO = () => new Date().toISOString()
const id = (prefix) => prefix + '_' + randomUUID().slice(0, 12)
const clip = (value, max) => String(value ?? '').trim().slice(0, max)
const list = (value, max = 8, each = 80) =>
  Array.isArray(value) ? value.map((x) => clip(x, each)).filter(Boolean).slice(0, max) : []

const TRACKING = /^(utm_|spm|from|share_|scene|clicktime|enterid|sessionid|ref|referrer)/i

export function normalizeUrl(raw) {
  const text = String(raw ?? '').trim()
  if (!text) return ''
  try {
    const url = new URL(text)
    if (!/^https?:$/.test(url.protocol)) return text
    url.hash = ''
    for (const key of [...url.searchParams.keys()]) {
      if (TRACKING.test(key)) url.searchParams.delete(key)
    }
    return url.toString()
  } catch {
    return text
  }
}

export function platformOf(rawUrl, fallback = '站外') {
  const url = normalizeUrl(rawUrl)
  if (!url) return fallback
  let host = ''
  try { host = new URL(url).hostname.replace(/^www\./, '').toLowerCase() } catch { return fallback }
  const table = [
    [/github\.com$/, 'GitHub'],
    [/x\.com$|twitter\.com$/, 'X'],
    [/mp\.weixin\.qq\.com$/, '公众号'],
    [/xiaohongshu\.com$|xhslink\.com$/, '小红书'],
    [/douyin\.com$|v\.douyin\.com$/, '抖音'],
    [/bilibili\.com$/, 'B站'],
    [/youtube\.com$|youtu\.be$/, 'YouTube'],
    [/zhihu\.com$/, '知乎'],
    [/juejin\.cn$/, '掘金'],
    [/arxiv\.org$/, 'arXiv'],
    [/huggingface\.co$/, 'Hugging Face'],
  ]
  for (const [re, name] of table) if (re.test(host)) return name
  return host
}

export function sourceKindOf(input) {
  if (input.sourceType) return input.sourceType
  if (input.url) return 'link'
  return 'text'
}

export const FORMATS = ['x_thread']
export const FORMAT_LABELS = { x_thread: 'X 串推' }

const emptyData = () => ({
  version: VERSION,
  createdAt: ISO(),
  updatedAt: ISO(),
  persona: null,
  items: [],
  proposals: [],
  deliverables: [],
  evolution: [],
  rewards: [],
  prefs: {
    preferredTags: [],
    preferredPlatforms: [],
    defaultWatchFrequency: 'weekly',
    dailyQuota: 1,
    language: 'zh',
  },
})

export class FolioStore {
  constructor(directory, options = {}) {
    this.directory = directory
    this.file = join(directory, 'data.json')
    this.seed = options.seed !== false
    this.data = null
    this.queue = Promise.resolve()
  }

  async init() {
    if (this.data) return this
    await mkdir(this.directory, { recursive: true })
    let raw = null
    try { raw = await readFile(this.file, 'utf8') } catch {}
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        this.data = this.migrate(parsed)
      } catch {
        // 坏文件不静默覆盖：留一份 .broken 再起新库，用户至少找得回来。
        await writeFile(`${this.file}.broken-${Date.now()}`, raw, 'utf8').catch(() => {})
        this.data = emptyData()
      }
    } else {
      this.data = emptyData()
      if (this.seed) await this.applySeed()
    }
    return this
  }

  migrate(input) {
    const base = emptyData()
    const data = { ...base, ...input }
    data.prefs = { ...base.prefs, ...(input.prefs || {}) }
    for (const key of ['items', 'proposals', 'deliverables', 'evolution', 'rewards'])
      if (!Array.isArray(data[key])) data[key] = []
    // 只做 X：旧版公众号、通讯、口播稿件把正文接回唯一格式，不丢内容。
    for (const row of data.deliverables) {
      row.formats = row.formats && typeof row.formats === 'object' ? row.formats : {}
      if (!FORMATS.includes(row.activeFormat)) row.activeFormat = 'x_thread'
      if (!row.formats.x_thread) {
        const legacy = row.formats.wechat_essay || row.formats.newsletter || row.formats.spoken_script || ''
        if (legacy) row.formats.x_thread = legacy
      }
    }
    for (const row of data.proposals) if (!FORMATS.includes(row.recommendedFormat)) row.recommendedFormat = 'x_thread'
    return data
  }

  /** 串行写入：任何修改都走这里，避免并发写坏文件。 */
  write(mutator) {
    const run = async () => {
      const draft = structuredClone(this.data)
      const result = await mutator(draft)
      draft.updatedAt = ISO()
      await mkdir(dirname(this.file), { recursive: true })
      const tmp = this.file + '.tmp'
      await writeFile(tmp, JSON.stringify(draft), 'utf8')
      await rename(tmp, this.file)
      this.data = draft
      return result
    }
    this.queue = this.queue.then(run, run)
    return this.queue
  }

  snapshot() {
    const d = this.data
    return {
      persona: d.persona,
      items: d.items,
      proposals: d.proposals,
      deliverables: d.deliverables,
      evolution: d.evolution,
      rewards: d.rewards,
      prefs: d.prefs,
      stats: this.stats(d),
    }
  }

  stats(d = this.data) {
    const now = Date.now()
    const day = 24 * 60 * 60 * 1000
    const recent = d.items.filter((x) => now - Date.parse(x.createdAt) < 7 * day)
    const superseded = d.items.filter((x) => x.freshnessStatus === 'superseded').length
    const review = d.items.filter((x) => x.freshnessStatus === 'review_needed').length
    const pendingProposals = d.proposals.filter((x) => x.status === 'pending').length
    const published = d.deliverables.filter((x) => x.status === 'published')
    const views = d.rewards.reduce((sum, r) => sum + (Number(r.views) || 0), 0)
    const leads = d.rewards.reduce((sum, r) => sum + (Number(r.leads) || 0), 0)
    const today = dateKey()
    const deliveredToday = d.proposals.filter((p) => p.dateKey === today && p.status === 'delivered').length
    const minutes = d.deliverables.reduce((sum, x) => sum + (Number(x.humanMinutes) || 0), 0)
    return {
      items: d.items.length,
      recentItems: recent.length,
      superseded,
      review,
      proposals: d.proposals.length,
      pendingProposals,
      deliverables: d.deliverables.length,
      published: published.length,
      views,
      leads,
      deliveredToday,
      dailyQuota: d.prefs.dailyQuota || 1,
      humanMinutes: minutes,
      leverage: minutes > 0 ? Math.round((views + leads * 12) / minutes * 10) / 10 : 0,
    }
  }

  // ---------------------------------------------------------------- items

  findItem(query) {
    const q = String(query ?? '').trim().toLowerCase()
    if (!q) return null
    return this.data.items.find((x) => x.id === query)
      || this.data.items.find((x) => (x.url && normalizeUrl(x.url) === normalizeUrl(query)))
      || this.data.items.find((x) => x.title.toLowerCase() === q)
      || null
  }

  async capture(input = {}) {
    const url = normalizeUrl(input.url)
    const title = clip(input.title, 180)
    const body = clip(input.fullContent || input.text || '', 120000)
    if (!title && !url && !body) throw fail('EMPTY_CAPTURE', '至少要有标题、链接或正文之一。')
    const duplicate = url
      ? this.data.items.find((x) => x.url && normalizeUrl(x.url) === url)
      : null
    if (duplicate) return { item: duplicate, duplicate: true }

    const now = ISO()
    const item = {
      id: id('it'),
      title: title || (url ? platformOf(url) + ' 收录' : body.slice(0, 48) || '未命名素材'),
      url,
      sourceType: sourceKindOf({ url, sourceType: input.sourceType }),
      platform: clip(input.platform, 24) || platformOf(url),
      summary: clip(input.summary, 1200),
      keyTakeaways: list(input.keyTakeaways, 6, 160),
      fullContent: body,
      tags: list(input.tags, 8, 24),
      readStatus: input.readStatus === 'absorbed' ? 'absorbed' : 'later',
      freshnessStatus: 'current',
      freshnessNote: '',
      supersededById: null,
      supersedesId: null,
      coverImage: clip(input.coverImage, 1000),
      metrics: sanitizeMetrics(input.metrics),
      metricHistory: [],
      watchFrequency: ['none', 'daily', 'weekly', 'monthly'].includes(input.watchFrequency)
        ? input.watchFrequency
        : this.data.prefs.defaultWatchFrequency || 'weekly',
      isPinned: false,
      example: false,
      createdAt: now,
      updatedAt: now,
    }
    if (item.metrics && Object.keys(item.metrics).length) {
      item.metricHistory.push({ recordedAt: now, ...pickNumbers(item.metrics) })
    }
    await this.write((d) => { d.items.unshift(item) })
    return { item, duplicate: false }
  }

  async updateItem(itemId, patch = {}) {
    const allowed = ['title', 'summary', 'keyTakeaways', 'fullContent', 'tags', 'readStatus', 'freshnessStatus',
      'freshnessNote', 'watchFrequency', 'isPinned', 'coverImage', 'platform', 'metrics']
    const find = (d) => {
      const item = d.items.find((x) => x.id === itemId)
      if (!item) throw fail('NOT_FOUND', '资料库里没有这一条。')
      return item
    }
    return this.write((d) => {
      const item = find(d)
      for (const key of allowed) {
        if (patch[key] === undefined) continue
        if (key === 'keyTakeaways') item[key] = list(patch[key], 8, 200)
        else if (key === 'tags') item[key] = list(patch[key], 10, 24)
        else if (key === 'fullContent') item[key] = clip(patch[key], 120000)
        else if (key === 'summary') item[key] = clip(patch[key], 2000)
        else if (key === 'title') item[key] = clip(patch[key], 180)
        else if (key === 'isPinned') item[key] = Boolean(patch[key])
        else if (key === 'freshnessStatus') {
          if (!['current', 'review_needed', 'superseded'].includes(patch[key])) throw fail('INVALID_INPUT', 'freshnessStatus 不认识。')
          item[key] = patch[key]
        } else if (key === 'readStatus') {
          if (!['later', 'absorbed'].includes(patch[key])) throw fail('INVALID_INPUT', 'readStatus 不认识。')
          item[key] = patch[key]
        } else if (key === 'watchFrequency') {
          if (!['none', 'daily', 'weekly', 'monthly'].includes(patch[key])) throw fail('INVALID_INPUT', 'watchFrequency 不认识。')
          item[key] = patch[key]
        } else if (key === 'metrics') item[key] = { ...(item.metrics || {}), ...sanitizeMetrics(patch[key]) }
        else item[key] = clip(patch[key], 2000)
      }
      item.updatedAt = ISO()
      if (patch.metrics) {
        const now = ISO()
        item.metrics.lastCheckedAt = now
        item.metricHistory.push({ recordedAt: now, ...pickNumbers(patch.metrics) })
      }
      return item
    })
  }

  async removeItem(itemId) {
    return this.write((d) => {
      const index = d.items.findIndex((x) => x.id === itemId)
      if (index < 0) throw fail('NOT_FOUND', '资料库里没有这一条。')
      const [item] = d.items.splice(index, 1)
      d.evolution = d.evolution.filter((x) => x.oldItemId !== itemId && x.newItemId !== itemId)
      return { removed: item.id }
    })
  }

  search(input = {}) {
    const q = String(input.query ?? '').trim().toLowerCase()
    const tags = list(input.tags, 6, 24).map((x) => x.toLowerCase())
    let rows = this.data.items
    if (input.freshnessStatus) rows = rows.filter((x) => x.freshnessStatus === input.freshnessStatus)
    if (input.readStatus) rows = rows.filter((x) => x.readStatus === input.readStatus)
    if (input.platform) rows = rows.filter((x) => x.platform === input.platform)
    if (tags.length) rows = rows.filter((x) => tags.every((t) => x.tags.some((y) => y.toLowerCase() === t)))
    if (q) {
      rows = rows.filter((x) =>
        x.title.toLowerCase().includes(q)
        || x.summary.toLowerCase().includes(q)
        || x.platform.toLowerCase().includes(q)
        || x.tags.some((t) => t.toLowerCase().includes(q)))
    }
    const limit = Math.max(1, Math.min(50, Number(input.limit) || 20))
    return rows.slice(0, limit).map((x) => ({
      id: x.id,
      title: x.title,
      platform: x.platform,
      url: x.url,
      tags: x.tags,
      summary: x.summary.slice(0, 240),
      freshnessStatus: x.freshnessStatus,
      readStatus: x.readStatus,
      createdAt: x.createdAt,
      pinned: x.isPinned,
    }))
  }

  // ------------------------------------------------------------- evolution

  async evolve(input = {}) {
    const action = input.action || 'propose'
    if (action === 'propose') {
      const oldItem = this.data.items.find((x) => x.id === input.oldItemId)
      if (!oldItem) throw fail('NOT_FOUND', '找不到要被替代的资料。')
      const newItem = input.newItemId ? this.data.items.find((x) => x.id === input.newItemId) : null
      if (input.newItemId && !newItem) throw fail('NOT_FOUND', '找不到新的资料。')
      const entry = {
        id: id('ev'),
        oldItemId: oldItem.id,
        newItemId: newItem?.id || null,
        oldTitle: oldItem.title,
        newTitle: newItem?.title || null,
        reason: clip(input.reason, 600),
        status: 'proposed',
        createdAt: ISO(),
        updatedAt: ISO(),
      }
      if (!entry.reason) throw fail('INVALID_INPUT', '要说清为什么这条知识过时了。')
      await this.write((d) => {
        d.evolution.unshift(entry)
        const item = d.items.find((x) => x.id === oldItem.id)
        if (item && item.freshnessStatus === 'current') item.freshnessStatus = 'review_needed'
      })
      return entry
    }
    if (action === 'accept' || action === 'dismiss') {
      const log = this.data.evolution.find((x) => x.id === input.id)
      if (!log) throw fail('NOT_FOUND', '找不到这条演进记录。')
      return this.write((d) => {
        const entry = d.evolution.find((x) => x.id === log.id)
        entry.status = action === 'accept' ? 'accepted' : 'dismissed'
        entry.updatedAt = ISO()
        const old = d.items.find((x) => x.id === entry.oldItemId)
        if (old) {
          if (action === 'accept') {
            old.freshnessStatus = 'superseded'
            old.supersededById = entry.newItemId
            old.freshnessNote = entry.reason
          } else if (old.freshnessStatus === 'review_needed') {
            old.freshnessStatus = 'current'
          }
          old.updatedAt = ISO()
        }
        if (action === 'accept' && entry.newItemId) {
          const fresh = d.items.find((x) => x.id === entry.newItemId)
          if (fresh) {
            fresh.supersedesId = entry.oldItemId
            fresh.freshnessStatus = 'current'
            fresh.updatedAt = ISO()
          }
        }
        return entry
      })
    }
    throw fail('INVALID_INPUT', 'action 要写 propose、accept 或 dismiss。')
  }

  // ------------------------------------------------------------- proposals

  async saveProposals(input = {}) {
    const rows = Array.isArray(input.proposals) ? input.proposals : []
    if (!rows.length) throw fail('EMPTY_PROPOSALS', '至少给一条选题。')
    if (rows.length > 3) throw fail('TOO_MANY_PROPOSALS', '一天最多三条选题。')
    const day = input.dateKey || dateKey()
    const created = []
    await this.write((d) => {
      const today = d.proposals.filter((p) => p.dateKey === day && p.status === 'pending')
      if (today.length + rows.length > 3) throw fail('DECK_FULL', `今天已经有 ${today.length} 条待定选题，一天最多三条。`)
      for (const row of rows) {
        const title = clip(row.title, 120)
        if (!title) throw fail('INVALID_INPUT', '选题标题不能为空。')
        const signals = list(row.signalItemIds, 6, 40)
        for (const sid of signals)
          if (!d.items.some((x) => x.id === sid)) throw fail('NOT_FOUND', `signalItemIds 里的 ${sid} 不在资料库。`)
        const proposal = {
          id: id('pp'),
          dateKey: day,
          category: row.category === 'exploration_buffer' ? 'exploration_buffer' : 'core_high_roi',
          title,
          sharpAngle: clip(row.sharpAngle, 600),
          whyNow: clip(row.whyNow, 600),
          obsolescenceContrast: clip(row.obsolescenceContrast, 400),
          recommendedFormat: FORMATS.includes(row.recommendedFormat) ? row.recommendedFormat : 'x_thread',
          expectedResonance: clip(row.expectedResonance, 400),
          estimatedHumanMinutes: Math.max(5, Math.min(600, Number(row.estimatedHumanMinutes) || 40)),
          signalItemIds: signals,
          sourceUrl: normalizeUrl(row.sourceUrl),
          deepReadHighlights: list(row.deepReadHighlights, 4, 200),
          status: 'pending',
          userOpinion: '',
          rejectionReason: '',
          deliverableId: null,
          createdAt: ISO(),
        }
        if (!proposal.sharpAngle) throw fail('INVALID_INPUT', '每条选题都要写清切入角度（sharpAngle）。')
        d.proposals.unshift(proposal)
        created.push(proposal)
      }
    })
    return { dateKey: day, proposals: created, count: created.length }
  }

  async proposalAction(input = {}) {
    const proposal = this.data.proposals.find((x) => x.id === input.id)
    if (!proposal) throw fail('NOT_FOUND', '找不到这条选题。')
    return this.write((d) => {
      const row = d.proposals.find((x) => x.id === proposal.id)
      const action = input.action
      if (action === 'reject') {
        row.status = 'rejected'
        row.rejectionReason = clip(input.reason, 120) || 'too_generic'
      } else if (action === 'approve') {
        row.status = 'approved'
      } else if (action === 'deliver') {
        row.status = 'delivered'
        row.deliverableId = input.deliverableId || row.deliverableId
      } else if (action === 'opinion') {
        row.userOpinion = clip(input.opinion, 1000)
      } else if (action === 'remove') {
        d.proposals = d.proposals.filter((x) => x.id !== row.id)
      } else {
        throw fail('INVALID_INPUT', 'action 要写 approve、reject、deliver、opinion 或 remove。')
      }
      return row
    })
  }

  // ----------------------------------------------------------- deliverables

  async saveDeliverable(input = {}) {
    const title = clip(input.title, 160)
    if (!title) throw fail('INVALID_INPUT', '成稿需要标题。')
    const formats = input.formats && typeof input.formats === 'object' ? input.formats : {}
    const body = clip(input.body || formats[input.activeFormat] || '', 60000)
    const activeFormat = FORMATS.includes(input.activeFormat) ? input.activeFormat : 'x_thread'
    const proposal = input.proposalId ? this.data.proposals.find((x) => x.id === input.proposalId) : null
    if (input.proposalId && !proposal) throw fail('NOT_FOUND', '找不到对应的选题。')
    let deliverable
    if (input.id) {
      deliverable = this.data.deliverables.find((x) => x.id === input.id)
      if (!deliverable) throw fail('NOT_FOUND', '找不到这篇成稿。')
    }
    const now = ISO()
    if (deliverable) {
      return this.write((d) => {
        const row = d.deliverables.find((x) => x.id === deliverable.id)
        row.title = title
        row.activeFormat = activeFormat
        if (body) row.formats[activeFormat] = body
        for (const key of FORMATS) if (typeof formats[key] === 'string' && formats[key].trim()) row.formats[key] = clip(formats[key], 60000)
        if (Array.isArray(input.hooks)) row.hooks = sanitizeHooks(input.hooks)
        if (input.selectedHookId) row.selectedHookId = input.selectedHookId
        if (Array.isArray(input.factAnchors)) row.factAnchors = sanitizeAnchors(input.factAnchors)
        if (input.status === 'published') row.status = 'published'
        row.updatedAt = now
        return row
      })
    }
    deliverable = {
      id: id('dl'),
      proposalId: proposal?.id || null,
      title,
      category: proposal?.category || 'core_high_roi',
      activeFormat,
      formats: Object.fromEntries(FORMATS.map((k) => [k, clip(formats[k] || (k === activeFormat ? body : ''), 60000)])),
      hooks: sanitizeHooks(input.hooks),
      selectedHookId: input.selectedHookId || '',
      factAnchors: sanitizeAnchors(input.factAnchors),
      humanMinutes: Math.max(0, Number(input.humanMinutes) || 0),
      userOpinion: clip(input.userOpinion, 1000),
      polishHistory: [],
      status: 'ready',
      publishedChannel: '',
      publishedUrl: '',
      publishedAt: '',
      createdAt: now,
      updatedAt: now,
    }
    if (!deliverable.selectedHookId && deliverable.hooks[0]) deliverable.selectedHookId = deliverable.hooks[0].id
    await this.write((d) => {
      d.deliverables.unshift(deliverable)
      if (proposal) {
        const row = d.proposals.find((x) => x.id === proposal.id)
        if (row) { row.status = 'delivered'; row.deliverableId = deliverable.id }
      }
    })
    return deliverable
  }

  async updateDeliverable(input = {}) {
    const row = this.data.deliverables.find((x) => x.id === input.id)
    if (!row) throw fail('NOT_FOUND', '找不到这篇成稿。')
    return this.write((d) => {
      const item = d.deliverables.find((x) => x.id === row.id)
      if (typeof input.body === 'string' && input.body.trim())
        item.formats[FORMATS.includes(input.activeFormat) ? input.activeFormat : 'x_thread'] = clip(input.body, 60000)
      if (FORMATS.includes(input.activeFormat)) item.activeFormat = input.activeFormat
      if (input.selectedHookId) item.selectedHookId = input.selectedHookId
      if (input.status === 'published') {
        item.status = 'published'
        item.publishedChannel = clip(input.publishedChannel, 80)
        item.publishedUrl = normalizeUrl(input.publishedUrl)
        item.publishedAt = ISO()
      }
      if (typeof input.note === 'string') item.polishHistory.unshift({ note: clip(input.note, 300), appliedAt: ISO() })
      item.updatedAt = ISO()
      return item
    })
  }

  async addReward(input = {}) {
    const deliverable = this.data.deliverables.find((x) => x.id === input.deliverableId)
    if (!deliverable) throw fail('NOT_FOUND', '先有这篇成稿才能记录数据。')
    const reward = {
      id: id('rw'),
      deliverableId: deliverable.id,
      deliverableTitle: deliverable.title,
      channel: clip(input.channel, 80) || deliverable.publishedChannel || '未注明渠道',
      views: Math.max(0, Number(input.views) || 0),
      engagements: Math.max(0, Number(input.engagements) || 0),
      newFollowers: Math.max(0, Number(input.newFollowers) || 0),
      leads: Math.max(0, Number(input.leads) || 0),
      note: clip(input.note, 300),
      loggedAt: ISO(),
    }
    await this.write((d) => { d.rewards.unshift(reward) })
    return reward
  }

  async savePersona(input = {}) {
    const now = ISO()
    const persona = {
      displayName: clip(input.displayName, 60),
      niche: clip(input.niche, 120),
      audience: clip(input.audience, 240),
      monetizationGoal: clip(input.monetizationGoal, 240),
      toneDna: list(input.toneDna, 8, 40),
      coreThemes: list(input.coreThemes, 10, 60),
      tasteAvoidances: list(input.tasteAvoidances, 10, 80),
      updatedAt: now,
    }
    if (!persona.displayName) throw fail('INVALID_INPUT', '先写一下你的名字或笔名。')
    await this.write((d) => { d.persona = persona })
    return persona
  }

  async savePrefs(input = {}) {
    return this.write((d) => {
      if (Array.isArray(input.preferredTags)) d.prefs.preferredTags = list(input.preferredTags, 12, 24)
      if (Array.isArray(input.preferredPlatforms)) d.prefs.preferredPlatforms = list(input.preferredPlatforms, 12, 24)
      if (['none', 'daily', 'weekly', 'monthly'].includes(input.defaultWatchFrequency))
        d.prefs.defaultWatchFrequency = input.defaultWatchFrequency
      if (Number.isFinite(Number(input.dailyQuota))) d.prefs.dailyQuota = Math.max(0, Math.min(3, Number(input.dailyQuota)))
      if (input.language === 'en' || input.language === 'zh') d.prefs.language = input.language
      return d.prefs
    })
  }

  async clearExample() {
    return this.write((d) => {
      const gone = new Set(d.items.filter((x) => x.example).map((x) => x.id))
      d.items = d.items.filter((x) => !x.example)
      d.proposals = d.proposals.filter((x) => !x.example)
      d.deliverables = d.deliverables.filter((x) => !x.example)
      d.rewards = d.rewards.filter((x) => !x.example)
      d.evolution = d.evolution.filter((x) => !x.example && !gone.has(x.oldItemId) && !gone.has(x.newItemId))
      if (d.persona?.example) d.persona = null
      return { removed: gone.size }
    })
  }

  async applySeed() {
    const { buildSeed } = await import('./seed.js')
    const seed = buildSeed()
    await this.write((d) => {
      d.items = seed.items
      d.proposals = seed.proposals
      d.deliverables = seed.deliverables
      d.persona = seed.persona
      d.evolution = []
      d.rewards = []
    })
  }
}

function sanitizeMetrics(raw) {
  if (!raw || typeof raw !== 'object') return {}
  const out = {}
  for (const key of ['stars', 'forks', 'openIssues', 'likes', 'views', 'bookmarks']) {
    const n = Number(raw[key])
    if (Number.isFinite(n) && n >= 0) out[key] = Math.round(n)
  }
  if (typeof raw.repoFullName === 'string') out.repoFullName = clip(raw.repoFullName, 120)
  if (typeof raw.language === 'string') out.language = clip(raw.language, 40)
  if (typeof raw.pushedAt === 'string') out.pushedAt = clip(raw.pushedAt, 40)
  return out
}

function pickNumbers(metrics) {
  const out = {}
  for (const key of ['stars', 'forks', 'openIssues', 'likes', 'views', 'bookmarks']) {
    if (Number.isFinite(Number(metrics[key]))) out[key] = Number(metrics[key])
  }
  return out
}

function sanitizeHooks(raw) {
  if (!Array.isArray(raw)) return []
  return raw.slice(0, 4).map((h, index) => ({
    id: h?.id ? clip(h.id, 40) : `hk_${index + 1}`,
    style: ['contrarian', 'data_shock', 'story_open'].includes(h?.style) ? h.style : 'contrarian',
    label: clip(h?.label, 40) || ['反常识', '数据冲击', '故事开场'][index] || '开头',
    text: clip(h?.text, 300),
  })).filter((h) => h.text)
}

function sanitizeAnchors(raw) {
  if (!Array.isArray(raw)) return []
  return raw.slice(0, 8).map((a, i) => ({
    index: i + 1,
    claim: clip(a?.claim, 300),
    sourceTitle: clip(a?.sourceTitle, 160),
    sourceItemId: clip(a?.sourceItemId, 40),
    sourceUrl: normalizeUrl(a?.sourceUrl),
  })).filter((a) => a.claim)
}

export function dateKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export class FolioError extends Error {
  constructor(code, message) { super(message); this.code = code }
}
export function fail(code, message) { return new FolioError(code, message) }
