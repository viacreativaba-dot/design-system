import { useState } from 'react'
import { Archive, ArrowUp, Bell, Branch, Check, ChevronRight, Copy, FileDocument, Globe, Grid, Mic, Moon, Pencil, Plus, Search, Stop, Sun, Warning, X } from '@openai/apps-sdk-ui/components/Icon'

// Examples are drawn from the edited values (--d-*). Each block is
// { title, note, code, el }, and `pair` shows one right and one wrong use.
// The chat button of Möbius, same drawing as BrainUsageIcon.
const Brain = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="M14.8974 2.29998C15.8303 2.29013 16.802 2.58194 17.5566 3.22577C18.1589 3.73967 18.5845 4.44761 18.7451 5.31073C20.0159 5.68745 21.0027 6.50113 21.4482 7.6037C21.8952 8.70995 21.7263 9.93091 20.9902 10.9914C21.5775 11.9456 21.7666 13.1257 21.6757 14.2189C21.6886 14.283 21.6962 14.3493 21.6962 14.4172C21.6961 16.0908 20.757 17.5402 19.3808 18.2785C18.7896 20.2128 17.1855 21.4914 15.4599 21.6769C14.5141 21.7787 13.5339 21.5479 12.7128 20.9133C12.4502 20.7102 12.2116 20.4715 11.999 20.1994C11.7854 20.4727 11.5463 20.7126 11.2822 20.9162C10.4592 21.5506 9.47721 21.78 8.53022 21.676C6.80047 21.4857 5.19378 20.1976 4.6103 18.2521C3.32727 17.5234 2.6154 16.0905 2.38764 14.7404C2.18065 13.5132 2.32674 12.0996 3.00873 10.9914C2.2728 9.93104 2.10389 8.7098 2.55073 7.6037C2.99615 6.50129 3.98328 5.68752 5.25385 5.31073C5.41438 4.44772 5.84013 3.73967 6.44233 3.22577C7.19688 2.58201 8.16873 2.2902 9.10151 2.29998C10.0348 2.30984 11.0025 2.62141 11.7509 3.2785C11.8376 3.35461 11.9199 3.43566 11.999 3.51971C12.0783 3.43538 12.162 3.35484 12.249 3.2785C12.9972 2.62161 13.9643 2.3099 14.8974 2.29998Z" /><path d="M12 3.52V20.2M3.3 11.6C4.1 10.55 5.2 10.02 6.62 10.02M17.9 5.8C17.9 7.07 17.22 8.27 16.15 8.8M19.2 17.1C18.12 17.91 16.99 17.99 15.86 17.47" /></svg>
const Tile = ({ children }) => <span className="s-tile">{children}</span>
const Btn = ({ v = '', s = '', children, ...p }) => <button type="button" className={`s-btn ${v} ${s}`.trim()} {...p}>{children}</button>
const Spin = ({ size = 16, accent }) => <span className={`s-spin${accent ? ' is-accent' : ''}`} style={{ width: size, height: size }} aria-hidden="true" />
const Labeled = ({ items }) => <div className="s-labeled">{items.map(([label, el]) => <div key={label}>{el}<small>{label}</small></div>)}</div>

function Switch({ start = true, label = 'Example switch', disabled }) {
  const [on, setOn] = useState(start)
  return <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} className="s-switch-hit" onClick={() => setOn(!on)}><span className={`s-switch${on ? ' is-on' : ''}`} /></button>
}
function Theme() {
  const [dark, setDark] = useState(true)
  return (
    <div className="s-seg" role="group" aria-label="Example theme switch">
      <span className={`s-seg-pill${dark ? ' is-right' : ''}`} />
      <button type="button" aria-label="Light" aria-pressed={!dark} onClick={() => setDark(false)}><Sun width={17} height={17} /></button>
      <button type="button" aria-label="Dark" aria-pressed={dark} onClick={() => setDark(true)}><Moon width={17} height={17} /></button>
    </div>)
}
function Effort({ disabled }) {
  const names = ['Low', 'Medium', 'High', 'Extra high']
  const [at, setAt] = useState(1)
  return (
    <div className={`s-effort${disabled ? ' is-off' : ''}`}>
      <div role="radiogroup" aria-label="Example effort">{names.map((n, i) => <button key={n} type="button" role="radio" aria-label={n} aria-checked={i === at} disabled={disabled} className={i === at ? 'is-on' : i < at ? 'is-in' : ''} onClick={() => setAt(i)} />)}</div>
      <span>{names[at]}</span>
    </div>)
}
function Field({ id, label, value = '', hint, error, disabled, focus, placeholder }) {
  return (
    <div className={`s-field${focus ? ' is-focus' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} autoComplete="off" defaultValue={value} placeholder={placeholder} disabled={disabled} aria-invalid={!!error} aria-describedby={hint || error ? `${id}-d` : undefined} />
      {(hint || error) && <small id={`${id}-d`} className={error ? 'is-bad' : ''}>{error || hint}</small>}
    </div>)
}
function Tabs() {
  const [at, setAt] = useState(0)
  return <div className="s-tabs" role="group" aria-label="Example tabs">{['New landing page', 'Kanban', 'Weekly notes'].map((n, i) => <span key={n} className={i === at ? 'is-on' : ''}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{n}</button>{i === at && <X width={13} height={13} aria-hidden="true" />}</span>)}</div>
}
const Menu = ({ hover }) => (
  <div className="s-menu">
    <button type="button" className={hover ? 'is-hover' : ''}>Rename</button><button type="button">Pin</button><button type="button">Share</button>
    <hr /><button type="button" className="is-danger">Delete</button>
  </div>)
const Keys = ({ k }) => <span className="s-keys">{k.map(x => <kbd key={x}>{x}</kbd>)}</span>
const Composer = ({ text, state }) => (
  <div className="s-composer">
    <span className="s-round is-edge"><Brain /></span>
    <div className="s-pill"><span className={text ? '' : 's-muted'}>{text || 'Message Möbius…'}</span>
      {state === 'stop' ? <span className="s-round is-stop"><Stop width={18} height={18} /></span> : text ? <span className="s-round is-send"><ArrowUp width={18} height={18} /></span> : <span className="s-round"><Mic width={18} height={18} /></span>}</div>
  </div>)
const Row = ({ icon, title, sub, children }) => <div className="s-row"><Tile>{icon}</Tile><div><b>{title}</b><small>{sub}</small></div>{children}</div>
const Marker = ({ open }) => (
  <div className="s-marker"><div><span className="s-mark-ic"><Branch width={16} height={16} /></span><div><b>Helper finished</b><small>Checked 12 screens in 4 min</small></div><ChevronRight width={16} height={16} className={`s-chev${open ? ' is-open' : ''}`} /></div>
    {open && <p>Two screens need a new corner size. Nothing was changed.</p>}</div>)
const Status = ({ tone, children }) => <span className={`s-status is-${tone}`}><i />{children}</span>
function Question({ done }) {
  const [at, setAt] = useState(done ? 0 : null)
  return (
    <div className="s-q">
      <small>Design team</small><p>Which corner should cards have?</p>
      <div role="radiogroup" aria-label="Which corner should cards have?">{['16 px', '12 px', 'Keep both'].map((n, i) => <label key={n} className={at === i ? 'is-on' : ''}><input type="radio" name={done ? 'q-done' : 'q-open'} checked={at === i} onChange={() => setAt(i)} /><i aria-hidden="true" />{n}</label>)}</div>
      <div className="s-wrap is-end"><Btn v="is-soft" disabled={at === null}>Submit</Btn></div>
    </div>)
}
const Dialog = ({ title = 'Delete this chat?', text = 'Messages are deleted for good. Apps stay.', yes = 'Delete', danger = true }) => (
  <div className="s-card s-dialog"><b>{title}</b><p>{text}</p><div className="s-wrap is-end"><Btn v="is-outline">Cancel</Btn><Btn v={danger ? 'is-outline is-danger' : 'is-filled'}>{yes}</Btn></div></div>)
const ErrorCard = () => <div className="s-error"><Warning width={16} height={16} /><div><b>Couldn't reach the model</b><p>Your message is saved. Try again, or pick another model in Settings.</p><Btn v="is-outline" s="is-sm">Try again</Btn></div></div>
const Rows = () => (
  <div className="s-card"><Row icon={<Globe width={18} height={18} />} title="Language" sub="For the whole app"><span>English</span></Row>
    <Row icon={<Bell width={18} height={18} />} title="Notifications" sub="When an agent finishes"><ChevronRight width={16} height={16} className="s-chev" /></Row></div>)

const Tip = ({ text, focus, children }) => <span className="s-tipped"><span className="s-tip">{text}</span><span className={`s-iconbtn${focus ? ' is-focus' : ' is-hover'}`}>{children}</span></span>
function Sheet() {
  const [at, setAt] = useState(1)
  return (
    <div className="s-phone"><div className="s-sheet">
      <div className="s-sheet-head"><b>Model</b><button type="button">Done</button></div>
      <div role="radiogroup" aria-label="Example model">{['Fast', 'Balanced', 'Thorough'].map((n, i) => <button key={n} type="button" role="radio" aria-checked={i === at} onClick={() => setAt(i)}><span>{n}</span>{i === at && <Check width={16} height={16} aria-hidden="true" />}</button>)}</div>
    </div></div>)
}
function Notice({ bad }) {
  const [done, setDone] = useState(false)
  return (
    <div className={`s-notice${bad ? ' is-bad' : ''}`}><Bell width={17} height={17} aria-hidden="true" />
      <div><p><b>{bad ? 'Couldn’t archive that chat: Möbius couldn’t be reached.' : 'Chat archived'}</b><small>now</small></p>
        {done ? <span className="s-muted">{bad ? 'Trying again…' : 'Undone'}</span> : <button type="button" onClick={() => setDone(true)}>{bad ? 'Try again' : 'Undo'}</button>}</div></div>)
}
const Toast = ({ tone, title, text, act }) => (
  <div className={`s-toast is-${tone}`}>{tone === 'bad' ? <Warning width={16} height={16} /> : tone === 'ok' ? <Check width={16} height={16} /> : <Archive width={16} height={16} />}<div><b>{title}</b>{text && <p>{text}</p>}</div>{act && <Btn s="is-sm">{act}</Btn>}<button type="button" className="s-x" aria-label="Dismiss example"><X width={14} height={14} /></button></div>)
const Bar = ({ label, value, tone = '', note }) => (
  <div className={`s-bar ${tone}`}><div><b>{label}</b><span>{value}%</span></div><span className="s-bar-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}><i style={{ width: `${value}%` }} /></span>{note && <small>{note}</small>}</div>)

const b = (title, code, el, note) => ({ title, code, el, note })
export const EXAMPLES = {
  button: { blocks: [
    b('Types', '<Button variant="solid">Save</Button>\n<Button>Open</Button>\n<Button variant="outline">Cancel</Button>\n<Button variant="ghost">Learn more</Button>\n<Button variant="outline" color="danger">Delete</Button>', <Labeled items={[['Filled', <Btn v="is-filled">Save</Btn>], ['Soft', <Btn v="is-soft">Open</Btn>], ['Outline', <Btn v="is-outline">Cancel</Btn>], ['Ghost', <Btn>Learn more</Btn>], ['Danger', <Btn v="is-outline is-danger">Delete</Btn>]]} />),
    b('Sizes', '<Button size="sm">Save</Button>\n<Button size="md">Save</Button>\n<Button size="lg">Save</Button>', <Labeled items={[['Small, 32', <Btn v="is-filled" s="is-sm">Save</Btn>], ['Medium, 36', <Btn v="is-filled">Save</Btn>], ['Large, 44', <Btn v="is-filled" s="is-lg">Save</Btn>]]} />, 'Small sits in a row, medium on a card or in a dialog, large is the main action of a form.'),
    b('States', ':hover  :active  :focus-visible  disabled', <Labeled items={[['Normal', <Btn v="is-filled">Save</Btn>], ['Hover', <Btn v="is-filled" s="is-hover">Save</Btn>], ['Pressed', <Btn v="is-filled" s="is-press">Save</Btn>], ['Keyboard', <Btn v="is-filled" s="is-focus">Save</Btn>], ['Off', <Btn v="is-filled" disabled>Save</Btn>], ['Working', <Btn v="is-filled" disabled><Spin size={14} /> Saving…</Btn>]]} />),
    b('With an icon', '<Button><Pencil /> Edit</Button>', <div className="s-wrap"><Btn v="is-outline"><Pencil width={16} height={16} /> Edit</Btn><Btn v="is-filled"><Plus width={16} height={16} /> New app</Btn></div>)],
  pair: [<div className="s-wrap"><Btn v="is-outline">Cancel</Btn><Btn v="is-filled">Save</Btn></div>, <div className="s-wrap"><Btn v="is-filled">Cancel</Btn><Btn v="is-filled">Save</Btn></div>] },
  switch: { blocks: [b('On and off', '<Switch className="settings-switch" checked={on} onCheckedChange={setOn} />', <Labeled items={[['On', <Switch label="Example, on" />], ['Off', <Switch start={false} label="Example, off" />], ['Not available', <Switch disabled label="Example, not available" />]]} />), b('In a row', '<div className="settings-item">…<Switch /></div>', <div className="s-card"><Row icon={<Bell width={18} height={18} />} title="Notifications" sub="When an agent finishes"><Switch label="Notifications" /></Row></div>)] },
  theme: { blocks: [b('Light and dark', '.settings__appearance-toggle', <Theme />)] },
  effort: { blocks: [b('Steps', '<EffortStepper efforts={efforts} value={value} onChange={setValue} />', <Effort />), b('Not available', '<EffortStepper disabled … />', <Effort disabled />)] },
  input: { blocks: [
    b('States', '--m-input-h  --m-input-radius', <div className="s-two"><Field id="s-i1" label="Project name" value="Summer campaign" /><Field id="s-i2" label="Keyboard" value="Summer campaign" focus /><Field id="s-i3" label="Address" value="summer campaign" error="Use letters and dashes, such as summer-campaign." /><Field id="s-i4" label="Not available" value="Set by the owner" disabled /></div>),
    b('With help', 'aria-describedby', <Field id="s-i5" label="Address" value="summer-campaign" hint="This is the end of the public link." />)],
  pair: [<Field id="s-i6" label="Project name" value="" />, <div className="s-field"><input aria-label="Example without a label" placeholder="Project name" autoComplete="off" /></div>] },
  search: { blocks: [b('With a shortcut', '.global-search__input-wrap', <div className="s-search"><Search width={18} height={18} /><input aria-label="Example search" placeholder="Search chats, apps and files" autoComplete="off" /><kbd>⌘K</kbd></div>)] },
  composer: { blocks: [b('Empty', '.chat__pill + .chat__mic', <Composer />), b('Ready to send', '.chat__send', <Composer text="Make the corners match" />), b('Agent is working', '.chat__stop', <Composer state="stop" />)] },
  tabs: { blocks: [b('Open tabs', '.shell__tab  .shell__tab--active', <Tabs />)] },
  menu: { blocks: [b('Actions on a chat', '.drawer__item-action-menu', <Menu hover />, 'The first row shows how it looks under the mouse.')] },
  key: { blocks: [b('Shortcuts', '<kbd>⌘</kbd><kbd>K</kbd>', <div className="s-card"><div className="s-row"><div><b>Search</b></div><Keys k={['⌘', 'K']} /></div><div className="s-row"><div><b>New chat</b></div><Keys k={['⌘', 'Shift', 'O']} /></div></div>, 'The keys here are an example of the look.')] },
  tooltip: { blocks: [b('On hover and with the keyboard', 'const { showTip, hideTip, tooltip } = useIconStripTooltip(sectionRef, rowRef)', <div className="s-wrap is-wide is-tips"><Tip text="Copy chat link"><Copy width={18} height={18} /></Tip><Tip text="Archive chat" focus><Archive width={18} height={18} /></Tip></div>)],
    pair: [<div className="is-tips"><Tip text="Copy chat link"><Copy width={18} height={18} /></Tip></div>, <div className="is-tips"><Tip text="Copy"><Copy width={18} height={18} /></Tip></div>] },
  sheet: { blocks: [b('On a phone', '<ModelSheet … />', <Sheet />, 'On a computer the same panel opens in the middle, with all four corners round.')] },
  row: { blocks: [b('In a card', '.settings-item', <Rows />)] },
  'app-tile': { blocks: [b('Normal, hover and new', '<IconStrip />', <Labeled items={[['Normal', <span className="s-app"><i><Grid width={18} height={18} /></i></span>], ['Hover', <span className="s-app is-hover"><i><Grid width={18} height={18} /></i></span>], ['New', <span className="s-app"><i><Grid width={18} height={18} /></i><em /></span>]]} />)] },
  message: { blocks: [b('Conversation', '.chat__text--user  .chat__text--assistant', <div className="s-chat"><p className="is-me">Make all cards use the same corner.</p><p>Done. 14 cards now use 16 px. Two dialogs already had it.</p></div>)] },
  marker: { blocks: [b('Closed', '.chat__marker', <Marker />), b('Open', '.chat__marker-body', <Marker open />)] },
  file: { blocks: [b('In a message', '.chat__attach-file', <span className="s-file"><FileDocument width={14} height={14} /><span>brief-december.pdf</span><small>240 KB</small></span>)] },
  status: { blocks: [b('All states', '<StatusDot color="--green-text">Connected</StatusDot>\n.status-badge--working', <div className="s-wrap is-wide"><Status tone="ok">Connected</Status><Status tone="work">Working</Status><Status tone="warn">Needs you</Status><Status tone="bad">Failed</Status><Status tone="idle">Idle</Status></div>)] },
  count: { blocks: [b('On the bell', '.notification-bell__badge', <Labeled items={[['New', <span className="s-bell"><Bell width={20} height={20} /><em>3</em></span>], ['Nothing new', <span className="s-bell"><Bell width={20} height={20} /></span>]]} />)] },
  notice: { blocks: [b('With Undo', "notifyShell('Chat archived', { action: { label: 'Undo', onAction } })", <Notice />, 'This is a row in the list behind the bell.'), b('When it did not work', "notifyShell(message, { variant: 'error', action: { label: 'Try again', onAction } })", <Notice bad />)] },
  toast: { blocks: [b('Three kinds', 'Not in code yet', <div className="s-toasts"><Toast tone="info" title="Chat archived" act="Undo" /><Toast tone="ok" title="Link copied" /><Toast tone="bad" title="Couldn’t reach the server" text="Your changes are saved on this computer." act="Try again" /></div>, 'Möbius sends these behind the bell today. This is how they could look on top.')] },
  spinner: { blocks: [b('Sizes', '<Spinner />\n<Spinner size={30} tone="accent" />', <Labeled items={[['14', <Spin size={14} />], ['20', <Spin size={20} />], ['30, accent', <Spin size={30} accent />]]} />), b('With words', '<Spinner /> Loading models…', <span className="s-wrap s-muted"><Spin size={14} /> Loading models…</span>)] },
  progress: { blocks: [b('Usage', '.settings-meter', <div className="s-bars"><Bar label="This week" value={42} note="Starts again on Monday" /><Bar label="Near the limit" value={86} tone="is-warn" /><Bar label="At the limit" value={100} tone="is-bad" /></div>)] },
  skeleton: { blocks: [b('A list that loads', '.csp__skeleton-row', <div className="s-skel" aria-hidden="true"><i /><i /><i /></div>)] },
  empty: { blocks: [b('Nothing found', '.global-search__empty', <div className="s-empty"><Tile><Search width={24} height={24} /></Tile><b>No chats match</b><p>Try a shorter word, or start a new chat.</p></div>)] },
  error: { blocks: [b('In the conversation', '.chat__text--error', <ErrorCard />)] },
  question: { blocks: [b('Waiting for an answer', '.qcard', <Question />), b('Chosen', '.qcard__opt--on', <Question done />)] },
  dialog: { blocks: [b('Before deleting', "confirmDialog({ title, message, confirmLabel: 'Delete', tone: 'danger' })", <Dialog />)],
    pair: [<Dialog />, <Dialog title="Are you sure?" text="This action will be performed." yes="OK" danger={false} />] },
}

const Opt = ({ cls, children }) => <div className="s-menu is-one"><button type="button" tabIndex={-1} className={cls} disabled={cls === 'is-off'}>{children}</button></div>
// Each state on three parts, side by side: [state, rule, code, element].
export const STATE_BLOCKS = [
  b('Hover', 'background: var(--hover-wash)', <Labeled items={[['Main button', <Btn v="is-filled" s="is-hover">Save</Btn>], ['Row', <Opt cls="is-hover">Rename</Opt>], ['Icon', <span className="s-iconbtn is-hover"><Copy width={18} height={18} /></span>]]} />, 'The surface changes one small step. Only for a mouse, never on a phone.'),
  b('Pressed', ':active', <Labeled items={[['Main button', <Btn v="is-filled" s="is-press">Save</Btn>]]} />, 'A quick answer to the finger. Nothing around it moves.'),
  b('Keyboard', 'outline: 2px solid var(--accent);\noutline-offset: 2px;', <Labeled items={[['Main button', <Btn v="is-filled" s="is-focus">Save</Btn>], ['Icon', <span className="s-iconbtn is-focus"><Copy width={18} height={18} /></span>], ['Inside a list', <Opt cls="is-focus-in">Rename</Opt>]]} />, 'A purple ring, 2 px wide with a gap of 2 px. Inside a list it is drawn inward, so the edge of the card does not cut it.'),
  b('Chosen', 'aria-selected  aria-checked', <Labeled items={[['Tab', <span className="s-tabs"><span className="is-on"><button type="button" tabIndex={-1}>Kanban</button></span></span>], ['Option', <span className="s-q is-bare"><span><label className="is-on"><i aria-hidden="true" />16 px</label></span></span>], ['Row', <Opt cls="is-on">Balanced<Check width={16} height={16} aria-hidden="true" /></Opt>]]} />, 'Always two signs: a surface and a mark, or a surface and brighter text.'),
  b('Off', 'disabled', <Labeled items={[['Main button', <Btn v="is-filled" disabled>Save</Btn>], ['Row', <Opt cls="is-off">Share</Opt>]]} />, 'Say why it is off, next to it.'),
  b('Error', 'aria-invalid="true"', <Field id="s-e1" label="Address" value="summer campaign" error="Use letters and dashes, such as summer-campaign." />, 'A red edge and a sentence, never only the colour.'),
]
export const WAITS = [
  ['Under 0.2 s', 'Nothing', 'Anything shown for so short only flashes.', <span className="s-muted">No sign at all</span>],
  ['0.2 to 5 s', 'Spinner with words', 'Say what is loading.', <span className="s-wrap s-muted"><Spin size={14} /> Loading models…</span>],
  ['A whole list', 'Skeleton', 'Same size as what comes, so nothing jumps.', <div className="s-skel" aria-hidden="true"><i /><i /></div>],
  ['Longer, with a known end', 'Progress bar', 'Show the number too.', <Bar label="Copying files" value={60} />],
  ['The agent works', 'Status with words', 'The person can leave. Stop stays in reach.', <Status tone="work">Working</Status>],
]

// The small preview beside colours, sizes and text.
export const Preview = () => <><div><h3>Preview with these values</h3><Rows /></div><div className="s-wrap"><Btn v="is-filled">Save</Btn><Btn v="is-outline">Cancel</Btn><Btn>Learn more</Btn></div><Field id="s-p" label="Project name" value="Summer campaign" /><Dialog /></>
export const Mini = () => <span className="s-wrap" aria-hidden="true"><span className="s-btn is-filled">Save</span><span className="s-btn is-outline">Cancel</span><span className="s-switch is-on" /><span className="s-status is-ok"><i />Connected</span></span>
export const YesNo = ({ ok }) => (ok ? <Check width={16} height={16} aria-hidden="true" /> : <X width={16} height={16} aria-hidden="true" />)
