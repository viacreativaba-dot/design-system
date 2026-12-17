export const LOOKS_CSS = `
.lk-picks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.lk-pick { position: relative; display: block; border: 1px solid var(--border); border-radius: 16px; overflow: hidden; cursor: pointer; }
.lk-pick input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.lk-pick::after { content: ''; position: absolute; inset: -1px; border-radius: 16px; pointer-events: none; } .lk-pick { overflow: visible; } .lk-pick:has(:checked)::after { box-shadow: inset 0 0 0 2px var(--text), inset 0 0 0 4px var(--bg); } .lk-pick:has(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
.lk-art { display: flex; align-items: center; justify-content: space-between; height: 84px; padding: 0 16px; border-radius: 15px 15px 0 0; } .lk-art b { font-size: 28px; line-height: 36px; font-weight: 600; }
.lk-art span { display: flex; gap: 6px; } .lk-art i { width: 16px; height: 16px; border-radius: 50%; }
.lk-name { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 10px 16px; border-top: 1px solid var(--border); } .lk-name b { font-weight: 500; } .lk-name small { display: inline-flex; align-items: center; gap: 4px; color: var(--muted); font-size: 12px; white-space: nowrap; }
.lk-head { display: flex; align-items: center; gap: 12px; margin: 28px 0 12px; } .lk-what { flex: 1; min-width: 0; } .lk-what b { font-size: 16px; line-height: 24px; font-weight: 600; } .lk-what p { margin: 0; color: var(--muted); }
.lk-go { display: flex; align-items: center; gap: 12px; min-height: 36px; } .lk-go span { color: var(--muted); white-space: nowrap; }
.lk-screen { display: block; } .lk-screen img { display: block; width: 100%; height: auto; border: 1px solid var(--border); border-radius: 16px; box-sizing: border-box;  aspect-ratio: 1280 / 760; object-fit: cover; object-position: 50% 0; }
.lk-screen[data-half="light"] img { object-position: 50% 100%; }
@media (max-width: 640px) { .lk-screen img { aspect-ratio: 390 / 700; } }
.lk-on { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 16px; padding: 8px 8px 8px 16px; border: 1px solid var(--border); border-radius: 12px; position: sticky; top: 8px; z-index: 3; background: var(--surface); } .lk-on b { font-weight: 600; } .lk-on .ds-btn { flex: none; }
.lk-art em { width: 34px; height: 16px; margin-left: 4px; }
.lk-how { margin: -4px 0 12px; } .lk-note { margin-top: 10px; }
.lk-rules { margin: 0; padding: 0; list-style: none; }
.ds .lk-val i.lk-shape { width: 44px; height: 22px; box-shadow: none; }
.lk-val { display: inline-flex; align-items: center; gap: 8px; font-variant-numeric: tabular-nums; } .lk-val i { width: 16px; height: 16px; border-radius: 50%; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text) 22%, transparent); } .lk-val.is-old, .lk-to { color: var(--muted); }
.ds .ds-item.is-plain:has(.lk-val) { gap: 10px; }
@media (max-width: 1023px) { .lk-picks { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .lk-art { height: 60px; padding: 0 12px; } .lk-art b { font-size: 22px; } .lk-name { padding: 8px 12px; }
  .lk-head { flex-wrap: wrap; margin-top: 24px; } .lk-what { flex-basis: 100%; } .lk-head .ds-seg { flex: 1; } .lk-go { flex: 1; justify-content: flex-end; min-height: 44px; } .lk-go .is-main { flex: 1; padding-inline: 10px; } }
`
