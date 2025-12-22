# Inspector & Debugging

The UnoCSS Inspector is a powerful web interface for debugging utility generation and understanding what CSS is being created.

## Accessing the Inspector

The Inspector is built into the Vite plugin and enabled by default in development.

1. Start your dev server: `npm run dev`
2. Navigate to: `http://localhost:5173/__unocss/`

Adjust the URL if using a different port or base path (e.g., `/my-app/__unocss/`).

## Inspector Views

### Overview (Virtual CSS)

Shows the entire generated CSS bundle in real-time. Perfect for verifying custom rules actually generate valid CSS.

**Use Case:**
```typescript
// Did this custom rule work?
rules: [
  [/^text-token-display$/, () => ({ 'font-size': '2rem' })],
]
```

Open the Overview tab and search for `text-token-display` to see the generated CSS.

### Module Inspection

Click any file in your project to see:

- **Included Classes** - Every string UnoCSS extracted from that file
- **Generated CSS** - CSS rules specific to that file
- **Matched vs. Unmatched** - Which strings triggered rules and which were ignored

**Use Case:**
```vue
<!-- Component.vue -->
<div class="flex items-center text-custom-blue">
  Content
</div>
```

If `text-custom-blue` isn't working, Module Inspection shows whether it was:
1. Extracted from the file
2. Matched by a rule
3. Generated into CSS

### REPL (Interactive Playground)

Type any class name and instantly see the CSS output based on your local `uno.config.ts`.

**Use Case:**
Test shortcuts before adding them to components:

```
Input: btn-primary
Output:
.btn-primary {
  display: inline-flex;
  align-items: center;
  /* ... */
}
```

Much faster than switching between code and browser.

### Analyzer

Reports on CSS health:

- **Utilities Usage Count** - How many times each class is used
- **Total Bundle Size** - Estimated weight of atomic CSS
- **Most Used Classes** - Identify common patterns for shortcuts

**Use Case:**
Find repeated patterns to convert into shortcuts:

```
flex items-center justify-center (used 47 times)
→ Create shortcut: 'flex-center': 'flex items-center justify-center'
```

## DevTools Overlay

Enable live class detection in browser DevTools:

**`src/main.ts`**
```typescript
import 'virtual:uno.css'

// Enable DevTools overlay (development only)
if (import.meta.env.DEV) {
  import('virtual:unocss-devtools')
}
```

This starts a `MutationObserver` that:
1. Watches for class changes in the DOM
2. Generates CSS for new classes on-the-fly
3. Injects styles into the page instantly

**Use Case:**
Experiment with utilities in Chrome DevTools without editing source files:

1. Open DevTools
2. Add `class="bg-orange-500"` to an element
3. UnoCSS generates and injects the CSS immediately
4. See the orange background appear

## Troubleshooting with Inspector

### Class Not Applying

**Problem:** `text-custom` class not working

**Debug Steps:**
1. Open Module Inspection for the file
2. Check if `text-custom` appears in "Included Classes"
3. If not included: UnoCSS didn't find it in your template (check syntax)
4. If included but not matched: No rule matches that pattern
5. If matched but wrong CSS: Check your rule definition

**Solution:**
```typescript
// Add custom rule
rules: [
  [/^text-custom$/, () => ({ color: '#custom' })],
]
```

### Shortcut Not Expanding

**Problem:** `btn-primary` not generating expected utilities

**Debug Steps:**
1. Open REPL
2. Type `btn-primary`
3. If no output: Check shortcut definition syntax
4. If wrong output: Check shortcut expansion

**Solution:**
```typescript
shortcuts: {
  'btn-primary': 'px-4 py-2 bg-blue-500 text-white', // Correct
  // Not: { 'btn-primary': '...' } // Wrong syntax for static shortcuts
}
```

### Dynamic Class Not Generated

**Problem:** `:class="'text-' + color"` not working

**Debug Steps:**
1. Open Module Inspection
2. Check if the literal string `text-` appears (it shouldn't)
3. UnoCSS sees the template literal, not the runtime value

**Solution 1: Safelist**
```typescript
safelist: [
  'text-red-500',
  'text-blue-500',
  'text-green-500',
]
```

**Solution 2: Static Mapping**
```typescript
const colorMap = {
  red: 'text-red-500',
  blue: 'text-blue-500',
}
```

### Inspector Not Loading

**Checklist:**
1. Ensure `UnoCSS()` plugin is in `vite.config.ts`
2. Ensure `import 'virtual:uno.css'` is in entry file
3. Check you're in development mode (`npm run dev`, not `npm run build`)
4. Try accessing `/__unocss` (no trailing slash) or `/__unocss/` (with slash)

## Advanced: Customizing Inspector

Disable the Inspector in development:

**`vite.config.ts`**
```typescript
import UnoCSS from 'unocss/vite'

export default defineConfig({
  plugins: [
    UnoCSS({
      inspector: false, // Disable inspector
    }),
  ],
})
```

## Production Builds

The Inspector is automatically disabled in production builds for security and performance. The `/__unocss/` route will return 404.

## Best Practices

1. **Use REPL First** - Test utilities before adding to components
2. **Check Module Inspection** - Debug why specific files aren't generating expected CSS
3. **Monitor Analyzer** - Find repeated patterns to convert into shortcuts
4. **Enable DevTools Overlay** - Experiment with classes without saving files
5. **Bookmark Inspector** - Add `/__unocss/` to your browser favorites for quick access

## Keyboard Shortcuts in Inspector

- **Ctrl/Cmd + F** - Search in Overview tab
- **Ctrl/Cmd + K** - Focus REPL input
- **Esc** - Clear REPL input

## Related

- [Setup Guide](./setup.md) - Configuration and installation
- [Custom Design Tokens](./custom-tokens.md) - Testing custom rules in REPL
