<script setup lang="ts">
/**
 * Simple component for testing Vue test infrastructure
 *
 * NOTE: Vapor Mode testing deferred
 * The `vapor` directive in <script setup vapor> is not yet supported
 * in @vitejs/plugin-vue 6.0.3 with Vue 3.6.0-alpha.7.
 *
 * This component verifies that:
 * 1. Basic Vue components work in the test environment
 * 2. @vue/test-utils can mount components
 * 3. The test infrastructure is properly configured
 *
 * TODO: Revisit Vapor Mode testing when tooling support is available
 */

interface Props {
  message?: string
  count?: number
}

const props = withDefaults(defineProps<Props>(), {
  message: 'Hello Vapor',
  count: 0,
})

function getDisplayMessage() {
  return `${props.message} (count: ${props.count})`
}
</script>

<template>
  <div class="vapor-component" data-testid="vapor-component">
    <h1 data-testid="message">{{ getDisplayMessage() }}</h1>
    <p data-testid="count">Count: {{ count }}</p>
    <slot name="custom" />
  </div>
</template>
