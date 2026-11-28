import { readdir } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
for (const dir of ['src', 'scripts'])
  for (const file of await readdir(dir)) {
    if (!/\.m?js$/.test(file)) continue
    const result = spawnSync(process.execPath, ['--check', `${dir}/${file}`], {
      stdio: 'inherit',
    })
    if (result.status) process.exit(result.status)
  }
const host = readFileSync(new URL('../src/host.js', import.meta.url), 'utf8')
if (!host.includes("op === 'native-open'") || !host.includes("op === 'native-new'")) {
  console.error('host.js: native session operations are not dispatched')
  process.exitCode = 1
}
console.log('JavaScript syntax checked')
