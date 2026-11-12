<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps">
    <template #title><h2 class="custom-title">My Custom Title</h2></template>
  </Target>
</template>
