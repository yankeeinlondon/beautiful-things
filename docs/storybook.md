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
