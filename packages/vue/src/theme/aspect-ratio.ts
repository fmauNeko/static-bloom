import { tv } from '../utils'

export const aspectRatio = tv({
  base: 'relative w-full overflow-hidden rounded-lg bg-canvas-sunken [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover',
})
