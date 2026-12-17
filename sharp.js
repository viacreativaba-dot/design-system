// Sharp, built out: what floats is a material with a hairline ring, a soft lift,
// and corners that follow the job (6 small, 12 menus and windows).
// Values were measured for Möbius. No outside file, icon, logo or artwork is in here.
//
// SHARP_CSS goes after wearOf(sharp), the way IVY_CSS goes after Ivy.
import { MENUS, ROWS, WINDOWS } from './ivy.js'

const R = ':root:root:root:root:root', each = (...list) => list.map(c => `${R} ${c}`).join(', ')

export const SHARP_BUILT = [
  'Menus and windows are a material: a hairline ring, a soft lift and 12 px corners.',
  'Menus have 6 px padding. Each row is 36 px high with 6 px corners.',
  'Small things (copy buttons, tags, rows) have 6 px corners.',
  'Lines inside menus are one thin see-through grey.',
]

export const SHARP_CSS = `
/* Sharp: materials */
${R} {
  --sh-ring: 0 0 0 1px rgb(0 0 0 / .08);
  --sh-lift-menu: 0 1px 1px rgb(0 0 0 / .02), 0 4px 8px -4px rgb(0 0 0 / .04), 0 16px 24px -8px rgb(0 0 0 / .06);
  --sh-lift-modal: 0 1px 1px rgb(0 0 0 / .02), 0 8px 16px -4px rgb(0 0 0 / .04), 0 24px 32px -8px rgb(0 0 0 / .06);
  --sh-float: #ffffff; --sh-line: rgb(0 0 0 / .08);
}
:root:root:root:root:root:not([data-theme="light"]) {
  --sh-ring: 0 0 0 1px rgb(255 255 255 / .145);
  --sh-lift-menu: 0 1px 1px rgb(0 0 0 / .1), 0 4px 8px -4px rgb(0 0 0 / .3), 0 16px 24px -8px rgb(0 0 0 / .4);
  --sh-lift-modal: 0 1px 1px rgb(0 0 0 / .1), 0 8px 16px -4px rgb(0 0 0 / .3), 0 24px 32px -8px rgb(0 0 0 / .45);
  --sh-float: #0a0a0a; --sh-line: rgb(255 255 255 / .14);
}

${each(...MENUS)} { background: var(--sh-float); border: 0; border-radius: 12px; box-shadow: var(--sh-ring), var(--sh-lift-menu); padding: 6px; -webkit-backdrop-filter: none; backdrop-filter: none; }
${each(...ROWS)} { min-height: 36px; border-radius: 6px; padding-inline: 8px; font-size: 14px; }
${each(...MENUS.map(m => `${m} hr`), ...MENUS.map(m => `${m} [role=separator]`))} { border: 0; height: 1px; background: var(--sh-line); margin: 4px -6px; }
${each(...WINDOWS)} { border: 0; border-radius: 12px; box-shadow: var(--sh-ring), var(--sh-lift-modal); }
${each('.md-code-copy', '.settings-badge', '.drawer__item', '.project-tree__row')} { border-radius: 6px; }
${R} .md-code-copy { min-width: 32px; min-height: 32px; }
@media (prefers-contrast: more) { ${R} { --sh-line: var(--border); } ${each(...MENUS, ...WINDOWS)} { box-shadow: 0 0 0 1px var(--border); } }
`
