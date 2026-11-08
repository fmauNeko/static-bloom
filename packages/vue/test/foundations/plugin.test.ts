import { expect, test } from 'vitest'
import { createApp, defineComponent, h, resolveComponent } from 'vue'
import { StaticBloomPlugin } from '../../src/plugin'
import * as publicApi from '../../src'

test('StaticBloomPlugin registers every exported Sb* component globally', () => {
  const app = createApp(defineComponent({ render: () => h('div') }))
  app.use(StaticBloomPlugin)
  const exportedComponents = Object.keys(publicApi).filter((name) => name.startsWith('Sb'))
  expect(exportedComponents).toEqual(expect.arrayContaining(['SbProvider', 'SbFlavorSelect']))
  for (const name of exportedComponents) {
    expect(app.component(name), `${name} should be registered`).toBeDefined()
  }
  expect(app.component('useFlavor')).toBeUndefined()
  expect(app.component('StaticBloomPlugin')).toBeUndefined()
})

test('globally registered components render through a real app', () => {
  const host = document.createElement('div')
  document.body.append(host)
  const app = createApp(
    defineComponent({
      render: () =>
        h(resolveComponent('SbProvider'), { accent: 'ion' }, () =>
          h(resolveComponent('SbFlavorSelect')),
        ),
    }),
  )
  app.use(StaticBloomPlugin)
  app.mount(host)
  expect(host.querySelector('[data-accent="ion"] [role="group"]')).not.toBeNull()
  expect(host.querySelectorAll('button[aria-pressed]')).toHaveLength(5)
  app.unmount()
  host.remove()
})
