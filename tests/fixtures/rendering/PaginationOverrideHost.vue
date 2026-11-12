<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTablePagination.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps" :current-page="componentProps.currentPage" :total-pages="componentProps.totalPages">
    <template #default><div class="custom-pagination">Completely custom</div></template>
  </Target>
</template>
