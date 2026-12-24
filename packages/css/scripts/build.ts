import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, resolve } from 'node:path'
import { bundleAsync } from 'lightningcss'
import manifest from '../package.json' with { type: 'json' }

const require = createRequire(import.meta.url)
const LAYER_ORDER = '@layer theme, base, components, utilities;'
/* lightningcss 1.33 rewrites a leading `@layer a, b;` statement: it drops names that later get a
   block and moves the remainder to the end of the file, which destroys the declared order. The
   bundle therefore strips every layer statement it emits and re-prepends the canonical one. */
const LAYER_STATEMENT = /^@layer\s+[\w.-]+(?:\s*,\s*[\w.-]+)*\s*;\s*$/gm

await mkdir('dist/fonts', { recursive: true })
const fontFamilies = Object.keys(manifest.devDependencies).flatMap(
  (name) => name.match(/^@fontsource-variable\/(.+)$/)?.[1] ?? [],
)
const fonts = await readFile('src/fonts.css', 'utf8')
const fontFiles = [...fonts.matchAll(/url\(['"]?\.\/fonts\/([^)'"\s]+)['"]?\)/g)].map((match) => {
  const file = match[1]
  if (!file) throw new TypeError('Font URL must include a filename')
  const family = fontFamilies.find((name) => file.startsWith(`${name}-`))
  if (!family) throw new TypeError(`No font package in package.json ships ${file}`)
  return { file, family }
})
await Promise.all(
  fontFiles.map(({ file, family }) =>
    copyFile(require.resolve(`@fontsource-variable/${family}/files/${file}`), `dist/fonts/${file}`),
  ),
)
// The fonts are under the SIL Open Font License, whose text has to travel with every copy of them.
await Promise.all(
  [...new Set(fontFiles.map(({ family }) => family))].map((family) =>
    copyFile(
      require.resolve(`@fontsource-variable/${family}/LICENSE`),
      `dist/fonts/${family}-OFL.txt`,
    ),
  ),
)

const entries = {
  'static-bloom': 'index',
  tokens: 'tokens',
  fonts: 'fonts',
  base: 'base',
  components: 'components/index',
  utilities: 'utilities',
} as const
await Promise.all(
  Object.entries(entries).map(async ([output, input]) => {
    const result = await bundleAsync({
      filename: resolve(`src/${input}.css`),
      targets: { chrome: 111 << 16, safari: (16 << 16) | (4 << 8), firefox: 128 << 16 },
      resolver: {
        resolve(specifier, from) {
          return specifier.startsWith('.') || isAbsolute(specifier)
            ? resolve(dirname(from), specifier)
            : require.resolve(specifier)
        },
        read: (file) => readFile(file, 'utf8'),
      },
    })
    const code = result.code.toString()
    const css =
      output === 'static-bloom' ? `${LAYER_ORDER}\n${code.replace(LAYER_STATEMENT, '')}` : code
    if (/^\s*@import\b/m.test(css)) throw new Error(`Unresolved @import left in dist/${output}.css`)
    await writeFile(`dist/${output}.css`, css)
  }),
)
