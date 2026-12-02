# Tabular data implementation guide

Research date: **2026-11-13**. Start here; use the [case reference](./tables-use-cases.md) for proposed fixtures, the [decision manifest](./tables-distillation.json) for authority/coverage, and the [completed synthesis](./tables-research.md#synthesis-and-acceptance-criteria) for evidence. The source SHA-256 matches the manifest.

Contracts below are **design recommendations** unless identified as normative; APG interaction guidance is informative. Documentation and source inspection establish observations, not scenario passes. Research performed editorial/source checks and passed a strict TypeScript check of its API sketch. It ran no component/browser, accessibility-tree, screen-reader, integration or performance tests; all proposed product fixtures remain unexecuted. USWDS results are publisher-reported for v3.7.1.

<a id="choose"></a>
## Choose the smallest component

Use a table when people compare repeated records across shared attributes or inspect exact values. Prefer a list for sequential reading, a detail view/form for one record, and a chart for trends.

| User goal | Smallest appropriate contract | Scenario |
| --- | --- | --- |
| Compare invoice values | Semantic table, supplied order | [UC1](./tables-use-cases.md#uc1) |
| Find/order records | Table plus requested search/filter/sort/page controls | [UC2](./tables-use-cases.md#uc2), [remote UC3](./tables-use-cases.md#uc3) |
| Act on chosen records | Explicit selection and bulk-action scope | [UC4](./tables-use-cases.md#uc4) |
| Navigate/interact across cells frequently | Composite grid with managed focus | [UC5](./tables-use-cases.md#uc5) |
| Navigate parent/child records | Treegrid extension | [UC7](./tables-use-cases.md#uc7) |

Ordinary sort buttons, links and independent checkboxes can live in a semantic table. Container-managed selection/manipulation needs contextual grid/treegrid assessment. Adding a role supplies no keyboard behavior. “DataTable” is a product name; a headless engine supplies row/state logic while the integrator owns rendering and accessibility. See [category evidence](./tables-research.md#scope-terminology-and-native-alternatives) and [qualified boundary decisions](./tables-research.md#disposition-of-the-provisional-baseline).

<a id="defaults"></a>
## Recommended defaults

Render readonly rows in supplied order. Keep query, selection, cell navigation, editing and virtualization disabled until needed. Give the **actual table** a caption or accessible name, meaningful simple/grouped headers and correct cell associations. Start with native table elements, appropriate header `scope`, and explicit `id`/`headers` for ambiguous multilevel relationships; a label on an outer wrapper is insufficient.

Use stable unique row/column IDs, explicitly configuring engine identity where defaults are positional. Diagnose duplicates/missing IDs. Separate typed computational values, display rendering and export values; display/action columns start without sort/filter behavior. Before comparison, define numeric, instant/calendar-date, null/invalid, locale and time-zone policies, agreeing with the server where relevant.

Preserve ordinary control navigation and real record links. Prefer readable wrapping/alignment and keyboard-operable, discoverable overflow; expose truncated values beyond hover alone. Translate control/status text and keep controls usable at zoom and in RTL. Applicable WCAG reflow obligations still cover cell text and surrounding controls despite necessary two-dimensional table scrolling. See [core defaults and responsibilities](./tables-research.md#recommended-component-contract-and-application-responsibilities) and [accessibility evidence](./tables-research.md#accessibility-and-input-contract).

<a id="query"></a>
## Finding records and browsing results

Enable only requested operations. For complete local data, search/filter → sort → page is a useful default. Declare searchable fields, hidden-field participation, AND/OR rules, operation population and reset policy. Sort-before-filter can be equivalent for pure predicates and deterministic comparators; that is an inference, not a measured result or universal rule.

Use real sort buttons, retain their focus, and expose direction plus readable ordered multi-sort priorities. ARIA recommends one `aria-sort` header with **SHOULD**, not MUST; it cannot express priority. Test announcements before choosing an additional live message.

Remote global operations belong to the full declared server population; label any page-local transforms. Distinguish known, unknown and estimated totals from next/previous availability. Unknown means neither zero nor “no next page.” Define deterministic ties, offset/cursor behavior, query resets, page shrink and cursor expiry; cursor access promises no arbitrary page jumps.

Gate success, error and finalization by the latest request generation, including same-query retries and A→B→A navigation. Cancellation alone is insufficient. Distinguish initial loading/error, empty/no-match, refreshing and refresh error. Retained rows keep their original query context and a stale indication; Retry stays usable without focus theft. [Evidence](./tables-research.md#core-behavior-state-and-data-operations); fixtures: [UC2](./tables-use-cases.md#uc2), [UC3](./tables-use-cases.md#uc3).

<a id="selection"></a>
## Selecting records for action

When selection is offered, label its population and each checkbox with record context. Recommend **current-page eligible records** for paged select-all. Derive all/mixed state from that population; deselecting a page preserves outside-page IDs unless the control explicitly promises broader clearing. Reconcile deleted/ineligible records. Enforce disabled actions; `aria-disabled` alone does not block activation.

“All matching invoices” is a separate query/snapshot-bound mode, potentially with exclusions. Loaded IDs or a virtual window cannot establish it. The backend validates scope, permission and eligibility and reports partial failures. Keep focus, selection and navigation distinct; embedded controls, modified link clicks and text selection retain their behavior. [Selection evidence](./tables-research.md#selection-expansion-navigation-and-optional-advanced-features); [UC4](./tables-use-cases.md#uc4).

<a id="ownership"></a>
## Minimal state and API responsibilities

A simple renderer needs rows, stable identity, columns, dataset naming and rendering bindings. Add state slices/callbacks only for enabled features:

| Responsibility | Contract |
| --- | --- |
| State owner | Each slice may be internal with an initial default, or controlled. Controlled callbacks propose coherent changes; accepted values remain authoritative. Defaults initialize only. |
| Row engine | Derive without mutating input; use typed values and stable IDs. |
| Renderer | Preserve semantic, focus and event bindings through custom cells/headers. |
| Application/backend | Own transport, authoritative query/counts, authorization, bulk scope and domain policies. |

Reconcile dynamic columns by ID. Preserve compatible state, discard incompatible criteria predictably, and keep retained hidden-column criteria visible/clearable. Version persisted state by dataset/schema; column hiding is not authorization. A query callback must not imply a second hidden fetch. Keep persistent selection, focus and drafts outside recycled cells when those features exist. See [ownership evidence](./tables-research.md#api-design-and-ownership) and the [optional contract sketch](./tables-research.md#framework-independent-api-outline).

<a id="extensions"></a>
## Optional scenarios and their boundaries

- **Column adaptation — [UC6](./tables-use-cases.md#uc6):** share geometry across widths, spans, reading order and logical pinning. Dragging needs keyboard access and a non-drag pointer alternative under applicable WCAG criteria/exceptions. Focus must not be entirely obscured; fully visible focus is the stronger recommendation. Dense targets retain applicable size/spacing exceptions.
- **Details/tree/group/order — [UC7](./tables-use-cases.md#uc7):** disclosure state belongs on its button. ARIA 1.2 **prohibits** `aria-expanded`, `aria-level`, `aria-posinset`, `aria-setsize` on rows beneath table/grid. Hierarchy needs treegrid; lazy children need status/error/retry. Declare group identities, aggregate/paging population and manual order under sorting.
- **Editing — [UC8](./tables-use-cases.md#uc8):** separate drafts from committed values; define validation, commit/cancel/blur, save/retry, movement/unmount and conflict policy. Undo, formulas and collaboration are separate capabilities.
- **Virtualization — [UC5](./tables-use-cases.md#uc5), [S2](./tables-use-cases.md#s2):** retain the logical model, appropriate counts/one-based indices and unique accessible cells. Mount targets before focus. Validate supported height/span/pinning/detail combinations.
- **Sharing/lifecycle — [UC9](./tables-use-cases.md#uc9), [S4](./tables-use-cases.md#s4):** declare print/export/copy/find scope and retrieve/render promised records. Absent content is unavailable to browser find. Claimed SSR needs valid deterministic structure and matching hydration.

These extensions are conditional. See [extension responsibilities](./tables-research.md#recommended-component-contract-and-application-responsibilities) and [rendering evidence](./tables-research.md#rendering-responsive-layout-and-scale).

<a id="verify"></a>
## Verify in practical order

1. Establish category, actual name/headers, keyboard/focus, identity and record correctness. Then exercise enabled query races, truthful paging and selection scope.
2. Test enabled layout, grid/tree/edit, virtual, SSR and content-output combinations. Combine automation with real-browser checks and manual target-AT reading/announcements; role scans cannot establish interoperability.
3. Before comparative scale claims, measure equivalent workloads. Before product selection, pin build, recipe/dependencies, edition/license and actual engine. Shared wrappers provide no independent validation or universal row threshold.

Use the [prioritized checklist](./tables-research.md#prioritized-acceptance-checklist): P0 blocks the applicable capability, P1 its optional feature/integration claim, P2 comparative scale claims. Mark disabled capabilities inapplicable with reasons. Record exact environment, fixture and observed results. [S1–S4](./tables-use-cases.md#s1) cover provenance, interoperability, scale and lifecycle; version-specific concerns and unevaluated specialists remain in [research follow-up](./tables-research.md#remaining-uncertainty-and-focused-follow-up).

For a pinned concern, [S1](./tables-use-cases.md#s1) traces PrimeVue v5.0.5 TreeTable's default role and explicit cell-role discrepancy to its source record; accessibility-tree exposure and user impact remain untested. For a simple supplied-order table, use [UC1](./tables-use-cases.md#uc1) and basic overflow checks; skip disabled query/grid/edit/selection/virtual scenarios.

<a id="refresh"></a>
## Redistill or refresh locally

From the repository root, reuse the completed research:

```sh
claudine sequence .claude/skills/ui-components/resources/component-types/tables-workflow.md --codex -- --sandbox workspace-write
```

To refresh research first, then redistill:

```sh
claudine sequence .claude/skills/ui-components/resources/component-types/tables-workflow.md refresh-research=true --codex -- --sandbox workspace-write
```

The [workflow](./tables-workflow.md) extracts decisions, writes cases/guide, reviews/repairs and runs the validator. Add `--dry-run` before `--` to preview. Noninteractive runs need shell commands preapproved through Claudine. Avoid concurrent runs writing these outputs. The planning stage repins changed research; later stages verify its hash. Treat artifacts as ready after review and gate succeed.

Recheck completed artifacts without a model:

```sh
python3 .claude/skills/ui-components/scripts/validate-distillation.py .claude/skills/ui-components/resources/component-types/tables-distillation.json
```

This gate checks document contracts, links, budgets and coverage, not product behavior. See [workflow details](../component-workflow.md#run-tables).
