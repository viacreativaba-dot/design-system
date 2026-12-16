import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from '@openai/apps-sdk-ui/components/Icon'
import { STATES, FIELDS, SET_NAME, same, changesOf, contrast, isHex, labelOf } from './data.js'

function contrastHint(base, value, theme, get) {
  if (!base.on || !isHex(value)) return null
  const pairs = base.on === 'action' ? [['main button', 'action/fill']] : [['page', 'bg/page'], ['cards', 'bg/surface']]
  const r = pairs.map(([n, id]) => [n, contrast(value, get(id).now[theme])])
  return { bad: r.some(x => x[1] < 4.5), text: `Contrast ${r.map(([n, v]) => `${v.toFixed(1)} on ${n}`).join(', ')}${r.some(x => x[1] < 4.5) ? '. Text needs 4.5.' : ''}` }
}

const WISH = {
  color: 'Make it a little darker in the light theme', size: 'Use this on every card', text: 'Make it easier to read on a phone',
  time: 'Make it feel faster', component: 'Make the small size 28 px high', icon: 'Find a clearer icon for this',
}

export function Editor({ item, get, name, setName, onSave, onAsk, onClose }) {
  const { base } = item
  const ref = useRef(null)
  const [draft, setDraft] = useState(item.now)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [wish, setWish] = useState('')
  const set = (f, v) => { setError(''); setDraft(d => ({ ...d, [f]: v })) }

  useEffect(() => {
    const dialog = ref.current, opener = document.activeElement
    dialog.showModal()
    let back = window.mobius?.nav?.open('ds-editor', { onBack: () => { back = null; dialog.close() } })
    return () => { back?.close(); opener?.focus?.() }
  }, [])

  const nums = FIELDS[base.kind].filter(f => ['value', 'size', 'line', 'weight', 'ms'].includes(f))
  const badColor = base.kind === 'color' && ['dark', 'light'].find(f => !isHex(draft[f]))
  const badNum = nums.find(f => !(Number(draft[f]) > 0 && Number(draft[f]) <= 999))
  const clean = { ...draft, ...Object.fromEntries(nums.map(f => [f, Number(draft[f])])), ...(base.kind === 'color' ? { dark: draft.dark.toLowerCase(), light: draft.light.toLowerCase() } : {}) }
  const changed = !same(clean, item.now, base.kind)

  async function submit(e) {
    e.preventDefault()
    if (badColor) return setError(`${labelOf(badColor)} must look like #1c1c1e.`)
    if (badNum) return setError(`${labelOf(badNum)} must be a number from 1 to 999.`)
    setBusy(true); setError('')
    try { await onSave(item, clean); ref.current?.close() }
    catch (err) {
      if (err.code === 'conflict') setError(`Someone else just saved this${err.theirs ? ` (${err.theirs})` : ''}. Save again to replace it, or cancel to keep theirs.`)
      else setError("Couldn't save. Check your connection and try again.")
    } finally { setBusy(false) }
  }

  function askAgent() {
    onAsk(item, wish.trim(), badColor || badNum ? [] : changesOf(item.now, clean, base.kind))
    ref.current?.close()
  }

  return (
    <dialog ref={ref} className="ds-sheet" aria-labelledby="ds-title" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <form onSubmit={submit} noValidate>
        <div><h3 id="ds-title">{base.name || base.id}</h3><p className="ds-code">{base.src && `${SET_NAME[base.src]}. `}{base.css || base.code}{base.bare && '. No shared name yet.'}</p></div>
        {base.kind === 'icon' && <><div className="ds-glyphs" aria-hidden="true">{[16, 20, 24].map(s => <span key={s}><base.Glyph width={s} height={s} /><small>{s} px</small></span>)}</div>
          <p className="ds-hint">Used in {base.where}.{base.same && ` The main set already has ${base.same} for this.`}</p></>}
        {base.kind === 'color' && <div className="ds-cols">{['dark', 'light'].map(f => {
          const hint = contrastHint(base, draft[f], f, get)
          return (
            <div className="ds-field" key={f}>
              <label htmlFor={`ds-${f}`}>{labelOf(f)}</label>
              <div className="ds-color">
                <input type="color" aria-label={`${labelOf(f)} color picker`} value={isHex(draft[f]) ? draft[f] : '#000000'} onChange={e => set(f, e.target.value)} />
                <input id={`ds-${f}`} className="ds-in" value={draft[f]} maxLength={7} autoComplete="off" spellCheck={false} aria-invalid={!isHex(draft[f])} onChange={e => set(f, e.target.value.trim())} />
              </div>
              {hint && <span className={`ds-hint${hint.bad ? ' is-bad' : ''}`}>{hint.text}</span>}
            </div>)
        })}</div>}
        {nums.length > 0 && <div className={`ds-cols${nums.length === 3 ? ' is-3' : ''}`}>{nums.map(f => (
          <div className="ds-field" key={f}><label htmlFor={`ds-${f}`}>{labelOf(f)}</label><input id={`ds-${f}`} className="ds-in" inputMode="numeric" autoComplete="off" value={draft[f]} onChange={e => set(f, e.target.value.replace(/[^0-9]/g, ''))} /></div>))}</div>}
        {STATES[base.kind] && <div className="ds-field"><label htmlFor="ds-state">Status</label><div className="ds-select"><select id="ds-state" className="ds-in" value={draft.state} onChange={e => set('state', e.target.value)}>{STATES[base.kind].map(s => <option key={s}>{s}</option>)}</select><ChevronDown width={16} height={16} aria-hidden="true" /></div></div>}
        <div className="ds-field"><label htmlFor="ds-use">Where to use it</label><textarea id="ds-use" className="ds-in" rows={2} value={draft.use} onChange={e => set('use', e.target.value)} /></div>
        {base.kind === 'component' && <div className="ds-field"><label htmlFor="ds-avoid">What to avoid</label><textarea id="ds-avoid" className="ds-in" rows={2} value={draft.avoid} onChange={e => set('avoid', e.target.value)} /></div>}
        <div className="ds-field"><label htmlFor="ds-name">Your name (optional)</label><input id="ds-name" className="ds-in" autoComplete="given-name" maxLength={40} value={name} onChange={e => setName(e.target.value)} /></div>
        {error && <span className="ds-err" role="alert">{error}</span>}
        <div className="ds-foot">
          {!same(clean, item.live, base.kind) && <button type="button" className="ds-btn is-left" onClick={() => { setError(''); setDraft(item.live) }}>Use live value</button>}
          <button type="button" className="ds-btn" onClick={() => ref.current.close()}>Cancel</button>
          <button type="submit" className="ds-btn is-main" disabled={busy || !changed}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
        <div className="ds-field ds-ask"><label htmlFor="ds-wish">Ask the agent</label>
          <textarea id="ds-wish" className="ds-in" rows={2} value={wish} placeholder={WISH[base.kind]} aria-describedby="ds-wish-hint" onChange={e => setWish(e.target.value)} />
          <div className="ds-foot"><span id="ds-wish-hint" className="ds-hint is-left">Opens a chat with your message. You send it.</span><button type="button" className="ds-btn" disabled={!wish.trim()} onClick={askAgent}>Open chat</button></div></div>
      </form>
    </dialog>)
}
