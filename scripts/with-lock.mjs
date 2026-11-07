import { closeSync, mkdirSync, openSync, statSync, unlinkSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
import { setTimeout } from 'node:timers/promises'

const [name, separator, ...command] = process.argv.slice(2)
if (!name || !/^[a-z0-9-]+$/i.test(name) || separator !== '--' || command.length === 0) {
  throw new TypeError('Usage: node scripts/with-lock.mjs <lock-name> -- <command...>')
}
mkdirSync('.locks', { recursive: true })
const path = resolve('.locks', `${name}.lock`)
const deadline = Date.now() + 15 * 60_000
let descriptor
while (descriptor === undefined) {
  try {
    descriptor = openSync(path, 'wx')
  } catch (error) {
    if (!(error instanceof Error) || !('code' in error) || error.code !== 'EEXIST') throw error
    try {
      if (Date.now() - statSync(path).mtimeMs > 20 * 60_000) unlinkSync(path)
    } catch (staleError) {
      if (
        !(staleError instanceof Error) ||
        !('code' in staleError) ||
        staleError.code !== 'ENOENT'
      ) {
        throw staleError
      }
    }
    if (Date.now() >= deadline) throw new Error(`Timed out acquiring ${path}`)
    await setTimeout(500)
  }
}
try {
  process.exitCode = await new Promise((resolveExit, reject) => {
    const child = spawn(command.join(' '), { stdio: 'inherit', shell: true })
    child.once('error', reject)
    child.once('exit', (code) => resolveExit(code ?? 1))
  })
} finally {
  closeSync(descriptor)
  unlinkSync(path)
}
