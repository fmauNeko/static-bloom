import type { APIRoute } from 'astro'
import {
  details,
  docPackages,
  isFoundation,
  readDocFile,
  readPackageDocs,
  summary,
} from '../lib/agent-docs'

export const GET: APIRoute = () => {
  const foundations = readPackageDocs('css')
    .files.filter(isFoundation)
    .map((file) => readDocFile('css', file.path))
  const packageFiles = docPackages.flatMap((id) =>
    readPackageDocs(id)
      .files.filter((file) => !isFoundation(file))
      .map((file) => readDocFile(id, file.path)),
  )
  const text = ['# Static Bloom', `> ${summary}`, details, ...foundations, ...packageFiles]
    .map((part) => part.trimEnd())
    .join('\n\n')
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
