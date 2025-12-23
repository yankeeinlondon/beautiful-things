/**
 * useTablePagination composable
 *
 * Handles pagination logic for table data.
 * Provides reactive current page, total pages, navigation functions,
 * and paginated data slice.
 */

import { ref, computed, type ComputedRef } from 'vue'

/**
 * Composable for managing table pagination
 *
 * @param data - Computed ref to full table data
 * @param maxRows - Maximum rows per page (undefined = no pagination)
 * @returns Object with pagination state and controls
 */
export function useTablePagination<TRow extends Record<string, unknown>>(
  data: ComputedRef<TRow[]>,
  maxRows?: number
) {
  /**
   * Current page number (1-based)
   */
  const currentPage = ref(1)

  /**
   * Whether pagination is enabled
   */
  const isPaginationEnabled = computed(() => {
    return maxRows !== undefined && maxRows > 0
  })

  /**
   * Total number of pages
   */
  const totalPages = computed(() => {
    if (!isPaginationEnabled.value || !maxRows) {
      return 1
    }
    return Math.ceil(data.value.length / maxRows)
  })

  /**
   * Start index for current page (0-based)
   */
  const startIndex = computed(() => {
    if (!isPaginationEnabled.value || !maxRows) {
      return 0
    }
    return (currentPage.value - 1) * maxRows
  })

  /**
   * End index for current page (exclusive, 0-based)
   */
  const endIndex = computed(() => {
    if (!isPaginationEnabled.value || !maxRows) {
      return data.value.length
    }
    return Math.min(startIndex.value + maxRows, data.value.length)
  })

  /**
   * Current page's data slice
   */
  const paginatedData = computed(() => {
    if (!isPaginationEnabled.value) {
      return data.value
    }
    return data.value.slice(startIndex.value, endIndex.value)
  })

  /**
   * Whether there is a next page
   */
  const hasNext = computed(() => {
    return currentPage.value < totalPages.value
  })

  /**
   * Whether there is a previous page
   */
  const hasPrev = computed(() => {
    return currentPage.value > 1
  })

  /**
   * Navigate to next page
   */
  function nextPage() {
    if (hasNext.value) {
      currentPage.value += 1
    }
  }

  /**
   * Navigate to previous page
   */
  function prevPage() {
    if (hasPrev.value) {
      currentPage.value -= 1
    }
  }

  /**
   * Navigate to specific page (1-based)
   *
   * @param page - Page number to navigate to
   */
  function goToPage(page: number) {
    // Clamp page number to valid range
    const targetPage = Math.max(1, Math.min(page, totalPages.value))
    currentPage.value = targetPage
  }

  /**
   * Reset pagination to first page
   */
  function resetPagination() {
    currentPage.value = 1
  }

  return {
    /** Current page number (1-based) */
    currentPage,
    /** Total number of pages */
    totalPages,
    /** Current page's data slice */
    paginatedData,
    /** Whether there is a next page */
    hasNext,
    /** Whether there is a previous page */
    hasPrev,
    /** Navigate to next page */
    nextPage,
    /** Navigate to previous page */
    prevPage,
    /** Navigate to specific page */
    goToPage,
    /** Reset to first page */
    resetPagination,
    /** Whether pagination is enabled */
    isPaginationEnabled,
  }
}
