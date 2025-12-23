# Storybook Best Practices

This page documents what we learn about properly setting up Storybook. Every time we learn something new about Storybook, that information should be added here.

## Story Documentation Requirements

All stories must provide clear context to users about what they're viewing:

### 1. Control Tab Descriptions ✅

**All Control Tabs for a given component need to include:**

- A description of what the story is testing
- Guidance on which controls the user should use to test this tab further
- Clear explanations of what each control does

**Implementation:** Use visual banners above each story and detailed `argTypes` descriptions.

### 2. Three Layers of Documentation

Stories should have documentation in **three places**:

#### Layer 1: Visual Story Banners (Canvas/Controls Tab)

- **Visible immediately** when viewing a story in Canvas or Controls tab
- Shows above the component render
- Provides instant context about what the story demonstrates
- Uses color-coded banners (blue for data formats, green for features, etc.)



## Best Practices Summary

### ✅ DO:

- **Always provide visual banners** using global decorators for consistency across all stories
- **Add detailed argTypes** with descriptions, type info, and defaults
- **Write comprehensive Docs tab content** with "What to look for" and "Try" sections
- **Use color coding** for banners (blue for data, green for features, yellow for states, purple for advanced)
- **Keep banner text concise** (1-2 sentences) but informative
- **Include emojis** in banners for visual scanning (📘 📄 ⚠️ ♿ etc.)
- **Test all three documentation layers** to ensure users always have context

### ❌ DON'T:

- Don't leave stories without any description
- Make sure all control tabs have descriptions which describe WHAT they're testing and which "controls" the user should use to further test.
- Don't duplicate banners when using global decorators (they apply automatically)
- Don't add manual render functions with banners if using global decorators - add entries to the descriptions object instead
- Don't write vague control descriptions like "Table data" - be specific
- Don't assume users know what they're looking at - always provide context
- Don't forget to document edge cases and error states
- Don't wrap the banner and `<story />` in any container div - this constrains component width
- Don't add wrapper divs for dark mode or other features - they will break the layout
- Don't use `viewport: { defaultViewport: '...' }` in story parameters - it persists across all stories

## Implementation Checklist

When creating stories for a new component:

- [ ] Set up global decorator with story name → description mapping
- [ ] Add detailed argTypes for all props (description + table metadata)
- [ ] Write Docs tab content for each story (What to look for / Try sections)
- [ ] Add component-level documentation in meta.parameters.docs.description.component
- [ ] Test banner visibility in Canvas tab
- [ ] Test control descriptions in Controls tab
- [ ] Test comprehensive docs in Docs tab
- [ ] Verify all stories have unique, helpful descriptions

## Reference Example

See `src/components/table/BtTable.stories.ts` for a complete implementation demonstrating all three documentation layers across 25+ stories.
