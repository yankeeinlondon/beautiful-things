/**
 * Table component barrel exports
 *
 * Exports the BtTable component, BtTablePagination component, and all related types.
 */

export { default as BtTable } from './BtTable.vue'
export { default as BtTablePagination } from './BtTablePagination.vue'

export type {
  TableData,
  ColumnDefinition,
  BtTableProps,
  ParseError,
  ParseErrorCode,
  ParseResult,
  HeaderCellSlot,
  CellSlot,
  ErrorSlot,
  PaginationSlot,
} from './BtTable.types'
