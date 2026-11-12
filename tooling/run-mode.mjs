import { spawnSync } from 'node:child_process'

const [mode, task, ...extra] = process.argv.slice(2)
if (!['vapor', 'vdom', 'both'].includes(mode)) throw new Error(`Invalid rendering mode: ${mode}`)
for (const target of mode === 'both' ? ['vapor', 'vdom'] : [mode]) {
  const commands = {
    storybook: ['storybook', 'dev', '-p', target === 'vapor' ? '6006' : '6007'],
    'build-storybook': ['storybook', 'build', '-o', `storybook-static/${target}`],
    'test:story': ['vitest', 'run', '-c', 'vitest.storybook.config.ts'],
  }
  if (!commands[task]) throw new Error(`Invalid task: ${task}`)
  console.log(`\nBeautiful Things: ${task} (${target})\n`)
  const result = spawnSync('pnpm', ['exec', ...commands[task], ...extra], {
    stdio: 'inherit',
    env: { ...process.env, BT_RENDER_MODE: target },
    shell: process.platform === 'win32',
  })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
