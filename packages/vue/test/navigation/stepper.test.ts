import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  SbStepper,
  SbStepperItem,
  SbStepperTrigger,
  SbStepperIndicator,
  SbStepperTitle,
  SbStepperDescription,
  SbStepperSeparator,
} from '../../src/components/navigation'
import { renderWithProvider, expectNoAxeViolations } from '../helpers'
const Fixture = defineComponent({
  setup() {
    const step = ref<number | undefined>(1)
    return () =>
      h(
        SbStepper,
        {
          modelValue: step.value,
          'onUpdate:modelValue': (value: number | undefined) => {
            step.value = value
          },
        },
        () =>
          ['Meet fixer', 'Collect shard', 'Extract'].map((title, index) =>
            h(SbStepperItem, { step: index + 1, 'data-testid': `step-${index + 1}` }, () => [
              h(SbStepperTrigger, {}, () => [
                h(SbStepperIndicator, {}, () => String(index + 1)),
                h(SbStepperTitle, { as: 'span' }, () => title),
              ]),
              h(SbStepperDescription, {}, () => `Mission stage ${index + 1}`),
              ...(index < 2 ? [h(SbStepperSeparator)] : []),
            ]),
          ),
      )
  },
})
test('linear stepper prevents skipping to the third stage', async () => {
  await renderWithProvider(Fixture)
  await expect.element(page.getByRole('button', { name: '3 Extract' })).toBeDisabled()
})
test('stepper progression marks earlier stage completed', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: '2 Collect shard' }))
  await expect.element(page.getByTestId('step-1')).toHaveAttribute('data-state', 'completed')
  await expect.element(page.getByTestId('step-2')).toHaveAttribute('data-state', 'active')
})
test('stepper keyboard moves focus and activates next stage', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{Enter}')
  await expect.element(page.getByTestId('step-2')).toHaveAttribute('data-state', 'active')
})
test('stepper has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})

test('stepper items announce completed steps by the default indicator', async () => {
  await renderWithProvider(SbStepper, {
    props: {
      defaultValue: 2,
      items: ['Select endpoint', { title: 'Review route', description: 'Check the hops' }],
    },
  })
  await expect
    .element(page.getByRole('button', { name: 'Completed: Select endpoint' }))
    .toBeVisible()
  await expect.element(page.getByRole('button', { name: '2 Review route' })).toBeVisible()
  await expect.element(page.getByText('Check the hops')).toBeVisible()
})
