// A look is a theme for the whole Möbius: colours for dark and light, a font,
// shapes, sizes, focus, motion, and the rules it lives by.
// `built` is what the look does by itself. `follow` is what no theme can do,
// so the agent gets it in writing. `tuned` names what we changed so it reads well.
import { LEBDI } from './lebdi.js'
import { IVY, IVY_CSS } from './ivy.js'
import { SHARP_CSS, SHARP_BUILT } from './sharp.js'
import { PR13_CSS } from './pr13.js'
import { OPEN_LOOKS } from './open-looks.js'
import { BASE } from './base-theme.js'
const SYSTEM = "-apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', Roboto, sans-serif"
const MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace"

const colors = (bg, surface, surface2, border, borderLight, text, muted, accent, accentHover, accentFg, accentText, strong, strongFg, danger, dangerText, green, greenText, warning, warningText) => ({
  '--bg': bg, '--surface': surface, '--surface-2': surface2, '--border': border, '--border-light': borderLight, '--text': text, '--muted': muted,
  '--accent': accent, '--accent-hover': accentHover, '--accent-dim': `color-mix(in srgb, ${accent} 14%, transparent)`, '--accent-fill': accent, '--accent-fill-hover': accentHover, '--accent-fg': accentFg, '--accent-text': accentText,
  '--strong-fill': strong, '--strong-fg': strongFg, '--danger': danger, '--danger-text': dangerText, '--green': green, '--green-text': greenText, '--warning': warning, '--warning-text': warningText })
const OLD = (button, control, card, sheet) => ({ '--m-btn-radius': `${button}px`, '--m-round-control': control, '--m-radius-card': `${card}px`, '--m-round-sheet': sheet })
const OURS = { '--m-btn-radius': '8px' }
const M_DARK = ['#8b6cf7', '#7c5ce6', '#ffffff', '#957cf8'], M_OK = ['#30d158', '#30d158', '#ff9f0a', '#ff9f0a'], M_OK_LIGHT = ['#059669', '#047857', '#8f5a00', '#8f5a00']
const FOLLOW = ['Purple marks a detail, never a large area.', 'One filled button on a screen.', 'Depth comes from a lighter surface, not from a shadow.']

export const LOOKS = [
  // What the person had before the first look. It never writes a theme: it puts theirs back.
  { id: 'mobius', name: 'Original', text: 'Your Möbius as it was before you tried a look.', fontName: 'System font', font: SYSTEM, mono: MONO, shape: OURS, shapeName: 'Soft, 8 px', built: [], follow: [],
    dark: colors('#000000', '#171717', '#212121', '#2a2a2a', '#1f1f1f', '#f5f5f5', '#a8a8a8', ...M_DARK, '#f5f5f5', '#000000', '#f87171', '#f87171', '#10b981', '#10b981', '#d8922f', '#d8922f'),
    light: colors('#ffffff', '#f6f5f3', '#e8e6e2', '#d4d1cc', '#e2dfdb', '#1c1b1a', '#6b6864', '#8b6cf7', '#7c5ce6', '#ffffff', '#6548d4', '#1c1b1a', '#ffffff', '#ef4444', '#b91c1c', '#059669', '#046c4e', '#8f5a00', '#8f5a00') },
  { id: 'armin', name: 'Armin Designer Current Theme', text: 'Black, calm, purple only as a detail. The theme Armin uses every day.', fontName: 'System font', font: SYSTEM, mono: MONO, shape: OURS, shapeName: 'Soft, 8 px', built: ['Cards, sheets and question cards share one corner, 16 px.', 'Chat text is 15 px with 24 px lines, your message and the replies alike.', 'No glow and no drop shadow around fields and panels.', 'Checkboxes, focus rings and usage bars are easy to see in both themes.', 'Buttons, switches and Settings lists look as in PR 1.3: one button in three sizes, the accent on a switch that is on.'], follow: FOLLOW,
    dark: colors('#000000', '#1c1c1e', '#2c2c2e', '#38383a', '#2c2c2e', '#ffffff', '#98989f', ...M_DARK, '#ffffff', '#000000', '#ff453a', '#ff453a', ...M_OK),
    light: colors('#ffffff', '#f5f5f7', '#e8e8ed', '#d2d2d7', '#e8e8ed', '#1d1d1f', '#6e6e73', '#8b6cf7', '#7c5ce6', '#ffffff', '#6548d4', '#1d1d1f', '#ffffff', '#ef4444', '#dc2626', ...M_OK_LIGHT) },
  { id: 'lebdi', name: 'Lebdi', text: 'The page floats inside a frame. Blue only for the main action.', fontName: 'Google Sans Flex', google: 'Google+Sans+Flex:wght@100..1000&family=Google+Sans+Code:wght@300..800', font: `"Google Sans Flex", system-ui, sans-serif`, mono: `"Google Sans Code", ui-monospace, monospace`, shapeName: 'Pill',
    shape: { '--m-btn-radius': '999px', '--m-round-control': 0.78, '--m-radius-card': '16px', '--m-radius-menu': '12px', '--m-radius-dialog': '24px', '--m-radius-composer': '20px', '--m-btn-weight': 450, '--m-title-weight': 450, '--m-group-weight': 550, '--m-text-weight': 350, '--m-dur-micro': '120ms', '--m-dur-ui': '200ms', '--btn-fill': 'var(--bg-control)', '--btn-fill-hover': 'var(--bg-selected)', '--btn-edge': 'transparent', '--sel-fill': 'var(--bg-selected)', '--hover-wash': 'var(--bg-hover)', '--focus-edge': 'var(--accent)', '--strong-fill': 'var(--accent-fill)', '--strong-fg': '#FFFFFF' },
    wear: { small: 32, medium: 32, phone: 32 }, frame: true,
    built: ['The page sits 8 px inside the frame, with 12 px corners and a thin edge.', 'The top bar is 40 px high and holds your tabs.', 'The message field has two layers, 24 and 20 px corners, and a round 32 px button.', 'The side panel has round tabs.', 'Rows are 32 px high with 7 px corners. A chosen row is grey, never blue.', 'Every button is 32 px high and fully round.', 'Cards 16, menus 12, windows 24 px corners.', 'Letters are light. Titles are medium, never bold.'],
    follow: ['Blue is only the main action on a screen.', 'Only menus and windows have a shadow.', 'A button is a verb and a thing, up to three words.', 'An error says what happened and what to do next.'],
    ...LEBDI },
  { ...IVY, layer: IVY_CSS },
  { id: 'clear', name: 'Clear', text: 'Black or white, one blue, round buttons.', fontName: 'System font', font: SYSTEM, mono: `ui-monospace, 'SF Mono', Menlo, ${MONO}`, shapeName: 'Pill',
    shape: { '--m-btn-radius': '999px', '--m-round-control': 1.25, '--m-radius-card': '16px', '--m-round-sheet': 1.3, '--m-title-weight': 700, '--m-title-track': '-0.012em' },
    wear: { small: 28, medium: 36, phone: 34 },
    tuned: 'The blue button is a little deeper so its label reads well. Helper text and links are darker in the light theme.',
    built: ['Buttons are 28 and 36 px high on a computer, 34 px on a phone.', 'Page titles are bold and sit a little tighter.', 'Chosen rows and quiet buttons get a see-through grey, not a color.', 'A layer on top is lighter than the one under it.'],
    follow: ['One or two highlighted buttons on a screen, for the most likely action.', 'Color never stands alone. Add a word, a shape or an icon.', 'Motion only when it explains something. Nobody waits for it.'],
    more: { dark: { '--sel-fill': 'rgb(120 120 128 / .36)', '--btn-fill': 'rgb(120 120 128 / .32)', '--btn-edge': 'transparent' }, light: { '--sel-fill': 'rgb(120 120 128 / .16)', '--btn-fill': 'rgb(120 120 128 / .16)', '--btn-edge': 'transparent' } },
    dark: colors('#000000', '#1c1c1e', '#2c2c2e', '#38383a', '#2c2c2e', '#ffffff', '#98989d', '#0091ff', '#0081e6', '#ffffff', '#0091ff', '#0070d9', '#ffffff', '#ff4245', '#ff4245', '#30d158', '#30d158', '#ff9230', '#ff9230'),
    light: colors('#ffffff', '#f2f2f7', '#e5e5ea', '#c6c6c8', '#e5e5ea', '#000000', '#6b6b70', '#0088ff', '#007ae6', '#ffffff', '#0062c4', '#0070d9', '#ffffff', '#ff383c', '#c9141a', '#34c759', '#1d7a37', '#ff8d28', '#9a4b00') },
  { id: 'sharp', name: 'Sharp', text: 'Grey does the work, small corners, exact.', fontName: 'Geist', google: 'Geist:wght@400..700&family=Geist+Mono:wght@400..500', font: `'Geist', ${SYSTEM}`, mono: `'Geist Mono', ${MONO}`, shapeName: 'Sharp, 6 px',
    shape: { '--m-btn-radius': '6px', '--m-round-control': 0.67, '--m-radius-card': '12px', '--m-radius-menu': '12px', '--m-radius-dialog': '12px', '--m-round-sheet': 0.67, '--m-btn-weight': 500, '--m-title-weight': 600, '--m-title-track': '-0.04em', '--m-dur-micro': '150ms', '--m-dur-ui': '300ms', '--m-focus-gap': '2px' },
    wear: { small: 32, medium: 36, phone: 32 },
    tuned: 'Edges are one grey darker in the light theme, so buttons stay easy to see.',
    layer: SHARP_CSS, built: [...SHARP_BUILT, 'Buttons are 32 and 36 px high with medium letters.', 'Menus, cards and windows share one corner, 12 px.', 'Titles are tight, like a headline.', 'The keyboard ring is 2 px of blue with a 2 px gap.', 'A press takes 150 ms, a window 300 ms.'],
    follow: ['Grey does the work. A color always means a state.', 'A button names the verb and the thing: Delete project.', 'A button that is off always says why.', 'The button and the message after it use the same verb.'],
    more: { dark: { '--sel-fill': '#1f1f1f', '--hover-wash': '#1a1a1a', '--btn-fill': '#0a0a0a', '--btn-fill-hover': '#1f1f1f', '--btn-edge': 'rgb(255 255 255 / .14)', '--m-focus-ring': '2px solid #52a8ff' }, light: { '--sel-fill': '#ebebeb', '--hover-wash': '#f2f2f2', '--btn-fill': '#ffffff', '--btn-fill-hover': '#f2f2f2', '--btn-edge': '#c9c9c9', '--m-focus-ring': '2px solid #0072f5' } },
    dark: colors('#0a0a0a', '#1a1a1a', '#292929', '#2e2e2e', '#292929', '#ededed', '#a1a1a1', '#0072f5', '#0062d1', '#ffffff', '#52a8ff', '#ededed', '#0a0a0a', '#e5484d', '#ff6166', '#45a557', '#62c073', '#ffb224', '#f2a20d'),
    light: colors('#ffffff', '#fafafa', '#f2f2f2', '#c9c9c9', '#ebebeb', '#171717', '#4d4d4d', '#0072f5', '#0062d1', '#ffffff', '#0068d6', '#171717', '#ffffff', '#e5484d', '#cb2a2f', '#45a557', '#297a3a', '#ffb224', '#a35200') },
  { id: 'soft', name: 'Soft', text: 'Gentle tones, round buttons, big windows.', fontName: 'Roboto', google: 'Roboto:wght@400..700', font: `Roboto, ${SYSTEM}`, mono: `'Roboto Mono', ${MONO}`, shapeName: 'Pill',
    shape: { '--m-btn-radius': '999px', '--m-round-control': 0.89, '--m-radius-card': '12px', '--m-radius-menu': '4px', '--m-radius-dialog': '28px', '--m-round-sheet': 1.4, '--m-btn-weight': 500, '--m-title-weight': 400, '--m-group-weight': 500, '--m-text-track': '0.018em', '--m-dur-micro': '200ms', '--m-dur-ui': '300ms', '--ease-out-soft': 'cubic-bezier(.2, 0, 0, 1)', '--m-off-opacity': 0.38 },
    wear: { small: 32, medium: 40, phone: 40 },
    tuned: 'Green and orange stay from Möbius, because the source has none.',
    built: ['Buttons are 40 px high, small ones on a computer 32 px.', 'Cards have 12 px corners, menus 4, windows 28.', 'A chosen row gets its own soft tone.', 'Titles are light, buttons a little stronger.', 'Under the mouse, a thing gets 8% of its text color.', 'What is off fades to 38%.'],
    follow: ['One filled button on a screen, for the most important action.', 'Depth comes from tone. A shadow is only for things that float.', 'Things leave faster than they arrive.'],
    more: { dark: { '--sel-fill': '#4a4458', '--btn-fill': '#4a4458', '--btn-edge': 'transparent', '--hover-wash': 'color-mix(in srgb, var(--text) 8%, transparent)' }, light: { '--sel-fill': '#e8def8', '--btn-fill': '#e8def8', '--btn-edge': 'transparent', '--hover-wash': 'color-mix(in srgb, var(--text) 8%, transparent)' } },
    dark: colors('#141218', '#211f26', '#36343b', '#49454f', '#36343b', '#e6e0e9', '#cac4d0', '#d0bcff', '#eaddff', '#381e72', '#d0bcff', '#d0bcff', '#381e72', '#f2b8b5', '#f2b8b5', ...M_OK),
    light: colors('#fef7ff', '#f3edf7', '#e6e0e9', '#cac4d0', '#e6e0e9', '#1d1b20', '#49454f', '#6750a4', '#4f378b', '#ffffff', '#6750a4', '#6750a4', '#ffffff', '#b3261e', '#b3261e', ...M_OK_LIGHT) },
  { id: 'technical', name: 'Technical', text: 'Graphite grey with a clear blue.', fontName: 'Geist', google: 'Geist:wght@400..700&family=Geist+Mono:wght@400..500', font: `'Geist', ${SYSTEM}`, mono: `'Geist Mono', ${MONO}`, shape: OLD(6, 0.75, 10, 0.875), shapeName: 'Sharp, 6 px', built: [], follow: FOLLOW.slice(1),
    dark: colors('#0b0c0e', '#141619', '#1d2024', '#2a2e34', '#1d2024', '#eceef1', '#8b929c', '#5b8cff', '#4a78e8', '#ffffff', '#8fb0ff', '#eceef1', '#0b0c0e', '#ff5a5f', '#ff5a5f', '#34d399', '#34d399', '#f5a524', '#f5a524'),
    light: colors('#ffffff', '#f3f5f7', '#e6e9ed', '#d0d5dc', '#e6e9ed', '#14171c', '#5b6370', '#2a62d4', '#2457c2', '#ffffff', '#2457c2', '#14171c', '#ffffff', '#ef4444', '#c42323', ...M_OK_LIGHT) },
  { id: 'warm', name: 'Warm', text: 'Brown black or paper, softer letters.', fontName: 'Onest', google: 'Onest:wght@400..700', font: `'Onest', ${SYSTEM}`, mono: MONO, shape: OLD(10, 1.25, 14, 1.25), shapeName: 'Soft, 10 px', built: [], follow: FOLLOW,
    dark: colors('#12100e', '#221e1a', '#2e2924', '#3e3731', '#2e2924', '#f5f0ea', '#a59d94', '#9678f6', '#8465e6', '#ffffff', '#c4b0ff', '#f5f0ea', '#12100e', '#ff6b6b', '#ff6b6b', '#4ade80', '#4ade80', '#fbbf24', '#fbbf24'),
    light: colors('#fdfbf8', '#f5f0e9', '#eae3d9', '#d8cec1', '#eae3d9', '#221e1a', '#6a6157', '#6f4fd0', '#6443c4', '#ffffff', '#6443c4', '#221e1a', '#fdfbf8', '#ef4444', '#b91c1c', '#059669', '#04694d', '#8f5a00', '#845300') },
  { id: 'night', name: 'Night blue', text: 'Deep blue with a bright cyan.', fontName: 'Space Grotesk', google: 'Space+Grotesk:wght@400..700', font: `'Space Grotesk', ${SYSTEM}`, mono: MONO, shape: OLD(6, 0.75, 8, 0.75), shapeName: 'Sharp, 6 px', built: [], follow: FOLLOW.slice(1),
    dark: colors('#05070d', '#0b1220', '#111b2e', '#1e2c45', '#142036', '#e6f1ff', '#8aa0bf', '#22d3ee', '#67e8f9', '#021014', '#67e8f9', '#e6f1ff', '#05070d', '#ff5c7a', '#ff5c7a', '#4ade80', '#4ade80', '#fbbf24', '#fbbf24'),
    light: colors('#f8fbff', '#ecf3fb', '#dde8f5', '#c2d1e4', '#dde8f5', '#0b1220', '#4d5f78', '#0e7490', '#155e75', '#ffffff', '#0b657e', '#0b1220', '#f8fbff', '#e11d48', '#be123c', ...M_OK_LIGHT) },
  ...OPEN_LOOKS,
]
export const LOOK = Object.fromEntries(LOOKS.map(l => [l.id, l]))
// The Möbius theme already has names for corners, panels and the main action, so a look sets those too.
const shared = v => ({ '--m-radius-control': `calc(8px * ${v['--m-round-control'] ?? 1})`, '--m-radius-sheet': v['--m-radius-dialog'] ?? `calc(16px * ${v['--m-round-sheet'] ?? 1})`,
  '--m-action-fill': 'var(--strong-fill)', '--m-action-fill-hover': 'color-mix(in srgb, var(--strong-fill) 88%, var(--bg))', '--m-action-fg': 'var(--strong-fg)',
  '--m-panel': 'var(--surface)', '--m-panel-raised': 'var(--surface-2)', '--m-panel-line': 'var(--surface-2)', '--m-bubble-user': 'var(--surface)', '--ag-row-selected': 'var(--sel-fill, var(--surface-2))' })
export const varsOf = (look, theme) => look.id === 'mobius' ? { '--m-look': 'mobius' } : { '--m-look': look.id, ...look[theme], '--font': look.font, '--mono': look.mono, ...shared(look.shape), ...look.shape, ...look.more?.[theme] }
const block = (sel, vars) => `${sel} {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`
// What has no variable in Möbius yet. `R` wins over the fixed values in the Möbius theme.
const R = ':root:root:root:root', each = (...list) => list.map(c => `${R} ${c}`).join(', ')
const BTN = each('.m-btn', '.settings__btn'), SMALL = each('.m-btn[data-size="sm"]', '.settings__btn--sm', '.settings-item__cta')
const CARD = each('.settings-list', '.settings-card', '.qcard', '.chat__marker', '.secure-card'), MENU = each('.slash-menu', '.composer-popover', '.drawer__item-action-menu', '.workspace__menu'), DIALOG = each('.model-sheet', '.mobius-account__dialog', '.canvas-credits__sheet')
const NO_GLOW = `${R} .chat__input-row { --composer-shadow-tone: #000; }`
function wearOf({ shape: v, wear: w, frame, layer }) {
  const has = k => k in v, out = [`${BTN} { border-radius: var(--m-btn-radius);${has('--m-btn-weight') ? ' font-weight: var(--m-btn-weight);' : ''} }`,
    `${CARD} { border-radius: var(--m-radius-card); }`, `${each('.settings-bg-row:first-child')} { border-radius: calc(var(--m-radius-card) - 1px) calc(var(--m-radius-card) - 1px) 0 0; }`, `${each('.settings-bg-row:last-child')} { border-radius: 0 0 calc(var(--m-radius-card) - 1px) calc(var(--m-radius-card) - 1px); }`,
    // Fixed greys in the Möbius theme follow the look.
    `${R} .drawer { --ag-row-selected: var(--sel-fill, var(--surface-2)); }`,
    `${each('.drawer .drawer__item--active')} { background-color: var(--sel-fill, var(--surface-2)); }`,
    `${R} .drawer .drawer__item:not(.drawer__item--active) .drawer__item-text { color: color-mix(in srgb, var(--text) 78%, var(--bg)); }`,
    `${each('.drawer .drawer__body .drawer__scroll .drawer__label--section', '.drawer .drawer__body .drawer__scroll .drawer__date-label', '.drawer .drawer__body .drawer__scroll .drawer__date-toggle', '.drawer .drawer__body .drawer__scroll .drawer__date-toggle-text', '.drawer .drawer__body .drawer__scroll .drawer__apps-card-open', '.chat__msg-meta .chat__ts')} { color: var(--muted); }`,
    `${R} .chat__text--user { background: var(--m-bubble-user); box-shadow: inset 0 0 0 1px var(--border-light); }`,
    // No light glow around the message field, also where the old shadow took the text colour.
    NO_GLOW,
    `${MENU} { background: var(--surface); border-color: var(--border-light); }`]
  if (has('--m-radius-menu')) out.push(`${MENU} { border-radius: var(--m-radius-menu); }`)
  if (has('--m-radius-dialog')) out.push(`@media (min-width: 768px) { ${DIALOG} { border-radius: var(--m-radius-dialog); } }`, `@media (max-width: 767px) { ${DIALOG} { border-radius: var(--m-radius-dialog) var(--m-radius-dialog) 0 0; } }`)
  if (w) out.push(`@media (min-width: 768px) { ${BTN} { min-height: ${w.medium}px; } ${SMALL} { min-height: ${w.small}px;${w.small < 30 ? ' padding-block: 3px;' : ''} } }`, `@media (max-width: 767px) { ${SMALL} { min-height: ${w.phone}px; } }`)
  if (has('--m-title-weight')) out.push(`${R} .settings__title { font-weight: var(--m-title-weight);${has('--m-title-track') ? ' letter-spacing: var(--m-title-track);' : ''} }`)
  if (has('--m-group-weight')) out.push(`${R} .settings-group__title { font-weight: var(--m-group-weight); }`)
  if (has('--m-text-weight')) out.push(`${each('body', '.drawer__item', '.chat__text', '.chat__input')} { font-weight: var(--m-text-weight); }`)
  if (has('--m-text-track')) out.push(`${each('.md-paragraph', '.settings-item__sub')} { letter-spacing: var(--m-text-track); }`)
  if (frame) out.push(FRAME)
  if (layer) out.push(layer)
  return out.join('\n')
}
// Lebdi: the page floats in a frame, the message field has two layers. A phone keeps its own layout.
const FRAME = `${each('.chat__tools .chat__activity-icon', '.chat__tools .chat__activity-icon svg')} { color: var(--muted); }
${each('.chat__pill', '.composer-plus .chat__plus')} { box-shadow: inset 0 0 0 1px var(--border-default); }
${each('.shell', '.shell__bar', '.drawer', '.shell__tabstrip')} { background: var(--bg-shell); }
@media (min-width: 768px) {
  ${R} .shell { --shell-tabstrip-height: 40px !important; }
  ${R} .shell--drawer-docked .shell__bar { border-color: transparent; }
  ${each('.shell--drawer-docked .drawer', '.shell--drawer-docked .drawer__body', '.drawer__group--bottom')} { border-color: transparent; }
  ${each('.shell--drawer-docked .shell__content')} { margin-block: 40px 8px; margin-right: 8px; border: 1px solid var(--border-default); border-radius: 12px; background: var(--bg-canvas); box-sizing: border-box; }
  ${R} .shell .shell__content--single-builder-strip > .shell__view { top: 0; }
  ${R} .shell .shell__tabstrip { top: 0; height: 40px; padding: 4px 8px 4px 4px; border-bottom: 0; align-items: center; box-sizing: border-box; }
  ${R} .shell__tabstrip .shell__tab { height: 28px; border-radius: 999px; background: transparent; font-weight: 450; }
  ${R} .shell__tabstrip .shell__tab:hover { background: var(--bg-hover); }
  ${R} .shell__tabstrip .shell__tab.shell__tab--active { background: var(--bg-control); }
  ${R} .drawer .drawer__item { height: 32px; min-height: 32px; border-radius: 7px; border-block: 0; }
  ${R} .drawer .drawer__row { height: 34px; }
  ${R} .drawer .drawer__item--new { border: 1px solid var(--border-default); background: var(--bg-control); border-radius: 8px; margin-bottom: 4px; }
  ${R} .drawer .drawer__item--new:hover { background: var(--bg-selected); }
  ${R} .chat:not(:where(.chat-embed *, .integrated-chat *)) { --m-transcript-max: 784px; }
  ${R} .chat__text--user { border-radius: 20px; background: var(--bg-raised); box-shadow: inset 0 0 0 1px var(--border-default); }
  ${R} .chat__input-row { position: relative; display: block; padding: 4px; border: 1px solid var(--border-default); border-radius: 24px; background: var(--bg-shell); }
  ${R} .chat__input-row > .chat__context-row { display: flex !important; align-items: center; gap: 8px; height: 36px; padding: 0 12px; color: var(--muted); font-size: 13px; }
  ${R} .chat__input-row > .chat__pill { display: block; padding: 8px; border: 1px solid var(--border-default); border-radius: 20px; background: var(--bg-raised); box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; box-sizing: border-box; }
  ${R} .chat__input-row > .chat__pill .chat__input-line { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
  ${R} .chat__input-row > .chat__pill .chat__input { flex: 1 0 100%; min-height: 32px; padding: 4px 8px; }
  ${R} .chat__input-row > .chat__pill .chat__input-line > :nth-child(1 of .chat__action) { margin-left: auto; }
  ${R} .chat__input-row > .chat__pill .chat__input-line::before { content: ""; order: 1; width: 32px; height: 32px; }
  ${R} .chat__input-row > .chat__pill .chat__input-line > :is(.chat__action, .chat__model) { order: 2; }
  ${R} .chat__input-row .chat__model { display: inline-flex !important; align-items: center; gap: 4px; height: 32px; padding: 0 10px; border: 0; border-radius: 999px; background: transparent; color: var(--muted); font: inherit; font-size: 13px; cursor: pointer; }
  ${R} .chat__input-row .chat__model:hover { background: var(--bg-hover); color: var(--text); }
  ${R} .chat__input-row .chat__action { width: 32px; height: 32px; border-radius: 999px; }
  ${R} .chat:not(:where(.chat-embed *, .integrated-chat *)) .chat__input-row > .composer-plus { position: absolute; z-index: 1; left: 13px; bottom: 13px; align-self: auto; }
  ${R} .chat__input-row > .composer-plus .chat__plus { width: 32px; height: 32px; border: 0; background: transparent; box-shadow: none; }
  ${R} .chat__input-row > .composer-plus .chat__plus:hover { background: var(--bg-hover); }
  ${R} .chat__input-row > .composer-plus .chat__plus > svg, ${R} .chat__input-row > .composer-plus .chat__plus::after { width: 20px; height: 20px; }
  ${R} .chat:has(> .integrated-chat-layer--dock:not([hidden])) { --integrated-chat-dock-width: clamp(360px, 38%, 640px); }
  ${each('.shell--drawer-docked .drawer', '.shell--drawer-docked:before')} { box-shadow: none; }
  ${R} .integrated-chat .integrated-chat__header { flex-wrap: nowrap; min-height: 48px; padding-block: 8px; }
  ${R} .integrated-chat .integrated-chat__heading { flex: 1 1 0; }
  ${R} .integrated-chat .integrated-chat__top { border-bottom: 0; }
  ${R} .chat__activity-header .lb-chev { display: inline-flex !important; transition: transform 150ms; }
  ${R} .chat__activity-header[aria-expanded=true] .lb-chev { transform: rotate(90deg); }
  ${R} .integrated-chat { background: var(--bg-canvas); }
  ${R} .integrated-chat .lb-wide { display: grid !important; }
  ${R} .chat-review__tabs { gap: 4px; padding: 8px 12px; }
  ${R} .chat-review__tabs button { flex: none; min-height: 32px; padding: 0 12px; border: 0; border-radius: 999px; }
  ${R} .chat-review__tabs button[aria-selected=true] { background: var(--bg-control); font-weight: 450; }
  ${R} .chat:has(> .integrated-chat-layer.is-wide) { --integrated-chat-dock-width: 100%; }
  ${R} .chat:has(> .integrated-chat-layer.is-wide) > .chat__foot { right: 0; z-index: 210; }
}`
// The colour of the main button, also when a look names it through another variable.
export const mainOf = (look, theme) => { const v = varsOf(look, theme); let x = v['--strong-fill'] ?? look[theme]['--strong-fill']; while (/^var\(/.test(x)) x = v[x.slice(4, -1)]; return x }
export const cssOf = (look, theme) => `${block(':root:root:root', varsOf(look, theme))}\n${look.id === 'mobius' ? '' : wearOf(look)}`
// The whole theme of a look: its font, Armin's theme, then the look for dark and light.
const bare = look => look.id === 'armin'
export const themeOf = look => [
  look.google ? `@import url('https://fonts.googleapis.com/css2?family=${look.google}&display=swap');` : '',
  BASE,
  bare(look) ? `:root { --m-look: armin; }\n${NO_GLOW}\n${PR13_CSS}` : `${block(':root:root:root:not([data-theme="light"])', varsOf(look, 'dark'))}\n${block(':root:root:root[data-theme="light"]', varsOf(look, 'light'))}\n${wearOf(look)}`,
].filter(Boolean).join('\n')
// For a Möbius where an app may not change the theme yet: the agent does the same steps.
export const fileOf = look => ({ id: look.id, name: look.name, rules: [...look.built, ...look.follow], css: themeOf(look) })
const AFTER = 'Tell Möbius that the theme changed, then check the chat and Settings in dark and light.'
export const messageOf = look => `Use the theme "${look.name}" in my whole Möbius.

It is in the Design System app, in its storage file looks/${look.id}.json. Its css is a whole theme, written for dark.

1. If shared/theme.css has no line "Möbius look:", copy it to shared/theme.css.original first, so I can go back.
2. Replace shared/theme.css with that css and add this as its last line: /* Möbius look: ${look.id} */
3. If I use the light theme now, set shared/theme-mode to "dark" first and then switch to light the normal way.

${AFTER}`
export const BACK = `Put my original Möbius theme back.

Copy shared/theme.css.original over shared/theme.css, then delete theme.css.original. If there is no such file, and shared/theme.css has a line "Möbius look:", reset to the theme that comes with Möbius.

${AFTER}`
