<script setup vapor lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <button class="bt-btn bg-primary text-white hover:opacity-90">
    {{ label }}
  </button>
</template>
