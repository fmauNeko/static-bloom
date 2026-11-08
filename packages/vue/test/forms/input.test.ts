import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbInput,
  SbInputGroup,
  SbInputGroupAddon,
  SbLabel,
  SbTextarea,
} from '../../src/components/forms'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('input round trips edits and parent updates', async () => {
  const value = ref('V')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbInput, {
          modelValue: value.value,
          'onUpdate:modelValue': (v: string | number) => {
            value.value = String(v)
          },
          'aria-label': 'Alias',
        }),
    ),
  )
  await userEvent.fill(screen.getByRole('textbox'), 'Nyx')
  expect(value.value).toBe('Nyx')
  value.value = 'Echo'
  await expect.element(screen.getByRole('textbox')).toHaveValue('Echo')
})

test.each(['text', 'email', 'password', 'search', 'number', 'tel', 'url'] as const)(
  'supports the CEF safe %s type',
  async (type) => {
    const screen = await renderWithProvider(SbInput, {
      props: { type },
      attrs: { 'aria-label': 'Value' },
    })
    expect(screen.container.querySelector('input')?.type).toBe(type)
  },
)

test('invalid and disabled input states reach the native control', async () => {
  const screen = await renderWithProvider(SbInput, {
    props: { invalid: true, disabled: true },
    attrs: { 'aria-label': 'Alias' },
  })
  await expect.element(screen.getByRole('textbox')).toBeDisabled()
  await expect.element(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
})

test('label click focuses its associated input with slot adornments', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h('div', [
          h(SbLabel, { for: 'alias' }, () => 'Alias'),
          h(SbInput, { id: 'alias' }, { leading: () => '@', trailing: () => 'NC' }),
        ]),
    ),
  )
  await userEvent.click(screen.getByText('Alias', { exact: true }))
  await expect.element(screen.getByRole('textbox')).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('input group preserves addon content and input semantics', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbInputGroup, {}, () => [
          h(SbInputGroupAddon, {}, () => 'EDS'),
          h(SbInput, { 'aria-label': 'Balance', defaultValue: '500' }),
        ]),
    ),
  )
  await expect.element(screen.getByText('EDS')).toBeVisible()
  await expect.element(screen.getByRole('textbox')).toHaveValue('500')
  await expectNoAxeViolations(screen.container)
})

test('textarea round trips multiline text', async () => {
  const value = ref('')
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbTextarea, {
          modelValue: value.value,
          'onUpdate:modelValue': (v: string | number) => {
            value.value = String(v)
          },
          'aria-label': 'History',
        }),
    ),
  )
  await userEvent.fill(screen.getByRole('textbox'), 'Watson\nAfter dark')
  expect(value.value).toBe('Watson\nAfter dark')
  value.value = 'Heywood'
  await expect.element(screen.getByRole('textbox')).toHaveValue('Heywood')
  await expectNoAxeViolations(screen.container)
})

test('textarea autoResize grows with its content', async () => {
  const screen = await renderWithProvider(SbTextarea, {
    props: { autoResize: true },
    attrs: { 'aria-label': 'History' },
  })
  const initialHeight =
    screen.container.querySelector('textarea')?.getBoundingClientRect().height ?? 0
  await userEvent.fill(
    screen.getByRole('textbox'),
    Array.from({ length: 20 }, () => 'Night City').join('\n'),
  )
  await expect
    .poll(() => screen.container.querySelector('textarea')?.getBoundingClientRect().height)
    .toBeGreaterThan(initialHeight)
})
