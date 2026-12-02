<!-- SPIKE: guidance-first variant of component-research.md. Shared inline-sequence
     prompt included from component-types/<component>-research.md.
     Inputs: component; optional research-focus; vue-candidates; react-candidates;
     react-max; manifest-file; seq.stage and, for evidence, seq.ecosystem,
     seq.inventory and libraries. Stages: triage, baseline, evidence, synthesis.
     Keep component-specific questions in research-focus, not branches here.
     Run the caller with `claudine sequence` (no provider flag; rows pick agents). -->

Research {{ component }} UI components for the browser. Work on the target document
identified by the inline-compose instructions, not this shared prompt or the library
research inputs. Read the target's current body and frontmatter at the start of this
stage; do not assume previous agents' conversation is available.

**Purpose.** This research feeds a portable Agent Skill: design knowledge that any
repository can use when it builds its own {{ component }}. It records knowledge and
advice, never product decisions. The end product teaches an implementer *how to think*
about {{ component }}: which decisions exist, why each matters, what the realistic
options are, what each option costs and which failures it invites. Each consuming
repository makes and records its own decisions using this material.

Where evidence clearly favors an option, record it as an **evidence lean**: what the
evidence favors when no other constraint applies, always paired with the conditions
that favor a different option. A lean is advice, not a decision. Do not design an API,
recommend a component contract, merge every library's features, or tailor findings to
a particular repository, design system or rendering mode.

Use current primary sources: standards, official documentation, source code, and
tests. Cite material claims with direct links and record the research date and relevant
versions where available. Mark each material claim's authority as one of: normative
(standard requirement), guidance (informative standard/APG), observed (documentation
or source inspection), executed (you ran it), or inference. Never claim testing you
did not perform. Record unknowns and contrary evidence; undocumented does not mean
absent. State provenance once per section, not in every sentence.

Treat each stage's section as a durable handoff. Update it in place on reruns instead
of appending duplicates. Preserve other stages' sections and workflow configuration.
Make a substantive body update; a frontmatter-only update cannot complete an inline
step. Do not fabricate changes or evidence to satisfy this check. If a prerequisite
is missing or no valid update is possible, report that failure.

::block when="research-focus"
These component-specific questions supplement your investigation. Treat them as
questions to test, not predetermined conclusions:

{{ as_unordered_list(research-focus) }}
::end-block

::block when="seq.stage == 'triage'"
## Stage: Candidate triage

This is a cheap screening pass. Do not research behavior. Read the two library surveys
`../top-vue-libraries.md` and `../top-react-libraries.md` (relative to the target
document) and classify every candidate below for {{ component }}, including alternate
names (for a calendar: Calendar, RangeCalendar, DateCalendar, DatePicker panel, etc.).

Vue candidates:

{{ as_unordered_list(vue-candidates) }}

React candidates:

{{ as_unordered_list(react-candidates) }}

Use the surveys first. If you can check an official documentation page quickly, do so;
if not, say so. Classify each candidate as `likely dedicated`, `composable primitive`,
`likely absent` or `unknown`, with the component name and documentation URL where known,
and any shared ancestry (for example a styled wrapper over another candidate's primitive).

Then select evidence targets:

- **Vue:** every candidate not classified `likely absent`.
- **React:** at most {{ react-max }} candidates, chosen for independent implementations
  and strong accessibility or internationalization evidence. Prefer an upstream primitive
  over its wrappers. Explain each exclusion in one line.

Write or replace a `Candidate triage` section containing one compact table per ecosystem
(candidate, classification, component/URL, ancestry, selected yes/no, reason) and the two
selected lists. Keep it under 600 words. This is a screening record, not evidence.
::end-block

::block when="seq.stage == 'baseline'"
## Stage: Decision-point baseline

Read the `Candidate triage` section only to learn the scope; do not inspect libraries
yet. Establish a provisional, framework-independent baseline from standards,
platform documentation, accessibility patterns and usability evidence. Identify source
gaps rather than assuming a dedicated standard exists.

Write a `Decision-point baseline` section with these subsections:

1. **Scope and neighbors.** The user needs this component serves, what it is not,
   neighboring patterns and native alternatives, and the variants worth distinguishing.
2. **Non-negotiables.** A short list of requirements that hold for every variant,
   each with its authority (normative, guidance, inference) and citation. Keep this
   list strict; contextual choices belong in decision points.
3. **Decision points.** Stable IDs `D1`, `D2`, ... (aim for 6–12). For each:
   - the question an implementer must answer, phrased as a question;
   - why it matters: the concrete failure a wrong answer causes;
   - the realistic options, each with consequences for users, accessibility, API
     and maintenance;
   - signals that point toward each option;
   - a provisional evidence lean with its authority and the conditions favoring
     another option, or "no lean" with the reason.
4. **Failure modes.** The consequential ways {{ component }} implementations break,
   each linked to the decision points that prevent it.
5. **Evaluation rubric.** A compact Markdown table with stable criterion IDs in the
   first column (`| B1 | ... |`, `| B2 | ... |`) describing observable outcomes. Each
   criterion names related decision points. Prefer fewer, sharper criteria (8–14).

Prioritize risks specific to {{ component }} over generic checklist coverage. On reruns,
rebuild from independent sources and mark existing evidence and synthesis as awaiting
refresh.
::end-block

::block when="seq.stage == 'evidence'"
## Stage: {{ seq.ecosystem }} implementation evidence

Read the decision-point baseline, rubric and `Candidate triage` first. If the baseline
is absent, report the missing prerequisite rather than inventing one.

Evaluate in depth only the {{ seq.ecosystem }} candidates the triage selected. For each
{{ seq.ecosystem }} candidate the triage classified `likely absent`, run one quick
confirmation search and record the result in a single line. Do not evaluate excluded
React candidates. For reference, the full {{ seq.ecosystem }} candidate list is:

{{ as_unordered_list(libraries) }}

Delegate independent library research with bounded concurrency when subagents are
available; subagents return findings and never edit the target.

For each evaluated candidate, persist a compact evidence record:

- Library, component name, documentation URL, version/source revision, date checked,
  availability (dedicated, composable primitive, not found, unverified) and ancestry.
- **How it answers each decision point:** for each relevant `D` ID, the option it chose,
  how (API/behavior), and any evidenced consequence or failure. Mark unknowns.
- Findings against rubric `B` IDs, only where they add something beyond the decision
  answers.
- Notable deviations from the non-negotiables, with citations.

Write or replace only the `{{ seq.ecosystem }} implementation evidence` section,
ending with a short coverage summary. Preserve the other sections.

Set `{{ seq.inventory }}` in the target's frontmatter to deduplicated Markdown links
formatted `[Library — Component](direct-documentation-url)` for confirmed dedicated
implementations and composable equivalents (labeled as such). Replace stale entries on
reruns. Do not change the other inventory or the candidate expressions.
::end-block

::block when="seq.stage == 'synthesis'"
## Stage: Synthesis and decision map

Read the triage, baseline, both evidence sections and inventories. Report incomplete
prerequisites explicitly. Reuse recorded evidence; research further only for
contradictions or consequential unknowns. Shared ancestry and popularity are not
independent proof, and common practice cannot override a normative requirement.

Write or replace `Synthesis and decision map` containing:

- **Decision map:** a compact table with decision points as rows and evaluated
  libraries as columns, each cell naming the option chosen (or `?`).
- **Per decision point** (`D` IDs unchanged unless retired with a note): the options
  observed in practice, evidenced consequences, an evidence lean with authority and
  the conditions that favor another option. Say plainly when libraries disagree and evidence
  does not settle it.
- Baseline points confirmed, revised or rejected, with reasons.
- Non-negotiables, final list.
- Observable acceptance criteria grouped by `B` ID; separate checks performed from
  proposed validation; no unsupported numeric targets.
- Remaining uncertainties and focused follow-up.

Do not write an API outline or a recommended component contract. Product decisions
happen in each consuming repository, outside this skill.

Then write the JSON manifest `{{ manifest-file }}` (the path is repository-relative).
Paths **inside** the manifest are relative to the manifest's own directory so the
skill stays valid wherever it is installed. Preserve existing IDs whose meaning
survives. Shape:

```json
{
  "schema_version": 2,
  "component": "{{ component }}",
  "source": "./<research-file-name>",
  "source_sha256": "pending",
  "guide": "./<guide-file-name>",
  "use_cases": "./<use-cases-file-name>",
  "research_date": "YYYY-MM-DD",
  "decision_points": [
    {
      "id": "D1",
      "question": "…?",
      "why": "failure prevented",
      "options": [{ "option": "…", "consequence": "…" }, { "option": "…", "consequence": "…" }],
      "lean": "evidence lean and when another option fits, or null",
      "authority": "normative | guidance | observed | inference",
      "evidence": ["./<research-file-name>#heading-anchor"],
      "criteria": ["B1"]
    }
  ],
  "cases": [
    { "id": "UC1", "title": "Person's goal", "applies_when": "…", "criteria": ["B1"], "decisions": ["D1"] }
  ],
  "supplemental_checks": [{ "id": "S1", "title": "…", "criteria": ["B2"] }]
}
```

Evidence links are relative to the manifest's directory and must target headings in
this document. Every `B` ID must map to at least one case or supplemental check; plan
5–8 cases covering ordinary successful work and consequential boundaries. Leave
`source_sha256` as `pending`: the inline closure restamps this file after you finish,
so the distillation stage pins the hash. Example entries are illustrative only.
::end-block
