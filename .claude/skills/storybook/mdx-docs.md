# Design System Documentation with MDX

While Autodocs generate technical reference from code comments, **MDX (Markdown + JSX)** is the tool for high-level storytelling. Create "Design System" pages that explain the *why* and *how* of components, mixing long-form documentation with live, interactive previews.

## What is MDX?

MDX is a file format combining Markdown (`# Heading`, `**bold**`) with embedded components (React or Vue). Storybook provides a set of "Doc Blocks" to bridge the gap between prose and interactive examples.

## React Implementation: Design Guideline

Import components directly into `.mdx` files:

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

## Vue 3 Implementation: Documentation with Context

MDX works identically for Vue, rendering Vue stories defined in `.stories.ts` files:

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

## Key MDX Doc Blocks

Storybook provides built-in blocks for professional documentation without custom CSS:

| Block | Purpose |
|-------|---------|
| `<Meta />` | Connects MDX file to a component or story file |
| `<Canvas />` | Renders a story in a snippet box with "Show Code" toggle |
| `<Story />` | Renders a specific story state without surrounding box |
| `<Controls />` | Displays interactive table for prop manipulation |
| `<ColorPalette />` | Documents theme's brand colors |
| `<IconGallery />` | Displays grid of system's SVG icons |
| `<Primary />` | Renders the primary/default story of a component |
| `<Description />` | Displays component description from JSDoc |
| `<ArgTypes />` | Shows the props table (alternative to Controls) |
| `<Stories />` | Lists all stories for the component |

## Creating a Theme Colors Page

Document non-component items like color palettes:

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

## Typography Documentation

```mdx
{/* Typography.mdx */}
import { Meta, Typeset } from '@storybook/blocks';

<Meta title="System/Typography" />

# Typography Scale

Our type system is based on a modular scale with a 1.25 ratio.

<Typeset
  fontSizes={[12, 14, 16, 20, 24, 32, 48]}
  fontWeight={400}
  fontFamily="Inter, sans-serif"
/>

## Font Weights

<Typeset
  fontSizes={[16]}
  fontWeight={[300, 400, 500, 600, 700]}
  fontFamily="Inter, sans-serif"
/>
```

## Icon Gallery

```mdx
{/* Icons.mdx */}
import { Meta, IconGallery, IconItem } from '@storybook/blocks';
import * as Icons from '../components/icons';

<Meta title="System/Icons" />

# Icon Library

All icons are 24x24px and follow Material Design guidelines.

<IconGallery>
  <IconItem name="Search"><Icons.Search /></IconItem>
  <IconItem name="Close"><Icons.Close /></IconItem>
  <IconItem name="Menu"><Icons.Menu /></IconItem>
  <IconItem name="User"><Icons.User /></IconItem>
</IconGallery>
```

## Component Guidelines

Create comprehensive component documentation:

```mdx
{/* Button.docs.mdx */}
import { Meta, Canvas, Controls, Story, Description } from '@storybook/blocks';
import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />

# Button

<Description of={ButtonStories} />

## Usage

Buttons trigger actions or events. They communicate calls to action to the user.

### Variants

<Canvas>
  <Story of={ButtonStories.Primary} />
  <Story of={ButtonStories.Secondary} />
  <Story of={ButtonStories.Outline} />
</Canvas>

### Sizes

<Canvas>
  <Story of={ButtonStories.Small} />
  <Story of={ButtonStories.Medium} />
  <Story of={ButtonStories.Large} />
</Canvas>

## Playground

<Canvas of={ButtonStories.Primary} />
<Controls of={ButtonStories.Primary} />

## Best Practices

### Do
- Use clear, action-oriented labels ("Save Changes" not "OK")
- Maintain consistent button hierarchy across pages
- Ensure touch targets are at least 44x44px

### Don't
- Use more than one primary button per screen
- Rely on color alone to indicate disabled state
- Make buttons too wide (max 300px recommended)

## Accessibility

- All buttons must have visible labels or `aria-label`
- Disabled buttons should have `aria-disabled="true"`
- Use `<button>` elements, not `<div>` with click handlers
- Ensure 4.5:1 color contrast ratio for text

## Related

- [Icon Button](../IconButton/IconButton.mdx)
- [Link](../Link/Link.mdx)
```

## Getting Started Guide

```mdx
{/* Introduction.mdx */}
import { Meta } from '@storybook/blocks';

<Meta title="Introduction" />

# Welcome to Our Design System

This is the living documentation for our component library.

## Installation

```bash
npm install @your-org/ui-library
```

## Quick Start

```tsx
import { Button, Card } from '@your-org/ui-library';
import '@your-org/ui-library/styles.css';

function App() {
  return (
    <Card>
      <Button variant="primary">Get Started</Button>
    </Card>
  );
}
```

## Design Principles

1. **Consistency** - Components follow the same patterns
2. **Accessibility** - WCAG 2.1 AA compliant
3. **Flexibility** - Customizable via props and CSS variables
4. **Performance** - Tree-shakeable, optimized bundles

## Resources

- [Figma Design Files](https://figma.com/...)
- [GitHub Repository](https://github.com/...)
- [Component Guidelines](/?path=/docs/guidelines--page)
```

## Custom Components in MDX

You can import and use any React/Vue component in MDX:

```mdx
{/* CustomExample.mdx */}
import { Meta } from '@storybook/blocks';
import { SpacingScale } from '../utils/SpacingScale';

<Meta title="System/Spacing" />

# Spacing Scale

Our spacing system uses a 4px base unit.

<SpacingScale base={4} multipliers={[1, 2, 3, 4, 6, 8, 12, 16]} />
```

## Conditional Content

Use JavaScript expressions in MDX:

```mdx
{/* ConditionalDocs.mdx */}
import { Meta } from '@storybook/blocks';

<Meta title="Examples/Conditional" />

# Environment-Specific Docs

{process.env.NODE_ENV === 'development' ? (
  <div style={{ background: 'yellow', padding: '1rem' }}>
    ⚠️ You are viewing development documentation
  </div>
) : null}
```

## Why Use MDX?

- **Onboarding** - Serves as "Getting Started" guide for new developers
- **Design Handoff** - Designers see rules for using components, not just code
- **Flexibility** - Write custom React/Vue components for documentation (spacing visualizers, etc.)
- **Rich Content** - Mix code examples, images, videos, interactive demos
- **Single Source of Truth** - Documentation lives with code, versioned together
- **SEO-Friendly** - Static builds can be indexed by search engines

## Best Practices

1. **Start with introduction page** - Welcome message, installation, quick start
2. **Document design principles** - Explain the "why" behind component decisions
3. **Include do/don't examples** - Visual examples of correct and incorrect usage
4. **Link to related components** - Help users discover the full system
5. **Show code examples** - Demonstrate real-world usage patterns
6. **Keep prose concise** - Use bullet points and headings for scannability
7. **Update with code changes** - Treat docs as first-class citizens in PRs

## File Structure

Organize MDX files alongside components or in a dedicated docs folder:

```text
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.stories.tsx
│   │   └── Button.docs.mdx
│   ├── Card/
│   │   ├── Card.vue
│   │   ├── Card.stories.ts
│   │   └── Card.docs.mdx
└── docs/
    ├── Introduction.mdx
    ├── Installation.mdx
    ├── Guidelines.mdx
    └── system/
        ├── Colors.mdx
        ├── Typography.mdx
        └── Spacing.mdx
```

## Resources

- [MDX Official Docs](https://mdxjs.com/)
- [Storybook Doc Blocks](https://storybook.js.org/docs/writing-docs/doc-blocks)
- [MDX Syntax Reference](https://mdxjs.com/table-of-components/)
