import React, { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'

export const Mark = ({ size = 16 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3.5h6.5L15 7v9.5H5z" />
    <path d="M11.5 3.5V7H15" />
    <path d="M7.5 10h5M7.5 12.5h5M7.5 15h3" />
  </svg>
)

export const icons = {
  spark: <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3M4.7 4.7l2.1 2.1M13.2 13.2l2.1 2.1M15.3 4.7l-2.1 2.1M6.8 13.2l-2.1 2.1" /></svg>,
  plus: <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M10 4v12M4 10h12" /></svg>,
  arrow: <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>,
  up: <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 12l4-4 4 4" /></svg>,
  close: <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M5 5l10 10M15 5L5 15" /></svg>,
  link: <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12l4-4M7.5 6.5l1-1a3 3 0 014.2 4.2l-1 1M12.5 13.5l-1 1a3 3 0 01-4.2-4.2l1-1" /></svg>,
  check: <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>,
  refresh: <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 10.2 4M16 4v4h-4" /></svg>,
  copy: <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="7" width="9" height="9" rx="1.6" /><path d="M13 7V4.6A1.6 1.6 0 0011.4 3H4.6A1.6 1.6 0 003 4.6v6.8A1.6 1.6 0 004.6 13H7" /></svg>,
  pin: <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l5 5-3 1-2 4-4-4 4-2zM8 12l-4 5" /></svg>,
  book: <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4.5h5.5A2.5 2.5 0 0111 7v9a2 2 0 00-2-2H3zM17 4.5h-3.5A2.5 2.5 0 0011 7v9a2 2 0 012-2h4z" /></svg>,
}

export function Chip({ tone = '', children, as = 'span', ...rest }) {
  const Tag = as
  return <Tag className={'folio-chip' + (tone ? ' is-' + tone : '')} {...rest}>{children}</Tag>
}

export function Empty({ title, hint, children }) {
  return (
    <div className="folio-empty">
      <div className="folio-empty-mark" aria-hidden="true"><Mark size={22} /></div>
      <p className="folio-empty-title">{title}</p>
      {hint && <p className="folio-empty-hint">{hint}</p>}
      {children && <div className="folio-empty-actions">{children}</div>}
    </div>
  )
}

export function Stat({ label, value, hint, tone }) {
  return (
    <div className={'folio-stat' + (tone ? ' is-' + tone : '')}>
      <span className="folio-stat-label">{label}</span>
      <strong className="folio-stat-value">{value}</strong>
      {hint && <span className="folio-stat-hint">{hint}</span>}
    </div>
  )
}

export function Modal({ title, hint, children, onClose, width = 560, className = '' }) {
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return createPortal(
    <div className="folio-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose?.() }}>
      <section className={'folio-modal ' + className} role="dialog" aria-modal="true" aria-label={title} style={{ '--folio-modal-width': width + 'px' }}>
        <header className="folio-modal-head">
          <div>
            <h2>{title}</h2>
            {hint && <p>{hint}</p>}
          </div>
          <button type="button" className="folio-icon-btn" onClick={onClose} aria-label="关闭">{icons.close}</button>
        </header>
        <div className="folio-modal-body">{children}</div>
      </section>
    </div>,
    document.body,
  )
}

export function Drawer({ children, onClose, label = '详情' }) {
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return createPortal(
    <div className="folio-scrim is-right" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose?.() }}>
      <aside className="folio-drawer" role="dialog" aria-modal="true" aria-label={label}>{children}</aside>
    </div>,
    document.body,
  )
}

function inline(text) {
  const nodes = []
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let match
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('**')) nodes.push(<strong key={match.index}>{token.slice(2, -2)}</strong>)
    else if (token.startsWith('`')) nodes.push(<code key={match.index}>{token.slice(1, -1)}</code>)
    else {
      const label = token.slice(1, token.indexOf(']'))
      const href = token.slice(token.indexOf('](') + 2, -1)
      nodes.push(<a key={match.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)
    }
    last = match.index + token.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

/** 只渲染我们写出来的那几种 Markdown：标题、段落、列表、引用、加粗、行内代码、链接。 */
export function Markdown({ text = '' }) {
  const blocks = useMemo(() => {
    const lines = String(text).replace(/\r\n/g, '\n').split('\n')
    const out = []
    let paragraph = []
    let list = null
    let code = null
    const flush = () => {
      if (paragraph.length) { out.push({ type: 'p', text: paragraph.join(' ') }); paragraph = [] }
      if (list) { out.push({ type: 'ul', items: list }); list = null }
    }
    for (const line of lines) {
      if (line.trim().startsWith('```')) {
        if (code) { out.push({ type: 'code', text: code.join('\n') }); code = null }
        else { flush(); code = [] }
        continue
      }
      if (code) { code.push(line); continue }
      const heading = /^(#{1,3})\s+(.*)$/.exec(line)
      if (heading) { flush(); out.push({ type: 'h', level: heading[1].length, text: heading[2] }); continue }
      if (/^\s*[-*]\s+/.test(line)) { paragraph.length && (out.push({ type: 'p', text: paragraph.join(' ') }), paragraph = []); (list ||= []).push(line.replace(/^\s*[-*]\s+/, '')); continue }
      if (/^>\s?/.test(line)) { flush(); out.push({ type: 'quote', text: line.replace(/^>\s?/, '') }); continue }
      if (!line.trim()) { flush(); continue }
      if (list) { flush() }
      paragraph.push(line.trim())
    }
    if (code) out.push({ type: 'code', text: code.join('\n') })
    flush()
    return out
  }, [text])

  return (
    <div className="folio-md">
      {blocks.map((block, index) => {
        if (block.type === 'h') {
          const Tag = block.level === 1 ? 'h2' : block.level === 2 ? 'h3' : 'h4'
          return <Tag key={index}>{inline(block.text)}</Tag>
        }
        if (block.type === 'ul') return <ul key={index}>{block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>
        if (block.type === 'quote') return <blockquote key={index}>{inline(block.text)}</blockquote>
        if (block.type === 'code') return <pre key={index}>{block.text}</pre>
        return <p key={index}>{inline(block.text)}</p>
      })}
    </div>
  )
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function Spinner({ label = '读取中' }) {
  return <span className="folio-spinner" role="status" aria-label={label} />
}

export function When({ iso }) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  const days = Math.floor((Date.now() - date.getTime()) / 86400000)
  const label = days <= 0 ? '今天' : days === 1 ? '昨天' : days < 30 ? `${days} 天前` : `${date.getMonth() + 1} 月 ${date.getDate()} 日`
  return <time dateTime={iso}>{label}</time>
}
