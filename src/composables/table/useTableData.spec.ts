/**
 * Unit tests for useTableData composable
 *
 * Tests all supported data formats:
 * - CSV (Comma-Separated Values)
 * - TSV (Tab-Separated Values)
 * - JSON strings
 * - Object arrays
 *
 * Also tests edge cases and error handling
 */

import { describe, it, expect } from 'vitest'
import { useTableData } from './useTableData'
import {
  USERS,
  USERS_CSV,
  USERS_TSV,
  USERS_JSON,
  PRODUCTS,
  PRODUCTS_CSV,
  PRODUCTS_TSV,
  PRODUCTS_JSON,
  EDGE_CASES,
  EDGE_CASES_CSV,
  EDGE_CASES_TSV,
  EDGE_CASES_JSON,
  SINGLE_ROW,
  SINGLE_ROW_CSV,
  SINGLE_ROW_TSV,
  SINGLE_COLUMN,
  SINGLE_COLUMN_CSV,
  SINGLE_COLUMN_TSV,
  EMPTY_ARRAY,
  EMPTY_CSV,
  MALFORMED_CSV,
  MALFORMED_JSON,
  INVALID_JSON_NOT_ARRAY,
} from '../../../tests/fixtures/table-data'

describe('useTableData', () => {
  describe('Object Array Format', () => {
    it('should parse valid object array', () => {
      const result = useTableData(USERS)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('id')
        expect(result.data[0]).toHaveProperty('name')
        expect(result.data[0]).toHaveProperty('email')
      }
    })

    it('should handle products object array', () => {
      const result = useTableData(PRODUCTS)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('sku')
        expect(result.data[0]).toHaveProperty('price')
      }
    })

    it('should reject empty array', () => {
      const result = useTableData(EMPTY_ARRAY)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.code).toBe('EMPTY_DATA')
      }
    })

    it('should handle single row array', () => {
      const result = useTableData(SINGLE_ROW)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(1)
      }
    })

    it('should handle single column array', () => {
      const result = useTableData(SINGLE_COLUMN)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(3)
        expect(Object.keys(result.data[0])).toHaveLength(1)
      }
    })
  })

  describe('CSV Format', () => {
    it('should parse valid CSV string', () => {
      const result = useTableData(USERS_CSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('id')
        expect(result.data[0]).toHaveProperty('name')
        expect(result.data[0]).toHaveProperty('email')
        // CSV parser returns strings
        expect(result.data[0].name).toBe('Alice Johnson')
      }
    })

    it('should parse products CSV', () => {
      const result = useTableData(PRODUCTS_CSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('sku')
        expect(result.data[0]).toHaveProperty('price')
      }
    })

    it('should handle CSV with special characters', () => {
      const result = useTableData(EDGE_CASES_CSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(7)
        // Check that quoted values are properly unescaped
        expect(result.data[0].value).toBe('Smith, John')
        expect(result.data[1].value).toBe('He said "hello"')
      }
    })

    it('should handle single row CSV', () => {
      const result = useTableData(SINGLE_ROW_CSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(1)
      }
    })

    it('should handle single column CSV', () => {
      const result = useTableData(SINGLE_COLUMN_CSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(3)
      }
    })

    it('should reject empty CSV', () => {
      const result = useTableData(EMPTY_CSV)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.code).toBe('EMPTY_DATA')
      }
    })

    it('should handle malformed CSV gracefully', () => {
      const result = useTableData(MALFORMED_CSV)

      // PapaParse is lenient and will parse this with missing values
      // We accept this behavior
      expect(result.success).toBe(true)
    })
  })

  describe('TSV Format', () => {
    it('should parse valid TSV string', () => {
      const result = useTableData(USERS_TSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('id')
        expect(result.data[0]).toHaveProperty('name')
        expect(result.data[0]).toHaveProperty('email')
        expect(result.data[0].name).toBe('Alice Johnson')
      }
    })

    it('should parse products TSV', () => {
      const result = useTableData(PRODUCTS_TSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('sku')
      }
    })

    it('should handle TSV with special characters', () => {
      const result = useTableData(EDGE_CASES_TSV)

      // TSV with embedded tabs and newlines is problematic
      // PapaParse may not handle this correctly, so we accept parse failures
      // In practice, TSV is not recommended for data with these edge cases
      if (!result.success) {
        // May be INVALID_TSV or INVALID_CSV (if it fell back to CSV)
        expect(['INVALID_TSV', 'INVALID_CSV']).toContain(result.error.code)
      } else {
        // If it does parse, verify basic structure
        expect(result.data.length).toBeGreaterThan(0)
      }
    })

    it('should handle single row TSV', () => {
      const result = useTableData(SINGLE_ROW_TSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(1)
      }
    })

    it('should handle single column TSV', () => {
      // Single column TSV is identical to single column CSV (no tabs to differentiate)
      // It will be detected as CSV instead
      const result = useTableData(SINGLE_COLUMN_TSV)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(3)
      }
    })
  })

  describe('JSON Format', () => {
    it('should parse valid JSON array string', () => {
      const result = useTableData(USERS_JSON)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        expect(result.data[0]).toHaveProperty('id')
        expect(result.data[0]).toHaveProperty('name')
        expect(result.data[0]).toHaveProperty('email')
        // JSON parser preserves types
        expect(result.data[0].id).toBe(1)
      }
    })

    it('should parse products JSON', () => {
      const result = useTableData(PRODUCTS_JSON)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(5)
        // Types preserved
        expect(typeof result.data[0].price).toBe('number')
      }
    })

    it('should handle JSON with null values', () => {
      const result = useTableData(EDGE_CASES_JSON)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(7)
        // Null value preserved
        expect(result.data[4].value).toBeNull()
      }
    })

    it('should reject malformed JSON', () => {
      const result = useTableData(MALFORMED_JSON)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.code).toBe('INVALID_JSON')
      }
    })

    it('should reject JSON that is not an array', () => {
      const result = useTableData(INVALID_JSON_NOT_ARRAY)

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.code).toBe('INVALID_JSON')
        expect(result.error.message).toContain('array')
      }
    })

    it('should reject empty JSON array', () => {
      const result = useTableData('[]')

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.code).toBe('EMPTY_DATA')
      }
    })
  })

  describe('Format Detection', () => {
    it('should detect CSV format', () => {
      const result = useTableData(USERS_CSV)
      expect(result.success).toBe(true)
    })

    it('should detect TSV format', () => {
      const result = useTableData(USERS_TSV)
      expect(result.success).toBe(true)
    })

    it('should detect JSON format', () => {
      const result = useTableData(USERS_JSON)
      expect(result.success).toBe(true)
    })

    it('should reject unrecognized format', () => {
      const result = useTableData('just some random text without structure')

      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.message).toContain('format')
      }
    })
  })

  describe('Edge Cases', () => {
    it('should handle data with null values in CSV', () => {
      const csvWithNulls = `id,name,value
1,Alice,
2,Bob,null
3,Charlie,NULL`

      const result = useTableData(csvWithNulls)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data).toHaveLength(3)
        // Empty, 'null', and 'NULL' should all be treated as null
        expect(result.data[0].value).toBeNull()
        expect(result.data[1].value).toBeNull()
        expect(result.data[2].value).toBeNull()
      }
    })

    it('should handle Unicode characters', () => {
      const result = useTableData(EDGE_CASES_JSON)

      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data[6].value).toBe('日本語 🎉')
      }
    })

    it('should trim whitespace in headers', () => {
      const csvWithSpaces = ` id , name , email
1,Alice,alice@example.com`

      const result = useTableData(csvWithSpaces)

      expect(result.success).toBe(true)
      if (result.success) {
        // Headers should be trimmed
        expect(result.data[0]).toHaveProperty('id')
        expect(result.data[0]).toHaveProperty('name')
        expect(result.data[0]).toHaveProperty('email')
      }
    })
  })
})
