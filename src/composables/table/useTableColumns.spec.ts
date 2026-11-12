/**
 * Unit tests for useTableColumns composable
 *
 * Tests column detection, auto-detection from data,
 * explicit column definitions, and column merging logic.
 */

import { describe, it, expect } from 'vitest'
import { computed } from 'vue'
import { useTableColumns } from './useTableColumns'
import { USERS, PRODUCTS } from '../../../tests/fixtures/table-data'
import type { ColumnDefinition } from '@/components/table/BtTable.types'

describe('useTableColumns', () => {
  describe('Auto-detection', () => {
    it('should auto-detect columns from data', () => {
      const data = computed(() => USERS)
      const { columns, columnKeys } = useTableColumns(data)

      expect(columns.value).toHaveLength(3)
      expect(columnKeys.value).toEqual(['id', 'name', 'email'])
    })

    it('should auto-detect columns from products data', () => {
      const data = computed(() => PRODUCTS)
      const { columns, columnKeys } = useTableColumns(data)

      expect(columns.value).toHaveLength(5)
      expect(columnKeys.value).toEqual(['sku', 'name', 'price', 'stock', 'category'])
    })

    it('should handle empty data', () => {
      const data = computed(() => [])
      const { columns, columnKeys } = useTableColumns(data)

      expect(columns.value).toHaveLength(0)
      expect(columnKeys.value).toHaveLength(0)
    })

    it('should use column key as default label', () => {
      const data = computed(() => USERS)
      const { columns } = useTableColumns(data)

      expect(columns.value[0].label).toBe('id')
      expect(columns.value[1].label).toBe('name')
      expect(columns.value[2].label).toBe('email')
    })

    it('should default alignment to left', () => {
      const data = computed(() => USERS)
      const { columns } = useTableColumns(data)

      columns.value.forEach(col => {
        expect(col.align).toBe('left')
      })
    })
  })

  describe('Explicit Column Definitions', () => {
    it('should use explicit column definitions', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'id', label: 'User ID', width: '80px', align: 'right' },
        { key: 'name', label: 'Full Name', width: '200px' },
        { key: 'email', label: 'Email Address' },
      ]

      const { columns } = useTableColumns(data, explicitColumns)

      expect(columns.value).toHaveLength(3)
      expect(columns.value[0].label).toBe('User ID')
      expect(columns.value[0].width).toBe('80px')
      expect(columns.value[0].align).toBe('right')
      expect(columns.value[1].label).toBe('Full Name')
      expect(columns.value[1].width).toBe('200px')
    })

    it('should merge explicit and auto-detected columns', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'name', label: 'Full Name' },
        { key: 'email', label: 'Email Address' },
        // Note: 'id' is not in explicit columns, should be auto-added
      ]

      const { columns, columnKeys } = useTableColumns(data, explicitColumns)

      // Should have all 3 columns
      expect(columns.value).toHaveLength(3)

      // Explicit columns should come first
      expect(columns.value[0].key).toBe('name')
      expect(columns.value[0].label).toBe('Full Name')
      expect(columns.value[1].key).toBe('email')
      expect(columns.value[1].label).toBe('Email Address')

      // Auto-detected 'id' should be added at the end
      expect(columns.value[2].key).toBe('id')
      expect(columns.value[2].label).toBe('id') // Default label
    })

    it('should preserve explicit column order', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'email', label: 'Email' },
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
      ]

      const { columnKeys } = useTableColumns(data, explicitColumns)

      // Should use explicit order
      expect(columnKeys.value).toEqual(['email', 'id', 'name'])
    })

    it('should allow subset of columns', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        // Omit 'id' intentionally
      ]

      const { columns } = useTableColumns(data, explicitColumns)

      // Should have all 3 columns (auto-detected id is added)
      expect(columns.value).toHaveLength(3)

      // First two should be explicit
      expect(columns.value[0].key).toBe('name')
      expect(columns.value[1].key).toBe('email')

      // Third should be auto-detected
      expect(columns.value[2].key).toBe('id')
    })
  })

  describe('Reactive Updates', () => {
    it('should update columns when data changes', () => {
      const data = computed(() => USERS)
      const { columns } = useTableColumns(data)

      expect(columns.value).toHaveLength(3)

      // Change data reference (in real usage, data.value would change)
      const data2 = computed(() => PRODUCTS)
      const { columns: columns2 } = useTableColumns(data2)

      expect(columns2.value).toHaveLength(5)
    })

    it('should handle data structure changes', () => {
      let currentData: Record<string, unknown>[] = USERS
      const data = computed(() => currentData)
      const { columns } = useTableColumns(data)

      expect(columns.value).toHaveLength(3)

      // Simulate data structure change
      currentData = PRODUCTS
      const data2 = computed(() => currentData)
      const { columns: columns2 } = useTableColumns(data2)

      expect(columns2.value).toHaveLength(5)
    })
  })

  describe('Column Definition Properties', () => {
    it('should support custom alignment', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'id', align: 'right' },
        { key: 'name', align: 'left' },
        { key: 'email', align: 'center' },
      ]

      const { columns } = useTableColumns(data, explicitColumns)

      expect(columns.value[0].align).toBe('right')
      expect(columns.value[1].align).toBe('left')
      expect(columns.value[2].align).toBe('center')
    })

    it('should support custom widths', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'id', width: '80px' },
        { key: 'name', width: '200px' },
        { key: 'email', width: '250px' },
      ]

      const { columns } = useTableColumns(data, explicitColumns)

      expect(columns.value[0].width).toBe('80px')
      expect(columns.value[1].width).toBe('200px')
      expect(columns.value[2].width).toBe('250px')
    })

    it('should support percentage widths', () => {
      const data = computed(() => USERS)
      const explicitColumns: ColumnDefinition[] = [
        { key: 'id', width: '10%' },
        { key: 'name', width: '40%' },
        { key: 'email', width: '50%' },
      ]

      const { columns } = useTableColumns(data, explicitColumns)

      expect(columns.value[0].width).toBe('10%')
      expect(columns.value[1].width).toBe('40%')
      expect(columns.value[2].width).toBe('50%')
    })
  })

  describe('Auto-detected Column Properties', () => {
    it('should expose auto-detected column keys separately', () => {
      const data = computed(() => USERS)
      const { autoColumnKeys } = useTableColumns(data)

      expect(autoColumnKeys.value).toEqual(['id', 'name', 'email'])
    })

    it('should expose auto-detected columns separately', () => {
      const data = computed(() => USERS)
      const { autoColumns } = useTableColumns(data)

      expect(autoColumns.value).toHaveLength(3)
      expect(autoColumns.value[0].key).toBe('id')
      expect(autoColumns.value[0].label).toBe('id')
      expect(autoColumns.value[0].align).toBe('left')
    })
  })

  describe('Edge Cases', () => {
    it('should handle single column data', () => {
      const data = computed(() => [
        { id: 1 },
        { id: 2 },
        { id: 3 },
      ])
      const { columns } = useTableColumns(data)

      expect(columns.value).toHaveLength(1)
      expect(columns.value[0].key).toBe('id')
    })

    it('should handle data with many columns', () => {
      const data = computed(() => [{
        col1: 1,
        col2: 2,
        col3: 3,
        col4: 4,
        col5: 5,
        col6: 6,
        col7: 7,
        col8: 8,
        col9: 9,
        col10: 10,
      }])
      const { columns } = useTableColumns(data)

      expect(columns.value).toHaveLength(10)
    })

    it('should handle empty explicit columns array', () => {
      const data = computed(() => USERS)
      const { columns } = useTableColumns(data, [])

      // Should fall back to auto-detection
      expect(columns.value).toHaveLength(3)
    })
  })
})
