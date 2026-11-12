# Build and publish

Storybook produces a static manager and component preview. Building the site does not run the component test suite or publish anything.

```sh
pnpm build-storybook
# Default output: storybook-static/
# Optional output override:
pnpm exec storybook build --output-dir /tmp/beautiful-things-storybook
```

Preview over HTTP using the project's static server, then check a direct story link, Docs, fonts, images, and network mocks. Opening `index.html` as a local file is not a reliable deployment test.

## Hosting

Deploy the **whole output directory**, including `iframe.html`, `index.json`, assets, and the MSW worker if used. Configure the selected static host with `pnpm build-storybook` and output `storybook-static`. Use the repo's pnpm version/lockfile and a Node version satisfying its engine. Follow the host's current deployment and access-control docs rather than copying old action versions, plan prices, or unsupported password environment variables.

For hosting under a subpath, test both the manager and preview at that path. Use relative public asset references where appropriate, inspect the effective Vite `base`, and adjust it through supported Vite configuration only when required. `--base-path` and `baseDir` are not Storybook deployment options. Ensure the host serves real asset files and does not rewrite missing worker/JS requests to HTML.

## Visual testing with Chromatic

Chromatic can publish Storybook and compare visual snapshots. The `@chromatic-com/storybook` UI addon and the `chromatic` CLI serve different roles; an installed UI addon alone is not a deployment pipeline.

In a project choosing Chromatic:

```sh
pnpm add -D chromatic
# Run with CHROMATIC_PROJECT_TOKEN supplied through the CI secret environment
pnpm exec chromatic
```

Keep tokens in the CI secret store. Use representative deterministic states and review visual diffs intentionally; a passing play test does not imply a passing visual comparison. Check current service documentation for plan limits and authentication behavior instead of assuming features or prices.

## Composition

Link separately hosted Storybooks through `refs` in the main config:

```ts
refs: {
  'design-system': {
    title: 'Design system',
    url: 'https://components.example.com',
  },
},
```

Composition exposes another Storybook's index/stories; it does not install that library, import its components into consumers, or replace each site's access controls. Verify referenced sites are reachable from the deployed browser.

For this repository, validate with `pnpm test:story` and `pnpm build-storybook`, plus `pnpm test:browser` for Vapor/compiler changes. Publish only to the destination requested by the user.

Sources: [publishing](https://storybook.js.org/docs/sharing/publish-storybook), [CLI options](https://storybook.js.org/docs/api/cli-options), [composition](https://storybook.js.org/docs/sharing/storybook-composition), [Chromatic CLI](https://www.chromatic.com/docs/cli/).
