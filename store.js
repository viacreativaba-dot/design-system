// One record per item, so two people editing different things never collide.
// The same item is written with a version check: whoever saves second sees the
// other person's value instead of overwriting it.
const pathOf = id => `items/${id.replace('/', '__')}.json`

async function readAll(dir) {
  const s = window.mobius.storage
  const { entries, complete } = await s.listWithStatus(dir, { includeContent: true })
  const out = []
  for (const e of entries) {
    if (!/\.json$/.test(e.path || e.name || '')) continue
    let v = e.content
    if (v === undefined) v = await s.get(e.path)
    if (typeof v === 'string') { try { v = JSON.parse(v) } catch { v = null } }
    if (v) out.push(v)
  }
  return { list: out, complete }
}

export async function loadItems() {
  const { list, complete } = await readAll('items/')
  return { items: Object.fromEntries(list.map(r => [r.id, r])), complete }
}
export async function loadHistory() {
  const { list } = await readAll('history/')
  return list.sort((a, b) => (a.at < b.at ? 1 : -1))
}

// `seenAt` is the time of the record this person was looking at.
export async function saveItem(id, seenAt, next, entry) {
  const s = window.mobius.storage
  const { value, version } = await s.getWithVersion(pathOf(id))
  if ((value?.at || null) !== (seenAt || null)) throw Object.assign(new Error('changed'), { code: 'conflict', current: value })
  const at = new Date().toISOString()
  const record = { ...next, id, at }
  await s.durableWrite(pathOf(id), record, version ? { ifMatch: version } : { ifNoneMatch: true })
  if (entry) await s.set(`history/${at.replace(/[:.]/g, '-')}-${id.replace('/', '__')}.json`, { ...entry, id, at })
  return record
}

// A person's own themes: one small record each, the choices and not the CSS.
export async function loadMine() {
  const { list, complete } = await readAll('mine/')
  return { list, complete }
}
export async function saveMine(recipe) {
  const record = { ...recipe, at: new Date().toISOString() }
  await window.mobius.storage.set(`mine/${record.id}.json`, record)
  return record
}
// The file made for the agent goes with it.
export async function deleteMine(id) {
  await window.mobius.storage.remove(`mine/${id}.json`)
  await window.mobius.storage.remove(`looks/${id}.json`).catch(() => {})
}

// Whether the first-visit tour was seen or skipped. When that cannot be read, it stays away.
export const tourSeen = async () => { try { return Boolean(await window.mobius.storage.get('tour.json')) } catch { return true } }
export const markTour = () => window.mobius.storage.set('tour.json', { seen: new Date().toISOString() }).catch(() => {})

// One file per look, for the agent that puts it into the theme.
export const saveLook = file => window.mobius.storage.set(`looks/${file.id}.json`, file)
