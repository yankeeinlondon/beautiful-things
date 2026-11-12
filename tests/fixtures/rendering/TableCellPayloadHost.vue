<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>
<template>
  <Target v-bind="componentProps">
    <template #cell="payload"><span class="slot-payload">{{ JSON.stringify(payload) }}</span></template>
  </Target>
</template>
