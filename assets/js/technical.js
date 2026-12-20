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
      render()
      picker.focus({ preventScroll: true })
    }
    box.append(link)
  }
}

function render() {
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

picker.onchange = render
render()
document.querySelector('.atlas').hidden = false
