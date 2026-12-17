// Six looks built from open palettes (MIT licence).
// Same shape as an entry of LOOKS in looks.js. Names are our own; the sources
// are named only in `credit`, shown on the look's page as the licence asks.
const SYSTEM = "-apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', Roboto, sans-serif"
const MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace"
const colors = (bg, surface, surface2, border, borderLight, text, muted, accent, accentHover, accentFg, accentText, strong, strongFg, danger, dangerText, green, greenText, warning, warningText) => ({
  '--bg': bg, '--surface': surface, '--surface-2': surface2, '--border': border, '--border-light': borderLight, '--text': text, '--muted': muted,
  '--accent': accent, '--accent-hover': accentHover, '--accent-dim': `color-mix(in srgb, ${accent} 14%, transparent)`, '--accent-fill': accent, '--accent-fill-hover': accentHover, '--accent-fg': accentFg, '--accent-text': accentText,
  '--strong-fill': strong, '--strong-fg': strongFg, '--danger': danger, '--danger-text': dangerText, '--green': green, '--green-text': greenText, '--warning': warning, '--warning-text': warningText })
const shape = (btn, card, menu, dialog, control, sheet, more = {}) => ({ '--m-btn-radius': btn, '--m-radius-card': card, '--m-radius-menu': menu, '--m-radius-dialog': dialog, '--m-round-control': control, '--m-round-sheet': sheet, '--m-btn-weight': 500, ...more })
const FOLLOW = ['One filled button on a screen.', 'Color marks a state or the main action, never a large area.']

export const OPEN_LOOKS = [
  { id: 'pastel', name: 'Pastel', text: 'Soft violet on blue grey. Friendly and round.', fontName: 'Nunito', google: 'Nunito:wght@400..800', font: `Nunito, ${SYSTEM}`, mono: MONO, shapeName: 'Pill',
    shape: shape('999px', '14px', '12px', '20px', 1.25, 1.25, { '--m-title-weight': 700 }), wear: { small: 30, medium: 36, phone: 36 },
    built: ['Buttons are pills, cards have 14 px corners and windows 20.', 'Letters are round, titles are bold.', 'Violet leads, every other color is a state.'], follow: FOLLOW,
    credit: 'Colors from Catppuccin (github.com/catppuccin/palette), MIT, © 2021 Catppuccin.',
    dark: colors('#1e1e2e', '#262637', '#313244', '#787c91', '#45475a', '#cdd6f4', '#a6adc8', '#cba6f7', '#b4befe', '#1e1e2e', '#cba6f7', '#cba6f7', '#1e1e2e', '#f38ba8', '#f38ba8', '#a6e3a1', '#a6e3a1', '#fab387', '#fab387'),
    light: colors('#eff1f5', '#e6e9ef', '#dce0e8', '#7c7f8e', '#ccd0da', '#4c4f69', '#5c5f77', '#8839ef', '#7528e0', '#ffffff', '#7a2fd9', '#8839ef', '#ffffff', '#d20f39', '#c00d34', '#40a02b', '#2c6f1c', '#fe640b', '#a84400') },

  { id: 'petal', name: 'Petal', text: 'Dusk purple and dusty rose. The light theme is blush paper.', fontName: 'DM Sans', google: 'DM+Sans:wght@400..700', font: `'DM Sans', ${SYSTEM}`, mono: MONO, shapeName: 'Soft, 8 px',
    shape: shape('8px', '12px', '12px', '16px', 1, 1, { '--m-title-weight': 600 }), wear: { small: 30, medium: 36, phone: 36 },
    built: ['Buttons have 8 px corners, cards and menus 12.', 'Rose leads in the dark, a deeper rose in the light.'], follow: FOLLOW,
    credit: 'Colors from Rosé Pine (github.com/rose-pine/palette), MIT, © mvllow.',
    dark: colors('#191724', '#1f1d2e', '#26233a', '#726e8a', '#403d52', '#e0def4', '#a6a2c2', '#ebbcba', '#f2cdcb', '#191724', '#ebbcba', '#ebbcba', '#191724', '#eb6f92', '#eb6f92', '#9ccfd8', '#9ccfd8', '#f6c177', '#f6c177'),
    light: colors('#faf4ed', '#fffaf3', '#f2e9e1', '#878396', '#dfdad9', '#575279', '#68647f', '#aa5d72', '#9e536a', '#ffffff', '#9c4f66', '#575279', '#ffffff', '#b4384f', '#a3304a', '#286983', '#286983', '#ea9d34', '#905d0f') },

  { id: 'ink', name: 'Ink', text: 'Printed ink on warm paper. Calm, made for reading.', fontName: 'Newsreader', google: 'Newsreader:opsz,wght@6..72,400..700', font: `Newsreader, Georgia, serif`, mono: MONO, shapeName: 'Sharp, 4 px',
    shape: shape('4px', '6px', '6px', '8px', 0.5, 0.5, { '--m-title-weight': 600, '--m-title-track': '-0.01em' }), wear: { small: 30, medium: 34, phone: 36 },
    built: ['Small corners: 4 px buttons, 6 px cards and menus.', 'The main button is ink black on paper.', 'Text is set in a reading face.'], follow: [...FOLLOW, 'Blue only for links and focus.'],
    credit: 'Colors from Flexoki (github.com/kepano/flexoki), MIT, © 2023 Steph Ango.',
    dark: colors('#100f0f', '#1c1b1a', '#282726', '#73726e', '#343331', '#cecdc3', '#9f9d96', '#4385be', '#66a0c8', '#100f0f', '#66a0c8', '#cecdc3', '#100f0f', '#d14d41', '#e16c60', '#879a39', '#879a39', '#da702c', '#db7432'),
    light: colors('#fffcf0', '#f2f0e5', '#e6e4d9', '#83817c', '#dad8ce', '#100f0f', '#666560', '#205ea6', '#1a4f8c', '#ffffff', '#205ea6', '#100f0f', '#fffcf0', '#af3029', '#af3029', '#66800b', '#536a08', '#bc5215', '#a0450f') },

  { id: 'forest', name: 'Forest', text: 'Moss and sand. Soft contrast, lots of room.', fontName: 'Figtree', google: 'Figtree:wght@400..700', font: `Figtree, ${SYSTEM}`, mono: MONO, shapeName: 'Soft, 10 px',
    shape: shape('10px', '16px', '12px', '20px', 1.25, 1.25, { '--m-title-weight': 600 }), wear: { small: 32, medium: 38, phone: 38 },
    built: ['Buttons have 10 px corners, cards 16, windows 20.', 'Green leads, everything else stays muted.'], follow: FOLLOW,
    credit: 'Colors from Everforest (github.com/sainnhe/everforest), MIT, © 2019 sainnhe.',
    dark: colors('#2d353b', '#343f44', '#3d484d', '#89958d', '#475258', '#d3c6aa', '#b0b7af', '#a7c080', '#b8cf93', '#2d353b', '#a7c080', '#a7c080', '#2d353b', '#e67e80', '#efa0a1', '#83c092', '#87c295', '#dbbc7f', '#dbbc7f'),
    light: colors('#fdf6e3', '#f4f0d9', '#efebd4', '#7f887e', '#e6e2cc', '#4f5b62', '#5f6b64', '#5d7300', '#4d6000', '#ffffff', '#566a00', '#4f5b62', '#ffffff', '#c9302d', '#b72a27', '#2a8c66', '#1f7052', '#d9691a', '#a8500f') },

  { id: 'woodblock', name: 'Woodblock', text: 'Ink blue nights and parchment days, like an old print.', fontName: 'Zen Kaku Gothic New', google: 'Zen+Kaku+Gothic+New:wght@400;500;700', font: `'Zen Kaku Gothic New', ${SYSTEM}`, mono: MONO, shapeName: 'Print, 2 px',
    shape: shape('2px', '4px', '4px', '6px', 0.25, 0.25, { '--m-title-weight': 700 }), wear: { small: 30, medium: 36, phone: 36 },
    built: ['Almost square: 2 px buttons, 4 px cards and menus.', 'Thin lines, like a printed page.'], follow: FOLLOW,
    credit: 'Colors from Kanagawa (github.com/rebelot/kanagawa.nvim), MIT, © 2021 Tommaso Laurenzi.',
    dark: colors('#1f1f28', '#2a2a37', '#363646', '#82817a', '#363646', '#dcd7ba', '#a9a58f', '#7e9cd8', '#9cb3e3', '#1f1f28', '#8fa9de', '#dcd7ba', '#1f1f28', '#e46876', '#ea818e', '#98bb6c', '#98bb6c', '#e6c384', '#e6c384'),
    light: colors('#f2ecbc', '#e5ddb0', '#e7dba0', '#7e7a6c', '#d5cea3', '#43436c', '#545464', '#4d699b', '#3f5781', '#ffffff', '#3f5781', '#43436c', '#f2ecbc', '#b8323f', '#a32c38', '#566b3c', '#4a5c33', '#a87300', '#7f5700') },

  { id: 'sage', name: 'Sage', text: 'Quiet green grey with a clear green. Precise and even.', fontName: 'System font', font: SYSTEM, mono: MONO, shapeName: 'Soft, 6 px',
    shape: shape('6px', '8px', '8px', '12px', 0.75, 0.75, { '--m-title-weight': 600 }), wear: { small: 32, medium: 40, phone: 40 },
    built: ['Controls are 32 and 40 px high, on a 4 px grid.', 'Buttons 6 px, cards and menus 8, windows 12.', 'Greys are tinted green, the same steps in dark and light.'], follow: FOLLOW,
    credit: 'Scales and sizes from Radix Colors and Radix Themes (github.com/radix-ui), MIT, © WorkOS.',
    dark: colors('#111210', '#181917', '#212220', '#6b706a', '#383a36', '#eceeec', '#afb5ad', '#46a758', '#53b365', '#111210', '#71d083', '#eceeec', '#111210', '#e5484d', '#ff9592', '#46a758', '#71d083', '#ffc53d', '#ffca16'),
    light: colors('#fcfdfc', '#f8faf8', '#eff1ef', '#828a81', '#d7dad7', '#1d211c', '#60655f', '#2e8640', '#267337', '#ffffff', '#297a39', '#1d211c', '#fcfdfc', '#dc3e42', '#ce2c31', '#2a7e3b', '#297a39', '#ab6400', '#9c5b00') },
]
