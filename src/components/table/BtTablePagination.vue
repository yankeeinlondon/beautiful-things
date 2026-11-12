<script setup vapor lang="ts">
/**
 * BtTablePagination - Pagination Controls Component (Vapor Mode Compatible)
 *
 * A reusable pagination component for navigating through table pages.
 * Provides Previous/Next buttons, page information display, and
 * comprehensive slot support for customization.
 *
 * Features:
 * - Previous/Next navigation with disabled states
 * - Current page and total pages display
 * - Customizable slots for all UI elements
 * - Accessible ARIA labels and attributes
 * - Event-driven architecture (emit page-change)
 * - UnoCSS bt-pagination shortcuts
 */

import { computed } from 'vue'

/**
 * Component props
 */
export interface BtTablePaginationProps {
  /** Current page number (1-based) */
  currentPage: number
  /** Total number of pages */
  totalPages: number
  /** Disable all pagination controls */
  disabled?: boolean
}

const props = withDefaults(defineProps<BtTablePaginationProps>(), {
  disabled: false,
})

/**
 * Component emits
 */
const emit = defineEmits<{
  /** Emitted when user requests page change */
  'page-change': [page: number]
  /** Emitted when user clicks previous button */
  previous: []
  /** Emitted when user clicks next button */
  next: []
}>()

/**
 * Slots definition for type safety and customization
 */
defineSlots<{
  /** Custom previous button content */
  'prev-button'?: () => any
  /** Custom next button content */
  'next-button'?: () => any
  /** Custom page info content */
  'page-info'?: (props: { currentPage: number; totalPages: number }) => any
  /** Custom container wrapper */
  default?: (props: {
    currentPage: number
    totalPages: number
    hasPrev: boolean
    hasNext: boolean
    onPrev: () => void
    onNext: () => void
  }) => any
}>()

/**
 * Computed: Whether there is a previous page
 */
const hasPrev = computed(() => {
  return props.currentPage > 1
})

/**
 * Computed: Whether there is a next page
 */
const hasNext = computed(() => {
  return props.currentPage < props.totalPages
})

/**
 * Computed: Whether previous button should be disabled
 */
const isPrevDisabled = computed(() => {
  return props.disabled || !hasPrev.value
})

/**
 * Computed: Whether next button should be disabled
 */
const isNextDisabled = computed(() => {
  return props.disabled || !hasNext.value
})

/**
 * Handle previous page click
 */
function handlePrevious() {
  if (isPrevDisabled.value) return

  const newPage = props.currentPage - 1
  emit('page-change', newPage)
  emit('previous')
}

/**
 * Handle next page click
 */
function handleNext() {
  if (isNextDisabled.value) return

  const newPage = props.currentPage + 1
  emit('page-change', newPage)
  emit('next')
}

/**
 * Generate ARIA label for previous button
 */
const prevAriaLabel = computed(() => {
  if (props.currentPage <= 1) {
    return 'Previous page (unavailable - first page)'
  }
  return `Go to page ${props.currentPage - 1} (previous)`
})

/**
 * Generate ARIA label for next button
 */
const nextAriaLabel = computed(() => {
  if (props.currentPage >= props.totalPages) {
    return 'Next page (unavailable - last page)'
  }
  return `Go to page ${props.currentPage + 1} (next)`
})

/**
 * Generate ARIA label for page info
 */
const pageInfoAriaLabel = computed(() => {
  return `Page ${props.currentPage} of ${props.totalPages}`
})
</script>

<template>
  <!-- Default slot override allows complete customization -->
  <div
    v-if="$slots.default"
    class="bt-pagination"
    role="navigation"
    aria-label="Table pagination"
  >
    <slot
      :current-page="currentPage"
      :total-pages="totalPages"
      :has-prev="hasPrev"
      :has-next="hasNext"
      :on-prev="handlePrevious"
      :on-next="handleNext"
    />
  </div>

  <!-- Standard pagination layout -->
  <nav
    v-else
    class="bt-pagination"
    role="navigation"
    aria-label="Table pagination"
  >
    <!-- Previous Button -->
    <button
      :disabled="isPrevDisabled"
      :aria-label="prevAriaLabel"
      class="bt-pagination-btn"
      type="button"
      @click="handlePrevious"
    >
      <slot name="prev-button">
        Previous
      </slot>
    </button>

    <!-- Page Info -->
    <span
      :aria-label="pageInfoAriaLabel"
      class="bt-pagination-info"
      role="status"
      aria-live="polite"
    >
      <slot
        name="page-info"
        :current-page="currentPage"
        :total-pages="totalPages"
      >
        Page {{ currentPage }} of {{ totalPages }}
      </slot>
    </span>

    <!-- Next Button -->
    <button
      :disabled="isNextDisabled"
      :aria-label="nextAriaLabel"
      class="bt-pagination-btn"
      type="button"
      @click="handleNext"
    >
      <slot name="next-button">
        Next
      </slot>
    </button>
  </nav>
</template>

<style scoped>
/**
 * Minimal scoped styles for component structure
 * Full styling provided via UnoCSS preset bt-pagination shortcuts
 */

.bt-pagination {
  /* Fallback styles if UnoCSS preset not loaded */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
}

.bt-pagination-btn {
  /* Fallback styles */
  padding: 0.25rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  background-color: white;
  cursor: pointer;
  transition: background-color 150ms;
}

.bt-pagination-btn:hover:not(:disabled) {
  background-color: #f3f4f6;
}

.bt-pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.bt-pagination-info {
  /* Fallback styles */
  font-size: 0.875rem;
  color: #6b7280;
  padding: 0 0.5rem;
}
</style>
