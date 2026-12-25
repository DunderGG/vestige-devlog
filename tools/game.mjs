import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

// The page links to the code on GitHub, so everything is counted from what has been pushed.
const cwd = new URL('../../ProjectVestige/', import.meta.url)
export const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16e6 }).trim()
export const revision = git('rev-parse', 'origin/main')
export const date = git('show', '-s', '--format=%cs', revision)
export const root = 'Source/Vestige/'

export function writeData(name, data) {
  writeFileSync(new URL(`../data/${name}.json`, import.meta.url), JSON.stringify(data, null, 2) + '\n')
}
