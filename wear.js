// Puts a look on all of Möbius and takes it off again.
// With the reviewed `appearance.theme` capability Möbius changes at once. An
// older Möbius has no such door, so a person sends the same steps to the agent.
import { saveLook } from './store.js'
import { LOOK, fileOf, messageOf, themeOf, BACK } from './looks.js'

const NAME = 'appearance.theme'
export const canWear = () => Boolean(window.mobius.capabilities?.available?.(NAME, 1))
const ask = input => window.mobius.capabilities.invoke(NAME, input)
const draft = text => window.parent.postMessage({ type: 'moebius:new-chat', draft: text }, '*')

// Resolves to true when Möbius already wears it, false when a message waits in a chat.
export async function wear(id) {
  const look = LOOK[id], back = id === 'mobius'
  if (canWear()) {
    await ask(back ? { operation: 'restore' } : { operation: 'apply', id, css: themeOf(look) })
    return true
  }
  if (!back) await saveLook(fileOf(look))
  draft(back ? BACK : messageOf(look))
  return false
}
