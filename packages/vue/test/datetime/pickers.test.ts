import { CalendarDate } from '@internationalized/date'
import { expect, test, vi } from 'vitest'
import { defineComponent, h, type Component } from 'vue'
import { page, userEvent } from 'vitest/browser'
import { SbDatePicker, SbDateRangePicker } from '../../src/components/datetime'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const date = new CalendarDate(2077, 11, 15)

test.each([SbDatePicker, SbDateRangePicker])(
  'picker opens in a portal and Escape restores trigger focus',
  async (component) => {
    const screen = await renderWithProvider(component, {
      props: { defaultPlaceholder: date, label: 'Event dates' },
    })
    const trigger = screen.getByRole('button', { name: 'Open calendar' })
    await trigger.click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    expect(screen.container.querySelector('[role="dialog"]')).toBeNull()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
  },
)

test('date picker selects CalendarDate and closes when requested', async () => {
  const update = vi.fn()
  await renderWithProvider(SbDatePicker, {
    props: {
      defaultPlaceholder: date,
      label: 'Event date',
      closeOnSelect: true,
      'onUpdate:modelValue': update,
    },
  })
  await page.getByRole('button', { name: 'Open calendar' }).click()
  await page.getByRole('button', { name: 'Tuesday, November 16, 2077' }).click()
  expect(update).toHaveBeenCalledWith(new CalendarDate(2077, 11, 16))
  await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
})

test.each<Component>([SbDatePicker, SbDateRangePicker])(
  'open picker paints above a z-indexed app layer',
  async (component) => {
    // In-game pages stack full-screen shells with their own z-index; the portalled calendar must
    // still be the topmost element where it is drawn.
    const Harness = defineComponent(
      () => () =>
        h('div', { style: 'position: fixed; inset: 0; z-index: 10; pointer-events: auto' }, [
          h(component, { defaultPlaceholder: date, label: 'Event dates' }),
        ]),
    )
    await renderWithProvider(Harness)
    await page.getByRole('button', { name: 'Open calendar' }).click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await Promise.all(document.getAnimations().map((animation) => animation.finished))
    const dialog = page.getByRole('dialog').element()
    const box = dialog.getBoundingClientRect()
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
    expect(dialog.contains(hit)).toBe(true)
  },
)

test.each<Component>([SbDatePicker, SbDateRangePicker])(
  'open picker has no axe violations',
  async (component) => {
    const Harness = defineComponent(
      () => () => h('main', [h(component, { defaultPlaceholder: date, label: 'Event dates' })]),
    )
    await renderWithProvider(Harness)
    await page.getByRole('button', { name: 'Open calendar' }).click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await Promise.all(document.getAnimations().map((animation) => animation.finished))
    await expectNoAxeViolations(document.body)
  },
)
