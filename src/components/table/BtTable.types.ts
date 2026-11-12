/**
 * Core TypeScript type definitions for BtTable component
 *
 * This file contains all type definitions for the table component,
 * including data formats, column definitions, props, slots, and error types.
 */

/**
 * Supported data input formats for the table component
 *
 * - string: CSV, TSV, or JSON string
 * - readonly Record<string, unknown>[]: Direct JavaScript object array
 */
export type TableData<TRow extends Record<string, unknown> = Record<string, unknown>> = string | readonly TRow[]

/**
 * Column definition for table display
 *
 * @template TRow - The row data type (extends Record<string, unknown>)
 */
export interface ColumnDefinition<TRow extends Record<string, unknown> = Record<string, unknown>> {
  /** The key of the row object to display in this column */
  key: keyof TRow
  /** Optional custom label for the column header (defaults to key) */
  label?: string
  /** Optional width constraint (CSS value like '100px', '20%', etc.) */
  width?: string
  /** Text alignment for column cells */
  align?: 'left' | 'center' | 'right'
}

/**
 * Component props for BtTable
 *
 * @template TRow - The row data type (extends Record<string, unknown>)
 */
export interface BtTableProps<TRow extends Record<string, unknown> = Record<string, unknown>> {
  /** Table data in any supported format (CSV, TSV, JSON, or object array) */
  data?: TableData<TRow>
  /** Optional table title displayed above the table */
  title?: string
  /** Optional footer text displayed below the table */
  footer?: string
  /** Maximum number of rows to display per page (enables pagination) */
  maxRows?: number
  /** Optional explicit column definitions (auto-detected if not provided) */
  columns?: ColumnDefinition<TRow>[]
}

/**
 * Parse error types for data validation
 */
export type ParseErrorCode =
  | 'INVALID_CSV'
  | 'INVALID_TSV'
  | 'INVALID_JSON'
  | 'EMPTY_DATA'

/**
 * Detailed parse error information
 */
export interface ParseError {
  /** Error code identifying the type of parse failure */
  code: ParseErrorCode
  /** Human-readable error message */
  message: string
  /** Optional line number where error occurred */
  line?: number
  /** Optional column number where error occurred */
  column?: number
}

/**
 * Result type for data parsing operations
 *
 * @template T - The expected data type on success
 */
export type ParseResult<T> =
  | {
      success: true
      data: T
      warnings?: string[]
    }
  | {
      success: false
      error: ParseError
    }

/**
 * Slot prop types for component slots
 */

/**
 * Props for the header cell slot
 *
 * @template TRow - The row data type
 */
export interface HeaderCellSlot<TRow extends Record<string, unknown> = Record<string, unknown>> {
  /** Column definition for this header cell */
  column: ColumnDefinition<TRow>
  /** Column index (0-based) */
  index: number
}

/**
 * Props for the data cell slot
 *
 * @template TRow - The row data type
 */
export interface CellSlot<TRow extends Record<string, unknown> = Record<string, unknown>> {
  /** The cell value */
  value: TRow[keyof TRow]
  /** The complete row data */
  row: TRow
  /** Column definition for this cell */
  column: ColumnDefinition<TRow>
  /** Row index (0-based) */
  rowIndex: number
  /** Column index (0-based) */
  colIndex: number
}

/**
 * Props for the error slot
 */
export interface ErrorSlot {
  /** Parse error details */
  error: ParseError
}

/**
 * Props for the pagination slot
 */
export interface PaginationSlot {
  /** Current page number (1-based) */
  currentPage: number
  /** Total number of pages */
  totalPages: number
  /** Navigate to next page */
  nextPage: () => void
  /** Navigate to previous page */
  prevPage: () => void
  /** Navigate to specific page */
  goToPage: (page: number) => void
  /** Whether there is a next page */
  hasNext: boolean
  /** Whether there is a previous page */
  hasPrev: boolean
}
