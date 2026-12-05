import type { APIRoute } from 'astro'
import { details, docPackages, readDocFile, summary } from '../lib/agent-docs'

export const GET: APIRoute = () => {
  const text = [
    '# Static Bloom',
    `> ${summary}`,
    details,
    readDocFile('css', 'foundations/flavors.md'),
    ...docPackages.map((id) => readDocFile(id, 'index.md')),
  ]
    .map((part) => part.trimEnd())
    .join('\n\n')
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
