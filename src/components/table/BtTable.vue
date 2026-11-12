<script setup vapor lang="ts" generic="TRow extends Record<string, unknown> = Record<string, unknown>">
/**
 * BtTable - Core Table Component (Vapor Mode Compatible)
 *
 * A performant, flexible table component designed for Vue 3.6+ Vapor Mode.
 * Supports multiple data formats (CSV, TSV, JSON, object arrays) with
 * comprehensive slot support for customization.
 *
 * Features:
 * - Multi-format data parsing (CSV, TSV, JSON, object arrays)
 * - Auto-detected or explicit column definitions
 * - Pagination support
 * - Loading and error states
 * - Comprehensive slot system for customization
 * - Vapor Mode compatible (no Teleport/Transition, minimal v-if in v-for)
 */

import { computed, ref, onErrorCaptured, watch, toRef } from 'vue'
import { useTableData } from '../../composables/table/useTableData'
import { useTableColumns } from '../../composables/table/useTableColumns'
import { useTablePagination } from '../../composables/table/useTablePagination'
import BtTablePagination from './BtTablePagination.vue'
import type {
  BtTableProps,
  ColumnDefinition,
  ParseError,
  HeaderCellSlot,
  CellSlot,
  ErrorSlot,
  TableData,
} from './BtTable.types'

/**
 * Component props with generic type parameter
 */
const props = withDefaults(defineProps<BtTableProps<TRow> & { isLoading?: boolean }>(), {
  data: undefined,
  title: undefined,
  footer: undefined,
  maxRows: undefined,
  columns: undefined,
  isLoading: false,
})

/**
 * Component emits
 */
const emit = defineEmits<{
  error: [error: ParseError]
}>()

/**
 * Slots definition for type safety
 */
defineSlots<{
  /** Default slot for alternative data input */
  default?: () => any
  /** Custom title content */
  title?: () => any
  /** Custom footer content */
  footer?: () => any
  /** Empty state (shown when no data) */
  empty?: () => any
  /** Loading state (shown when isLoading=true) */
  loading?: () => any
  /** Error state with scoped error details */
  error?: (props: ErrorSlot) => any
  /** Custom header cell rendering */
  'header-cell'?: (props: HeaderCellSlot<TRow>) => any
  /** Custom data cell rendering */
  cell?: (props: CellSlot<TRow>) => any
}>()

/**
 * Error state management
 */
const parseError = ref<ParseError | null>(null)
const componentError = ref<Error | null>(null)

/**
 * Parse and normalize table data
 * Wrapped in computed to handle reactivity and error catching
 */
const parsedData = computed<TRow[]>(() => {
  // Reset errors on new parse attempt
  parseError.value = null

  try {
    // Use prop data if provided
    if (props.data !== undefined) {
      const result = useTableData(props.data as TableData)

      if (!result.success) {
        parseError.value = result.error
        emit('error', result.error)
        return []
      }

      return result.data as TRow[]
    }

    // No data provided
    return []
  } catch (error) {
    // Catch any unexpected errors
    const err: ParseError = {
      code: 'INVALID_CSV',
      message: error instanceof Error ? error.message : 'Unknown parsing error',
    }
    parseError.value = err
    emit('error', err)
    return []
  }
})

/**
 * Column management
 * Use computed to make columns prop reactive
 */
const explicitColumns = computed(() => props.columns as ColumnDefinition<TRow>[] | undefined)
const { columns: allColumns } = useTableColumns<TRow>(parsedData, explicitColumns.value)

// Re-compute columns when explicit columns change
const columns = computed(() => {
  const { columns: cols } = useTableColumns<TRow>(parsedData, explicitColumns.value)
  return cols.value
})

/**
 * Pagination management
 */
const {
  paginatedData,
  currentPage,
  totalPages,
  hasNext,
  hasPrev,
  nextPage,
  prevPage,
  goToPage,
  resetPagination,
  isPaginationEnabled,
} = useTablePagination<TRow>(parsedData, props.maxRows)

/**
 * Reset pagination when data changes
 */
watch(parsedData, () => {
  resetPagination()
})

/**
 * Error boundary - catch errors from child components/slots
 */
onErrorCaptured((error: Error) => {
  componentError.value = error
  const parseErr: ParseError = {
    code: 'INVALID_CSV',
    message: `Component error: ${error.message}`,
  }
  parseError.value = parseErr
  emit('error', parseErr)
  // Return false to prevent error propagation
  return false
})

/**
 * Combined error state (parse error or component error)
 */
const hasError = computed(() => parseError.value !== null || componentError.value !== null)

/**
 * Combined error object for slot
 */
const errorForSlot = computed<ParseError>(() => {
  if (parseError.value) return parseError.value
  if (componentError.value) {
    return {
      code: 'INVALID_CSV',
      message: componentError.value.message,
    }
  }
  return {
    code: 'INVALID_CSV',
    message: 'Unknown error',
  }
})

/**
 * Check if table has data
 */
const hasData = computed(() => parsedData.value.length > 0)

/**
 * Check if table should show empty state
 */
const showEmpty = computed(() => !props.isLoading && !hasError.value && !hasData.value)

/**
 * Check if table should show loading state
 */
const showLoading = computed(() => props.isLoading)

/**
 * Check if table should show error state
 */
const showError = computed(() => hasError.value)

/**
 * Check if table should show content
 */
const showContent = computed(() => !props.isLoading && !hasError.value && hasData.value)
</script>

<template>
  <div class="bt-table-root">
    <!-- Title Section -->
    <div v-if="title || $slots.title" class="bt-table-title">
      <slot name="title">
        {{ title }}
      </slot>
    </div>

    <div class="bt-table-container">
      <!-- Loading State -->
      <div v-if="showLoading" class="bt-table-loading">
        <slot name="loading">
          <div class="bt-table-loading-default">Loading...</div>
        </slot>
      </div>

      <!-- Error State -->
      <div v-if="showError" class="bt-table-error">
        <slot name="error" :error="errorForSlot">
          <div class="bt-table-error-default">
            <p><strong>Error:</strong> {{ errorForSlot.message }}</p>
            <p v-if="errorForSlot.line">
              Line {{ errorForSlot.line }}<span v-if="errorForSlot.column">, Column {{ errorForSlot.column }}</span>
            </p>
          </div>
        </slot>
      </div>

      <!-- Empty State -->
      <div v-if="showEmpty" class="bt-table-empty">
        <slot name="empty">
          <div class="bt-table-empty-default">No data available</div>
        </slot>
      </div>

      <!-- Table Content -->
      <div v-if="showContent" class="bt-table-wrapper">
        <table class="bt-table">
          <!-- Table Header -->
          <thead class="bt-table-head">
            <tr class="bt-table-row">
              <th
                v-for="(column, index) in columns"
                :key="String(column.key)"
                :style="{ width: column.width, textAlign: column.align || 'left' }"
                class="bt-table-header-cell"
              >
                <slot name="header-cell" :column="column" :index="index">
                  {{ column.label || String(column.key) }}
                </slot>
              </th>
            </tr>
          </thead>

          <!-- Table Body -->
          <tbody class="bt-table-body">
            <tr
              v-for="(row, rowIndex) in paginatedData"
              :key="rowIndex"
              class="bt-table-row"
            >
              <td
                v-for="(column, colIndex) in columns"
                :key="String(column.key)"
                :style="{ textAlign: column.align || 'left' }"
                class="bt-table-cell"
              >
                <slot
                  name="cell"
                  :value="row[column.key]"
                  :row="row"
                  :column="column"
                  :row-index="rowIndex"
                  :col-index="colIndex"
                >
                  {{ row[column.key] }}
                </slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <BtTablePagination
        v-if="showContent && isPaginationEnabled"
        :current-page="currentPage"
        :total-pages="totalPages"
        @page-change="goToPage"
      />
    </div>

    <!-- Footer Section -->
    <div v-if="footer || $slots.footer" class="bt-table-footer">
      <slot name="footer">
        {{ footer }}
      </slot>
    </div>

    <!-- Default slot for alternative data input (not rendered) -->
    <template v-if="false">
      <slot />
    </template>
  </div>
</template>

<style scoped>
/**
 * Minimal scoped styles for component structure
 * Full styling will be provided via UnoCSS preset in Phase 3
 */

.bt-table-root {
  width: 100%;
}

.bt-table-container {
  width: 100%;
}

.bt-table-wrapper {
  overflow-x: auto;
}

.bt-table {
  width: 100%;
  border-collapse: collapse;
}

.bt-table-title {
  padding: 0.75rem;
  margin-bottom: 0.5rem;
}

.bt-table-footer {
  padding: 0.75rem;
  margin-top: 0.5rem;
}

.bt-table-loading,
.bt-table-error,
.bt-table-empty {
  padding: 2rem;
  text-align: center;
}

.bt-table-error-default {
  color: #dc2626;
}

.bt-table-empty-default {
  color: #6b7280;
}

.bt-table-header-cell,
.bt-table-cell {
  padding: 0.75rem;
  border-bottom: 1px solid #e5e7eb;
}

.bt-table-header-cell {
  font-weight: 600;
  text-align: left;
  background-color: #f9fafb;
}
</style>
