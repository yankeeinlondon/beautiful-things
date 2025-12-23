import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

/**
 * Vitest configuration for Beautiful Things component library
 *
 * Features:
 * - Vue 3.6+ Vapor Mode component testing support
 * - Happy-DOM environment for fast, lightweight DOM simulation
 * - Coverage reporting with v8 provider
 * - Global test setup and utilities
 * - TypeScript support
 */
export default defineConfig({
  plugins: [
    vue({
      // Enable Vapor Mode support for components using <script setup vapor>
      features: {
        customElement: true,
      },
    }),
    UnoCSS(),
  ],
  test: {
    // Use happy-dom for faster tests than jsdom
    environment: 'happy-dom',

    // Global setup file for test utilities and configuration
    setupFiles: ['./tests/setup.ts'],

    // Include all test files in src/ and tests/ directories
    include: [
      'src/**/*.{test,spec}.{js,ts}',
      'tests/**/*.{test,spec}.{js,ts}',
    ],

    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      // Target >80% coverage for table component
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
      // Include source files
      include: ['src/**/*.{ts,vue}'],
      // Exclude config and type files
      exclude: [
        'src/**/*.stories.ts',
        'src/**/*.d.ts',
        'src/**/index.ts',
      ],
    },

    // Test globals
    globals: true,

    // Reporter configuration
    reporters: ['verbose'],
  },
})
