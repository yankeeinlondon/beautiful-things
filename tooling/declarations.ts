import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { renderingModes, sourceForMode } from './rendering-mode.ts'

// Stage only publishable source. The checked-in Vapor files are never rewritten.
function stageSource(from: string, to: string, mode: 'vapor' | 'vdom') {
  mkdirSync(to, { recursive: true })
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const source = join(from, entry.name)
    const destination = join(to, entry.name)
    if (entry.isDirectory()) stageSource(source, destination, mode)
    else if (/\.(vue|ts)$/.test(entry.name) && !/\.(spec|stories|d)\.ts$/.test(entry.name)) {
      const content = readFileSync(source, 'utf8')
      writeFileSync(destination, entry.name.endsWith('.vue') ? sourceForMode(content, source, mode) : content)
    }
  }
}

const staging = resolve('.build-types')
try {
  for (const mode of renderingModes) {
    const root = join(staging, mode)
    stageSource(resolve('src'), join(root, 'src'), mode)
    writeFileSync(join(root, 'tsconfig.json'), JSON.stringify({
      extends: '../../tsconfig.json',
      compilerOptions: {
        incremental: false,
        tsBuildInfoFile: undefined,
        noEmit: false,
        declaration: true,
        declarationMap: false,
        emitDeclarationOnly: true,
        rootDir: './src',
        outDir: `../../dist/${mode}`,
        paths: { '@/*': ['./src/*'] },
      },
      include: ['src/**/*.ts', 'src/**/*.vue'],
      exclude: [],
    }, null, 2))
    execFileSync('pnpm', ['exec', 'vue-tsc', '-p', join(root, 'tsconfig.json')], { stdio: 'inherit' })
  }
  cpSync('dist/vapor/preset/index.d.ts', 'dist/preset/index.d.ts')
  if (readFileSync('dist/vapor/styles.css', 'utf8') !== readFileSync('dist/vdom/styles.css', 'utf8')) {
    throw new Error('The shared styles.css export requires identical CSS in both rendering builds')
  }
} finally {
  rmSync(staging, { recursive: true, force: true })
}
