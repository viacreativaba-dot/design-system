import { useEffect, useMemo, useRef, useState } from 'react'
import { Plus } from '@openai/apps-sdk-ui/components/Icon'
import { isHex } from './data.js'
import { LOOK, mainOf } from './looks.js'
import { TONES, TINTS, CORNERS, FONTS, build, cleanName } from './mine.js'

// A small Möbius drawn from the look itself, because there are no pictures of a new theme.
export function Mini({ look, theme, view }) {
  const c = look[theme], v = { fontFamily: look.font, '--p-bubble': theme === 'dark' ? '20px' : '18px', '--p-main': mainOf(look, theme), '--p-btn': look.shape['--m-btn-radius'], '--p-card': look.shape['--m-radius-card'], '--p-row': `calc(8px * ${look.shape['--m-round-control'] ?? 1})` }
  for (const k of ['bg', 'surface', 'surface-2', 'border', 'border-light', 'text', 'muted', 'accent', 'accent-text', 'strong-fg']) v[`--p-${k}`] = c[`--${k}`]
  return (
    <div className="mm" style={v} role="img" aria-label={`Preview of ${look.name}, ${theme}`}><div className="mm-in" aria-hidden="true">
      <div className="mm-side"><b>Möbius</b><span>New chat</span><span>Projects</span><small>Recents</small><span className="is-on">Weekend trip<i /></span><span>Reading list</span><span>Plan for next week</span></div>
      {view === 'settings'
        ? <div className="mm-main"><h3>Settings</h3><div className="mm-card">
            <div><span>Language<small>For the whole app</small></span><em>English</em></div>
            <div><span>Notifications<small>When an agent finishes</small></span><s className="mm-switch" /></div>
            <div><span>Used this week<u className="mm-bar"><i /></u></span><em>62%</em></div></div>
          <div className="mm-btns"><span className="mm-b is-main">Save</span><span className="mm-b">Cancel</span></div></div>
        : <div className="mm-main"><p className="mm-me">Make a checklist for a weekend in the mountains.</p>
          <p>Here is a short one. Check the <a>weather</a> on Friday.</p>
          <div className="mm-card mm-ask"><b>Which cabin do you want?</b><div className="mm-btns"><span className="mm-b is-main">By the lake</span><span className="mm-b">On the hill</span></div></div>
          <div className="mm-field"><span>Message Möbius…</span><i /></div></div>}
    </div></div>)
}

// Fonts load only while someone is choosing one or looking at a theme that uses it.
export function useFonts(list) {
  const key = list.filter(Boolean).join('|')
  useEffect(() => { for (const g of key.split('|').filter(Boolean)) {
    if (document.querySelector(`link[data-font="${g}"]`)) continue
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.font = g; l.href = `https://fonts.googleapis.com/css2?family=${g}&display=swap`; document.head.append(l)
  } }, [key])
}

const Pick = ({ legend, name, options, value, onPick, className = '' }) => (
  <fieldset className="mk-set"><legend>{legend}</legend><div className={`mk-opts ${className}`}>{options.map(o => (
    <label key={o.id} className="mk-opt" title={o.hint}><input type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} />{o.mark}<span style={o.style}>{o.name}</span></label>))}</div></fieldset>)

export function Maker({ start, theme, inUse, wearing, onSave, onUse, onDelete, onClose }) {
  const [r, setR] = useState(start), [view, setView] = useState('chat'), [busy, setBusy] = useState(''), [error, setError] = useState(''), [sure, setSure] = useState(false)
  const top = useRef(null), close = useRef(onClose)
  close.current = onClose
  const set = (k, v) => { setError(''); setR(x => ({ ...x, [k]: v })) }
  const look = useMemo(() => build(r), [r]), worn = Boolean(r.id) && inUse === r.id, preset = TINTS.some(([, hex]) => hex === r.color)
  useFonts(FONTS.map(f => f.google))
  useEffect(() => {
    top.current?.focus({ preventScroll: true }); window.scrollTo(0, 0)
    const back = window.mobius?.nav?.open('ds-maker', { onBack: () => close.current() })
    return () => back?.close()
  }, [])
  async function run(use) {
    const name = cleanName(r.name).trim()
    if (!name) { setError('Give your theme a name first.'); document.getElementById('mk-name')?.focus(); return }
    setBusy(use ? 'use' : 'save'); setError('')
    try { const id = await onSave({ ...r, name }); setR(x => ({ ...x, id, name })); if (use) await onUse(id); onClose(id) }
    catch { setError("Couldn't save. Check your connection and try again.") }
    finally { setBusy('') }
  }
  async function drop() {
    setBusy('drop')
    try { await onDelete(r.id); onClose('mobius') } catch { setError("Couldn't delete. Check your connection and try again."); setBusy('') }
  }
  return (
    <>
      <header className="ds-title" ref={top} tabIndex={-1}><div><h1>{start.id ? 'Edit your theme' : 'Make your own'}</h1><p>Pick a few things. Text stays easy to read, whatever you choose.</p></div></header>
      <div className="mk">
        <div className="mk-see"><Mini look={look} theme={theme} view={view} />
          <div className="ds-seg" role="group" aria-label="Screen">{[['chat', 'Chat'], ['settings', 'Settings']].map(([v, l]) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{l}</button>)}</div></div>
        <div className="mk-form">
          <Pick legend="Background" name="mk-tone" value={r.tone} onPick={v => set('tone', v)} options={TONES.map(t => ({ ...t, mark: <i className="mk-tone" style={{ background: LOOK[t.from][theme]['--bg'], borderColor: LOOK[t.from][theme]['--surface-2'] }} /> }))} />
          <fieldset className="mk-set"><legend>Color</legend><div className="mk-tints">{TINTS.map(([name, hex]) => (
            <label key={hex} className="mk-tint" title={name}><input type="radio" name="mk-color" aria-label={name} checked={r.color === hex} onChange={() => set('color', hex)} /><i style={{ background: hex }} /></label>))}
            <label className={`mk-tint is-own${preset ? '' : ' is-on'}`} title="Your own color"><input type="color" aria-label="Your own color" value={isHex(r.color) ? r.color : '#8b6cf7'} onChange={e => set('color', e.target.value.toLowerCase())} /><i style={preset ? undefined : { background: r.color }}>{preset && <Plus width={16} height={16} aria-hidden="true" />}</i></label></div>
            {look.tuned && <p className="ds-sub">{look.tuned}</p>}</fieldset>
          <Pick legend="Main button" name="mk-main" value={r.main} onPick={v => set('main', v)} options={[{ id: 'plain', name: 'Black or white' }, { id: 'color', name: 'Your color' }]} />
          <Pick legend="Corners" name="mk-corners" value={r.corners} onPick={v => set('corners', v)} options={CORNERS.map(c => ({ ...c, mark: <i className="mk-corner" style={{ borderRadius: c.id === 'round' ? '10px' : c.id === 'soft' ? '5px' : '2px' }} /> }))} />
          <Pick legend="Font" name="mk-font" value={r.font} onPick={v => set('font', v)} options={FONTS.map(f => ({ ...f, style: { fontFamily: f.font } }))} />
          <div className="mk-set"><label htmlFor="mk-name">Name</label><input id="mk-name" className="ds-in" autoComplete="off" maxLength={40} placeholder="Sunday morning" value={r.name} aria-invalid={Boolean(error) && !cleanName(r.name).trim()} onChange={e => set('name', e.target.value)} /></div>
        </div>
      </div>
      {error && <p className="ds-alert" role="alert">{error}</p>}
      {sure ? <div className="mk-foot"><span>Delete {look.name} for good?</span><button type="button" className="ds-btn" onClick={() => setSure(false)}>Cancel</button><button type="button" className="ds-btn mk-bad" disabled={Boolean(busy)} onClick={drop}>{busy === 'drop' ? 'Deleting…' : 'Delete'}</button></div>
        : <div className="mk-foot">{start.id && (worn ? <span>To delete it, go back to original first.</span> : <button type="button" className="ds-btn is-left" onClick={() => setSure(true)}>Delete</button>)}
          <button type="button" className="ds-btn" onClick={() => onClose()}>Cancel</button>
          {!worn && <button type="button" className="ds-btn" disabled={Boolean(busy || wearing)} onClick={() => run(false)}>{busy === 'save' ? 'Saving…' : 'Save'}</button>}
          <button type="button" className="ds-btn is-main" disabled={Boolean(busy || wearing)} onClick={() => run(true)}>{busy === 'use' ? 'Changing…' : worn ? 'Save and update' : 'Use this theme'}</button></div>}
    </>)
}
