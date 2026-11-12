<script setup vapor lang="ts">
defineProps<{
  component: any
  componentProps: Record<string, unknown>
}>()
</script>

<template>
  <component :is="component" v-bind="componentProps" />
</template>
