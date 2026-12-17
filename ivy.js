// Ivy: the controls float in one layer above the page, and one blue leads.
// The values were worked out and measured for Möbius. No outside font file, symbol or artwork is in here.
// looks.js wears Ivy with `layer: IVY_CSS`: that CSS goes after the shared rules, the way `frame: true` adds FRAME for Lebdi.
const FONT = "-apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', Roboto, sans-serif"
const MONO = "ui-monospace, Menlo, Consolas, 'JetBrains Mono', monospace"
const tint = (c, n) => `color-mix(in srgb, ${c} ${n}%, transparent)`
const BLUE = '#1e6ef4', BLUE_DOWN = '#1760db'

export const IVY = {
  id: 'ivy', name: 'Ivy', text: 'The side panel and menus float above the page. One blue leads.',
  fontName: 'System font', font: FONT, mono: MONO, shapeName: 'Pill', layer: true,
  shape: {
    '--m-btn-radius': '999px', '--m-round-control': 1.25, '--m-radius-card': '16px', '--m-radius-menu': '14px', '--m-radius-dialog': '26px',
    '--m-btn-weight': 500, '--m-title-weight': 700, '--m-group-weight': 600, '--m-dur-micro': '120ms', '--m-dur-ui': '200ms', '--m-off-opacity': 0.4,
    '--iv-panel-radius': '20px', '--iv-gap': '8px', '--iv-row-radius': 'calc(var(--iv-panel-radius) - var(--iv-gap))',
    '--focus-edge': 'var(--accent)', '--m-focus-ring': '3px solid var(--accent)',
  },
  wear: { small: 28, medium: 36, phone: 34 },
  tuned: 'The blue is a little deeper than the usual system blue, so white letters on it read well. Helper text is darker too.',
  built: [
    'The side panel floats 8 px from the edge, with 20 px corners. Its rows have 12 px, so the corners follow each other.',
    'The side panel, menus, tabs and top buttons are glass: the page shows through softly, with a light rim at the edges.',
    'Menus let a little of the page through, with a strong blur. Their text stays easy to read.',
    'Windows have 26 px corners, menus 14, cards 16. On a phone, Settings cards have 24.',
    'Every button with a word on it is a pill. On a computer it is 28 or 36 px high. On a phone its touch area is 44 px.',
    'Blue marks the main action, links and what is on. A chosen row is grey.',
    'The page title is 26 px bold on a computer and 34 px on a phone.',
    'On a phone the chat text is 17 px, and Settings are cards that stand out from the page.',
    'Two choices sit in one track, and the chosen one is raised.',
    'A button gets smaller while you press it.',
    'It listens to your device: more contrast, less transparency, less motion.',
  ],
  follow: [
    'One or two blue buttons on a screen. Never a blue button that deletes something.',
    'Only controls float. Text, tables and cards stay flat on the page.',
    'Color never stands alone. Add a word, a shape or an icon.',
    'A button starts with a verb. Add … when it opens another step.',
    'Motion only when it explains something, and nobody waits for it.',
  ],
  dark: {
    '--bg': '#000000', '--surface': '#1c1c1e', '--surface-2': '#2c2c2e', '--border': '#48484a', '--border-light': '#38383a', '--text': '#ffffff', '--muted': '#a1a1a6',
    '--accent': '#0091ff', '--accent-hover': '#2ea4ff', '--accent-dim': tint('#0091ff', 18), '--accent-fill': BLUE, '--accent-fill-hover': BLUE_DOWN, '--accent-fg': '#ffffff', '--accent-text': '#5cb8ff',
    '--strong-fill': BLUE, '--strong-fg': '#ffffff', '--danger': '#ff4245', '--danger-text': '#ff6165', '--danger-fill': '#d91128', '--green': '#30d158', '--green-text': '#30d158', '--warning': '#ff9230', '--warning-text': '#ff9230', '--text-link': '#5cb8ff',
  },
  light: {
    '--bg': '#ffffff', '--surface': '#f2f2f7', '--surface-2': '#e5e5ea', '--border': '#c7c7cc', '--border-light': '#dcdce1', '--text': '#000000', '--muted': '#636368',
    '--accent': BLUE, '--accent-hover': BLUE_DOWN, '--accent-dim': tint(BLUE, 12), '--accent-fill': BLUE, '--accent-fill-hover': BLUE_DOWN, '--accent-fg': '#ffffff', '--accent-text': '#0b5cd6',
    '--strong-fill': BLUE, '--strong-fg': '#ffffff', '--danger': '#e9152d', '--danger-text': '#c4121f', '--danger-fill': '#d91128', '--green': '#008932', '--green-text': '#197031', '--warning': '#c55300', '--warning-text': '#8f4600', '--text-link': '#0b5cd6',
  },
  more: {
    dark: {
      '--sel-fill': 'rgb(120 120 128 / .36)', '--hover-wash': 'rgb(120 120 128 / .18)', '--btn-fill': 'rgb(120 120 128 / .36)', '--btn-fill-hover': 'rgb(120 120 128 / .48)', '--btn-edge': 'transparent',
      '--iv-track': 'rgb(120 120 128 / .24)', '--iv-thumb': '#636366', '--iv-float': 'rgb(44 44 46 / .88)', '--iv-float-solid': '#2c2c2e', '--iv-float-muted': '#c2c2c7', '--iv-float-danger': '#ff9a9c', '--iv-edge': 'rgb(255 255 255 / .12)',
      '--iv-float-shadow': '0 12px 40px rgb(0 0 0 / .5)', '--iv-page': '#000000', '--iv-card': '#1c1c1e', '--iv-off-track': '#6c6c70',
      '--iv-glass': 'rgb(28 28 30 / .62)', '--iv-glass-thick': 'rgb(28 28 30 / .84)', '--iv-glass-edge': 'rgb(255 255 255 / .2)', '--iv-glass-rim': 'inset 0 1.5px 0 rgb(255 255 255 / .3), inset 0 -1px 0 rgb(255 255 255 / .1), inset 1.25px 0 0 rgb(255 255 255 / .12), inset -1.25px 0 0 rgb(255 255 255 / .12)', '--iv-glass-sheen': 'linear-gradient(180deg, rgb(255 255 255 / .09), rgb(255 255 255 / 0) 120px)',
    },
    light: {
      '--sel-fill': 'rgb(120 120 128 / .18)', '--hover-wash': 'rgb(120 120 128 / .1)', '--btn-fill': 'rgb(120 120 128 / .16)', '--btn-fill-hover': 'rgb(120 120 128 / .26)', '--btn-edge': 'transparent',
      '--iv-track': 'rgb(120 120 128 / .16)', '--iv-thumb': '#ffffff', '--iv-float': 'rgb(255 255 255 / .86)', '--iv-float-solid': '#ffffff', '--iv-float-muted': '#515156', '--iv-float-danger': '#b8101c', '--iv-edge': 'rgb(0 0 0 / .1)',
      '--iv-float-shadow': '0 12px 40px rgb(0 0 0 / .18)', '--iv-page': '#f2f2f7', '--iv-card': '#ffffff', '--iv-off-track': '#8e8e93',
      '--iv-glass': 'rgb(236 236 242 / .62)', '--iv-glass-thick': 'rgb(242 242 247 / .84)', '--iv-glass-edge': 'rgb(0 0 0 / .12)', '--iv-glass-rim': 'inset 0 1.5px 0 rgb(255 255 255 / 1), inset 0 -1px 0 rgb(255 255 255 / .7), inset 1.25px 0 0 rgb(255 255 255 / .8), inset -1.25px 0 0 rgb(255 255 255 / .8)', '--iv-glass-sheen': 'linear-gradient(180deg, rgb(255 255 255 / .7), rgb(255 255 255 / 0) 120px)',
    },
  },
}

// One step above the rules every look shares.
const R = ':root:root:root:root:root', each = (...list) => list.map(c => `${R} ${c}`).join(', ')
const DARK = ':root:root:root:root:root:not([data-theme="light"])', LIGHT = ':root:root:root:root:root[data-theme="light"]'
const SIDE = ':is(.drawer, .project-nav)'
export const MENUS = ['.composer-popover', '.slash-menu', '.drawer__item-action-menu', '.workspace__menu', '.projects-sort__menu', '.project-tree__menu', '.project-finder__add-menu', '.project-create-menu__popover', '.project-menu__popover', '.notifications']
export const ROWS = ['.composer-popover__row', '.drawer__item-action-item', '.workspace__menu-item', '.slash-menu__item']
export const WINDOWS = ['.confirm-dialog', '.model-sheet', '.mobius-account__dialog', '.canvas-credits__sheet', '.sas__card', '.project-new', '.keyboard-shortcuts', '.project-copy-dialog', '.global-search']
const PILLS = ['.m-btn', '.settings__btn', '.confirm-dialog__button', '.sas__btn', '.settings-badge', '.qcard__submit', '.secure-card__submit', '.project-create-menu__trigger', '.projects-empty button', '.project-build-button', '.global-search__close',
  '.csp__confirm-btn', '.app-consent__btn', '.canvas-loading__offline-button', '.chat__recovery-action:not(.chat__recovery-action--text)', '.chat__peer-link-button', '.chat__quick-action-chip', '.chat__wait-action', '.codex-auth__copy-btn', '.is__btn:not(.is__btn--link)', '.lazy-panel-status__action', '.login__btn', '.mobius-account__btn',
  '.notifications__recovery-action', '.notifications__update-action', '.pa__btn', '.platform-degraded__action', '.project-create-menu__submit', '.project-new__primary', '.project-settings__button', '.project-use-together-button', '.provider-row__action', '.share-button']

// Panels that bend the page behind them where the browser can (see ../staklo/tekuce-staklo.js).
// Möbius runs liquidGlass({ selector: IVY_GLASS }) and adds LIQUID_CSS; without that they keep the blur.
export const IVY_GLASS = ['.project-nav', '.drawer', '.shell__bar-actions > .notification-center', ...MENUS].join(', ')

export const IVY_CSS = `
/* Menus float: a little of the page comes through, softly. */
${each(...MENUS)} { background: var(--iv-glass-sheen), var(--iv-float); -webkit-backdrop-filter: blur(30px) saturate(180%); backdrop-filter: blur(30px) saturate(180%); border: 1px solid var(--iv-glass-edge); border-radius: var(--m-radius-menu); box-shadow: var(--iv-glass-rim), var(--iv-float-shadow); --muted: var(--iv-float-muted); --danger-text: var(--iv-float-danger); }
${each(...ROWS)} { border-radius: calc(var(--m-radius-menu) - 6px); }
${each(...ROWS.map(r => r + ':hover'))} { background: var(--sel-fill); }
/* Windows. */
${each(...WINDOWS)} { border-radius: var(--m-radius-dialog); border: 1px solid var(--iv-edge); background: var(--iv-float-solid); box-shadow: var(--iv-float-shadow); --muted: var(--iv-float-muted); }
${R} .confirm-dialog__title { font-size: 17px; line-height: 22px; font-weight: 600; }
${R} .confirm-dialog__button { border-color: transparent; background: var(--btn-fill); border-radius: 999px; font-weight: 500; }
${R} .confirm-dialog__button:hover { background: var(--btn-fill-hover); }
${R} .confirm-dialog__button--primary:not(.is-danger) { background: var(--accent-fill); color: var(--accent-fg); }
${R} .confirm-dialog__button--primary:not(.is-danger):hover { background: var(--accent-fill-hover); }
${R} .confirm-dialog__button--primary.is-danger { background: var(--danger-fill); color: #fff; }
/* Every button is a pill and answers a press. */
${each(...PILLS)} { border-radius: 999px; transition: background-color var(--m-dur-micro) ease-out, color var(--m-dur-micro) ease-out, transform var(--m-dur-micro) ease-out; }
${each(...[...PILLS, '.chat__send', '.chat__plus', '.global-search-button', '.notification-bell'].map(b => b + ':active:not(:disabled)'))} { transform: scale(.96); }
/* Two choices sit in one track; the chosen one is raised. */
${R} .settings__appearance-toggle { box-sizing: border-box; padding: 2px; border: 0; border-radius: 999px; background: var(--iv-track); }
${R} .settings__appearance-option { height: 100%; border-radius: 999px; opacity: 1; }
${R} .settings__appearance-option--active { background: var(--iv-thumb); color: var(--text); }
${R} ${SIDE} .drawer__tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 0; margin-inline: 0; padding: 2px; border-radius: 999px; background: var(--iv-track); }
${R} ${SIDE} .drawer__tab-separator { display: none; }
${R} ${SIDE} .drawer__tab { justify-content: center; border-radius: 999px; color: var(--iv-float-muted); font-weight: 500; }
${R} ${SIDE} .drawer__tab[aria-selected="true"] { background: var(--iv-thumb); color: var(--text); }
/* A switch that is on is blue, with a white knob. */
${each('.settings-switch', '.chat-policy-switch')} { --switch-track-color: var(--iv-off-track); --switch-track-color-hover: var(--iv-off-track); --switch-track-color-checked: var(--accent-fill); }
${each('.settings-switch button[role="switch"]', '.chat-policy-switch button[role="switch"]', '.settings-switch button[role="switch"][data-state="checked"]', '.chat-policy-switch button[role="switch"][data-state="checked"]')} { --switch-thumb-color: #fff; }
/* Small words stay readable, also in a row that is off or on a marked search hit. */
${R} .settings-bg-row--off .settings-provider-summary__copy small { color: var(--muted); } ${R} .global-search mark { color: var(--text); }
/* Blue says: you can press this. */
${R} .settings-badge--accent { background: var(--accent-dim); color: var(--accent-text); }
/* Chosen rows and the New chat button. */
${R} ${SIDE} .drawer__item { border-color: transparent; border-radius: var(--iv-row-radius); box-shadow: none; }
${R} ${SIDE} .drawer__item:not(.drawer__item--active) .drawer__item-text { color: var(--text); }
${each(SIDE + ' .drawer__item--active', SIDE + ' .drawer__row--active .drawer__item')} { background: var(--sel-fill); box-shadow: none; }
${R} ${SIDE} .drawer__item::before { border-color: transparent; }
${R} .drawer .drawer__section .drawer__label:not(.drawer__tabs) { padding-left: 11px; }
${R} .drawer .drawer__scroll-wrap > .drawer__item--new { margin-block-end: 0; }
${R} ${SIDE} .drawer__group--bottom { border-color: transparent; }
/* App icons sit on the panel: six whole ones in the row, and marks that match the panel. */
${R} .drawer .icon-strip__grid { gap: 3px; } ${R} .drawer .drawer__apps-card-dot { background: var(--surface); }
${each('.drawer .icon-strip__tile:hover', '.drawer .icon-strip__tile--active')} { background: var(--sel-fill); }
/* Something needs you: orange in dark and light, because blue means a thing you can press. */
${R} .drawer .drawer__settings-warning-dot { background: var(--warning); box-shadow: none; }
${R} .chat__text--user { border-radius: 20px; box-shadow: none; background: var(--surface-2); }
/* Nothing glows behind the message field or its button. */
${each('.chat__pill', '.chat__plus')} { box-shadow: none; } ${each('.notification-bell', '.global-search-button')} { border-radius: 999px; }
${each('.drawer', '.drawer.drawer--open')} { box-shadow: none; }
/* The keyboard ring is 3 px of blue. */
${each('button:focus-visible', 'a:focus-visible', '[role="switch"]:focus-visible')} { outline: 3px solid var(--accent); }
/* Inside a list that scrolls, the ring stays inside the button, so nothing cuts it. */
${R} .project-nav :focus-visible { outline-offset: -3px; } ${R} .project-tree__menu-button { border-radius: 10px; }

@media (min-width: 768px) {
  /* The side panel, and the narrow rail when it is closed, float over the page. */
  ${R} .shell:not(.shell--barhidden)::before { inset: var(--iv-gap) auto var(--iv-gap) 4px; width: calc(var(--desktop-rail-width) - 8px); box-sizing: border-box; border-radius: var(--iv-panel-radius); border: 1px solid var(--iv-glass-edge); background: var(--iv-glass-sheen), var(--iv-glass); -webkit-backdrop-filter: blur(16px) saturate(180%); backdrop-filter: blur(16px) saturate(180%); box-shadow: var(--iv-glass-rim); }
  ${R} .shell.shell--drawer-docked:not(.shell--barhidden)::before { left: var(--iv-gap); width: calc(var(--desktop-sidebar-width) - var(--iv-gap)); }
  ${R} .shell__bar { background: transparent; border-color: transparent; }
  ${R} .shell--drawer-docked .shell__bar { left: var(--iv-gap); top: var(--iv-gap); width: calc(var(--desktop-sidebar-width) - var(--iv-gap)); }
  ${R} .drawer.drawer--persistent { left: var(--iv-gap); top: calc(var(--drawer-top-offset) + var(--iv-gap)); bottom: var(--iv-gap); width: calc(var(--desktop-sidebar-width) - var(--iv-gap)); background: transparent; border-color: transparent; }
  ${R} .drawer.drawer--persistent .drawer__body { padding: 4px var(--iv-gap) var(--iv-gap); }
  ${each('.shell--drawer-docked:not(.shell--barhidden, .shell--project-focus) > .shell__content', '.shell--drawer-docked:not(.shell--barhidden, .shell--project-focus) > .shell__tabstrip')} { margin-left: calc(var(--desktop-sidebar-width) + var(--iv-gap)); }
  ${R} .shell--drawer-docked .notifications { left: calc(var(--iv-gap) * 2); top: calc(var(--iv-gap) * 2 + 48px); width: calc(var(--desktop-sidebar-width) - var(--iv-gap) * 3); }
  ${R} .project-nav:not(.project-nav--overlay) { flex-basis: calc(min(var(--desktop-sidebar-width, 320px), 34%) - var(--iv-gap)); margin: var(--iv-gap); border-radius: var(--iv-panel-radius); border: 1px solid var(--iv-glass-edge); background: var(--iv-glass-sheen), var(--iv-glass); -webkit-backdrop-filter: blur(16px) saturate(180%); backdrop-filter: blur(16px) saturate(180%); box-shadow: var(--iv-glass-rim); }
  ${R} .project-nav:not(.project-nav--overlay) .project-nav__viewport { border-radius: calc(var(--iv-panel-radius) - 1px); }
  ${R} .shell__tabstrip { border-bottom-color: transparent; align-items: center; }
  ${R} .shell__tabstrip .shell__tab { height: 24px; border-color: transparent; border-radius: 999px; background: var(--iv-track); box-shadow: var(--iv-glass-rim); }
  ${R} .shell__tabstrip .shell__tab:hover { background: var(--btn-fill); }
  ${R} .shell__tabstrip .shell__tab--active { background: var(--sel-fill); }
  ${each('.settings-list', '.settings-card', '.settings-bg-row')} { background: var(--surface); }
  ${each('.settings-list', '.settings-card')} { border-color: transparent; }
  ${R} .settings__title { font-size: 26px; line-height: 32px; } ${R} .confirm-dialog__button { min-height: 36px; }
  ${R} .settings__appearance-toggle { height: 32px; } ${R} ${SIDE} .drawer__tab { min-height: 28px; }
}
@media (max-width: 767px) {
  /* The same panel as a sheet that slides over the page. */
  ${R} .drawer { background: transparent; border-color: transparent; box-shadow: none; }
  ${R} .drawer::before { content: ""; position: absolute; inset: 4px 0 max(var(--iv-gap), env(safe-area-inset-bottom)) var(--iv-gap); z-index: -1; border-radius: 28px; border: 1px solid var(--iv-glass-edge); background: var(--iv-glass-sheen), var(--iv-glass-thick); -webkit-backdrop-filter: blur(16px) saturate(180%); backdrop-filter: blur(16px) saturate(180%); box-shadow: var(--iv-glass-rim); }
  ${R} .drawer .drawer__body { padding: 12px 8px max(16px, env(safe-area-inset-bottom)) 16px; } ${R} .drawer { --iv-row-radius: 20px; }
  ${R} ${SIDE} .drawer__item { min-height: 44px; } ${R} ${SIDE} .drawer__tab { min-height: 40px; }
  ${each('.shell__bar', '.project-workspace__bar')} { border-bottom-color: transparent; }
  ${R} .project-nav--overlay { top: 4px; left: var(--iv-gap); bottom: max(var(--iv-gap), env(safe-area-inset-bottom)); border-radius: 28px; border: 1px solid var(--iv-glass-edge); background: var(--iv-glass-sheen), var(--iv-glass-thick); -webkit-backdrop-filter: blur(16px) saturate(180%); backdrop-filter: blur(16px) saturate(180%); box-shadow: var(--iv-glass-rim); --iv-row-radius: 20px; }
  ${R} .project-nav--overlay .project-nav__viewport { border-radius: 27px; }
  ${R} .project-nav-overlay .project-nav--overlay { box-shadow: var(--iv-glass-rim); } ${R} .project-nav-overlay:not(.is-open) .project-nav--overlay { transform: translateX(calc(-102% - var(--iv-gap))); }
  ${R} .shell__bar-actions > .notification-center { position: relative; isolation: isolate; }
  ${R} .shell__bar-actions > .notification-center::before { content: ""; position: absolute; inset: 4px 0; z-index: -1; border-radius: 999px; background: var(--iv-track); box-shadow: var(--iv-glass-rim); }
  ${R} .settings__title { font-size: 34px; line-height: 41px; } ${R} .settings__appearance-toggle { height: 44px; }
  ${R} .settings-group__title { font-size: 17px; line-height: 22px; } ${R} .settings-item__title { font-size: 17px; line-height: 22px; } ${R} .settings-item__sub { font-size: 13px; line-height: 18px; }
  /* Settings: cards on a quieter page. */
  ${each('.shell:has(.shell__settings-view.shell__view--active)', '.shell:has(.shell__settings-view.shell__view--active) .shell__bar', '.shell__settings-view', '.shell__settings-view .settings')} { background: var(--iv-page); }
  ${each('.settings-list', '.settings-card', '.settings-bg-row')} { background: var(--iv-card); }
  ${each('.settings-list', '.settings-card')} { border-color: transparent; --m-radius-card: 24px; border-radius: 24px; }
  ${R} .settings-provider-summary__copy > span { font-size: 17px; line-height: 22px; } ${R} .settings-provider-summary__copy > small { font-size: 13px; line-height: 18px; }
  ${R} .settings-list .settings-bg-row:first-child { border-radius: 23px 23px 0 0; } ${R} .settings-list .settings-bg-row:last-child { border-radius: 0 0 23px 23px; }
  ${R} .global-search { border: 0; border-radius: 0; background: transparent; box-shadow: none; }
  /* Reading text. */
  ${each('.chat__text', '.chat__text .md-paragraph', '.chat__text li')} { font-size: 17px; line-height: 24px; }
  /* Small pills keep their look and get a 44 px touch area. */
  ${each('.confirm-dialog__button', '.sas__btn')} { min-height: 44px; } ${each(...ROWS)} { min-height: 44px; }
}
/* The person's own device settings. */
@media (prefers-contrast: more) {
  ${DARK} { --muted: #aeaeb2; --border-light: #7c7c80; --border: #8e8e93; --iv-edge: #8e8e93; --accent: #5cb8ff; --danger: #ff6165; --green: #4ad968; --warning: #ffa056; --iv-float: var(--iv-float-solid); --iv-glass: var(--surface); --iv-glass-thick: var(--surface); --iv-glass-edge: var(--iv-edge); }
  ${LIGHT} { --muted: #515156; --border-light: #8e8e93; --border: #6c6c70; --iv-edge: #6c6c70; --accent: #0b5cd6; --iv-float: var(--iv-float-solid); --iv-glass: var(--surface); --iv-glass-thick: var(--surface); --iv-glass-edge: var(--iv-edge); }
}
@media (prefers-reduced-transparency: reduce) {
  ${R} { --iv-float: var(--iv-float-solid); --iv-glass: var(--surface); --iv-glass-thick: var(--surface); --iv-glass-sheen: none; }
  ${each(...MENUS)} { -webkit-backdrop-filter: none; backdrop-filter: none; }
  ${R} .chat__pill { background: var(--surface); }
}
@media (prefers-reduced-motion: reduce) {
  ${each(...PILLS, '.chat__send', '.chat__plus', '.global-search-button', '.notification-bell')} { transition: none; }
  ${each(...[...PILLS, '.chat__send', '.chat__plus', '.global-search-button', '.notification-bell'].map(b => b + ':active:not(:disabled)'))} { transform: none; }
  ${each(...WINDOWS)} { animation: none; }
}`
