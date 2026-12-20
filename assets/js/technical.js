const picker = document.querySelector('#folder')
const browse = document.querySelector('#browse')
const folders = Array.from(picker.options)
const uses = option => option.dataset.uses.split(' ').filter(Boolean)

function drawLinks(id, names) {
  const box = document.getElementById(id)
  box.replaceChildren()
  if (!names.length) box.textContent = 'None'
  for (const name of names) {
    const link = document.createElement('button')
    link.type = 'button'
    link.textContent = name
    link.onclick = () => {
      picker.value = name
      render(name)
      picker.focus({ preventScroll: true })
    }
    box.append(link)
  }
}

function render(focus) {
  highlight(focus)
  const selected = picker.selectedOptions[0]
  const name = selected.value
  drawLinks('callers', folders.filter(item => uses(item).includes(name)).map(item => item.value))
  drawLinks('includes', uses(selected))
  document.querySelector('#active-folder').textContent = name
  document.querySelector('#file-count').textContent = selected.dataset.files + ' files'
  document.querySelector('#summary').textContent = selected.dataset.summary
  browse.textContent = 'Browse ' + name
  browse.href = browse.dataset.root + '/' + name
}

// Place dependencies below their users. The order grants no permissions.
const graph = document.querySelector('#graph')
const svg = graph.querySelector('svg')
const reset = document.querySelector('#show-all')
const nodes = new Map()
const edges = []
function addNode(folder) {
  if (nodes.has(folder.value)) return
  for (const dep of uses(folder)) addNode(folders.find(item => item.value === dep))
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = folder.value
  button.onclick = () => {
    picker.value = folder.value
    render(folder.value)
  }
  nodes.set(folder.value, button)
}
folders.forEach(addNode)
const order = [...nodes.keys()].reverse()
for (const name of order) graph.append(nodes.get(name))
for (const folder of folders) {
  for (const target of uses(folder)) {
    const path = document.createElementNS(svg.namespaceURI, 'path')
    svg.append(path)
    edges.push({ source: folder.value, target, path })
  }
}

// Alternate sides by span so short arcs sit inside longer ones.
function layout() {
  const width = graph.clientWidth
  const height = graph.clientHeight
  const row = height / order.length
  const radius = graph.querySelector('button').offsetWidth / 2
  svg.setAttribute('viewBox', [0, 0, width, height].join(' '))
  for (const { source, target, path } of edges) {
    const from = order.indexOf(source)
    const to = order.indexOf(target)
    const side = (to - from) % 2 ? 1 : -1
    const span = (to - from) / (order.length - 1)
    const x = width / 2 + side * radius
    // A cubic with equal control widths reaches 3/4 of that width at its midpoint.
    const bend = x + side * (width / 2 - radius - 4) * (0.18 + span * 0.82) * 4 / 3
    const offset = 3 + 11 * span
    const y = row * (from + 0.5) + offset
    const end = row * (to + 0.5) - offset
    path.setAttribute('d', ['M', x, y, 'C', bend, y, bend, end, x, end].join(' '))
  }
}

function highlight(name) {
  reset.disabled = !name
  graph.classList.toggle('tracing', !!name)
  for (const [key, button] of nodes) {
    button.setAttribute('aria-pressed', String(key === name))
    button.className = ''
  }
  for (const { source, target, path } of edges) {
    const kind = source === name ? 'outgoing' : target === name ? 'incoming' : 'normal'
    path.setAttribute('class', kind)
    path.setAttribute('marker-end', 'url(#tip-' + kind + ')')
    if (kind !== 'normal') {
      nodes.get(source === name ? target : source).className = kind
      svg.append(path)
    }
  }
}

reset.onclick = () => highlight()
new ResizeObserver(layout).observe(graph)
picker.onchange = () => render(picker.value)
render()
document.querySelector('.atlas').hidden = false
