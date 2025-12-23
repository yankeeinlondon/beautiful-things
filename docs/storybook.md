# Storybook Best Practices

This page documents what we learn about properly setting up Storybook. Every time we learn something new about Storybook, that information should be added here.

## Story Documentation Requirements

All stories must provide clear context to users about what they're viewing:

### Control Tab Descriptions ✅

**All Control Tabs for a given component need to include:**

- A description of what the story is testing
- Guidance on which controls the user should use to test this tab further
- Clear explanations of what each control does

**Implementation:** Use visual banners above each story and detailed `argTypes` descriptions.

## Vitest Integration (Storybook Test Addon)

To ensure the "Run tests" button and interaction testing work correctly, the following technical configuration is required:

### 1. Unified Configuration
Use a single `vitest.config.ts` for both manual CLI and Storybook testing. The Storybook addon often struggles to auto-discover workspace files or secondary configs in complex repo structures.

### 2. Precise Project Naming
The Storybook addon filters for a specific project name. You must explicitly name your Vitest project to match:
`name: 'storybook:' + resolve(process.cwd(), '.storybook')`

### 3. Browser Mode (Playwright)
Storybook component tests require real browser context.

- Use `@vitest/browser-playwright`.
- Configuration: `provider: playwright(), instances: [{ browser: 'chromium' }]`.

### 4. Vue Internal Aliases (Worktree Fix)
In `pnpm` worktrees, Vitest Browser mode often fails to resolve nested Vue internals. Use verified absolute path aliases for:

- `vue`, `@vue/shared`, `@vue/runtime-dom`, `@vue/runtime-core`, `@vue/runtime-vapor`, `@vue/compiler-dom`, `@vue/compiler-core`, `@vue/server-renderer`.

### 5. Storybook Setup Bridge
Create a `tests/storybook.setup.ts` and add it to `setupFiles`. This file must call `setProjectAnnotations(preview)` to resolve `NoRenderFunctionError`.

## Best Practices Summary

### ✅ DO:

- **Configure Browser Mode** using Playwright for accurate component testing.
- **Explicitly name the Vitest project** using the absolute path to `.storybook` to satisfy the addon filter.
- **Use absolute aliases for Vue internals** in worktree environments to prevent resolution crashes.
- **Include `storybook.setup.ts`** to bridge Storybook's render context into Vitest.
- **Set `pool: 'forks'` and `isolate: false`** in Vitest config to prevent deadlocks during integration startup.
- **Always provide visual banners** using global decorators for consistency across all stories.
- **Add detailed argTypes** with descriptions, type info, and defaults.
- **Write comprehensive Docs tab content** with "What to look for" and "Try" sections.
- **Use color coding** for banners (blue for data, green for features, yellow for states, purple for advanced).
- **Include emojis** in banners for visual scanning ▲  unable to find package.json for @vueuse/core(📘 📄 ⚠️ ♿ etc.).

### ❌ DON'T:

- **Don't use `preserveSymlinks: true`** in Vitest config; it can break Vitest's own internal module resolution.
- **Don't leave stories without any description.**
- **Don't duplicate banners** when using global decorators (they apply automatically).
- **Don't assume Vitest auto-discovery works** in integrated environments; favor explicit configuration.
- **Don't wrap the banner and `<story />` in any container div** - this constrains component width.
- **Don't add wrapper divs for dark mode** or other features - they will break the layout.
- **Don't use `viewport: { defaultViewport: '...' }`** in story parameters - it persists across all stories.

## Implementation Checklist

When creating stories for a new component:

- [ ] Set up global decorator with story name → description mapping
- [ ] Add detailed argTypes for all props (description + table metadata)
- [ ] Write Docs tab content for each story (What to look for / Try sections)
- [ ] Add component-level documentation in meta.parameters.docs.description.component
- [ ] Test banner visibility in Canvas tab
- [ ] Test control descriptions in Controls tab
- [ ] Test comprehensive docs in Docs tab
- [ ] Verify all stories have unique, helpful descriptions

## Reference Example

See `src/components/table/BtTable.stories.ts` for a complete implementation demonstrating all three documentation layers across 25+ stories.
