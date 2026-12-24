import { expect, test } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import {
  SbChip,
  SbCode,
  SbCommandPalette,
  SbDataTable,
  SbEmpty,
  SbIconButton,
  SbLayout,
  SbList,
  SbMeter,
  SbNavbar,
  SbNavbarActions,
  SbNavbarBrand,
  SbNavbarLink,
  SbProvider,
  SbSidenav,
  SbSidenavGroup,
  SbSidenavItem,
  SbSidenavLink,
  SbSidenavList,
  SbStat,
} from '../../src'

test('navigation labels, data and controls render on the server with stable group IDs', async () => {
  const render = () =>
    renderToString(
      createSSRApp({
        render: () =>
          h(SbProvider, null, () => [
            h(SbNavbar, null, {
              brand: () => h(SbNavbarBrand, { href: '/' }),
              default: () => h(SbNavbarLink, { href: '/a', current: true }),
              actions: () => h(SbNavbarActions, null, () => h(SbIconButton, { label: 'Add' })),
            }),
            h(SbSidenav, { label: 'Routes' }, () =>
              h(SbSidenavGroup, { label: 'Recent' }, () =>
                h(SbSidenavList, null, () =>
                  h(SbSidenavItem, null, () => h(SbSidenavLink, { href: '/b' })),
                ),
              ),
            ),
            h(SbLayout, null, () => [
              h(SbCode, { block: true }, () => 'x'),
              h(SbChip, { removeLabel: 'Remove' }),
              h(SbEmpty, { title: 'Empty' }),
              h(SbList, { items: ['a'] }),
              h(SbMeter, { label: 'Load', value: 5 }),
              h(SbStat, { label: 'Count', value: 1 }),
            ]),
            h(SbDataTable<number>, {
              caption: 'Counts',
              rows: [2, 1],
              columns: [{ key: 'count', label: 'Count', cell: (n: number) => n, sortable: true }],
              rowKey: (n: number) => n,
              sort: { key: 'count', direction: 'ascending' },
            }),
            h(SbCommandPalette, { triggerLabel: 'Run', commands: [] }),
          ]),
      }),
    )
  const html = await render()
  expect(html).toBe(await render())
  expect(html).toMatch(/aria-labelledby="([^"]+)"[^>]*><span id="\1"/)
  expect(html).toContain('aria-current="page"')
  expect(html).toContain('aria-label="Add"')
  expect(html).toContain('aria-label="Remove"')
  expect(html).toMatch(/<pre[^>]*tabindex="0"/)
  expect(html).toMatch(/<meter[^>]*value="5"/)
  expect(html).toMatch(/<dl[\s\S]*?<dt/)
  const cells = html.replace(/<!--.*?-->/g, '').matchAll(/<td[^>]*>(.*?)<\/td>/g)
  expect(Array.from(cells, (cell) => cell[1])).toEqual(['1', '2'])
  expect(html).toContain('aria-haspopup="dialog"')
})
