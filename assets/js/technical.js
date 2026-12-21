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

const swingDemo = document.querySelector('.swing-demo')
if (swingDemo) {
  const status = swingDemo.querySelector('[data-swing-result]')
  const stage = swingDemo.querySelector('[data-swing-stage]')
  const go = swingDemo.querySelector('[data-swing-go]')
  const resetSwing = swingDemo.querySelector('[data-swing-reset]')
  const occupied = swingDemo.querySelector('[data-swing-occupied]')
  const empty = swingDemo.querySelector('[data-swing-empty]')
  let swingTimers = []

  function clearSwingTimers() {
    swingTimers.forEach(window.clearTimeout)
    swingTimers = []
  }

  function setSwingFrame(index) {
    swingDemo.dataset.step = String(index)
  }

  function setSwingControls(disabled) {
    go.disabled = disabled
    occupied.disabled = disabled
    empty.disabled = disabled
    go.setAttribute('aria-busy', String(disabled))
  }

  function resetSwingDemo() {
    clearSwingTimers()
    swingDemo.dataset.phase = 'ready'
    swingDemo.dataset.occupied = 'false'
    swingDemo.dataset.outcome = 'none'
    swingDemo.dataset.slow = 'false'
    setSwingFrame(0)
    occupied.checked = false
    empty.checked = false
    stage.textContent = 'STEP 1 / 4 · READY'
    status.textContent = 'The hoe locks onto this tile. Try a swing.'
    setSwingControls(false)
  }

  function startSwing() {
    const tileStartsOccupied = occupied.checked
    const noStamina = empty.checked
    const duration = noStamina ? 8000 : 4000

    clearSwingTimers()
    setSwingFrame(0)
    swingDemo.dataset.phase = 'windup'
    swingDemo.dataset.occupied = String(tileStartsOccupied)
    swingDemo.dataset.outcome = 'pending'
    swingDemo.dataset.slow = String(noStamina)
    stage.textContent = noStamina ? 'SLOW WIND-UP · STEP 1 / 4' : 'SWINGING · STEP 1 / 4'
    status.textContent = noStamina
      ? 'No stamina: this swing takes twice as long.'
      : 'The hit is locked to this tile while the hoe winds up.'
    setSwingControls(true)

    for (let frame = 1; frame <= 3; frame += 1) {
      swingTimers.push(window.setTimeout(() => {
        setSwingFrame(frame)
        stage.textContent = `${noStamina ? 'SLOW WIND-UP' : 'SWINGING'} · STEP ${frame + 1} / 4`
      }, duration * frame / 4))
    }

    swingTimers.push(window.setTimeout(() => {
      swingDemo.dataset.phase = 'landed'
      swingDemo.dataset.occupied = String(tileStartsOccupied)
      swingDemo.dataset.outcome = tileStartsOccupied ? 'miss' : 'hit'
      stage.textContent = tileStartsOccupied ? 'STEP 4 / 4 · MISS' : 'STEP 4 / 4 · HIT'
      status.textContent = tileStartsOccupied
        ? 'The tile was already occupied. The hit misses, so no stamina is spent.'
        : noStamina
          ? 'The soil changes. The stamina cost is applied after the hit; the empty bar only made the swing slower.'
          : 'The soil changes. The stamina cost is applied after the hit.'
      setSwingControls(false)
    }, duration))
  }

  go.addEventListener('click', startSwing)
  resetSwing.addEventListener('click', resetSwingDemo)
  occupied.addEventListener('change', () => {
    if (swingDemo.dataset.phase === 'ready') {
      swingDemo.dataset.occupied = String(occupied.checked)
    }
  })
  resetSwingDemo()
  swingDemo.hidden = false
}
