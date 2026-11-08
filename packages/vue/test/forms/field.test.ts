import { defineComponent, h } from 'vue'
import { expect, test, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbField,
  SbFieldLabel,
  SbFieldDescription,
  SbFieldError,
  SbForm,
  SbInput,
} from '../../src/components/forms'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('field associates its label and descriptions with the input', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbField, { invalid: true }, () => [
          h(SbFieldLabel, {}, () => 'Alias'),
          h(SbInput),
          h(SbFieldDescription, { id: 'alias-hint' }, () => 'Public name'),
          h(SbFieldError, { id: 'alias-error' }, () => 'Alias is taken'),
        ]),
    ),
  )
  const input = screen.getByRole('textbox', { name: 'Alias' })
  await expect.element(input).toHaveAttribute('aria-invalid', 'true')
  expect(input.element().getAttribute('aria-describedby')?.split(' ').sort()).toEqual([
    'alias-error',
    'alias-hint',
  ])
  await userEvent.click(screen.getByText('Alias', { exact: true }))
  await expect.element(input).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('field disables its native control', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbField, { disabled: true }, () => [h(SbFieldLabel, {}, () => 'Alias'), h(SbInput)]),
    ),
  )
  await expect.element(screen.getByRole('textbox')).toBeDisabled()
})

test('form validates required fields and focuses the first invalid control', async () => {
  const submit = vi.fn()
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbForm, { onFormSubmit: submit }, () => [
          h(SbField, { name: 'alias', required: true }, () => [
            h(SbFieldLabel, {}, () => 'Alias'),
            h(SbInput),
            h(SbFieldError),
          ]),
          h('button', { type: 'submit' }, 'Create'),
        ]),
    ),
  )
  await userEvent.click(screen.getByRole('button', { name: 'Create' }))
  expect(submit).not.toHaveBeenCalled()
  await expect.element(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  await expect.element(screen.getByRole('textbox')).toHaveFocus()
})

test('form emits values from named fields on valid submission', async () => {
  const submit = vi.fn()
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbForm, { onFormSubmit: submit }, () => [
          h(SbField, { name: 'alias' }, () => [
            h(SbFieldLabel, {}, () => 'Alias'),
            h(SbInput, { defaultValue: 'Nyx' }),
          ]),
          h('button', { type: 'submit' }, 'Create'),
        ]),
    ),
  )
  await userEvent.click(screen.getByRole('button'))
  expect(submit).toHaveBeenCalledWith({ alias: 'Nyx' }, expect.any(SubmitEvent))
  await expectNoAxeViolations(screen.container)
})

test('server errors are shown and dismissed on edit', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbForm, { errors: { alias: 'Already taken' } }, () =>
          h(SbField, { name: 'alias' }, () => [
            h(SbFieldLabel, {}, () => 'Alias'),
            h(SbInput),
            h(SbFieldError),
          ]),
        ),
    ),
  )
  await expect.element(screen.getByText('Already taken')).toBeVisible()
  await userEvent.fill(screen.getByRole('textbox'), 'Echo')
  await expect.element(screen.getByText('Already taken')).not.toBeInTheDocument()
})
