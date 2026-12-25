// Draws the list of clones from hub/clones.js.
const REPOSITORY = 'https://github.com/fadyehabamer/clone-wars'

const clones = Array.isArray(window.clones) ? window.clones : []
const list = document.getElementById('clones')
const count = document.getElementById('count')

function make(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

function link(className, href, text) {
  const node = make('a', className, text)
  node.href = href
  return node
}

function fact(label, value) {
  const row = make('div')
  row.append(make('dt', '', label))
  const cell = make('dd')
  cell.append(value)
  row.append(cell)
  return row
}

function day(iso) {
  const date = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)
}

function entry(clone, index) {
  const item = make('li', 'clone')
  item.append(make('p', 'clone__number', String(index + 1).padStart(2, '0')))

  // The picture is a second way into the same place as the first button, so it stays out of the tab order.
  const shot = link('clone__shot', clone.live, undefined)
  shot.tabIndex = -1
  const image = make('img')
  image.alt = clone.alt
  image.width = 1200
  image.height = 630
  image.loading = index === 0 ? 'eager' : 'lazy'
  image.decoding = 'async'
  image.src = clone.preview
  shot.append(image)
  item.append(shot)

  const text = make('div', 'clone__text')
  text.append(make('h2', 'clone__name', clone.name))
  text.append(make('p', 'clone__idea', clone.idea))

  const facts = make('dl', 'clone__facts')
  facts.append(fact('Built with', clone.stack))
  facts.append(fact('Added', day(clone.added)))
  facts.append(fact('Folder', link('plain', `${REPOSITORY}/tree/main/${clone.folder}`, clone.folder)))
  text.append(facts)

  const links = make('p', 'clone__links')
  links.append(link('go go--main', clone.live, `Open the ${clone.name} redesign`))
  links.append(link('plain', clone.original, 'See the original'))
  text.append(links)

  item.append(text)
  return item
}

if (clones.length === 0) {
  list.replaceWith(make('p', 'empty', 'No clones yet. Add the first one to hub/clones.js.'))
} else {
  list.replaceChildren(...clones.map(entry))
}

count.textContent = clones.length === 1 ? '1 clone so far' : `${clones.length} clones so far`
