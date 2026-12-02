<!-- Shared inline-sequence prompt. Include from component-types/<component>.md.
     Inputs: component; optional research-focus; libraries; seq.stage and, for
     evidence, seq.ecosystem, seq.inventory, seq.research. Stages are baseline,
     evidence, synthesis. Keep component-specific questions in research-focus,
     not branches in this shared prompt. Run the caller with claudine sequence. -->

Research {{ component }} UI components for the browser. Work on the target document
identified by the inline-compose instructions, not this shared prompt or the library
research inputs. Read the target's current body and frontmatter at the start of this
stage; do not assume previous agents' conversation is available.

Use current primary sources: standards, official documentation, source code, and
tests. Cite material claims with direct links and record the research date and relevant
versions or source revisions where available. Distinguish standards requirements,
informative guidance, documented behavior, behavior verified by inspection or execution,
and inference. Do not claim testing or measured performance when you only read code or
documentation. Record unknowns and contrary evidence; undocumented does not mean absent.

Treat each stage's section as a durable handoff. Update it in place on reruns instead
of appending duplicates. Preserve other stages' sections and workflow configuration.
Make a substantive body update, including refreshed evidence or unresolved findings;
a frontmatter-only update cannot complete an inline step. Do not fabricate changes
or evidence merely to satisfy this check. If a prerequisite is missing or no valid
update is possible, report that failure.

Delegate independent library research with bounded concurrency when subagents are
available; otherwise perform the same work serially. Give each researcher the component
scope, baseline rubric, and evidence record below. Subagents return findings and never
edit the target; the orchestrator checks and integrates them.

::block when="research-focus"
These component-specific questions supplement your investigation. Treat them as
questions to test, not predetermined conclusions:

{{ as_unordered_list(research-focus) }}
::end-block

::block when="seq.stage == 'baseline'"
## Stage: Behavioral baseline

Establish a provisional, framework-independent baseline before inspecting candidate
libraries. Consult relevant standards, browser/platform documentation, accessibility
patterns, and usability evidence. Identify source gaps rather than assuming every
component has a dedicated standard.

Write a `Behavioral baseline` section covering:

- Scope and terminology: user needs, appropriate and inappropriate uses, neighboring
  patterns, alternate names, and native alternatives. For broad families, distinguish
  the variants being evaluated.
- Core behavior, states and transitions, recommended defaults, optional features,
  and application responsibilities.
- Applicable accessibility and interactions: semantics, accessible names, keyboard,
  pointer/touch, focus, assistive technology, disabled/error states, localization,
  and directionality. Explain non-applicable items.
- API design: state ownership, controlled/uncontrolled behavior where relevant,
  values, defaults, events, composition/slots, customization, and invalid combinations.
- Rendering and resilience: SSR/hydration, content lifecycle and state preservation,
  dynamic/asynchronous data, scale, motion/reduced motion, and styling constraints
  where relevant. Identify performance questions without inventing benchmarks.
- Important failure modes, consequences, and observable acceptance criteria.

End with a compact evaluation rubric using stable criterion IDs (B1, B2, ...) for
both ecosystem stages. Separate required behavior, recommended defaults, contextual
choices, and open questions. Prioritize risks specific to {{ component }} over generic
checklist coverage. On reruns, rebuild this provisional baseline from independent
sources and mark existing evidence and synthesis as awaiting this run's refresh.
::end-block

::block when="seq.stage == 'evidence'"
## Stage: {{ seq.ecosystem }} implementation evidence

Read the target's baseline and rubric first. If absent, report the missing prerequisite
rather than inventing an incompatible rubric. Evaluate every candidate
{{ seq.ecosystem }} library loaded from {{ seq.research }}:

{{ as_unordered_list(libraries) }}

Search behavior and alternate names, not just an exact match for "{{ component }}".
These candidates define the initial scope; record material coverage gaps without
claiming an exhaustive ecosystem survey.

For each candidate, return and persist a compact evidence record:

- Library, component name, direct official component documentation URL, relevant
  version/source revision when available, and date checked.
- Availability: dedicated implementation, composable primitive, not found, or
  unverified. Explain what behavior a primitive provides and what the consumer must
  compose. For not-found results, state where you searched; for unverified results,
  identify the access or evidence gap.
- Findings against baseline criterion IDs: behavior, defaults, state model, significant
  APIs, interactions, accessibility, customization, and rendering/mounting. Explicitly
  mark unknown or inapplicable criteria.
- Failure handling, limitations, and material deviations from the baseline.
- Performance-related choices and tradeoffs; distinguish measured benefits,
  documented claims, and inference.
- Underlying primitives/shared ancestry where established, so wrappers are not
  mistaken for independent implementation evidence.
- Direct citations for significant findings and questions needing follow-up.

Write or replace only the `{{ seq.ecosystem }} implementation evidence` section,
including every candidate's outcome and a coverage summary. Preserve the baseline,
the other ecosystem's evidence, and synthesis awaiting its own stage.

Set `{{ seq.inventory }}` in the target's frontmatter to deduplicated Markdown links
formatted `[Library — Component](direct-documentation-url)` for confirmed dedicated
implementations and confirmed composable equivalents. Label composable equivalents
in the link text and explain their limits in the evidence. Exclude not-found and
unverified candidates from this list but retain their evidence records. Replace stale
entries on reruns. An empty confirmed list is valid only when every candidate's outcome
is accounted for. Do not change the other inventory or the `libraries` expression.
::end-block

::block when="seq.stage == 'synthesis'"
## Stage: Synthesis and acceptance criteria

Read the target's baseline, both ecosystem evidence sections, and persisted
`vue-libraries` and `react-libraries` lists. Confirm that every listed implementation
has an evidence record and candidate outcomes are accounted for. Empty confirmed
lists are acceptable when explained; missing research sections are not. Report
incomplete prerequisites explicitly.

Reuse recorded evidence. Delegate additional research only for contradictions,
consequential unknowns, or uncovered risks. Account for shared implementation ancestry
and sampling limits: popularity or repeated wrappers are not independent proof, and
common practice cannot override a standards requirement.

Write or replace `Synthesis and acceptance criteria`, including:

- A concise cross-library comparison against the rubric, with citations or clear
  references to evidence records.
- Baseline recommendations confirmed, revised, or rejected, with evidence and reasoning
  for material changes. Preserve the provisional baseline to show what changed and
  identify this synthesis as the final guidance.
- Recommended behavior/defaults, optional capabilities, discouraged patterns, and
  application responsibilities. Explain contextual tradeoffs rather than merging
  every library's features into one API.
- A framework-independent API outline for important configuration, state, events,
  and composition contracts. Include framework-specific details only when they affect
  the recommendation; use TypeScript for code examples.
- A prioritized acceptance checklist with observable results for behavior,
  accessibility, edge cases, rendering, and performance where relevant. Separate
  checks actually performed from proposed validation; avoid unsupported numeric targets.
- Remaining uncertainties, evidence limitations, and focused follow-up work.

Retain both evidence sections and inventories. If follow-up changes a classification,
update its evidence and inventory consistently. The result should help someone design
and evaluate an excellent {{ component }} component with traceable reasoning.
::end-block
