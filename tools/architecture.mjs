import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const cwd = new URL('../../ProjectVestige/', import.meta.url)
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16e6 }).trim()
const revision = git('rev-parse', 'HEAD')
const date = git('show', '-s', '--format=%cs', revision)
const root = 'Source/Vestige/'
const files = new Set(git('ls-tree', '-r', '--name-only', revision, root).split('\n'))
const folders = {}
for (const path of files) {
  const [, , name, file] = path.split('/')
  if (!file || ['Tests', 'Template'].includes(name) || !/\.(cpp|h)$/.test(path)) continue
  folders[name] ??= { files: 0, uses: [] }
  folders[name].files++
}
const lines = git('grep', '-E', '^[[:space:]]*#[[:space:]]*include[[:space:]]*"', revision, '--', root+'*.cpp', root+'*.h')
for (const line of lines.split('\n')) {
  const name = line.split(':')[1].split('/')[2]
  const header = line.match(/"([^"]+)"/)?.[1]
  const target = header?.split('/')[0]
  if (!folders[name] || !folders[target] || name === target || !files.has(root + header)) continue
  if (!folders[name].uses.includes(target)) folders[name].uses.push(target)
}
const visited = new Set()
function visit(name, path = []) {
  if (path.includes(name)) throw Error('Cycle: ' + [...path, name].join(' -> '))
  if (visited.has(name)) return
  const { uses } = folders[name]
  uses.sort().forEach(next => visit(next, [...path, name]))
  visited.add(name)
}
Object.keys(folders).forEach(name => visit(name))
const edges = Object.values(folders).reduce((sum, folder) => sum + folder.uses.length, 0)
if (!edges) throw Error('No cross-folder includes found')
writeFileSync(new URL('../data/architecture.json', import.meta.url),
  JSON.stringify({ revision, date, edges, folders }, null, 2) + '\n')
