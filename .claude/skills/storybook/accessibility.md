# Accessibility Testing

Integrating accessibility (a11y) testing directly into Storybook catches exclusion errors—like low color contrast or missing aria-labels—before code reaches users. Storybook uses **Axe-core** (industry standard) via the `@storybook/addon-a11y`.

## Installation & Setup

Install the addon:

```bash
npm install @storybook/addon-a11y --save-dev
```

Register it in configuration:

```typescript
// .storybook/main.ts
export default {
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y', // Add this line
  ],
};
```

## The Accessibility Panel

Once installed, a new **"Accessibility"** tab appears in the addon panel. It automatically scans rendered components and categorizes results:

- **Violations** - Issues that must be fixed (e.g., `<button>` with no text)
- **Passes** - Elements meeting WCAG standards
- **Incomplete** - Issues requiring manual review (e.g., logical tab order)

## Highlighting Issues

The **"Highlight"** toggle draws a red box around violating elements in the preview, making them easy to locate in complex components.

### React Example: Fixing Contrast

A button with light gray text on white background triggers a violation:

```tsx
// MyButton.stories.tsx
export const LowContrast: Story = {
  args: {
    label: 'Ghostly Text',
    style: {
      backgroundColor: '#FFF',
      color: '#EEE' // This will trigger a violation
    }
  },
};
```

The a11y panel displays:

```text
Element has insufficient color contrast of 1.25 (expected 4.5:1)
```

Fix by adjusting colors to meet WCAG AA standards (4.5:1 for normal text).

### Vue 3 Example: Missing Labels

Icon-only button without accessible label:

```vue
<template>
  <button class="icon-btn">
    <i class="fa fa-search"></i>
  </button>
</template>
```

Fix by adding `aria-label`:

```vue
<button class="icon-btn" aria-label="Search">
  <i class="fa fa-search"></i>
</button>
```

## Vision Simulation

The addon includes a **Vision Simulator** to view components through various filters:

- **Protanomaly/Deuteranomaly** - Common types of color blindness
- **Tritanomaly** - Blue-yellow color blindness
- **Achromatopsia** - Total color blindness
- **Blurred Vision** - Simulating visual impairments or glare

This empathy tool helps developers realize that color shouldn't be the only way to convey meaning (e.g., use both red color AND an icon for error states).

## Automated CI/CD Audits

Use the **Storybook Test Runner** with Axe-Playwright to fail builds if accessibility violations are introduced.

### Install Axe-Playwright

```bash
npm install axe-playwright --save-dev
```

### Configure Test Runner

Create a `test-runner.js` file:

```javascript
// test-runner.js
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

### Run in CI

```bash
# Build Storybook
npm run build-storybook

# Run test runner with a11y checks
npm run test-storybook
```

Tests fail if violations are detected, preventing inaccessible code from merging.

## Common Violations and Fixes

| Violation | Fix |
|-----------|-----|
| **Button has no accessible name** | Add `aria-label` or visible text |
| **Color contrast too low** | Adjust colors to meet 4.5:1 (AA) or 7:1 (AAA) |
| **Form input has no label** | Add `<label>` or `aria-labelledby` |
| **Missing alt text on images** | Add descriptive `alt` attribute |
| **Heading levels skip** | Use `<h1>`, `<h2>`, `<h3>` in logical order |
| **Link has no discernible text** | Add visible text or `aria-label` |

## Configuring Axe Rules

Customize which rules to check or disable per story:

```tsx
// Story-level configuration
export const CustomRules: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: false, // Disable specific rule for this story
          },
        ],
      },
    },
  },
};
```

Global configuration in `.storybook/preview.ts`:

```typescript
const preview: Preview = {
  parameters: {
    a11y: {
      element: '#storybook-root',
      config: {
        rules: [
          {
            id: 'autocomplete-valid',
            enabled: true,
          },
        ],
      },
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa'], // Check only WCAG 2.0 Level A and AA
        },
      },
    },
  },
};
```

## Manual Testing Checklist

While Axe catches many issues, some require human judgment:

- **Keyboard navigation** - Can you tab through all interactive elements?
- **Focus indicators** - Are focus states clearly visible?
- **Screen reader testing** - Does the content make sense when read aloud?
- **Logical reading order** - Does the DOM order match visual order?
- **Motion sensitivity** - Can animations be reduced with `prefers-reduced-motion`?

## Why This Matters

- **Legal Compliance** - Many jurisdictions require WCAG 2.1 AA compliance
- **Inclusive Design** - 15% of the world's population has some form of disability
- **SEO Benefits** - Accessible markup improves search engine indexing
- **Better UX for Everyone** - Clear labels and high contrast benefit all users
- **Early Detection** - Catching issues in Storybook is cheaper than post-release fixes

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
