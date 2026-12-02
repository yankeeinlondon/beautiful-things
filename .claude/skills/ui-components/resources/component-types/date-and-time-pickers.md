---
component: date, time, and datetime picker
# Reuses the shared research method with component-specific scope and questions.
research-focus:
    - "Distinguish date-only, time-only, local datetime, zoned datetime/instant, and range pickers. Compare native input controls, free-text or segmented fields, select/spinbutton approaches, and popup pickers. Treat the calendar grid as a collaborating component covered by calendar research; focus here on field entry, validation, popup orchestration, time selection, and value contracts."
    - "Which typed values represent a date, local time, local datetime, instant, or time plus zone? Investigate serialization, date adapters, precision, seconds/fractions, 12/24-hour cycles, locale/calendar systems, and explicit zone conversion. Examine daylight-saving gaps and repeated times without silently assuming a universal disambiguation policy."
    - "How should raw text, partially entered or invalid segments, draft picker values, and committed values coexist? Examine strict versus lenient parsing, ambiguous numeric formats, paste, keyboard editing, IME, clearing, defaults, blur, Enter/Escape, and whether opening or navigating a popup changes the submitted value."
    - "How should labels, descriptions, errors, required/read-only/disabled states, segmented spinbuttons, toggle buttons, calendar/time popups, and focus restoration be exposed? Investigate keyboard and screen-reader interaction, touch and virtual keyboards, and whether popup behavior is modal or non-modal in each presentation."
    - "How should minimum/maximum values, unavailable dates/times, step intervals, business rules, and cross-field/range constraints validate typed and picked values consistently? Examine incomplete ranges, end-before-start, overnight times, changing time zones, async rules, and error timing without coercing input unexpectedly."
    - "What explicit apply/cancel, auto-commit, clear, today/now shortcuts, and form submission/reset semantics are appropriate for each picker type? Examine controlled state, change versus commit events, async form saves, and the difference between displayed locale formatting and submitted machine-readable values."
    - "How should responsive desktop popovers and mobile dialogs, popup positioning, scrolling, localized long formats, RTL, zoom, and reduced motion behave? Check that changing presentation preserves drafts, selection, focus, and access to actions."
    - "What SSR/hydration, client/server locale and time-zone consistency, dependency/adapter costs, and calendar integration contracts matter? Record per-type support, package/edition/license boundaries, native browser differences, and measured versus claimed performance instead of treating a DatePicker name as proof of time or zoned-datetime support."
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
