import '../scripts/register-sfc-ts.cjs'
import { fileURLToPath } from 'node:url'
import { parse } from 'vue/compiler-sfc'
import type { Plugin } from 'vite'

export type RenderingMode = 'vapor' | 'vdom'
export const renderingModes: RenderingMode[] = ['vapor', 'vdom']

export function renderingMode(value = process.env.BT_RENDER_MODE ?? 'vapor'): RenderingMode {
  if (value !== 'vapor' && value !== 'vdom') {
    throw new Error(`BT_RENDER_MODE must be "vapor" or "vdom", received ${JSON.stringify(value)}`)
  }
  return value
}

/** Only remove actual top-level SFC markers; preserve line/column offsets. */
export function sourceForMode(source: string, filename: string, mode: RenderingMode): string {
  if (mode === 'vapor') return source
  const { descriptor, errors } = parse(source, { filename })
  if (errors.length) throw errors[0]
  const edits: { start: number; end: number; text: string }[] = []
  for (const block of [descriptor.script, descriptor.scriptSetup, descriptor.template]) {
    if (!block || !('vapor' in block.attrs)) continue
    const end = block.loc.start.offset
    const start = source.lastIndexOf(`<${block.type}`, end)
    const tag = source.slice(start, end)
    // Tokenize complete attributes so a quoted generic/type string containing
    // "vapor" cannot be mistaken for the marker. Keep newlines for source maps.
    const attribute = /\s+([^\s=/>]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/g
    const shorthand = block === descriptor.scriptSetup && !('setup' in block.attrs)
    const text = tag.replace(attribute, (match, name: string) => {
      if (name !== 'vapor') return match
      // <script vapor> means <script setup vapor>; retain setup semantics.
      const blank = match.replace(/[^\r\n]/g, ' ')
      if (!shorthand) return blank
      const offset = match.indexOf('vapor')
      return blank.slice(0, offset) + 'setup' + blank.slice(offset + 5)
    })
    edits.push({ start, end, text })
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    source = source.slice(0, edit.start) + edit.text + source.slice(edit.end)
  }
  return source
}

const roots = ['../src/components/', '../tests/fixtures/rendering/', '../tests/support/']
  .map(path => fileURLToPath(new URL(path, import.meta.url)).replaceAll('\\', '/'))

/** Run before the owning Vue plugin; never transform dependencies or interop fixtures. */
export function renderingModePlugin(mode: RenderingMode): Plugin {
  return {
    name: `beautiful-things:${mode}`,
    enforce: 'pre',
    transform(source, id) {
      const path = id.replaceAll('\\', '/')
      if (!path.endsWith('.vue') || !roots.some(root => path.startsWith(root))) return
      return { code: sourceForMode(source, path, mode), map: null }
    },
  }
}

export function modeConfiguration(mode: RenderingMode) {
  return {
    cacheDir: `node_modules/.vite/beautiful-things-${mode}`,
    define: { __BT_RENDER_MODE__: JSON.stringify(mode) },
    plugins: [renderingModePlugin(mode)],
  }
}
