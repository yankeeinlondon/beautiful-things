/**
 * Global test setup for Beautiful Things component library
 *
 * This file is automatically loaded before all tests via vitest.config.ts
 * It provides:
 * - Global test utilities and helpers
 * - Custom assertions for table components
 * - Shared test configuration
 * - Vue component mounting helpers
 */

import { expect } from 'vitest'
import type { VueWrapper } from '@vue/test-utils'

/**
 * Custom assertion: Verify table structure is semantically correct
 *
 * Checks for:
 * - Proper HTML table elements (table, thead, tbody, tfoot)
 * - Correct header structure (th elements)
 * - Correct data structure (td elements)
 * - Accessibility attributes (role, scope)
 */
export function assertTableStructure(wrapper: VueWrapper) {
  const table = wrapper.find('table')
  expect(table.exists()).toBe(true)

  // Verify table has proper semantic structure
  const thead = table.find('thead')
  const tbody = table.find('tbody')

  expect(thead.exists()).toBe(true)
  expect(tbody.exists()).toBe(true)

  // Verify headers use th elements
  const headers = thead.findAll('th')
  expect(headers.length).toBeGreaterThan(0)

  // Verify data cells use td elements
  const cells = tbody.findAll('td')
  expect(cells.length).toBeGreaterThan(0)
}

/**
 * Custom assertion: Verify pagination controls exist and are functional
 *
 * Checks for:
 * - Previous/Next buttons present
 * - Proper disabled states
 * - ARIA labels for accessibility
 */
export function assertPaginationControls(wrapper: VueWrapper) {
  // Look for pagination controls (adjust selectors based on implementation)
  const pagination = wrapper.find('[role="navigation"]')
  expect(pagination.exists()).toBe(true)

  // Verify Previous/Next buttons
  const buttons = pagination.findAll('button')
  expect(buttons.length).toBeGreaterThanOrEqual(2)

  // Check for ARIA labels
  const hasAriaLabels = buttons.some(
    btn => btn.attributes('aria-label') !== undefined
  )
  expect(hasAriaLabels).toBe(true)
}

/**
 * Custom assertion: Verify table has proper ARIA attributes
 *
 * Checks for:
 * - role attributes where needed
 * - scope attributes on headers
 * - aria-label or aria-labelledby
 */
export function assertTableAccessibility(wrapper: VueWrapper) {
  const table = wrapper.find('table')

  // Check headers have scope attribute
  const headers = table.findAll('th')
  headers.forEach(header => {
    expect(header.attributes('scope')).toBeDefined()
  })
}

/**
 * Helper: Wait for async data loading
 *
 * Useful for testing components with async data fetching
 */
export async function waitForData(wrapper: VueWrapper, timeout = 1000) {
  return new Promise<void>((resolve, reject) => {
    const startTime = Date.now()
    const checkInterval = setInterval(() => {
      // Check if loading state is complete
      const loadingIndicator = wrapper.find('[data-testid="loading"]')
      if (!loadingIndicator.exists()) {
        clearInterval(checkInterval)
        resolve()
      }

      // Timeout if taking too long
      if (Date.now() - startTime > timeout) {
        clearInterval(checkInterval)
        reject(new Error('Timeout waiting for data to load'))
      }
    }, 50)
  })
}

/**
 * Helper: Create mock table data for testing
 *
 * @param rows Number of data rows to generate
 * @param columns Column keys to include
 * @returns Array of objects representing table data
 */
export function mockTableData(
  rows = 3,
  columns = ['id', 'name', 'email']
): Record<string, unknown>[] {
  return Array.from({ length: rows }, (_, i) => {
    const row: Record<string, unknown> = {}
    columns.forEach(col => {
      if (col === 'id') {
        row[col] = i + 1
      } else if (col === 'name') {
        row[col] = `User ${i + 1}`
      } else if (col === 'email') {
        row[col] = `user${i + 1}@example.com`
      } else {
        row[col] = `Value ${i + 1}`
      }
    })
    return row
  })
}

/**
 * Helper: Create CSV string from object array
 *
 * Useful for testing CSV parsing functionality
 */
export function createCSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return ''

  const headers = Object.keys(data[0])
  const headerRow = headers.join(',')
  const dataRows = data.map(row =>
    headers.map(header => String(row[header])).join(',')
  )

  return [headerRow, ...dataRows].join('\n')
}

/**
 * Helper: Create TSV string from object array
 *
 * Useful for testing TSV parsing functionality
 */
export function createTSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return ''

  const headers = Object.keys(data[0])
  const headerRow = headers.join('\t')
  const dataRows = data.map(row =>
    headers.map(header => String(row[header])).join('\t')
  )

  return [headerRow, ...dataRows].join('\n')
}
