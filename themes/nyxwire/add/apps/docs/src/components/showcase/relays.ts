/* Sample relays of the fictional Patchbay network: one source for the relay table, the summary
   badge above it and the route console's relay picker. */
export type RelayState = 'Serving' | 'Draining' | 'Standby'

export interface Relay {
  readonly id: string
  readonly city: string
  /** 95th percentile latency in milliseconds. */
  readonly p95: number
  /** Share of the relay's capacity in use, in percent. */
  readonly load: number
  readonly state: RelayState
}

export const relays: readonly Relay[] = [
  { id: 'fra-01', city: 'Frankfurt', p95: 11, load: 62, state: 'Serving' },
  { id: 'ams-02', city: 'Amsterdam', p95: 14, load: 48, state: 'Draining' },
  { id: 'lhr-03', city: 'London', p95: 17, load: 71, state: 'Serving' },
  { id: 'iad-01', city: 'Ashburn', p95: 23, load: 83, state: 'Serving' },
  { id: 'sjc-02', city: 'San Jose', p95: 31, load: 37, state: 'Serving' },
  { id: 'sin-01', city: 'Singapore', p95: 46, load: 9, state: 'Standby' },
]
