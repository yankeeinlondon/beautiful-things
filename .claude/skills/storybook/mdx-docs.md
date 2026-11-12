# MDX documentation

Use `.stories.ts` for executable Vue examples and `.mdx` for explanatory pages. Register `@storybook/addon-docs` and include `../src/**/*.mdx` in `main.ts`'s stories glob; this repo currently only discovers story files until that glob is added.

**MDX compiles to React/JSX, even in a Vue Storybook.** Do not import a `.vue` component and render it as `<MyVueComponent />` in MDX. Render its CSF story with a Doc Block; story decorators and the Vue renderer then supply the right environment. Custom components embedded directly in MDX must be compatible with its React context.

## Attached component documentation

```mdx
import { Meta, Canvas, Controls, Description } from '@storybook/addon-docs/blocks';
import * as CardStories from './Card.stories';

<Meta of={CardStories} />

# Card

Use a card to group related content and actions.

<Description of={CardStories} />

## Default

<Canvas of={CardStories.Default} />
<Controls of={CardStories.Default} />

## With actions

<Canvas of={CardStories.WithActions} />
```

Each `Canvas` references **one** story through `of`. Use multiple canvases for variants; do not use the old pattern of nesting several `Story` blocks in one `Canvas`. Import the entire CSF namespace for `Meta of`, and a specific exported story for `Canvas of`. The referenced exports must exist.

If this is the component's sole documentation page, omit its `autodocs` tag (or override inherited tags with `!autodocs`) to avoid an unintended second generated page. Use `name` on attached `Meta` for multiple intentional pages. For an unattached page, use `<Meta title="System/Colors" />`.

## Tokens and typography

```mdx
import { Meta, ColorPalette, ColorItem, Typeset } from '@storybook/addon-docs/blocks';

<Meta title="System/Foundation" />

# Foundation

<ColorPalette>
  <ColorItem title="Brand" subtitle="Primary" colors={{ Primary: '#005FCC' }} />
</ColorPalette>

<Typeset fontSizes={[14, 16, 20, 24, 32]} fontWeight={400} fontFamily="sans-serif" />
```

`fontWeight` is a single weight; use separate `Typeset` blocks to compare weights. Treat these colors and font sizes as illustrative; this library's actual token reference must use its `--bt-*` variables and preset conventions.

Keep blank lines around Markdown and JSX blocks, close JSX tags, and use fenced `vue` snippets for Vue consumer source examples. Avoid nested Markdown fences that terminate an enclosing example. For browser-side configuration, use the builder's supported environment access (`import.meta.env` for Vite) rather than assuming Node's `process.env` exists in MDX.

Check attached pages and code snippets in the static build. Vue slot wrappers may need a customized source snippet; generated source is documentation to inspect, not proof that the sample is valid consumer code.

Sources: [MDX](https://storybook.js.org/docs/writing-docs/mdx), [Canvas](https://storybook.js.org/docs/api/doc-blocks/doc-block-canvas), [Typeset](https://storybook.js.org/docs/api/doc-blocks/doc-block-typeset).
