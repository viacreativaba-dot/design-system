// Rules, neighbours and open points per component. The ideas were checked
// against Geist, Apple HIG and Material 3; every open point against Möbius code.
export const GUIDE = {
  button: { do: ['Start with a verb and name the thing: Delete chat, Save changes.', 'Buttons in one group have the same height.', 'When a button is off, say why next to it.'], dont: ['OK, Confirm or Submit as the only word.', 'Delete as the filled button.'], instead: [['Two equal options', 'theme'], ['More than three actions', 'menu']] },
  switch: { do: ['Keep it in a row, next to its name.'], dont: ['A switch that waits for a Save button.'], instead: [['Two equal options', 'theme']] },
  theme: { do: ['Use short names of the same kind.'], dont: ['More than five options in one row.'], instead: [['One thing on or off', 'switch'], ['Many options', 'sheet']] },
  effort: { do: ['Start on a sensible step.'], dont: ['The purple line as the only sign of the choice.'], instead: [['Options without an order', 'menu']] },
  input: { do: ['Use the placeholder for an example, not for instructions.', 'Check the value when the person leaves the field.'], dont: ['Checking on every letter.'], instead: [['Finding something in the app', 'search'], ['Writing to the agent', 'composer']] },
  search: { do: ['Say what is searched: chats, apps and files.', 'Show recent choices before the first letter, with a way to clear them.'], dont: ['No results without a next step.'], instead: [['Nothing was found', 'empty']] },
  composer: { do: ['It grows with the text, then scrolls inside.', 'Send stays in the same place while the text grows.'], dont: ['Send and Stop that differ only in colour.'], instead: [['A short value with a name', 'input']] },
  tabs: { do: ['Keep names short. The full name shows on hover.'], dont: ['A number inside the name of a tab.', 'A tab that is switched off.'], instead: [['Two equal options', 'theme']] },
  menu: { do: ['Start every row with a verb.', 'Icons on every row of a group, or on none.'], dont: ['A menu inside a menu inside a menu.', 'A switch inside a menu row.'], instead: [['A longer list on a phone', 'sheet'], ['One main action', 'button']] },
  key: { do: ['Use the order Control, Option, Shift, Command.', 'Show Ctrl on Windows.'], dont: ['Commas or full stops inside a key.'], instead: [] },
  tooltip: { do: ['Show it on hover and when the keyboard reaches the button.', 'Keep it to a few words.'], dont: ['A tooltip on a button that already has words.', 'Links or buttons inside it.'], instead: [['Help with a field', 'input'], ['Something important', 'notice']] },
  sheet: { do: ['Give it a title and a close button.', 'Show the current choice when it opens.'], dont: ['A second sheet on top of the first.'], instead: [['A few actions', 'menu'], ['Something permanent', 'dialog']] },
  row: { do: ['Keep the same layout from row to row.'], dont: ['An arrow on a row that does not open anything.', 'A chosen row marked only by colour.'], instead: [['Many apps in a small space', 'app-tile']] },
  'app-tile': { do: ['Keep icons simple, with no text in them.'], dont: ['Tiles that change places on their own.'], instead: [['A setting', 'row']] },
  message: { do: ['Put Try again next to a message that did not go out.'], dont: ['Hiding a message that failed.'], instead: [['Work that happened on the side', 'marker']] },
  marker: { do: ['Keep the title to one line.'], dont: ['Errors. Use Error message.'], instead: [['Something went wrong', 'error'], ['A state in one word', 'status']] },
  file: { do: ['Cut a long name in the middle, so the ending stays visible.', 'The remove button says which file it removes.'], dont: ['A file name with no icon for its type.'], instead: [] },
  status: { do: ['Use the same word for the same state everywhere.'], dont: ['A spinner next to a dot that already says Working.'], instead: [['A number of new things', 'count'], ['Work with a known end', 'progress']] },
  count: { do: ['Remove it as soon as the person has seen the new things.'], dont: ['The number as the only sign of something important.'], instead: [['A state in words', 'status']] },
  notice: { do: ['Use the same verb as the button: Archive, then Chat archived.', 'Offer Undo when it is possible.'], dont: ['A notice for something the person can already see.'], instead: [['A problem with one field', 'input'], ['Something that cannot be undone', 'dialog']] },
  toast: { do: ['One action at most, such as Undo.', 'The same message again shows as one, not as two.'], dont: ['Covering the bell or the message field.'], instead: [['It can wait behind the bell', 'notice'], ['It is about one message or field', 'error']] },
  spinner: { do: ['Name the work: Loading models.'], dont: ['The single word Loading.', 'A spinner that turns into a bar in the same place.'], instead: [['The end is known', 'progress'], ['A whole list loads', 'skeleton']] },
  progress: { do: ['Move at an even pace and never go back.'], dont: ['A full bar while the work is still going.'], instead: [['The end is not known', 'spinner']] },
  skeleton: { do: ['Use the same size and shape as the content that comes.'], dont: ['Buttons inside it.'], instead: [['There is nothing to load', 'empty'], ['A small wait next to words', 'spinner']] },
  empty: { do: ['One main button, and at most one more.', 'For a search, repeat the word that was not found.'], dont: ['Warnings that vanish when the list fills.'], instead: [['It is still loading', 'skeleton'], ['It could not load', 'error']] },
  error: { do: ['Name what did not work: Couldn’t reach the model.', 'Keep what the person wrote.'], dont: ['Something went wrong as the whole message.', 'Trying again forever in the background.'], instead: [['A problem with one field', 'input'], ['A result, not a problem', 'notice']] },
  question: { do: ['Write every option out in full.', 'Keep the button off until something is chosen.'], dont: ['A question inside another question.'], instead: [['Something permanent', 'dialog']] },
  dialog: { do: ['Name the thing in the title: Delete this chat?', 'Two buttons: Cancel and the action.'], dont: ['A dialog for something that can be undone.', 'A second dialog on top.'], instead: [['It can be undone', 'notice'], ['Picking from a list', 'sheet']] },
}

// What Möbius does differently today. `at` is the component page it belongs to.
export const TODO = [
  { id: 'focus', title: 'One name for the keyboard ring', text: 'The same purple ring is written by hand in 157 places. One token would change them all.', at: 'states', now: true },
  { id: 'disabled', title: 'One look for controls that are off', text: 'Möbius fades them in 13 different strengths, from 38% to 80%.', at: 'states', now: true },
  { id: 'system', title: 'Let the theme follow the computer', text: 'The switch has Light and Dark. It has no System option.', at: 'component/theme', now: true },
  { id: 'submit', title: 'Say what the answer button does', text: 'The question card says Submit. A verb is clearer, such as Use 16 px or Send answer.', at: 'component/question', now: true },
  { id: 'delay', title: 'Wait before showing a spinner', text: 'It shows at once, so quick work flashes. Wait 200 ms first.', at: 'component/spinner', now: true },
  { id: 'wrong', title: 'Replace “Something went wrong”', text: 'The install window still uses it when there is no other message. Say what did not work.', at: 'component/error', now: true },
  { id: 'tooltip', title: 'Use one tooltip for every icon button', text: 'Our tooltip works in three lists of icons. Elsewhere the browser shows its own, late and only for the mouse.', at: 'component/tooltip' },
  { id: 'toast', title: 'Decide about the toast', text: 'Results go behind the bell today. The rules for a toast are ready if we want both.', at: 'component/toast' },
  { id: 'bubble', title: 'Give the message bubble shared corners', text: 'The corners of your message, 18 and 5 px, are written by hand in the code.', at: 'component/message' },
  { id: 'letters', title: 'Jump to a menu row by its first letter', text: 'Arrow keys, Home and End already work in the chat menu. Letters do not.', at: 'component/menu' },
]

export const WRITING = [
  ['Buttons', 'Start with a verb and name the thing.', ['Delete chat', 'OK']],
  ['After an action', 'Use the same word as the button.', ['Chat archived', 'Success!']],
  ['Errors', 'Say what happened, what is saved and what to do.', ['Couldn’t reach the model. Your message is saved.', 'Oops! Something went wrong.']],
  ['Empty screens', 'Say what will be here and the first step.', ['No chats yet. Start one to see it here.', 'No data']],
  ['Waiting', 'Name the work.', ['Loading models…', 'Please wait…']],
  ['Questions before deleting', 'Name the thing in the title and the action on the button.', ['Delete this chat?', 'Are you sure?']],
  ['Placeholders', 'Show an example. The name stands above the field.', ['summer-campaign', 'Enter the address here']],
  ['Capital letters', 'Only the first word and names.', ['New project', 'New Project']],
]
