import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { defineComponent, h } from 'vue'
import {
  SbChip,
  SbIconButton,
  SbCode,
  SbEmpty,
  SbLayout,
  SbList,
  SbMeter,
  SbStat,
} from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbChip remove button is named and emits remove', async () => {
  const onRemove = vi.fn()
  const screen = await renderWithProvider(SbChip, {
    props: { intent: 'info', removeLabel: 'Remove Arc filter', onRemove },
    slots: { default: 'Arc filter' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Remove Arc filter' }))
  expect(onRemove).toHaveBeenCalledTimes(1)
  await expectNoAxeViolations(screen.container)
})

test('SbCode block is a focusable scroll region and inline code stays inline', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbLayout, { layout: 'stack' }, () => [
        h(SbCode, { block: true }, () => 'pnpm --filter @static-bloom/vue dev'),
        h('p', ['Run ', h(SbCode, null, () => 'routeList()'), ' first.']),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  expect(screen.container.querySelector('pre')?.getAttribute('tabindex')).toBe('0')
  expect(screen.getByText('routeList()').element().tagName).toBe('CODE')
  await expectNoAxeViolations(screen.container)
})

test('SbMeter, SbStat, SbEmpty and SbList render their native semantics', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h('div', [
        h(SbMeter, { label: 'Storage use', value: 72, low: 55, high: 85, optimum: 25 }),
        h(SbStat, { label: 'Round-trip time', value: 7, detail: 'Milliseconds' }),
        h(SbEmpty, { title: 'No replay sessions', description: 'Start a replay first.' }),
        h(SbList, { ordered: true, items: ['Read the status', 'Check the logs'] }),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect
    .element(screen.getByRole('meter', { name: 'Storage use' }))
    .toHaveAttribute('value', '72')
  await expect.element(screen.getByRole('term')).toHaveTextContent('Round-trip time')
  await expect.element(screen.getByText('No replay sessions')).toBeVisible()
  expect(screen.getByRole('listitem').all()).toHaveLength(2)
  await expectNoAxeViolations(screen.container)
})

test('SbIconButton names an icon-only button through its label', async () => {
  const onClick = vi.fn()
  const screen = await renderWithProvider(SbIconButton, {
    props: { label: 'Attach filter', onClick },
    slots: { default: '+' },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Attach filter' }))
  expect(onClick).toHaveBeenCalledTimes(1)
  await expectNoAxeViolations(screen.container)
})
