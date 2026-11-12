import { afterEach, expect } from 'vitest'
import { createApp, createVaporApp, nextTick, shallowReactive, type Component, type VaporComponent } from 'vue'
import ComponentHost from './ComponentHost.vue'

const cleanups = new Set<() => void>()
afterEach(() => {
  for (const cleanup of cleanups) cleanup()
  cleanups.clear()
})

/** DOM-only queries shared by both native renderers. No component proxy or VNodes. */
class DOMView {
  constructor(private node: Element | null) {}
  get element(): Element {
    if (!this.node) throw new Error('Expected a matching DOM element')
    return this.node
  }
  exists() { return this.node !== null }
  find(selector: string): DOMView { return new DOMView(this.element.querySelector(selector)) }
  findAll(selector: string): DOMView[] { return [...this.element.querySelectorAll(selector)].map(el => new DOMView(el)) }
  text() { return this.element.textContent?.trim() ?? '' }
  attributes(name: string) { return this.element.getAttribute(name) ?? undefined }
  async trigger(event: string) {
    if (event === 'click' && this.element instanceof HTMLElement) this.element.click()
    else this.element.dispatchEvent(new Event(event, { bubbles: true }))
    await nextTick()
  }
}

export function mount(component: unknown, options: {
  props?: Record<string, unknown>
  host?: unknown
  events?: string[]
} = {}) {
  const vapor = __BT_RENDER_MODE__ === 'vapor'
  // Fail if a configuration accidentally executes the other compiler target.
  expect(Boolean((component as { __vapor?: boolean }).__vapor)).toBe(vapor)
  const host = options.host ?? ComponentHost
  expect(Boolean((host as { __vapor?: boolean }).__vapor)).toBe(vapor)
  const recorded: Record<string, unknown[][]> = {}
  const listeners = Object.fromEntries((options.events ?? []).map(event => [
    `on${event.charAt(0).toUpperCase()}${event.slice(1).replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())}`,
    (...args: unknown[]) => { (recorded[event] ??= []).push(args) },
  ]))
  const props = shallowReactive({ ...listeners, ...options.props })
  const container = document.createElement('div')
  document.body.append(container)
  const rootProps = { component, componentProps: props }
  const app = vapor
    ? createVaporApp(host as VaporComponent, rootProps)
    : createApp(host as Component, rootProps)
  let mounted = false
  const unmount = () => {
    if (mounted) app.unmount()
    mounted = false
    container.remove()
    cleanups.delete(unmount)
  }
  cleanups.add(unmount)
  app.mount(container)
  mounted = true
  return Object.assign(new DOMView(container), {
    async setProps(next: Record<string, unknown>) { Object.assign(props, next); await nextTick() },
    emitted(event: string) { return recorded[event] },
    unmount,
  })
}
