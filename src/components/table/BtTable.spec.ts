/**
 * Integration tests for BtTable component
 *
 * Tests component mounting, data parsing, slots, error handling,
 * and props reactivity using fixtures from tests/fixtures/table-data.ts
 */

import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import BtTable from './BtTable.vue'
import {
  USERS,
  USERS_CSV,
  USERS_TSV,
  USERS_JSON,
  PRODUCTS,
  PRODUCTS_CSV,
  SINGLE_ROW,
  SINGLE_ROW_CSV,
  EMPTY_ARRAY,
  EMPTY_CSV,
  MALFORMED_CSV,
  MALFORMED_JSON,
  INVALID_JSON_NOT_ARRAY,
  type User,
  type Product,
} from '../../../tests/fixtures/table-data'

describe('BtTable', () => {
  describe('Component Mounting', () => {
    it('should mount successfully with object array data', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS },
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.bt-table-container').exists()).toBe(true)
    })

    it('should mount successfully with CSV data', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS_CSV },
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(true)
    })

    it('should mount successfully with TSV data', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS_TSV },
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(true)
    })

    it('should mount successfully with JSON data', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS_JSON },
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(true)
    })

    it('should mount successfully with no data prop', () => {
      const wrapper = mount(BtTable)

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.bt-table-empty').exists()).toBe(true)
    })
  })

  describe('Data Format Parsing', () => {
    it('should parse and display object array data', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(USERS.length)

      // Check first row data
      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[0].text()).toBe('1')
      expect(firstRowCells[1].text()).toBe('Alice Johnson')
      expect(firstRowCells[2].text()).toBe('alice@example.com')
    })

    it('should parse and display CSV data', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS_CSV },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)

      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[1].text()).toBe('Alice Johnson')
    })

    it('should parse and display TSV data', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS_TSV },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)

      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[1].text()).toBe('Alice Johnson')
    })

    it('should parse and display JSON data', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS_JSON },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)

      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[1].text()).toBe('Alice Johnson')
    })

    it('should handle products data with diverse types', () => {
      const wrapper = mount(BtTable<Product>, {
        props: { data: PRODUCTS_CSV },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(PRODUCTS.length)

      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[0].text()).toBe('LAP-001')
      expect(firstRowCells[2].text()).toBe('1299.99')
    })
  })

  describe('Column Auto-Detection', () => {
    it('should auto-detect columns from object array', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
      })

      const headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers).toHaveLength(3)
      expect(headers[0].text()).toBe('id')
      expect(headers[1].text()).toBe('name')
      expect(headers[2].text()).toBe('email')
    })

    it('should auto-detect columns from CSV', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS_CSV },
      })

      const headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers).toHaveLength(3)
      expect(headers[0].text()).toBe('id')
      expect(headers[1].text()).toBe('name')
      expect(headers[2].text()).toBe('email')
    })
  })

  describe('Explicit Column Definitions', () => {
    it('should use explicit column definitions with custom labels', () => {
      const wrapper = mount(BtTable<User>, {
        props: {
          data: USERS,
          columns: [
            { key: 'id', label: 'User ID', align: 'center' },
            { key: 'name', label: 'Full Name', align: 'left' },
            { key: 'email', label: 'Email Address', align: 'left' },
          ],
        },
      })

      const headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers[0].text()).toBe('User ID')
      expect(headers[1].text()).toBe('Full Name')
      expect(headers[2].text()).toBe('Email Address')
    })

    it('should apply column width styles', () => {
      const wrapper = mount(BtTable<User>, {
        props: {
          data: USERS,
          columns: [
            { key: 'id', label: 'ID', width: '80px' },
            { key: 'name', label: 'Name', width: '200px' },
            { key: 'email', label: 'Email' },
          ],
        },
      })

      const headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers[0].attributes('style')).toContain('width: 80px')
      expect(headers[1].attributes('style')).toContain('width: 200px')
    })

    it('should apply column alignment styles', () => {
      const wrapper = mount(BtTable<User>, {
        props: {
          data: USERS,
          columns: [
            { key: 'id', label: 'ID', align: 'right' },
            { key: 'name', label: 'Name', align: 'left' },
            { key: 'email', label: 'Email', align: 'center' },
          ],
        },
      })

      const cells = wrapper.findAll('.bt-table-body .bt-table-row')[0].findAll('.bt-table-cell')
      expect(cells[0].attributes('style')).toContain('text-align: right')
      expect(cells[1].attributes('style')).toContain('text-align: left')
      expect(cells[2].attributes('style')).toContain('text-align: center')
    })
  })

  describe('Pagination', () => {
    it('should display all rows when pagination is disabled', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)
      expect(wrapper.find('nav.bt-pagination').exists()).toBe(false)
    })

    it('should paginate when maxRows is set', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(2)
      expect(wrapper.find('nav.bt-pagination').exists()).toBe(true)
    })

    it('should show correct pagination info', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const paginationInfo = wrapper.find('.bt-pagination-info')
      expect(paginationInfo.text()).toBe('Page 1 of 3')
    })

    it('should navigate to next page', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const nextButton = wrapper.findAll('.bt-pagination-btn')[1]
      await nextButton.trigger('click')

      const paginationInfo = wrapper.find('.bt-pagination-info')
      expect(paginationInfo.text()).toBe('Page 2 of 3')

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      const firstRowCells = rows[0].findAll('.bt-table-cell')
      expect(firstRowCells[1].text()).toBe('Charlie Davis')
    })

    it('should navigate to previous page', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const nextButton = wrapper.findAll('.bt-pagination-btn')[1]
      await nextButton.trigger('click')
      await nextButton.trigger('click')

      const prevButton = wrapper.findAll('.bt-pagination-btn')[0]
      await prevButton.trigger('click')

      const paginationInfo = wrapper.find('.bt-pagination-info')
      expect(paginationInfo.text()).toBe('Page 2 of 3')
    })

    it('should disable previous button on first page', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const prevButton = wrapper.findAll('.bt-pagination-btn')[0]
      expect(prevButton.attributes('disabled')).toBeDefined()
    })

    it('should disable next button on last page', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const nextButton = wrapper.findAll('.bt-pagination-btn')[1]
      await nextButton.trigger('click')
      await nextButton.trigger('click')

      expect(nextButton.attributes('disabled')).toBeDefined()
    })
  })

  describe('Loading State', () => {
    it('should show loading state when isLoading is true', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS, isLoading: true },
      })

      expect(wrapper.find('.bt-table-loading').exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(false)
    })

    it('should use custom loading slot', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS, isLoading: true },
        slots: {
          loading: '<div class="custom-loading">Please wait...</div>',
        },
      })

      expect(wrapper.find('.custom-loading').exists()).toBe(true)
      expect(wrapper.find('.custom-loading').text()).toBe('Please wait...')
    })

    it('should hide table content when loading', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS, isLoading: true },
      })

      expect(wrapper.find('.bt-table-wrapper').exists()).toBe(false)
    })
  })

  describe('Empty State', () => {
    it('should show error state when data is empty array', () => {
      // Empty array triggers parse error
      const wrapper = mount(BtTable, {
        props: { data: EMPTY_ARRAY },
      })

      expect(wrapper.find('.bt-table-error').exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(false)
    })

    it('should show empty state when no data provided', () => {
      const wrapper = mount(BtTable)

      expect(wrapper.find('.bt-table-empty').exists()).toBe(true)
    })

    it('should use custom error slot for empty array', () => {
      // Empty array triggers parse error
      const wrapper = mount(BtTable, {
        props: { data: EMPTY_ARRAY },
        slots: {
          error: '<div class="custom-error">No records found</div>',
        },
      })

      expect(wrapper.find('.custom-error').exists()).toBe(true)
      expect(wrapper.find('.custom-error').text()).toBe('No records found')
    })
  })

  describe('Error Handling', () => {
    it('should show error state for empty CSV', () => {
      const wrapper = mount(BtTable, {
        props: { data: EMPTY_CSV },
      })

      expect(wrapper.find('.bt-table-error').exists()).toBe(true)
      expect(wrapper.find('.bt-table').exists()).toBe(false)
    })

    it('should show error state for malformed JSON', () => {
      const wrapper = mount(BtTable, {
        props: { data: MALFORMED_JSON },
      })

      expect(wrapper.find('.bt-table-error').exists()).toBe(true)
    })

    it('should show error state for JSON that is not an array', () => {
      const wrapper = mount(BtTable, {
        props: { data: INVALID_JSON_NOT_ARRAY },
      })

      expect(wrapper.find('.bt-table-error').exists()).toBe(true)
    })

    it('should emit error event on parse failure', () => {
      const wrapper = mount(BtTable, {
        props: { data: MALFORMED_JSON },
      })

      expect(wrapper.emitted('error')).toBeTruthy()
      expect(wrapper.emitted('error')![0][0]).toHaveProperty('code')
      expect(wrapper.emitted('error')![0][0]).toHaveProperty('message')
    })

    it('should use custom error slot with error details', () => {
      const wrapper = mount(BtTable, {
        props: { data: MALFORMED_JSON },
        slots: {
          error: `<template #error="{ error }">
            <div class="custom-error">{{ error.code }}: {{ error.message }}</div>
          </template>`,
        },
      })

      expect(wrapper.find('.custom-error').exists()).toBe(true)
    })
  })

  describe('Slots - Title and Footer', () => {
    it('should display title from prop', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS, title: 'User List' },
      })

      expect(wrapper.find('.bt-table-title').exists()).toBe(true)
      expect(wrapper.find('.bt-table-title').text()).toBe('User List')
    })

    it('should use custom title slot', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS },
        slots: {
          title: '<h2 class="custom-title">My Custom Title</h2>',
        },
      })

      expect(wrapper.find('.custom-title').exists()).toBe(true)
      expect(wrapper.find('.custom-title').text()).toBe('My Custom Title')
    })

    it('should display footer from prop', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS, footer: 'Total: 5 users' },
      })

      expect(wrapper.find('.bt-table-footer').exists()).toBe(true)
      expect(wrapper.find('.bt-table-footer').text()).toBe('Total: 5 users')
    })

    it('should use custom footer slot', () => {
      const wrapper = mount(BtTable, {
        props: { data: USERS },
        slots: {
          footer: '<div class="custom-footer">Custom Footer Content</div>',
        },
      })

      expect(wrapper.find('.custom-footer').exists()).toBe(true)
      expect(wrapper.find('.custom-footer').text()).toBe('Custom Footer Content')
    })
  })

  describe('Slots - Header Cell', () => {
    it('should use custom header-cell slot', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
        slots: {
          'header-cell': `<template #header-cell="{ column }">
            <strong class="custom-header">{{ column.key }}</strong>
          </template>`,
        },
      })

      const customHeaders = wrapper.findAll('.custom-header')
      expect(customHeaders).toHaveLength(3)
      expect(customHeaders[0].text()).toBe('id')
    })
  })

  describe('Slots - Data Cell', () => {
    it('should use custom cell slot', () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
        slots: {
          cell: `<template #cell="{ value }">
            <span class="custom-cell">{{ value }}</span>
          </template>`,
        },
      })

      const customCells = wrapper.findAll('.custom-cell')
      expect(customCells.length).toBeGreaterThan(0)
    })

    it('should provide correct cell slot props', () => {
      const cellSlotFn = vi.fn()

      mount(BtTable<User>, {
        props: { data: SINGLE_ROW },
        slots: {
          cell: cellSlotFn,
        },
      })

      // Should be called for each cell in single row
      expect(cellSlotFn).toHaveBeenCalled()

      const firstCall = cellSlotFn.mock.calls[0][0]
      expect(firstCall).toHaveProperty('value')
      expect(firstCall).toHaveProperty('row')
      expect(firstCall).toHaveProperty('column')
      expect(firstCall).toHaveProperty('rowIndex')
      expect(firstCall).toHaveProperty('colIndex')
    })
  })

  describe('Props Reactivity', () => {
    it('should update table when data prop changes', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
      })

      let rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)

      await wrapper.setProps({ data: SINGLE_ROW })

      rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(1)
    })

    it('should update table when switching between data formats', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS },
      })

      let rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)

      await wrapper.setProps({ data: USERS_CSV })

      rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(5)
    })

    it('should reset pagination when data changes', async () => {
      const wrapper = mount(BtTable<User>, {
        props: { data: USERS, maxRows: 2 },
      })

      const nextButton = wrapper.findAll('.bt-pagination-btn')[1]
      await nextButton.trigger('click')

      let paginationInfo = wrapper.find('.bt-pagination-info')
      expect(paginationInfo.text()).toBe('Page 2 of 3')

      await wrapper.setProps({ data: PRODUCTS })

      paginationInfo = wrapper.find('.bt-pagination-info')
      expect(paginationInfo.text()).toBe('Page 1 of 3')
    })

    it('should update when columns prop changes', async () => {
      const wrapper = mount(BtTable<User>, {
        props: {
          data: USERS,
          columns: [{ key: 'name', label: 'Name Only' }],
        },
      })

      // Column merging: explicit columns first, then remaining auto-detected columns
      let headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers.length).toBe(3) // All 3 columns shown
      // First column should have custom label from explicit definition
      expect(headers[0].text()).toBe('Name Only')

      await wrapper.setProps({
        columns: [
          { key: 'name', label: 'Updated Name' },
          { key: 'email', label: 'Updated Email' },
        ],
      })

      headers = wrapper.findAll('.bt-table-header-cell')
      expect(headers.length).toBe(3)
      // Verify column labels updated
      expect(headers[0].text()).toBe('Updated Name')
      const headerTexts = headers.map(h => h.text())
      expect(headerTexts).toContain('Updated Email')
    })
  })

  describe('Edge Cases', () => {
    it('should handle single row data', () => {
      const wrapper = mount(BtTable, {
        props: { data: SINGLE_ROW },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(1)
    })

    it('should handle single row CSV', () => {
      const wrapper = mount(BtTable, {
        props: { data: SINGLE_ROW_CSV },
      })

      const rows = wrapper.findAll('.bt-table-body .bt-table-row')
      expect(rows).toHaveLength(1)
    })

    it('should handle malformed CSV gracefully', () => {
      const wrapper = mount(BtTable, {
        props: { data: MALFORMED_CSV },
      })

      // Should still render with auto-detected columns
      // papaparse is lenient with field mismatches
      expect(wrapper.find('.bt-table').exists()).toBe(true)
    })
  })
})
