import { Fragment, useState } from 'react'
import { ChevronRight } from '@openai/apps-sdk-ui/components/Icon'
import { SETS, EASE, SHADOWS, BY_ID, valueOf } from './data.js'
import { COMPONENTS, GROUPS } from './components.js'
import { ICONS, ICONS_2 } from './icons.js'
import { EXAMPLES, STATE_BLOCKS, WAITS, Preview, Mini, YesNo } from './samples.jsx'
import { GUIDE, TODO, WRITING } from './guide.js'
import { Today } from './compare.jsx'
import { REAL } from './real.js'

export const Dot = () => <span className="ds-dot" role="img" aria-label="Not in Möbius yet" title="Not in Möbius yet" />
export const Title = ({ name, text, children }) => <header className="ds-title"><div><h1>{name}</h1>{text && <p>{text}</p>}</div>{children}</header>

const Item = ({ item, mark, value, onOpen }) => (
  <button type="button" className="ds-item" onClick={() => onOpen(item.base.id)}>
    {mark}
    <span className="ds-item-main"><b>{item.base.name || item.base.id}</b><small>{item.now.use || item.base.css}</small></span>
    <span className="ds-val">{value}</span>
    {item.pending && <Dot />}
  </button>)

const WithPreview = ({ theme, children }) => <div className="ds-grid"><div>{children}</div><aside className="ds-stage" aria-label={`Preview, ${theme} theme`}><Preview /></aside></div>

export function Overview({ go, get, src, theme }) {
  const { colors: COLORS, text: TEXT, sizes: SIZES } = SETS[src], total = SIZES.reduce((n, g) => n + g.items.length, 0)
  const cards = [
    ['component/button', 'Components', `${COMPONENTS.length} parts with examples, states and rules.`, <Mini />],
    ['colors', 'Colors', `${COLORS.length} colors, each for dark and light.`, <span className="ds-ov-sw">{COLORS.slice(0, 14).map(c => <i key={c.id} style={{ background: get(c.id).now[theme] }} />)}</span>],
    ['text', 'Text', `${TEXT.length} text styles in the system font.`, <span className="ds-ov-aa">{TEXT.slice(0, 5).map(t => { const n = get(t.id).now; return <span key={t.id} style={{ fontSize: n.size * 1.4, fontWeight: n.weight }}>Aa</span> })}</span>],
    ['icons', 'Icons', `${ICONS.reduce((n, g) => n + g.items.length, 0) + ICONS_2.length} system icons and where they are used.`, <span className="ds-ov-ic">{ICONS[0].items.slice(0, 5).map(i => <i.Glyph key={i.id} width={22} height={22} />)}</span>],
    ['sizes', 'Sizes', `${total} sizes for space, corners and controls.`, <span className="ds-ov-sz">{[8, 12, 16, 20, 24, 32].map(v => <i key={v} style={{ width: v, height: v, borderRadius: v / 4 }} />)}</span>],
    ['motion', 'Motion', 'How long things take and how they slow down.', <svg viewBox="0 0 120 60" width="120" height="60" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 56C26 56 4 4 116 4" /></svg>],
  ]
  return (
    <>
      <Title name="Design System" text="How Möbius looks and behaves. Saving here does not change Möbius. Send the changes to an agent when they are ready." />
      <div className="ds-ov">{cards.map(([id, name, text, art]) => (
        <section key={id}><div className="ds-ov-art" aria-hidden="true">{art}</div><h2><button type="button" onClick={() => go(id)}>{name}</button></h2><p>{text}</p></section>))}</div>
    </>)
}

export const Colors = ({ get, src, theme, onOpen }) => <><Title name="Colors" text={src === 'armin' ? 'The colors of Armin Designer Current Theme. Möbius itself has its own.' : 'The colors everyone gets with Möbius. Pick by the job, not by how it looks.'} /><WithPreview theme={theme}><div className="ds-list">{SETS[src].colors.map(b => { const i = get(b.id); return <Item key={b.id} item={i} onOpen={onOpen} value={i.now[theme]} mark={<span aria-hidden="true" className="ds-sw" style={{ background: i.now[theme] }} />} /> })}</div></WithPreview></>

export const Type = ({ get, src, theme, onOpen }) => (
  <><Title name="Text" text={src === 'armin' ? 'The text styles of Armin Designer Current Theme. Weight 600 for titles, 400 for reading.' : 'The main text styles in Möbius. They have no shared names yet, and the code uses 27 different text sizes.'} />
    <div className="ds-list">{SETS[src].text.map(b => { const i = get(b.id), n = i.now; return (
      <button type="button" key={b.id} className="ds-item is-type" onClick={() => onOpen(b.id)}>
        <span className="ds-item-main"><span style={{ fontSize: n.size, lineHeight: `${n.line}px`, fontWeight: n.weight }}>The agent finished your page</span><small>{b.name}. {n.use}</small></span>
        <span className="ds-val">{valueOf('text', n, theme)}, {n.weight}</span>{i.pending && <Dot />}
      </button>) })}</div></>)

export const Sizes = ({ get, src, theme, onOpen }) => (
  <><Title name="Sizes" text={src === 'armin' ? 'Space, corners and control heights in Armin Designer Current Theme.' : 'What Möbius uses today. Most sizes have no shared name yet, and the code uses 22 different corners.'} />
    <WithPreview theme={theme}>{SETS[src].sizes.map(g => <section className="ds-group" key={g.title}><h2>{g.title}</h2><div className="ds-list">{g.items.map(b => {
      const i = get(b.id), v = i.now.value, corner = g.title === 'Corners'
      const st = g.title === 'Space' ? { width: Math.min(v, 48), height: 12 } : corner ? { borderTopLeftRadius: Math.min(v, 30) } : { width: 48, height: Math.min(v, 44), borderRadius: 8, background: 'var(--surface-2)' }
      return <Item key={b.id} item={i} onOpen={onOpen} value={valueOf('size', i.now)} mark={<span aria-hidden="true" className="ds-mark"><i className={corner ? 'is-corner' : undefined} style={st} /></span>} /> })}</div></section>)}</WithPreview></>)

export const Depth = () => (
  <><Title name="Depth" text="In Möbius depth comes from a lighter surface. Only things that float over content get a shadow." />
    <div className="ds-depth">{SHADOWS.map(s => <figure key={s.name}><div><span style={{ boxShadow: s.css }} /></div><figcaption><b>{s.name}</b><p>{s.where}</p><code>{s.text}</code></figcaption></figure>)}</div></>)

export function Motion({ get, src, onOpen }) {
  const TIMES = SETS[src].times
  const [on, setOn] = useState(false)
  return (
    <><Title name="Motion" text="Short, and only to show what changed. Everything slows down at the end, nothing bounces." />
      <div className="ds-list">{TIMES.map(b => <Item key={b.id} item={get(b.id)} onOpen={onOpen} value={valueOf('time', get(b.id).now)} />)}
        <div className="ds-item is-plain"><span className="ds-item-main"><b>motion/ease</b><small>Fast start, soft stop. Some older parts still use their own curve.</small></span><span className="ds-val">{EASE}</span></div></div>
      <section className="ds-block"><h2>See the difference</h2><div className="ds-frame"><div className="ds-demo is-left">
        {TIMES.map(b => <div className="ds-move" key={b.id}><span>{b.name}</span><div><i className={on ? 'is-on' : ''} style={{ transitionDuration: `${get(b.id).now.ms}ms`, transitionTimingFunction: EASE }} /></div></div>)}
        <button type="button" className="s-btn is-outline" onClick={() => setOn(!on)}>Play</button></div></div>
        <p className="ds-sub">With reduced motion turned on in the system, things change at once.</p></section></>)
}

const IconTile = ({ item, onOpen }) => (
  <button type="button" className="ds-tile" onClick={() => onOpen(item.base.id)}>
    <item.base.Glyph width={24} height={24} aria-hidden="true" />
    <span>{item.base.name.split(/(?=[A-Z][a-z])/).map((w, n) => <Fragment key={n}>{n > 0 && <wbr />}{w}</Fragment>)}</span>
    {item.pending && <Dot />}
  </button>)

export function Icons({ get, onOpen }) {
  const [q, setQ] = useState('')
  const hit = b => `${b.name} ${b.where} ${get(b.id).now.use}`.toLowerCase().includes(q.trim().toLowerCase())
  const groups = [...ICONS, { title: 'Second set (Lucide)', note: `${ICONS_2.length} icons come from another set with a different line. ${ICONS_2.filter(i => i.same).length} of them already exist in the main one.`, items: ICONS_2 }]
    .map(g => ({ ...g, items: g.items.filter(hit) })).filter(g => g.items.length)
  return (
    <>
      <Title name="Icons" text="Every system icon in Möbius. Open one to see where it is used." />
      <div className="ds-find"><label htmlFor="ds-find">Find an icon</label><input id="ds-find" className="ds-in" type="search" autoComplete="off" value={q} onChange={e => setQ(e.target.value)} /></div>
      {groups.map(g => <section className="ds-group" key={g.title}><h2>{g.title}</h2>{g.note && <p className="ds-sub ds-note">{g.note}</p>}<div className="ds-tiles">{g.items.map(b => <IconTile key={b.id} item={get(b.id)} onOpen={onOpen} />)}</div></section>)}
      {groups.length === 0 && <div className="ds-empty"><b>No icon matches</b>Try a shorter word, such as arrow or file.</div>}
    </>)
}

const Block = ({ x }) => (
  <section className="ds-block"><h2>{x.title}</h2>{x.note && <p className="ds-sub">{x.note}</p>}
    <div className="ds-frame"><div className="ds-demo">{x.el}</div><details><summary><ChevronRight width={14} height={14} aria-hidden="true" />Show code</summary><pre tabIndex={0}>{x.code}</pre></details></div></section>)

const nameOf = id => BY_ID[id]?.name || NAV.flatMap(g => g[1]).find(x => x[0] === id)?.[1]
const Open = ({ items, go, ask, link }) => <div className="ds-list">{items.map(t => (
  <div className="ds-change" key={t.id}>
    <div className="ds-item-main"><b>{t.title}</b><p className="ds-diff">{t.text}</p></div>
    <div className="ds-acts">{link && <button type="button" className="ds-btn" aria-label={`Open ${nameOf(t.at)}`} onClick={() => go(t.at)}>Open</button>}<button type="button" className="ds-btn" aria-label={`Send to agent: ${t.title}`} onClick={() => ask(t)}>Send to agent</button></div>
  </div>))}</div>
const StillOpen = ({ at, ...p }) => { const items = TODO.filter(t => t.at === at); return items.length > 0 && <section className="ds-block"><h2>Still open in Möbius</h2><Open items={items} {...p} /></section> }

export const States = p => <><Title name="States" text="Every part answers the same way, so people learn it once." />{STATE_BLOCKS.map(x => <Block key={x.title} x={x} />)}<StillOpen at="states" {...p} /></>

export const Waiting = ({ go }) => (
  <><Title name="Waiting" text="What to show depends on how long it takes." />
    <div className="ds-list">{WAITS.map(([time, what, why, el]) => <div className="ds-wait" key={time}><div><small>{time}</small><b>{what}</b><p>{why}</p></div><div className="ds-demo">{el}</div></div>)}</div>
    <div className="ds-next"><button type="button" className="ds-btn" onClick={() => go('component/spinner')}>See Spinner</button><button type="button" className="ds-btn" onClick={() => go('component/progress')}>See Progress bar</button></div></>)

export const Writing = () => (
  <><Title name="Writing" text="Short, calm and exact. The person always knows what happened and what comes next." />
    <div className="ds-list">{WRITING.map(([name, rule, [yes, no]]) => (
      <div className="ds-write" key={name}><div><b>{name}</b><p>{rule}</p></div>
        <div><p><YesNo ok /><span><span className="ds-sr">Write: </span>{yes}</span></p><p className="is-no"><YesNo /><span><span className="ds-sr">Not: </span>{no}</span></p></div></div>))}</div></>)

export const Todo = p => (
  <><Title name="To do" text="Where Möbius does not follow its own rules yet. Each one was checked in the code on 15 and 16 December 2026." />
    {[['First', t => t.now], ['Later', t => !t.now]].map(([h, f]) => <section className="ds-block" key={h}><h2>{h}</h2><Open items={TODO.filter(f)} link {...p} /></section>)}</>)

export function Component({ id, get, theme, onOpen, go, ask }) {
  const i = get(id), b = i.base, src = get('bg/page').base.src, ex = EXAMPLES[id.slice(10)], g = GUIDE[id.slice(10)]
  const at = COMPONENTS.findIndex(c => c.id === id), next = COMPONENTS[at + 1]
  return (
    <>
      <Title name={b.name} text={b.what}>{i.pending && <Dot />}<span className="ds-status">{i.now.state}</span><button type="button" className="ds-btn" aria-label={`Edit ${b.name}`} onClick={() => onOpen(id)}>Edit</button></Title>
      {REAL[id.slice(10)] && <section className="ds-block"><h2>In Möbius now</h2><Today id={id.slice(10)} theme={theme} /></section>}
      {ex.blocks.map(x => <Block key={x.title} x={x} />)}
      <section className="ds-block"><h2>When to use it</h2>
        <div className="ds-pair">{[[true, 'Do', i.now.use], [false, 'Avoid', i.now.avoid]].map(([ok, label, text], n) => (
          <div className="ds-frame" key={label}>{ex.pair && <div className="ds-demo">{ex.pair[n]}</div>}<div className={`ds-rule${ok ? '' : ' is-no'}`}><YesNo ok={ok} /><div><b>{label}</b><p>{text}</p>{(ok ? g.do : g.dont).map(r => <p key={r}>{r}</p>)}</div></div></div>))}</div></section>
      {g.instead.length > 0 && <section className="ds-block"><h2>Use something else when</h2><div className="ds-list">{g.instead.map(([why, to]) => <button type="button" className="ds-item is-go" key={to + why} onClick={() => go(`component/${to}`)}><span className="ds-item-main">{why}</span><span className="ds-val">{nameOf(`component/${to}`)}</span><ChevronRight width={16} height={16} aria-hidden="true" /></button>)}</div></section>}
      <section className="ds-block"><h2>Measures</h2>
        <div className="ds-list"><table className="ds-table"><thead><tr><th scope="col">Part</th><th scope="col">Token</th><th scope="col">Value</th></tr></thead><tbody>{b.parts.map(([part, both]) => {
          const ref = both[src] || both
          const t = BY_ID[ref] && get(ref)?.base; return <tr key={part}><th scope="row">{part}</th><td>{t && !t.bare ? <button type="button" onClick={() => onOpen(ref)}>{ref}</button> : <span className="ds-none">No token yet</span>}</td><td>{t ? valueOf(t.kind, get(ref).now, theme) : ref}</td></tr> })}</tbody></table></div></section>
      <section className="ds-block"><h2>Accessibility</h2><ul className="ds-points">{b.access.map(a => <li key={a}>{a}</li>)}</ul></section>
      <StillOpen at={id} go={go} ask={ask} />
      <p className="ds-sub ds-src">In code: <code>{b.code}</code></p>
      {next && <div className="ds-next"><button type="button" className="ds-btn" onClick={() => go(next.id)}>Next: {next.name}</button></div>}
    </>)
}

export const NAV = [
  ['Foundations', [['overview', 'Overview'], ['looks', 'Looks'], ['compare', 'Möbius and Armin'], ['colors', 'Colors'], ['text', 'Text'], ['sizes', 'Sizes'], ['depth', 'Depth'], ['motion', 'Motion'], ['icons', 'Icons'], ['states', 'States'], ['waiting', 'Waiting'], ['writing', 'Writing']]],
  ...GROUPS.map(g => [g, COMPONENTS.filter(c => c.group === g).map(c => [c.id, c.name])]),
  ['Team', [['todo', 'To do'], ['changes', 'Changes'], ['history', 'History']]],
]
