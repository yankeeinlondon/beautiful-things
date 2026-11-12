<script setup vapor lang="ts">
import Target from '../../../src/components/table/BtTable.vue'
defineProps<{ componentProps: Record<string, any> }>()
</script>

<template>
  <Target v-bind="componentProps">
    <template #error="{ error }">
            <div class="custom-error">{{ error.code }}: {{ error.message }}</div>
          </template>
  </Target>
</template>
