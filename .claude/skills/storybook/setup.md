# Project Setup

Setting up Storybook for a production-grade component library requires proper configuration of dependencies, build tools, and core files.

## Installation

### Quick Start (Auto-configured)

```bash
npx storybook@latest init
```

This scaffolds the `.storybook` folder, installs dependencies, and detects your framework automatically.

### Manual Installation

For more control, install dependencies separately:

```bash
# Core packages
npm install --save-dev storybook @storybook/react-vite @storybook/react
# Or for Vue
npm install --save-dev storybook @storybook/vue3-vite @storybook/vue3-vite

# Essential addons
npm install --save-dev @storybook/addon-essentials @storybook/addon-interactions @storybook/addon-a11y

# Testing utilities
npm install --save-dev @storybook/test @storybook/test-runner

# MSW for API mocking
npm install --save-dev msw msw-storybook-addon
```

## Package.json Scripts

### React Component Library

```json
{
  "name": "@your-org/react-ui-library",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "tsc && vite build",
    "build-storybook": "storybook build",
    "test-storybook": "test-storybook"
  },
  "devDependencies": {
    "@storybook/addon-a11y": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-interactions": "^8.0.0",
    "@storybook/react": "^8.0.0",
    "@storybook/react-vite": "^8.0.0",
    "@storybook/test": "^8.0.0",
    "@storybook/test-runner": "^0.17.0",
    "msw": "^2.2.0",
    "msw-storybook-addon": "^2.0.0",
    "storybook": "^8.0.0",
    "vite": "^5.2.0"
  },
  "msw": {
    "workerDirectory": "public"
  }
}
```

### Vue 3 Component Library

```json
{
  "name": "@your-org/vue-ui-library",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "vue-tsc && vite build",
    "build-storybook": "storybook build",
    "test-storybook": "test-storybook"
  },
  "devDependencies": {
    "@storybook/addon-a11y": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-interactions": "^8.0.0",
    "@storybook/vue3-vite": "^8.0.0",
    "@storybook/vue3-vite": "^8.0.0",
    "@storybook/test": "^8.0.0",
    "@storybook/test-runner": "^0.17.0",
    "@vitejs/plugin-vue": "^5.0.0",
    "msw": "^2.2.0",
    "msw-storybook-addon": "^2.0.0",
    "storybook": "^8.0.0",
    "vite": "^5.2.0",
    "vue-tsc": "^2.0.0"
  },
  "msw": {
    "workerDirectory": "public"
  }
}
```

## Configuration Files

### .storybook/main.ts (The Engine)

This file defines the technical setup - framework, addons, and story locations.

```typescript
import type { StorybookConfig } from '@storybook/react-vite'; // Or @storybook/vue3-vite

const config: StorybookConfig = {
  // Story file locations
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  addons: [
    '@storybook/addon-essentials',   // Controls, Actions, Viewport
    '@storybook/addon-interactions', // Play functions
    '@storybook/addon-a11y',         // Accessibility auditing
    '@storybook/addon-designs',      // Figma integration
  ],

  framework: {
    name: '@storybook/react-vite',   // Or '@storybook/vue3-vite'
    options: {},
  },

  docs: {
    autodocs: 'tag', // Generate docs for stories tagged with 'autodocs'
  },

  staticDirs: ['../public'], // Required for MSW worker
};

export default config;
```

### .storybook/preview.ts (The Environment)

This file controls how stories are rendered - global decorators, parameters, and loaders.

```typescript
import type { Preview } from '@storybook/react'; // Or @storybook/vue3-vite
import { initialize, mswLoader } from 'msw-storybook-addon';

// Initialize MSW
initialize({
  onUnhandledRequest: 'bypass', // Don't warn about static assets
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered', // Center components in canvas
  },

  // Enable MSW loader globally
  loaders: [mswLoader],

  // Global decorators (example: padding wrapper)
  decorators: [
    (Story) => (
      <div style={{ margin: '3em' }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
```

## MSW Initialization

After installing MSW, generate the service worker file:

```bash
npx msw init public/
```

This creates `public/mockServiceWorker.js` which intercepts network requests in the browser.

## Recommended Folder Structure

```text
.
├── .storybook/
│   ├── main.ts          # Storybook configuration
│   └── preview.ts       # Global decorators, MSW setup
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx (or .vue)
│   │   │   ├── Button.stories.tsx (or .ts)
│   │   │   ├── Button.test.ts
│   │   │   └── Button.mdx
│   └── index.ts         # Main export entry point
├── package.json
└── tsconfig.json
```

## Implementation Checklist

1. **Run `npx storybook@latest init`** - Auto-scaffold basics
2. **Initialize MSW** - Run `npx msw init public/`
3. **Update configs** - Customize `main.ts` and `preview.ts`
4. **Add smoke test** - Create a simple `Button.stories.ts` to verify setup
5. **Start dev server** - `npm run dev` (Storybook runs on port 6006 by default)

## Build Engine Benefits

Both React and Vue setups use **Vite** via `@storybook/react-vite` or `@storybook/vue3-vite`:

- **Instant HMR** - Hot Module Replacement updates components without full refresh
- **Fast builds** - Significantly faster than Webpack-based Storybook
- **Native ESM** - Modern module resolution, no bundler overhead in dev
