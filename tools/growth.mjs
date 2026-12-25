import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

// Counts the lines of the game module per folder at the end of each week, Monday to Sunday.
// The first days are left out: until November the project was mostly Epic's template.
const firstWeek = '2026-11-01'
const cwd = new URL('../../ProjectVestige/', import.meta.url)
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16e6 }).trim()
const root = 'Source/Vestige/'

function weekEnd(date) {
  const day = new Date(date + 'T00:00:00Z')
  day.setUTCDate(day.getUTCDate() + (7 - day.getUTCDay()) % 7)
  return day.toISOString().slice(0, 10)
}

// Newest first, so the first commit seen in a week is its last.
const last = new Map()
for (const line of git('log', '--first-parent', '--format=%H %cs').split('\n')) {
  const [revision, date] = line.split(' ')
  const end = weekEnd(date)
  if (end >= firstWeek && !last.has(end)) last.set(end, { revision, date })
}

const weeks = [...last].reverse().map(([end, { revision, date }], index, all) => {
  const folders = {}
  for (const line of git('grep', '-c', '', revision, '--', root + '*.cpp', root + '*.h').split('\n')) {
    const [, path, count] = line.split(':')
    const [, , name, file] = path.split('/')
    if (!file || ['Tests', 'Template'].includes(name)) continue
    folders[name] = (folders[name] ?? 0) + Number(count)
  }
  const total = Object.values(folders).reduce((sum, count) => sum + count, 0)
  // Only the newest week can be unfinished; it shows the date it was counted.
  return { end, shown: index === all.length - 1 ? date : end, revision, total, folders }
})
writeFileSync(new URL('../data/growth.json', import.meta.url), JSON.stringify({ weeks }, null, 2) + '\n')
