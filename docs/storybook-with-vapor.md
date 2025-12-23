# Storybook and Vue Vapor Mode

Storybook can be used with Vue Vapor components, but it requires specific configuration because Vapor mode is a relatively new and distinct rendering paradigm in the Vue ecosystem. Storybook's official Vue framework support is primarily built around Vue 3's standard VDOM (Virtual DOM) mode, so you will need to ensure proper interoperability. 

## Key Considerations

- **Storybook Version:** Use the latest version of Storybook (v10+) for the best Vue 3 support, which includes integration with Vue's official language tools (Volar) and improved prop controls/documentation.
- **Vapor Mode Definition:** Vue Vapor components are denoted by the <script setup vapor> syntax in a Single-File Component (SFC) and are compiled into direct DOM updates, bypassing the VDOM.
- **Interoperability:** If your main application runs in standard VDOM mode but uses some Vapor components (or vice-versa), you need the vaporInteropPlugin to ensure events, refs, and parent/child hierarchies function correctly. Storybook effectively runs a standard Vue application to render your components in isolation, so you'll need this plugin to mount Vapor components within the Storybook environment.
- **Build Tooling:** Storybook works well with Vite for Vue projects. The setup typically involves installing the necessary builder and ensuring your build configuration (Vite, Babel, TypeScript) is consistent across both your app and Storybook. 

## Setup Steps

- Initialize Vue Project with Vapor Support:
    - Start a new Vue project using a modern build tool like Vite.
    - Install the appropriate version of Vue that includes Vapor mode (e.g., pnpm add vue@3.6.0-alpha.2 or later once stable).
- Install and Configure Storybook:
    - Run npx storybook@latest init in your project root. Storybook will attempt to automatically detect your Vue 3/Vite setup and install the necessary packages.
    - Verify your .storybook/main.js (or .ts) is configured for the correct framework, for example:

```js
import { StorybookConfig } from '@storybook/vue3-vite'; // or other framework package

const config: StorybookConfig = {
  // ... other settings
  framework: {
    name: '@storybook/vue3-vite', // Example framework
    options: {},
  },
  // ... other settings
};

export default config;
```

## Integrate the Interop Plugin (if needed):

- In your Storybook `preview.js` or a setup file, you may need to configure the vaporInteropPlugin if you mix VDOM and Vapor components within the Storybook rendering environment. The specifics of this configuration will depend on the final stable Vue 3.6 release and Storybook's official support updates.
- **Write Stories:**
    - Create your Vapor components using <script setup vapor lang="ts">.
    - Write stories for these components as you would with standard Vue components. Storybook should be able to render them correctly once the build process understands the vapor keyword and the interop plugin is in place. 

For the most up-to-date and detailed instructions, refer to the official Storybook documentation for Vue and monitor discussions in the Storybook GitHub discussions regarding Vapor mode compatibility. 
