import React, { useMemo, useState } from 'react'
import { Chip, Empty, Markdown, Modal, Stat, When, icons, copyText } from './pieces.jsx'

const FORMATS = [['x_thread', 'X 串推']]
const FORMAT_LABEL = Object.fromEntries(FORMATS)
const CATEGORY = {
  core_high_roi: ['主线', 'lead'],
  exploration_buffer: ['探索', 'explore'],
}
const FRESHNESS = {
  current: ['现行', 'pine'],
  review_needed: ['待复核', 'ochre'],
  superseded: ['已过时', 'muted'],
}

export function ProposalsView({ data, api, talk, openItem, refresh, toast }) {
  const proposals = data.proposals.filter((p) => p.status !== 'rejected').slice(0, 6)
  const pending = proposals.filter((p) => p.status === 'pending')
  const delivered = proposals.filter((p) => p.status === 'delivered')
  const signalById = useMemo(() => new Map(data.items.map((x) => [x.id, x])), [data.items])
  const quota = data.stats.dailyQuota || 1

  return (
    <section className="folio-view">
      <ViewHead
        eyebrow="For You"
        title="今日选题"
        sub={
          <span className="folio-mono">
            {data.stats.deliveredToday}/{quota} 已制作 · 一天不超过三条
          </span>
        }
        actions={
          <>
            <button type="button" className="folio-btn is-ghost" onClick={() => talk('refresh')}>{icons.refresh} 换一批</button>
            <button type="button" className="folio-btn is-dark" onClick={() => talk('deliver')}>{icons.spark} 让 Agent 写</button>
          </>
        }
      />

      {!data.persona && (
        <div className="folio-note">
          <p>还没有创作者设定。先让 Agent 问你几句，之后选题与成稿会更准。</p>
          <button type="button" className="folio-btn is-line" onClick={() => talk('taste')}>建立设定</button>
        </div>
      )}

      {pending.length === 0 && delivered.length === 0 ? (
        <Empty
          title="今天还没有选题"
          hint="让 Agent 读一遍资料库，按你的定位给出最多三条：两条主线加一条探索。"
        >
          <button type="button" className="folio-btn is-dark" onClick={() => talk('refresh')}>{icons.spark} 生成今日选题</button>
        </Empty>
      ) : (
        <div className="folio-deck">
          {proposals.map((proposal, index) => (
            <article key={proposal.id} className={'folio-proposal' + (index === 0 ? ' is-lead' : '') + (proposal.status === 'delivered' ? ' is-done' : '')}>
              <div className="folio-proposal-meta">
                <span className="folio-mono">0{index + 1}</span>
                <span aria-hidden="true">·</span>
                <Chip tone={CATEGORY[proposal.category][1]}>{CATEGORY[proposal.category][0]}</Chip>
                <span>{FORMAT_LABEL[proposal.recommendedFormat] || proposal.recommendedFormat}</span>
                <span className="folio-spacer" />
                {proposal.status === 'delivered' ? <Chip tone="pine">已出稿</Chip> : <span className="folio-muted">{proposal.dateKey}</span>}
              </div>
              <h2 className="folio-proposal-title">{proposal.title}</h2>
              <p className="folio-proposal-angle">{proposal.sharpAngle}</p>
              {proposal.whyNow && <p className="folio-proposal-now"><span>为什么是现在</span>{proposal.whyNow}</p>}
              {proposal.deepReadHighlights?.length > 0 && (
                <ul className="folio-highlights">
                  {proposal.deepReadHighlights.slice(0, 3).map((line, i) => (
                    <li key={i}><span className="folio-mono">0{i + 1}</span>{line}</li>
                  ))}
                </ul>
              )}
              <div className="folio-signals">
                {proposal.signalItemIds.map((id) => {
                  const item = signalById.get(id)
                  if (!item) return null
                  return (
                    <button key={id} type="button" className="folio-signal" onClick={() => openItem(item)}>
                      <span>{item.platform}</span>
                      <b>{item.title}</b>
                    </button>
                  )
                })}
                {proposal.sourceUrl && (
                  <a className="folio-src" href={proposal.sourceUrl} target="_blank" rel="noopener noreferrer">{icons.link} 原文</a>
                )}
              </div>
              <div className="folio-proposal-actions">
                {proposal.status === 'delivered' && proposal.deliverableId ? (
                  <button type="button" className="folio-btn is-pine" onClick={() => talk('open-deliverable', { id: proposal.deliverableId })}>打开成稿 {icons.arrow}</button>
                ) : (
                  <button type="button" className="folio-btn is-verm" onClick={() => talk('deliver', { title: proposal.title, proposalId: proposal.id })}>写 X 串推 {icons.arrow}</button>
                )}
                <button type="button" className="folio-btn is-line" onClick={() => talk('opinion', { title: proposal.title, proposalId: proposal.id })}>加观点</button>
                {proposal.status !== 'delivered' && (
                  <button
                    type="button"
                    className="folio-btn is-quiet"
                    onClick={async () => {
                      await api({ op: 'proposal', id: proposal.id, action: 'reject', reason: 'too_generic' })
                      toast('换掉了这条选题')
                      refresh()
                    }}
                  >换掉</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export function StudioView({ data, api, talk, toast, refresh, focusId }) {
  const rows = data.deliverables
  const [selected, setSelected] = useState(focusId || rows[0]?.id || '')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [publishOpen, setPublishOpen] = useState(false)
  const [rewardOpen, setRewardOpen] = useState(false)
  const row = rows.find((x) => x.id === selected) || rows[0]
  const body = row ? row.formats[row.activeFormat] || '' : ''

  const save = async () => {
    if (!row) return
    await api({ op: 'deliverable', id: row.id, body: draft, activeFormat: row.activeFormat, note: '页面上手改' })
    setEditing(false)
    toast('正文已保存')
    refresh()
  }

  return (
    <section className="folio-view is-studio">
      <ViewHead
        eyebrow="Created"
        title="成品台"
        sub={<span className="folio-mono">{rows.length} 篇 · {data.stats.published} 已发布</span>}
        actions={<button type="button" className="folio-btn is-dark" onClick={() => talk('deliver')}>{icons.spark} 写新稿</button>}
      />
      {rows.length === 0 ? (
        <Empty title="还没有成稿" hint="从「今日选题」点一篇进去，让 Agent 写成 X 串推，或者直接说一个题目。">
          <button type="button" className="folio-btn is-dark" onClick={() => talk('deliver')}>写第一篇</button>
        </Empty>
      ) : (
        <div className="folio-studio">
          <aside className="folio-studio-list">
            {rows.map((item) => (
              <button
                key={item.id}
                type="button"
                className={'folio-studio-row' + (item.id === row?.id ? ' is-on' : '')}
                onClick={() => { setSelected(item.id); setEditing(false) }}
              >
                <span className="folio-studio-title">{item.title}</span>
                <span className="folio-studio-meta">
                  <span>{FORMAT_LABEL[item.activeFormat]}</span>
                  <span>{item.status === 'published' ? '已发布' : '待发'}</span>
                  <When iso={item.updatedAt} />
                </span>
              </button>
            ))}
          </aside>
          {row && (
            <article className="folio-manuscript">
              <header className="folio-manuscript-head">
                <span className="folio-label">X 串推</span>
                <div className="folio-manuscript-tools">
                  <button type="button" className="folio-btn is-quiet" onClick={async () => { const ok = await copyText(body); toast(ok ? '正文已复制' : '复制失败，请手动选择') }}>{icons.copy} 复制</button>
                  <button type="button" className="folio-btn is-quiet" onClick={() => { setEditing(true); setDraft(body) }}>编辑</button>
                  {row.status === 'published' ? (
                    <Chip tone="pine">已发布</Chip>
                  ) : (
                    <button type="button" className="folio-btn is-line" onClick={() => setPublishOpen(true)}>记录发布</button>
                  )}
                  <button type="button" className="folio-btn is-quiet" onClick={() => setRewardOpen(true)}>记效果</button>
                </div>
              </header>

              {row.hooks?.length > 0 && (
                <div className="folio-hooks">
                  <span className="folio-label">开头</span>
                  {row.hooks.map((hook) => (
                    <button
                      key={hook.id}
                      type="button"
                      className={'folio-hook' + (row.selectedHookId === hook.id ? ' is-on' : '')}
                      onClick={async () => { await api({ op: 'deliverable', id: row.id, selectedHookId: hook.id }); refresh() }}
                    >
                      <b>{hook.label}</b>
                      <span>{hook.text}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="folio-paper">
                {editing ? (
                  <>
                    <textarea className="folio-editor" value={draft} onChange={(event) => setDraft(event.target.value)} spellCheck={false} />
                    <div className="folio-editor-actions">
                      <button type="button" className="folio-btn is-dark" onClick={save}>保存</button>
                      <button type="button" className="folio-btn is-quiet" onClick={() => setEditing(false)}>取消</button>
                    </div>
                  </>
                ) : body ? (
                  <Markdown text={body} />
                ) : (
                  <Empty title="还没有正文" hint="让 Agent 写成 X 串推，事实仍引用同一批资料。">
                    <button type="button" className="folio-btn is-line" onClick={() => talk('deliver', { title: row.title })}>让 Agent 补写</button>
                  </Empty>
                )}
              </div>

              {row.factAnchors?.length > 0 && (
                <div className="folio-anchors">
                  <span className="folio-label">事实锚点</span>
                  <ol>
                    {row.factAnchors.map((anchor) => (
                      <li key={anchor.index}>
                        <span>{anchor.claim}</span>
                        {anchor.sourceUrl
                          ? <a href={anchor.sourceUrl} target="_blank" rel="noopener noreferrer">{anchor.sourceTitle || '来源'}</a>
                          : <em>{anchor.sourceTitle}</em>}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <footer className="folio-manuscript-foot">
                <button type="button" className="folio-btn is-quiet" onClick={() => talk('polish', { title: row.title, note: '开头更短，删掉形容词' })}>让 Agent 润色</button>
                <span className="folio-muted">人工投入约 {row.humanMinutes || 0} 分钟</span>
              </footer>
            </article>
          )}
        </div>
      )}

      {publishOpen && row && (
        <PublishModal
          title={row.title}
          onClose={() => setPublishOpen(false)}
          onSave={async ({ channel, url }) => {
            await api({ op: 'deliverable', id: row.id, status: 'published', publishedChannel: channel, publishedUrl: url })
            setPublishOpen(false)
            toast('已记下发布')
            refresh()
          }}
        />
      )}
      {rewardOpen && row && (
        <RewardModal
          title={row.title}
          onClose={() => setRewardOpen(false)}
          onSave={async (values) => {
            await api({ op: 'reward', deliverableId: row.id, ...values })
            setRewardOpen(false)
            toast('效果已记下')
            refresh()
          }}
        />
      )}
    </section>
  )
}

export function FollowingView({ data, api, openItem, talk, toast, refresh }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('current')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.items.filter((item) => {
      if (filter === 'review' && item.freshnessStatus !== 'review_needed') return false
      if (filter === 'current' && item.freshnessStatus === 'superseded') return false
      if (filter === 'superseded' && item.freshnessStatus !== 'superseded') return false
      if (!q) return true
      return item.title.toLowerCase().includes(q)
        || item.summary.toLowerCase().includes(q)
        || item.tags.some((tag) => tag.toLowerCase().includes(q))
        || item.platform.toLowerCase().includes(q)
    })
  }, [data.items, query, filter])

  return (
    <section className="folio-view">
      <ViewHead
        eyebrow="Following"
        title="关注分类"
        sub={<span className="folio-mono">{data.items.length} 条资料 · {data.stats.review} 条待复核</span>}
        actions={
          <>
            <button type="button" className="folio-btn is-ghost" onClick={() => talk('audit')}>巡检过时</button>
            <button type="button" className="folio-btn is-dark" onClick={() => talk('capture')}>{icons.plus} 收录</button>
          </>
        }
      />
      <div className="folio-filterbar">
        <input className="folio-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜标题、摘要、标签、平台" aria-label="搜索资料" />
        <div className="folio-segment">
          {[['current', '现行'], ['review', '待复核'], ['superseded', '已过时'], ['all', '全部']].map(([id, label]) => (
            <button key={id} type="button" className={'folio-segment-btn' + (filter === id ? ' is-on' : '')} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
      </div>
      {rows.length === 0 ? (
        <Empty title={query ? '没有匹配的资料' : '资料库还是空的'} hint="贴一条链接，或者把一段文字、逐字稿收进来；Agent 会写摘要、要点和标签。">
          <button type="button" className="folio-btn is-dark" onClick={() => talk('capture')}>{icons.plus} 收录第一条</button>
        </Empty>
      ) : (
        <ol className="folio-items">
          {rows.map((item) => {
            const [freshLabel, freshTone] = FRESHNESS[item.freshnessStatus] || FRESHNESS.current
            return (
              <li key={item.id} className="folio-item">
                <button type="button" className="folio-item-main" onClick={() => openItem(item)}>
                  <span className="folio-item-meta">
                    <span>{item.platform}</span>
                    <When iso={item.createdAt} />
                    {item.isPinned && <span className="folio-pin">{icons.pin}</span>}
                  </span>
                  <span className="folio-item-title">{item.title}</span>
                  <span className="folio-item-summary">{item.summary || '还没有摘要'}</span>
                  <span className="folio-item-tags">
                    <Chip tone={freshTone}>{freshLabel}</Chip>
                    {item.readStatus === 'absorbed' ? <Chip>已读</Chip> : null}
                    {item.tags.slice(0, 4).map((tag) => <Chip key={tag} tone="plain">{tag}</Chip>)}
                  </span>
                </button>
                <button
                  type="button"
                  className="folio-check"
                  aria-label={item.readStatus === 'absorbed' ? '标为未读' : '标为已读'}
                  data-on={item.readStatus === 'absorbed' ? 'yes' : 'no'}
                  onClick={async () => {
                    await api({ op: 'update-item', id: item.id, patch: { readStatus: item.readStatus === 'absorbed' ? 'later' : 'absorbed' } })
                    refresh()
                  }}
                >{icons.check}</button>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

export function EvolutionView({ data, api, talk, openItem, toast, refresh }) {
  const proposed = data.evolution.filter((e) => e.status === 'proposed')
  const settled = data.evolution.filter((e) => e.status !== 'proposed')
  const itemById = useMemo(() => new Map(data.items.map((x) => [x.id, x])), [data.items])
  const resolve = async (log, accept) => {
    await api({ op: 'evolution', action: accept ? 'accept' : 'dismiss', id: log.id })
    toast(accept ? '已接受：旧知识退场' : '已保留旧结论')
    refresh()
  }
  return (
    <section className="folio-view">
      <ViewHead
        eyebrow="Evolution"
        title="演进"
        sub={<span className="folio-mono">{proposed.length} 条待定 · 已过时 {data.stats.superseded}</span>}
        actions={<button type="button" className="folio-btn is-dark" onClick={() => talk('audit')}>{icons.spark} 让 Agent 巡检</button>}
      />
      {proposed.length === 0 ? (
        <Empty title="没有待定的演进" hint="当新资料推翻旧结论时，Agent 会先记一条提案，由你决定要不要让旧知识退场。" />
      ) : (
        <div className="folio-evolve-list">
          {proposed.map((log) => (
            <article key={log.id} className="folio-evolve">
              <div className="folio-evolve-head">
                <Chip tone="ochre">待定</Chip>
                <When iso={log.createdAt} />
              </div>
              <p className="folio-evolve-title">{log.oldTitle}</p>
              {log.newTitle && <p className="folio-evolve-new">被《{log.newTitle}》替代</p>}
              <p className="folio-evolve-reason">{log.reason}</p>
              <div className="folio-proposal-actions">
                <button type="button" className="folio-btn is-dark" onClick={() => resolve(log, true)}>{icons.check} 接受演进</button>
                <button type="button" className="folio-btn is-quiet" onClick={() => resolve(log, false)}>保留旧结论</button>
                {itemById.get(log.oldItemId) && <button type="button" className="folio-btn is-quiet" onClick={() => openItem(itemById.get(log.oldItemId))}>看旧条目</button>}
              </div>
            </article>
          ))}
        </div>
      )}
      {settled.length > 0 && (
        <div className="folio-timeline">
          <span className="folio-label">演进记录</span>
          <ol>
            {settled.slice(0, 12).map((log) => (
              <li key={log.id} data-status={log.status}>
                <span className="folio-mono">{log.status === 'accepted' ? '换代' : '保留'}</span>
                <span>{log.oldTitle}{log.newTitle ? ` → ${log.newTitle}` : ''}</span>
                <When iso={log.updatedAt} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}

export function ImpactView({ data, talk, openItem }) {
  const s = data.stats
  return (
    <section className="folio-view">
      <ViewHead
        eyebrow="Impact"
        title="复盘"
        sub={<span className="folio-mono">最近 {data.rewards.length} 条效果记录</span>}
        actions={<button type="button" className="folio-btn is-dark" onClick={() => talk('impact')}>{icons.spark} 让 Agent 复盘</button>}
      />
      <div className="folio-stats">
        <Stat label="资料" value={s.items} hint={`近七天 +${s.recentItems}`} />
        <Stat label="成稿" value={s.deliverables} hint={`已发布 ${s.published}`} />
        <Stat label="播放/阅读" value={s.views} hint="用户自报数据" />
        <Stat label="线索" value={s.leads} hint="咨询或转化" />
        <Stat label="杠杆" value={s.leverage || '—'} hint="效果 / 人工分钟" tone="verm" />
      </div>
      {data.rewards.length === 0 ? (
        <Empty title="还没有效果数据" hint="成稿发布后，把播放、互动、增粉和线索记进来，复盘才有依据。" />
      ) : (
        <table className="folio-table">
          <thead><tr><th>成稿</th><th>渠道</th><th>播放</th><th>互动</th><th>增粉</th><th>线索</th><th>日期</th></tr></thead>
          <tbody>
            {data.rewards.map((reward) => (
              <tr key={reward.id}>
                <td>{reward.deliverableTitle}</td>
                <td>{reward.channel}</td>
                <td className="folio-mono">{reward.views || '—'}</td>
                <td className="folio-mono">{reward.engagements || '—'}</td>
                <td className="folio-mono">{reward.newFollowers || '—'}</td>
                <td className="folio-mono">{reward.leads || '—'}</td>
                <td><When iso={reward.loggedAt} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {data.deliverables.filter((x) => x.status !== 'published').length > 0 && (
        <div className="folio-note">
          <p>{data.deliverables.filter((x) => x.status !== 'published').length} 篇成稿还没标发布。发布后在成品台点「记录发布」，效果数据才挂得上。</p>
        </div>
      )}
    </section>
  )
}

export function ConnectBody({ tools }) {
  return (
    <div className="folio-connect">
      <p>知流 Folio 的工具在任何对话里都能用。直接说人话，Agent 自己会选：</p>
      <ul className="folio-tool-list">
        {tools.map((tool) => (
          <li key={tool.name}>
            <code>{tool.name}</code>
            <span>{tool.hint}</span>
          </li>
        ))}
      </ul>
      <p className="folio-muted">数据在本机 <code>~/.dsh/zhiliu-folio</code>，不上传。</p>
    </div>
  )
}

export function ViewHead({ eyebrow, title, sub, actions }) {
  return (
    <header className="folio-view-head">
      <div className="folio-view-title">
        <span className="folio-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {sub && <div className="folio-view-sub">{sub}</div>}
      </div>
      {actions && <div className="folio-view-actions">{actions}</div>}
    </header>
  )
}

function PublishModal({ title, onClose, onSave }) {
  const [channel, setChannel] = useState('X')
  const [url, setUrl] = useState('')
  return (
    <Modalish title="记录发布" hint={title} onClose={onClose}>
      <label className="folio-field"><span>渠道</span>
        <input className="folio-input" value={channel} onChange={(e) => setChannel(e.target.value)} placeholder="X" />
      </label>
      <label className="folio-field"><span>链接（可选）</span>
        <input className="folio-input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" />
      </label>
      <div className="folio-modal-actions">
        <button type="button" className="folio-btn is-dark" onClick={() => onSave({ channel, url })}>记下</button>
        <button type="button" className="folio-btn is-quiet" onClick={onClose}>取消</button>
      </div>
    </Modalish>
  )
}

function RewardModal({ title, onClose, onSave }) {
  const [values, setValues] = useState({ channel: '', views: '', engagements: '', newFollowers: '', leads: '', note: '' })
  const set = (key) => (event) => setValues({ ...values, [key]: event.target.value })
  const number = (key) => values[key] === '' ? undefined : Number(values[key])
  return (
    <Modalish title="记录效果" hint={title} onClose={onClose}>
      <div className="folio-grid-2">
        <label className="folio-field"><span>渠道</span><input className="folio-input" value={values.channel} onChange={set('channel')} placeholder="X" /></label>
        <label className="folio-field"><span>播放/阅读</span><input className="folio-input" inputMode="numeric" value={values.views} onChange={set('views')} /></label>
        <label className="folio-field"><span>互动</span><input className="folio-input" inputMode="numeric" value={values.engagements} onChange={set('engagements')} /></label>
        <label className="folio-field"><span>新增关注</span><input className="folio-input" inputMode="numeric" value={values.newFollowers} onChange={set('newFollowers')} /></label>
        <label className="folio-field"><span>线索</span><input className="folio-input" inputMode="numeric" value={values.leads} onChange={set('leads')} /></label>
      </div>
      <label className="folio-field"><span>数据口径（可选）</span><input className="folio-input" value={values.note} onChange={set('note')} placeholder="例如：发布 48 小时数据" /></label>
      <div className="folio-modal-actions">
        <button
          type="button"
          className="folio-btn is-dark"
          onClick={() => onSave({
            channel: values.channel,
            views: number('views'),
            engagements: number('engagements'),
            newFollowers: number('newFollowers'),
            leads: number('leads'),
            note: values.note,
          })}
        >记下</button>
        <button type="button" className="folio-btn is-quiet" onClick={onClose}>取消</button>
      </div>
    </Modalish>
  )
}

function Modalish({ title, hint, children, onClose }) {
  return <Modal title={title} hint={hint} onClose={onClose}>{children}</Modal>
}
