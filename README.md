# Design System

A shared, editable view of the Möbius design system.

- `data.js`: two separate sets of values. Möbius is what everyone gets (read from main 5418f8c, 16 Dec 2026). Armin is the theme Armin Designer Current Theme. The Möbius and Armin buttons on top switch between them, and each is saved on its own.
- `components.js`: every component with its code name, measures and accessibility facts.
- `guide.js`: rules, neighbouring components, writing rules and the open points found in Möbius code (checked 15 Dec 2026).
- `samples.jsx`: the live examples, drawn from the edited values.
- `compare.jsx`, `real.js`, `static/store/real/`: every part in the running Möbius, in its own theme and in Armin's, as pictures and measured differences. Made by a script from the real components, so they are not drawn by hand.
- `pages.jsx`, `editor.jsx`: the pages and the edit dialog.
- `icons.js`: every system icon Möbius imports and where, read from its source.
- `store.js`: one record per edited item in app storage, plus a history entry per save.
- Saving a color, size or note here never changes Möbius itself; only "Use this theme" does. "Send to agent" opens a chat with the list of changes as a draft; a person sends it.
- "Ask the agent" in the edit dialog opens a chat with your request, the token, its code name and its current values; a person sends it.
- "Mark as live" makes the saved value the new baseline once the change is in Möbius.
- `looks.js`, `lebdi.js`, `ivy.js`, `sharp.js`, `open-looks.js`: the looks (open-looks.js: six looks from open MIT palettes, credits in LICENSE). `base-theme.js`: the Möbius theme by Armin Designer that every look is drawn on.
- `pr13.js`: the layer that gives Armin Designer Current Theme the look of Möbius PR 1.3: one button in three sizes, the accent on a switch that is on, and one Settings row for every section (same icon tile, one column for actions, rows of the same height). Only that look uses it.
- `mine.js`, `maker.jsx`: "Make your own". A theme is saved as a few choices in `mine/`, and built from checked backgrounds, fonts and corners. The color is moved until it reads well in dark and light.
- `tour.jsx`: the first visit, five steps on the real screen. "Show me around" on Looks starts it again.
- `wear.js`: "Use this theme" and "Back to original". With the `appearance.theme` capability Möbius changes at once; without it the app writes the message and a person sends it to the agent.
- `static/store/looks/`: pictures of the real Möbius in every look, with made-up chats.
