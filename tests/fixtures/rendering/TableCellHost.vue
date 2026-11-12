<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps">
    <template #cell="{ value }">
            <span class="custom-cell">{{ value }}</span>
          </template>
  </Target>
</template>
