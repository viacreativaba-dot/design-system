import { ICONS, ICONS_2 } from './icons.js'
import { COMPONENTS } from './components.js'

// The values Möbius ships today (read from the live theme, 15 Dec 2026).
// `css` is the exact name in code. Edits never change this file: they are
// stored as records, and a record marked live becomes the new baseline.
const c = (id, css, dark, light, use, on) => ({ id, css, kind: 'color', dark, light, use, on })
const n = (id, css, value, use = '') => ({ id, css, kind: 'size', value, use })
const t = (id, css, size, line, weight, use) => ({ id, css, kind: 'text', size, line, weight, use })

export const COLORS = [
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

export const SIZES = [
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

export const TEXT = [
  t('text/title', '--m-text-page-title', 20, 28, 600, 'Title of a page, section or sheet.'),
  t('text/chat', '--m-text-chat', 15, 24, 400, 'Conversation and input text.'),
  t('text/body', '--m-text-body', 14, 20, 400, 'Default text in controls.'),
  t('text/row', '--m-text-row', 13, 20, 400, 'Row description.'),
  t('text/secondary', '--m-text-secondary', 12, 16, 400, 'Helper text on desktop.'),
  t('text/label', '--m-text-label', 11, 16, 500, 'Smallest labels.'),
]

export const TIMES = [
  { id: 'motion/fast', css: '--m-duration-fast', kind: 'time', ms: 150, use: 'Hover, press and focus.' },
  { id: 'motion/base', css: '--m-duration-base', kind: 'time', ms: 200, use: 'A menu, dialog or panel that opens.' },
]
// Shown for reference, not edited here: Möbius writes these in full in its code.
export const EASE = 'cubic-bezier(.2, 0, 0, 1)'
export const SHADOWS = [
  { name: 'Card', where: 'Cards in chat and settings', css: 'none', text: 'No shadow. A card is one step lighter than the page.' },
  { name: 'Search field', where: 'Search over the whole app', css: '0 12px 34px rgba(0, 0, 0, .14)', text: '0 12px 34px, black 14%' },
  { name: 'Menu', where: 'Menus that float over content', css: '0 14px 38px rgba(0, 0, 0, .38)', text: '0 14px 38px, black 38%' },
]

export const STATES = { component: ['Live', 'In review', 'Proposal'], icon: ['In use', 'Replace', 'Remove'] }

export const ALL = [...COLORS, ...SIZES.flatMap(s => s.items), ...TEXT, ...TIMES, ...COMPONENTS, ...ICONS.flatMap(g => g.items), ...ICONS_2]
export const BY_ID = Object.fromEntries(ALL.map(x => [x.id, x]))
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
