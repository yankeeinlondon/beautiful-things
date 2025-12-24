import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { h, ref } from 'vue'
import BtTable from './BtTable.vue'
import type { BtTableProps } from './BtTable.types'
import {
  USERS,
  USERS_CSV,
  USERS_TSV,
  USERS_JSON,
  PRODUCTS,
  PRODUCTS_CSV,
  PRODUCTS_TSV,
  generateLargeDataset,
  EDGE_CASES,
  SINGLE_ROW,
} from '../../../tests/fixtures/table-data'

// Helper function to create story banner
const createBanner = (text: string, type: 'blue' | 'green' | 'purple' | 'yellow' = 'blue') => {
  const colors = {
    blue: { bg: '#eff6ff', border: '#3b82f6', text: '#1e40af' },
    green: { bg: '#f0fdf4', border: '#10b981', text: '#047857' },
    purple: { bg: '#faf5ff', border: '#a855f7', text: '#7e22ce' },
    yellow: { bg: '#fefce8', border: '#eab308', text: '#854d0e' },
  }
  const color = colors[type]
  return `<div style="background: ${color.bg}; border-left: 4px solid ${color.border}; padding: 1rem; margin-bottom: 1.5rem; border-radius: 0.375rem;">
          <p style="margin: 0; color: ${color.text}; font-size: 0.875rem; line-height: 1.5;">
            ${text}
          </p>
        </div>`
}

/**
 * BtTable Component Stories
 *
 * Comprehensive examples demonstrating all data formats, features,
 * and customization capabilities of the BtTable component.
 */
const meta: Meta<typeof BtTable> = {
  title: 'Components/BtTable',
  component: BtTable as any,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# BtTable Component

A flexible, Vapor Mode-compatible table component that accepts data in multiple formats and provides extensive customization through slots.

## Features

- **Multi-format data support**: CSV, TSV, JSON, or Object arrays
- **Auto-column detection**: Automatically detects columns from data
- **Pagination**: Built-in pagination with customizable page size
- **Slots**: Extensive slot system for complete customization
- **Loading/Empty/Error states**: Built-in state management
- **Accessibility**: Full ARIA support and keyboard navigation
- **Dark mode**: CSS variable-based theming
- **Responsive**: Mobile-friendly responsive utilities

## Data Formats

\`\`\`typescript
// CSV string
data="name,age\\nJohn,30\\nJane,25"

// TSV string
data="name\\tage\\nJohn\\t30\\nJane\\t25"

// JSON string
data='[{"name":"John","age":30},{"name":"Jane","age":25}]'

// Object array
:data="[{name:'John',age:30},{name:'Jane',age:25}]"
\`\`\`

## Slots

- **#cell**: Custom cell rendering
- **#header-cell**: Custom header cells
- **#title**: Custom title area
- **#footer**: Custom footer area
- **#loading**: Custom loading state
- **#empty**: Custom empty state
- **#error**: Custom error handling
        `,
      },
    },
  },
  argTypes: {
    data: {
      control: 'object',
      description: '**Table data** - Accepts CSV string, TSV string, JSON string, or object array. The component auto-detects the format and parses accordingly.',
      table: {
        type: { summary: 'string | Record<string, unknown>[]' },
        defaultValue: { summary: 'undefined' },
      },
    },
    title: {
      control: 'text',
      description: '**Table title** - Displayed at the top of the table. Can also be customized via the #title slot.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    footer: {
      control: 'text',
      description: '**Table footer** - Displayed at the bottom of the table. Can also be customized via the #footer slot.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    maxRows: {
      control: 'number',
      description: '**Rows per page** - When set, enables pagination controls. Recommended: 25-100 rows. Performance warning at 5000+ total rows.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: 'undefined (no pagination)' },
      },
    },
    columns: {
      control: 'object',
      description: '**Column definitions** - Array of `{ key, label, width, align }` objects. If not provided, columns are auto-detected from data. Use this for custom labels, widths, or alignment.',
      table: {
        type: { summary: 'ColumnDefinition<TRow>[]' },
        defaultValue: { summary: 'undefined (auto-detect)' },
      },
    },
    isLoading: {
      control: 'boolean',
      description: '**Loading state** - When true, shows loading UI instead of table data. Useful for async data fetching. Customize via #loading slot.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  decorators: [
    // Add story description banner and dark mode toggle
    (story, context) => {
      const isDark = context.globals.backgrounds?.value === '#333333'
      const storyName = context.name

      // Story descriptions
      const descriptions: Record<string, string> = {
        'CSV Data': '<strong>📘 CSV Format:</strong> Demonstrates comma-separated values parsing with automatic column detection.',
        'TSV Data': '<strong>📘 TSV Format:</strong> This story demonstrates tab-separated values parsing. Same data as the CSV example, but using tabs instead of commas.',
        'JSON Data': '<strong>📘 JSON Format:</strong> This story parses a JSON string containing an array of objects. Useful for API responses or serialized data.',
        'Object Array Data': '<strong>📘 Object Array:</strong> Demonstrates using a JavaScript object array (the most performant and type-safe format).',
        'Product Catalog': '<strong>📦 Product Data:</strong> Handles diverse data types (strings, numbers, decimals) with a dynamic footer.',
        'With Pagination': '<strong>📄 Pagination:</strong> Set the <code>maxRows</code> prop to enable automatic pagination. Try the Previous/Next buttons below the table. Notice how buttons disable at first/last pages and include ARIA labels for accessibility.',
        'Large Dataset': '<strong>⚡ Performance:</strong> Efficiently renders 1000 rows with pagination (40 pages of 25 rows each).',
        'Explicit Columns': '<strong>⚙️ Column Config:</strong> Uses the <code>columns</code> prop for custom labels, widths, and alignment.',
        'Loading State': '<strong>⏳ Loading:</strong> Set <code>isLoading=true</code> to show loading UI. Toggle in Controls to test.',
        'Custom Loading State': '<strong>⏳ Custom Loading:</strong> Demonstrates the <code>#loading</code> slot with custom spinner UI.',
        'Empty State': '<strong>🗂️ Empty:</strong> Shows default empty message when <code>data</code> is an empty array.',
        'Custom Empty State': '<strong>🗂️ Custom Empty:</strong> Demonstrates the <code>#empty</code> slot with custom "no results" UI.',
        'Error State': '<strong>⚠️ Error:</strong> Gracefully handles malformed data (missing CSV column) with clear error message.',
        'Custom Error State': '<strong>⚠️ Custom Error:</strong> Demonstrates the <code>#error</code> slot with retry button UI.',
        'Edge Cases': '<strong>🔬 Edge Cases:</strong> Tests special characters, nulls, Unicode, quotes - ensures robust parsing.',
        'Single Row': '<strong>1️⃣ Single Row:</strong> Boundary case testing with only one row of data.',
        'Minimal Table': '<strong>✨ Minimal:</strong> Simplest example - just <code>data</code> prop, everything else auto-detected.',
        'Responsive Table': '<strong>📱 Responsive:</strong> Use Storybook\'s viewport toolbar to test different screen sizes. The table provides horizontal scroll on narrow viewports.',
        'Dark Mode': '<strong>🌙 Dark Mode:</strong> Dark theme using CSS variables via <code>[data-theme="dark"]</code>.',
        'Accessibility Demo': '<strong>♿ Accessibility:</strong> Shows ARIA attributes, semantic HTML, and keyboard navigation.',
        'Full Featured': '<strong>🎯 Full Featured:</strong> Combined example showing all features: pagination, custom cells, headers, styling.',
        'Interactive Example': '<strong>🎮 Interactive:</strong> Dynamic state management - toggle between loading, empty, and data states.',
      }

      const description = descriptions[storyName] || ''

      return {
        components: { story },
        setup() {
          return { description }
        },
        template: `
          <div v-if="description" style="background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin-bottom: 1.5rem; border-radius: 0.375rem;">
            <p style="margin: 0; color: #1e40af; font-size: 0.875rem; line-height: 1.5;" v-html="description"></p>
          </div>
          <story />
        `,
      }
    },
  ],
}

export default meta
type Story = StoryObj<typeof meta>

// ============================================================================
// Data Format Stories - Testing CSV, TSV, JSON, Object Array inputs
// ============================================================================

/**
 * CSV Data Format
 * Demonstrates table rendering from comma-separated values string
 */
export const CSVData: Story = {
  args: {
    title: 'User Directory (CSV Format)',
    data: USERS_CSV,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table automatically parses CSV data (comma-separated values)
- Column headers are auto-detected from the first row
- Data is displayed in a clean, semantic HTML table
- The component handles RFC 4180 CSV format (escaped commas, quotes, etc.)

**Try:**
- Inspect the source data prop in the Controls tab
- Notice how commas in the data are correctly handled
        `,
      },
    },
  },
}

/**
 * TSV Data Format
 * Demonstrates table rendering from tab-separated values string
 */
export const TSVData: Story = {
  args: {
    title: 'User Directory (TSV Format)',
    data: USERS_TSV,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table automatically parses TSV data (tab-separated values)
- Same data as CSV story, but using tabs instead of commas
- Column detection works identically across formats

**Try:**
- Compare the rendered output with the CSV story
- Both should produce identical visual results despite different input formats
        `,
      },
    },
  },
}

/**
 * JSON Data Format
 * Demonstrates table rendering from JSON string of object array
 */
export const JSONData: Story = {
  args: {
    title: 'User Directory (JSON Format)',
    data: USERS_JSON,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table parses a JSON string containing an array of objects
- This is useful when receiving API responses or working with serialized data
- Same visual output as CSV/TSV, but from JSON format

**Try:**
- View the Controls tab to see the JSON structure
- Note that the component gracefully handles JSON parsing errors (try the Error State story)
        `,
      },
    },
  },
}

/**
 * Object Array Data Format
 * Demonstrates table rendering from direct JavaScript object array
 */
export const ObjectArrayData: Story = {
  name: 'Object Array Data',
  args: {
    title: 'User Directory (Object Array)',
    data: USERS,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table accepts a direct JavaScript object array (no parsing needed)
- This is the most performant format for Vue components
- Type-safe when using TypeScript with proper generics

**Try:**
- This is the recommended format for dynamic data from your application state
- Column keys are automatically extracted from the first object
        `,
      },
      subtitle: '💡 Demonstrates the table with a JavaScript object array - the most performant and type-safe data format.',
    },
  },
}

/**
 * Product Catalog with Diverse Data Types
 * Shows handling of strings, numbers, decimals, and categories
 */
export const ProductCatalog: Story = {
  args: {
    title: 'Product Inventory',
    data: PRODUCTS_CSV,
    footer: `Total: ${PRODUCTS.length} products`,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table handles different data types (strings, numbers, decimals)
- Numbers are right-aligned by default for better readability
- Footer prop demonstrated at the bottom of the table

**Try:**
- Notice how product names, prices, and stock levels are displayed
- The footer shows a dynamic count of total products
        `,
      },
    },
  },
}

// ============================================================================
// Pagination Stories - Testing maxRows prop and pagination controls
// ============================================================================

/**
 * With Pagination
 * Shows paginated table with 3 rows per page
 */
export const WithPagination: Story = {
  args: {
    title: 'Paginated Users (3 per page)',
    data: USERS,
    maxRows: 3,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Pagination controls appear automatically when \`maxRows\` is set
- Previous/Next buttons with proper disabled states
- Page indicator shows current page and total pages
- ARIA labels for screen reader accessibility

**Try:**
- Click the Previous/Next buttons to navigate pages
- Notice how the buttons disable at the first and last page
- Try changing the \`maxRows\` value in the Controls tab
- Inspect the pagination component for ARIA attributes
        `,
      },
    },
  },
}

/**
 * Large Dataset with Pagination
 * Demonstrates performance with 1000 rows, 25 per page
 */
export const LargeDataset: Story = {
  args: {
    title: 'Large Dataset (1000 rows, 25 per page)',
    data: generateLargeDataset(1000),
    maxRows: 25,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table efficiently handles 1000 rows with pagination
- Only 25 rows are rendered at a time (performance optimization)
- Smooth navigation across 40 pages
- No performance degradation when switching pages

**Try:**
- Navigate through multiple pages to test performance
- The component remains responsive with large datasets
- Recommended limit is 1000 rows; warn users at 5000+ rows
        `,
      },
    },
  },
}

// ============================================================================
// Customization Stories - Slots for cells, headers, and styling
// ============================================================================

/**
 * Custom Cell Rendering
 * Demonstrates cell slot for custom content rendering
 */
export const CustomCells: Story = {
  args: {
    title: 'Users with Custom Email Rendering',
    data: USERS,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Email addresses are rendered as clickable mailto: links
- ID numbers have a badge-style background
- Each cell can be customized based on the column key

**Try:**
- Click an email address to open your mail client
- Inspect the \`#cell\` slot in the template
- The slot receives: \`{ column, value, row, rowIndex, colIndex }\`
- Use \`v-if\` to conditionally render different content per column
        `,
      },
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <BtTable v-bind="args">
        <template #cell="{ column, value, row }">
          <template v-if="column.key === 'email'">
            <a :href="'mailto:' + value" style="color: #3b82f6; text-decoration: underline;">
              {{ value }}
            </a>
          </template>
          <template v-else-if="column.key === 'id'">
            <span style="font-family: monospace; background: #f3f4f6; padding: 0.125rem 0.5rem; border-radius: 0.25rem;">
              #{{ value }}
            </span>
          </template>
          <template v-else>
            {{ value }}
          </template>
        </template>
      </BtTable>
    `,
  }),
}

/**
 * Custom Header Cells
 * Demonstrates header-cell slot for custom header rendering
 */
export const CustomHeaders: Story = {
  args: {
    title: 'Products with Icon Headers',
    data: PRODUCTS,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Each column header has an emoji icon prefix
- The \`#header-cell\` slot allows complete header customization
- Icons are mapped to column keys in the setup function

**Try:**
- Inspect the \`#header-cell\` slot implementation
- The slot receives: \`{ column, index }\`
- You can add sorting indicators, tooltips, or any custom content
        `,
      },
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      const headerIcons: Record<string, string> = {
        sku: '🏷️',
        name: '📦',
        price: '💰',
        stock: '📊',
        category: '🏪',
      }
      return { args, headerIcons }
    },
    template: `
      <BtTable v-bind="args">
        <template #header-cell="{ column }">
          <span>
            {{ headerIcons[String(column.key)] || '•' }}
            {{ column.label || String(column.key) }}
          </span>
        </template>
      </BtTable>
    `,
  }),
}

/**
 * Custom Styling via Classes
 * Shows themed variant with custom CSS classes
 */
export const CustomStyling: Story = {
  args: {
    title: 'Styled Product Table',
    data: PRODUCTS,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Table styled using CSS variables (\`--bt-table-*\`)
- Price values formatted with dollar sign and 2 decimals
- Stock levels color-coded: red for low stock (<50), green for good stock
- Warning emoji (⚠️) shown for low stock items

**Try:**
- Change CSS variables in the wrapper div to restyle the table
- All colors use CSS variables for easy theming
- No JavaScript required for theme switching
- Works with dark mode by setting \`[data-theme='dark']\` variables
        `,
      },
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <div style="
        --bt-table-bg: #f8fafc;
        --bt-table-border: #cbd5e1;
        --bt-table-header-bg: #e2e8f0;
        --bt-table-hover: #f1f5f9;
      ">
        <BtTable v-bind="args" style="border: 2px solid var(--bt-table-border); border-radius: 0.5rem; overflow: hidden;">
          <template #cell="{ column, value, row }">
            <template v-if="column.key === 'price'">
              <span style="font-weight: 600; color: #059669;">
                \${{ Number(value).toFixed(2) }}
              </span>
            </template>
            <template v-else-if="column.key === 'stock'">
              <span :style="{ color: Number(value) < 50 ? '#dc2626' : '#059669' }">
                {{ value }} {{ Number(value) < 50 ? '⚠️' : '✓' }}
              </span>
            </template>
            <template v-else>
              {{ value }}
            </template>
          </template>
        </BtTable>
      </div>
    `,
  }),
}

/**
 * Explicit Column Definitions
 * Demonstrates using columns prop for custom labels, widths, and alignment
 */
export const ExplicitColumns: Story = {
  args: {
    title: 'Products with Custom Column Configuration',
    data: PRODUCTS,
    columns: [
      { key: 'sku', label: 'Product Code', width: '120px', align: 'left' },
      { key: 'name', label: 'Product Name', width: 'auto', align: 'left' },
      { key: 'price', label: 'Price (USD)', width: '120px', align: 'right' },
      { key: 'stock', label: 'In Stock', width: '100px', align: 'center' },
      { key: 'category', label: 'Category', width: '150px', align: 'left' },
    ],
  },
}

// ============================================================================
// State Stories - Loading, empty, and error states
// ============================================================================

/**
 * Loading State
 * Shows isLoading prop with default loading message
 */
export const LoadingState: Story = {
  args: {
    title: 'Loading User Data...',
    data: USERS,
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table shows a default loading message instead of data
- Set \`isLoading\` prop to \`true\` to trigger loading state
- Useful when fetching data asynchronously

**Try:**
- Toggle the \`isLoading\` prop in the Controls tab
- The table hides its content while loading
- Use the \`#loading\` slot for custom loading UI (see Custom Loading State story)
        `,
      },
    },
  },
}

/**
 * Custom Loading State
 * Demonstrates loading slot for custom loading UI
 */
export const CustomLoadingState: Story = {
  args: {
    title: 'Fetching Products...',
    data: PRODUCTS,
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Custom loading UI with animated hourglass emoji
- Personalized loading message
- The \`#loading\` slot replaces the default "Loading..." text

**Try:**
- Create your own loading spinner or skeleton UI
- Add progress indicators or estimated wait times
- The slot receives no props - it's purely presentational
        `,
      },
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <BtTable v-bind="args">
        <template #loading>
          <div style="text-align: center; padding: 3rem;">
            <div style="display: inline-block; animation: spin 1s linear infinite;">
              ⏳
            </div>
            <p style="margin-top: 1rem; color: #6b7280;">Please wait while we fetch your data...</p>
          </div>
        </template>
      </BtTable>
    `,
  }),
}

/**
 * Empty State
 * Shows default empty message when no data provided
 */
export const EmptyState: Story = {
  args: {
    title: 'No Users Found',
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table shows a default "No data available" message
- Triggers automatically when \`data\` is an empty array
- Table structure (headers) is still visible

**Try:**
- Pass an empty array (\`[]\`) to the \`data\` prop
- Use the \`#empty\` slot for custom empty states (see Custom Empty State story)
- Great for search results with no matches
        `,
      },
    },
  },
}

/**
 * Custom Empty State
 * Demonstrates empty slot for custom "no data" UI
 */
export const CustomEmptyState: Story = {
  args: {
    title: 'User Search Results',
    data: [],
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Custom empty state with search icon (🔍)
- Helpful message guiding users to adjust their search
- The \`#empty\` slot lets you create branded empty states

**Try:**
- Add call-to-action buttons (e.g., "Reset Filters", "Create New")
- Show helpful tips or suggestions
- Include illustrations or animations
        `,
      },
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <BtTable v-bind="args">
        <template #empty>
          <div style="text-align: center; padding: 3rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
            <h3 style="margin: 0 0 0.5rem 0; color: #374151;">No results found</h3>
            <p style="margin: 0; color: #6b7280;">Try adjusting your search criteria</p>
          </div>
        </template>
      </BtTable>
    `,
  }),
}

/**
 * Error State - Invalid CSV
 * Shows error slot with malformed data
 */
export const ErrorState: Story = {
  args: {
    title: 'Error Loading Data',
    data: 'id,name,email\n1,Alice,alice@example.com\n2,Bob', // Missing last column
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- The table detects malformed CSV data (missing column)
- Default error message is shown
- Error details include the parsing error

**Try:**
- The component handles errors gracefully (no crashes)
- Use the \`#error\` slot for custom error UI (see Custom Error State story)
- The error slot receives \`{ error }\` with error details
        `,
      },
    },
  },
}

/**
 * Custom Error State
 * Demonstrates error slot for custom error UI
 */
export const CustomErrorState: Story = {
  args: {
    title: 'Data Import Failed',
    data: '{"invalid": json syntax',
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <BtTable v-bind="args">
        <template #error="{ error }">
          <div style="text-align: center; padding: 3rem; background: #fef2f2; border: 2px solid #fecaca; border-radius: 0.5rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
            <h3 style="margin: 0 0 0.5rem 0; color: #991b1b;">Something went wrong</h3>
            <p style="margin: 0; color: #991b1b; font-family: monospace; font-size: 0.875rem;">
              {{ error.message }}
            </p>
            <button style="margin-top: 1rem; padding: 0.5rem 1rem; background: #dc2626; color: white; border: none; border-radius: 0.25rem; cursor: pointer;">
              Try Again
            </button>
          </div>
        </template>
      </BtTable>
    `,
  }),
}

// ============================================================================
// Edge Cases - Special characters, single row/column, Unicode
// ============================================================================

/**
 * Edge Cases - Special Characters
 * Tests handling of commas, quotes, newlines, tabs, nulls, Unicode
 */
export const EdgeCases: Story = {
  args: {
    title: 'Edge Case Testing',
    data: EDGE_CASES,
  },
}

/**
 * Single Row Table
 * Tests boundary case with only one data row
 */
export const SingleRow: Story = {
  args: {
    title: 'Single Row Table',
    data: SINGLE_ROW,
  },
}

/**
 * Minimal Table
 * Shows minimal configuration - just data, no title or footer
 */
export const MinimalTable: Story = {
  args: {
    data: USERS_CSV,
  },
}

// ============================================================================
// Responsive & Accessibility Stories
// ============================================================================

/**
 * Responsive Table
 * Demonstrates responsive behavior with horizontal scroll on small screens
 */
export const ResponsiveTable: Story = {
  args: {
    title: 'Responsive Product Catalog',
    data: PRODUCTS,
  },
  parameters: {
    docs: {
      description: {
        story: `
**What to look for:**
- Table is fully responsive without any viewport forcing
- Use Storybook's viewport toolbar to test different screen sizes
- On narrow viewports, the table will scroll horizontally

**Try:**
- Click the viewport icon in Storybook's toolbar
- Select different devices (mobile, tablet, desktop)
- The table maintains its layout and provides horizontal scroll when needed
        `,
      },
    },
  },
}

/**
 * Dark Mode Support
 * Shows table rendering in dark mode
 */
export const DarkMode: Story = {
  args: {
    title: 'Users (Dark Mode)',
    data: USERS,
  },
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <div class="dark" style="background: #1f2937; padding: 2rem; border-radius: 0.5rem;">
        <BtTable v-bind="args" style="color: #f9fafb;" />
      </div>
    `,
  }),
}

/**
 * Accessibility Features
 * Demonstrates proper ARIA labels and semantic HTML
 * Run with a11y addon to verify compliance
 */
export const AccessibilityDemo: Story = {
  args: {
    title: 'Accessible User Table',
    data: USERS,
  },
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
}

// ============================================================================
// Complex/Combined Stories - Multiple features together
// ============================================================================

/**
 * Full Featured Table
 * Combines title, footer, pagination, and custom cells
 */
export const FullFeatured: Story = {
  args: {
    title: 'Complete Example',
    data: generateLargeDataset(50),
    maxRows: 10,
    footer: 'Data last updated: 2024-12-22',
  },
  render: (args: BtTableProps) => ({
    components: { BtTable },
    setup() {
      return { args }
    },
    template: `
      <BtTable v-bind="args">
        <template #header-cell="{ column }">
          <span style="text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em;">
            {{ column.label || String(column.key) }}
          </span>
        </template>
        <template #cell="{ column, value, row }">
          <template v-if="column.key === 'active'">
            <span :style="{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: value ? '#10b981' : '#ef4444'
            }"></span>
            {{ value ? 'Active' : 'Inactive' }}
          </template>
          <template v-else-if="column.key === 'role'">
            <span :style="{
              padding: '0.125rem 0.5rem',
              borderRadius: '0.25rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              backgroundColor: value === 'Admin' ? '#dbeafe' : value === 'Editor' ? '#fef3c7' : '#f3f4f6',
              color: value === 'Admin' ? '#1e40af' : value === 'Editor' ? '#92400e' : '#374151'
            }">
              {{ value }}
            </span>
          </template>
          <template v-else>
            {{ value }}
          </template>
        </template>
      </BtTable>
    `,
  }),
}

/**
 * Interactive Example
 * Shows dynamic data updates and state changes
 */
export const InteractiveExample: Story = {
  render: () => ({
    components: { BtTable },
    setup() {
      const data = ref(USERS)
      const isLoading = ref(false)

      return {
        data,
        isLoading,
        USERS,
      }
    },
    template: `
      <div>
        <div style="margin-bottom: 1rem;">
          <button
            @click="isLoading = !isLoading"
            style="padding: 0.5rem 1rem; background: #3b82f6; color: white; border: none; border-radius: 0.25rem; cursor: pointer; margin-right: 0.5rem;"
          >
            Toggle Loading
          </button>
          <button
            @click="data = data.length > 0 ? [] : USERS"
            style="padding: 0.5rem 1rem; background: #8b5cf6; color: white; border: none; border-radius: 0.25rem; cursor: pointer;"
          >
            Toggle Data
          </button>
        </div>
        <BtTable
          title="Interactive Table"
          :data="data"
          :is-loading="isLoading"
          :max-rows="3"
        />
      </div>
    `,
  }),
}
