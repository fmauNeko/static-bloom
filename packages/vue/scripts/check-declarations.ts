/* vue-tsc leaves out the declaration of a component whose type it cannot write, without an error,
   and the package then types that component as `any`. This fails the build instead. */
import { existsSync, globSync } from 'node:fs'

const missing = globSync('**/*.vue', { cwd: 'src' }).filter(
  (file) => !existsSync(`dist/${file}.d.ts`),
)
if (missing.length > 0) {
  console.error(
    `No declarations for these components; annotate their slots or props:\n${missing.join('\n')}`,
  )
  process.exit(1)
}
