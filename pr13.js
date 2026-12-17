// The look of Möbius PR 1.3 ("one button"), worn by the Armin Designer theme only.
// Möbius itself, the other looks, the icons and everything other people use stay
// as they are. PR 1.3 also changes markup (Recents date groups, the Updates rows,
// the provider row layout, tab title fades); a theme cannot add markup, so those
// parts arrive with the PR itself. Here are the parts that are only a look:
// - one text button: filled for the main action, outline beside it, ghost,
//   danger as a red label and edge; sizes 32, 36 and 44 px; old class names
//   are drawn as that one button,
// - switches: on is the accent track,
// - Settings lists, row prompts ("Connect", "Sign in") and phone actions,
// - small chat, sidebar, search and notification fixes.
const R = ':root:root:root:root:root'

const BTN = '.settings__btn, .pa__btn, .sas__btn, .app-consent__btn, .project-new__primary, .project-settings__button, .confirm-dialog__button, .wt-btn, .provider-row__action'
const SM = '.settings__btn--sm, .pa__btn--sm, .provider-row__action'
const LG = '.settings__btn:not(.settings__btn--sm), .pa__btn:not(.pa__btn--sm), .sas__btn, .app-consent__btn, .project-new__primary, .wt-btn'
const OUTLINE = '.settings__btn--outline, .pa__btn--sm, .provider-row__action, .sas__btn--secondary, .app-consent__btn:not(.app-consent__btn--primary), .project-settings__button, .confirm-dialog__button:not(.confirm-dialog__button--primary), .wt-btn:not(.wt-btn--primary)'
const DANGER = '.settings__btn--danger, .sas__btn--danger, .project-settings__button--danger, .confirm-dialog__button--primary.is-danger'
const LIVE = ':not(:disabled):not([aria-disabled="true"])'

export const PR13_CSS = `/* PR 1.3: one button, accent switches, Settings lists (Armin Designer theme). */
${R} {
  --m-dur-micro: 160ms;
  --m-dur-ui: 320ms;
  --m-dur-reveal: 700ms;
  --lift-shadow-tone: rgb(0 0 0);
}
${R}[data-theme="light"] { --lift-shadow-tone: color-mix(in oklab, var(--text) 87%, var(--bg)); }

${R} :is(${BTN}) {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 36px;
  padding: 6px 16px;
  border: 1px solid var(--btn-edge, color-mix(in srgb, var(--text) 12%, transparent));
  border-radius: 8px;
  background: var(--btn-fill, var(--surface-2));
  color: var(--btn-ink, var(--text));
  box-shadow: none;
  filter: none;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: normal;
  text-align: center;
  text-decoration: none;
  text-transform: none;
  cursor: pointer;
  transition: background-color var(--m-dur-micro) var(--ease-out-soft, ease-out), border-color var(--m-dur-micro) var(--ease-out-soft, ease-out), transform var(--m-dur-micro) var(--ease-out-soft, ease-out);
}
${R} :is(${BTN}) svg { flex: none; }
${R} :is(${LG}) { min-height: 44px; padding: 10px 18px; }
${R} :is(${SM}) { min-height: 32px; padding: 5px 12px; font-size: 13px; }
${R} :is(${OUTLINE}) { border-color: var(--border); background: transparent; color: var(--text); font-weight: 500; }
${R} .wt-btn:not(.wt-btn--primary) { border-color: var(--wt-control-border, var(--border)); }
${R} .sas__btn--quiet { flex: 0 0 auto; border-color: transparent; background: transparent; color: var(--muted); font-weight: 500; }
${R} :is(${DANGER}) { border-color: color-mix(in srgb, var(--danger) 45%, var(--border)); background: transparent; color: var(--danger-text, var(--danger)); }
${R} .wt-btn {
  --btn-fill: var(--strong-fill, var(--text));
  --btn-fill-hover: color-mix(in srgb, var(--strong-fill, var(--text)) 88%, var(--bg));
  --btn-edge: var(--strong-fill, var(--text));
  --btn-ink: var(--strong-fg, var(--bg));
}
${R} :is(${BTN}):focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
${R} :is(${BTN}):active${LIVE} { transform: scale(0.97); }
${R} :is(${BTN}):is(:disabled, [aria-disabled="true"]) { opacity: 0.6; cursor: not-allowed; }
${R} .sas__btn:disabled { cursor: wait; }
@media (hover: hover) and (pointer: fine) {
  ${R} :is(${BTN}):hover${LIVE} { background: var(--btn-fill-hover, color-mix(in srgb, var(--surface-2) 88%, var(--text))); }
  ${R} :is(${OUTLINE}, .sas__btn--quiet):hover${LIVE} { background: var(--hover-wash, var(--surface-2)); }
  ${R} :is(${DANGER}):hover${LIVE} { background: color-mix(in srgb, var(--danger) 10%, transparent); }
}
@media (pointer: coarse) {
  ${R} :is(${SM})::after { position: absolute; inset: -6px 0; content: ""; }
}
@media (prefers-reduced-motion: reduce) {
  ${R} :is(${BTN}) { transition: none; }
  ${R} :is(${BTN}):active { transform: none; }
}

/* A row that is itself the button ends with its prompt ("Connect", "Sign in"),
   drawn as the small outline button. */
${R} .settings-badge--accent.settings-badge--plain {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 32px;
  padding: 5px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: normal;
  text-transform: none;
}

/* Switches: on is the accent track with its own knob colour. */
${R} .settings-switch {
  --switch-track-color: var(--border);
  --switch-track-color-hover: var(--surface-2);
  --switch-thumb-color-checked: var(--accent-fg, #fff);
  --switch-track-color-disabled: var(--surface);
  --switch-track-color-checked-disabled: color-mix(in srgb, var(--accent-fill, var(--accent)) 40%, var(--bg));
  --color-ring: var(--accent);
}
${R} .settings-switch button[role="switch"] { background: var(--switch-track-color); border-radius: var(--radius-full, 9999px); }
${R} .settings-switch button[role="switch"][data-state="checked"] { --switch-thumb-color: var(--switch-thumb-color-checked); background: var(--accent-fill, var(--accent)); }
${R} .settings-switch button[role="switch"][data-disabled] { background: var(--switch-track-color-disabled); }
${R} .settings-switch button[role="switch"][data-disabled][data-state="checked"] { background: var(--switch-track-color-checked-disabled); }

/* Settings: dark lists sit on the page colour, light ones on the card surface. */
${R} .settings-group__head { margin: 0 0 10px; }
${R} .settings-list { --settings-list-fill: var(--surface); }
${R}:not([data-theme="light"]) .settings-list { --settings-list-fill: var(--bg); }
${R} .settings-list, ${R} .settings-list .settings-bg-row { background: var(--settings-list-fill); }
@media (hover: hover) and (pointer: fine) {
  ${R} .settings-bg-row:not(.settings-bg-row--dragging):hover { background: color-mix(in srgb, var(--text) 3%, var(--settings-list-fill)); }
}
/* One Settings row for Accounts, AI providers, Customization and the rest:
   the same columns everywhere, at every width.
   [16 pad][32 icon][12][text ……][80 action][slot 34][16 pad]
   The slot holds the chevron (18 px, 16 px from the action) or, in AI
   providers, the drag grip; a row with neither leaves it empty, so every
   action ends on one line and every chevron and grip sits on one line. */
${R} .settings-list { --row-pad: 16px; --row-icon: 32px; --row-gap: 12px; --row-slot: 34px; border-radius: 12px; }
${R} .settings-list .settings-bg-row:first-child { border-top-left-radius: 11px; border-top-right-radius: 11px; }
${R} .settings-list .settings-bg-row:last-child { border-bottom-left-radius: 11px; border-bottom-right-radius: 11px; }
${R} .settings-list .settings-item { gap: var(--row-gap); padding: 11px var(--row-pad); min-height: 64px; }
${R} .settings-provider-summary { min-height: 64px; gap: var(--row-gap); column-gap: var(--row-gap); padding: 11px 0 11px var(--row-pad); }
/* One icon tile: logos and letters on a 32 px square with 8 px corners and the
   same fill; only a real photo (your avatar) stays round. */
${R} .settings-list :is(.settings-item__icon, .settings-provider-summary__icon) {
  width: var(--row-icon); height: var(--row-icon); border-radius: 8px; background: var(--surface-2);
}
${R} .settings-list .settings-item__icon--round:has(> img) { border-radius: 50%; }
${R} .settings-list .settings-google__mark { background: var(--surface-2); }
/* One action column: every prompt 80 px wide (PR 1.3's small Settings action). */
${R} .settings-badge--accent.settings-badge--plain { min-width: 80px; }
${R} .settings-list .settings-item__chevron { margin-left: 4px; }
${R} .settings-list .settings-item > .settings-badge--accent.settings-badge--plain:last-child { margin-right: var(--row-slot); }
${R} .settings-bg-row--reordering { grid-template-columns: minmax(0, 1fr) calc(var(--row-slot) + var(--row-pad)); }
${R} .settings-bg-row--reordering > .settings-bg-row__body { grid-column: 1; grid-row: 1; }
${R} .settings-bg-row--reordering > :is(.settings-bg-row__drag-handle, .settings-bg-row__drag-spacer) { grid-column: 2; grid-row: 1; min-width: 0; width: auto; padding: 0; }
@container settings (max-width: 480px) {
  ${R} .settings-provider-summary { column-gap: var(--row-gap); padding-right: 0; }
  ${R} .settings-provider-summary__icon { width: var(--row-icon); height: var(--row-icon); }
  /* No usage meter yet: no empty second line, so the row is as tall as an account row. */
  ${R} .settings-provider-summary:not(:has(> .settings-meter--compact)) { row-gap: 0; grid-template-areas: "icon copy trail"; }
}
/* A provider that is not connected reads like an account that is not
   connected: same icon, same grey. Its status and button say the rest. */
${R} .settings-bg-row--disconnected .settings-provider-summary__icon { opacity: 1; }
${R} .settings-list :is(.settings-item__sub, .settings-provider-summary__copy small:not(.settings-provider-summary__notice)) { color: var(--muted); }
${R} .settings-bg-row__drag-handle { color: var(--muted); }
/* Light: quieter card edges and row lines, no shadow under the card. */
${R}[data-theme="light"] .settings-list { border-color: color-mix(in srgb, var(--border) 65%, var(--settings-list-fill)); box-shadow: none; }
${R}[data-theme="light"] .settings-list > :not(:first-child) { border-top-color: color-mix(in srgb, var(--border) 65%, var(--settings-list-fill)); }
/* 24 px between one card and the next section, as in PR 1.3. */
${R} .settings-group { margin-top: 24px; }

/* Chat: a "Resumed" card that leads an answer was pulled 8 px up (BASE), which
   made it touch a "Paused" card right above it. Keep the 8 px every row of an
   answer has, so the two read as two cards. */
${R} .chat__answer-cause:has(> .chat__marker) { margin-top: 0; }
${R} .wallet-day__title { background: var(--settings-list-fill, var(--surface)); }
/* Phone: text keeps the full width and each action gets its own 44 px line. */
@media (max-width: 767.98px) {
  ${R} .settings-item:has(> .settings__btn, > .settings-item__trail > .settings__btn) { flex-wrap: wrap; }
  ${R} .settings-item:has(> .settings__btn, > .settings-item__trail > .settings__btn) > .settings-item__body { flex: 1 1 60%; }
  ${R} .settings-item > .settings-item__trail:has(> .settings__btn) { flex: 1 1 100%; }
  ${R} .settings-item > .settings__btn { flex: 1 1 100%; min-height: 44px; }
  ${R} .settings-item > .settings-item__trail > .settings__btn { flex: 1 1 auto; min-height: 44px; }
  ${R} .settings .settings__btn { min-height: 44px; }
  ${R} .settings-actions { flex-direction: column; align-items: stretch; }
  ${R} .settings-actions > .settings__btn { flex: none; width: 100%; min-height: 44px; }
}

/* Chat */
${R} .chat__text--error > .chat__lifecycle-icon svg { translate: 0 1px; }
${R} .chat__peer-timing { font-weight: 700; }
${R} .chat__marker > .chat__marker-header.chat__marker-header:focus-visible { outline: none !important; }
${R} .chat__marker:has(> .chat__marker-header:focus-visible:not([data-pointer])) { outline: 2px solid var(--accent); outline-offset: 2px; }
${R} .chat__marker > .chat__marker-header { padding-inline: 10px !important; }
${R} .chat__marker-label { flex-direction: row; flex-wrap: wrap; align-items: baseline; gap: 1px 8px; }
${R} .chat__input-row { --composer-shadow-tone: var(--lift-shadow-tone); }
${R} .chat__jump-latest { background: var(--surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
${R} .chat__jump-latest:hover { background: var(--surface-2, var(--surface)); border-color: var(--border); }
@media (pointer: coarse) { ${R} .chat__jump-latest { width: 44px; height: 44px; } }
${R} .chat__helper-list .chat__subagent--openable { width: calc(100% + 12px); margin: 0 -4px 0 -8px; padding: 2px 9px 2px 8px; }
${R} .chat__helper-list-note { margin: 4px 0 2px 16px; }
${R} :is(.chat__goal-history, .chat__goal-history-summary) > .chat__lifecycle-icon svg { width: 14px; height: 14px; }
${R} .chat__goal-task-marker { margin-top: 3px; }
${R} .chat__context-compaction-label { font-weight: 500; }
@media (max-width: 480px) { ${R} .csp__heading { padding: 2px 10px 4px; } }
${R} .effort-stepper__stop { position: relative; }
@media (pointer: coarse) { ${R} .effort-stepper__stop::after { content: ""; position: absolute; inset: -15px; } }

/* Sidebar, search, notifications, app icons */
${R} :is(.drawer__item--new, .drawer__item--projects, .drawer__item--settings) { color: var(--text); font-weight: 500; }
${R} .shell__logo { transition: rotate 300ms cubic-bezier(0.22, 1, 0.36, 1), scale 160ms ease; }
${R} .global-search__title { font-weight: 700; }
${R} .notifications__update-badge { font-size: 11px; }
${R} .notifications__row-time { margin-left: auto; }
@media (hover: hover) and (pointer: fine) {
  ${R} .notifications__row-shell { position: relative; }
  ${R} .notifications__dismiss { position: absolute; top: 6px; right: 6px; width: 32px; height: 32px; margin: 0; opacity: 0; }
  ${R} .notifications__row-shell:is(:hover, :focus-within) .notifications__dismiss { opacity: 1; }
  ${R} .notifications__row-shell:is(:hover, :focus-within) .notifications__row-time { visibility: hidden; }
}
${R} .app-icon { background: var(--app-color, var(--accent-fill, var(--accent))); font-weight: 700; }
`
