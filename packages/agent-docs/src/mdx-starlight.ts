import { fence } from './markdown.ts'

const ASIDE_LABELS: Readonly<Record<string, string>> = {
  note: 'Note',
  tip: 'Tip',
  caution: 'Caution',
  danger: 'Danger',
}

interface StarlightContent {
  readonly attr: (name: string) => string | undefined
  readonly content: () => string
  readonly code: () => string
}

export function renderStarlight(
  name: string,
  { attr, content, code }: StarlightContent,
): string | undefined {
  switch (name) {
    case 'Tabs':
    case 'Steps':
    case 'CardGrid':
    case 'FileTree':
      return content()
    case 'TabItem':
      return `#### ${attr('label') ?? ''}\n\n${content()}`
    case 'Aside': {
      const type = attr('type') ?? 'note'
      const title = attr('title')
      const label = `${ASIDE_LABELS[type] ?? 'Note'}${title === undefined ? '' : `: ${title}`}`
      const body = content()
        .split('\n')
        .map((line) => (line === '' ? '>' : `> ${line}`))
        .join('\n')
      return `> **${label}**\n>\n${body}`
    }
    case 'Card': {
      const children = content()
      return `**${attr('title') ?? ''}**${children === '' ? '' : `\n\n${children}`}`
    }
    case 'LinkCard': {
      const description = attr('description')
      const link = `[${attr('title') ?? ''}](${attr('href') ?? ''})`
      return `- ${link}${description === undefined ? '' : `: ${description}`}`
    }
    case 'LinkButton':
      return `[${content()}](${attr('href') ?? ''})`
    case 'Badge':
      return `**${attr('text') ?? ''}**`
    case 'Icon': {
      const label = attr('label')
      return `(${label ?? attr('name') ?? ''} icon)`
    }
    case 'Code': {
      const lang = attr('lang') ?? ''
      const title = attr('title')
      return fence(code(), `${lang}${title === undefined ? '' : ` title="${title}"`}`)
    }
    default:
      return undefined
  }
}
