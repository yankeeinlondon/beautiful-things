import { defineConfig } from 'vitest/config'
import { componentProject } from './tooling/vitest-projects.ts'

export default defineConfig({
  test: {
    projects: (['vapor', 'vdom'] as const).map(mode => {
      const project = componentProject(mode)
      return {
        ...project,
        test: { ...project.test, name: `package-${mode}`, include: ['tests/package/**/*.spec.ts'] },
      }
    }),
  },
})
