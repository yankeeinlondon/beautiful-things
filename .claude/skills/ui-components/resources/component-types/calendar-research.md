---
component: calendar date selection
# SPIKE: guidance-first research. Shared method: ../component-guidance-research.md
research-focus:
    - "Scope this research to calendar surfaces for viewing dates and selecting a single date, multiple dates, or a date range. Distinguish standalone calendars from the calendar panel inside a picker. Treat text/time inputs and popup orchestration as integration boundaries; appointment scheduling, event timelines, and resource planners are separate categories, not required calendar features."
    - "What value model represents a calendar date without confusing it with a time or instant? Investigate calendar systems, locale, week start, week numbering, month/year labels, leap dates, today in an explicit time zone, and conversions that could silently shift the chosen day."
    - "How should visible month, focused date, selected date(s), and today differ? Examine keyboard navigation, day and month/year traversal, focus preservation across views, accessible cell names and selected/unavailable states, announcements, RTL, and pointer/touch interaction."
    - "How should minimum/maximum dates, unavailable or disabled days, read-only state, outside-month days, and async availability constrain navigation and selection? Distinguish dates that are unselectable from dates that are unfocusable and test boundaries, changing constraints, and empty selectable ranges."
    - "For range and multiple selection, define anchor, draft/preview, committed value, inclusive endpoints, restart/cancel, reversed selection, and incomplete ranges. How should selection cross unavailable dates or months, and how are constraints and errors communicated without relying on hover or color?"
    - "How should one or multiple visible months, month/year chooser views, responsive layouts, localized labels, density, and custom day content preserve usability? Examine long labels, zoom, high contrast, reduced motion, and accessible distinctions for today, selection, and availability."
    - "What controlled state, events, date adapters/dependencies, slot/render contracts, and SSR/hydration rules support reuse? Examine deterministic locale/time-zone rendering, async availability races, expensive per-day predicates, and handoff to a date picker without duplicating state ownership."
$schema:
    component: string(required; eager)
    research-focus: string[]
    vue-candidates: string[](required; eager)
    react-candidates: string[](required; eager)
    react-max: number(required; eager)
    libraries: string[](required; eager)
    manifest-file: string(required; eager)
    guide-file: string(required; eager)
    use-cases-file: string(required; eager)
    vue-libraries: string[](required) -> confirmed Vue implementations as Markdown links to component documentation
    react-libraries: string[](required) -> confirmed React implementations as Markdown links to component documentation
# Each row picks its own provider and model.
agent: "{{ seq.agent }}"
model: "{{ seq.model }}"
sequence:
    - { name: "Candidate triage", stage: triage, agent: claude, model: haiku }
    - { name: "Decision-point baseline", stage: baseline, agent: codex, model: gpt-6.1-sol }
    - { name: "Vue implementation evidence", stage: evidence, ecosystem: Vue, inventory: vue-libraries, research: "../top-vue-libraries.md", agent: codex, model: gpt-6.1-sol }
    - { name: "React implementation evidence", stage: evidence, ecosystem: React, inventory: react-libraries, research: "../top-react-libraries.md", agent: codex, model: gpt-6.1-sol }
    - { name: "Synthesis and decision map", stage: synthesis, agent: codex, model: gpt-6.1-sol }
# Missing/unreadable research files must fail rather than become empty inventories.
vue-candidates: "{{ frontmatter('../top-vue-libraries.md', 'libraries') }}"
react-candidates: "{{ frontmatter('../top-react-libraries.md', 'libraries') }}"
libraries: "{{ seq.research ? frontmatter(seq.research, 'libraries') : [] }}"
react-max: 4
manifest-file: .claude/skills/ui-components/resources/component-types/calendar-distillation.json
guide-file: .claude/skills/ui-components/resources/component-types/calendar.md
use-cases-file: .claude/skills/ui-components/resources/component-types/calendar-use-cases.md
vue-libraries: []
react-libraries: []
start:
    - when: "seq.stage == 'evidence' && is_empty(libraries)"
      then:
          - error: "No candidate libraries loaded from {{ seq.research }}; repair the research input before continuing."
    - info: "Starting {{ seq.name }} for {{ component }} components ({{ seq.agent }} / {{ seq.model }})"
success:
    - info: "Completed {{ seq.name }} for {{ component }} components"
prompt: |-
    ::file ../component-guidance-research.md
---
