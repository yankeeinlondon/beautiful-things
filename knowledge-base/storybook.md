---
name: storybook
description: Comprehensive guide to Storybook - the industry-standard frontend workshop for building, testing, and documenting UI components in isolation
created: 2025-12-22
last_updated: 2025-12-22T00:00:00Z
hash: ba934fa7c9f1067a
tags:
  - storybook
  - component-development
  - testing
  - documentation
  - react
  - vue
  - design-systems
---

# Storybook: Frontend Component Workshop

Storybook is the industry-standard "frontend workshop" for building UI components in isolation. It functions as a living documentation site and development sandbox, allowing teams to develop, test, and showcase components without the noise of a full application's business logic.

## Table of Contents

- [What is Storybook?](#what-is-storybook)
- [Functional Scope](#functional-scope)
- [Core Concepts: Component Story Format (CSF)](#core-concepts-component-story-format-csf)
  - [React Implementation](#react-implementation)
  - [Vue 3 Implementation](#vue-3-implementation)
- [Project Setup](#project-setup)
  - [Package Configuration](#package-configuration)
  - [Storybook Configuration Files](#storybook-configuration-files)
  - [Recommended Folder Structure](#recommended-folder-structure)
- [Advanced Features](#advanced-features)
  - [Decorators and Context](#decorators-and-context)
  - [Mock Service Worker Integration](#mock-service-worker-integration)
  - [Interaction Testing](#interaction-testing)
  - [Accessibility Testing](#accessibility-testing)
  - [Figma Integration](#figma-integration)
- [Documentation](#documentation)
  - [Automatic Documentation (Autodocs)](#automatic-documentation-autodocs)
  - [Custom Documentation with MDX](#custom-documentation-with-mdx)
- [Publishing and Deployment](#publishing-and-deployment)
  - [Building the Static Site](#building-the-static-site)
  - [Deployment Options](#deployment-options)
  - [Best Practices for Shared Storybooks](#best-practices-for-shared-storybooks)
- [Comparison with Alternatives](#comparison-with-alternatives)
- [Quick Reference](#quick-reference)

## What is Storybook?

Storybook addresses the entire component lifecycle by providing:

- **Isolation**: Components render in an iframe separate from the main app, eliminating side effects from global CSS or state managers
- **Interactive Playground**: Automatically generated UI for component props with real-time updates
- **Documentation**: Automated extraction of prop types and JSDoc comments, plus custom MDX guides
- **Testing Suite**: Support for interaction testing, accessibility audits, and visual regression testing
- **State Capture**: "Stories" are specific component configurations saved as code, making them reproducible

## Functional Scope

Storybook extends far beyond just a preview tool:

### Isolation (The "Workshop")
Components are rendered in an iframe separate from the main app. This eliminates side effects from global CSS or complex state managers (like Redux/Vuex) unless you explicitly include them.

### Interactive Playground (Controls)
Storybook automatically generates a UI for your component props. You can toggle booleans, type strings, or pick colors to see how the component reacts in real-time.

### Documentation (Autodocs & MDX)
It extracts comments and prop types to generate documentation pages automatically. You can also write custom guides using **MDX** (Markdown + JSX).

### Testing Suite
Storybook supports interaction testing (using Play functions), accessibility (a11y) audits, and visual regression testing (via integrations like Chromatic).

### State Capture (Stories)
A "Story" is a specific configuration of a component (e.g., a "Loading" state or "Error" state). These are saved as code, making them reproducible for QA and design teams.

## Core Concepts: Component Story Format (CSF)

Storybook uses **CSF 3.0**, a standard based on ES6 modules. It is portable, meaning the stories you write for Storybook can often be reused in testing frameworks like Jest or Vitest.

### React Implementation

In React, Storybook uses `Meta` for configuration and `StoryObj` for individual states.

```tsx
// MyButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyButton } from './MyButton';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton', // Sidebar location
  component: MyButton,
  tags: ['autodocs'],          // Enables auto-generated docs
  argTypes: {
    backgroundColor: { control: 'color' },
  },
};

export default meta;
type Story = StoryObj<typeof MyButton>;

// The "Primary" state
export const Primary: Story = {
  args: {
    label: 'Click Me',
    primary: true,
  },
};

// A "Warning" state with a play function for interaction testing
export const Warning: Story = {
  args: {
    label: 'Delete',
    variant: 'danger',
  },
};
```

### Vue 3 Implementation

For Vue, the syntax is nearly identical, making it easy for multi-framework teams to switch contexts.

```ts
// MyButton.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import MyButton from './MyButton.vue';

const meta: Meta<typeof MyButton> = {
  title: 'Components/MyButton',
  component: MyButton,
};

export default meta;
type Story = StoryObj<typeof MyButton>;

export const Default: Story = {
  render: (args) => ({
    components: { MyButton },
    setup() {
      return { args };
    },
    template: '<MyButton v-bind="args" />',
  }),
  args: {
    label: 'Vue Button',
    size: 'medium',
  },
};
```

## Project Setup

### Package Configuration

To build a professional-grade component library, your `package.json` needs to handle the Storybook workshop, testing utilities, MSW for API mocking, and build scripts for distribution.

#### React Component Library

This variant uses **Vite** for the build engine (faster than Webpack) and includes MSW, a11y, and Interactions.

```json
{
  "name": "@your-org/react-ui-library",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "tsc && vite build",
    "build-storybook": "storybook build",
    "test-storybook": "test-storybook",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@storybook/addon-a11y": "^8.0.0",
    "@storybook/addon-designs": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-interactions": "^8.0.0",
    "@storybook/blocks": "^8.0.0",
    "@storybook/react": "^8.0.0",
    "@storybook/react-vite": "^8.0.0",
    "@storybook/test": "^8.0.0",
    "@storybook/test-runner": "^0.17.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "msw": "^2.2.0",
    "msw-storybook-addon": "^2.0.0",
    "storybook": "^8.0.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0"
  },
  "msw": {
    "workerDirectory": "public"
  }
}
```

#### Vue 3 Component Library

This variant is tailored for **Vue 3** with SFC (Single File Component) support and specialized Vue docgen for Autodocs.

```json
{
  "name": "@your-org/vue-ui-library",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "vue-tsc && vite build",
    "build-storybook": "storybook build",
    "test-storybook": "test-storybook",
    "preview-storybook": "npx serve storybook-static"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "@storybook/addon-a11y": "^8.0.0",
    "@storybook/addon-designs": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-interactions": "^8.0.0",
    "@storybook/blocks": "^8.0.0",
    "@storybook/vue3-vite": "^8.0.0",
    "@storybook/vue3-vite": "^8.0.0",
    "@storybook/test": "^8.0.0",
    "@storybook/test-runner": "^0.17.0",
    "@vitejs/plugin-vue": "^5.0.0",
    "msw": "^2.2.0",
    "msw-storybook-addon": "^2.0.0",
    "storybook": "^8.0.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "vue-tsc": "^2.0.0"
  },
  "msw": {
    "workerDirectory": "public"
  }
}
```

### Storybook Configuration Files

Your Storybook setup requires two core configuration files within the `.storybook` folder. These files act as the "brain" of your workshop.

#### `.storybook/main.ts` (The Engine)

This file defines the technical setup. It tells Storybook which framework you are using and which addons to enable.

```typescript
import type { StorybookConfig } from '@storybook/react-vite'; // Use @storybook/vue3-vite for Vue

const config: StorybookConfig = {
  // Look for stories in the src folder with these extensions
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  addons: [
    '@storybook/addon-essentials',   // Includes Controls, Actions, Viewport
    '@storybook/addon-interactions', // Enables the Play function
    '@storybook/addon-a11y',         // Accessibility auditing
    '@storybook/addon-designs',      // Figma integration
  ],

  framework: {
    name: '@storybook/react-vite',   // Swap to '@storybook/vue3-vite' for Vue
    options: {},
  },

  docs: {
    autodocs: 'tag', // Automatically generate Docs for stories with the 'autodocs' tag
  },

  staticDirs: ['../public'], // Important: tells Storybook where the MSW worker lives
};

export default config;
```

#### `.storybook/preview.ts` (The Environment)

This file controls how stories are rendered. This is where you initialize the Mock Service Worker and add global decorators.

```typescript
import type { Preview } from '@storybook/react'; // Use @storybook/vue3-vite for Vue
import { initialize, mswLoader } from 'msw-storybook-addon';

// 1. Initialize MSW
initialize({
  onUnhandledRequest: 'bypass', // Don't warn about internal/static assets
});

const preview: Preview = {
  parameters: {
    // Defines how the "Controls" tab behaves
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Global layout - adds padding so components aren't flushed against the edge
    layout: 'centered',
  },

  // 2. Enable MSW loader globally
  loaders: [mswLoader],

  // 3. Global Decorators
  decorators: [
    (Story) => (
      // You can wrap every story in a standard container here
      // For React: return <div style={{ margin: '3em' }}><Story /></div>
      // For Vue: return { template: '<div style="margin: 3em;"><story /></div>' }
      Story()
    ),
  ],
};

export default preview;
```

### Recommended Folder Structure

Keeping your "Stories" close to your components is the best practice for discoverability.

```text
.
├── .storybook/
│   ├── main.ts          # Storybook configuration
│   └── preview.ts       # Global decorators (Themes, MSW)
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

### Implementation Checklist

To ensure your library is production-ready:

1. **Run `npx storybook@latest init`**: This is the fastest way to scaffold the basics.
2. **Initialize MSW**: Run `npx msw init public/` to create the worker script.
3. **Update Configs**: Overwrite the generated files with the TypeScript examples above.
4. **Add a "Smoke Test" Story**: Create a simple `Button.stories.ts` to verify the Controls and MSW are working.

## Advanced Features

### Decorators and Context

Often, a component depends on a "context" (like a ThemeProvider or a Vue Plugin). Storybook uses **Decorators** to wrap components.

#### Global Decorator (React Example)

If all your components need a Theme, you define this in `.storybook/preview.tsx`:

```tsx
// .storybook/preview.tsx
import React from 'react';
import { Preview } from '@storybook/react';
import { ThemeProvider } from '../src/context/ThemeContext';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div style={{ padding: '3em' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;
```

### Mock Service Worker Integration

To mock API calls in Storybook, the **Mock Service Worker (MSW) Addon** is the standard approach. It intercepts network requests at the browser level, allowing your components to behave as if they are talking to a real backend without needing a server.

#### Installation & Setup

First, install the required packages:

```bash
npm install msw msw-storybook-addon --save-dev
```

Initialize MSW in your public folder:

```bash
npx msw init public/
```

#### Global Configuration

Enable the addon in `.storybook/main.ts` and initialize the worker in `.storybook/preview.ts` (see configuration examples above).

#### Usage in Stories

Define specific API responses for different "Stories." This is powerful for testing **Loading**, **Success**, and **Error** states without changing backend code.

**React Example: User Profile Card**

```tsx
// UserProfile.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { http, HttpResponse } from 'msw';
import { UserProfile } from './UserProfile';

const meta: Meta<typeof UserProfile> = {
  component: UserProfile,
  title: 'Features/UserProfile',
};
export default meta;

type Story = StoryObj<typeof UserProfile>;

export const Success: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/user', () => {
          return HttpResponse.json({ name: 'Jane Doe', email: 'jane@example.com' });
        }),
      ],
    },
  },
};

export const ErrorState: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/user', () => {
          return new HttpResponse(null, { status: 500 });
        }),
      ],
    },
  },
};
```

**Vue 3 Example: Product List**

```ts
// ProductList.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { http, HttpResponse, delay } from 'msw';
import ProductList from './ProductList.vue';

const meta: Meta<typeof ProductList> = {
  component: ProductList,
  title: 'Features/ProductList',
};
export default meta;

export const LoadingState: StoryObj<typeof ProductList> = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/products', async () => {
          await delay('infinite'); // Forces the component to stay in loading state
          return HttpResponse.json([]);
        }),
      ],
    },
  },
};

export const PopulatedList: StoryObj<typeof ProductList> = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/products', () => {
          return HttpResponse.json([
            { id: 1, name: 'Mechanical Keyboard' },
            { id: 2, name: 'Wireless Mouse' },
          ]);
        }),
      ],
    },
  },
};
```

#### Key Benefits of MSW Approach

- **No "Mock Props"**: You don't have to pass `mockData` as a prop to your component. The component uses its real `fetch` or `axios` logic.
- **Interaction Testing**: You can use Storybook's `play` function to click a "Submit" button and verify that MSW intercepted the POST request.
- **Edge Case Verification**: Easily simulate 403 Forbidden, 404 Not Found, or slow 3G network speeds using `delay()`.

### Interaction Testing

Storybook's **Interaction Testing** suite uses a `play` function—a small snippet of code that runs after the component renders—to simulate user behavior using **Testing Library** and **Vitest** (or Jest) utilities.

This effectively turns your documentation into a functional test suite.

#### Setup

Install the required packages:

```bash
npm install @storybook/test @storybook/addon-interactions --save-dev
```

#### React Example: Form Submission

```tsx
// LoginForm.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within, fn } from '@storybook/test';
import { http, HttpResponse } from 'msw';
import { LoginForm } from './LoginForm';

const meta: Meta<typeof LoginForm> = {
  component: LoginForm,
  title: 'Forms/LoginForm',
};
export default meta;

type Story = StoryObj<typeof LoginForm>;

export const FilledForm: Story = {
  parameters: {
    msw: {
      handlers: [
        http.post('/api/login', () => HttpResponse.json({ success: true })),
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Simulate user typing
    await userEvent.type(canvas.getByTestId('email'), 'user@example.com');
    await userEvent.type(canvas.getByTestId('password'), 'password123');

    // Simulate click
    await userEvent.click(canvas.getByRole('button'));

    // Assert that the success message appears
    const feedback = await canvas.findByText('Welcome back!');
    await expect(feedback).toBeInTheDocument();
  },
};
```

#### Vue 3 Example: Search Filter

```ts
// SearchBar.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, userEvent, within } from '@storybook/test';
import { http, HttpResponse } from 'msw';
import SearchBar from './SearchBar.vue';

const meta: Meta<typeof SearchBar> = {
  component: SearchBar,
  title: 'Components/SearchBar',
};
export default meta;

export const SearchSequence: StoryObj<typeof SearchBar> = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/search', ({ request }) => {
          return HttpResponse.json([{ id: 1, name: 'Result for Storybook' }]);
        }),
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Search...');

    // Type a query
    await userEvent.type(input, 'Storybook');

    // Verify the API call results rendered
    const result = await canvas.findByText('Result for Storybook');
    await expect(result).toBeVisible();
  },
};
```

#### How it Works in the UI

When you open these stories in Storybook, you will see an **Interactions** panel at the bottom. It provides a step-by-step playback of the actions (type, click, etc.), allowing you to "rewind" or "fast-forward" through the test steps visually.

#### Why Use Play Functions?

- **Visual Debugging**: Unlike traditional terminal-based tests, you can see exactly where a test fails in the browser.
- **Documentation**: New developers can watch the `play` function run to understand how the component is intended to be used.
- **CI/CD Integration**: You can run these tests in your build pipeline using the Storybook Test Runner, which executes them in a headless browser (Playwright).

### Accessibility Testing

Integrating accessibility (a11y) testing directly into your workflow ensures that you catch exclusion errors—like low color contrast or missing aria-labels—before the code ever reaches a user.

Storybook uses **Axe-core** (the industry standard for accessibility engine) via the `@storybook/addon-a11y`.

#### Installation & Setup

Install the addon:

```bash
npm install @storybook/addon-a11y --save-dev
```

Register it in your configuration:

```typescript
// .storybook/main.ts
export default {
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y', // Add this line
  ],
};
```

#### Using the Accessibility Panel

Once installed, a new **"Accessibility"** tab appears in the addon panel. It automatically scans the component rendered on the canvas and categorizes results into:

- **Violations**: Issues that must be fixed (e.g., `<button>` with no text).
- **Passes**: Elements that meet WCAG standards.
- **Incomplete**: Issues that require manual human review (e.g., checking if the tab order is logical).

#### Highlighting and Fixing Issues

One of the best features is the **"Highlight"** toggle. If you have a violation, clicking the eye icon in the a11y panel will draw a red box around the specific element in the preview.

**React Example: Fixing Contrast**

```tsx
// MyButton.stories.tsx
export const LowContrast: Story = {
  args: {
    label: 'Ghostly Text',
    style: { backgroundColor: '#FFF', color: '#EEE' } // This will trigger a violation
  },
};
```

The a11y panel will display: `Element has insufficient color contrast of 1.25 (expected 4.5:1)`.

**Vue 3 Example: Missing Labels**

```vue
<template>
  <button class="icon-btn">
    <i class="fa fa-search"></i>
  </button>
</template>
```

To fix this based on Storybook's feedback, add an `aria-label`:

```vue
<button class="icon-btn" aria-label="Search">
  <i class="fa fa-search"></i>
</button>
```

#### Vision Simulation

The addon also includes a **Vision Simulator**. This allows you to view your component through various filters:

- **Protanomaly/Deuteranomaly**: Common types of color blindness.
- **Blurred Vision**: Simulating visual impairments or glare.

This is a powerful empathy tool for developers and designers to realize that color shouldn't be the only way to convey meaning (e.g., using both a red color and an icon for error states).

#### Automated CI/CD Audits

You can use the **Storybook Test Runner** to fail your build if an accessibility violation is introduced.

```javascript
// In your test-runner.js config
const { injectAxe, checkA11y } = require('axe-playwright');

module.exports = {
  async preRender(page) {
    await injectAxe(page);
  },
  async postRender(page) {
    await checkA11y(page, '#storybook-root', {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  },
};
```

### Figma Integration

Integrating Figma into Storybook bridges the gap between design and development. Instead of switching tabs, you can view the original design file directly alongside your live component.

There are two primary ways to do this: the Storybook Addon for Figma (viewing Figma in Storybook) and the Storybook Connect plugin (viewing Storybook in Figma).

#### Setting Up the Figma Addon

Install the addon:

```bash
npm install @storybook/addon-designs --save-dev
```

Add it to your configuration:

```typescript
// .storybook/main.ts
export default {
  addons: ['@storybook/addon-designs'],
};
```

#### Linking Figma Frames to Stories

To link a specific design, copy the URL of a Figma frame (right-click the frame > **Copy/Paste as** > **Copy link**).

**React Example**

```tsx
// MyButton.stories.tsx
import { MyButton } from './MyButton';

export default {
  title: 'Components/MyButton',
  component: MyButton,
};

export const Primary = {
  args: { label: 'Click Me' },
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4.../Sample-File?node-id=0%3A1',
    },
  },
};
```

**Vue 3 Example**

```ts
// MyButton.stories.ts
import MyButton from './MyButton.vue';

export default {
  title: 'Components/MyButton',
  component: MyButton,
};

export const Default = {
  render: (args) => ({
    components: { MyButton },
    setup() { return { args }; },
    template: '<MyButton v-bind="args" />',
  }),
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/LKQ4.../Sample-File?node-id=101%3A2',
    },
  },
};
```

#### How it Functions in the UI

Once configured, a new "Design" tab appears in your Storybook addon panel.

1. **Live Sync**: If a designer moves a pixel in Figma, it updates in Storybook instantly (after a refresh).
2. **Inspect Mode**: You can interact with the Figma embed - zoom in, measure distances, and check hex codes - without leaving the workshop.
3. **Side-by-Side Comparison**: Developers can toggle between the "Canvas" (code) and "Design" (Figma) tabs to spot visual discrepancies.

#### The "Reverse" Workflow: Storybook in Figma

You can also bring your live components into the Figma interface using the Storybook Connect plugin.

- **For Designers**: They can see the actual coded component (including its states like Hover or Loading) inside Figma.
- **Validation**: It shows a "Connected" status, proving that a design has been implemented in the codebase.
- **Usage**: You simply paste the URL of your published Storybook (e.g., from Chromatic or Vercel) into the Figma plugin.

## Documentation

### Automatic Documentation (Autodocs)

One of Storybook's most powerful features is its ability to transform code comments into a beautiful, readable documentation site. By using **Autodocs**, you ensure that your documentation never goes out of sync with your implementation.

Storybook parses your component's source code (TypeScript interfaces or Vue props) and looks for **JSDoc** comments to populate the "Docs" tab.

#### React Implementation

In React, Storybook leverages `react-docgen` to extract info from your Types or Interfaces.

```tsx
// MyButton.tsx
import React from 'react';

interface MyButtonProps {
  /**
   * Determines the visual prominence of the button.
   * @default 'secondary'
   */
  variant?: 'primary' | 'secondary' | 'outline';
  /** The text content to display inside the button. */
  label: string;
  /** Optional click handler. */
  onClick?: () => void;
}

/**
 * A versatile button component used for user actions across the platform.
 * Use this for submissions, navigation, or triggers.
 */
export const MyButton = ({ variant = 'secondary', label, ...props }: MyButtonProps) => {
  return (
    <button className={`btn-${variant}`} {...props}>
      {label}
    </button>
  );
};
```

To enable this, add the `autodocs` tag in your story file:

```tsx
// MyButton.stories.tsx
const meta: Meta<typeof MyButton> = {
  title: 'Atoms/MyButton',
  component: MyButton,
  tags: ['autodocs'], // This generates the 'Docs' tab automatically
};
```

#### Vue 3 Implementation

For Vue, Storybook uses `vue-docgen-api`. It reads the `props` definition and any comments placed directly above them in the `<script>` block.

```vue
<script setup lang="ts">
defineProps({
  /** The title of the card displayed in bold at the top. */
  title: {
    type: String,
    required: true,
  },
  /**
   * The image URL for the card background.
   * Supports .jpg, .png, and .webp.
   */
  imageUrl: {
    type: String,
    default: 'https://placehold.co/400',
  },
  /** Controls the corner rounding of the card. */
  rounded: {
    type: Boolean,
    default: false,
  }
});
</script>

<template>
  <div :class="['card', { 'is-rounded': rounded }]">
    <img :src="imageUrl" alt="Card background" />
    <h3>{{ title }}</h3>
  </div>
</template>
```

#### The Result: The ArgTypes Table

When you view the **Docs** tab, Storybook generates a table that serves as a single source of truth:

- **Property**: The name of the prop.
- **Description**: The JSDoc comment you wrote in the code.
- **Default**: The default value extracted from your code logic.
- **Control**: A live UI (toggle, color picker, or text box) that allows anyone to change the prop and see the result instantly.

#### Why This Matters

- **Zero Maintenance**: You write the documentation while you write the code.
- **Accessibility**: You can add `@link` tags to internal design system docs or WCAG guidelines.
- **Consistency**: Every component in your library follows the same documentation structure without manual formatting.

### Custom Documentation with MDX

While Autodocs are great for technical reference, **MDX (Markdown + JSX)** is the tool you use for high-level storytelling. It allows you to create "Design System" pages that explain the *why* and *how* of your components, mixing long-form documentation with live, interactive previews.

#### What is MDX?

MDX is a file format that allows you to write Markdown (`# Heading`, `**bold**`) and embed components (React or Vue) directly within it. Storybook provides a set of "Doc Blocks" to help bridge the gap.

#### React Implementation: Writing a Design Guideline

```mdx
{/* ButtonDocs.mdx */}
import { Meta, Primary, Controls, Canvas } from '@storybook/blocks';
import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />

# Button Component
Buttons allow users to take actions and make choices with a single tap.

## When to use
- Use **Primary** buttons for the main action of a page (e.g., "Submit").
- Use **Secondary** buttons for auxiliary actions (e.g., "Cancel").

## Live Playground
Below is the interactive sandbox for the Button. You can modify props in the table below.

<Canvas of={ButtonStories.Primary} />

<Controls />

## Best Practices
> Do not use more than one Primary button per screen to avoid overwhelming the user.
```

#### Vue 3 Implementation: Documentation with Context

```mdx
{/* CardDocs.mdx */}
import { Meta, Canvas, Story } from '@storybook/blocks';
import * as CardStories from './Card.stories';

<Meta of={CardStories} title="Docs/Design System/Cards" />

# Product Cards
Our cards are designed to follow a 4px grid system and support lazy-loading of images.

### Standard Layout
This is the default configuration for e-commerce listings.

<Canvas>
  <Story of={CardStories.Default} />
</Canvas>

### Accessibility Note
Ensure that the `title` prop is descriptive, as it acts as the `aria-label` for the entire card container.
```

#### Key MDX Doc Blocks

Storybook provides these built-in blocks to make your MDX pages look professional:

| Block | Purpose |
| --- | --- |
| `<Meta />` | Connects the MDX file to a component or story file. |
| `<Canvas />` | Renders a story in a "snippet" box with a "Show Code" toggle. |
| `<Story />` | Renders a specific story state without the surrounding box. |
| `<Controls />` | Displays the interactive table for prop manipulation. |
| `<ColorPalette />` | A block specifically for documenting your theme's brand colors. |
| `<IconGallery />` | Displays a grid of your system's SVG icons. |

#### Creating a "Theme" Page

You can even use MDX to document non-component items, like your color palette.

```mdx
{/* Colors.mdx */}
import { Meta, ColorPalette, ColorItem } from '@storybook/blocks';

<Meta title="System/Colors" />

# Brand Colors
These are the primary colors used across the application.

<ColorPalette>
  <ColorItem
    title="Brand Primary"
    subtitle="Electric Blue"
    colors={{ Azure: '#007FFF', Sapphire: '#0F52BA' }}
  />
  <ColorItem
    title="Monochrome"
    subtitle="Grays"
    colors={{ White: '#FFFFFF', LightGray: '#F5F5F5', Charcoal: '#333333' }}
  />
</ColorPalette>
```

#### Why Use MDX?

- **Onboarding**: It serves as a "Getting Started" guide for new developers.
- **Design Handoff**: Designers can see the rules for using components, not just the code.
- **Flexibility**: You can write custom React/Vue components *just* for your documentation (like a spacing scale visualizer).

## Publishing and Deployment

Publishing Storybook turns your local development environment into a high-performance, searchable **internal documentation site**. Because Storybook is built on Webpack or Vite, it can be compiled into a folder of static HTML, CSS, and JS files that can be hosted anywhere.

### Building the Static Site

Storybook provides a built-in CLI command to generate the static build. By default, it outputs to a directory named `storybook-static`.

```bash
# Add this script to your package.json if it isn't there
"scripts": {
  "build-storybook": "storybook build"
}

# Run the build
npm run build-storybook
```

### Deployment Options

Once you have the `storybook-static` folder, you can deploy it to any static hosting provider.

#### Option A: Chromatic (The "Official" Way)

Created by the Storybook maintainers, Chromatic is a cloud service designed specifically for Storybook. It handles **Visual Regression Testing** (notifying you if a UI change was accidental) and provides a permanent URL for every branch.

1. Sign up at [chromatic.com](https://www.chromatic.com)
2. Install the package: `npm install --save-dev chromatic`
3. Run: `npx chromatic --project-token=<your-token>`

#### Option B: GitHub Pages / Vercel / Netlify

If you want to host it for free as a standard site:

- **Vercel/Netlify**: Simply connect your repository and set the build command to `npm run build-storybook` and the output directory to `storybook-static`
- **GitHub Actions**: You can automate the deployment so every time you push to `main`, your documentation site updates automatically

### Best Practices for Shared Storybooks

When your Storybook is public or shared across a company, these features become essential:

#### Composition (Micro-Frontends)

If you have multiple teams with their own Storybooks (e.g., one for a React design system and one for a Vue marketing site), you can "compose" them into one master Storybook using **Storybook Composition**.

```js
// .storybook/main.ts
export default {
  refs: {
    'design-system': {
      title: 'Core Design System',
      url: 'https://design-system.yourcompany.com',
    },
  },
};
```

This allows users to browse components from different repositories in a single sidebar.

#### Permission Management

If your UI contains sensitive logic, you can protect your static Storybook behind:

- **Vercel Password Protection**
- **VPN / Internal Network hosting**
- **Chromatic's Private Mode** (requires a paid plan)

#### Why Publish?

- **Cross-functional Collaboration**: Designers and Product Managers can review components without needing to run code locally
- **Design Handoff**: Developers can copy the auto-generated code snippets from the published site
- **Visual History**: You can look back at how a component looked six months ago to track the evolution of your brand

## Comparison with Alternatives

While Storybook is the most feature-rich, newer tools have emerged focusing on speed.

| Feature | Storybook | Ladle (React only) | Histoire (Vue focus) |
| --- | --- | --- | --- |
| **Speed** | Moderate (heavyweight) | Extremely Fast (Vite-based) | Fast |
| **Ecosystem** | 1000+ Addons | Minimal | Growing |
| **Frameworks** | React, Vue, Angular, Svelte, etc. | React Only | Vue, Svelte |
| **Best For** | Enterprise Design Systems | Prototyping | Vue-centric projects |

Storybook remains the "gold standard" because its **Addon Ecosystem** allows you to integrate Figma designs, check WCAG accessibility, and mock API calls (via MSW) directly in the playground.

## Quick Reference

### Key Configuration Files

| Feature | Benefit | File Location |
| --- | --- | --- |
| **Vite Engine** | Instant reload and fast builds. | `main.ts` |
| **MSW Loader** | Simulates backend data without a server. | `preview.ts` |
| **Autodocs** | Generates manual-style docs from comments. | `main.ts` |
| **Decorators** | Wraps components in Themes/Contexts. | `preview.ts` |

### Essential Scripts

```json
{
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "vite build",
    "build-storybook": "storybook build",
    "test-storybook": "test-storybook"
  }
}
```

### MSW Initialization

```bash
# Install dependencies
npm install msw msw-storybook-addon --save-dev

# Initialize worker
npx msw init public/
```

### Quality Assurance Integration

By combining **Isolation**, **MSW Mocking**, **Interaction Testing**, **MDX Documentation**, and **A11y Audits**, Storybook becomes more than a gallery—it becomes a **Quality Assurance Gate**.

- **Developers** write cleaner, modular code.
- **QA** tests edge cases using mocked data.
- **Designers** verify visual fidelity via Figma sync.
- **Stakeholders** read clear documentation in MDX.

## Resources

- [Official Storybook Documentation](https://storybook.js.org/)
- [Component Story Format (CSF)](https://storybook.js.org/docs/react/api/csf)
- [MSW Storybook Addon](https://github.com/mswjs/msw-storybook-addon)
- [Chromatic Visual Testing](https://www.chromatic.com/)
- [Axe Accessibility Engine](https://www.deque.com/axe/)
