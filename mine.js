// A person's own theme. They pick a few things (the recipe); this builds a whole
// look from them, out of backgrounds, fonts and corners that are already checked.
// The picked color is made lighter or darker per theme until it reads well.
import { LOOK, LOOKS } from './looks.js'
import { contrast, isHex } from './data.js'

export const TONES = [['neutral', 'Neutral', 'mobius'], ['graphite', 'Graphite', 'technical'], ['warm', 'Warm', 'warm'], ['blue', 'Blue', 'night'], ['violet', 'Violet', 'soft']].map(([id, name, from]) => ({ id, name, from }))
export const TINTS = [['Purple', '#8b6cf7'], ['Blue', '#2f7bf6'], ['Cyan', '#12b5cb'], ['Green', '#22a565'], ['Yellow', '#e0a100'], ['Orange', '#f2762e'], ['Red', '#e5484d'], ['Pink', '#e2559b']]
export const CORNERS = [
  { id: 'sharp', name: 'Sharp', shapeName: 'Sharp, 6 px', shape: { '--m-btn-radius': '6px', '--m-round-control': 0.75, '--m-radius-card': '10px', '--m-round-sheet': 0.75 } },
  { id: 'soft', name: 'Soft', shapeName: 'Soft, 8 px', shape: { '--m-btn-radius': '8px', '--m-round-control': 1, '--m-radius-card': '12px', '--m-round-sheet': 1 } },
  { id: 'round', name: 'Round', shapeName: 'Pill', shape: { '--m-btn-radius': '999px', '--m-round-control': 1.25, '--m-radius-card': '16px', '--m-round-sheet': 1.3 } },
]
export const FONTS = [...new Map(LOOKS.map(l => [l.fontName, { id: l.fontName, name: l.fontName, font: l.font, mono: l.mono, google: l.google }])).values()]
export const START = { id: '', name: '', tone: 'neutral', color: '#8b6cf7', main: 'plain', corners: 'soft', font: FONTS[0].id }

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}` }
// Move a color step by step until it stands out enough from everything behind it.
function until(color, behind, need, toward) {
  for (let t = 0; t <= 1; t += 0.03) { const c = mix(color, toward, t); if (behind.every(b => contrast(c, b) >= need)) return c }
  return toward
}
function side(recipe, base, theme) {
  const toward = theme === 'dark' ? '#ffffff' : '#000000', behind = [base['--bg'], base['--surface'], base['--surface-2']]
  const mark = until(recipe.color, behind, 3, toward), text = until(recipe.color, behind, 4.5, toward)
  // White letters when the color can carry them, black ones on a light color.
  const white = contrast('#ffffff', recipe.color) >= 3, fill = white ? until(recipe.color, ['#ffffff'], 4.5, '#000000') : recipe.color, on = white ? '#ffffff' : '#000000'
  const hover = mix(fill, white ? '#000000' : '#ffffff', 0.12), loud = recipe.main === 'color'
  return { ...base, '--accent': mark, '--accent-hover': mix(mark, toward, 0.12), '--accent-dim': `color-mix(in srgb, ${mark} 14%, transparent)`, '--accent-fill': fill, '--accent-fill-hover': hover, '--accent-fg': on, '--accent-text': text,
    '--strong-fill': loud ? fill : base['--text'], '--strong-fg': loud ? on : base['--bg'] }
}

export const cleanName = s => String(s || '').replace(/[^\p{L}\p{N} .&+'-]/gu, '').replace(/\s+/g, ' ').slice(0, 40)
// Records come from storage, so every choice is checked before it becomes CSS.
export function build(r) {
  const tone = TONES.find(t => t.id === r.tone) || TONES[0], corner = CORNERS.find(c => c.id === r.corners) || CORNERS[1], font = FONTS.find(f => f.id === r.font) || FONTS[0]
  const recipe = { ...r, color: isHex(r.color) ? r.color.toLowerCase() : START.color }, from = LOOK[tone.from]
  const dark = side(recipe, from.dark, 'dark'), light = side(recipe, from.light, 'light')
  const moved = [['dark', dark], ['light', light]].filter(([, v]) => v['--accent'] !== recipe.color).map(([k]) => k)
  return { id: r.id, recipe, mine: true, name: cleanName(r.name).trim() || 'My theme', text: 'Your own theme.', fontName: font.name, font: font.font, mono: font.mono, google: font.google, shape: corner.shape, shapeName: corner.shapeName,
    built: [], follow: [], tuned: moved.length ? `Your color is a little ${moved.length === 2 ? 'different in each theme' : moved[0] === 'dark' ? 'lighter in the dark theme' : 'darker in the light theme'}, so it stays easy to see.` : '', dark, light }
}
export const isMine = r => Boolean(r && /^my-[a-z0-9-]{1,60}$/.test(r.id || ''))
export function newId(name) {
  const slug = name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30)
  return ['my', slug, Math.random().toString(36).slice(2, 7)].filter(Boolean).join('-')
}
// A look stays known after it is deleted, so a Möbius that still wears it never breaks this page.
export const register = list => { for (const r of list) LOOK[r.id] = build(r) }
