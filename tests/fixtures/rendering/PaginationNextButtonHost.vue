<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTablePagination.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps" :current-page="componentProps.currentPage" :total-pages="componentProps.totalPages">
    <template #next-button><span class="custom-next">Next →</span></template>
  </Target>
</template>
