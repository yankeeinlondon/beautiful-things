import { defineConfig } from 'vitest/config'
import { componentProject } from './tooling/vitest-projects.ts'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/composables/**/*.spec.ts', 'tooling/**/*.spec.ts'],
        },
      },
      componentProject('vapor'),
      componentProject('vdom'),
    ],
  },
})
