# Gemini Context & Memory

## Project Identity
- **Name:** Beautiful Things
- **Type:** VueJS Component Library
- **Core Focus:** High performance using Vue **Vapor Mode**.

## Technology Stack
- **Framework:** VueJS (Vapor Mode)
- **Language:** TypeScript
- **API Style:** Composition API (`<script setup>`)
- **Styling Engine:** UnoCSS

## Design Philosophy & Mandates

### Component Architecture
1.  **Vapor Mode First:** All components must be designed for and compatible with Vue Vapor mode.
2.  **TypeScript Only:** Strict typing is required.
3.  **Composition API:** exclusively use `<script setup>`.

### Styling Strategy (UnoCSS)
The library follows a "Semantic Internal Aliases" approach over raw utility classes to ensure maintainability and theming capabilities.

#### 1. Abstraction Layers
-   **Theme:** Source of truth mapped to CSS variables (e.g., `colors: { primary: 'var(--bt-primary)' }`).
-   **Shortcuts:** Semantic aliases for components (e.g., `bt-btn` expands to `px-4 py-2 rounded...`).
-   **Prefixing:** All utilities and shortcuts must be prefixed (default: `bt-` or similar) to prevent conflicts with consumer applications.

#### 2. Delivery Mechanism
-   Styles are delivered via an exported **UnoCSS Preset** (`presetBeautifulThings`).
-   Do **not** rely on global stylesheets.
-   **Preflights:** Use preflights to inject the default CSS variables (theme values).

#### 3. Integration Guidelines
-   **Content Pipeline:** Consumers must add the library's path to their `content.pipeline` in `uno.config.ts` to allow UnoCSS to scan compiled JS files.
-   **Safelisting:** Dynamic classes (e.g., `p-${size}`) must be explicitly safelisted in the preset configuration.

## Development Constraints
-   **Unstyled by Default:** Components should offer a "headless" feel or easy override capabilities, defaulting to the provided UnoCSS preset for structure/theme.
-   **Wind4 Compatibility:** Assume the consumer uses the Wind4 preset as a baseline for utility classes.
