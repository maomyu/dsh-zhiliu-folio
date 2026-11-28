import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { FolioStore, normalizeUrl, platformOf, dateKey } from '../src/store.js'

async function fresh(options = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'folio-'))
  const store = new FolioStore(dir, options)
  await store.init()
  return { dir, store }
}

test('normalizeUrl drops tracking params and hash', () => {
  assert.equal(
    normalizeUrl('https://mp.weixin.qq.com/s/abc?utm_source=x&mid=1#part'),
    'https://mp.weixin.qq.com/s/abc?mid=1',
  )
  assert.equal(normalizeUrl('not a url'), 'not a url')
})

test('platformOf recognises common sources', () => {
  assert.equal(platformOf('https://github.com/a/b'), 'GitHub')
  assert.equal(platformOf('https://www.xiaohongshu.com/explore/1'), '小红书')
  assert.equal(platformOf('https://v.douyin.com/abc'), '抖音')
  assert.equal(platformOf('https://mp.weixin.qq.com/s/x'), '公众号')
  assert.equal(platformOf('https://news.ycombinator.com/item?id=1'), 'news.ycombinator.com')
})

test('seed loads once and snapshot carries stats', async () => {
  const { store } = await fresh()
  const snap = store.snapshot()
  assert.ok(snap.items.length >= 3)
  assert.equal(snap.stats.items, snap.items.length)
  assert.equal(snap.persona.example, true)
  assert.ok(snap.stats.pendingProposals >= 1)
})

test('capture dedupes by normalised url and records metrics history', async () => {
  const { store } = await fresh({ seed: false })
  const first = await store.capture({
    title: '一条资料',
    url: 'https://example.com/p?utm_source=a',
    summary: '摘要',
    keyTakeaways: ['要点一', '要点二', '要点三'],
    tags: ['标签'],
    metrics: { stars: 12 },
  })
  assert.equal(first.duplicate, false)
  const second = await store.capture({ title: '同一条', url: 'https://example.com/p?utm_medium=b' })
  assert.equal(second.duplicate, true)
  assert.equal(second.item.id, first.item.id)

  await store.updateItem(first.item.id, { metrics: { stars: 20 } })
  const row = store.data.items.find((x) => x.id === first.item.id)
  assert.equal(row.metrics.stars, 20)
  assert.equal(row.metricHistory.length, 2)
})

test('saveProposals caps three per day and validates signal ids', async () => {
  const { store } = await fresh()
  const signal = store.data.items[0].id
  await assert.rejects(
    store.saveProposals({ proposals: [1, 2, 3, 4].map((n) => ({ title: 'T' + n, sharpAngle: '角度', signalItemIds: [signal] })) }),
    /最多三条/,
  )
  await assert.rejects(
    store.saveProposals({ proposals: [{ title: 'T', sharpAngle: '角度', signalItemIds: ['missing'] }] }),
    /不在资料库/,
  )
  const dateKeyValue = '2030-01-01'
  await store.saveProposals({
    dateKey: dateKeyValue,
    proposals: [
      { title: '主线', sharpAngle: '角度', category: 'core_high_roi', signalItemIds: [signal] },
      { title: '探索', sharpAngle: '另一个角度', category: 'exploration_buffer', signalItemIds: [signal] },
    ],
  })
  await store.saveProposals({ dateKey: dateKeyValue, proposals: [{ title: '第三条', sharpAngle: '角度', signalItemIds: [signal] }] })
  const rows = store.data.proposals.filter((p) => p.dateKey === dateKeyValue)
  assert.equal(rows.length, 3)
  await assert.rejects(
    store.saveProposals({ dateKey: dateKeyValue, proposals: [{ title: '第四条', sharpAngle: '角度', signalItemIds: [signal] }] }),
    /一天最多三条/,
  )
})

test('deliverable creation marks proposal delivered and keeps X thread', async () => {
  const { store } = await fresh()
  const proposal = store.data.proposals[0]
  const row = await store.saveDeliverable({
    proposalId: proposal.id,
    title: '成稿标题',
    activeFormat: 'x_thread',
    body: '1/ 正文',
    hooks: [{ style: 'contrarian', label: '反常识', text: '开头' }],
    factAnchors: [{ claim: '事实', sourceTitle: '资料', sourceItemId: store.data.items[0].id }],
    humanMinutes: 30,
  })
  assert.equal(row.status, 'ready')
  assert.equal(row.formats.x_thread, '1/ 正文')
  assert.equal(store.data.proposals.find((p) => p.id === proposal.id).status, 'delivered')
  const published = await store.updateDeliverable({ id: row.id, status: 'published', publishedChannel: 'X', publishedUrl: 'https://example.com/post' })
  assert.equal(published.status, 'published')
  const reward = await store.addReward({ deliverableId: row.id, views: 1000, leads: 3 })
  assert.equal(reward.views, 1000)
  assert.equal(store.stats().views, 1000)
})

test('evolution propose then accept supersedes the old item and keeps the old content', async () => {
  const { store } = await fresh({ seed: false })
  const oldItem = await store.capture({ title: '旧结论', summary: '旧', keyTakeaways: ['a'] })
  const newItem = await store.capture({ title: '新结论', summary: '新', keyTakeaways: ['b'] })
  const log = await store.evolve({ action: 'propose', oldItemId: oldItem.item.id, newItemId: newItem.item.id, reason: '新资料推翻了旧结论' })
  assert.equal(store.data.items.find((x) => x.id === oldItem.item.id).freshnessStatus, 'review_needed')
  await store.evolve({ action: 'accept', id: log.id })
  const old = store.data.items.find((x) => x.id === oldItem.item.id)
  const freshItem = store.data.items.find((x) => x.id === newItem.item.id)
  assert.equal(old.freshnessStatus, 'superseded')
  assert.equal(old.supersededById, newItem.item.id)
  assert.equal(freshItem.supersedesId, oldItem.item.id)
  assert.equal(old.summary, '旧')
})

test('dismissing a proposal keeps the old item current', async () => {
  const { store } = await fresh({ seed: false })
  const oldItem = await store.capture({ title: '旧', keyTakeaways: ['a'] })
  const log = await store.evolve({ action: 'propose', oldItemId: oldItem.item.id, reason: '疑似过时' })
  await store.evolve({ action: 'dismiss', id: log.id })
  assert.equal(store.data.items.find((x) => x.id === oldItem.item.id).freshnessStatus, 'current')
})

test('clearExample removes only seeded rows and keeps the file parseable', async () => {
  const { dir, store } = await fresh()
  await store.clearExample()
  assert.equal(store.data.items.length, 0)
  assert.equal(store.data.proposals.length, 0)
  assert.equal(store.data.persona, null)
  const raw = await readFile(join(dir, 'data.json'), 'utf8')
  assert.equal(JSON.parse(raw).version, 1)
})

test('dateKey uses local calendar day', () => {
  assert.equal(dateKey(new Date(2026, 0, 2)), '2026-01-02')
})
