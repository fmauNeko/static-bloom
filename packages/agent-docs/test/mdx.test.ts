import { describe, expect, it } from 'vitest'
import { resolveLinks } from '../src/generate.ts'
import type { DocFile } from '../src/generate.ts'
import { firstSentence, splitSections, stripCode, tidy } from '../src/markdown.ts'
import { convertMdx, MdxConversionError } from '../src/mdx.ts'
import type { WidgetRenderer } from '../src/mdx.ts'

const file = '/docs/src/content/docs/vue/overlays.mdx'
const raw: Record<string, string> = {
  '/docs/src/components/DialogDemo.vue': '<template>\n  <SbDialog />\n</template>\n',
}
const readFile = (target: string): string => {
  const content = raw[target.replace(/\\/g, '/').replace(/^[A-Z]:/, '')]
  if (content === undefined) throw new Error(`unexpected read ${target}`)
  return content
}

function convert(body: string, widgets?: WidgetRenderer): string {
  const source = `---\ntitle: Overlays\ndescription: Dialogs and menus.\nsidebar:\n  order: 2\n---\n\n${body}`
  return convertMdx(source, {
    file,
    route: 'vue/overlays',
    readFile,
    ...(widgets ? { widgets } : {}),
  }).body
}

describe('convertMdx', () => {
  it('reads the title and description from the frontmatter', () => {
    const page = convertMdx('---\ntitle: Palette\ndescription: "Every color."\n---\n\nText.\n', {
      file,
      route: 'foundations/palette',
    })
    expect(page).toEqual({ title: 'Palette', description: 'Every color.', body: 'Text.\n' })
  })

  it('drops imports and exports', () => {
    const body = convert(
      "import { Code } from '@astrojs/starlight/components'\nimport {\n  Aside,\n} from '@astrojs/starlight/components'\n\nexport const demo = `<p>x</p>`\n\nProse.",
    )
    expect(body).toBe('Prose.\n')
  })

  it('inlines a ?raw listing as a fenced block with its title', () => {
    const body = convert(
      'import { Code } from \'@astrojs/starlight/components\'\nimport source from \'../../../components/DialogDemo.vue?raw\'\n\n<Code code={source} lang="vue" title="DialogDemo.vue" />',
    )
    expect(body).toBe(
      '```vue title="DialogDemo.vue"\n<template>\n  <SbDialog />\n</template>\n```\n',
    )
  })

  it('keeps the HTML of a plain demo as an html block', () => {
    const body = convert(
      'import Demo from \'../../../components/Demo.astro\'\n\n<Demo label="Buttons">\n  <button class="sb-btn">\n    Go{\' \'}\n  </button>\n</Demo>',
    )
    expect(body).toBe('```html\n<button class="sb-btn">\n  Go \n</button>\n```\n')
  })

  it('includes island source once when a matching raw listing follows, and inlines it otherwise', () => {
    const imports =
      "import { Code } from '@astrojs/starlight/components'\nimport Demo from '../../../components/Demo.astro'\nimport DialogDemo from '../../../components/DialogDemo.vue'\nimport source from '../../../components/DialogDemo.vue?raw'\n\n"
    const followed = convert(
      `${imports}<Demo label="Dialog">\n  <DialogDemo client:visible />\n</Demo>\n\n<Code code={source} lang="vue" />`,
    )
    expect(followed).toBe('```vue\n<template>\n  <SbDialog />\n</template>\n```\n')
    const alone = convert(
      `${imports}<Demo label="Dialog">\n  <DialogDemo client:visible />\n</Demo>`,
    )
    expect(alone).toBe(
      '```vue title="DialogDemo.vue"\n<template>\n  <SbDialog />\n</template>\n```\n',
    )
  })

  it('renders a CssDemo as the HTML it shows, from an export or an inline literal', () => {
    const imports = "import CssDemo from '../../../components/css-docs/CssDemo.astro'\n\n"
    const exported = convert(
      `${imports}export const markup = \`<span class="sb-badge">New</span>\`\n\n<CssDemo label="Badge" code={markup} title="Badge" />`,
    )
    expect(exported).toBe('```html title="Badge"\n<span class="sb-badge">New</span>\n```\n')
    const inline = convert(`${imports}<CssDemo label="Field" code={\`<fieldset>\n</fieldset>\`} />`)
    expect(inline).toBe('```html\n<fieldset>\n</fieldset>\n```\n')
  })

  it('turns an Aside into a labelled blockquote', () => {
    const imports = "import { Aside } from '@astrojs/starlight/components'\n\n"
    expect(convert(`${imports}<Aside>\nKeep it **short**.\n</Aside>`)).toBe(
      '> **Note**\n>\n> Keep it **short**.\n',
    )
    expect(
      convert(`${imports}<Aside type="caution" title="Glow budget">\nOne.\n\nTwo.\n</Aside>`),
    ).toBe('> **Caution: Glow budget**\n>\n> One.\n>\n> Two.\n')
  })

  it('keeps the list inside Steps, code included', () => {
    const body = convert(
      "import { Steps } from '@astrojs/starlight/components'\n\n<Steps>\n\n1. Install.\n\n   ```sh\n   pnpm add @static-bloom/css\n   ```\n\n2. Import.\n\n</Steps>",
    )
    expect(body).toBe(
      '1. Install.\n\n   ```sh\n   pnpm add @static-bloom/css\n   ```\n\n2. Import.\n',
    )
  })

  it('turns Tabs into #### subsections', () => {
    const body = convert(
      'import { TabItem, Tabs } from \'@astrojs/starlight/components\'\n\n<Tabs syncKey="stack">\n  <TabItem label="CSS">\n\nUse classes.\n\n  </TabItem>\n  <TabItem label="Vue">\n\nUse components.\n\n  </TabItem>\n</Tabs>',
    )
    expect(body).toBe('#### CSS\n\nUse classes.\n\n#### Vue\n\nUse components.\n')
  })

  it('turns cards, link cards, link buttons and badges into Markdown', () => {
    const body = convert(
      'import { Badge, Card, CardGrid, LinkButton, LinkCard } from \'@astrojs/starlight/components\'\n\n<CardGrid>\n  <Card title="Flavors" icon="moon">\n    Four of them.\n  </Card>\n</CardGrid>\n\n<LinkCard\n  title="Setup"\n  href="/starlight/setup/"\n  description="Install it."\n/>\n\n<LinkButton href="/vue/" icon="right-arrow">\n  Vue\n</LinkButton> and <Badge text="New" />',
    )
    expect(body).toBe(
      '**Flavors**\n\nFour of them.\n\n- [Setup](/starlight/setup/): Install it.\n\n[Vue](/vue/) and **New**\n',
    )
  })

  it('renders known data widgets and throws on an unhandled imported widget', () => {
    const widgets: WidgetRenderer = (name, context) =>
      name === 'PaletteTable' ? `| Flavor |\n| --- |\n| ${context.attr('flavor')} |` : undefined
    const body = convert(
      "import PaletteTable from '../../../components/PaletteTable.astro'\nimport ContrastGate from '../../../components/ContrastGate.astro'\n\nIntro.\n\n<PaletteTable flavor=\"dusk\" />",
      widgets,
    )
    expect(body).toBe('Intro.\n\n| Flavor |\n| --- |\n| dusk |\n')
  })

  it('preserves fenced JSX, escapes inline JSX, and removes comments', () => {
    const body = convert(
      'Wrap it in `<SbProvider flavor="dusk">`.{/* note */}\n\n```vue\n<SbProvider>\n  <App />\n</SbProvider>\n```',
    )
    expect(body).toBe(
      'Wrap it in <code>&lt;SbProvider flavor="dusk"&gt;</code>.\n\n```vue\n<SbProvider>\n  <App />\n</SbProvider>\n```\n',
    )
  })

  it('turns page-local anchors into route links', () => {
    expect(convert('See [the menu](#sbmenubar).')).toBe(
      'See [the menu](/vue/overlays/#sbmenubar).\n',
    )
  })

  it('throws on an element it does not know', () => {
    expect(() => convert('<Mystery />')).toThrow(MdxConversionError)
    const unknown = "import Mystery from './Mystery.astro'\n\n"
    expect(() => convert(unknown + '<Mystery />')).toThrow(/unsupported component <Mystery>/)
    expect(() => convert(unknown + '<Demo><Mystery /></Demo>\n\n```html\nx\n```')).toThrow(
      /unsupported component <Mystery>/,
    )
    expect(() => convert('<Aside>\nopen')).toThrow(/not closed/)
  })
})

describe('resolveLinks', () => {
  const doc = (path: string, content: string, route?: string, whole = true): DocFile => ({
    path,
    title: path,
    description: '',
    content,
    ...(route === undefined ? {} : { route }),
    whole,
  })

  it('links inside the package relatively and outside it absolutely', () => {
    const family = doc('families/overlays.md', '# Overlays\n\n## Notes\n', 'vue/overlays')
    const dialog = doc('components/dialog.md', '# SbDialog\n\n## Keyboard\n', 'vue/overlays', false)
    const flavors = doc(
      'foundations/flavors.md',
      '# Flavors\n\n## Accents\n',
      'foundations/flavors',
    )
    const index = doc(
      'index.md',
      [
        '[a](/vue/overlays/#sbdialog)',
        '[b](/vue/overlays/#keyboard)',
        '[c](/vue/overlays/)',
        '[d](/foundations/flavors/#accents)',
        '[e](/foundations/flavors/#missing)',
        '[f](/tailwind/merging/#cn)',
        '```md\n[g](/vue/overlays/)\n```',
      ].join('\n'),
      'vue/index',
    )
    resolveLinks([family, dialog, flavors, index])
    expect(index.content).toBe(
      [
        '[a](components/dialog.md)',
        '[b](components/dialog.md#keyboard)',
        '[c](families/overlays.md)',
        '[d](foundations/flavors.md#accents)',
        '[e](foundations/flavors.md)',
        '[f](https://static-bloom.dissidence.ovh/tailwind/merging/#cn)',
        '```md\n[g](/vue/overlays/)\n```',
      ].join('\n'),
    )
  })

  it('walks up from nested files', () => {
    const flavors = doc('foundations/flavors.md', '# Flavors\n', 'foundations/flavors')
    const dialog = doc(
      'components/dialog.md',
      'See [flavors](/foundations/flavors/).',
      'vue/overlays',
      false,
    )
    resolveLinks([flavors, dialog])
    expect(dialog.content).toBe('See [flavors](../foundations/flavors.md).')
  })
})

describe('markdown helpers', () => {
  it('splits sections outside fenced code only', () => {
    const { intro, sections } = splitSections(
      'Intro.\n\n## A\n\n```md\n## not a heading\n```\n\n## B\nb',
    )
    expect(intro).toBe('Intro.')
    expect(sections.map((section) => section.heading)).toEqual(['A', 'B'])
  })

  it('takes the first sentence of the first paragraph', () => {
    expect(firstSentence('```ts\nx.\n```\n\nA [modal](/x/) window. More.')).toBe('A modal window.')
  })

  it('strips code and tidies blank lines', () => {
    expect(stripCode('a `<B>` c\n```\n<D />\n```')).toBe('a  c')
    expect(tidy('\n\na  \n\n\n\nb\n```\n\n\n```\n')).toBe('a\n\nb\n\n```\n\n\n```\n')
  })
})
