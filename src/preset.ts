import { definePreset } from 'unocss'

export interface BeautifulThingsOptions {
    /** @default 'bt' */
    prefix?: string
}

export const shortcuts = (prefix: string) => [
    // Example shortcut
    {
        [`${prefix}-btn`]: 'px-4 py-2 rounded shadow-sm inline-block cursor-pointer',
    },
    // Table shortcuts
    {
        // Base table wrapper - full width with border collapse
        [`${prefix}-table`]: 'w-full border-collapse bg-[var(--bt-table-bg)]',

        // Header cell styles - bold text with background and border
        [`${prefix}-table-header`]: 'bg-[var(--bt-table-header-bg)] font-semibold text-left p-3 border-b-2 border-[var(--bt-table-border)]',

        // Data cell styles - padding and border
        [`${prefix}-table-cell`]: 'p-3 border-b border-[var(--bt-table-border)]',

        // Row styles - base row with hover support
        [`${prefix}-table-row`]: 'transition-colors duration-150 hover:bg-[var(--bt-table-hover-bg)]',

        // Striped row variant - alternate row background
        [`${prefix}-table-row-striped`]: 'even:bg-[var(--bt-table-stripe-bg)] transition-colors duration-150 hover:bg-[var(--bt-table-hover-bg)]',

        // Responsive wrapper - horizontal scroll on mobile (<768px)
        [`${prefix}-table-responsive`]: 'w-full overflow-x-auto',

        // Mobile card-based layout wrapper
        [`${prefix}-table-mobile`]: 'block md:table',

        // Mobile card row
        [`${prefix}-table-mobile-row`]: 'block md:table-row border border-[var(--bt-table-border)] mb-2 md:mb-0 md:border-0',

        // Mobile card cell
        [`${prefix}-table-mobile-cell`]: 'block md:table-cell p-3 before:content-[attr(data-label)] before:font-semibold before:mr-2 md:before:content-none border-b border-[var(--bt-table-border)] last:border-b-0 md:border-b',

        // Pagination container - flex layout with spacing
        [`${prefix}-pagination`]: 'flex items-center justify-center gap-2 mt-4',

        // Pagination button - clickable with hover/disabled states
        [`${prefix}-pagination-btn`]: 'px-3 py-1 rounded border border-[var(--bt-table-border)] bg-[var(--bt-table-bg)] cursor-pointer transition-colors duration-150 hover:bg-[var(--bt-table-hover-bg)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[var(--bt-table-bg)]',

        // Pagination button active state
        [`${prefix}-pagination-btn-active`]: 'px-3 py-1 rounded border-2 border-[var(--bt-primary)] bg-[var(--bt-table-hover-bg)] font-semibold',

        // Table container with rounded corners and border
        [`${prefix}-table-container`]: 'rounded-lg border border-[var(--bt-table-border)] overflow-hidden',

        // Table header row
        [`${prefix}-table-header-row`]: 'bg-[var(--bt-table-header-bg)] border-b-2 border-[var(--bt-table-border)]',

        // Sortable header cell - adds cursor pointer
        [`${prefix}-table-header-sortable`]: 'bg-[var(--bt-table-header-bg)] font-semibold text-left p-3 border-b-2 border-[var(--bt-table-border)] cursor-pointer select-none hover:bg-[var(--bt-table-hover-bg)]',
    }
];

export const safelist = [
    // Safelist dynamic table classes
    'bt-table',
    'bt-table-header',
    'bt-table-cell',
    'bt-table-row',
    'bt-table-row-striped',
    'bt-table-responsive',
    'bt-table-mobile',
    'bt-table-mobile-row',
    'bt-table-mobile-cell',
    'bt-pagination',
    'bt-pagination-btn',
    'bt-pagination-btn-active',
    'bt-table-container',
    'bt-table-header-row',
    'bt-table-header-sortable',
]

export const theme = {
    colors: {
        primary: 'var(--bt-primary)',
        // Table colors
        'table-border': 'var(--bt-table-border)',
        'table-bg': 'var(--bt-table-bg)',
        'table-header-bg': 'var(--bt-table-header-bg)',
        'table-stripe-bg': 'var(--bt-table-stripe-bg)',
        'table-hover-bg': 'var(--bt-table-hover-bg)',
    }
}

export const presetBeautifulThings = definePreset((options: BeautifulThingsOptions = {}) => {
    const {
        prefix = 'bt'
    } = options

    return {
        name: 'beautiful-things-preset',
        theme,
        shortcuts: shortcuts(prefix),
        rules: [
            // Example rule
            [/^bt-text-(.*)$/, ([, c]) => ({ color: c })]
        ],
        preflights: [
            {
                getCSS: () => `
          :root {
            /* Primary color */
            --bt-primary: #3b82f6;

            /* Table colors - Light mode */
            --bt-table-border: #e5e7eb;
            --bt-table-bg: #ffffff;
            --bt-table-header-bg: #f3f4f6;
            --bt-table-stripe-bg: #f9fafb;
            --bt-table-hover-bg: #f3f4f6;
          }

          [data-theme='dark'] {
            /* Primary color - darker blue for dark mode */
            --bt-primary: #60a5fa;

            /* Table colors - Dark mode */
            --bt-table-border: #374151;
            --bt-table-bg: #1a1a1a;
            --bt-table-header-bg: #2a2a2a;
            --bt-table-stripe-bg: #242424;
            --bt-table-hover-bg: #2e2e2e;
          }
        `
            }
        ],
        safelist
    }
})
