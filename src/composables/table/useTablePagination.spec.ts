/**
 * Unit tests for useTablePagination composable
 *
 * Tests pagination state management, navigation functions,
 * page slicing, and boundary conditions.
 */

import { describe, it, expect } from 'vitest'
import { computed, ref } from 'vue'
import { useTablePagination } from './useTablePagination'
import { USERS, generateLargeDataset } from '../../../tests/fixtures/table-data'

describe('useTablePagination', () => {
  describe('Pagination Disabled (No maxRows)', () => {
    it('should show all data when pagination is disabled', () => {
      const data = computed(() => USERS)
      const { paginatedData, isPaginationEnabled } = useTablePagination(data, undefined)

      expect(isPaginationEnabled.value).toBe(false)
      expect(paginatedData.value).toHaveLength(5)
      expect(paginatedData.value).toEqual(USERS)
    })

    it('should always have 1 page when disabled', () => {
      const data = computed(() => USERS)
      const { totalPages } = useTablePagination(data, undefined)

      expect(totalPages.value).toBe(1)
    })

    it('should not allow navigation when disabled', () => {
      const data = computed(() => USERS)
      const { hasNext, hasPrev, currentPage } = useTablePagination(data, undefined)

      expect(hasNext.value).toBe(false)
      expect(hasPrev.value).toBe(false)
      expect(currentPage.value).toBe(1)
    })
  })

  describe('Pagination Enabled', () => {
    it('should paginate data correctly', () => {
      const data = computed(() => USERS) // 5 users
      const { paginatedData, currentPage, totalPages } = useTablePagination(data, 2)

      expect(totalPages.value).toBe(3) // 5 users / 2 per page = 3 pages
      expect(currentPage.value).toBe(1)
      expect(paginatedData.value).toHaveLength(2)
      expect(paginatedData.value[0].id).toBe(1)
      expect(paginatedData.value[1].id).toBe(2)
    })

    it('should calculate total pages correctly', () => {
      const data = computed(() => USERS) // 5 users

      const { totalPages: pages2 } = useTablePagination(data, 2)
      expect(pages2.value).toBe(3) // ceil(5/2) = 3

      const { totalPages: pages3 } = useTablePagination(data, 3)
      expect(pages3.value).toBe(2) // ceil(5/3) = 2

      const { totalPages: pages5 } = useTablePagination(data, 5)
      expect(pages5.value).toBe(1) // ceil(5/5) = 1

      const { totalPages: pages10 } = useTablePagination(data, 10)
      expect(pages10.value).toBe(1) // ceil(5/10) = 1
    })

    it('should enable pagination flag', () => {
      const data = computed(() => USERS)
      const { isPaginationEnabled } = useTablePagination(data, 2)

      expect(isPaginationEnabled.value).toBe(true)
    })
  })

  describe('Navigation Functions', () => {
    it('should navigate to next page', () => {
      const data = computed(() => USERS)
      const { currentPage, nextPage, paginatedData } = useTablePagination(data, 2)

      expect(currentPage.value).toBe(1)
      expect(paginatedData.value[0].id).toBe(1)

      nextPage()

      expect(currentPage.value).toBe(2)
      expect(paginatedData.value[0].id).toBe(3)
    })

    it('should navigate to previous page', () => {
      const data = computed(() => USERS)
      const { currentPage, nextPage, prevPage, paginatedData } = useTablePagination(data, 2)

      nextPage()
      expect(currentPage.value).toBe(2)

      prevPage()
      expect(currentPage.value).toBe(1)
      expect(paginatedData.value[0].id).toBe(1)
    })

    it('should navigate to specific page', () => {
      const data = computed(() => USERS)
      const { currentPage, goToPage, paginatedData } = useTablePagination(data, 2)

      goToPage(3)

      expect(currentPage.value).toBe(3)
      expect(paginatedData.value[0].id).toBe(5)
    })

    it('should not go beyond last page', () => {
      const data = computed(() => USERS)
      const { currentPage, nextPage, hasNext } = useTablePagination(data, 2)

      nextPage() // Page 2
      nextPage() // Page 3
      expect(currentPage.value).toBe(3)
      expect(hasNext.value).toBe(false)

      nextPage() // Should not advance
      expect(currentPage.value).toBe(3)
    })

    it('should not go before first page', () => {
      const data = computed(() => USERS)
      const { currentPage, prevPage, hasPrev } = useTablePagination(data, 2)

      expect(currentPage.value).toBe(1)
      expect(hasPrev.value).toBe(false)

      prevPage() // Should not go back
      expect(currentPage.value).toBe(1)
    })

    it('should clamp page number in goToPage', () => {
      const data = computed(() => USERS)
      const { currentPage, goToPage, totalPages } = useTablePagination(data, 2)

      // Try to go to page 0
      goToPage(0)
      expect(currentPage.value).toBe(1)

      // Try to go beyond total pages
      goToPage(100)
      expect(currentPage.value).toBe(totalPages.value)
    })
  })

  describe('Navigation State', () => {
    it('should track hasNext correctly', () => {
      const data = computed(() => USERS)
      const { hasNext, nextPage } = useTablePagination(data, 2)

      expect(hasNext.value).toBe(true)

      nextPage()
      expect(hasNext.value).toBe(true)

      nextPage()
      expect(hasNext.value).toBe(false)
    })

    it('should track hasPrev correctly', () => {
      const data = computed(() => USERS)
      const { hasPrev, nextPage } = useTablePagination(data, 2)

      expect(hasPrev.value).toBe(false)

      nextPage()
      expect(hasPrev.value).toBe(true)

      nextPage()
      expect(hasPrev.value).toBe(true)
    })
  })

  describe('Data Slicing', () => {
    it('should show correct items on each page', () => {
      const data = computed(() => USERS)
      const { paginatedData, nextPage } = useTablePagination(data, 2)

      // Page 1
      expect(paginatedData.value.map(u => u.id)).toEqual([1, 2])

      // Page 2
      nextPage()
      expect(paginatedData.value.map(u => u.id)).toEqual([3, 4])

      // Page 3
      nextPage()
      expect(paginatedData.value.map(u => u.id)).toEqual([5])
    })

    it('should handle last page with fewer items', () => {
      const data = computed(() => USERS) // 5 users
      const { paginatedData, goToPage } = useTablePagination(data, 2)

      goToPage(3) // Last page

      expect(paginatedData.value).toHaveLength(1)
      expect(paginatedData.value[0].id).toBe(5)
    })

    it('should handle exact page boundary', () => {
      const data = computed(() => USERS.slice(0, 4)) // 4 users
      const { paginatedData, goToPage, totalPages } = useTablePagination(data, 2)

      expect(totalPages.value).toBe(2)

      goToPage(2)
      expect(paginatedData.value).toHaveLength(2)
      expect(paginatedData.value[0].id).toBe(3)
      expect(paginatedData.value[1].id).toBe(4)
    })
  })

  describe('Reset Function', () => {
    it('should reset to first page', () => {
      const data = computed(() => USERS)
      const { currentPage, goToPage, resetPagination } = useTablePagination(data, 2)

      goToPage(3)
      expect(currentPage.value).toBe(3)

      resetPagination()
      expect(currentPage.value).toBe(1)
    })
  })

  describe('Large Datasets', () => {
    it('should handle 1000 rows with 100 per page', () => {
      const largeData = generateLargeDataset(1000)
      const data = computed(() => largeData)
      const { totalPages, paginatedData } = useTablePagination(data, 100)

      expect(totalPages.value).toBe(10)
      expect(paginatedData.value).toHaveLength(100)
    })

    it('should navigate through large dataset', () => {
      const largeData = generateLargeDataset(1000)
      const data = computed(() => largeData)
      const { currentPage, goToPage, paginatedData } = useTablePagination(data, 100)

      goToPage(5)
      expect(currentPage.value).toBe(5)
      expect(paginatedData.value).toHaveLength(100)
      expect(paginatedData.value[0].id).toBe(401) // (5-1) * 100 + 1
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty data', () => {
      const data = computed(() => [])
      const { paginatedData, totalPages } = useTablePagination(data, 10)

      expect(totalPages.value).toBe(0)
      expect(paginatedData.value).toHaveLength(0)
    })

    it('should handle single item', () => {
      const data = computed(() => [{ id: 1 }])
      const { paginatedData, totalPages } = useTablePagination(data, 10)

      expect(totalPages.value).toBe(1)
      expect(paginatedData.value).toHaveLength(1)
    })

    it('should handle maxRows = 0 as disabled', () => {
      const data = computed(() => USERS)
      const { isPaginationEnabled, paginatedData } = useTablePagination(data, 0)

      expect(isPaginationEnabled.value).toBe(false)
      expect(paginatedData.value).toHaveLength(5)
    })

    it('should handle maxRows larger than dataset', () => {
      const data = computed(() => USERS)
      const { totalPages, paginatedData } = useTablePagination(data, 100)

      expect(totalPages.value).toBe(1)
      expect(paginatedData.value).toHaveLength(5)
    })
  })

  describe('Reactive Updates', () => {
    it('should update when data changes', () => {
      const dataRef = ref(USERS.slice(0, 2))
      const data = computed(() => dataRef.value)
      const { paginatedData, totalPages } = useTablePagination(data, 2)

      expect(totalPages.value).toBe(1)
      expect(paginatedData.value).toHaveLength(2)

      // Change data
      dataRef.value = USERS // 5 users now

      expect(totalPages.value).toBe(3)
      expect(paginatedData.value).toHaveLength(2)
    })

    it('should reset to valid page when data shrinks', () => {
      const dataRef = ref(USERS) // 5 users
      const data = computed(() => dataRef.value)
      const { currentPage, goToPage, totalPages } = useTablePagination(data, 2)

      goToPage(3) // Go to last page
      expect(currentPage.value).toBe(3)

      // Shrink data to 2 users (1 page)
      dataRef.value = USERS.slice(0, 2)

      // Current page should be clamped to valid range
      goToPage(3) // Try to go to page 3
      expect(currentPage.value).toBe(totalPages.value) // Should clamp to last page (1)
    })
  })
})
