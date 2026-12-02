<!-- SPIKE: guidance-first distillation. Shared inline-sequence prompt included from
     component-types/<component>.md, whose body becomes the guide.
     Inputs: component, research-file, manifest-file, use-cases-file, reader-check-file,
     coldread-tasks, seq.stage. Stages: distill, coldread, repair.
     Run with `claudine sequence` (no provider flag; rows pick agents). -->

The target document's body is the **{{ component }} thinking guide** in the
`ui-components` Agent Skill: portable design knowledge that any repository can use
when it builds its own {{ component }}. The guide gives knowledge and advice, never
product decisions; each consuming repository makes and records its own. Keep it free
of any particular repository, design system, styling approach or rendering mode.
Framework concerns (for example SSR or hydration) belong only as general considerations.

These paths are relative to the repository root for this run:

- Research (read only): {{ research-file }}
- Manifest: {{ manifest-file }}
- Use cases and proposed tests: {{ use-cases-file }}
- Reader-check record: {{ reader-check-file }}

Links written into the guide, cases and manifest must be relative to the file that
contains them, so the skill works wherever it is installed. Never edit the research
document, shared prompts, scripts or other components. Read your inputs from disk; do
not rely on a previous stage's conversation. Do not launch subagents or new research.

::block when="seq.stage == 'distill'"
## Stage: Write the guide and cases

1. Read the manifest. Compute the research file's SHA-256 from its bytes
   (`shasum -a 256 {{ research-file }}`) and set `source_sha256` in the manifest. Apart
   from fixing broken evidence anchors or non-relative paths, change nothing else.
2. Read the research's `Synthesis and decision map` section and its rubric. Open other
   research sections only through manifest evidence links when you need to check a claim.
3. Write the use-case file: a short intro (research date; editorial derivation, not new
   verification; **every product test is pending/unexecuted**; link to the guide and
   research), one shared concrete fixture, then `## UC1 Title` sections matching the
   manifest, each preceded by an explicit anchor line such as `<a id="uc1"></a>` (and
   `<a id="s1"></a>` for checks) so links stay stable when titles change. Each case
   gives goal and applicability, starting state, ordered user actions, observable
   outcomes, at least one concrete Given/When/Then with specific values, named boundary
   variations, and testing method (automation, real browser, manual assistive
   technology).

   Cases must not presume a product decision. Where the expected outcome depends on a
   decision point, either name the assumption ("Assumes D3 = clamp to max") or give the
   expectation per option. Outcomes required by a non-negotiable hold for every option.
   Then add `## S1 Title` sections for supplemental checks and a `B`-ID coverage table.
   Avoid outcomes like "works correctly". Stay under 3,000 words.
4. Replace the target body with the guide (900–1,800 words; hard ceiling 2,000):
   - **Orientation**: one paragraph. What problem this component solves, what it is not,
     and its nearest neighbors.
   - **Non-negotiables**: a short list that holds for every variant, with authority.
   - **Decision points**: for each manifest `D` ID, a `### D1 Question?` heading followed by
     why it matters (the failure), the options with consequences (a small table or tight
     bullets), the signals that should move you toward each, and the evidence lean with
     its authority and the conditions favoring another option (or why there is no lean).
     Link evidence (`research#anchor`) and relevant cases (`use-cases#ucN`). Explain the
     reasoning in plain sentences; do not compress it into rule fragments.
   - **How it usually breaks**: the consequential failure modes, each pointing to a
     decision point and a case.
   - **Recording your decisions**: a checklist of every `D` question, one line each, that
     a consuming repository copies into its own design record and answers with its
     choice and reason. Say that the cases' option-dependent expectations follow from
     these answers.
   - **Checking your implementation**: what to test first and where the fixtures are.
   - A one-line footer with the research date and that no product tests have been run.

   Write prose a busy implementer can read once. State provenance once, not in every
   paragraph. No API design, no library list, no workflow commands, no prompt
   frontmatter in the body. Prefer fewer, fully explained decision points over many
   terse ones; if something must be cut, cut detail that the cases or research hold.
::end-block

::block when="seq.stage == 'coldread'"
## Stage: Cold-reader check

You are a capable engineer seeing this material for the first time. Read **only** the
target guide and `{{ use-cases-file }}`. Do **not** open the research, the manifest or
any other file; the point is to find out what the guide alone communicates.

Answer each task below using only those two documents:

{{ as_unordered_list(coldread-tasks) }}

For each task record: your answer; the exact sections you used; anything you had to guess
or could not find (a **gap**); and confidence (high/medium/low). Then list up to five
places where the guide was hard to follow, ambiguous or contradictory, quoting the
sentence.

Append these findings to the end of the target body as a `## Reader check` section
(this is the change that completes your step). Do not edit anything else.
::end-block

::block when="seq.stage == 'repair'"
## Stage: Repair from the reader check

Read the guide, including its `## Reader check` section, the use cases and the manifest.

1. Copy the `Reader check` section verbatim into `{{ reader-check-file }}` under a short
   header naming the date and stating it was a cold read by a smaller model using only
   the guide and cases. Append a `## Repairs` section there listing what you changed for
   each gap and what you could not resolve.
2. For each gap and confusing passage, consult the research through the manifest's
   evidence links. Fix the guide or cases where the research supports an answer. If the
   research does not settle it, do not invent a conclusion.
3. Remove the `## Reader check` section from the guide. Add or replace a short
   `## Open questions` section listing the unresolved items (or state that the reader
   check found none). Keep the guide within its word limits.
4. Run `bun .claude/skills/ui-components/scripts/validate-guidance.ts {{ manifest-file }}`
   and fix output failures. Report its actual result. Do not weaken the validator.
::end-block
