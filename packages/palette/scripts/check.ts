import { readFileSync } from 'node:fs'
import { palette, colorNames } from '../src/palette.ts'
import { evaluatePalette, flavorNames } from './gate.ts'
import type { Palette } from './gate.ts'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
function isPalette(value: unknown): value is Palette {
  return (
    isRecord(value) &&
    flavorNames.every((flavor) => {
      const colors = value[flavor]
      return (
        isRecord(colors) &&
        colorNames.every((name) => {
          const hex = colors[name]
          return typeof hex === 'string' && /^#[\da-f]{6}$/i.test(hex)
        })
      )
    })
  )
}
const input: unknown = process.argv.includes('--stdin')
  ? JSON.parse(readFileSync(0, 'utf8'))
  : palette
if (!isPalette(input))
  throw new TypeError('Expected four flavors with 24 six-digit hex colors each')
const { failures, advisories, rows } = evaluatePalette(input)
for (const flavor of flavorNames) {
  console.log(`\n${flavor}\nname         hex      WCAG/base  APCA Lc`)
  for (const row of rows.filter((row) => row.flavor === flavor)) {
    console.log(
      `${row.name.padEnd(12)} ${row.hex} ${row.ratio.toFixed(2).padStart(9)} ${row.lc.toFixed(1).padStart(8)}`,
    )
  }
}
console.log('\nAdvisories (delta E_OK < 0.03; informational; APCA is also informational):')
if (advisories.length === 0) console.log('  none')
for (const finding of advisories)
  console.log(`  ${finding.flavor} ${finding.rule} ${finding.pair}: ${finding.actual.toFixed(4)}`)
for (const failure of failures)
  console.log(
    `FAIL ${failure.flavor} ${failure.rule} ${failure.pair}: ${failure.actual.toFixed(4)} < ${failure.minimum}`,
  )
console.log(`\n${failures.length} failures`)
process.exitCode = failures.length === 0 ? 0 : 1
