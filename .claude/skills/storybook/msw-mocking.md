# MSW API Mocking

Mock Service Worker (MSW) intercepts network requests at the browser level, allowing components to behave as if talking to a real backend without needing a server. This is the standard approach for mocking API calls in Storybook.

## Installation & Setup

Install the required packages:

```bash
npm install msw msw-storybook-addon --save-dev
```

Initialize MSW in your public folder:

```bash
npx msw init public/
```

This creates `public/mockServiceWorker.js` which handles interception.

## Global Configuration

Enable the addon and initialize the worker.

### .storybook/preview.ts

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
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
  },
  // Provide the MSW loader globally
  loaders: [mswLoader],
};

export default preview;
```

## Usage in Stories

Define specific API responses for different states. Test **Loading**, **Success**, and **Error** states without changing backend code.

### React Example: User Profile Card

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

export const NotFound: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/user', () => {
          return new HttpResponse(null, { status: 404 });
        }),
      ],
    },
  },
};
```

### Vue 3 Example: Product List

MSW parameters work identically in Vue stories.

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
          await delay('infinite'); // Forces component to stay in loading state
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
            { id: 1, name: 'Mechanical Keyboard', price: 89.99 },
            { id: 2, name: 'Wireless Mouse', price: 49.99 },
          ]);
        }),
      ],
    },
  },
};

export const EmptyState: StoryObj<typeof ProductList> = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/products', () => {
          return HttpResponse.json([]);
        }),
      ],
    },
  },
};
```

## HTTP Methods

MSW supports all HTTP methods:

```typescript
import { http, HttpResponse } from 'msw';

// GET
http.get('/api/users', () => HttpResponse.json([...]));

// POST
http.post('/api/users', async ({ request }) => {
  const body = await request.json();
  return HttpResponse.json({ id: 123, ...body });
});

// PUT
http.put('/api/users/:id', ({ params }) => {
  return HttpResponse.json({ id: params.id, updated: true });
});

// DELETE
http.delete('/api/users/:id', () => {
  return new HttpResponse(null, { status: 204 });
});

// PATCH
http.patch('/api/users/:id', () => HttpResponse.json({ patched: true }));
```

## Request Matching

### Path Parameters

```typescript
http.get('/api/users/:userId/posts/:postId', ({ params }) => {
  return HttpResponse.json({
    userId: params.userId,
    postId: params.postId,
  });
});
```

### Query Parameters

```typescript
http.get('/api/search', ({ request }) => {
  const url = new URL(request.url);
  const query = url.searchParams.get('q');
  return HttpResponse.json({ results: `Results for ${query}` });
});
```

### Request Body

```typescript
http.post('/api/login', async ({ request }) => {
  const { username, password } = await request.json();

  if (username === 'admin' && password === 'secret') {
    return HttpResponse.json({ token: 'abc123' });
  }

  return new HttpResponse(null, { status: 401 });
});
```

### Headers

```typescript
http.get('/api/protected', ({ request }) => {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new HttpResponse(null, { status: 401 });
  }

  return HttpResponse.json({ data: 'Protected data' });
});
```

## Response Customization

### Custom Headers

```typescript
http.get('/api/data', () => {
  return HttpResponse.json(
    { data: 'value' },
    {
      headers: {
        'X-Custom-Header': 'custom-value',
        'Cache-Control': 'no-cache',
      },
    }
  );
});
```

### Network Delays

Simulate slow connections or loading states:

```typescript
import { http, HttpResponse, delay } from 'msw';

// Fixed delay (milliseconds)
http.get('/api/slow', async () => {
  await delay(2000); // 2 second delay
  return HttpResponse.json({ data: 'Slow response' });
});

// Realistic delay (random range)
http.get('/api/realistic', async () => {
  await delay(); // Random delay between 200-500ms
  return HttpResponse.json({ data: 'Realistic timing' });
});

// Infinite delay (for testing loading states)
http.get('/api/infinite', async () => {
  await delay('infinite');
  return HttpResponse.json({}); // Never resolves
});
```

### Response Status Codes

```typescript
// Success
http.get('/api/data', () => HttpResponse.json({ ok: true }));

// Created
http.post('/api/data', () => HttpResponse.json({ id: 1 }, { status: 201 }));

// No Content
http.delete('/api/data', () => new HttpResponse(null, { status: 204 }));

// Bad Request
http.post('/api/data', () => HttpResponse.json({ error: 'Invalid' }, { status: 400 }));

// Unauthorized
http.get('/api/protected', () => new HttpResponse(null, { status: 401 }));

// Forbidden
http.get('/api/admin', () => new HttpResponse(null, { status: 403 }));

// Not Found
http.get('/api/missing', () => new HttpResponse(null, { status: 404 }));

// Server Error
http.get('/api/broken', () => new HttpResponse(null, { status: 500 }));
```

## Edge Cases and Testing Scenarios

### Paginated Data

```typescript
http.get('/api/posts', ({ request }) => {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1');
  const limit = parseInt(url.searchParams.get('limit') || '10');

  const allPosts = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: `Post ${i + 1}`,
  }));

  const start = (page - 1) * limit;
  const end = start + limit;

  return HttpResponse.json({
    data: allPosts.slice(start, end),
    page,
    totalPages: Math.ceil(allPosts.length / limit),
  });
});
```

### Conditional Responses

```typescript
let requestCount = 0;

http.get('/api/flaky', () => {
  requestCount++;

  // First request succeeds, second fails
  if (requestCount % 2 === 0) {
    return new HttpResponse(null, { status: 500 });
  }

  return HttpResponse.json({ success: true });
});
```

### GraphQL Mocking

```typescript
import { graphql, HttpResponse } from 'msw';

export const handlers = [
  graphql.query('GetUser', ({ query, variables }) => {
    return HttpResponse.json({
      data: {
        user: {
          id: variables.id,
          name: 'John Doe',
        },
      },
    });
  }),

  graphql.mutation('CreatePost', ({ variables }) => {
    return HttpResponse.json({
      data: {
        createPost: {
          id: '123',
          title: variables.title,
        },
      },
    });
  }),
];
```

## Key Benefits

- **No Mock Props** - Components use real `fetch` or `axios` logic, not `mockData` props
- **Interaction Testing** - Use Storybook's `play` function to verify MSW intercepted requests
- **Edge Case Verification** - Easily simulate 403 Forbidden, 404 Not Found, or slow 3G speeds
- **Network-Level Mocking** - Works with any HTTP library (fetch, axios, ky, etc.)
- **Reusable Handlers** - Define handlers once, reuse across stories and tests

## Best Practices

1. **Create handlers for each state** - Success, Error, Loading, Empty
2. **Use realistic data** - Mirror actual API response structure
3. **Test edge cases** - Network errors, timeouts, unexpected status codes
4. **Combine with play functions** - Verify request/response cycle
5. **Document expected behavior** - Use story names like `SuccessState`, `ErrorState`
6. **Share handlers** - Extract common handlers to a separate file for reuse

## Resources

- [MSW Official Docs](https://mswjs.io/)
- [MSW Storybook Addon](https://github.com/mswjs/msw-storybook-addon)
- [HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
