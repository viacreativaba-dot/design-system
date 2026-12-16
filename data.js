import { ICONS, ICONS_2 } from './icons.js'
import { COMPONENTS } from './components.js'

// Two sets of values that must never mix:
// - Armin: the theme "Armin Designer Current Theme", with its names in code (15 Dec 2026).
// - Möbius: what everyone gets, read from the source (main 5418f8c, 16 Dec 2026).
// `css` is the exact name in code, or the place when Möbius has no name for it.
// Edits never change this file: they are stored as records, and a record marked
// live becomes the new baseline.
const c = (id, css, dark, light, use, on) => ({ id, css, kind: 'color', dark, light, use, on })
const n = (id, css, value, use = '') => ({ id, css, kind: 'size', value, use })
const t = (id, css, size, line, weight, use) => ({ id, css, kind: 'text', size, line, weight, use })

const ARMIN_COLORS = [
  c('bg/page', '--bg', '#000000', '#ffffff', 'Background of the whole app.'),
  c('bg/surface', '--surface', '#1c1c1e', '#f5f5f7', 'Cards in chat, menus, dialogs.'),
  c('bg/surface-2', '--surface-2', '#2c2c2e', '#e8e8ed', 'One step above a card: selected row, icon tile.'),
  c('border/default', '--border', '#38383a', '#d2d2d7', 'Card edge, outline button, input.'),
  c('border/light', '--border-light', '#2c2c2e', '#e8e8ed', 'Thin line between rows in one card.'),
  c('text/primary', '--text', '#ffffff', '#1d1d1f', 'Titles and main text.', 'bg'),
  c('text/muted', '--muted', '#98989f', '#6e6e73', 'Descriptions, time, helper text.', 'bg'),
  c('text/disabled', '--m-disabled-text', '#79797f', '#909094', 'Disabled controls only.'),
  c('accent/mark', '--accent', '#8b6cf7', '#8b6cf7', 'Purple is a detail: dot, focus ring. Never a large area.'),
  c('action/fill', '--m-action-fill', '#ffffff', '#1d1d1f', 'Main button and a switch that is on.'),
  c('action/fill-hover', '--m-action-fill-hover', '#dbdbdb', '#3d3d3e', 'Main button under the mouse.'),
  c('action/label', '--m-action-fg', '#000000', '#ffffff', 'Text on the main button.', 'action'),
  c('status/danger', '--danger', '#ff453a', '#ef4444', 'Dot or edge of an error.'),
  c('status/danger-text', '--danger-text', '#ff453a', '#dc2626', 'Error and delete text.', 'bg'),
  c('status/success', '--green', '#30d158', '#059669', 'Success dot.'),
  c('status/success-text', '--green-text', '#30d158', '#047857', 'Success text.', 'bg'),
  c('status/warning', '--warning', '#ff9f0a', '#8f5a00', 'Warning dot.'),
  c('status/warning-text', '--warning-text', '#ff9f0a', '#8f5a00', 'Warning text.', 'bg'),
]

const ARMIN_SIZES = [
  { title: 'Space', items: [
    n('space/0-5', '--m-space-0-5', 2), n('space/1', '--m-space-1', 4), n('space/1-5', '--m-space-1-5', 6),
    n('space/2', '--m-space-2', 8, 'Between two buttons.'), n('space/2-5', '--m-space-2-5', 10),
    n('space/3', '--m-space-3', 12, 'Inside small controls.'), n('space/3-5', '--m-space-3-5', 14),
    n('space/4', '--m-space-4', 16, 'Inside a card.'), n('space/5', '--m-space-5', 20),
    n('space/6', '--m-space-6', 24), n('space/8', '--m-space-8', 32)] },
  { title: 'Corners', items: [
    n('radius/chip', '--m-radius-chip', 6, 'Labels.'), n('radius/control', '--m-radius-control', 8, 'Buttons and segments.'),
    n('radius/row', '--m-radius-row', 10, 'A row in a list.'), n('radius/input', '--m-input-radius', 12, 'Input field.'),
    n('radius/card', '--m-radius-card', 16, 'Cards and dialogs.'), n('radius/sheet', '--m-radius-sheet', 16, 'Bottom sheet.'),
    n('radius/bubble', '--m-radius-bubble', 18, 'Your message in chat.')] },
  { title: 'Control height', items: [
    n('control/sm', '--m-control-sm', 28, 'Dense desktop rows only.'), n('control/md', '--m-control-md', 36, 'Button on a card or in a dialog.'),
    n('control/lg', '--m-control-lg', 44, 'Main action and input.'), n('control/touch-min', '--m-touch-min', 44, 'Smallest target for a finger.')] },
]

const ARMIN_TEXT = [
  t('text/title', '--m-text-page-title', 20, 28, 600, 'Title of a page, section or sheet.'),
  t('text/chat', '--m-text-chat', 15, 24, 400, 'Conversation and input text.'),
  t('text/body', '--m-text-body', 14, 20, 400, 'Default text in controls.'),
  t('text/row', '--m-text-row', 13, 20, 400, 'Row description.'),
  t('text/secondary', '--m-text-secondary', 12, 16, 400, 'Helper text on desktop.'),
  t('text/label', '--m-text-label', 11, 16, 500, 'Smallest labels.'),
]

const ARMIN_TIMES = [
  { id: 'motion/fast', css: '--m-duration-fast', kind: 'time', ms: 150, use: 'Hover, press and focus.' },
  { id: 'motion/base', css: '--m-duration-base', kind: 'time', ms: 200, use: 'A menu, dialog or panel that opens.' },
]
// Möbius. The same jobs keep the same names here, so both sets can be compared.
// `bare` means: Möbius writes this value by hand and has no shared name for it.
const bare = item => ({ ...item, bare: true })
const MOBIUS_COLORS = [
  c('bg/page', '--bg', '#000000', '#ffffff', 'Background of the whole app.'),
  c('bg/surface', '--surface', '#171717', '#f6f5f3', 'Cards in chat, menus, dialogs.'),
  c('bg/surface-2', '--surface-2', '#212121', '#e8e6e2', 'One step above a card: selected row, icon tile, your message.'),
  c('border/default', '--border', '#2a2a2a', '#d4d1cc', 'Card edge, outline button, input.'),
  c('border/light', '--border-light', '#1f1f1f', '#e2dfdb', 'Thin line between rows in one card.'),
  c('text/primary', '--text', '#f5f5f5', '#1c1b1a', 'Titles and main text.', 'bg'),
  c('text/muted', '--muted', '#a8a8a8', '#6b6864', 'Descriptions, time, helper text.', 'bg'),
  c('accent/mark', '--accent', '#8b6cf7', '#8b6cf7', 'Purple for small marks: dot, focus ring.'),
  c('accent/text', '--accent-text', '#957cf8', '#6548d4', 'Purple text in apps and older themes.', 'bg'),
  c('accent/fill', '--accent-fill', '#7c5ce6', '#7c5ce6', 'Purple button with white text, such as allowing an app.'),
  c('action/fill', '--strong-fill', '#f5f5f5', '#1c1b1a', 'Strongest button. The same as the main text colour.'),
  c('action/label', '--strong-fg', '#000000', '#ffffff', 'Text on the strongest button.', 'action'),
  c('action/second', '--btn-fill', '#212121', '#e8e6e2', 'Ordinary button in Settings. The same as surface-2.'),
  c('status/danger', '--danger', '#f87171', '#ef4444', 'Dot or edge of an error.'),
  c('status/danger-text', '--danger-text', '#f87171', '#b91c1c', 'Error and delete text.', 'bg'),
  c('status/success', '--green', '#10b981', '#059669', 'Success dot.'),
  c('status/success-text', '--green-text', '#10b981', '#046c4e', 'Success text.', 'bg'),
  c('status/warning', '--warning', '#d8922f', '#8f5a00', 'Warning dot.'),
  c('status/warning-text', '--warning-text', '#d8922f', '#8f5a00', 'Warning text.', 'bg'),
]
const MOBIUS_SIZES = [
  { title: 'Space', items: [
    n('space/0-5', '181 places', 2), n('space/1', '270 places', 4), n('space/1-5', '276 places', 6),
    n('space/2', '434 places', 8, 'The most common gap.'), n('space/2-5', '329 places', 10), n('space/3', '332 places', 12),
    n('space/3-5', '168 places', 14), n('space/4', '164 places', 16, 'Inside a card.'), n('space/5', '59 places', 20),
    n('space/6', '52 places', 24), n('space/8', '17 places', 32)].map(bare) },
  { title: 'Corners', items: [
    n('radius/chip', '.settings__appearance-option', 5, 'Dark and light switch.'), n('radius/control', '.settings__btn', 8, 'Buttons in Settings.'),
    n('radius/action', '--card-action-radius', 9, 'Button on a question card.'), n('radius/row', '.drawer__item', 10, 'A row in the sidebar.'),
    n('radius/input', '.settings-input', 9, 'Input field in Settings.'), n('radius/card', '.settings-card', 12, 'Cards and lists in Settings.'),
    n('radius/question', '.qcard', 14, 'Question card.'), n('radius/sheet', '.model-sheet, .confirm-dialog', 16, 'Bottom sheet and dialog.'),
    n('radius/bubble', '.chat__text--user', 18, 'Your message in chat. One corner is 5.'), n('radius/field', '.chat__pill', 24, 'Message field.')].map(x => (x.css.startsWith('--') ? x : bare(x))) },
  { title: 'Control height', items: [
    n('control/sm', '.settings__appearance-option', 36, 'Dark and light switch.'), n('control/md', '--card-action-height', 36, 'Button on a question card.'),
    n('control/lg', '.settings-input', 40, 'Input field in Settings.'), n('control/touch-min', '.csp-row', 44, 'Smallest target for a finger.')].map(x => (x.css.startsWith('--') ? x : bare(x))) },
]
const MOBIUS_TEXT = [
  t('text/title', '.settings-subhead__title', 22, 26.4, 600, 'Title of a page in Settings.'),
  t('text/field', '.chat__input', 16, 23.2, 400, 'What you type in the message field.'),
  t('text/chat', '.chat__text', 15, 25.5, 400, 'Conversation.'),
  t('text/body', '.settings-item__title', 14, 18.9, 500, 'Name of a setting.'),
  t('text/row', '.settings-item__sub', 13, 18.2, 400, 'Row description.'),
  t('text/secondary', '.csp-row__sub', 12, 16.8, 400, 'Helper text.'),
  t('text/label', '.csp__usage-key', 11, 14.3, 400, 'Smallest labels.'),
].map(bare)
const MOBIUS_TIMES = ARMIN_TIMES.map(x => bare({ ...x, css: 'Written by hand' }))

// Armin's items keep their ids, so everything saved before stays with his theme.
// Möbius items get their own ids, so one save never changes the other set.
const own = list => list.map(x => ({ ...x, src: 'mobius', name: x.id, id: `main.${x.id}` }))
const his = list => list.map(x => ({ ...x, src: 'armin', name: x.id }))
const set = (wrap, colors, sizes, text, times) => ({ colors: wrap(colors), sizes: sizes.map(g => ({ ...g, items: wrap(g.items) })), text: wrap(text), times: wrap(times) })
export const SETS = { mobius: set(own, MOBIUS_COLORS, MOBIUS_SIZES, MOBIUS_TEXT, MOBIUS_TIMES), armin: set(his, ARMIN_COLORS, ARMIN_SIZES, ARMIN_TEXT, ARMIN_TIMES) }
export const SET_NAME = { mobius: 'Möbius', armin: 'Armin' }
const tokensOf = s => [...s.colors, ...s.sizes.flatMap(g => g.items), ...s.text, ...s.times]
// Shown for reference, not edited here: Möbius writes these in full in its code.
export const EASE = 'cubic-bezier(.2, 0, 0, 1)'
export const SHADOWS = [
  { name: 'Card', where: 'Cards in chat and settings', css: 'none', text: 'No shadow. A card is one step lighter than the page.' },
  { name: 'Search field', where: 'Search over the whole app', css: '0 12px 34px rgba(0, 0, 0, .14)', text: '0 12px 34px, black 14%' },
  { name: 'Menu', where: 'Menus that float over content', css: '0 14px 38px rgba(0, 0, 0, .38)', text: '0 14px 38px, black 38%' },
]

export const STATES = { component: ['Live', 'In review', 'Proposal'], icon: ['In use', 'Replace', 'Remove'] }

export const ALL = [...tokensOf(SETS.mobius), ...tokensOf(SETS.armin), ...COMPONENTS, ...ICONS.flatMap(g => g.items), ...ICONS_2]
export const BY_ID = Object.fromEntries(ALL.map(x => [x.id, x]))
// `bg/page` means the one from the chosen set. Möbius has no name for some jobs, so this can be undefined.
export const inSet = (id, src) => (src === 'mobius' && BY_ID[id]?.src === 'armin' ? BY_ID[`main.${id}`] : BY_ID[id])
// The editable fields of each kind; everything else is identity.
export const FIELDS = { color: ['dark', 'light', 'use'], size: ['value', 'use'], text: ['size', 'line', 'weight', 'use'], time: ['ms', 'use'], component: ['state', 'use', 'avoid'], icon: ['state', 'use'] }
export const pick = (o, kind) => Object.fromEntries(FIELDS[kind].map(f => [f, o[f]]))
export const same = (a, b, kind) => FIELDS[kind].every(f => a[f] === b[f])

const LABEL = { ms: 'Milliseconds', dark: 'Dark', light: 'Light', value: 'Size', use: 'Use', size: 'Size', line: 'Line height', weight: 'Weight', state: 'Status', avoid: 'Avoid' }
export const labelOf = f => LABEL[f]
export const changesOf = (from, to, kind) => FIELDS[kind].filter(f => from[f] !== to[f]).map(f => ({ field: f, label: LABEL[f], from: from[f], to: to[f] }))

const lum = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const isHex = v => /^#[0-9a-f]{6}$/i.test(v || '')
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

// What a token shows as, wherever it is listed.
export const valueOf = (kind, v, theme) => (kind === 'color' ? v[theme] : kind === 'size' ? `${v.value} px` : kind === 'time' ? `${v.ms} ms` : kind === 'text' ? `${v.size}/${v.line}` : '')
