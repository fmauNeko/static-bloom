import { CalendarDate, type DateValue } from '@internationalized/date'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbCalendar,
  SbRangeCalendar,
  SbMonthPicker,
  SbMonthRangePicker,
  SbYearPicker,
  SbYearRangePicker,
} from '../../src/components/datetime'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

const date = new CalendarDate(2077, 11, 15)

test.each([
  ['ArrowRight', '2077-11-16'],
  ['ArrowLeft', '2077-11-14'],
  ['ArrowDown', '2077-11-22'],
  ['ArrowUp', '2077-11-08'],
  ['PageUp', '2077-10-15'],
  ['PageDown', '2077-12-15'],
  ['Home', '2077-11-14'],
  ['End', '2077-11-20'],
])('calendar %s moves grid focus to %s', async (key, expected) => {
  const screen = await renderWithProvider(SbCalendar, { props: { defaultValue: date } })
  const cell = screen.container.querySelector<HTMLElement>('[data-value="2077-11-15"]')
  cell?.focus()
  await userEvent.keyboard(`{${key}}`)
  await expect.poll(() => document.activeElement?.getAttribute('data-value')).toBe(expected)
})

test('calendar emits CalendarDate and accepts the controlled value back', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbCalendar, {
    props: { modelValue: date, 'onUpdate:modelValue': update },
  })
  await screen.getByRole('button', { name: 'Tuesday, November 16, 2077' }).click()
  expect(update).toHaveBeenCalledWith(new CalendarDate(2077, 11, 16))
  await screen.rerender({ modelValue: new CalendarDate(2077, 11, 16) })
  await expect
    .element(screen.getByRole('button', { name: 'Tuesday, November 16, 2077' }))
    .toHaveAttribute('data-selected')
})

test('calendar renders every requested month', async () => {
  const screen = await renderWithProvider(SbCalendar, {
    props: { defaultPlaceholder: date, numberOfMonths: 2 },
  })
  expect(screen.container.querySelectorAll('table')).toHaveLength(2)
})

test('calendar enforces min and max and marks unavailable dates', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbCalendar, {
    props: {
      defaultPlaceholder: date,
      minValue: date,
      maxValue: date.add({ days: 5 }),
      isDateUnavailable: (value: DateValue) => value.day === 17,
      'onUpdate:modelValue': update,
    },
  })
  for (const day of ['2077-11-14', '2077-11-21', '2077-11-17']) {
    const cell = screen.container.querySelector<HTMLElement>(`[data-value="${day}"]`)
    expect(cell?.getAttribute('aria-disabled')).toBe('true')
    cell?.click()
  }
  expect(update).not.toHaveBeenCalled()
})

test('range calendar emits selected endpoints', async () => {
  const update = vi.fn()
  const screen = await renderWithProvider(SbRangeCalendar, {
    props: { defaultPlaceholder: date, 'onUpdate:modelValue': update },
  })
  await screen.getByRole('button', { name: 'Monday, November 15, 2077' }).click()
  await screen.getByRole('button', { name: 'Thursday, November 18, 2077' }).click()
  expect(update).toHaveBeenLastCalledWith({ start: date, end: date.add({ days: 3 }) })
})

test('calendar inherits French formatting from provider', async () => {
  const screen = await renderWithProvider(SbCalendar, {
    props: { defaultPlaceholder: date },
    provider: { locale: 'fr-FR' },
  })
  await expect.element(screen.getByText('novembre 2077', { exact: true })).toBeVisible()
})

test('calendar is accessible', async () => {
  const screen = await renderWithProvider(SbCalendar, { props: { defaultPlaceholder: date } })
  await expectNoAxeViolations(screen.container)
})

test.each([
  [SbMonthPicker, 'December 2077', new CalendarDate(2077, 12, 15)],
  [SbYearPicker, '2078', new CalendarDate(2078, 11, 15)],
])('period picker selects a CalendarDate', async (component, name, expected) => {
  const update = vi.fn()
  const screen = await renderWithProvider(component, {
    props: { defaultPlaceholder: date, 'onUpdate:modelValue': update },
  })
  await screen.getByRole('button', { name, exact: true }).click()
  expect(update).toHaveBeenCalledWith(expected)
})

test.each([
  [
    SbMonthRangePicker,
    'November 2077',
    'December 2077',
    new CalendarDate(2077, 11, 1),
    new CalendarDate(2077, 12, 1),
  ],
  [SbYearRangePicker, '2077', '2078', new CalendarDate(2077, 1, 1), new CalendarDate(2078, 1, 1)],
])('period range picker selects both endpoints', async (component, first, last, start, end) => {
  const update = vi.fn()
  const screen = await renderWithProvider(component, {
    props: { defaultPlaceholder: date, 'onUpdate:modelValue': update },
  })
  await screen.getByRole('button', { name: first, exact: true }).click()
  await screen.getByRole('button', { name: last, exact: true }).click()
  expect(update).toHaveBeenLastCalledWith({ start, end })
})

test('calendar marks today computed the way the component does', async () => {
  const today = new Date()
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const screen = await renderWithProvider(SbCalendar)
  expect(screen.container.querySelector(`[data-value="${iso}"]`)?.hasAttribute('data-today')).toBe(
    true,
  )
})

test('range calendar is accessible with a selected range', async () => {
  const screen = await renderWithProvider(SbRangeCalendar, {
    props: { defaultValue: { start: date, end: date.add({ days: 3 }) } },
  })
  await expectNoAxeViolations(screen.container)
})
