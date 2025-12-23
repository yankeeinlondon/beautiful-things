# Vapor Mode Test Compatibility Notes

## Status: Partial Support

**Date:** 2025-12-22
**Phase:** 0 - Test Infrastructure Setup

## Summary

The `<script setup vapor>` directive is **NOT currently supported** in the test environment. Components can be tested using standard Composition API syntax, and Vapor Mode compilation will occur at build time rather than test time.

## Technical Details

### Issue

When using `<script setup vapor>` in a component, vitest throws the following error:

```
TypeError: (0 , __vite_ssr_import_0__.defineVaporComponent) is not a function
```

### Environment

- Vue: `3.6.0-alpha.7`
- @vitejs/plugin-vue: `6.0.3`
- @vue/test-utils: `2.4.6`
- Vitest: `4.0.16`
- happy-dom: `20.0.11`

### Root Cause

The `defineVaporComponent` function is not available in the test environment. This is likely because:

1. Vapor Mode is still in alpha (Vue 3.6.0-alpha.7)
2. The Vite plugin for Vue may not fully support Vapor Mode transformation in test/SSR contexts
3. @vue/test-utils may not yet support Vapor Mode components

## Workaround

### For Testing

Components will be written using **standard Composition API syntax** (`<script setup>` without `vapor`):

```vue
<script setup lang="ts">
// Standard Composition API - works in tests
defineProps<{ message: string }>()
</script>
```

### For Production

Components will be designed to be **Vapor-compatible**:

- Avoid features not supported in Vapor Mode (Teleport, Transition)
- Minimize `v-if` inside `v-for` loops
- Use `v-show` for simple toggles where appropriate
- Follow Vapor Mode best practices

Vapor compilation will occur at **build time** via the Vite build process, not during testing.

## Impact on Table Component Implementation

### Test Strategy

- **Unit tests:** Test composables with standard Vitest (no Vue components needed)
- **Component tests:** Use standard `<script setup>` syntax in test components
- **Integration tests:** Test components without the `vapor` directive
- **Build verification:** Verify Vapor Mode compilation in production builds

### Component Development

Components will be written in **two versions** if needed:

1. **Development/Test version:** Standard Composition API (`<script setup>`)
2. **Production version:** Vapor Mode (`<script setup vapor>`) - used in Storybook and builds

OR, more simply:

- Write all components with standard `<script setup>`
- Configure build to compile with Vapor Mode optimizations
- Verify Vapor Mode in production bundle (no VDOM runtime)

## Verification Steps

### Test Infrastructure (Phase 0) ✅

- [x] Vue components can be mounted in tests
- [x] Props, slots, and reactivity work correctly
- [x] DOM queries and assertions function as expected
- [x] happy-dom environment is operational

### Vapor Mode Compatibility (Future)

- [ ] Verify `<script setup vapor>` compiles in Storybook
- [ ] Verify production build uses Vapor Mode (check bundle for `_renderEffect`)
- [ ] Confirm no VDOM runtime in production bundle
- [ ] Performance benchmark: Vapor vs standard Composition API

## Recommendations

1. **Proceed with Phase 1** - Test infrastructure is ready
2. **Use standard Composition API** in components for now
3. **Design for Vapor compatibility** - avoid restricted features
4. **Verify Vapor Mode in build** - check production bundle after implementation
5. **Revisit testing** when Vue 3.6 reaches stable and tooling improves

## References

- Vue 3.6 Vapor Mode: https://github.com/vuejs/core-vapor
- @vitejs/plugin-vue: https://github.com/vitejs/vite-plugin-vue
- @vue/test-utils: https://test-utils.vuejs.org/

## Next Steps

✅ Phase 0 complete - test infrastructure working
➡️ Proceed to Phase 1 - Core type definitions and composables
⏳ Defer Vapor Mode testing until tooling support improves
