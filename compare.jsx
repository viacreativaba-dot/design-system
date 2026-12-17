import { useState } from 'react'
import { ChevronRight } from '@openai/apps-sdk-ui/components/Icon'
import { SETS } from './data.js'
import { COMPONENTS } from './components.js'
import { REAL, REAL_SIZE } from './real.js'

// The same part in the running Möbius, once in the theme it comes with and once in Armin's.
const WHO = [['mobius', 'Möbius'], ['armin', 'Armin']]
const EXTRA = { 'x-sidebar': ['Sidebar row', 'A chat in the sidebar.'], 'x-title': ['Titles in Settings', 'The title of a page and of a group.'] }
// What a measure cannot say.
const NOTE = { question: 'Möbius puts the answers side by side as small boxes. Armin puts each answer in its own full row.', error: 'The warning sign is red in Möbius and purple with Armin.', composer: 'Möbius has a light glow around the field. Armin has none.' }
// The differences people see first.
const FIRST = ['composer', 'question', 'message', 'progress', 'row', 'switch', 'x-sidebar', 'menu', 'error', 'marker', 'x-title']
const rowsOf = (id, theme) => { const t = theme === 'light' ? 1 : 0; return REAL[id].filter(r => r[2][t] !== r[3][t]).map(([part, what, a, b, c]) => ({ part, what, a: a[t], b: b[t], ca: c?.[t], cb: c?.[t + 2] })) }

function Picture({ id, who, name, label, theme }) {
  const [lost, setLost] = useState(false), [w, h] = REAL_SIZE[id]
  return (
    <figure className={`cp-fig is-${theme}`}><figcaption>{name}</figcaption>
      <div>{lost ? <span className="cp-lost">The picture could not load.</span> : <img src={`/app-assets/by-id/${window.mobius.appId}/static/store/real/${id}-${who}-${theme}.webp`} width={w} height={h} loading="lazy" decoding="async" alt={`${label} in ${name}, ${theme}`} onError={() => setLost(true)} />}</div></figure>)
}
const Value = ({ text, color, who }) => <td data-who={who}><span className="cp-val">{color && text !== 'None' && <i aria-hidden="true" style={{ background: color }} />}{text}</span></td>
const Table = ({ rows, label }) => (
  <table className="cp-table"><caption className="ds-sr">{label}, what is different</caption><thead><tr><th scope="col">What</th>{WHO.map(([k, n]) => <th scope="col" key={k}>{n}</th>)}</tr></thead>
    <tbody>{rows.map(r => <tr key={r.part + r.what}><th scope="row">{r.part && <>{r.part}<small>{r.what}</small></>}</th><Value text={r.a} color={r.ca} who="Möbius" /><Value text={r.b} color={r.cb} who="Armin" /></tr>)}</tbody></table>)

export function Today({ id, theme }) {
  const label = EXTRA[id]?.[0] || COMPONENTS.find(c => c.id === `component/${id}`).name, rows = rowsOf(id, theme)
  return (
    <div className="ds-frame cp">
      <div className="cp-pair">{WHO.map(([who, name]) => <Picture key={who + theme} {...{ id, who, name, label, theme }} />)}</div>
      {NOTE[id] && <p className="cp-note">{NOTE[id]}</p>}
      {rows.length > 0 ? <Table rows={rows} label={label} /> : !NOTE[id] && <p className="cp-note">Same shape and size. Only the colors differ.</p>}
    </div>)
}

export function Compare({ theme, go }) {
  const all = [...new Set([...FIRST, ...COMPONENTS.map(c => c.id.slice(10))])].filter(id => REAL[id]), differs = id => rowsOf(id, theme).length > 0 || NOTE[id]
  const nameOf = id => EXTRA[id]?.[0] || COMPONENTS.find(c => c.id === `component/${id}`).name
  const part = id => (
    <section className="ds-block" key={id}><h2>{EXTRA[id] ? nameOf(id) : <button type="button" className="cp-go" onClick={() => go(`component/${id}`)}>{nameOf(id)}<ChevronRight width={16} height={16} aria-hidden="true" /></button>}</h2><Today id={id} theme={theme} /></section>)
  const his = Object.fromEntries(SETS.armin.colors.map(c => [c.name, c])), pairs = SETS.mobius.colors.filter(c => his[c.name] && c[theme] !== his[c.name][theme]), shared = SETS.mobius.colors.filter(c => his[c.name]).length
  const more = all.filter(differs), same = all.filter(id => !differs(id))
  return (
    <>
      <header className="ds-title"><div><h1>Möbius and Armin</h1><p>The same parts in the running Möbius, in the theme everyone gets and in Armin Designer Current Theme. Measured in the code from 16 December 2026.</p></div></header>
      <p className="cp-sum">{more.length} of {all.length} parts have another shape, size or role of color. {pairs.length} of {shared} shared colors have another value.</p>
      {more.map(part)}
      <section className="ds-block"><h2>Colors</h2><div className="ds-frame cp"><Table label="Colors" rows={pairs.map(c => ({ part: c.name, what: c.css, a: c[theme], b: his[c.name][theme], ca: c[theme], cb: his[c.name][theme] }))} /></div></section>
      {same.length > 0 && <><h2 className="cp-h">Only the colors differ</h2>{same.map(part)}</>}
    </>)
}

export const COMPARE_CSS = `
.cp-pair { display: grid; grid-template-columns: 1fr 1fr; } .cp-fig { display: flex; flex-direction: column; min-width: 0; margin: 0; background: #000; color: #a8a8a8; } .cp-fig.is-light { background: #fff; color: #6b6864; } .cp-fig + .cp-fig { border-left: 1px solid var(--border); }
.cp-fig figcaption { padding: 12px 16px 0; font-size: 13px; line-height: 20px; font-weight: 500; } .cp-fig > div { flex: 1; display: grid; place-items: center; min-height: 112px; padding: 4px 0 12px; } .cp-fig img { display: block; max-width: 100%; height: auto; } .cp-lost { font-size: 13px; }
.cp-note { margin: 0; padding: 12px 16px; border-top: 1px solid var(--border); font-size: 14px; line-height: 20px; color: var(--muted); } .cp-sum { margin: -12px 0 0; padding: 12px 16px; border: 1px solid var(--border); border-radius: 12px; font-size: 14px; line-height: 20px; } .cp-sum + .ds-block { margin-top: 28px; }
.cp-table { width: 100%; table-layout: fixed; border-collapse: collapse; border-top: 1px solid var(--border); font-size: 14px; line-height: 20px; } .cp > .cp-table:first-child { border-top: 0; } .cp-table th, .cp-table td { padding: 10px 16px; text-align: left; vertical-align: top; font-weight: 400; overflow-wrap: anywhere; } .cp-table thead th { color: var(--muted); font-size: 13px; } .cp-table tbody tr { border-top: 1px solid var(--border-light, var(--border)); } .cp-table small { display: block; color: var(--muted); font-size: 13px; }
.cp-val { display: flex; gap: 8px; font-variant-numeric: tabular-nums; } .cp-val i { flex: none; width: 16px; height: 16px; margin-top: 2px; border-radius: 5px; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text) 24%, transparent); }
.ds .cp-go { position: relative; display: inline-flex; align-items: center; gap: 4px; padding: 0; border: 0; background: transparent; font: inherit; color: var(--text); cursor: pointer; } .cp-go::after { content: ''; position: absolute; inset: -10px -8px; } .cp-go svg { color: var(--muted); }
.cp-h { margin: 56px 0 -16px; font-size: 20px; line-height: 28px; font-weight: 600; }
@media (max-width: 640px) { .cp-pair { grid-template-columns: minmax(0, 1fr); } .cp-fig + .cp-fig { border-left: 0; border-top: 1px solid var(--border); } .cp-fig > div { min-height: 88px; justify-items: start; } .cp-table th, .cp-table td { padding: 10px 12px; } .cp-table { font-size: 13px; } }
/* The examples below the pictures follow the set too. */
[data-set=mobius] { --x-send: var(--d-accent); --x-send-text: #fff; --x-on: var(--d-action-fill); --x-used: var(--d-accent); --x-track: color-mix(in srgb, var(--d-text) 10%, transparent); --x-card: var(--d-surface); --x-tab: var(--d-border-light); --x-error: 12px; --x-marker: 12px; --x-q: 14px; --x-empty: 17px; --x-weight: 600; }
[data-set=armin] { --x-send: var(--d-action-fill); --x-send-text: var(--d-action-label); --x-on: var(--d-muted); --x-used: var(--d-action-fill); --x-track: var(--d-surface-2); --x-card: var(--d-bg); --x-tab: transparent; --x-error: 16px; --x-marker: 8px; --x-q: 16px; --x-empty: 15px; --x-weight: 500; }
.ds .s-round.is-send { background: var(--x-send); color: var(--x-send-text); } .ds .s-switch.is-on { background: var(--x-on); } .ds .s-bar-track { background: var(--x-track); } .ds .s-bar:not(.is-warn, .is-bad) .s-bar-track i { background: var(--x-used); }
.ds .s-card:not(.s-dialog) { background: var(--x-card); } .ds .s-tabs > span:not(.is-on) { border-color: var(--x-tab); } .ds .s-error { border-radius: var(--x-error); } .ds .s-marker { border-radius: var(--x-marker); } .ds .s-marker b { font-weight: var(--x-weight); } .ds .s-q:not(.is-bare) { border-radius: var(--x-q); } .ds .s-empty b { font-size: var(--x-empty); }
.ds .s-btn:is(.is-filled, .is-soft) { font-weight: var(--x-weight); }
[data-set=armin][data-ex=dark] { --x-on: color-mix(in srgb, var(--d-muted) 85%, var(--d-bg)); }
[data-set=armin] .s-search { box-shadow: none; } [data-set=armin] .s-q > div:nth-of-type(1) { flex-direction: column; align-items: stretch; gap: 4px; margin-inline: -10px; } [data-set=armin] .s-q label { border-color: transparent; padding: 6px 10px; font-size: 14px; } [data-set=armin] .s-q label.is-on { border-color: transparent; background: var(--d-surface-2); font-weight: 600; } [data-set=armin] .s-error > svg { color: var(--d-accent); }
`
