import { expect, it, vi } from 'vitest'
import 'beautiful-things/styles.css'
import * as vapor from 'beautiful-things/vapor'
import * as vdom from 'beautiful-things/vdom'
import { mount } from '../support/mount'

const library = __BT_RENDER_MODE__ === 'vapor' ? vapor : vdom

it('exports the same components in each built target', () => {
  expect(Object.keys(vapor).sort()).toEqual(['BtButton', 'BtTable', 'BtTablePagination'])
  expect(Object.keys(vdom).sort()).toEqual(Object.keys(vapor).sort())
})

it('mounts the built button and updates its props', async () => {
  const view = mount(library.BtButton, { props: { label: 'Built component' } })
  expect(view.find('button').text()).toBe('Built component')
  await view.setProps({ label: 'Updated' })
  expect(view.find('button').text()).toBe('Updated')
})

it('renders a built table and its pagination dependency using the matching native host', async () => {
  const view = mount(library.BtTable, {
    props: { data: [{ id: 1, name: 'First' }, { id: 2, name: 'Second' }], maxRows: 1 },
  })
  expect(view.findAll('tbody tr')).toHaveLength(1)
  expect(getComputedStyle(view.find('.bt-table-wrapper').element).overflowX).toBe('auto')
  await view.findAll('.bt-pagination-btn')[1].trigger('click')
  expect(view.find('tbody').text()).toContain('Second')
})

it('forwards events from built pagination', async () => {
  const onPageChange = vi.fn()
  const view = mount(library.BtTablePagination, { props: { currentPage: 1, totalPages: 3, onPageChange } })
  await view.findAll('button')[1].trigger('click')
  expect(onPageChange).toHaveBeenCalledWith(2)
})
