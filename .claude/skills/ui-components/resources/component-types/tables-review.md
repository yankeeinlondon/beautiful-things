# Tabular data editorial review

Review date: **2026-11-13**. This is an editorial self-review of the persisted references, not an independent agent benchmark or product test. The guide, cases and manifest were read first; the five retrieval tasks below were attempted from those resources before consulting research for fidelity. No subagents, new research or runtime product tests were used. Only the four authorized outputs were edited.

<a id="budgets"></a>
## Before and after word counts

Counts use whitespace splitting (`len(text.split())`), matching the validator. JSON counts describe file size, not a prose budget.

| Output | Before | After | Assessment |
| --- | ---: | ---: | --- |
| [Implementation guide](./tables.md) | 1275 | 1361 | Within 800–1500 target and 1600 ceiling |
| [Cases and proposed tests](./tables-use-cases.md) | 2977 | 3233 | Below 3500 |
| [Decision manifest](./tables-distillation.json) | 3081 | 3167 | No word limit |
| Editorial review | Absent (0) | 1203 | New review; no word limit |

<a id="task1"></a>
## Task 1 Select the smallest category

**Answer:** Comparing invoice amounts requires a semantic table in supplied order. Ordinary links, sort buttons or independent checkboxes can remain table controls; frequent managed cell interaction calls for grid assessment. A product called DataTable does not decide that boundary.

**Exact resource used:** [Guide — Choose the smallest component](./tables.md#choose), first comparison row and boundary paragraph. This was already sufficient before repair. Fidelity check: [source — Scope, terminology, and native alternatives](./tables-research.md#scope-terminology-and-native-alternatives) and [baseline disposition](./tables-research.md#disposition-of-the-provisional-baseline). The contextual distinction is preserved; no blanket grid conversion was added.

<a id="task2"></a>
## Task 2 Determine defaults and ownership

**Answer:** Render readonly supplied rows in order, with stable identity, actual table naming and header associations; advanced features start disabled. Each enabled state slice may have internal initial defaults or controlled accepted values. Controlled callbacks propose changes; the owner accepts them. The row engine derives without mutation, custom rendering preserves bindings, and the application/backend owns transport, authorization, authoritative counts, query scope and domain policy.

**Exact resources used:** [Guide — Recommended defaults](./tables.md#defaults) and [Minimal state and API responsibilities](./tables.md#ownership). Before repair the controlled contract was clear, but the internal/uncontrolled alternative was implicit. It is now explicit. Fidelity check: [source — API design and ownership](./tables-research.md#api-design-and-ownership) and [recommended responsibilities](./tables-research.md#recommended-component-contract-and-application-responsibilities).

<a id="task3"></a>
## Task 3 Derive a test crossing behaviors

**Answer:** With selection and row controls enabled, retain r2/r4, select r4, focus r2's menu and start A1→B2→A3→retry A4. Complete obsolete B2 error, A1 success containing r1 and A3 finalization while A4 remains pending. They must leave A4's loading/data/error authority intact. Let A4 return reordered r4/r2, unknown total and `hasNext=true`. Expect selection still exactly r4, mixed page header, focus on r2's menu, no stale r1 and an available Next without invented last-page/count information.

**Exact resource used:** [Cases — UC3](./tables-use-cases.md#uc3), “Expected/fixture” and newly added “Combined regression,” with the linked [UC4](./tables-use-cases.md#uc4) scope oracle. Before repair UC3 supplied a concrete race schedule, but selection/focus composition required inference across cases. The new variation supplies a single proposed oracle, owners and execution methods. Its reorder specifically exposes index-based state transfer. Fidelity check: source [core behavior](./tables-research.md#core-behavior-state-and-data-operations), [selection](./tables-research.md#selection-expansion-navigation-and-optional-advanced-features) and [acceptance checklist](./tables-research.md#prioritized-acceptance-checklist). This fixture was **not executed**.

<a id="task4"></a>
## Task 4 Locate version-sensitive evidence and limits

**Answer:** Published PrimeVue v5.0.5 TreeTable source defaults to `treegrid`, despite conflicting documentation. Its explicit body/footer `cell` roles conflict with the recorded ARIA-in-HTML `gridcell` rule. That is a source-level authoring discrepancy; accessibility-tree exposure, complete interaction behavior and user impact remain untested. V4 source cannot establish v5 behavior or licensing.

**Exact resource used:** [Cases — S1](./tables-use-cases.md#s1), new “Pinned evidence path,” directly linking [source — PrimeVue — DataTable and TreeTable](./tables-research.md#primevue--datatable-and-treetable). That record contains pinned published-source and standards links. Before repair S1 described provenance generally and required a broad follow-up search; the path now resolves to one named version record. Manifest D3 distinguishes its normative row-attribute rule from this source observation; its evidence and S1's evidence now include the direct record. No newer-build conclusion was invented.

<a id="task5"></a>
## Task 5 Exclude capabilities from a simple implementation

**Answer:** A static supplied-order table starts with UC1 and UC6's basic overflow checks, plus S2's naming/header reading. Query, pagination, selection, managed cell navigation, hierarchy, editing and partial-DOM tests are inapplicable when absent. Content-output and SSR/lifecycle checks follow actual claims; scale comparisons require S3 only when claimed. Basic semantics, value correctness, readable layout and applicable accessibility obligations remain relevant.

**Exact resources used:** [Cases — introductory applicability](./tables-use-cases.md), before “Shared fixture,” and [Guide — Verify in practical order](./tables.md#verify). Before repair each case already qualified applicability, but a static-table route was scattered. Both now give a compact starting path; optional actions explicitly assume enabled capabilities. Fidelity check: [source rubric](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages) and [acceptance checklist](./tables-research.md#prioritized-acceptance-checklist): “R” concerns a claimed capability, not compulsory feature adoption.

<a id="coverage-authority"></a>
## Coverage and authority findings

The manifest retains **D1–D15, UC1–UC9 and S1–S4** without ID reuse or retirement. All B1–B16 have proposed coverage in the [case coverage table](./tables-use-cases.md#coverage) and manifest. Every decision is referenced by at least one case/check. UC3 now maps B3/B9 and D2/D9 for its optional combined variation; the table was synchronized. Mapping is traceability, not scenario success.

D3's ARIA prohibition and D11's applicable WCAG obligations retain normative strength and exceptions. APG patterns remain informative; the single-header `aria-sort` provision remains SHOULD. Focus not entirely obscured is distinguished from the stronger fully-visible recommendation. Query ordering, scope, defaults and API policies are recommendations; pure filter/sort equivalence remains explicitly unmeasured inference. Documentation/source observations and publisher-reported USWDS v3.7.1 results remain separate from executed checks.

The research reports a passed strict TypeScript check of its API sketch and editorial/source validation. This review did not rerun those historical checks. Baseline prose awaiting ecosystem stages is historical under the completed synthesis. Neither an inventory link, inspected attribute nor document-gate success establishes product accessibility, integration correctness or speed.

<a id="repairs"></a>
## Repairs and unresolved limitations

Repairs add the direct pinned evidence path, combined regression, explicit internal-state alternative and static-table route. They restore practical details for header associations, keyboard overflow, access beyond hover, contextual checkbox labels and enforcement of disabled actions. The shared fixture and UC2 now specify page-one reset after query changes, removing an ambiguous pagination oracle. Shared-fixture and coverage anchors are explicit. The manifest stage and ID-history prose now reflect editorial review. No version inventory, comparison matrix or API sketch was duplicated.

No runtime, browser, accessibility-tree, screen-reader, integration, performance or user-study result was produced. PrimeVue interaction/exposure questions and other [recorded follow-up gaps](./tables-research.md#remaining-uncertainty-and-focused-follow-up) remain unresolved. Specialist products remain unevaluated; no universal row threshold, best page size or browser/AT matrix follows from this evidence. Real implementations must execute applicable fixtures against their pinned environment.

<a id="validation"></a>
## Validation and verdict

Command from repository root:

```sh
python3 .claude/skills/ui-components/scripts/validate-distillation.py .claude/skills/ui-components/resources/component-types/tables-distillation.json
```

**Actual result:** exit **0**, `PASS: source unchanged, artifact budgets, local links and complete rubric mapping`. The gate reports 16 criteria, 15 decisions, nine use cases and four supplemental checks. It validates source integrity, document contracts, budgets, local links and rubric mapping; it does not validate factual correctness or product behavior. No gate failures were reported.

The source SHA-256 remains `67f1f3cb0c13e258b09939514fe7207840150be6cf6618f1e6c326200cec7974`. Research, workflow, shared prompts, other components and validator were not edited.

**Verdict:** Editorially ready for implementation reference; the document gate passed. The five retrieval tasks have concrete answers and qualified evidence paths. This is self-review of references; all proposed product scenarios remain pending.
