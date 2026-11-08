import { expect, test } from 'vitest'
import { defineComponent, h } from 'vue'
import {
  SbAvatar,
  SbAvatarFallback,
  SbAvatarGroup,
  SbAvatarImage,
} from '../../src/components/actions'
import { expectNoAxeViolations, renderWithProvider } from '../helpers'

test('SbAvatar shows the fallback when the image cannot load and announces its status', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbAvatar, { size: 'lg', status: 'online', 'data-testid': 'avatar' }, () => [
        h(SbAvatarImage, { src: 'http://127.0.0.1:1/missing.png', alt: 'Ada' }),
        h(SbAvatarFallback, null, () => 'AL'),
      ]),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByText('AL')).toBeVisible()
  await expect.element(screen.getByText('Online')).toBeInTheDocument()
  expect(screen.getByText('Online').element().className).toContain('sr-only')
  await expectNoAxeViolations(screen.container)
})

test('SbAvatar supports square shape and every status text', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(
        'div',
        (['online', 'away', 'busy', 'offline'] as const).map((status) =>
          h(SbAvatar, { square: true, status }, () => h(SbAvatarFallback, null, () => status[0])),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  for (const text of ['Online', 'Away', 'Busy', 'Offline'])
    await expect.element(screen.getByText(text)).toBeInTheDocument()
  await expectNoAxeViolations(screen.container)
})

test('SbAvatarGroup limits visible avatars and shows the overflow count', async () => {
  const Harness = defineComponent({
    setup: () => () =>
      h(SbAvatarGroup, { max: 2, size: 'sm', label: 'Team' }, () =>
        ['A', 'B', 'C', 'D'].map((letter) =>
          h(SbAvatar, null, () => h(SbAvatarFallback, null, () => letter)),
        ),
      ),
  })
  const screen = await renderWithProvider(Harness)
  await expect.element(screen.getByRole('group', { name: 'Team' })).toBeVisible()
  await expect.element(screen.getByText(/\+2/)).toBeVisible()
  expect(
    screen.container
      .querySelector('[data-slot=avatar-group]')
      ?.querySelectorAll('[data-slot=avatar]'),
  ).toHaveLength(3)
  await expectNoAxeViolations(screen.container)
})
