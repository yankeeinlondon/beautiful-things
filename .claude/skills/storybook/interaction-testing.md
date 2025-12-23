# Interaction Testing

Storybook's **Interaction Testing** suite automates component testing using **play functions**—small code snippets that simulate user behavior after component renders. This turns your documentation into a functional test suite.

## Setup

Install the required packages:

```bash
npm install @storybook/test @storybook/addon-interactions --save-dev
```

The addon is usually included in `@storybook/addon-essentials`, but you can add it explicitly:

```typescript
// .storybook/main.ts
export default {
  addons: ['@storybook/addon-interactions'],
};
```

## React Example: Form Submission

Simulate a user typing into a login form and clicking submit, using MSW to handle the response.

```tsx
// LoginForm.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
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

## Vue 3 Example: Search Filter

The `play` function interacts with rendered DOM nodes regardless of framework.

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

## Play Function API

The `play` function receives a context object with these properties:

```typescript
async play({ canvasElement, args, step }) {
  // canvasElement: The component's root DOM node
  const canvas = within(canvasElement);

  // args: The story's args object (props)
  console.log(args.buttonLabel);

  // step: Group related actions for better debugging
  await step('Fill out form', async () => {
    await userEvent.type(canvas.getByLabelText('Email'), 'test@example.com');
  });

  await step('Submit form', async () => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
  });
}
```

## Testing Library Utilities

Storybook's `@storybook/test` package includes all Testing Library methods:

### Queries

```typescript
// Recommended queries (by priority)
canvas.getByRole('button', { name: 'Submit' });
canvas.getByLabelText('Email');
canvas.getByPlaceholderText('Search...');
canvas.getByText('Welcome back!');
canvas.getByTestId('custom-element');

// Async queries (wait for element to appear)
await canvas.findByText('Loading complete');
```

### User Events

```typescript
// Type into inputs
await userEvent.type(input, 'Hello world');

// Click elements
await userEvent.click(button);

// Select from dropdown
await userEvent.selectOptions(select, 'option-value');

// Hover
await userEvent.hover(element);

// Keyboard navigation
await userEvent.keyboard('{Tab}{Enter}');
```

### Assertions

```typescript
// Visibility
await expect(element).toBeVisible();
await expect(element).toBeInTheDocument();

// Text content
await expect(element).toHaveTextContent('Expected text');

// Attributes
await expect(input).toHaveValue('typed value');
await expect(button).toBeDisabled();

// Classes
await expect(div).toHaveClass('active');
```

## The Interactions Panel

When you open these stories in Storybook, the **Interactions** panel at the bottom shows:

- **Step-by-step playback** - See each action (type, click, etc.) as it executes
- **Debugging controls** - Rewind, fast-forward, or pause at any step
- **Assertion results** - Green checkmarks for passing tests, red X for failures
- **Visual highlighting** - Elements flash when interacted with

## CI/CD Integration

Run interaction tests in your build pipeline using the **Storybook Test Runner**:

```bash
npm install @storybook/test-runner --save-dev
```

Add to package.json:

```json
{
  "scripts": {
    "test-storybook": "test-storybook"
  }
}
```

Run in CI:

```bash
# Build Storybook first
npm run build-storybook

# Run tests against the built Storybook
npm run test-storybook
```

The test runner uses Playwright to execute all `play` functions in a headless browser.

## Why Use Play Functions?

- **Visual Debugging** - See exactly where a test fails in the browser, not just terminal output
- **Living Documentation** - New developers watch the play function run to understand component usage
- **Catch Regressions** - Automated tests prevent UI bugs from reaching production
- **No Test File Duplication** - Stories serve as both documentation and tests
- **Designer QA** - Non-technical stakeholders can verify component behavior visually

## Best Practices

1. **Use `step()` for complex flows** - Groups actions for better debugging
2. **Prefer semantic queries** - `getByRole` and `getByLabelText` over `getByTestId`
3. **Test user intent, not implementation** - Focus on what users see and do
4. **Combine with MSW** - Test real data flows, not mock props
5. **Keep play functions focused** - One user journey per story
6. **Add descriptive story names** - `FilledForm`, `SearchSequence` convey the test scenario
