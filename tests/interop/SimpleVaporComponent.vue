<script setup vapor lang="ts">
import { ref } from 'vue'

const clicks = ref(0)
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
    <button @click="clicks++">Clicks: {{ clicks }}</button>
    <slot name="custom" />
  </div>
</template>
