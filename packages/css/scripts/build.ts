import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, resolve } from 'node:path'
import { bundleAsync } from 'lightningcss'

const require = createRequire(import.meta.url)
await mkdir('dist/fonts', { recursive: true })
const fonts = await readFile('src/fonts.css', 'utf8')
await Promise.all(
  [...fonts.matchAll(/url\(['"]?\.\/fonts\/([^)'"\s]+)['"]?\)/g)].map(async (match) => {
    const file = match[1]
    if (!file) throw new TypeError('Font URL must include a filename')
    const family = file.startsWith('jetbrains-mono-') ? 'jetbrains-mono' : file.split('-')[0]
    await copyFile(
      require.resolve(`@fontsource-variable/${family}/files/${file}`),
      `dist/fonts/${file}`,
    )
  }),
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
    await writeFile(`dist/${output}.css`, result.code)
  }),
)
