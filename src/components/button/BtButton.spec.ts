import { describe, expect, it, vi } from 'vitest'
import BtButton from './BtButton.vue'
import { mount } from '../../../tests/support/mount'

describe('BtButton', () => {
  it('renders and updates its label', async () => {
    const view = mount(BtButton, { props: { label: 'Save' } })
    expect(view.find('button').text()).toBe('Save')
    await view.setProps({ label: 'Saved' })
    expect(view.find('button').text()).toBe('Saved')
  })

  it('forwards attributes and native click listeners', async () => {
    const onClick = vi.fn()
    const view = mount(BtButton, { props: { label: 'Save', onClick, 'aria-label': 'Save changes' } })
    expect(view.find('button').attributes('aria-label')).toBe('Save changes')
    await view.find('button').trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
    view.unmount()
    expect(document.body.contains(view.element)).toBe(false)
  })
})
