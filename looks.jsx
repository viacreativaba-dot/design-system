import { useEffect, useRef, useState } from 'react'
import { Check, Plus } from '@openai/apps-sdk-ui/components/Icon'
import { contrast } from './data.js'
import { LOOKS, LOOK, mainOf } from './looks.js'
import { canWear } from './wear.js'
import { Title } from './pages.jsx'
import { Maker, Mini, useFonts } from './maker.jsx'
import { START } from './mine.js'

const ROWS = [['--bg', 'Page'], ['--surface', 'Cards'], ['--text', 'Text'], ['--muted', 'Helper text'], ['--accent', 'Small details']]
const VIEWS = [['chat', 'Chat'], ['settings', 'Settings']]

// Pictures of the real Möbius wearing the look, with sample chats. One file holds
// both themes, dark on top and light below; the page shows the half it needs.
const picture = (look, view, size) => `/app-assets/by-id/${window.mobius.appId}/static/store/looks/${look.id}-${view}-${size}.webp`
function Screen({ look, theme, view }) {
  const [lost, setLost] = useState(false)
  if (lost) return null
  return (
    <picture className="lk-screen" data-half={theme}>
      <source media="(max-width: 640px)" srcSet={picture(look, view, 'phone')} width={390} height={700} />
      <img src={picture(look, view, 'desktop')} width={1280} height={760} decoding="async" onError={() => setLost(true)}
        alt={`Möbius ${view} in ${look.id === 'mobius' ? 'the theme it comes with' : look.name}, ${theme}`} />
    </picture>)
}
// What the page really wears, for a theme this app did not make.
const onPage = theme => {
  const root = document.documentElement, css = getComputedStyle(root)
  if ((root.getAttribute('data-theme') === 'light' ? 'light' : 'dark') !== theme) return null
  const out = Object.fromEntries(ROWS.map(([k]) => [k, css.getPropertyValue(k).trim()]))
  return Object.values(out).every(v => /^#[0-9a-f]{6}$/i.test(v)) ? out : null
}

const Swatch = ({ c }) => <i aria-hidden="true" style={{ background: c }} />

export function Looks({ theme, inUse, wearing, onUse, mine, onSave, onDelete, peek, onTour }) {
  const [id, setId] = useState(inUse)
  const seen = useRef(inUse)
  // The look can also change outside this page. Follow it once.
  if (seen.current !== inUse) { if (id === seen.current) setId(inUse); seen.current = inUse }
  const [view, setView] = useState('chat')
  const [making, setMaking] = useState(null)
  // The tour points at the button, so a look that is not on yet has to be picked.
  useEffect(() => { if (peek && id === inUse) setId(inUse === 'clear' ? 'sharp' : 'clear') }, [peek])
  const all = [...LOOKS, ...mine.map(r => LOOK[r.id])]
  useFonts(mine.map(r => LOOK[r.id].google))
  const look = LOOK[id], own = id === 'mobius', now = inUse === 'mobius' ? onPage(theme) : LOOK[inUse][theme], next = look[theme]
  const ratio = Math.min(contrast(next['--muted'], next['--bg']), contrast(next['--muted'], next['--surface']))
  if (making) return <Maker start={making} theme={theme} inUse={inUse} wearing={wearing} onSave={onSave} onUse={onUse} onDelete={onDelete} onClose={next => { if (next) setId(next); setMaking(null) }} />
  return (
    <>
      <Title name="Looks" text="Colors, a font and shapes for all of Möbius. Try one, and go back any time."><button type="button" className="ds-btn" onClick={onTour}>Show me around</button></Title>
      {inUse !== 'mobius' && <div className="lk-on"><span><b>{LOOK[inUse].name}</b> is on</span><button type="button" className="ds-btn" disabled={Boolean(wearing)} onClick={() => onUse('mobius')}>{wearing === 'mobius' ? 'Going back…' : 'Back to original'}</button></div>}
      <div className="lk-picks" role="radiogroup" aria-label="Look">{all.map(l => {
        const c = l[theme]
        return (
          <label key={l.id} className="lk-pick">
            <input type="radio" name="look" checked={id === l.id} onChange={() => setId(l.id)} />
            <span className="lk-art" aria-hidden="true" style={{ background: c['--bg'], color: c['--text'], fontFamily: l.font }}>
              <b>Aa</b><span><Swatch c={c['--surface-2']} /><Swatch c={c['--muted']} /><Swatch c={c['--accent']} /><em style={{ background: mainOf(l, theme), borderRadius: `min(9px, ${l.shape['--m-btn-radius']} / 2)` }} /></span></span>
            <span className="lk-name"><b>{l.name}</b>{inUse === l.id && <small><Check width={14} height={14} aria-hidden="true" />In use</small>}</span>
          </label>)
      })}
        <button type="button" className="lk-pick lk-new" onClick={() => setMaking(START)}><span className="lk-art" aria-hidden="true"><Plus width={24} height={24} /></span><span className="lk-name"><b>Make your own</b></span></button></div>

      <div className="lk-head">
        <div className="lk-what"><b>{look.name}</b><p>{look.text}</p></div>
        <div className="ds-seg" role="group" aria-label="Screen">{VIEWS.map(([v, label]) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{label}</button>)}</div>
        {look.mine && <button type="button" className="ds-btn" onClick={() => setMaking(look.recipe)}>Edit</button>}
        <div className="lk-go" aria-live="polite">{id === inUse ? <span>In use now</span>
          : !own && <button type="button" className="ds-btn is-main" disabled={Boolean(wearing)} onClick={() => onUse(id)}>{wearing === id ? 'Changing…' : 'Use this theme'}</button>}</div>
      </div>
      {id !== inUse && !canWear() && <p className="ds-sub lk-how">This opens a chat with the message written. Send it, and your agent changes Möbius.</p>}
      {look.mine ? <Mini look={look} theme={theme} view={view} /> : <Screen key={`${id}${view}${theme}`} look={look} theme={theme} view={view} />}

      {!own && <section className="ds-block"><h2>{id === inUse ? 'What is in it' : 'What changes'}</h2>
        <div className="ds-list">{ROWS.map(([key, label]) => (
          <div className="ds-item is-plain" key={key}>
            <span className="ds-item-main"><b>{label}</b></span>
            {now && now[key].toLowerCase() !== next[key].toLowerCase() && <><span className="lk-val is-old"><Swatch c={now[key]} />{now[key]}</span><span className="lk-to" aria-label="to">→</span></>}
            <span className="lk-val"><Swatch c={next[key]} />{next[key]}</span>
          </div>))}
          <div className="ds-item is-plain"><span className="ds-item-main"><b>Font</b></span>
            {inUse !== 'mobius' && LOOK[inUse].fontName !== look.fontName && <><span className="lk-val is-old">{LOOK[inUse].fontName}</span><span className="lk-to" aria-label="to">→</span></>}
            <span className="lk-val" style={{ fontFamily: look.font }}>{look.fontName}</span></div>
          <div className="ds-item is-plain"><span className="ds-item-main"><b>Buttons</b></span>
            {inUse !== 'mobius' && LOOK[inUse].shapeName !== look.shapeName && <><span className="lk-val is-old">{LOOK[inUse].shapeName}</span><span className="lk-to" aria-label="to">→</span></>}
            <span className="lk-val"><i className="lk-shape" aria-hidden="true" style={{ background: mainOf(look, theme), borderRadius: look.shape['--m-btn-radius'] }} />{look.shapeName}</span></div>
          <div className="ds-item is-plain"><span className="ds-item-main"><b>Easy to read</b><small>Helper text needs at least 4.5.</small></span><span className="lk-val">{ratio.toFixed(1)}</span></div>
        </div>
        <p className="ds-sub lk-note">{look.tuned ? `${look.tuned} ` : ''}Icons stay the same in every look.</p></section>}
      {[['Done by the look', look.built], ['Your agent follows', look.follow]].map(([title, list]) => list.length > 0 && <section className="ds-block" key={title}><h2>{title}</h2>
        <ul className="ds-list lk-rules">{list.map(r => <li className="ds-item is-plain" key={r}>{r}</li>)}</ul></section>)}
      {look.credit && <p className="ds-sub lk-note lk-credit">{look.credit}</p>}
    </>)
}
