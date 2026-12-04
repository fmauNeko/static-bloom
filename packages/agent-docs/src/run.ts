/* Build step of every published package: `node ../agent-docs/src/run.ts` from the package
   directory writes its dist/docs. */
import path from 'node:path'
import { generate } from './generate.ts'

const started = performance.now()
const result = await generate(process.cwd())
const seconds = ((performance.now() - started) / 1000).toFixed(1)
const kilobytes = (result.bytes / 1024).toFixed(0)
const where = path.relative(process.cwd(), result.outDir).split(path.sep).join('/')
console.log(
  `agent-docs: ${result.manifest.name} ${result.manifest.version}: ${result.files.length} Markdown files, ${kilobytes} KB in ${where} (${seconds}s)`,
)
