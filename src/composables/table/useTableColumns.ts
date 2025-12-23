/**
 * useTableColumns composable
 *
 * Handles column detection and configuration for table display.
 * Auto-detects columns from data if not explicitly provided.
 * Merges explicit column definitions with auto-detected columns.
 */

import { computed, type ComputedRef } from 'vue'
import type { ColumnDefinition } from '@/components/table/BtTable.types'

/**
 * Extract column keys from the first row of data
 *
 * @param data - Array of row objects
 * @returns Array of column keys
 */
function extractColumnKeys<TRow extends Record<string, unknown>>(
  data: TRow[]
): (keyof TRow)[] {
  if (data.length === 0) {
    return []
  }

  // Get keys from first row
  return Object.keys(data[0]) as (keyof TRow)[]
}

/**
 * Create default column definitions from keys
 *
 * @param keys - Array of column keys
 * @returns Array of column definitions with defaults
 */
function createDefaultColumns<TRow extends Record<string, unknown>>(
  keys: (keyof TRow)[]
): ColumnDefinition<TRow>[] {
  return keys.map(key => ({
    key,
    label: String(key), // Convert key to string for label
    align: 'left' as const,
  }))
}

/**
 * Merge explicit column definitions with auto-detected columns
 *
 * @param explicitColumns - User-provided column definitions
 * @param autoColumns - Auto-detected column definitions
 * @returns Merged column definitions
 */
function mergeColumns<TRow extends Record<string, unknown>>(
  explicitColumns: ColumnDefinition<TRow>[],
  autoColumns: ColumnDefinition<TRow>[]
): ColumnDefinition<TRow>[] {
  if (explicitColumns.length === 0) {
    return autoColumns
  }

  // Create a map of explicit columns by key for easy lookup
  const explicitMap = new Map(
    explicitColumns.map(col => [col.key, col])
  )

  // Use explicit columns, fill in any missing ones from auto-detected
  const result: ColumnDefinition<TRow>[] = [...explicitColumns]

  // Add auto-detected columns that aren't in explicit list
  for (const autoCol of autoColumns) {
    if (!explicitMap.has(autoCol.key)) {
      result.push(autoCol)
    }
  }

  return result
}

/**
 * Composable for managing table columns
 *
 * @param data - Computed ref to table data
 * @param explicitColumns - Optional explicit column definitions
 * @returns Object with reactive column configuration
 */
export function useTableColumns<TRow extends Record<string, unknown>>(
  data: ComputedRef<TRow[]>,
  explicitColumns?: ColumnDefinition<TRow>[]
) {
  /**
   * Auto-detected column keys from data
   */
  const autoColumnKeys = computed(() => {
    return extractColumnKeys(data.value)
  })

  /**
   * Auto-detected column definitions
   */
  const autoColumns = computed(() => {
    return createDefaultColumns<TRow>(autoColumnKeys.value)
  })

  /**
   * Final merged column definitions
   */
  const columns = computed(() => {
    const explicit = explicitColumns || []
    return mergeColumns(explicit, autoColumns.value)
  })

  /**
   * Column keys only (for convenience)
   */
  const columnKeys = computed(() => {
    return columns.value.map(col => col.key)
  })

  return {
    /** Auto-detected column keys */
    autoColumnKeys,
    /** Auto-detected column definitions */
    autoColumns,
    /** Final merged column definitions */
    columns,
    /** Column keys only */
    columnKeys,
  }
}
