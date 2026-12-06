import { defineComponent, h, ref } from 'vue'
import type { AcceptableValue } from 'reka-ui'
import { expect, test } from 'vitest'
import { userEvent } from 'vitest/browser'
import {
  SbPinInput,
  SbPinInputInput,
  SbTagsInput,
  SbTagsInputInput,
  SbTagsInputItem,
  SbTagsInputItemText,
  SbTagsInputItemDelete,
  SbTagsInputClear,
  SbEditable,
  SbEditableArea,
  SbEditableInput,
  SbEditablePreview,
  SbEditableEditTrigger,
  SbEditableSubmitTrigger,
  SbEditableCancelTrigger,
  SbTagGroup,
  SbTagGroupItem,
  SbTagGroupItemText,
  SbTagGroupItemDelete,
} from '../../src/components/forms'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('PIN input accepts characters and advances focus', async () => {
  const value = ref<string[]>([])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          SbPinInput,
          {
            modelValue: value.value,
            'onUpdate:modelValue': (v: string[]) => {
              value.value = v
            },
          },
          () => [0, 1, 2, 3].map((index) => h(SbPinInputInput, { index })),
        ),
    ),
  )
  await userEvent.click(screen.getByRole('textbox').nth(0))
  await userEvent.keyboard('7')
  expect(value.value).toEqual(['7'])
  await expect.element(screen.getByRole('textbox').nth(1)).toHaveFocus()
  await expectNoAxeViolations(screen.container)
})

test('PIN mask uses password inputs and propagates disabled', async () => {
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(SbPinInput, { mask: true, disabled: true }, () => h(SbPinInputInput, { index: 0 })),
    ),
  )
  expect(screen.container.querySelector('input[type="password"]')?.hasAttribute('disabled')).toBe(
    true,
  )
})

function tagsHarness() {
  return defineComponent(() => {
    const values = ref(['Tech'])
    return () =>
      h(
        SbTagsInput,
        {
          modelValue: values.value,
          'onUpdate:modelValue': (v: unknown[]) => {
            values.value = v.map(String)
          },
        },
        () => [
          ...values.value.map((value) =>
            h(SbTagsInputItem, { value, key: value }, () => [
              h(SbTagsInputItemText),
              h(SbTagsInputItemDelete),
            ]),
          ),
          h(SbTagsInputInput, { 'aria-label': 'Skills' }),
          h(SbTagsInputClear),
        ],
      )
  })
}

test('tags input adds a tag on Enter', async () => {
  const screen = await renderWithProvider(tagsHarness())
  await userEvent.fill(screen.getByRole('textbox'), 'Reflexes')
  await userEvent.keyboard('{Enter}')
  await expect.element(screen.getByText('Reflexes', { exact: true })).toBeVisible()
  await expect.element(screen.getByRole('textbox')).toHaveValue('')
  await expectNoAxeViolations(screen.container)
})

test('tags input deletes a tag through its delete part', async () => {
  const screen = await renderWithProvider(tagsHarness())
  await userEvent.click(screen.getByRole('button', { name: 'Remove Tech' }))
  await expect.element(screen.getByText('Tech', { exact: true })).not.toBeInTheDocument()
})

test('tags input clears the model through its clear part', async () => {
  const screen = await renderWithProvider(tagsHarness())
  await userEvent.click(screen.getByRole('button', { name: 'Clear tags' }))
  await expect.element(screen.getByText('Tech', { exact: true })).not.toBeInTheDocument()
})

function editableHarness() {
  return defineComponent(
    () => () =>
      h(SbEditable, { defaultValue: 'Nyx', activationMode: 'none', submitMode: 'enter' }, () => [
        h(SbEditableArea, {}, () => [h(SbEditablePreview), h(SbEditableInput)]),
        h(SbEditableEditTrigger),
        h(SbEditableSubmitTrigger),
        h(SbEditableCancelTrigger),
      ]),
  )
}

test('editable submits edited text', async () => {
  const screen = await renderWithProvider(editableHarness())
  await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
  await userEvent.fill(screen.getByRole('textbox'), 'Echo')
  await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
  await expect.element(screen.getByText('Echo', { exact: true })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})

test('editable Escape cancels edits', async () => {
  const screen = await renderWithProvider(editableHarness())
  await userEvent.click(screen.getByRole('button', { name: 'Edit' }))
  await userEvent.fill(screen.getByRole('textbox'), 'Discard')
  await userEvent.keyboard('{Escape}')
  await expect.element(screen.getByText('Nyx', { exact: true })).toBeVisible()
})

test('tag group selects and removes tags using the keyboard', async () => {
  const selected = ref<AcceptableValue | AcceptableValue[] | undefined>('Tech')
  const tags = ref(['Tech', 'Cool'])
  const screen = await renderWithProvider(
    defineComponent(
      () => () =>
        h(
          SbTagGroup,
          {
            selectionMode: 'single',
            modelValue: selected.value,
            'onUpdate:modelValue': (v: AcceptableValue | AcceptableValue[] | undefined) => {
              selected.value = v
            },
            onRemove: (values: unknown[]) => {
              tags.value = tags.value.filter((v) => !values.includes(v))
            },
            'aria-label': 'Skills',
          },
          () =>
            tags.value.map((value) =>
              h(SbTagGroupItem, { value, key: value, textValue: value }, () => [
                h(SbTagGroupItemText, {}, () => value),
                h(SbTagGroupItemDelete),
              ]),
            ),
        ),
    ),
  )
  await userEvent.click(screen.getByRole('row', { name: 'Cool', exact: true }))
  expect(selected.value).toBe('Cool')
  await userEvent.keyboard('{Delete}')
  await expect
    .element(screen.getByRole('row', { name: 'Cool', exact: true }))
    .not.toBeInTheDocument()
  await expectNoAxeViolations(screen.container)
})
