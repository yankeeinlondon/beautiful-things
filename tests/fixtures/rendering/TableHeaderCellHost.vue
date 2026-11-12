<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps">
    <template #header-cell="{ column }">
            <strong class="custom-header">{{ column.key }}</strong>
          </template>
  </Target>
</template>
