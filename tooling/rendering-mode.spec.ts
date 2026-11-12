import { describe, expect, it } from 'vitest'
import { parse } from 'vue/compiler-sfc'
import { renderingMode, renderingModePlugin, sourceForMode } from './rendering-mode'

describe('rendering mode configuration', () => {
  it('rejects accidental mode typos', () => {
    expect(() => renderingMode('vapour')).toThrow('BT_RENDER_MODE')
  })

  it('removes only SFC markers, preserving source offsets and content', () => {
    const source = `<script setup vapor lang="ts">\nconst message = 'vapor'\n</script>\n<template vapor><p vapor>{{ message }}</p></template>`
    const converted = sourceForMode(source, 'Example.vue', 'vdom')
    expect(converted.length).toBe(source.length)
    expect(converted.split('\n')).toHaveLength(source.split('\n').length)
    expect(converted).toContain("const message = 'vapor'")
    expect(converted).toContain('<p vapor>')
    expect(parse(converted).descriptor.vapor).toBeFalsy()
    expect(sourceForMode(source, 'Example.vue', 'vapor')).toBe(source)
  })

  it('preserves quoted attribute values and multiline opening tags', () => {
    const source = `<script setup lang="ts" generic="T extends 'vapor mode'"
 vapor>
defineProps<{ value: T }>()
</script>
<template>{{ value }}</template>`
    const converted = sourceForMode(source, 'Generic.vue', 'vdom')
    expect(converted).toContain(`generic="T extends 'vapor mode'"`)
    expect(converted.split('\n')).toHaveLength(source.split('\n').length)
    expect(parse(converted).descriptor.vapor).toBeFalsy()
  })

  it('retains setup semantics for the Vue script-vapor shorthand', () => {
    const converted = sourceForMode('<script vapor lang="ts">defineProps<{ label: string }>()</script>', 'Shorthand.vue', 'vdom')
    const { descriptor } = parse(converted)
    expect(descriptor.scriptSetup).not.toBeNull()
    expect(descriptor.vapor).toBeFalsy()
  })

  it('does not transform dependency files, interop fixtures, or Vue subrequests', () => {
    const plugin = renderingModePlugin('vdom')
    const transform = plugin.transform as (source: string, id: string) => unknown
    for (const id of ['/node_modules/example/Component.vue', '/tests/interop/Host.vue', '/src/components/Example.vue?vue&type=style']) {
      expect(transform('<script setup vapor>const x = 1</script>', id)).toBeUndefined()
    }
  })
})
