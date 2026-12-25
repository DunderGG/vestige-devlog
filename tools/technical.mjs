import { readdirSync, readFileSync } from 'node:fs'
import { git, revision } from './game.mjs'

// Refreshes every number on the technical page, then lists what a person or an agent has to read again.
await import('./architecture.mjs')
await import('./growth.mjs')
await import('./tests.mjs')

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const checked = read('content/technical/index.md').match(/^checked: "?([0-9a-f]{40})/m)[1]
const partials = 'layouts/_partials/technical/'
const watched = new Map([
  ['Docs/PerformanceBaseline.md', new Set(['performance.html'])],
  ['Docs/VoiceActing.md', new Set(['voice.html'])],
  ['Docs/TestStrategy.md', new Set(['testing.html'])],
  ['Tools/Verify-Vestige.ps1', new Set(['testing.html'])],
])
for (const name of readdirSync(new URL('../' + partials, import.meta.url))) {
  for (const [, path] of read(partials + name).matchAll(/\$code }}\/([\w/.-]+)/g)) {
    const file = 'Source/Vestige/' + path
    watched.set(file, (watched.get(file) ?? new Set()).add(name))
  }
}
const changed = git('diff', '--name-only', checked, revision, '--', ...watched.keys()).split('\n').filter(Boolean)

const unpushed = Number(git('rev-list', '--count', revision + '..main'))
if (unpushed) console.log(`${unpushed} commits on the game's main are not pushed, so the numbers leave them out.\n`)
if (changed.length) {
  console.log(`Changed since the page's text was last checked (${checked.slice(0, 7)}):`)
  for (const file of changed) console.log(`  ${file}  (${[...watched.get(file)].join(', ')})`)
  console.log(`\nRead each with: git -C ../ProjectVestige diff ${checked.slice(0, 7)} origin/main -- <file>`)
  console.log('Correct the text and the line numbers in the links.')
} else {
  console.log('No file that the page explains has changed since its text was last checked.')
}
console.log(`Then set "checked" in content/technical/index.md to ${revision}`)
