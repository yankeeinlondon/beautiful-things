<script setup vapor lang="ts">
import { BtButton, BtTable, BtTablePagination } from 'beautiful-things/vapor'
const rows = [{ id: 1, name: 'Ada' }]
function onPageChange(page: number) { return page.toFixed() }
</script>

<template>
  <BtButton label="Save" />
  <BtTable :data="rows" :columns="[{ key: 'name' }]">
    <template #cell="{ row }">{{ row.name.toUpperCase() }}</template>
  </BtTable>
  <BtTablePagination :current-page="1" :total-pages="3" @page-change="onPageChange" />
</template>
