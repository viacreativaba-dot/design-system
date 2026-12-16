import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { canWear } from './wear.js'

// The first visit: what is where, shown on the real screen. `at` lists places to
// point at; the first one that is visible on this screen size is used.
export const STEPS = [
  { page: 'looks', at: ['.lk-pick:nth-child(2)'], title: 'Pick a look', text: 'A look changes the colors, font and shapes of all of Möbius. Press one and see it below.' },
  { page: 'looks', at: ['.lk-head'], title: 'Put it on', text: () => (canWear() ? 'Press Use this theme and all of Möbius changes. Back to original returns your own.' : 'Press Use this theme, then send the message that opens. Your agent changes Möbius, and can put your own back.') },
  { page: 'looks', at: ['.lk-new'], title: 'Make your own', text: 'Choose a background, a color, corners and a font, and give it a name.' },
  { page: 'colors', at: ['[aria-label="Whose values"]'], title: 'Möbius or Armin', text: 'Möbius shows what everyone has. Armin shows the theme of its designer.' },
  { page: 'colors', at: ['.ds-nav', '.ds-jump'], title: 'Everything else is here', text: 'Colors, text, sizes, icons and every component, with examples and rules.' },
]
const PAD = 6, GAP = 12
const find = at => at.map(s => document.querySelector(s)).find(el => el && el.getClientRects().length)

export function Tour({ step, onStep, onClose }) {
  const ref = useRef(null), card = useRef(null), end = useRef(onClose), [box, setBox] = useState(null)
  end.current = onClose
  const s = STEPS[step], last = step === STEPS.length - 1
  useEffect(() => {
    const dialog = ref.current, opener = document.activeElement
    dialog.showModal()
    let back = window.mobius?.nav?.open('ds-tour', { onBack: () => { back = null; end.current() } })
    return () => { back?.close(); if (dialog.open) dialog.close(); opener?.focus?.({ preventScroll: true }) }
  }, [])
  useLayoutEffect(() => {
    let frame = 0, tries = 0, dead = false
    const place = () => {
      const el = find(s.at)
      if (dead) return
      if (!el) { if (tries++ < 30) frame = requestAnimationFrame(place); else setBox({ card: { left: 16, top: 16 } }); return }
      const w = innerWidth, h = innerHeight, r = el.getBoundingClientRect(), me = card.current.getBoundingClientRect()
      const hole = { left: Math.max(4, r.left - PAD), top: Math.max(4, r.top - PAD) }
      hole.width = Math.min(w - 4, r.right + PAD) - hole.left; hole.height = Math.min(h - 4, r.bottom + PAD) - hole.top
      // Next to a tall thing, below a small one, above it when there is no room.
      const tall = hole.height > h * 0.6, bottom = hole.top + hole.height + GAP
      const at = tall ? { left: hole.left + hole.width + GAP, top: 72 } : { left: hole.left, top: bottom + me.height < h - 8 ? bottom : hole.top - GAP - me.height }
      setBox({ hole, card: { left: Math.max(16, Math.min(at.left, w - me.width - 16)), top: Math.max(8, Math.min(at.top, h - me.height - 8)) } })
    }
    const el = find(s.at)
    if (el && !s.at.includes('.ds-nav')) el.scrollIntoView({ block: 'center', behavior: 'instant' })
    place()
    addEventListener('resize', place); addEventListener('scroll', place, true)
    // The page behind can still grow while its pictures load.
    const ro = new ResizeObserver(place); ro.observe(document.body)
    return () => { dead = true; cancelAnimationFrame(frame); ro.disconnect(); removeEventListener('resize', place); removeEventListener('scroll', place, true) }
  }, [step])
  const ready = Boolean(box)
  useEffect(() => { if (ready) card.current?.querySelector('.is-main')?.focus({ preventScroll: true }) }, [step, ready])
  return (
    <dialog ref={ref} className="tr" aria-labelledby="tr-title" aria-describedby="tr-text" onCancel={e => { e.preventDefault(); onClose() }}>
      {box?.hole && <i className="tr-hole" style={box.hole} aria-hidden="true" />}
      <div className="tr-card" ref={card} style={box ? box.card : { visibility: 'hidden' }}>
        <h2 id="tr-title">{s.title}</h2><p id="tr-text">{typeof s.text === 'function' ? s.text() : s.text}</p>
        <div><small>{step + 1} of {STEPS.length}</small>
          {step > 0 ? <button type="button" className="ds-btn" onClick={() => onStep(step - 1)}>Back</button> : <button type="button" className="ds-btn" onClick={onClose}>Skip</button>}
          <button type="button" className="ds-btn is-main" onClick={() => (last ? onClose() : onStep(step + 1))}>{last ? 'Done' : 'Next'}</button></div>
      </div>
    </dialog>)
}
