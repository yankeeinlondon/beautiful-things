# MSW network mocking

Use MSW 2 with `msw-storybook-addon` to intercept the component's real HTTP calls. It works with Vue and React. Use `http`/`HttpResponse`; old MSW `rest`/`ctx` examples target v1.

## Setup

```sh
pnpm add -D msw@^2 msw-storybook-addon
pnpm exec msw init public --save
```

Serve the generated worker through `staticDirs: ['../public']` in `main.ts` (merge with existing entries). Keep the worker current when updating MSW. Register a loader in preview; the deprecated `mswDecorator` is unnecessary, and this integration does not need a manager addon entry.

```ts
// .storybook/preview.ts
import type { Preview } from '@storybook/vue3-vite';
import { initialize, mswLoader } from 'msw-storybook-addon';

initialize({ onUnhandledRequest: 'warn' });
const preview: Preview = { loaders: [mswLoader] };
export default preview;
```

Keep unexpected API requests visible. If static assets cause warnings, filter those paths specifically rather than bypassing every unhandled request. Worker scope and URL matter on subpath deployments: verify `mockServiceWorker.js` resolves at the deployed location, and configure `serviceWorker.url` if necessary.

## Deterministic story states

Assumes `ProductList.vue` fetches `/api/products` and renders the returned array.

```ts
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { delay, http, HttpResponse } from 'msw';
import ProductList from './ProductList.vue';

const meta = { component: ProductList } satisfies Meta<typeof ProductList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Populated: Story = {
  parameters: {
    msw: { handlers: {
      products: http.get('/api/products', () => HttpResponse.json([
        { id: 1, name: 'Mechanical keyboard' },
      ])),
    } },
  },
};
export const Empty: Story = {
  parameters: {
    msw: { handlers: {
      products: http.get('/api/products', () => HttpResponse.json([])),
    } },
  },
};
export const ErrorState: Story = {
  parameters: {
    msw: { handlers: {
      products: http.get('/api/products', () => new HttpResponse(null, { status: 500 })),
    } },
  },
};
export const Loading: Story = {
  parameters: {
    msw: { handlers: {
      products: http.get('/api/products', async () => {
        await delay('infinite');
        return HttpResponse.json([]);
      }),
    } },
  },
};
```

Named handler groups merge across preview/meta/story parameters: override a group at story level, or set it to `null` to disable an inherited group. Arrays are useful for local handlers but do not provide the same named-group inheritance. Reset stateful fixtures and query caches per story so cached responses do not hide a mock change.

Match query parameters inside the handler with `new URL(request.url).searchParams`; do not put query strings in the route matcher. For external APIs, match the actual origin. Use `HttpResponse.error()` for a network failure and an explicit HTTP status for a server error. Keep response bodies consistent with the real API schema.

Use fixed delays for a transition test and infinite delay only for a persistent loading scenario. Avoid random delay/data and module-level request counters in CI. Verify visible outcomes in `play`, including success, empty, and error rendering. The preview loader also runs in Vitest story tests when project annotations are applied; standalone Node tests need their own MSW server setup.

Sources: [MSW addon setup/inheritance](https://github.com/mswjs/msw-storybook-addon), [Storybook network mocking](https://storybook.js.org/docs/writing-stories/mocking-data-and-modules/mocking-network-requests), [MSW HTTP API](https://mswjs.io/docs/api/http).
