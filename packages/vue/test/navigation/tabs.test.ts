import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbTabs,
  SbTabsList,
  SbTabsTrigger,
  SbTabsContent,
  SbTabsIndicator,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'

const fixture = (manual = false) =>
  defineComponent({
    setup() {
      const value = ref<string | number>('phone')
      return () =>
        h(
          SbTabs,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (next: string | number) => {
              value.value = next
            },
            activationMode: manual ? 'manual' : 'automatic',
          },
          () => [
            h(SbTabsList, { 'aria-label': 'Phone apps' }, () => [
              h(SbTabsTrigger, { value: 'phone' }, () => 'Phone'),
              h(SbTabsTrigger, { value: 'locked', disabled: true }, () => 'Locked'),
              h(SbTabsTrigger, { value: 'jobs' }, () => 'Jobs'),
              h(SbTabsIndicator),
            ]),
            h(SbTabsContent, { value: 'phone' }, () => 'Contacts'),
            h(SbTabsContent, { value: 'jobs' }, () => 'Job board'),
            h('output', { 'aria-label': 'Selected app' }, String(value.value)),
          ],
        )
    },
  })

test('tabs expose linked roles and selected state', async () => {
  await renderWithProvider(fixture())
  await expect
    .element(page.getByRole('tab', { name: 'Phone', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Contacts')
})
test('arrow navigation skips disabled tabs and activates automatically', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('tab', { name: 'Phone', exact: true }))
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(page.getByRole('tab', { name: 'Jobs', exact: true })).toHaveFocus()
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Job board')
})
test('manual tabs wait for Enter before activation', async () => {
  await renderWithProvider(fixture(true))
  await userEvent.click(page.getByRole('tab', { name: 'Phone', exact: true }))
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Contacts')
  await userEvent.keyboard('{Enter}')
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Job board')
})
test('tabs round trip v-model through the parent', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('tab', { name: 'Jobs', exact: true }))
  await expect.element(page.getByRole('status', { name: 'Selected app' })).toHaveTextContent('jobs')
})
test('tabs have no axe violations', async () => {
  const screen = await renderWithProvider(fixture())
  await expectNoAxeViolations(screen.container)
})

test('tabs items select the first enabled tab and render named panels', async () => {
  await renderWithProvider(SbTabs, {
    props: {
      label: 'Endpoint views',
      items: [
        { value: 'history', label: 'History', disabled: true },
        { value: 'overview', label: 'Overview' },
      ],
    },
    slots: { overview: () => 'Traffic summary' },
  })
  await expect.element(page.getByRole('tablist', { name: 'Endpoint views' })).toBeVisible()
  await expect
    .element(page.getByRole('tab', { name: 'Overview' }))
    .toHaveAttribute('aria-selected', 'true')
  await expect
    .element(page.getByRole('tabpanel', { name: 'Overview' }))
    .toHaveTextContent('Traffic summary')
})
