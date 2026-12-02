---
component: calendar date selection
# SPIKE: guidance-first distillation. The body below becomes the thinking guide.
# Run calendar-research.md first. Shared method: ../component-guidance-distill.md
research-file: .claude/skills/ui-components/resources/component-types/calendar-research.md
manifest-file: .claude/skills/ui-components/resources/component-types/calendar-distillation.json
use-cases-file: .claude/skills/ui-components/resources/component-types/calendar-use-cases.md
reader-check-file: .claude/skills/ui-components/resources/component-types/calendar-reader-check.md
coldread-tasks:
    - "You need a single-date calendar panel for a booking form. What is the smallest appropriate component, which decisions must you make, and which capabilities can you skip?"
    - "A user in Auckland picks 1 March and the server stores UTC. What value should the calendar emit, and what concrete test proves the chosen day never shifts?"
    - "A range must not include unavailable days, but one falls between the user's chosen start and end. What are the options, which does the guide lean toward, and why?"
    - "A keyboard user is focused on 31 January and moves to the next month. Where should focus go, and what must assistive technology announce?"
    - "Availability is fetched asynchronously per month. Write one concrete Given/When/Then test for a response that arrives after the user has already moved to another month."
    - "Which requirements hold no matter which variant you build, and which are your choice?"
$schema:
    component: string(required; eager)
    research-file: file(required; eager)
    manifest-file: string(required; eager)
    use-cases-file: string(required; eager)
    reader-check-file: string(required; eager)
    coldread-tasks: string[](required; eager)
# Each row picks its own provider and model.
agent: "{{ seq.agent }}"
model: "{{ seq.model }}"
sequence:
    - { name: "Write the guide and cases", stage: distill, agent: codex, model: gpt-6.1-sol }
    - { name: "Cold-reader check", stage: coldread, agent: claude, model: haiku }
    - { name: "Repair from the reader check", stage: repair, agent: codex, model: gpt-6.1-sol }
# The deterministic validator runs as the final step of calendar.yaml.
start:
    - info: "Starting {{ seq.name }} for {{ component }} ({{ seq.agent }} / {{ seq.model }})"
success:
    - info: "Completed {{ seq.name }} for {{ component }}"
prompt: |-
    ::file ../component-guidance-distill.md
---
