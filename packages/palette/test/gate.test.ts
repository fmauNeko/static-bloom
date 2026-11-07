import { spawnSync } from 'node:child_process'
import { expect, test } from 'vitest'
import { palette } from '../src/palette.ts'
import { evaluatePalette, flavorNames } from '../scripts/gate.ts'
import { badPalette } from './bad-palette.ts'

test.each(flavorNames)('%s satisfies every contrast and identity rule', (flavor) => {
  expect(evaluatePalette(palette).failures.filter((failure) => failure.flavor === flavor)).toEqual(
    [],
  )
})

test('bad fixture reports the exact independent broken rule names', () => {
  const failures = evaluatePalette(badPalette).failures.filter(
    (failure) => failure.flavor === 'midnight',
  )
  expect([...new Set(failures.map((failure) => failure.rule))].sort()).toEqual([
    'accent-contrast',
    'accent-distance',
    'game-identity',
    'onAccent-contrast',
    'overlay0-contrast',
    'overlay1-contrast',
    'overlay2-contrast',
    'subtext0-contrast',
    'subtext1-contrast',
    'text-contrast',
  ])
  expect(failures).toContainEqual(
    expect.objectContaining({
      rule: 'accent-distance',
      pair: 'ember/sodium',
      actual: 0,
      minimum: 0.06,
    }),
  )
  expect(failures).toContainEqual(
    expect.objectContaining({
      rule: 'game-identity',
      pair: 'laser/#ff003c',
      actual: 0,
      minimum: 0.07,
    }),
  )
})

test('check CLI exits 1 for the bad fixture and prints its rule failures', () => {
  const result = spawnSync(process.execPath, ['scripts/check.ts', '--stdin'], {
    cwd: new URL('..', import.meta.url),
    input: JSON.stringify(badPalette),
    encoding: 'utf8',
  })
  expect(result.status, result.stderr).toBe(1)
  expect(result.stdout).toContain('FAIL midnight game-identity laser/#ff003c')
  expect(result.stdout).toContain('FAIL midnight text-contrast text/base')
})

test.each([
  [
    'text',
    [
      ['crust', 7],
      ['mantle', 7],
      ['base', 7],
      ['surface0', 7],
      ['surface1', 4.5],
      ['surface2', 4.5],
    ],
  ],
  [
    'subtext1',
    [
      ['crust', 4.5],
      ['mantle', 4.5],
      ['base', 4.5],
      ['surface0', 4.5],
    ],
  ],
  [
    'subtext0',
    [
      ['crust', 4.5],
      ['mantle', 4.5],
      ['base', 4.5],
    ],
  ],
  ['overlay2', [['base', 3]]],
  [
    'overlay1',
    [
      ['base', 3],
      ['mantle', 3],
    ],
  ],
  ['overlay0', [['base', 1.4]]],
  [
    'plasma',
    [
      ['crust', 4.5],
      ['mantle', 4.5],
      ['base', 4.5],
      ['surface0', 4.5],
    ],
  ],
] as const)(
  'rejects all required %s background pairs at their contract thresholds',
  (name, pairs) => {
    const failures = evaluatePalette(badPalette).failures.filter(
      (failure) =>
        failure.flavor === 'midnight' &&
        failure.pair.startsWith(`${name}/`) &&
        failure.rule.endsWith('-contrast'),
    )
    expect(failures.map(({ pair, minimum }) => [pair, minimum]).sort()).toEqual(
      pairs.map(([bg, min]) => [`${name}/${bg}`, min]).sort(),
    )
  },
)

test('brand and popular theme proximity are advisory only', () => {
  const proposed = {
    ...palette,
    midnight: { ...palette.midnight, base: '#262335', plasma: '#22d8e2' },
  }
  const result = evaluatePalette(proposed)
  expect(result.advisories).toContainEqual({
    flavor: 'midnight',
    rule: 'brand-proximity',
    pair: 'plasma/#22d8e2',
    actual: 0,
    minimum: 0.03,
  })
  expect(result.advisories).toContainEqual({
    flavor: 'midnight',
    rule: 'theme-proximity',
    pair: 'base/Synthwave84 #262335',
    actual: 0,
    minimum: 0.03,
  })
  expect(result.failures.some(({ rule }) => rule.endsWith('-proximity'))).toBe(false)
})

test('evaluation leaves its input untouched and reports signed informational APCA', () => {
  const before = JSON.stringify(palette)
  const result = evaluatePalette(palette)
  expect(JSON.stringify(palette)).toBe(before)
  expect(result.rows).toHaveLength(96)
  expect(
    result.rows.find(({ flavor, name }) => flavor === 'midnight' && name === 'text')?.lc,
  ).toBeLessThan(0)
  expect(
    result.rows.find(({ flavor, name }) => flavor === 'daybreak' && name === 'text')?.lc,
  ).toBeGreaterThan(0)
})

test('check CLI exits 0 for frozen colors and prints all flavor tables and advisories', () => {
  const result = spawnSync(process.execPath, ['scripts/check.ts'], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
  })
  expect(result.status, result.stderr).toBe(0)
  expect(result.stdout).toContain('0 failures')
  expect(result.stdout).toContain('Advisories')
  for (const name of flavorNames) expect(result.stdout).toContain(`\n${name}\nname`)
})
