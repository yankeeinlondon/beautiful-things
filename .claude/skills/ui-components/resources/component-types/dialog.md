---
component: dialog
# Reuses the shared research method with component-specific scope and questions.
research-focus:
    - "Distinguish modal and non-modal dialogs, alert dialogs, confirmations, drawers/sheets, and popovers. When is each appropriate, and when should navigation or inline content replace an overlay? Evaluate native dialog and custom overlay approaches without assuming one interaction contract fits all variants."
    - "What accessible name/description, initial focus, keyboard navigation, focus containment, background inertness, and focus restoration are appropriate for each variant? Investigate long or structured content, destructive actions, absent or removed triggers, and screen-reader behavior."
    - "How should Escape, backdrop/outside interaction, explicit close controls, close requests, and controlled open state interact? Distinguish dismissal from confirming an action; examine unsaved changes, async submissions, validation errors, loading/failure states, and prevention of duplicate actions."
    - "How should nested dialogs and dialogs containing menus, comboboxes, tooltips, or other portalled overlays coordinate focus, dismissal, stacking, and background interaction? Inspect top-layer versus z-index behavior and pointer events that begin inside and end outside."
    - "How should body scroll locking, internal scroll regions, sticky actions, viewport resizing, mobile virtual keyboards, safe areas, zoom, and responsive layouts behave? Examine preserving scroll position, long content, and keeping focused controls and close actions visible."
    - "What lifecycle and composition API should govern portals, mount/unmount, retained form state, SSR/hydration, animations and reduced motion, transition interruption, and cleanup on route change or unexpected unmount? Distinguish visual completion from semantic open/closed state."
    - "Which guarantees come from the primitive and which depend on consumer composition, labels, custom controls, or form wiring? Record actual browser/assistive-technology evidence separately from documented accessibility claims and define observable checks for both modal and non-modal use."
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
