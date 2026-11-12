/**
 * useTableData composable
 *
 * Handles parsing and normalization of multiple data formats:
 * - CSV (Comma-Separated Values) via papaparse
 * - TSV (Tab-Separated Values) via papaparse
 * - JSON strings
 * - Direct JavaScript object arrays
 *
 * All formats are normalized to Record<string, unknown>[]
 */

import Papa from 'papaparse'
import type { ParseResult, ParseError, TableData } from '@/components/table/BtTable.types'

/**
 * Type guard to check if input is a string (CSV, TSV, or JSON)
 */
function isString(data: TableData): data is string {
  return typeof data === 'string'
}

/**
 * Type guard to check if input is an object array
 */
function isObjectArray(data: TableData): data is readonly Record<string, unknown>[] {
  return Array.isArray(data)
}

/**
 * Type guard to detect CSV format
 * Checks for comma-separated values with typical CSV patterns
 */
function isCSV(data: string): boolean {
  // Empty strings are not CSV
  if (!data.trim()) return false

  const lines = data.trim().split('\n')

  // Check for comma separators in first line
  const firstLine = lines[0]

  // If no commas and has multiple lines, might be single-column CSV
  if (!firstLine.includes(',')) {
    // Single column CSV: header + data rows with newlines
    return lines.length >= 2
  }

  // CSV typically has consistent number of commas per line
  const checkLines = lines.slice(0, 3) // Check first 3 lines
  const commaCounts = checkLines.map(line => (line.match(/,/g) || []).length)

  // All lines should have same number of commas (allowing for quoted newlines)
  return commaCounts.every(count => count > 0)
}

/**
 * Type guard to detect TSV format
 * Checks for tab-separated values
 */
function isTSV(data: string): boolean {
  // Empty strings are not TSV
  if (!data.trim()) return false

  // Check for tab separators in first line
  const firstLine = data.split('\n')[0]
  return firstLine.includes('\t')
}

/**
 * Type guard to detect JSON format
 * Checks if string starts with [ or { (array or object)
 */
function isJSON(data: string): boolean {
  const trimmed = data.trim()
  return trimmed.startsWith('[') || trimmed.startsWith('{')
}

/**
 * Parse CSV string to object array using papaparse
 */
function parseCSV(csvData: string): ParseResult<Record<string, unknown>[]> {
  try {
    const result = Papa.parse(csvData, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      transform: (value) => {
        // Handle null/empty values
        if (value === '' || value === 'null' || value === 'NULL') {
          return null
        }
        return value
      },
    })

    // Only reject on critical errors (not field mismatches or delimiter warnings)
    const criticalErrors = result.errors.filter(err => {
      const errorType = err.type as string
      return errorType !== 'FieldMismatch' &&
        errorType !== 'TooManyFields' &&
        errorType !== 'TooFewFields' &&
        errorType !== 'Delimiter'
    })

    if (criticalErrors.length > 0) {
      const firstError = criticalErrors[0]
      return {
        success: false,
        error: {
          code: 'INVALID_CSV',
          message: firstError.message || 'Failed to parse CSV data',
          line: firstError.row !== undefined ? firstError.row + 1 : undefined,
          column: firstError.index !== undefined ? firstError.index + 1 : undefined,
        },
      }
    }

    if (!result.data || result.data.length === 0) {
      return {
        success: false,
        error: {
          code: 'EMPTY_DATA',
          message: 'CSV data is empty',
        },
      }
    }

    return {
      success: true,
      data: result.data as Record<string, unknown>[],
    }
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'INVALID_CSV',
        message: error instanceof Error ? error.message : 'Unknown CSV parsing error',
      },
    }
  }
}

/**
 * Parse TSV string to object array using papaparse with tab delimiter
 */
function parseTSV(tsvData: string): ParseResult<Record<string, unknown>[]> {
  try {
    const result = Papa.parse(tsvData, {
      header: true,
      delimiter: '\t',
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
      transform: (value) => {
        // Handle null/empty values
        if (value === '' || value === 'null' || value === 'NULL') {
          return null
        }
        return value
      },
    })

    // Only reject on critical errors (not field mismatches or delimiter warnings)
    const criticalErrors = result.errors.filter(err => {
      const errorType = err.type as string
      return errorType !== 'FieldMismatch' &&
        errorType !== 'TooManyFields' &&
        errorType !== 'TooFewFields' &&
        errorType !== 'Delimiter'
    })

    if (criticalErrors.length > 0) {
      const firstError = criticalErrors[0]
      return {
        success: false,
        error: {
          code: 'INVALID_TSV',
          message: firstError.message || 'Failed to parse TSV data',
          line: firstError.row !== undefined ? firstError.row + 1 : undefined,
          column: firstError.index !== undefined ? firstError.index + 1 : undefined,
        },
      }
    }

    if (!result.data || result.data.length === 0) {
      return {
        success: false,
        error: {
          code: 'EMPTY_DATA',
          message: 'TSV data is empty',
        },
      }
    }

    return {
      success: true,
      data: result.data as Record<string, unknown>[],
    }
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'INVALID_TSV',
        message: error instanceof Error ? error.message : 'Unknown TSV parsing error',
      },
    }
  }
}

/**
 * Parse JSON string to object array
 */
function parseJSON(jsonData: string): ParseResult<Record<string, unknown>[]> {
  try {
    const parsed = JSON.parse(jsonData)

    // Ensure parsed data is an array
    if (!Array.isArray(parsed)) {
      return {
        success: false,
        error: {
          code: 'INVALID_JSON',
          message: 'JSON data must be an array of objects',
        },
      }
    }

    if (parsed.length === 0) {
      return {
        success: false,
        error: {
          code: 'EMPTY_DATA',
          message: 'JSON array is empty',
        },
      }
    }

    // Ensure each item is an object
    if (!parsed.every((item) => typeof item === 'object' && item !== null && !Array.isArray(item))) {
      return {
        success: false,
        error: {
          code: 'INVALID_JSON',
          message: 'JSON array must contain only objects',
        },
      }
    }

    return {
      success: true,
      data: parsed as Record<string, unknown>[],
    }
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: error instanceof Error ? error.message : 'Invalid JSON syntax',
      },
    }
  }
}

/**
 * Validate object array
 */
function validateObjectArray(data: readonly Record<string, unknown>[]): ParseResult<Record<string, unknown>[]> {
  if (data.length === 0) {
    return {
      success: false,
      error: {
        code: 'EMPTY_DATA',
        message: 'Data array is empty',
      },
    }
  }

  return {
    success: true,
    data: [...data], // Create mutable copy
  }
}

/**
 * Main composable function for parsing table data
 *
 * @param data - Table data in any supported format
 * @returns ParseResult with normalized data or error
 */
export function useTableData(data: TableData): ParseResult<Record<string, unknown>[]> {
  // Handle object array
  if (isObjectArray(data)) {
    return validateObjectArray(data)
  }

  // Handle string formats
  if (isString(data)) {
    // Empty string
    if (!data.trim()) {
      return {
        success: false,
        error: {
          code: 'EMPTY_DATA',
          message: 'Data string is empty',
        },
      }
    }

    // Detect format and parse accordingly
    if (isJSON(data)) {
      return parseJSON(data)
    } else if (isTSV(data)) {
      // Try TSV first if tabs detected
      const tsvResult = parseTSV(data)
      // If TSV parsing succeeds, use it
      if (tsvResult.success) {
        return tsvResult
      }
      // If TSV fails, it might be malformed TSV, try CSV as fallback
      if (isCSV(data)) {
        return parseCSV(data)
      }
      // Return TSV error if neither works
      return tsvResult
    } else if (isCSV(data)) {
      return parseCSV(data)
    } else {
      // Cannot determine format
      return {
        success: false,
        error: {
          code: 'INVALID_CSV',
          message: 'Unable to determine data format (expected CSV, TSV, or JSON)',
        },
      }
    }
  }

  // Should never reach here due to type constraints
  return {
    success: false,
    error: {
      code: 'INVALID_CSV',
      message: 'Invalid data type',
    },
  }
}
