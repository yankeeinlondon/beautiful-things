<!-- Accordion-only trial overlay. Appended after the shared research prompt;
     applies to the research workspace, with two explicitly named deliverables. -->

## Accordion scenario and distillation trial

The inline target is the full research workspace. Keep its baseline, ecosystem
evidence, synthesis and inventories there. The current implementation guide lives
at {{ guide-file }} and the scenario/test reference at {{ use-cases-file }}, both
resolved relative to the research workspace. These two files are also authorized
outputs. Do not modify the shared research prompt or other components.

Use scenarios to connect a person's goal to observable outcomes. Include normal
successful interactions, not only failure paths. Distinguish core cases from cases
that apply only to forms, routing, controlled state, motion or dynamic data. Never
report a proposed case as an observed user need or an executed test. Preserve stable
UC IDs and B-rubric mappings; when retiring a case, record its replacement.

::block when="seq.stage == 'baseline'"
Read the existing scenario reference and update a `Use-case handoff` section in the
research workspace with about five to eight goal-based cases. Each needs context,
starting state, user actions, observable outcomes, and consequential variations.
Use these to derive or challenge the baseline rubric. Preserve the previous guide
and detailed scenario file until synthesis; mark the workspace handoff as provisional.
::end-block

::block when="seq.stage == 'evidence'"
Apply the workspace's use-case handoff as well as its baseline rubric. For each
implementation, identify material scenario enablers, limitations or unknowns using
UC IDs and plain-language names. Do not repeat every scenario for every library or
invent runtime pass/fail results from source inspection. Update only this ecosystem's
research section and inventory, as the shared prompt specifies.
::end-block

::block when="seq.stage == 'synthesis'"
After updating the research workspace's synthesis and use-case handoff, regenerate
the guide and detailed scenario reference from the reconciled findings:

- Guide: roughly 1,000–1,500 words, current conclusions first, direct links to
  supporting sections, recommended defaults, concise core cases, minimal API
  responsibilities, optional capabilities and a short verification route. Keep
  library version details, full comparisons and historical arguments in research.
- Scenario reference: one compact case per UC ID with goal/context, applicability,
  starting conditions, ordered actions, observable outcomes, named boundary
  variations, responsible layer and relevant B IDs. Give at least one concrete
  Given/When/Then-style test fixture per case. State what can be automated and what
  needs browser, assistive-technology or user evaluation. All unexecuted tests stay
  explicitly pending. Map every B criterion to a scenario or a supplemental check.
- Link all three documents. Keep the research workspace's metadata/inventories as
  the single source of detailed provenance; do not duplicate them in the guide.
  Record the source research date and that this is an editorial derivation. Update
  obsolete provisional/stale status text in generated deliverables, without erasing
  the historical baseline. Do not claim a fresh library verification unless performed.

Complete the substantive research-body update required by inline composition as
well as the two deliverables. Re-read all three and check their local links, UC IDs,
rubric mapping, authority, and execution status before reporting completion.
::end-block
