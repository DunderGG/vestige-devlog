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
  const previousFrame = swingDemo.querySelector('[data-swing-previous]')
  const nextFrame = swingDemo.querySelector('[data-swing-next]')
  const occupied = swingDemo.querySelector('[data-swing-occupied]')
  const empty = swingDemo.querySelector('[data-swing-empty]')
  let swingTimers = []

  function clearSwingTimers() {
    swingTimers.forEach(window.clearTimeout)
    swingTimers = []
  }

  function setSwingFrame(index) {
    swingDemo.dataset.step = String(index)
    previousFrame.disabled = index === 0 || swingDemo.dataset.phase === 'windup'
    nextFrame.disabled = index === 3 || swingDemo.dataset.phase === 'windup'

    if (swingDemo.dataset.phase === 'ready') {
      stage.textContent = `STEP ${index + 1} / 4 · READY`
    } else if (swingDemo.dataset.phase === 'landed') {
      const outcomeLabel = swingDemo.dataset.outcome === 'hit' ? 'HIT' : 'MISS'
      stage.textContent = `STEP ${index + 1} / 4 · ${outcomeLabel}`
    }
  }

  function setSwingControls(disabled) {
    go.disabled = disabled
    occupied.disabled = disabled
    empty.disabled = disabled
    previousFrame.disabled = disabled || Number(swingDemo.dataset.step) === 0
    nextFrame.disabled = disabled || Number(swingDemo.dataset.step) === 3
    go.setAttribute('aria-busy', String(disabled))
  }

  function navigateSwingFrame(amount) {
    if (swingDemo.dataset.phase === 'windup') return
    setSwingFrame(Number(swingDemo.dataset.step) + amount)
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
  previousFrame.addEventListener('click', () => navigateSwingFrame(-1))
  nextFrame.addEventListener('click', () => navigateSwingFrame(1))
  occupied.addEventListener('change', () => {
    if (swingDemo.dataset.phase === 'ready') {
      swingDemo.dataset.occupied = String(occupied.checked)
    }
  })
  resetSwingDemo()
  swingDemo.hidden = false
}

const morningDemo = document.querySelector('[data-morning-demo]')
if (morningDemo) {
  const playMorning = morningDemo.querySelector('[data-morning-play]')
  const morningStatus = morningDemo.querySelector('[data-morning-status]')
  const stepButtons = [...morningDemo.querySelectorAll('[data-morning-step]')]
  const previousMorning = morningDemo.querySelector('[data-morning-previous]')
  const nextMorning = morningDemo.querySelector('[data-morning-next]')
  const morningSteps = [
    { id: 'night', text: 'The moon takes the late shift while the seedlings snooze. The clock keeps time through the dark; when a new day arrives, it will announce the date to the field.' },
    { id: 'morning', text: 'The new day arrives, and the clock sends OnNewDay to the field. Crops get their daily growth check before the sprinklers run; even a robot likes to water on a schedule.' },
    { id: 'evening', text: 'The sky reads the clock separately to place the sun as it climbs and sets. The field keeps the growth it earned at the new-day check, so sunset does not nudge the crops along.' },
  ]
  const morningFrameDelay = 2800
  let morningIndex = 0
  let morningTimer = null

  function stopMorningPlayback(label) {
    if (morningTimer !== null) {
      window.clearTimeout(morningTimer)
      morningTimer = null
    }
    playMorning.textContent = label
    playMorning.setAttribute('aria-pressed', 'false')
  }

  function setMorningStep(nextIndex) {
    morningIndex = Math.max(0, Math.min(morningSteps.length - 1, nextIndex))
    const currentStep = morningSteps[morningIndex]
    morningDemo.dataset.step = currentStep.id
    morningStatus.textContent = currentStep.text
    stepButtons.forEach((button) => {
      if (button.dataset.morningStep === currentStep.id) {
        button.setAttribute('aria-current', 'step')
      } else {
        button.removeAttribute('aria-current')
      }
    })
    previousMorning.disabled = morningIndex === 0
    nextMorning.disabled = morningIndex === morningSteps.length - 1
  }

  function advanceMorningStep() {
    if (morningIndex === morningSteps.length - 1) {
      stopMorningPlayback('Replay day cycle')
      return
    }

    setMorningStep(morningIndex + 1)
    morningTimer = window.setTimeout(advanceMorningStep, morningFrameDelay)
  }

  function toggleMorningPlayback() {
    if (morningTimer !== null) {
      stopMorningPlayback('Continue')
      return
    }

    if (morningIndex === morningSteps.length - 1) {
      setMorningStep(0)
    }
    playMorning.textContent = 'Pause'
    playMorning.setAttribute('aria-pressed', 'true')
    morningTimer = window.setTimeout(advanceMorningStep, morningFrameDelay)
  }

  function stepMorningBy(amount) {
    stopMorningPlayback('Play day cycle')
    setMorningStep(morningIndex + amount)
  }

  playMorning.addEventListener('click', toggleMorningPlayback)
  previousMorning.addEventListener('click', () => stepMorningBy(-1))
  nextMorning.addEventListener('click', () => stepMorningBy(1))
  stepButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      stopMorningPlayback('Play day cycle')
      setMorningStep(index)
    })
  })
  setMorningStep(0)
  morningDemo.hidden = false
}

const saveDemo = document.querySelector('[data-save-demo]')
if (saveDemo) {
  const playSave = saveDemo.querySelector('[data-save-play]')
  const saveStatus = saveDemo.querySelector('[data-save-status]')
  const saveStage = saveDemo.querySelector('[data-save-stage]')
  const saveScene = saveDemo.querySelector('[data-save-scene]')
  const saveStepButtons = [...saveDemo.querySelectorAll('[data-save-step]')]
  const previousSave = saveDemo.querySelector('[data-save-previous]')
  const nextSave = saveDemo.querySelector('[data-save-next]')
  const saveSteps = [
    {
      id: 'register',
      label: 'REGISTER',
      scene: 'A robot registers the field bag with the save registry.',
      text: 'The bag checks in with the save registry under Base.Inventory. The key tells the registry who owns this record; the bag doesn’t have to shout across the workshop.',
    },
    {
      id: 'write',
      label: 'WRITE',
      scene: 'A robot writes a new record into one of two save slots while keeping the older record.',
      text: 'After the new-day updates, each owner hands over a versioned record. The subsystem writes into the other slot and leaves the previous save safely on the shelf.',
    },
    {
      id: 'choose',
      label: 'CHOOSE',
      scene: 'A robot checks two save records and selects the newest readable one.',
      text: 'The title screen checks both slots, and Continue loads the newest save it can read. If a slot uses a newer save layout this version does not understand, loading and saving stop so that data is not overwritten.',
    },
    {
      id: 'restore',
      label: 'RESTORE',
      scene: 'A robot restores the chosen inventory record to its bag by key.',
      text: 'The registry hands each owner the record with its key. A late arrival gets its record when it registers; no matching record means starting from new-game defaults.',
    },
  ]
  const saveFrameDelay = 2800
  let saveIndex = 0
  let saveTimer = null

  function stopSavePlayback(label) {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer)
      saveTimer = null
    }
    playSave.textContent = label
    playSave.setAttribute('aria-pressed', 'false')
  }

  function setSaveStep(nextIndex) {
    saveIndex = Math.max(0, Math.min(saveSteps.length - 1, nextIndex))
    const currentStep = saveSteps[saveIndex]
    saveDemo.dataset.step = currentStep.id
    saveStatus.textContent = currentStep.text
    saveStage.textContent = `STEP ${saveIndex + 1} / 4 · ${currentStep.label}`
    saveScene.setAttribute('aria-label', currentStep.scene)
    saveStepButtons.forEach((button) => {
      if (button.dataset.saveStep === currentStep.id) {
        button.setAttribute('aria-current', 'step')
      } else {
        button.removeAttribute('aria-current')
      }
    })
    previousSave.disabled = saveIndex === 0
    nextSave.disabled = saveIndex === saveSteps.length - 1
  }

  function advanceSaveStep() {
    if (saveIndex === saveSteps.length - 1) {
      stopSavePlayback('Replay save journey')
      return
    }
    setSaveStep(saveIndex + 1)
    saveTimer = window.setTimeout(advanceSaveStep, saveFrameDelay)
  }

  function toggleSavePlayback() {
    if (saveTimer !== null) {
      stopSavePlayback('Continue')
      return
    }
    if (saveIndex === saveSteps.length - 1) {
      setSaveStep(0)
    }
    playSave.textContent = 'Pause'
    playSave.setAttribute('aria-pressed', 'true')
    saveTimer = window.setTimeout(advanceSaveStep, saveFrameDelay)
  }

  function stepSaveBy(amount) {
    stopSavePlayback('Play save journey')
    setSaveStep(saveIndex + amount)
  }

  playSave.addEventListener('click', toggleSavePlayback)
  previousSave.addEventListener('click', () => stepSaveBy(-1))
  nextSave.addEventListener('click', () => stepSaveBy(1))
  saveStepButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      stopSavePlayback('Play save journey')
      setSaveStep(index)
    })
  })
  setSaveStep(0)
  saveDemo.hidden = false
}

const testConsole = document.querySelector('[data-test-console]')
if (testConsole) {
  const stations = {
    build: {
      label: 'BUILD TARGETS',
      total: '2',
      unit: 'targets · source changes',
      kicker: 'BUILD / COMPILE',
      title: 'Two compile checks, then out of the editor',
      description: 'The editor target gets its own compile. When C++ changes, the game target gets one too, without editor-only code to lean on. Two builds, no sneaky training wheels.',
      purpose: 'Build errors and editor-only code assumptions',
    },
    editor: {
      label: 'EDITOR SUITE',
      total: testConsole.dataset.editorTests,
      unit: `test methods · ${testConsole.dataset.counted}`,
      kicker: 'EDITOR SUITE',
      title: 'The rules get a regular check-up',
      description: 'The CQTest suite puts farming, inventory and the rest of the rules through their paces. A full bag blocks a harvest; a dry crop stops growing. No need to wait for a whole field to grow just to check the rule.',
      purpose: 'Rule changes that slip through unnoticed',
    },
    game: {
      label: 'GAME SUITE',
      total: testConsole.dataset.gameTests,
      unit: `test methods · ${testConsole.dataset.counted}`,
      kicker: 'GAME UI / INPUT',
      title: 'Does that key reach the right screen?',
      description: 'Some input checks need the actual game UI. These tests run in an off-screen game and send keys through the real input path. Escape still closes the bag, even when a focused slot tries to hog the spotlight.',
      purpose: 'Input and focus mix-ups',
    },
    milestone: {
      label: 'CHECKPOINT',
      total: 'QA',
      unit: 'before milestone play-tests',
      kicker: 'MILESTONE CHECK',
      title: 'The shipping build’s dress rehearsal',
      description: 'Before each milestone play-test, the Shipping build gets packaged and its log gets a once-over. It’s a dress rehearsal for the game without editor tools—no shortcuts and no audience yet.',
      purpose: 'Packaging problems before a play-test',
    },
  }
  const stationButtons = [...testConsole.querySelectorAll('[data-test-station]')]
  const fields = {
    label: testConsole.querySelector('[data-test-total-label]'),
    total: testConsole.querySelector('[data-test-total]'),
    unit: testConsole.querySelector('[data-test-total-unit]'),
    kicker: testConsole.querySelector('[data-test-kicker]'),
    title: testConsole.querySelector('[data-test-title]'),
    description: testConsole.querySelector('[data-test-description]'),
    purpose: testConsole.querySelector('[data-test-purpose]'),
  }

  function selectTestStation(name) {
    const station = stations[name]
    if (!station) return
    stationButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.testStation === name))
    })
    Object.keys(fields).forEach((key) => {
      fields[key].textContent = station[key]
    })
  }

  stationButtons.forEach((button) => {
    button.addEventListener('click', () => selectTestStation(button.dataset.testStation))
  })
  testConsole.hidden = false
}

for (const diagram of document.querySelectorAll('[data-history-diagram]')) {
  const controls = diagram.querySelector('.history-switch')
  const buttons = [...controls.querySelectorAll('button')]
  const visual = diagram.querySelector('[data-history-visual]')
  const caption = diagram.querySelector('.history-caption')

  function showHistoryView(button) {
    if (diagram.dataset.historyState === button.dataset.historyView) return

    diagram.dataset.historyState = button.dataset.historyView
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button))
    }
    visual.setAttribute('aria-label', button.dataset.description)
    caption.textContent = button.dataset.caption
  }

  showHistoryView(buttons[0])
  controls.hidden = false
  caption.hidden = false
  for (const button of buttons) {
    button.addEventListener('click', () => showHistoryView(button))
  }
}

const growth = document.querySelector('[data-growth]')
if (growth) {
  const weeks = JSON.parse(growth.dataset.growth)
  const find = (name) => growth.querySelector(`[data-growth-${name}]`)
  const weekButtons = [...growth.querySelectorAll('[data-growth-week]')]
  const partButtons = [...growth.querySelectorAll('[data-growth-part]')]
  const lines = growth.querySelector('.growth-lines')
  const number = new Intl.NumberFormat('en-GB')
  const largestPart = Math.max(...weeks.flatMap((week) => Object.values(week.folders)))
  let chosenWeek = weeks.length - 1
  let chosenPart = null

  const count = (index, part) => (part ? weeks[index].folders[part] ?? 0 : weeks[index].total)

  function describeChange(index, part) {
    if (index === 0) return 'when the count starts'
    const change = count(index, part) - count(index - 1, part)
    if (change === 0) return 'no change that week'
    return `${number.format(Math.abs(change))} ${change > 0 ? 'more' : 'fewer'} than the week before`
  }

  // The largest round step that still draws at least two lines.
  function gridStep(top) {
    const power = 10 ** Math.floor(Math.log10(top))
    return [5, 2, 1, .5].map((factor) => factor * power).find((step) => top / step >= 2)
  }

  function drawPlot() {
    const top = Math.max(...weeks.map((week, index) => count(index, chosenPart)))
    const step = gridStep(top)
    lines.replaceChildren()
    for (let value = step; value <= top; value += step) {
      const line = document.createElement('span')
      line.textContent = number.format(value)
      line.style.setProperty('--at', value / top)
      lines.append(line)
    }
    weekButtons.forEach((button, index) => {
      button.style.setProperty('--at', count(index, chosenPart) / top)
      button.setAttribute('aria-pressed', String(index === chosenWeek))
      button.setAttribute('aria-label', `${weeks[index].date}, ${number.format(count(index, chosenPart))} lines`)
    })
  }

  function showGrowth() {
    const week = weeks[chosenWeek]
    const partButton = partButtons.find((button) => button.dataset.growthPart === chosenPart)
    growth.classList.toggle('growth-single', Boolean(chosenPart))
    drawPlot()
    find('title').textContent = chosenPart ? `Lines in ${chosenPart}` : 'Lines in the whole game'
    find('all').disabled = !chosenPart
    find('count').textContent = `${number.format(count(chosenWeek, chosenPart))} lines`
    find('change').textContent = `on ${week.date}, ${describeChange(chosenWeek, chosenPart)}`
    find('note').textContent = partButton ? partButton.dataset.summary : week.note
    find('source').href = chosenPart && week.folders[chosenPart] ? `${week.source}/${chosenPart}` : week.source
    for (const button of partButtons) {
      const size = count(chosenWeek, button.dataset.growthPart)
      button.setAttribute('aria-pressed', String(button === partButton))
      button.style.setProperty('--at', size / largestPart)
      button.querySelector('.growth-lines-count').textContent = number.format(size)
    }
  }

  weekButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      chosenWeek = index
      showGrowth()
    })
  })
  for (const button of partButtons) {
    button.addEventListener('click', () => {
      chosenPart = button.dataset.growthPart === chosenPart ? null : button.dataset.growthPart
      showGrowth()
    })
  }
  find('all').addEventListener('click', () => {
    partButtons.find((button) => button.dataset.growthPart === chosenPart).focus()
    chosenPart = null
    showGrowth()
  })
  showGrowth()
  growth.hidden = false
  // Once the weeks no longer fit, start at the newest.
  const scroller = growth.querySelector('.growth-scroll')
  scroller.scrollLeft = scroller.scrollWidth
}
