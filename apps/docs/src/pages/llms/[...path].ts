import type { APIRoute, GetStaticPaths } from 'astro'
import { type DocPackage, docPackages, readDocFile, readPackageDocs } from '../../lib/agent-docs'

interface Props {
  id: DocPackage
  paths: string[]
}

export const getStaticPaths = (() =>
  docPackages.flatMap((id) => {
    const paths = readPackageDocs(id).files.map((file) => file.path)
    return [
      { params: { path: `${id}.txt` }, props: { id, paths } satisfies Props },
      ...paths.map((path) => ({
        params: { path: `${id}/${path}` },
        props: { id, paths: [path] } satisfies Props,
      })),
    ]
  })) satisfies GetStaticPaths

export const GET: APIRoute<Props> = ({ props, params }) => {
  const text = props.paths.map((path) => readDocFile(props.id, path).trimEnd()).join('\n\n')
  const type = params['path']?.endsWith('.md') ? 'text/markdown' : 'text/plain'
  return new Response(`${text}\n`, { headers: { 'Content-Type': `${type}; charset=utf-8` } })
}
