import type { Component, Plugin } from 'vue'
import * as foundations from './foundations'
import * as actions from './components/actions'
import * as forms from './components/forms'
import * as selection from './components/selection'
import * as datetime from './components/datetime'
import * as color from './components/color'
import * as overlays from './components/overlays'
import * as navigation from './components/navigation'

function isComponent(value: unknown): value is Component {
  if (typeof value === 'function') return true
  return typeof value === 'object' && value !== null && ('setup' in value || 'render' in value)
}

export const StaticBloomPlugin: Plugin = {
  install(app) {
    for (const family of [
      foundations,
      actions,
      forms,
      selection,
      datetime,
      color,
      overlays,
      navigation,
    ]) {
      for (const [name, component] of Object.entries(family)) {
        if (name.startsWith('Sb') && isComponent(component)) {
          app.component(name, component)
        }
      }
    }
  },
}
