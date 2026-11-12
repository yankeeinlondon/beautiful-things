import { afterEach, describe, expect, it } from 'vitest'
import { createApp, createVaporApp, h, nextTick, reactive, vaporInteropPlugin, type App } from 'vue'
import SimpleVaporComponent from './SimpleVaporComponent.vue'
import LibraryInterop from './LibraryInterop.vue'
import BtButton from '../../src/components/button/BtButton.vue'

let app: App | undefined
let container: HTMLDivElement | undefined

afterEach(() => {
  app?.unmount()
  container?.remove()
})

function host() {
  container = document.createElement('div')
  document.body.append(container)
  return container
}

describe('Vapor runtime', () => {
  it('supports a VDOM child, table slots, updates and pagination inside a Vapor app', async () => {
    app = createVaporApp(LibraryInterop).use(vaporInteropPlugin)
    const root = host()
    app.mount(root)
    expect(root.querySelectorAll('tbody tr')).toHaveLength(1)
    expect(root.querySelector('td span')?.textContent).toBe('1')

    root.querySelector('button')!.click()
    await nextTick()
    expect(root.querySelectorAll('tbody tr')).toHaveLength(2)
    expect(root.querySelector('tbody')?.textContent).toContain('Second')

    root.querySelector<HTMLButtonElement>('button[aria-label="Go to page 2 (next)"]')!.click()
    await nextTick()
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Page 2 of 2')
    root.querySelector<HTMLButtonElement>('[data-testid="vdom-counter"]')!.click()
    await nextTick()
    expect(root.querySelector('[data-testid="vdom-counter"]')?.textContent).toBe('VDOM: 1')
  })

  it('renders and updates state in a pure Vapor app', async () => {
    const props = reactive({ message: 'Hello Vapor', count: 0 })
    app = createVaporApp(SimpleVaporComponent, props)
    const root = host()
    app.mount(root)
    expect(root.querySelector('[data-testid="message"]')?.textContent).toBe('Hello Vapor (count: 0)')

    root.querySelector('button')!.click()
    await nextTick()
    expect(root.querySelector('button')?.textContent).toBe('Clicks: 1')
  })

  it('renders BtButton without the VDOM interop plugin', () => {
    app = createVaporApp(BtButton, { label: 'Pure Vapor button' })
    const root = host()
    app.mount(root)
    expect(root.querySelector('button')?.textContent?.trim()).toBe('Pure Vapor button')
  })

  it('renders Vapor props and slots from a VDOM parent', async () => {
    const props = reactive({ message: 'Interop', count: 1 })
    app = createApp({
      setup: () => () => h(SimpleVaporComponent, props, {
        custom: () => h('span', { 'data-testid': 'slot' }, 'VDOM slot'),
      }),
    }).use(vaporInteropPlugin)
    const root = host()
    app.mount(root)
    expect(root.querySelector('[data-testid="slot"]')?.textContent).toBe('VDOM slot')
    props.count = 2
    await nextTick()
    expect(root.querySelector('[data-testid="count"]')?.textContent).toBe('Count: 2')
  })
})
