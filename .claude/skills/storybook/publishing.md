# Publishing Storybook as a Static Site

Publishing Storybook transforms your local development environment into a high-performance, searchable internal documentation site. Storybook compiles to static HTML, CSS, and JS files that can be hosted anywhere.

## Building the Static Site

Storybook provides a built-in CLI command to generate the static build:

```bash
# Add to package.json if not present
"scripts": {
  "build-storybook": "storybook build"
}

# Run the build
npm run build-storybook
```

By default, output goes to `storybook-static` directory.

### Custom Output Directory

```bash
storybook build -o custom-output-folder
```

### Build Options

```bash
# Build with custom config directory
storybook build -c .custom-storybook

# Disable telemetry
storybook build --disable-telemetry

# Quiet output
storybook build --quiet

# Preview the built Storybook locally
npx http-server storybook-static
```

## Deployment Options

### Option A: Chromatic (Official)

Created by Storybook maintainers, Chromatic handles **Visual Regression Testing** and provides permanent URLs for every branch.

#### Setup

1. Sign up at [chromatic.com](https://www.chromatic.com)
2. Install package:

```bash
npm install --save-dev chromatic
```

3. Deploy:

```bash
npx chromatic --project-token=<your-token>
```

#### Features

- **Visual Regression Testing** - Automatically detects UI changes
- **Branch Previews** - Every PR gets a unique URL
- **Review Workflow** - Approve/reject visual changes in UI
- **Snapshot History** - Track component evolution over time
- **Fast Builds** - Only rebuilds changed components

#### CI/CD Integration

```yaml
# .github/workflows/chromatic.yml
name: Chromatic

on: push

jobs:
  chromatic:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx chromatic --project-token=${{ secrets.CHROMATIC_TOKEN }}
```

### Option B: Vercel

Free hosting with automatic deployments from GitHub.

#### Setup

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Configure `vercel.json`:

```json
{
  "buildCommand": "npm run build-storybook",
  "outputDirectory": "storybook-static",
  "installCommand": "npm install"
}
```

3. Deploy:

```bash
vercel --prod
```

#### GitHub Integration

1. Connect repo at [vercel.com](https://vercel.com)
2. Set build command: `npm run build-storybook`
3. Set output directory: `storybook-static`
4. Deploy automatically on push to main

### Option C: Netlify

Similar to Vercel with built-in form handling and serverless functions.

#### Setup

1. Create `netlify.toml`:

```toml
[build]
  command = "npm run build-storybook"
  publish = "storybook-static"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. Deploy via CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### GitHub Integration

Connect repo at [netlify.com](https://netlify.com) and configure build settings.

### Option D: GitHub Pages

Free hosting directly from your repository.

#### GitHub Actions Workflow

```yaml
# .github/workflows/storybook.yml
name: Deploy Storybook

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build-storybook
      - uses: actions/upload-pages-artifact@v3
        with:
          path: storybook-static
      - uses: actions/deploy-pages@v4
```

#### Manual Deployment

```bash
# Build Storybook
npm run build-storybook

# Deploy to gh-pages branch
npx gh-pages -d storybook-static
```

### Option E: AWS S3 + CloudFront

Enterprise option with CDN and custom domain support.

```bash
# Build Storybook
npm run build-storybook

# Upload to S3
aws s3 sync storybook-static s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Advanced Features

### Storybook Composition (Micro-Frontends)

Combine multiple Storybooks from different teams/repos into one master Storybook.

```typescript
// .storybook/main.ts
export default {
  refs: {
    'design-system': {
      title: 'Core Design System',
      url: 'https://design-system.yourcompany.com',
    },
    'marketing': {
      title: 'Marketing Components',
      url: 'https://marketing-storybook.yourcompany.com',
    },
  },
};
```

Users can browse components from different repositories in a single sidebar.

### Custom Base Path

If Storybook is hosted at a subpath (e.g., `yoursite.com/storybook`):

```bash
storybook build --base-path=/storybook
```

Or in `main.ts`:

```typescript
export default {
  baseDir: '/storybook',
};
```

### Authentication

Protect your published Storybook:

#### Vercel Password Protection

```json
{
  "build": {
    "env": {
      "VERCEL_PASSWORD_PROTECTION": "true"
    }
  }
}
```

Set password in Vercel dashboard.

#### Netlify Password Protection

Available on Pro/Business plans via dashboard settings.

#### Basic Auth via Nginx

```nginx
location /storybook {
  auth_basic "Restricted";
  auth_basic_user_file /etc/nginx/.htpasswd;
  root /var/www/storybook-static;
  try_files $uri $uri/ /index.html;
}
```

#### Chromatic Private Mode

Available on paid plans - requires login to view.

### Performance Optimization

#### Enable Static Build Optimization

```typescript
// .storybook/main.ts
export default {
  features: {
    storyStoreV7: true, // Modern story indexing
    buildStoriesJson: true, // Generate stories.json for better caching
  },
};
```

#### Preload Manager Entries

```typescript
export default {
  managerHead: (head) => `
    ${head}
    <link rel="preload" href="/fonts/custom-font.woff2" as="font" crossorigin>
  `,
};
```

#### Enable Webpack 5 Optimizations

```typescript
export default {
  core: {
    builder: '@storybook/builder-vite', // Use Vite instead of Webpack
  },
};
```

## Why Publish?

- **Cross-functional Collaboration** - Designers and PMs review components without running code
- **Design Handoff** - Developers copy auto-generated code snippets
- **Visual History** - Track component evolution over time
- **Onboarding** - New team members browse components before coding
- **QA Testing** - Test edge cases using mocked data in production-like environment
- **Stakeholder Demos** - Show progress without deploying full application

## Best Practices

1. **Automate deployments** - Deploy on every merge to main
2. **Use branch previews** - Deploy PR previews for review
3. **Enable authentication** - Protect internal component libraries
4. **Set up CDN** - Use CloudFront, Vercel, or Netlify for fast global access
5. **Monitor analytics** - Track which components are viewed most
6. **Version control** - Tag releases and maintain version history
7. **Custom domain** - Use `components.yourcompany.com` for discoverability

## Deployment Comparison

| Platform | Cost | Visual Regression | Auth | CDN | Custom Domain |
|----------|------|-------------------|------|-----|---------------|
| **Chromatic** | Free tier, then $149+/mo | ✅ Built-in | ✅ Pro plan | ✅ | ✅ |
| **Vercel** | Free tier, then usage-based | ❌ (use Chromatic) | ✅ | ✅ | ✅ |
| **Netlify** | Free tier, then $19+/mo | ❌ | ✅ Pro plan | ✅ | ✅ |
| **GitHub Pages** | Free | ❌ | ❌ | ✅ | ✅ |
| **AWS S3** | Usage-based (~$5/mo) | ❌ | ✅ Custom | ✅ CloudFront | ✅ |

## Resources

- [Chromatic Docs](https://www.chromatic.com/docs)
- [Vercel Deployment](https://vercel.com/docs)
- [Netlify Deployment](https://docs.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [Storybook Composition](https://storybook.js.org/docs/sharing/storybook-composition)
