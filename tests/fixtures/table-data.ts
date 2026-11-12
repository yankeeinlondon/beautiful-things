/**
 * Test fixtures for table component data
 *
 * Provides sample data in multiple formats:
 * - CSV (Comma-Separated Values)
 * - TSV (Tab-Separated Values)
 * - JSON (stringified)
 * - Object[] (direct JavaScript objects)
 *
 * These fixtures are used across all table component tests
 * to ensure consistent test data and coverage of edge cases.
 */

// ============================================================================
// Basic User Data - Simple 3-column table
// ============================================================================

export interface User extends Record<string, unknown> {
  id: number
  name: string
  email: string
}

export const USERS: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com' },
  { id: 4, name: 'Diana Wilson', email: 'diana@example.com' },
  { id: 5, name: 'Eve Martinez', email: 'eve@example.com' },
]

export const USERS_CSV = `id,name,email
1,Alice Johnson,alice@example.com
2,Bob Smith,bob@example.com
3,Charlie Davis,charlie@example.com
4,Diana Wilson,diana@example.com
5,Eve Martinez,eve@example.com`

export const USERS_TSV = `id\tname\temail
1\tAlice Johnson\talice@example.com
2\tBob Smith\tbob@example.com
3\tCharlie Davis\tcharlie@example.com
4\tDiana Wilson\tdiana@example.com
5\tEve Martinez\teve@example.com`

export const USERS_JSON = JSON.stringify(USERS)

// ============================================================================
// Product Data - Diverse data types (numbers, strings, decimals)
// ============================================================================

export interface Product extends Record<string, unknown> {
  sku: string
  name: string
  price: number
  stock: number
  category: string
}

export const PRODUCTS: Product[] = [
  { sku: 'LAP-001', name: 'Laptop Pro 15"', price: 1299.99, stock: 42, category: 'Electronics' },
  { sku: 'MOU-002', name: 'Wireless Mouse', price: 24.99, stock: 156, category: 'Accessories' },
  { sku: 'KEY-003', name: 'Mechanical Keyboard', price: 89.99, stock: 78, category: 'Accessories' },
  { sku: 'MON-004', name: '27" 4K Monitor', price: 449.99, stock: 23, category: 'Electronics' },
  { sku: 'USB-005', name: 'USB-C Hub', price: 39.99, stock: 201, category: 'Accessories' },
]

export const PRODUCTS_CSV = `sku,name,price,stock,category
LAP-001,Laptop Pro 15",1299.99,42,Electronics
MOU-002,Wireless Mouse,24.99,156,Accessories
KEY-003,Mechanical Keyboard,89.99,78,Accessories
MON-004,27" 4K Monitor,449.99,23,Electronics
USB-005,USB-C Hub,39.99,201,Accessories`

export const PRODUCTS_TSV = `sku\tname\tprice\tstock\tcategory
LAP-001\tLaptop Pro 15"\t1299.99\t42\tElectronics
MOU-002\tWireless Mouse\t24.99\t156\tAccessories
KEY-003\tMechanical Keyboard\t89.99\t78\tAccessories
MON-004\t27" 4K Monitor\t449.99\t23\tElectronics
USB-005\tUSB-C Hub\t39.99\t201\tAccessories`

export const PRODUCTS_JSON = JSON.stringify(PRODUCTS)

// ============================================================================
// Edge Cases - Testing special characters, nulls, empty values
// ============================================================================

export interface EdgeCaseData extends Record<string, unknown> {
  id: number
  description: string
  value: string | null
}

export const EDGE_CASES: EdgeCaseData[] = [
  { id: 1, description: 'Comma in value', value: 'Smith, John' },
  { id: 2, description: 'Quote in value', value: 'He said "hello"' },
  { id: 3, description: 'Newline in value', value: 'Line 1\nLine 2' },
  { id: 4, description: 'Tab in value', value: 'Column\tA' },
  { id: 5, description: 'Null value', value: null },
  { id: 6, description: 'Empty string', value: '' },
  { id: 7, description: 'Unicode characters', value: '日本語 🎉' },
]

// CSV with proper RFC 4180 escaping
export const EDGE_CASES_CSV = `id,description,value
1,Comma in value,"Smith, John"
2,Quote in value,"He said ""hello"""
3,Newline in value,"Line 1
Line 2"
4,Tab in value,"Column\tA"
5,Null value,
6,Empty string,""
7,Unicode characters,日本語 🎉`

// TSV with edge cases
export const EDGE_CASES_TSV = `id\tdescription\tvalue
1\tComma in value\tSmith, John
2\tQuote in value\tHe said "hello"
3\tNewline in value\tLine 1
Line 2
4\tTab in value\tColumn\tA
5\tNull value\t
6\tEmpty string\t
7\tUnicode characters\t日本語 🎉`

export const EDGE_CASES_JSON = JSON.stringify(EDGE_CASES)

// ============================================================================
// Large Dataset - For performance testing
// ============================================================================

export function generateLargeDataset(rows: number): Record<string, unknown>[] {
  return Array.from({ length: rows }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: i % 3 === 0 ? 'Admin' : i % 3 === 1 ? 'Editor' : 'Viewer',
    createdAt: new Date(2024, 0, i % 365 + 1).toISOString(),
    active: i % 2 === 0,
  }))
}

export const LARGE_DATASET_1000 = generateLargeDataset(1000)
export const LARGE_DATASET_5000 = generateLargeDataset(5000)

// ============================================================================
// Single Row/Column Cases - Boundary testing
// ============================================================================

export const SINGLE_ROW = [{ id: 1, value: 'Only one row' }]

export const SINGLE_ROW_CSV = `id,value
1,Only one row`

export const SINGLE_ROW_TSV = `id\tvalue
1\tOnly one row`

export const SINGLE_COLUMN = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
]

export const SINGLE_COLUMN_CSV = `id
1
2
3`

export const SINGLE_COLUMN_TSV = `id
1
2
3`

// ============================================================================
// Empty/Invalid Data - Error handling tests
// ============================================================================

export const EMPTY_ARRAY: never[] = []

export const EMPTY_CSV = ''

export const EMPTY_TSV = ''

export const MALFORMED_CSV = `id,name,email
1,Alice,alice@example.com
2,Bob` // Missing last column

export const MALFORMED_JSON = '{"invalid": json syntax'

export const INVALID_JSON_NOT_ARRAY = JSON.stringify({ single: 'object' })

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Convert object array to CSV string
 * Handles proper RFC 4180 escaping
 */
export function objectArrayToCSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return ''

  const headers = Object.keys(data[0])
  const escapeCSVValue = (value: unknown): string => {
    if (value === null || value === undefined) return ''
    const str = String(value)
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }

  const headerRow = headers.join(',')
  const dataRows = data.map(row =>
    headers.map(header => escapeCSVValue(row[header])).join(',')
  )

  return [headerRow, ...dataRows].join('\n')
}

/**
 * Convert object array to TSV string
 */
export function objectArrayToTSV(data: Record<string, unknown>[]): string {
  if (data.length === 0) return ''

  const headers = Object.keys(data[0])
  const headerRow = headers.join('\t')
  const dataRows = data.map(row =>
    headers.map(header => String(row[header] ?? '')).join('\t')
  )

  return [headerRow, ...dataRows].join('\n')
}
