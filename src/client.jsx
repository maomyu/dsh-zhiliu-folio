/**
 * 知流 Folio · Client 半边。
 *
 * 侧栏一个「知流 Folio」入口，主区一整页工作台：
 *   今日选题 / 成品台 / 关注分类 / 演进 / 复盘
 * 数据来自 Host 服务的 ctx.remote.folio；需要 Agent 动手的按钮把任务写进一段新对话的草稿。
 */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { PACKAGE, SERVICE, descriptors } from './typert.js'
import css from './styles.css'
import { Drawer, Empty, Mark, Modal, Spinner, When, icons, copyText } from './pieces.jsx'
import { installSidebarMask } from './sidebar-mask.js'
import { ConnectBody, EvolutionView, FollowingView, ImpactView, ProposalsView, StudioView } from './views.jsx'

export const PANEL = 'zhiliu-folio'

export const inject = ['slots', 'remote', 'uiWorkspace']

const TABS = [
  ['proposals', '今日选题'],
  ['studio', '成品台'],
  ['following', '关注分类'],
  ['evolution', '演进'],
  ['impact', '复盘'],
]

const TOOLS = [
  { name: 'folio_capture', hint: '读原文后收进资料库：摘要、要点、标签、平台与指标' },
  { name: 'folio_search', hint: '按关键词、标签、平台、演进状态找资料' },
  { name: 'folio_read', hint: '读一条资料的正文、指标与演进关系' },
  { name: 'folio_update', hint: '改标签、阅读状态、追踪频率、置顶与指标' },
  { name: 'folio_evolve', hint: '新资料替代旧结论：提案、接受或保留' },
  { name: 'folio_propose', hint: '一天最多三条选题，绑定资料库条目' },
  { name: 'folio_deliverable', hint: '写 X 串推、改正文、记录发布' },
  { name: 'folio_reward', hint: '记录播放、互动、增粉与线索' },
  { name: 'folio_persona', hint: '保存定位、受众、语气与常写方向' },
  { name: 'folio_status', hint: '总览：统计、待定选题与最近资料' },
]

const PROMPTS = {
  capture: (extra) => extra.url
    ? `把这条链接收进知流 Folio：先读原文，再写摘要、要点和标签。${extra.url}`
    : '我要收一条资料进知流 Folio，先问我贴链接还是给原文。',
  refresh: () => '看一下知流 Folio 的资料库，按我的定位换一批今天可写的选题（最多三条：两条主线加一条探索），每条绑定资料库条目并写清切入角度和为什么是现在。',
  deliver: (extra) => extra.title
    ? `把选题《${extra.title}》写成 X 串推（thread）：开头两行给钩子，全文 5–8 条、每条不超过 280 字，事实只引用资料库里已有的条目，开头给两个可选版本。`
    : '从知流 Folio 里挑一条值得写的选题，帮我写成 X 串推。先问我写哪条，或者你先给建议。',
  opinion: (extra) => `我想在《${extra.title}》里加一个自己的观点，先问我的看法，再把它融进成稿。`,
  polish: (extra) => `把《${extra.title}》的成稿润色一下：${extra.note || '更短、更具体，删掉形容词'}。事实不要改。`,
  audit: () => '巡检知流 Folio 里可能过时的知识：找出被新资料推翻的条目，逐条说明理由，先用 folio_evolve 提提案，不要直接接受。',
  impact: () => '看一下知流 Folio 的效果数据，告诉我哪类选题更值得继续做，并给出下一周的三条选题建议。',
  taste: () => '帮我建立创作者设定：问我定位、受众、变现目标、语气和常写方向，然后保存到知流 Folio。',
  connect: () => '告诉我怎么用 Agent 操作知流 Folio：有哪些工具、分别在什么时候用。',
  auditItem: (extra) => `判断《${extra.title}》这条资料是不是已经过时：给我依据，觉得过时就先用 folio_evolve 提一条提案。`,
}

function createClient(scope) {
  return async function request(input) {
    let response
    try {
      response = await scope.remote[SERVICE].request(input)
    } catch (reason) {
      throw Object.assign(new Error(reason?.message || '连接中断，请稍后再试。'), { code: reason?.code || 'transport' })
    }
    const failure = !response?.ok ? (response?.value?.error ?? response?.error ?? {}) : response?.value?.error
    if (!response?.ok || failure) throw Object.assign(new Error(failure?.message || '操作没完成，再试一次。'), { code: failure?.code || 'unavailable' })
    return response.value
  }
}

/* ------------------------------------------------------------- workbench ui */

const uiStore = { tab: 'proposals', listeners: new Set() }

function useFolioTab() {
  const [tab, setTab] = useState(uiStore.tab)
  useEffect(() => {
    const sync = () => setTab(uiStore.tab)
    uiStore.listeners.add(sync)
    return () => uiStore.listeners.delete(sync)
  }, [])
  return [tab, (id) => { uiStore.tab = id; for (const fn of uiStore.listeners) fn() }]
}

function activeFolioSession() {
  const sid = document.querySelector('[data-conversation-content]')?.dataset.conversationSession || ''
  return Boolean(sid) && sid === folioSessionId()
}

/** 顶栏：知流 Folio + 五个页面 + 新对话。只在知流自己的会话里占住原生顶栏。 */
function FolioHeader({ ctx, request }) {
  const [tab, setTab] = useFolioTab()
  const startNew = () => { newFolioSession(ctx, request).catch(() => {}) }
  return (
    <nav className="folio-wb-header" aria-label="知流 Folio">
      <span className="folio-wb-brand"><Mark size={16} /><b>知流 <i>Folio</i></b></span>
      <span className="folio-wb-rule" aria-hidden="true" />
      <div className="folio-wb-pages" role="tablist" aria-label="工作台页面">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id}
            className={tab === id ? 'is-on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      <span className="folio-wb-spacer" />
      <button type="button" className="folio-wb-new" onClick={startNew}>{icons.plus}新对话</button>
    </nav>
  )
}

/** 只在知流会话里注册原生顶栏，切走时马上让给别的工作台。 */
function mountFolioHeader(scope, request) {
  let dispose = null
  const sync = () => {
    if (activeFolioSession()) {
      if (!dispose) dispose = scope.slots.inject('conversation.header.leading', () => scope.slots.register({
        name: 'conversation.header.leading',
        priority: -30,
      }, () => <FolioHeader ctx={scope} request={request} />))
    } else if (dispose) {
      dispose()
      dispose = null
    }
  }
  const observer = new MutationObserver(sync)
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-conversation-session'] })
  const timer = setInterval(sync, 700)
  sync()
  return () => { observer.disconnect(); clearInterval(timer); dispose?.() }
}

/* ------------------------------------------------------- session + composer */

const SESSION_KEY = 'dsh.folio.session'
const WORKSPACE_KEY = 'dsh.folio.workspace'

export function folioSessionId() {
  try { return localStorage.getItem(SESSION_KEY) || '' } catch { return '' }
}

function setFolioSession(id) {
  try { id ? localStorage.setItem(SESSION_KEY, id) : localStorage.removeItem(SESSION_KEY) } catch {}
}

function folioWorkspaceId() {
  try { return localStorage.getItem(WORKSPACE_KEY) || '' } catch { return '' }
}

function setFolioWorkspace(id) {
  try { id ? localStorage.setItem(WORKSPACE_KEY, id) : localStorage.removeItem(WORKSPACE_KEY) } catch {}
}

function sessionIdOf(result) {
  if (typeof result === 'string') return result
  return result?.value?.sessionId || result?.sessionId || ''
}

/** 侧栏点进来时，回到上一次那篇对话；没有就新开一篇。 */
export async function ensureFolioSession(ctx, request) {
  const ui = ctx.uiWorkspace || ctx.get?.('uiWorkspace')
  if (!ui?.openSession) throw new Error('这个版本的 DSH 不能从插件打开会话。')
  // 每次都让 Host 找一遍：它记得上一次那篇，也能确认那篇还在。
  const opened = await request({ op: 'native-open' })
  if (opened?.workspaceId) setFolioWorkspace(opened.workspaceId)
  const id = sessionIdOf(opened)
  if (!id) throw new Error('没能打开对话。')
  setFolioSession(id)
  ui.openSession(id)
  return id
}

/** 在同一个工作台里换一篇新对话。 */
async function newFolioSession(ctx, request) {
  const ui = ctx.uiWorkspace || ctx.get?.('uiWorkspace')
  if (!ui?.openSession) throw new Error('这个版本的 DSH 不能从插件打开会话。')
  const opened = await request({ op: 'native-new' })
  if (opened?.workspaceId) setFolioWorkspace(opened.workspaceId)
  const id = sessionIdOf(opened)
  if (!id) throw new Error('没能新建对话。')
  setFolioSession(id)
  ui.openSession(id)
  return id
}

/* ------------------------------------------------------------------ panel */

export function Panel({ request, ctx, inFrame = false }) {
  const [data, setData] = useState(null)
  const [tab, setTab] = useFolioTab()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [captureOpen, setCaptureOpen] = useState(false)
  const [connectOpen, setConnectOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [studioFocus, setStudioFocus] = useState('')
  const toastTimer = useRef(null)

  const refresh = useCallback(async () => {
    try {
      const next = await request({ op: 'snapshot' })
      setData(next)
      setError('')
    } catch (reason) {
      setError(reason.message)
    }
  }, [request])

  useEffect(() => { refresh() }, [refresh])
  useEffect(() => {
    const timer = setInterval(() => { if (!document.hidden) refresh() }, 6000)
    return () => clearInterval(timer)
  }, [refresh])
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCaptureOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const say = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }, [])

  const call = useCallback(async (input) => {
    setBusy(true)
    try {
      const result = await request(input)
      if (result?.snapshot) setData(result.snapshot)
      return result
    } finally {
      setBusy(false)
    }
  }, [request])

  const talk = useCallback((task, extra = {}) => {
    if (task === 'open-deliverable') {
      setStudioFocus(extra.id || '')
      setTab('studio')
      return
    }
    const prompt = (PROMPTS[task] || PROMPTS.connect)(extra)
    try {
      const result = putInComposer(ctx, folioSessionId(), prompt)
      if (result === 'skipped') throw new Error('先打开知流 Folio 的对话。')
      say('已写进左边输入框，回车发送')
      return
    } catch (reason) {
      copyText(prompt).then((ok) => say(ok ? '输入框未就绪，提示词已复制' : (reason.message || '输入框未就绪')))
    }
  }, [ctx, say])

  const startNew = useCallback(() => {
    newFolioSession(ctx, request).catch((reason) => say(reason.message || '新建对话失败'))
  }, [ctx, request, say])

  const tabs = useMemo(() => TABS.map(([id, label]) => ({
    id,
    label,
    count: id === 'proposals'
      ? (data?.proposals || []).filter((p) => p.status === 'pending').length || 0
      : id === 'studio'
        ? (data?.deliverables || []).length || 0
        : id === 'following'
          ? (data?.items || []).length || 0
          : id === 'evolution'
            ? (data?.evolution || []).filter((e) => e.status === 'proposed').length || 0
            : (data?.rewards || []).length || 0,
  })), [data])

  if (error && !data) {
    return (
      <div className="folio-root">
        <div className="folio-error">
          <p>知流 Folio 暂时打不开。</p>
          <p className="folio-muted">{error}</p>
          <button type="button" className="folio-btn is-dark" onClick={refresh}>重试</button>
        </div>
      </div>
    )
  }
  if (!data) {
    return <div className="folio-root is-loading"><Spinner label="正在读资料库" /><p>正在读资料库…</p></div>
  }

  return (
    <div className={`folio-root${inFrame ? ' is-framed' : ''}`}>
      <header className="folio-top">
        <div className="folio-brand">
          <span className="folio-brand-mark"><Mark size={17} /></span>
          <span className="folio-brand-name">知流 <em>Folio</em></span>
          <span className="folio-brand-sub">个人资讯智囊 · 知识演进</span>
        </div>
        <div className="folio-top-actions">
          {data.items.some((x) => x.example) && (
            <button type="button" className="folio-btn is-quiet" onClick={async () => { await call({ op: 'clear-example' }); say('示例数据已清空') }}>清空示例</button>
          )}
          <button type="button" className="folio-icon-btn" onClick={() => setConnectOpen(true)} aria-label="接入说明">?</button>
          <button type="button" className="folio-btn is-dark" onClick={() => setCaptureOpen(true)}>{icons.plus} 收录 <kbd>⌘K</kbd></button>
        </div>
      </header>

      <nav className="folio-tabs" aria-label="工作台栏目">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={'folio-tab' + (tab === item.id ? ' is-on' : '')}
            aria-current={tab === item.id ? 'page' : undefined}
            onClick={() => setTab(item.id)}
          >
            <span>{item.label}</span>
            <span className="folio-tab-count">{item.count}</span>
          </button>
        ))}
        <span className="folio-tabs-rule" aria-hidden="true" />
        <span className="folio-tabs-note">{busy ? '同步中…' : '本机 · 不上传'}</span>
      </nav>

      <main className="folio-main">
        {tab === 'proposals' && <ProposalsView data={data} api={call} talk={talk} openItem={setSelected} refresh={refresh} toast={say} />}
        {tab === 'studio' && <StudioView data={data} api={call} talk={talk} toast={say} refresh={refresh} focusId={studioFocus} />}
        {tab === 'following' && <FollowingView data={data} api={call} talk={talk} openItem={setSelected} refresh={refresh} toast={say} />}
        {tab === 'evolution' && <EvolutionView data={data} api={call} talk={talk} openItem={setSelected} refresh={refresh} toast={say} />}
        {tab === 'impact' && <ImpactView data={data} talk={talk} openItem={setSelected} />}
      </main>

      {captureOpen && (
        <CaptureModal
          onClose={() => setCaptureOpen(false)}
          onToast={say}
          onSaved={refresh}
          onAskAgent={(url) => { setCaptureOpen(false); talk('capture', { url }) }}
          request={request}
        />
      )}
      {connectOpen && (
        <Modal title="接入" hint="Agent 怎么操作知流 Folio" onClose={() => setConnectOpen(false)} width={560}>
          <ConnectBody tools={TOOLS} />
          <div className="folio-modal-actions">
            <button type="button" className="folio-btn is-dark" onClick={() => { setConnectOpen(false); talk('connect') }}>让 Agent 讲一遍</button>
          </div>
        </Modal>
      )}
      {selected && (
        <ItemDrawer
          item={selected}
          data={data}
          api={call}
          talk={talk}
          onClose={() => setSelected(null)}
          onToast={say}
          refresh={refresh}
        />
      )}
      {toast && <div className="folio-toast" role="status">{toast}</div>}
    </div>
  )
}

/* ---------------------------------------------------------------- capture */

function CaptureModal({ request, onClose, onToast, onSaved, onAskAgent }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const urlRef = useRef(null)
  useEffect(() => { urlRef.current?.focus() }, [])

  const save = async (askAgent) => {
    if (saving) return
    if (!url.trim() && !text.trim() && !title.trim()) { onToast('至少给链接、标题或一段文字'); return }
    setSaving(true)
    try {
      const result = await request({ op: 'capture', url: url.trim(), title: title.trim(), text: text.trim() })
      onSaved()
      onToast(result.duplicate ? '这条链接已经在资料库里' : '已收进资料库')
      if (askAgent && url.trim()) onAskAgent(url.trim())
      else onClose()
    } catch (reason) {
      onToast(reason.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      title="收录一条资料"
      hint="链接、原文或一段笔记都行。摘要与要点可以留给 Agent 读完后补。"
      onClose={onClose}
      width={620}
    >
      <label className="folio-field">
        <span>链接</span>
        <input ref={urlRef} className="folio-input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" spellCheck={false} />
      </label>
      <label className="folio-field">
        <span>标题（可选）</span>
        <input className="folio-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="先留空，让 Agent 读完再取" />
      </label>
      <label className="folio-field">
        <span>正文或笔记（可选）</span>
        <textarea className="folio-input folio-textarea" value={text} onChange={(e) => setText(e.target.value)} placeholder="贴原文、逐字稿，或你自己的一段想法" />
      </label>
      <div className="folio-modal-actions">
        <button type="button" className="folio-btn is-dark" disabled={saving} onClick={() => save(true)}>{saving ? '收集中…' : '收下并让 Agent 精读'}</button>
        <button type="button" className="folio-btn is-line" disabled={saving} onClick={() => save(false)}>只收下</button>
        <button type="button" className="folio-btn is-quiet" onClick={onClose}>取消</button>
      </div>
    </Modal>
  )
}

/* ----------------------------------------------------------------- drawer */

function ItemDrawer({ item, data, api, talk, onClose, onToast, refresh }) {
  const [tag, setTag] = useState('')
  const [confirming, setConfirming] = useState(false)
  const lineage = data.evolution.filter((e) => e.oldItemId === item.id || e.newItemId === item.id)
  const fresh = data.items.find((x) => x.id === item.supersededById)
  const patch = async (value) => { await api({ op: 'update-item', id: item.id, patch: value }); refresh() }
  return (
    <Drawer onClose={onClose} label={item.title}>
      <header className="folio-detail-head">
        <span className="folio-item-meta"><span>{item.platform}</span><When iso={item.createdAt} />{item.example && <span className="folio-chip is-plain">示例</span>}</span>
        <h2>{item.title}</h2>
        <div className="folio-detail-actions">
          {item.url && <a className="folio-btn is-line" href={item.url} target="_blank" rel="noopener noreferrer">{icons.link} 原文</a>}
          <button type="button" className="folio-btn is-quiet" onClick={() => patch({ isPinned: !item.isPinned })}>{icons.pin} {item.isPinned ? '取消置顶' : '置顶'}</button>
          <button type="button" className="folio-icon-btn" onClick={onClose} aria-label="关闭">{icons.close}</button>
        </div>
      </header>

      <div className="folio-detail-body">
        {item.summary && <p className="folio-detail-summary">{item.summary}</p>}
        {item.keyTakeaways.length > 0 && (
          <ul className="folio-highlights">
            {item.keyTakeaways.map((line, i) => <li key={i}><span className="folio-mono">0{i + 1}</span>{line}</li>)}
          </ul>
        )}

        <div className="folio-detail-row">
          <span className="folio-label">状态</span>
          <div className="folio-detail-buttons">
            <button type="button" className={'folio-pill' + (item.readStatus === 'absorbed' ? ' is-on' : '')} onClick={() => patch({ readStatus: item.readStatus === 'absorbed' ? 'later' : 'absorbed' })}>{item.readStatus === 'absorbed' ? '已读' : '标为已读'}</button>
            <select className="folio-select" value={item.watchFrequency} onChange={(e) => patch({ watchFrequency: e.target.value })} aria-label="追踪频率">
              <option value="none">不追踪</option>
              <option value="daily">每天</option>
              <option value="weekly">每周</option>
              <option value="monthly">每月</option>
            </select>
          </div>
        </div>

        <div className="folio-detail-row">
          <span className="folio-label">标签</span>
          <div className="folio-detail-buttons is-wrap">
            {item.tags.map((t) => <span key={t} className="folio-chip is-plain">{t}</span>)}
            <input
              className="folio-inline-input"
              value={tag}
              placeholder="加标签"
              onChange={(e) => setTag(e.target.value)}
              onKeyDown={async (e) => {
                if (e.key !== 'Enter' || !tag.trim()) return
                await patch({ tags: [...item.tags, tag.trim()] })
                setTag('')
              }}
            />
          </div>
        </div>

        {item.metrics && Object.keys(item.metrics).length > 0 && (
          <div className="folio-detail-row">
            <span className="folio-label">指标</span>
            <div className="folio-metrics">
              {Object.entries(item.metrics).filter(([, v]) => typeof v === 'number').map(([k, v]) => (
                <span key={k}><em>{k}</em><b className="folio-mono">{v}</b></span>
              ))}
              {item.metrics.lastCheckedAt && <small>更新于 <When iso={item.metrics.lastCheckedAt} /></small>}
            </div>
          </div>
        )}

        {lineage.length > 0 && (
          <div className="folio-detail-row">
            <span className="folio-label">演进</span>
            <ul className="folio-lineage">
              {lineage.map((log) => (
                <li key={log.id} data-status={log.status}>
                  {log.status === 'accepted' ? '已换代' : log.status === 'proposed' ? '待定' : '已保留'} · {log.oldTitle}{log.newTitle ? ` → ${log.newTitle}` : ''}
                  {log.reason && <p>{log.reason}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.freshnessStatus !== 'current' && (
          <p className="folio-note-inline">
            {item.freshnessStatus === 'superseded'
              ? `这条已经过时${fresh ? `，现行版本是《${fresh.title}》` : ''}。`
              : item.freshnessNote || '等待复核这条是否已被新资料替代。'}
          </p>
        )}

        {item.fullContent && (
          <details className="folio-fulltext">
            <summary>正文/逐字稿 · {item.fullContent.length} 字符</summary>
            <div className="folio-fulltext-body">{item.fullContent.slice(0, 20000)}</div>
          </details>
        )}
      </div>

      <footer className="folio-detail-foot">
        <button type="button" className="folio-btn is-line" onClick={() => talk('auditItem', { title: item.title })}>{icons.spark} 判断是否过时</button>
        <button type="button" className="folio-btn is-quiet" onClick={async () => { const ok = await copyText(item.url || item.title); onToast(ok ? '已复制' : '复制失败') }}>{icons.copy} 复制</button>
        <span className="folio-spacer" />
        {confirming ? (
          <>
            <button type="button" className="folio-btn is-verm" onClick={async () => { await api({ op: 'delete-item', id: item.id }); onToast('已从资料库移除'); onClose(); refresh() }}>确认删除</button>
            <button type="button" className="folio-btn is-quiet" onClick={() => setConfirming(false)}>取消</button>
          </>
        ) : (
          <button type="button" className="folio-btn is-quiet" onClick={() => setConfirming(true)}>删除</button>
        )}
      </footer>
    </Drawer>
  )
}

/* ------------------------------------------------------------------ frame */

function FolioSplitter({ frame }) {
  const drag = useRef(null)
  const onDown = (event) => {
    if (event.button !== 0) return
    event.preventDefault()
    drag.current = { x: event.clientX, width: frame.current?.getBoundingClientRect().width || 0, start: parseFloat(getComputedStyle(frame.current).getPropertyValue('--folio-chat-width')) || 50 }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onMove = (event) => {
    const state = drag.current
    if (!state || !state.width) return
    const next = Math.max(28, Math.min(72, state.start + ((event.clientX - state.x) / state.width) * 100))
    frame.current.style.setProperty('--folio-chat-width', next.toFixed(2) + '%')
    try { localStorage.setItem('dsh.folio.split', next.toFixed(2)) } catch {}
  }
  const onUp = () => { drag.current = null }
  return <div className="folio-splitter" role="separator" aria-orientation="vertical" aria-label="调整对话和工作台的宽度" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
}

function FolioFrame({ children, request, ctx }) {
  const frame = useRef(null)
  const [, bump] = useState(0)
  const [skills, setSkills] = useState([])
  useEffect(() => {
    let live = true
    request({ op: 'skills' })
      .then((result) => { if (live && Array.isArray(result?.skills)) setSkills(result.skills) })
      .catch(() => {})
    return () => { live = false }
  }, [request])
  useLayoutEffect(() => {
    const sync = () => bump((n) => n + 1)
    const observer = new MutationObserver(sync)
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-conversation-session'] })
    const timer = setInterval(sync, 900)
    return () => { observer.disconnect(); clearInterval(timer) }
  }, [])
  useLayoutEffect(() => {
    let stored = ''
    try { stored = localStorage.getItem('dsh.folio.split') || '' } catch {}
    if (stored && frame.current) frame.current.style.setProperty('--folio-chat-width', `${stored}%`)
  }, [])
  const active = activeFolioSession()
  if (!active) return <div ref={frame} className="folio-frame is-passive">{children}</div>
  return (
    <div ref={frame} className="folio-frame is-active" data-folio-shell="">
      <div className="folio-chat">
        <div className="folio-chat-owner">
          <span className="folio-chat-mark"><Mark size={13} /></span>
          <b>知流 Agent</b>
          <span>资料库 · 选题 · 成稿</span>
        </div>
        {skills.length > 0 && (
          <div className="folio-skill-bar" aria-label="知流自带技能">
            <span className="folio-skill-label">自带技能</span>
            {skills.map((skill) => (
              <button
                key={skill.name}
                type="button"
                className="folio-skill-chip"
                title={skill.description || ''}
                onClick={() => {
                  const text = '/' + skill.name + ' '
                  try {
                    const result = putInComposer(ctx, folioSessionId(), text)
                    if (result === 'skipped') throw new Error('输入框还没准备好')
                  } catch {
                    copyText(text)
                  }
                }}
              >
                /{skill.name}
              </button>
            ))}
          </div>
        )}
        {children}
      </div>
      <FolioSplitter frame={frame} />
      <aside className="folio-side">
        <Panel request={request} ctx={ctx} inFrame />
      </aside>
    </div>
  )
}

function Entry({ ctx, request }) {
  const [error, setError] = useState('')
  const open = useCallback(() => {
    setError('')
    ensureFolioSession(ctx, request).catch((reason) => setError(reason.message || '打不开对话'))
  }, [ctx, request])
  useEffect(() => { open() }, [open])
  return (
    <div className="folio-entry">
      {error
        ? <><p>知流 Folio 暂时打不开。</p><p className="folio-muted">{error}</p><button type="button" className="folio-btn is-dark" onClick={open}>重试</button></>
        : <><Spinner label="正在打开知流 Folio" /><p>正在打开知流 Folio…</p></>}
    </div>
  )
}

/* ---------------------------------------------------------------- install */

async function install(ctx) {
  const style = document.createElement('style')
  style.dataset.zhiliuFolio = 'true'
  style.textContent = css
  document.head.append(style)
  ctx.effect(() => () => style.remove())

  const unmount = await ctx.remote.$mount({ package: PACKAGE, descriptors })
  const mounted = ctx.inject(['remote.' + SERVICE], (scope) => {
    const request = createClient(scope)
    scope.effect(() => {
      let off = null
      const sync = async () => {
        if (off) return
        let workspaceId = folioWorkspaceId()
        if (!workspaceId) {
          try {
            const status = await request({ op: 'native-status' })
            if (status?.workspaceId) { setFolioWorkspace(status.workspaceId); workspaceId = status.workspaceId }
          } catch {}
        }
        if (!workspaceId) return
        off = installSidebarMask(scope, {
          name: 'zhiliu-folio',
          label: '知流 Folio',
          workspaceId: () => folioWorkspaceId() || workspaceId,
          isOwned: (sid) => {
            const ws = (scope.workspaces || scope.get?.('workspaces'))?.list?.getSnapshot?.()
            const item = (ws?.items || []).find((w) => w.workspaceId === (folioWorkspaceId() || workspaceId))
            return Boolean(item?.sessionIds?.includes(sid))
          },
          subscribe: (fn) => (scope.workspaces || scope.get?.('workspaces'))?.list?.subscribe?.(fn) || (() => {}),
          refresh: async () => {},
          loaded: () => true,
        })
      }
      sync()
      return () => { off?.(); off = null }
    })
    scope.slots.inject('conversation.hero.frame', () => scope.slots.register({
      name: 'conversation.hero.frame',
      id: 'zhiliu-folio:frame',
    }, (props) => <FolioFrame {...props} request={request} ctx={scope} />))
    scope.effect(() => mountFolioHeader(scope, request))
    scope.effect(() => scope.slots.inject('sidebar.panellist', () => scope.slots.register({
      name: 'sidebar.panellist',
      id: PANEL,
      label: '知流 Folio',
      order: 44,
    }, () => <Mark size={17} />)))
    scope.effect(() => scope.slots.inject('main', () => scope.slots.register({
      name: 'main',
      key: PANEL,
    }, () => <Entry ctx={scope} request={request} />)))
  })
  try {
    await mounted
  } catch (error) {
    console.error('ZHILIU_FOLIO_INSTALL_FAILED', error && (error.stack || error.message || String(error)))
    await mounted.dispose?.()
    await unmount?.()
    throw error
  }
  return async () => {
    await mounted.dispose?.()
    await unmount?.()
  }
}

install.inject = ['slots', 'remote', 'layout', 'sessions', 'workspaces', 'uiWorkspace', 'conversation']
export default install
export const apply = install
