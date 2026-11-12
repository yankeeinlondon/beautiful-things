<script setup lang="ts">
import { ref } from 'vue'
const count = ref(0)
</script>
<template>
  <button data-testid="vdom-counter" @click="count++">VDOM: {{ count }}</button>
</template>
