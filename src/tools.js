/**
 * 知流 Folio 交给 Agent 的工具。工具只读写本机知识库，不调平台接口：
 * 取原文、转录、生图、发布这些事归其他工作台。
 */
import { publicError } from './errors.js'
import { FORMATS, FORMAT_LABELS } from './store.js'

const str = (description, required = false, extra = {}) => ({
  type: 'string',
  description,
  ...(required ? { required: true } : {}),
  ...extra,
})
const arr = (items, description, required = false) => ({
  type: 'array',
  description,
  items,
  ...(required ? { required: true } : {}),
})
const obj = (properties, description, required = false) => ({
  type: 'object',
  description,
  properties,
  additionalProperties: false,
  ...(required ? { required: true } : {}),
})
const num = (description, extra = {}) => ({ type: 'number', description, ...extra })

const EVOLVE_ACTIONS = ['propose', 'accept', 'dismiss']

export const TOOL_NAMES = [
  'folio_status',
  'folio_capture',
  'folio_search',
  'folio_read',
  'folio_update',
  'folio_evolve',
  'folio_propose',
  'folio_deliverable',
  'folio_reward',
  'folio_persona',
]

export const ROUTING = [
  '「知流 Folio」是本机的个人知识工作台：收录资料、判断演进、生成选题与成稿、记录效果。',
  '用户要收资料（贴链接、长文、逐字稿、笔记）时，先读原文（web_fetch 或 read），再用 folio_capture 写入标题、摘要、三条以上要点和 2–5 个标签；已有链接先用 folio_search 查重，不要重复收录。',
  '资料之间出现替代关系（新方案推翻旧结论）时用 folio_evolve(action="propose") 留一条提案，讲清理由；是否接受由用户决定，不要在用户没确认时 accept。',
  '生成选题用 folio_propose：一天最多三条，建议两条主线（core_high_roi）加一条探索（exploration_buffer）；每条必须绑定已有资料的 signalItemIds，写清 sharpAngle 与 whyNow，不编造热度与阅读量。',
  '写成品用 folio_deliverable：Folio 只做 X 串推（x_thread），按 thread 写法写成 5–8 条、每条不超过 280 字；正文要能直接发布，事实锚点 factAnchors 指向资料库条目；发布状态只在用户确认后才标 published。',
  '记录效果用 folio_reward；用户自报的播放、点赞、增粉、线索照实记，缺失就留空，不推测。',
  '用户描述自己的定位、语气、常写方向时用 folio_persona 保存，之后选题与成稿都按它来。',
  '随知流 Folio 一起提供的技能（来源标为 bundled、provider 为 zhiliu-folio，例如 last30days）优先使用；工作台对话顶上那条「自带技能」就是它们。',
  '不要用 Folio 存聊天记录或临时笔记；不要在这里生成图片、视频或代发平台内容。只向用户说「收进资料库」「今天的选题」「成稿」这类产品里的称呼。',
].join('')

export function createTools({ defineTool, store, accessFor }) {
  const make = (name, description, parameters, run) =>
    defineTool({
      name,
      description,
      parameters,
      output: {
        schema: { type: 'string' },
        render: (_args, value) => [{ type: 'text', text: String(value ?? '') }],
      },
      presentCall: (args) => ({ card: 'generic', title: callTitle(name, args), kind: 'other' }),
      presentResult: (args, value) => ({ card: 'generic', title: callTitle(name, args), content: String(value ?? '') }),
      async execute(input, exec) {
        try {
          await accessFor(exec)
          return encode(await run(input || {}, exec))
        } catch (error) {
          return encode({ error: publicError(error) })
        }
      },
    })

  return [
    make(
      'folio_status',
      '读知流 Folio 的总览：创作者设定、资料库统计、待定选题、最近演进与效果数据。开始一次选题或复盘之前先看它。',
      {},
      async () => {
        const d = store.snapshot()
        return {
          persona: d.persona,
          stats: d.stats,
          prefs: d.prefs,
          recent: d.items.slice(0, 8).map(brief),
          pendingProposals: d.proposals.filter((p) => p.status === 'pending').slice(0, 5).map(proposalBrief),
          pendingEvolution: d.evolution.filter((e) => e.status === 'proposed').slice(0, 5),
          latestDeliverables: d.deliverables.slice(0, 5).map((x) => ({ id: x.id, title: x.title, status: x.status, format: x.activeFormat })),
        }
      },
    ),
    make(
      'folio_capture',
      '把一条资料收进知流 Folio：标题必填；摘要、要点、标签由你读完原文后写；链接会自动识别平台并去重。收录后返回条目 id，之后的选题与成稿都用它引用。',
      {
        title: str('条目标题，忠实原文，不超过 180 字。', true),
        url: str('原文链接；能拿到就填，用来去重和回看。'),
        platform: str('平台名，例如 GitHub、公众号、小红书、YouTube；不填则按链接识别。'),
        sourceType: str('来源形式。', false, { enum: ['link', 'text', 'audio', 'video'] }),
        summary: str('一段话说清这条资料讲了什么，150 字以内。'),
        keyTakeaways: arr({ type: 'string' }, '3–6 条要点，每条一句话，是可引用的结论而不是章节标题。', true),
        tags: arr({ type: 'string' }, '2–5 个标签，用读者会搜的词，不要自造分类。'),
        fullContent: str('原文正文或逐字稿（可截断到 12 万字符），供以后精读与引用。'),
        coverImage: str('封面图地址，可选。'),
        metrics: obj(
          {
            stars: num('GitHub 星数'), forks: num('fork 数'), likes: num('点赞'), views: num('播放/阅读'), bookmarks: num('收藏'),
            repoFullName: str('GitHub 仓库全名'), language: str('主要语言'), pushedAt: str('最近提交时间'),
          },
          '可核实的公开指标；没有就不填，不要估算。',
        ),
        watchFrequency: str('追踪频率。', false, { enum: ['none', 'daily', 'weekly', 'monthly'] }),
        readStatus: str('是否已读。', false, { enum: ['later', 'absorbed'] }),
      },
      async (input) => {
        const { item, duplicate } = await store.capture(input)
        return {
          id: item.id,
          duplicate,
          title: item.title,
          platform: item.platform,
          tags: item.tags,
          message: duplicate ? '这条链接已经在资料库里，直接复用了。' : '已收进资料库。',
        }
      },
    ),
    make(
      'folio_search',
      '在资料库里找条目：按关键词、标签、平台、演进状态筛选。返回 id 与摘要，正文用 folio_read 读。',
      {
        query: str('搜索词，匹配标题、摘要、标签与平台。'),
        tags: arr({ type: 'string' }, '按标签过滤，全部命中才算。'),
        platform: str('按平台过滤。'),
        freshnessStatus: str('按演进状态过滤。', false, { enum: ['current', 'review_needed', 'superseded'] }),
        readStatus: str('按阅读状态过滤。', false, { enum: ['later', 'absorbed'] }),
        limit: num('最多返回几条，默认 20，上限 50。'),
      },
      async (input) => {
        const items = store.search(input)
        return { count: items.length, items }
      },
    ),
    make(
      'folio_read',
      '读资料库里一条条目的完整内容（含正文/逐字稿、指标与演进关系）。',
      { id: str('条目 id，来自 folio_status 或 folio_search。', true) },
      async (input) => {
        const item = store.data.items.find((x) => x.id === input.id)
        if (!item) return { error: { code: 'NOT_FOUND', message: '资料库里没有这一条。' } }
        return {
          item,
          lineage: store.data.evolution.filter((e) => e.oldItemId === item.id || e.newItemId === item.id),
          related: store.data.items.filter((x) => x.id !== item.id && x.tags.some((t) => item.tags.includes(t))).slice(0, 5).map(brief),
        }
      },
    ),
    make(
      'folio_update',
      '改一条资料的字段：标签、阅读状态、追踪频率、置顶、摘要、要点、正文、指标。',
      {
        id: str('条目 id。', true),
        tags: arr({ type: 'string' }, '替换整个标签列表。'),
        readStatus: str('阅读状态。', false, { enum: ['later', 'absorbed'] }),
        watchFrequency: str('追踪频率。', false, { enum: ['none', 'daily', 'weekly', 'monthly'] }),
        isPinned: { type: 'boolean', description: '置顶。' },
        summary: str('新的摘要。'),
        keyTakeaways: arr({ type: 'string' }, '新的要点列表。'),
        fullContent: str('新的正文/逐字稿。'),
        metrics: obj({ stars: num('星数'), forks: num('fork 数'), likes: num('点赞'), views: num('播放/阅读'), bookmarks: num('收藏') }, '新的公开指标，会同时记一条历史快照。'),
      },
      async (input) => {
        const { id, ...patch } = input
        const item = await store.updateItem(id, patch)
        return { id: item.id, title: item.title, tags: item.tags, readStatus: item.readStatus, freshnessStatus: item.freshnessStatus }
      },
    ),
    make(
      'folio_evolve',
      '管理知识演进：新资料替代旧资料时先 propose（留理由）；用户确认后用 accept 让旧条目退场、新条目接上；dismiss 表示保留旧结论。',
      {
        action: str('动作。', true, { enum: ['propose', 'accept', 'dismiss'] }),
        id: str('accept/dismiss 时的演进记录 id。'),
        oldItemId: str('propose 时被替代的旧条目 id。'),
        newItemId: str('propose 时提供替代的新条目 id；没有新条目也可以只提「这条过时了」。'),
        reason: str('propose 时说明为什么过时：哪一句被推翻、依据是什么。'),
      },
      async (input) => {
        if (!EVOLVE_ACTIONS.includes(input.action)) return { error: { code: 'INVALID_INPUT', message: 'action 只支持 propose、accept、dismiss。' } }
        const result = await store.evolve(input)
        return { evolution: result, message: input.action === 'propose' ? '已记下演进提案，等用户确认。' : input.action === 'accept' ? '已接受演进：旧条目标为过时。' : '已保留旧结论。' }
      },
    ),
    make(
      'folio_propose',
      '写今日选题（一天最多三条）：每条绑定资料库条目，写清切入角度与为什么是现在。返回选题 id 与成稿建议。',
      {
        dateKey: str('日期 YYYY-MM-DD，默认今天。'),
        proposals: arr(
          {
            type: 'object',
            additionalProperties: false,
            properties: {
              title: str('选题标题。', true),
              category: str('主线或探索。', false, { enum: ['core_high_roi', 'exploration_buffer'] }),
              sharpAngle: str('一句话说清这条怎么讲、和常规讲法有什么不同。', true),
              whyNow: str('为什么是现在：什么变化让这条值得今天写。'),
              obsolescenceContrast: str('如果它纠正了某个过时结论，写清对照。'),
              recommendedFormat: str('建议格式，固定 x_thread。', false, { enum: FORMATS }),
              expectedResonance: str('预期在谁那里有共鸣。'),
              estimatedHumanMinutes: num('人工需要多少分钟。'),
              signalItemIds: arr({ type: 'string' }, '依据的资料条目 id。', true),
              sourceUrl: str('最直接的一条原文链接。'),
              deepReadHighlights: arr({ type: 'string' }, '精读要点，最多四条。'),
            },
          },
          '一到三条选题。',
          true,
        ),
      },
      async (input) => {
        const result = await store.saveProposals(input)
        return {
          dateKey: result.dateKey,
          proposals: result.proposals.map(proposalBrief),
          formats: FORMAT_LABELS,
          next: '用户选中后用 folio_deliverable 写成 X 串推。',
        }
      },
    ),
    make(
      'folio_deliverable',
      '写或改成稿（只做 X 串推）：创建时给标题、正文与事实锚点；update 可以改正文、标记发布；publish 只记录渠道与链接，不代发。',
      {
        action: str('create 新建、update 修改、publish 记录发布。', false, { enum: ['create', 'update', 'publish'] }),
        id: str('update/publish 时的成稿 id。'),
        proposalId: str('来源选题 id。'),
        title: str('成稿标题。'),
        activeFormat: str('格式，固定 x_thread。', false, { enum: FORMATS }),
        formats: obj({ x_thread: str('X 串推正文（thread，5–8 条，每条不超过 280 字）。') }, 'X 串推正文。'),
        body: str('只改当前格式时，直接给正文。'),
        hooks: arr(
          { type: 'object', additionalProperties: false, properties: { style: str('风格。', false, { enum: ['contrarian', 'data_shock', 'story_open'] }), label: str('短标签。'), text: str('开头原句。') } },
          '2–4 个可选开头。',
        ),
        factAnchors: arr(
          { type: 'object', additionalProperties: false, properties: { claim: str('事实主张。'), sourceTitle: str('来源标题。'), sourceItemId: str('资料库条目 id。'), sourceUrl: str('来源链接。') } },
          '正文里每个关键事实对应一个锚点。',
        ),
        humanMinutes: num('人工投入分钟数。'),
        selectedHookId: str('选中的开头 id。'),
        note: str('update 时记录这次改了什么。'),
        publishedChannel: str('publish 时的发布渠道。'),
        publishedUrl: str('publish 时的链接。'),
      },
      async (input) => {
        const action = input.action || 'create'
        if (action === 'publish') {
          const row = await store.updateDeliverable({ id: input.id, status: 'published', publishedChannel: input.publishedChannel, publishedUrl: input.publishedUrl })
          return { deliverable: deliveryBrief(row), message: '已记录发布。' }
        }
        if (action === 'update' || input.id) {
          const row = await store.updateDeliverable({
            id: input.id || undefined,
            body: input.body,
            activeFormat: input.activeFormat,
            selectedHookId: input.selectedHookId,
            note: input.note,
          })
          return { deliverable: deliveryBrief(row) }
        }
        const row = await store.saveDeliverable(input)
        return { deliverable: deliveryBrief(row), message: '成稿已放进成品台。' }
      },
    ),
    make(
      'folio_reward',
      '记录一篇成稿的真实效果（播放、互动、增粉、线索）。只填用户给过的数字，缺失留空。',
      {
        deliverableId: str('成稿 id。', true),
        channel: str('渠道，例如公众号、X、小红书。'),
        views: num('播放或阅读。'),
        engagements: num('点赞、评论、转发合计，或分项说明写进 note。'),
        newFollowers: num('新增关注。'),
        leads: num('线索或转化。'),
        note: str('一句话说明数据口径。'),
      },
      async (input) => {
        const reward = await store.addReward(input)
        return { reward, stats: store.stats() }
      },
    ),
    make(
      'folio_persona',
      '保存创作者设定：定位、受众、变现目标、语气、常写方向、避开的表达。之后选题与成稿按它来。',
      {
        displayName: str('名字或笔名。', true),
        niche: str('赛道或定位。'),
        audience: str('写给谁看。'),
        monetizationGoal: str('变现目标。'),
        toneDna: arr({ type: 'string' }, '语气特征，3–6 个词。'),
        coreThemes: arr({ type: 'string' }, '常写方向。'),
        tasteAvoidances: arr({ type: 'string' }, '不想出现的表达或题材。'),
      },
      async (input) => ({ persona: await store.savePersona(input), message: '创作者设定已保存。' }),
    ),
  ]
}

export function callTitle(name, args = {}) {
  switch (name) {
    case 'folio_status': return '看知识库'
    case 'folio_capture': return `收录 · ${String(args.title || '一条资料').slice(0, 18)}`
    case 'folio_search': return args.query ? `找资料 · ${String(args.query).slice(0, 12)}` : '找资料'
    case 'folio_read': return '读一条资料'
    case 'folio_update': return '整理一条资料'
    case 'folio_evolve':
      return args.action === 'propose' ? '记一条演进' : args.action === 'accept' ? '接受演进' : '保留旧结论'
    case 'folio_propose': return `今日选题 · ${Array.isArray(args.proposals) ? args.proposals.length : 0} 条`
    case 'folio_deliverable': return args.action === 'publish' ? '记录发布' : args.id ? '改成稿' : '写成稿'
    case 'folio_reward': return '记一笔效果'
    case 'folio_persona': return '保存创作者设定'
    default: return '知流 Folio'
  }
}

function brief(item) {
  return {
    id: item.id,
    title: item.title,
    platform: item.platform,
    tags: item.tags,
    freshnessStatus: item.freshnessStatus,
    readStatus: item.readStatus,
    summary: item.summary.slice(0, 120),
  }
}

function proposalBrief(p) {
  return {
    id: p.id,
    title: p.title,
    category: p.category,
    format: p.recommendedFormat,
    sharpAngle: p.sharpAngle,
    status: p.status,
    signals: p.signalItemIds,
  }
}

function deliveryBrief(d) {
  return {
    id: d.id,
    title: d.title,
    activeFormat: d.activeFormat,
    formats: Object.fromEntries(Object.entries(d.formats).map(([k, v]) => [k, v ? v.length : 0])),
    status: d.status,
    proposalId: d.proposalId || null,
  }
}

function encode(value) {
  const text = JSON.stringify(value)
  return text.length > 40000 ? text.slice(0, 40000) + '…' : text
}
