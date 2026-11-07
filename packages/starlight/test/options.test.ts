import { expect, test } from 'vitest'
import staticBloomStarlight, {
  StaticBloomStarlightOptionsError,
  normalizeStarlightOptions,
} from '../src/index.js'

test('defaults to Midnight/Daybreak, plasma, the flavor select and Expressive Code themes', () => {
  expect(normalizeStarlightOptions()).toEqual({
    flavors: { dark: 'midnight', light: 'daybreak' },
    accent: 'plasma',
    flavorSelect: true,
    expressiveCode: true,
  })
})

test.each([
  [null, /options must be an object/],
  [{ flavors: null }, /flavors must be an object/],
  [{ flavors: { dark: 'daybreak' } }, /flavors\.dark must be dusk, midnight, or blackout/],
  [{ flavors: { light: 'dusk' } }, /flavors\.light must be daybreak/],
  [{ flavors: { dim: 'dusk' } }, /flavors\.dim must be dark or light/],
  [{ accent: 'cyan' }, /accent must be plasma, laser/],
  [{ flavorSelect: 'yes' }, /flavorSelect must be true or false/],
  [{ expressiveCode: 1 }, /expressiveCode must be true or false/],
  [{ styles: 'full' }, /styles must be a recognized option/],
])('rejects %j when the plugin is created', (options, message) => {
  const create = () => Reflect.apply(staticBloomStarlight, null, [options])
  expect(create).toThrow(StaticBloomStarlightOptionsError)
  expect(create).toThrow(message)
})
