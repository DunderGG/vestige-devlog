import { date, git, revision, root, writeData } from './game.mjs'

// Counts TEST_METHOD declarations by the test class around them. ClientContext classes run in the game, the rest in the editor.
const totals = { editor: 0, game: 0 }
const files = {}
let run = 'editor'
for (const line of git('grep', '-E', '^[[:space:]]*(TEST_CLASS|TEST_METHOD)', revision, '--', root + 'Tests/*.cpp').split('\n')) {
  const [, path, code] = line.match(/^[^:]+:([^:]+):\s*(.*)$/)
  if (code.startsWith('TEST_CLASS')) {
    run = code.includes('ClientContext') ? 'game' : 'editor'
    continue
  }
  const file = path.split('/').pop().replace(/Tests\.cpp$/, '')
  files[file] = (files[file] ?? 0) + 1
  totals[run]++
}
writeData('tests', { revision, date, totals, files })
