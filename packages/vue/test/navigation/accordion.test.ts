import { defineComponent, h } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbAccordion,
  SbAccordionItem,
  SbAccordionTrigger,
  SbAccordionContent,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'

const fixture = (multiple = false) =>
  defineComponent({
    setup: () => () =>
      h(SbAccordion, { type: multiple ? 'multiple' : 'single', collapsible: true }, () =>
        ['Brief', 'Rewards'].map((value) =>
          h(SbAccordionItem, { value }, () => [
            h(SbAccordionTrigger, {}, () => value),
            h(SbAccordionContent, {}, () => `${value} content`),
          ]),
        ),
      ),
  })
test('single accordion closes its previously open item', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('button', { name: 'Brief', exact: true }))
  await userEvent.click(page.getByRole('button', { name: 'Rewards', exact: true }))
  await expect
    .element(page.getByRole('button', { name: 'Brief', exact: true }))
    .toHaveAttribute('aria-expanded', 'false')
  await expect.element(page.getByRole('region')).toHaveTextContent('Rewards content')
})
test('multiple accordion keeps both items open', async () => {
  await renderWithProvider(fixture(true))
  await userEvent.click(page.getByRole('button', { name: 'Brief', exact: true }))
  await userEvent.click(page.getByRole('button', { name: 'Rewards', exact: true }))
  await expect
    .element(page.getByRole('button', { name: 'Brief', exact: true }))
    .toHaveAttribute('aria-expanded', 'true')
  await expect
    .element(page.getByRole('button', { name: 'Rewards', exact: true }))
    .toHaveAttribute('aria-expanded', 'true')
})
test('accordion arrows move focus and Space toggles', async () => {
  await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('button', { name: 'Brief', exact: true }))
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('button', { name: 'Rewards', exact: true })).toHaveFocus()
  await userEvent.keyboard(' ')
  await expect
    .element(page.getByRole('button', { name: 'Rewards', exact: true }))
    .toHaveAttribute('aria-expanded', 'true')
})
test('open accordion has no axe violations', async () => {
  const screen = await renderWithProvider(fixture())
  await userEvent.click(page.getByRole('button', { name: 'Brief', exact: true }))
  await expectNoAxeViolations(screen.container)
})

test('accordion items render named slots and skip disabled entries', async () => {
  await renderWithProvider(SbAccordion, {
    props: {
      type: 'single',
      collapsible: true,
      items: [
        { value: 'routing', label: 'Routing rules' },
        { value: 'audit', label: 'Audit logs', disabled: true },
      ],
    },
    slots: { routing: () => 'Lowest latency wins' },
  })
  await expect.element(page.getByRole('button', { name: 'Audit logs' })).toBeDisabled()
  await userEvent.click(page.getByRole('button', { name: 'Routing rules' }))
  await expect.element(page.getByRole('region')).toHaveTextContent('Lowest latency wins')
})
