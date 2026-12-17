import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown } from '@openai/apps-sdk-ui/components/Icon'
import { ALL, BY_ID, SET_NAME, inSet, pick, same, changesOf, labelOf, valueOf } from './data.js'
import { loadItems, loadHistory, saveItem, loadMine, saveMine, deleteMine, tourSeen, markTour } from './store.js'
import { Editor } from './editor.jsx'
import { NAV, Title, Overview, Colors, Type, Sizes, Depth, Motion, Icons, States, Waiting, Writing, Todo, Component } from './pages.jsx'
import { CSS } from './styles.js'
import { Looks } from './looks.jsx'
import { LOOKS_CSS } from './looks-styles.js'
import { MINE_CSS } from './mine-styles.js'
import { LOOK } from './looks.js'
import { wear } from './wear.js'
import { register, isMine, newId } from './mine.js'
import { Tour, STEPS } from './tour.jsx'

const POLL_MS = 15000
// Pages whose values differ between Möbius and Armin's theme.
import { Compare, COMPARE_CSS } from './compare.jsx'
const SPLIT = ['overview', 'colors', 'text', 'sizes', 'motion', 'states', 'waiting']
const WHOSE = { mobius: 'For Möbius itself, so for everyone:', armin: 'Only for the theme "Armin Designer Current Theme", not for Möbius itself:' }
const show = v => (v === '' || v == null ? 'empty' : String(v))
const when = at => new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(at))

// What an item is now (`now`) and what is in the code (`live`).
function resolve(base, rec) {
  const live = rec?.live || pick(base, base.kind)
  const now = rec?.now || live
  return { base, live, now, at: rec?.at || null, pending: !same(live, now, base.kind) }
}

function stageVars(get, theme) {
  // Möbius has no colour of its own for these two: it dims the text or the button instead.
  const dim = { 'text/disabled': () => `color-mix(in srgb, ${col('text/primary')} 60%, ${col('bg/surface')})`, 'action/fill-hover': () => `color-mix(in srgb, ${col('action/fill')} 88%, ${col('bg/page')})` }
  const col = id => get(id)?.now[theme] || dim[id](), px = id => `${get(id).now.value}px`, body = get('text/body').now
  // Your message in chat, as each theme really draws it.
  const r = px('radius/bubble'), line = n => `color-mix(in srgb, ${col('text/primary')} ${n}%, transparent)`
  const bubble = get('bg/page').base.src === 'armin'
    ? (theme === 'dark' ? ['#131317', '20px', '12px 16px', 'inset 0 1px 0 rgb(255 255 255 / .085), 0 0 0 1px rgb(255 255 255 / .085), 0 20px 44px -12px rgb(0 0 0 / .375), 0 3px 10px -2px rgb(0 0 0 / .275)'] : [col('bg/surface-2'), r, '12px 16px', 'none'])
    : [col('bg/surface-2'), `${r} ${r} 5px ${r}`, '11px 16px', theme === 'dark' ? `inset 0 1px 0 ${line(9)}, inset 0 0 0 1px ${line(5)}, 0 1px 2px rgb(0 0 0 / .45)` : `inset 0 0 0 1px ${line(9)}, 0 1px 2px rgb(0 0 0 / .08)`]
  return {
    '--d-bubble': bubble[0], '--d-bubble-corner': bubble[1], '--d-bubble-in': bubble[2], '--d-bubble-edge': bubble[3],
    '--d-bg': col('bg/page'), '--d-surface': col('bg/surface'), '--d-surface-2': col('bg/surface-2'), '--d-border': col('border/default'), '--d-border-light': col('border/light'),
    '--d-text': col('text/primary'), '--d-muted': col('text/muted'), '--d-action-fill': col('action/fill'), '--d-action-fill-hover': col('action/fill-hover'), '--d-action-label': col('action/label'),
    '--d-accent': col('accent/mark'), '--d-ok': col('status/success-text'), '--d-warn': col('status/warning-text'), '--d-off': col('text/disabled'), '--d-space-1-5': px('space/1-5'), '--d-chat': `${get('text/chat').now.size}px`, '--d-dialog': px('radius/sheet'), '--d-chat-lh': `${get('text/chat').now.line}px`, '--d-small': `${get('text/secondary').now.size}px`, '--d-fast': `${get('motion/fast').now.ms}ms`, '--d-base': `${get('motion/base').now.ms}ms`,
    '--d-danger': col('status/danger'), '--d-danger-text': col('status/danger-text'), '--d-space-2': px('space/2'), '--d-space-3': px('space/3'), '--d-space-4': px('space/4'),
    '--d-space-6': px('space/6'), '--d-radius-sheet': px('radius/sheet'), '--d-radius-control': px('radius/control'), '--d-radius-row': px('radius/row'), '--d-radius-input': px('radius/input'), '--d-radius-card': px('radius/card'),
    '--d-control-md': px('control/md'), '--d-control-lg': px('control/lg'), '--d-body': `${body.size}px`, '--d-body-lh': `${body.line}px`, '--d-row': `${get('text/row').now.size}px`,
  }
}

// The theme itself says which look it carries.
const lookNow = () => { const id = getComputedStyle(document.documentElement).getPropertyValue('--m-look').trim(); return LOOK[id] ? id : 'mobius' }

export default function App() {
  const [page, setPage] = useState('looks')
  const main = useRef(null)
  const [theme, setTheme] = useState(() => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'))
  const [recs, setRecs] = useState({})
  const [history, setHistory] = useState([])
  const [status, setStatus] = useState('loading')
  const [openId, setOpenId] = useState(null)
  const [src, setSrc] = useState('mobius')
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const [inUse, setInUse] = useState(lookNow)
  useEffect(() => {
    // Follow Möbius when it changes its look or goes light or dark, and keep a theme picked here until then.
    const mode = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')
    let last = null
    const sync = () => { setInUse(lookNow()); if (mode() !== last) { last = mode(); setTheme(last) } }
    sync()
    const on = e => { if (e.data?.type === 'moebius:frame-theme') setTimeout(sync, 50) }
    addEventListener('message', on); return () => removeEventListener('message', on)
  }, [])
  const [wearing, setWearing] = useState(null)
  async function useLook(id) {
    if (wearing) return
    setNotice(''); setWearing(id)
    try { if (await wear(id)) setInUse(id) }
    catch (e) { setNotice(`The theme did not change. ${e?.message || 'Check your connection and try again.'}`) }
    finally { setWearing(null) }
  }

  // The person's own themes.
  const [mine, setMine] = useState([])
  const keepMine = useCallback(fn => setMine(old => { const next = fn(old); register(next); return next }), [])
  useEffect(() => { setInUse(lookNow()) }, [mine])
  async function saveTheme(recipe) {
    const record = await saveMine({ ...recipe, id: recipe.id || newId(recipe.name) })
    register([record]); keepMine(old => (old.some(r => r.id === record.id) ? old.map(r => (r.id === record.id ? record : r)) : [...old, record]))
    return record.id
  }
  async function deleteTheme(id) { await deleteMine(id); keepMine(old => old.filter(r => r.id !== id)) }

  const [tour, setTour] = useState(null)
  useEffect(() => { let off = false; tourSeen().then(seen => { if (!seen && !off) setTour(0) }); return () => { off = true } }, [])
  const toStep = n => { if (STEPS[n].page !== page) setPage(STEPS[n].page); setTour(n) }
  const endTour = () => { setTour(null); markTour(); go('looks') }

  const refresh = useCallback(async () => {
    try {
      const [r, h, m] = await Promise.all([loadItems(), loadHistory(), loadMine()])
      const list = m.list.filter(isMine).sort((a, b) => (a.id < b.id ? -1 : 1))
      keepMine(old => { const next = m.complete ? list : [...old.filter(o => !list.some(x => x.id === o.id)), ...list]; return JSON.stringify(next) === JSON.stringify(old) ? old : next })
      // A partial list is not proof that a record is gone: merge it.
      setRecs(old => (r.complete ? r.items : { ...old, ...r.items })); setHistory(h); setStatus('ready')
    } catch { setStatus(s => (s === 'ready' ? s : 'error')) }
  }, [keepMine])

  // Other people write from their own windows, so re-read while visible.
  useEffect(() => {
    refresh()
    const id = setInterval(() => { if (window.mobius?.visible !== false) refresh() }, POLL_MS)
    const off = window.mobius?.onVisibilityChange?.(v => { if (v !== false) refresh() })
    return () => { clearInterval(id); if (typeof off === 'function') off() }
  }, [refresh])

  const get = useCallback(id => { const b = inSet(id, src); return b && resolve(b, recs[b.id]) }, [recs, src])
  const pending = useMemo(() => ALL.map(b => resolve(b, recs[b.id])).filter(i => i.pending), [recs])
  const vars = useMemo(() => stageVars(get, theme), [get, theme])

  async function save(item, next) {
    const changes = changesOf(item.now, next, item.base.kind)
    let rec
    try { rec = await saveItem(item.base.id, item.at, { live: item.live, now: next }, { type: 'edit', by: name.trim(), changes }) }
    catch (e) {
      // Show the other person's version right away; a second Save is then a choice.
      if (e.code === 'conflict' && e.current) {
        setRecs(r => ({ ...r, [item.base.id]: e.current }))
        e.theirs = changesOf(item.now, e.current.now, item.base.kind).map(c => `${c.label} ${show(c.to)}`).join(', ')
      }
      throw e
    }
    setRecs(r => ({ ...r, [item.base.id]: rec })); refresh()
  }
  async function act(item, next, type, changes) {
    setNotice('')
    try { const rec = await saveItem(item.base.id, item.at, next, { type, by: name.trim(), changes }); setRecs(r => ({ ...r, [item.base.id]: rec })) }
    catch (e) { setNotice(e.code === 'conflict' ? 'Someone else just changed that item. The list is now up to date.' : "Couldn't save. Check your connection and try again.") }
    refresh()
  }
  const markLive = i => act(i, { live: i.now, now: i.now }, 'live', [])
  const discard = i => act(i, { live: i.live, now: i.live }, 'discard', changesOf(i.now, i.live, i.base.kind))

  const draftChat = draft => window.parent.postMessage({ type: 'moebius:new-chat', draft }, '*')
  const RULES = 'Change the shared tokens or components, not single screens. Check an isolated preview first, in dark and light, on a phone and on a computer. Show me before and after images, and do not put anything live until I say yes.'
  const ask = t => draftChat(`${t.title}.\n\n${t.text}\n\nFirst check that this is still true in the current code. ${RULES}`)
  function askAbout({ base, now }, wish, edits) {
    const facts = base.kind === 'color' ? `Dark ${now.dark}, light ${now.light}` : valueOf(base.kind, now, theme) || now.state
    draftChat([
      wish,
      `This is about ${base.kind === 'component' || base.kind === 'icon' ? `the ${base.kind}` : 'the design token'} ${base.name || base.id}, in code: ${base.css || base.code || base.id}${base.bare ? ', written by hand, with no shared name yet' : ''}.`,
      base.src && (base.src === 'armin' ? 'This is only for the theme "Armin Designer Current Theme", not for Möbius itself.' : 'This is for Möbius itself, so for everyone.'),
      [facts && `Now: ${facts}.`, now.use && `Use: ${now.use}`].filter(Boolean).join(' '),
      edits.length > 0 && `I suggest: ${edits.map(c => `${c.label} ${show(c.from)} -> ${show(c.to)}`).join('; ')}.`,
      `First tell me where it is used and what else would change. ${RULES}`,
    ].filter(Boolean).join('\n\n'))
  }
  function send() {
    const line = list => list.map(i => `- ${i.base.css || i.base.code} (${i.base.name || i.base.id}): ${changesOf(i.live, i.now, i.base.kind).map(c => `${c.label} ${show(c.from)} -> ${show(c.to)}`).join('; ')}`).join('\n')
    const his = pending.filter(i => i.base.src === 'armin'), main = pending.filter(i => i.base.src !== 'armin')
    draftChat(['Apply these design system changes.', RULES, main.length > 0 && `${WHOSE.mobius}\n${line(main)}`, his.length > 0 && `${WHOSE.armin}\n${line(his)}`].filter(Boolean).join('\n\n'))
  }

  const go = id => { setPage(id); requestAnimationFrame(() => { main.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); main.current?.scrollTo?.(0, 0) }) }
  const props = { get, src, theme, go, ask, onOpen: setOpenId }
  const split = SPLIT.includes(page) || page.startsWith('component/')
  const Page = { overview: Overview, compare: Compare, colors: Colors, text: Type, sizes: Sizes, depth: Depth, motion: Motion, icons: Icons, states: States, waiting: Waiting, writing: Writing, todo: Todo }[page]
  const badge = id => (id === 'changes' ? pending.length : 0)
  return (
    <div className="ds" style={vars} data-set={src} data-ex={theme}>
      <style>{CSS + LOOKS_CSS + MINE_CSS + COMPARE_CSS}</style>
      <nav className="ds-nav" aria-label="Design system">
        {NAV.map(([group, items]) => <div key={group}><h2>{group}</h2>{items.map(([id, label]) => (
          <button key={id} type="button" aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}><span>{label}</span>{badge(id) > 0 && <small>{badge(id)}</small>}{BY_ID[id] && get(id).pending && <span className="ds-dot" role="img" aria-label="Not in Möbius yet" />}</button>))}</div>)}
      </nav>
      <main className="ds-page" ref={main} tabIndex={-1}>
        <div className="ds-top">
          <div className="ds-select ds-jump"><select aria-label="Go to" className="ds-in" value={page} onChange={e => go(e.target.value)}>{NAV.map(([group, items]) => <optgroup key={group} label={group}>{items.map(([id, label]) => <option key={id} value={id}>{label}{badge(id) ? ` (${badge(id)})` : ''}</option>)}</optgroup>)}</select><ChevronDown width={16} height={16} aria-hidden="true" /></div>
          {pending.length > 0 && page !== 'changes' && <button type="button" className="ds-btn" onClick={() => go('changes')}>Review {pending.length}</button>}
          {split && <div className="ds-seg" role="group" aria-label="Whose values">{['mobius', 'armin'].map(k => <button key={k} type="button" aria-pressed={src === k} onClick={() => setSrc(k)}>{SET_NAME[k]}</button>)}</div>}
          <div className="ds-seg" role="group" aria-label="Example theme">{['dark', 'light'].map(t => <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>{labelOf(t)}</button>)}</div>
        </div>
        {status === 'error' && <p className="ds-alert" role="alert">Saved changes could not load, so these are the values from the code. <button type="button" className="ds-btn" onClick={refresh}>Try again</button></p>}
        {notice && <p className="ds-alert" role="alert">{notice}</p>}

        {Page && <Page {...props} />}
        {page === 'looks' && <Looks theme={theme} inUse={inUse} wearing={wearing} onUse={useLook} mine={mine} onSave={saveTheme} onDelete={deleteTheme} peek={tour === 1} onTour={() => toStep(0)} />}
        {page.startsWith('component/') && <Component key={page} id={page} {...props} />}

        {page === 'changes' && <><Title name="Changes" text="Saved here, not in Möbius yet." />{(pending.length === 0
          ? <div className="ds-empty"><b>Everything matches the code</b>Change a color, size or note and it shows up here.</div>
          : <><div className="ds-bar"><span className="ds-sub">{pending.length === 1 ? '1 change' : `${pending.length} changes`}</span><button type="button" className="ds-btn is-main" onClick={send}>Send to agent</button></div>
            <div className="ds-list">{pending.map(i => (
              <div className="ds-change" key={i.base.id}>
                <div className="ds-item-main"><b>{i.base.name || i.base.id}{i.base.src ? `, ${SET_NAME[i.base.src]}` : ''}</b>{changesOf(i.live, i.now, i.base.kind).map(c => <p className="ds-diff" key={c.field}>{c.label}: {show(c.from)} → <b>{show(c.to)}</b></p>)}</div>
                <div className="ds-acts"><button type="button" className="ds-btn" onClick={() => discard(i)}>Undo</button><button type="button" className="ds-btn" onClick={() => markLive(i)}>Mark as live</button></div>
              </div>))}</div></>)}</>}

        {page === 'history' && <><Title name="History" text="Every save, with the old and the new value." />{(history.length === 0
          ? <div className="ds-empty"><b>No changes yet</b>Every save is listed here with the old and new value.</div>
          : <div className="ds-list">{history.slice(0, 200).map(h => (
              <div className="ds-change" key={h.at + h.id}>
                <div className="ds-item-main"><b>{BY_ID[h.id]?.name || h.id}{BY_ID[h.id]?.src ? `, ${SET_NAME[BY_ID[h.id].src]}` : ''}{h.type === 'live' ? ' marked as live' : h.type === 'discard' ? ' undone' : ''}</b>{(h.changes || []).map(c => <p className="ds-diff" key={c.field}>{c.label}: {show(c.from)} → <b>{show(c.to)}</b></p>)}</div>
                <span className="ds-val">{h.by ? `${h.by}, ` : ''}{when(h.at)}</span>
              </div>))}</div>)}</>}
      </main>
      {openId && <Editor key={openId} item={get(openId)} get={get} name={name} setName={setName} onSave={save} onAsk={askAbout} onClose={() => setOpenId(null)} />}
      {tour !== null && <Tour step={tour} onStep={toStep} onClose={endTour} />}
    </div>)
}
