// Registers a TypeScript loader for @vue/compiler-sfc (required since Vue
// 3.6-rc for resolving imported prop types; resolves to the TS5 API — see
// .pnpmfile.cjs).
import './scripts/register-sfc-ts.cjs'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    vue(),
    UnoCSS(),
  ],
})
