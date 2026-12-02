<!-- Shared body for a non-inline Claudine sequence. The workflow defines the
     source/output paths and seq.stage; it is never itself an output document. -->

Distill the completed {{ component }} research into practical agent references.
Paths below are repository-root-relative unless already absolute:

- Source research (read only): {{ research-file }}
- Implementation guide: {{ guide-file }}
- Use cases and proposed tests: {{ use-cases-file }}
- Decision/coverage manifest: {{ plan-file }}
- Editorial review: {{ review-file }}

Only the four output files may be edited. The guide may currently contain the original
research; its full content has already been preserved in the source research file.
Do not modify that source, this workflow, shared prompts, other components or validator.
Do not launch subagents or new research. Work from the supplied evidence; unresolved
claims stay qualified. Each stage must read its inputs from disk rather than relying
on a previous conversation. Persist outputs before returning a brief completion summary.

Preserve the distinction between normative requirements, design recommendations,
documentation/source observations, inference and executed tests. Neither an inventory
link nor a code inspection is a scenario pass. Treat provisional stage-status prose
in the original baseline as historical when the completed synthesis supersedes it.
Where a category spans simple and advanced components, state applicability explicitly;
do not turn optional grid/editor/form features into requirements for a simple component.

The primary guide should be 800–1,500 words (hard ceiling 1,600); the case reference
should stay below 3,500 words. Link to evidence rather than copying version inventories,
large comparison matrices or the original API proposal. Use readable headings with
stable IDs as secondary references, compact Markdown tables, and relative local links.

::block when="seq.stage == 'plan'"
## Extract decisions and coverage

Read the entire source, prioritizing its synthesis and baseline rubric. Fail explicitly
if either is absent. Compute its SHA-256 from file bytes. Create a JSON manifest with
exactly this versioned contract (additional descriptive fields are allowed):

```json
{
  "schema_version": 1,
  "component": "component name",
  "source": "repository-relative research path",
  "source_sha256": "64 lowercase hex characters computed from source bytes",
  "guide": "repository-relative guide path",
  "use_cases": "repository-relative scenario path",
  "review": "repository-relative review path",
  "research_date": "date recorded in the source, not a claim of new verification",
  "decisions": [
    {"id": "D1", "statement": "concise decision", "authority": "recommendation", "evidence": ["./research.md#source-heading"]}
  ],
  "cases": [
    {"id": "UC1", "title": "Person's goal", "applies_when": "explicit applicability", "criteria": ["B1"], "decisions": ["D1"]}
  ],
  "supplemental_checks": [
    {"id": "S1", "title": "Cross-cutting concern", "criteria": ["B2"]}
  ]
}
```

The example entries are illustrative, not the desired content. Source and output paths
are repository-relative; evidence links are relative to the manifest's directory and
must target an existing source heading. Use authority values `normative`, `guidance`,
`recommendation`, `source-finding`, or `inference`; do not promote the source's authority.
Extract roughly 8–15 material decisions and 5–9 use cases. Discover all B criterion IDs
from the source rubric; map every one to at least one case or supplemental check.
Supplemental checks cover provenance, interoperability or performance when a user story
would be artificial. Cases should include normal successful work plus consequential
boundary variations; they are proposed fixtures, not user-study findings.

Reuse existing manifest IDs on reruns where their meaning survives; document renamed
or retired IDs rather than silently assigning an old ID a different meaning. Update
the source hash only here after reading the current research, never to conceal a change
during later stages. Do not write the guide or case reference in this stage.
::end-block

::block when="seq.stage == 'cases'"
## Write use cases and test fixtures

Read the manifest and its cited evidence; verify the source hash still matches. Write
the case reference with `## UC1 Human-readable title` headings matching manifest IDs.
For each case include goal/context, applicability, starting state, ordered user actions,
observable expected outcomes, at least one concrete Given/When/Then fixture, named
boundary variations, responsible layer, testing method and B-criterion links.

Avoid vague outcomes such as “works correctly.” Use specific records/values and response
ordering where relevant. Describe behavior independently of DOM retention or framework
API choices. Distinguish automation, real-browser checks, manual assistive-technology
checks and user research. Mark all new product tests pending/unexecuted.

Add `## S1 Human-readable title` sections for supplemental checks and a complete B-ID
coverage table. Link to the guide and source rubric. State the source research date and
that this is editorial derivation, not new library verification. Do not update the
research or invent supporting evidence to fill a gap.
::end-block

::block when="seq.stage == 'guide'"
## Write the implementation guide

Read the manifest, completed case reference and source synthesis. Verify the source hash.
Replace the guide with a concise reading entry point: pattern/category choice, recommended
defaults, ordinary user goals, optional scenarios, minimal state/API responsibilities,
and practical verification order. Include no giant combined API and no full library list.
Link decisions to supporting source headings and scenarios to their actual UC anchors.

Let an implementer answer “what is the smallest appropriate component?” without reading
the archive. Explain important boundaries (for example table versus interactive grid,
page selection versus all matching records) in task language. Keep optional functionality
conditional. Put detailed fixtures in the case reference and version-specific findings
in research. Explain how to run the local workflow to redistill or refresh research.
Record the source date and testing limits. Preserve no obsolete “later stages not yet
produced” statements in this guide. Do not put executable prompt/sequence frontmatter here.
::end-block

::block when="seq.stage == 'review'"
## Review and repair the references

Read the guide, cases and manifest first. Try these tasks using the smallest relevant
resource, then consult source only to check fidelity:

1. Select the minimal component/category for an ordinary use case.
2. Determine defaults, state ownership and application responsibilities.
3. Derive a concrete test for a failure crossing several behaviors.
4. Locate evidence and its limitations for a version-sensitive implementation choice.
5. Determine which capabilities/tests do not apply to a simple implementation.

Repair unclear paths, dropped decisions, unsupported claims, missing variations, wrong
links, excessive repetition and word-budget overruns in the output files. Keep optional
capabilities optional. Do not change the research or source hash. If required source
evidence is missing, retain an explicit unresolved issue instead of inventing a conclusion.

Write the review with before/after word counts, each task's answer and exact resource
section used, coverage/authority findings, repairs, unresolved limitations and an honest
verdict. This is an editorial self-review, not an independent agent benchmark or product
test. Run `python3 .claude/skills/ui-components/scripts/validate-distillation.py {{ plan-file }}`
and fix output failures; report its actual result. The final shell stage repeats the
gate and makes a nonzero result fail the sequence. Do not weaken the validator to pass.
::end-block
