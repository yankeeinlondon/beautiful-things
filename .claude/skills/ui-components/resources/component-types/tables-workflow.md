---
component: tabular data
agent: codex
model: gpt-6.1-sol
refresh-research: false
research-file: .claude/skills/ui-components/resources/component-types/tables-research.md
guide-file: .claude/skills/ui-components/resources/component-types/tables.md
use-cases-file: .claude/skills/ui-components/resources/component-types/tables-use-cases.md
plan-file: .claude/skills/ui-components/resources/component-types/tables-distillation.json
review-file: .claude/skills/ui-components/resources/component-types/tables-review.md
$schema:
    component: string(required; eager)
    refresh-research: boolean(required; eager)
    research-file: file(required; eager)
    guide-file: string(required; eager)
    use-cases-file: string(required; eager)
    plan-file: string(required; eager)
    review-file: string(required; eager)
sequence:
    - name: "Refresh research"
      when: refresh-research
      shell: "claudine sequence .claude/skills/ui-components/resources/component-types/tables-research.md --codex"
      timeout: 2h
    - { name: "Extract decisions and coverage", stage: plan }
    - { name: "Write use cases and test fixtures", stage: cases }
    - { name: "Write the implementation guide", stage: guide }
    - { name: "Review and repair the references", stage: review }
    - name: "Validate artifact contracts"
      shell: "python3 .claude/skills/ui-components/scripts/validate-distillation.py {{ plan-file }}"
      timeout: 30s
---

::file ../component-distillation.md
