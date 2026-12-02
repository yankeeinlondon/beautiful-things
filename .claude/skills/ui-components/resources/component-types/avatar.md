---
component: avatar
# Reuses the shared research method with component-specific scope and questions.
research-focus:
    - "Distinguish a single identity avatar, avatar group, presence/status indicator, and interactive profile trigger. What belongs to identity presentation versus image upload/editing or account-management flows, and when is a plain image or icon sufficient?"
    - "How should image loading, broken or missing sources, source changes during loading, and fallback priority behave? Investigate stable dimensions, layout shift, caching, responsive/high-density images, lazy loading, SSR/hydration, and avoiding stale images when an identity changes."
    - "When should an avatar have alternative text, an accessible name on its enclosing control, or be decorative beside a visible name? How should status, verification, unavailable images, and group overflow be communicated without duplicate announcements or color-only meaning?"
    - "How should initials or generated fallbacks handle international names, non-Latin scripts, grapheme clusters, single names, missing names, locale, and RTL? What deterministic color/shape and contrast choices preserve readability without implying unsupported personal attributes?"
    - "What API should separate identity, image source, fallback content, size/shape, visual variants, status, and events? Investigate custom rendering, cropping/object position, image-error handling, and what styling or semantics remain the consumer's responsibility."
    - "For avatar groups and interactive avatars, how should ordering, overlap, maximum visible count, overflow access, keyboard focus, tooltips, and touch targets work? Distinguish decorative stacks from actionable people lists and examine small sizes, zoom, forced colors, and long names."
    - "What privacy and trust boundaries arise from external image URLs, remote fallback services, identifying information in alt text or initials, and user-supplied image content? Identify component defaults versus application responsibilities and support claims with evidence."
$schema:
    component: string(required; eager)
    research-focus: string[]
    libraries: string[](required; eager)
    vue-libraries: string[](required) -> confirmed Vue implementations as Markdown links to component documentation
    react-libraries: string[](required) -> confirmed React implementations as Markdown links to component documentation
sequence:
    - { name: "Behavioral baseline", stage: baseline }
    - { name: "Vue implementation evidence", stage: evidence, ecosystem: Vue, inventory: vue-libraries, research: "../top-vue-libraries.md" }
    - { name: "React implementation evidence", stage: evidence, ecosystem: React, inventory: react-libraries, research: "../top-react-libraries.md" }
    - { name: "Synthesis and acceptance criteria", stage: synthesis }
# Missing/unreadable research files must fail rather than become empty inventories.
libraries: "{{ seq.research ? frontmatter(seq.research, 'libraries') : [] }}"
vue-libraries: []
react-libraries: []
start:
    - when: "seq.stage == 'evidence' && is_empty(libraries)"
      then:
          - error: "No candidate libraries loaded from {{ seq.research }}; repair the research input before continuing."
    - info: "Starting {{ seq.name }} for {{ component }} components"
success:
    - info: "Completed {{ seq.name }} for {{ component }} components"
agent: codex
model: gpt-6.1-sol
prompt: |-
    ::file ../component-research.md
---
