<script setup vapor lang="ts">
import { ref } from 'vue'
import VdomCounter from './VdomCounter.vue'
import BtButton from '../../src/components/button/BtButton.vue'
import BtTable from '../../src/components/table/BtTable.vue'
import BtTablePagination from '../../src/components/table/BtTablePagination.vue'

const rows = ref([{ id: 1, name: 'First' }])
const page = ref(1)
</script>

<template>
  <BtButton label="Add row" @click="rows.push({ id: 2, name: 'Second' })" />
  <BtTable :data="rows">
    <template #cell="{ value }"><span>{{ value }}</span></template>
  </BtTable>
  <BtTablePagination :current-page="page" :total-pages="2" @page-change="page = $event" />
  <VdomCounter />
</template>
