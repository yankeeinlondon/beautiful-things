# Tabular data use cases and proposed fixtures

Research date: **2026-11-13**. This is editorial derivation from the completed [source synthesis](./tables-research.md#synthesis-and-acceptance-criteria), not new library verification. The [manifest](./tables-distillation.json) source SHA-256 was verified as `67f1f3cb0c13e258b09939514fe7207840150be6cf6618f1e6c326200cec7974`. See the [implementation guide](./tables.md) and [B1–B16 source rubric](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages).

**Every product check below is pending/unexecuted.** Records, response schedules and policies below are hypothetical test inputs, not research findings. Passing document checks does not pass these scenarios. The research executed editorial/source checks and a strict TypeScript check of its API sketch; it exercised no runtime implementation. USWDS results remain publisher-reported for v3.7.1. Historical baseline language awaiting later stages is superseded by the completed synthesis.

Contract expectations are design recommendations unless identified as normative. APG patterns are informative; source attributes and inventory links establish neither AT interoperability nor scenario success. ARIA's single-header `aria-sort` recommendation is **SHOULD**, not MUST. Applicable WCAG obligations retain their exceptions; the prohibition on hierarchy attributes on rows under table/grid is normative. See [baseline disposition](./tables-research.md#disposition-of-the-provisional-baseline).

Apply only enabled capabilities: a simple table needs no grid, selection, query, hierarchy, editing or virtualization extension. Record inapplicability with a reason. From the [acceptance checklist](./tables-research.md#prioritized-acceptance-checklist): P0 blocks the applicable capability, P1 its optional feature/integration claim, P2 comparative scale claims.

For a supplied-order static table, start with [UC1](#uc1) and [UC6](#uc6)'s overflow checks; run [S2](#s2)'s naming/header reading only. UC2–UC5, UC7–UC8 and partial-DOM checks are inapplicable when those capabilities are absent. UC9 and S4 apply to claimed output/lifecycle behavior; S3 applies to scale claims. S1 supports product selection. Each optional action below assumes its capability exists; omit it with a reason otherwise.

<a id="shared-fixture"></a>
## Shared fixture and execution record

Use dataset **Invoices**, stable record IDs and columns `invoice`, `status`, `amount`. Amounts are raw USD numbers, independent of formatting.

| ID / invoice | Status | Amount | Eligible for selection |
| --- | --- | ---: | --- |
| r1 / I-101 | Open | 1200 | Yes |
| r2 / I-102 | Open | 9 | Yes |
| r3 / I-103 | Closed | 9 | No |
| r4 / I-104 | Open | null | Yes |

Initial order is r1, r2, r3, r4. Where enabled, fixture policy is numeric ascending, missing/invalid last, ID ascending for ties, filters ANDed before sort then page, page size two; query changes reset to page one. These choices are test contracts, not universal requirements. Other policies need equally explicit oracles. Behavior is judged by logical record identity and observable state, independently of DOM retention or framework API.

For execution, record build/edition/dependencies, dataset/query, browser/OS, AT/version if used, expected versus observed outcome and result/artifact. Automation checks state/data; real-browser checks exercise rendered behavior; manual AT sessions establish reading/announcements. User research would separately assess comprehension/task success; none occurred here.

<a id="uc1"></a>
## UC1 A reader compares exact values across records

**Goal/applicability:** Compare invoice values in any semantic read-only table. Embedded-control checks apply only if controls exist; no composite navigation is implied.

**Start:** Invoices in supplied order, visible invoice/status/amount headers, no query features.

**Actions:** 1. Identify the dataset. 2. Read I-101 and I-102 with their headers. 3. Compare amounts. 4. Narrow/zoom the view and use overflow if necessary.

**Expected/fixture:** **Given** these four records, **when** the reader follows Amount for I-101 then I-102, **then** the actual table's name identifies Invoices, the associated headers identify invoice and amount, and values are $1,200.00 and $9.00 in supplied order. Null has a distinguishable missing-value representation. Cell text and surrounding controls remain readable; ordinary table mode does not intercept arrows for cell navigation.

**Named boundaries:** Grouped/ambiguous headers preserve associations; wrapper-only labeling fails the naming oracle; long values, translated labels, RTL and narrow/zoomed layout preserve meaning. Overflow works by keyboard; truncated values are accessible beyond hover. Zero records produces an explicit empty state rather than invented data.

**Owner/method (pending):** Renderer owns semantics/layout; application supplies names/content. Real-browser naming/header/overflow inspection, keyboard checks where interactive, and manual AT reading; automation can check values/order. [B1, B2, B3, B11](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#accessibility-and-input-contract).

<a id="uc2"></a>
## UC2 An analyst finds and orders local records

**Goal/applicability:** Find/order the complete supplied local population using only enabled search/filter/sort/page features.

**Start:** Shared fixture, controlled query accepted by an owner; declared searchable fields include invoice and status.

**Actions:** 1. Filter Status=Open. 2. Activate Amount ascending using Enter. 3. Accept the proposed query. 4. Advance one page. 5. Clear the filter and repeat sorting with Space.

**Expected/fixture:** **Given** the shared policy, **when** Open and Amount ascending are accepted, **then** the result is r2, r1, r4; page one is r2/r1, page two r4, filtered total three. Clearing the filter yields r2, r3, r1, r4 and resets to page one r2/r3. Input rows retain their original order/values. Focus remains on the sort control; direction and ordered multi-sort priorities are readable. A delayed/rejected controlled proposal leaves accepted state authoritative; changing defaults does not reset it.

**Named boundaries:** Currency sorts by numbers, not rendered strings; equal keys use the declared tie rule. Test null/undefined/NaN/invalid dates last under this policy; distinguish instant-equivalent timestamps from calendar dates and fix locale/time zone. Multi-sort repeated activation exposes priority. Hidden-field search/filter criteria stay visible/clearable; zero matches differs from an empty source. Pure filter/sort order equivalence is inference; grouping/rank-dependent predicates need distinct oracles.

**Owner/method (pending):** Row engine owns derivation; application owns value policy and controlled acceptance; renderer owns controls. Automated ordering/immutability/state fixtures; real-browser Enter/Space and focus; manual AT sort announcements. [B3–B7, B10](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#core-behavior-state-and-data-operations).

<a id="uc3"></a>
## UC3 An operator browses a changing remote result set

**Goal/applicability:** Browse authoritative remote results; offset and cursor checks apply only to supported modes.

**Start:** Server owns global transformations/counts. Request generations are distinct even for repeated query A.

**Actions:** 1. Submit A1, B2, A3, then retry A4. 2. Complete obsolete requests out of order. 3. Complete A4. 4. Navigate using reported availability.

**Expected/fixture:** **Given** A4 is pending, **when** B2 fails, A1 succeeds with r1, and A3 finalizes despite attempted cancellation, **then** none changes A4's data/error/loading state. **When** A4 returns r2/r4, unknown total and `hasNext=true`, **then** only r2/r4 become authoritative, loading ends, Next is available and no final page/count is invented. A later refresh failure retains these rows labeled with their original query context and stale/error status; Retry remains usable without focus theft.

**Named boundaries:** Same-query retry/A→B→A defeats query-key-only guards. Test initial failure, empty dataset and no matches separately. Known total four implies two pages here; estimated 100 stays estimated; omitted next/previous availability stays unknown. Equal server sort keys use a stable tie-breaker. Deletion shrinking offset results from four to two recovers to the valid page; changed filters reset invalid offset/cursor history. Expired cursors expose recovery. Sorting one server page must be labeled page-local if offered.

**Combined regression (pending; selection and row controls enabled):** Retain rows r2/r4 while A4 loads, selected={r4}, focus on r2's menu, both rows eligible, page-scoped select-all. Deliver the obsolete completions above, then A4 returning reordered r4/r2 as a separate response variation. Assert selected={r4}, mixed header, focus still on r2's menu, no stale r1, and truthful unknown-total/Next state. An index-based selection/focus transfer or obsolete finalizer fails this fixture. Automate identity/status assertions and check rendered focus in-browser; combine [UC4](#uc4)'s scope oracle with this response schedule.

**Owner/method (pending):** Application/transport owns generation guards, status and coherent requests; backend owns order/counts/cursors; renderer owns truthful controls. Controlled-response automation and real-browser retry/status/focus checks. [B3, B5–B10](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#core-behavior-state-and-data-operations).

<a id="uc4"></a>
## UC4 An operator selects the intended records for a bulk action

**Goal/applicability:** Select eligible identities within a labeled population. All-remote matching is a separate opt-in contract; independent checkboxes do not automatically require grid selection.

**Start:** Supplied order, pages r1/r2 and r3/r4; r4 already selected; header says “Select eligible invoices on this page.”

**Actions:** 1. Select r1. 2. Check the page header. 3. Uncheck it. 4. Visit page two. 5. Review selection before acting.

**Expected/fixture:** **Given** selected={r4}, **when** r1 is checked, **then** page-one header is mixed. Checking it yields {r1,r2,r4}; unchecking yields {r4}. Page two's header is checked because r4 is its sole eligible record; r3 cannot be newly selected. Focus and selection remain independently observable.

**Named boundaries:** Each checkbox identifies its invoice; r3 cannot be selected by pointer or Space, including with application-enforced `aria-disabled`. Filter/page/recycle/replacement preserves IDs; deleting/disabling r4 removes it under this fixture's reconciliation policy. For optional all-matching token Q1 excluding r2, action uses Q1 plus exclusions, backend rechecks eligibility, and failure on r4 names r4; query Q2 invalidates Q1 selection here. Link modified-click opens the intended record; checkbox/menu activation and text selection cause no unintended row navigation/selection.

**Owner/method (pending):** Selection controller owns scope/mixed state; application/backend owns token validity, authorization and partial failures; renderer preserves control/link semantics. Automated population fixtures, real-browser pointer/keyboard/modified-click checks, manual AT state labels. [B1, B3, B5, B9, B10](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#selection-expansion-navigation-and-optional-advanced-features).

<a id="uc5"></a>
## UC5 A keyboard user navigates cells and embedded controls

**Goal/applicability:** Use an explicitly chosen composite grid/treegrid. Ordinary table controls need no composite model.

**Start:** Active identity r2/amount; an embedded text editor and a following toolbar exist. This fixture chooses arrow navigation and Enter/Escape interaction transitions.

**Actions:** 1. Tab into the composite. 2. Move between cells. 3. Enter the editor. 4. Use caret keys. 5. Escape to navigation and Tab out.

**Expected/fixture:** **Given** editor text “9”, **when** Enter starts interaction and Left is pressed, **then** the caret moves without changing active record. Escape returns to r2/amount navigation; Tab reaches the next declared external control without trapping focus. If deletion removes r2, this fixture chooses surviving r3/amount as recovery and communicates removal. Sorting/replacement retains r2 identity when it survives.

**Named boundaries:** Combobox keys belong to the widget in interaction mode. An absent navigation target is made available before focus reaches it. RAC arrow behavior and HeroUI managed Tab behavior need separate declared sequences; product labels/roles alone establish neither behavior nor success.

**Owner/method (pending):** Composite controller owns navigation/recovery; editor owns interaction keys; virtual renderer supplies targets. Real-browser keyboard/focus checks and manual AT navigation across windows; automate identity transitions. [B1–B3, B12](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#accessibility-and-input-contract).

<a id="uc6"></a>
## UC6 A reader adapts columns to the available space

**Goal/applicability:** Retain readable comparison through overflow; hide/order/resize/pin/sticky/density/persistence checks apply only if offered.

**Start:** Amount ascending active; columns invoice/status/amount, stable IDs; optional layout persistence has a schema version.

**Actions:** 1. Hide Amount. 2. Move Status before Invoice through a menu. 3. Set Invoice width through a field. 4. Restore Amount. 5. Change direction/viewport.

**Expected/fixture:** **Given** Amount is hidden, **when** its active criterion is retained, **then** a visible clearable Amount-ascending criterion remains and ordering stays r2,r3,r1,r4. Restoring it recovers the compatible ID-based sort. Reading order becomes Status/Invoice/Amount, with matching header associations. This fixture clamps requested width 400px to configured maximum 240px.

**Named boundaries:** Removing Amount reconciles its now-incompatible criterion with an explanation; duplicate/missing IDs produce actionable diagnostics. Grouped spans update after hide/reorder. Keyboard and non-drag single-pointer alternatives exercise the same changes. RTL, zoom, long text, font changes and dense targets preserve usable geometry. Pinned copies expose no duplicate accessible cells; focus is not entirely obscured (WCAG), with fully visible focus the stronger recommendation. Optional cards repeat meaningful field labels. Visibility does not authorize/redact data.

**Owner/method (pending):** Layout renderer owns shared geometry/semantics; owner reconciles columns and schema-versioned state. Automation checks reconciliation; real-browser keyboard/pointer/zoom/RTL and applicable WCAG exceptions; manual AT headers. [B2, B3, B5, B10–B12](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#rendering-responsive-layout-and-scale).

<a id="uc7"></a>
## UC7 An investigator inspects details, groups or hierarchical records

**Goal/applicability:** Inspect enabled detail, tree, group or manual-order variants separately; none is required of a simple table.

**Start:** r1 detail disclosure contains a focusable receipt link. Separate tree fixture has parent p1 and lazy child c1.

**Actions:** 1. Open r1 details using Space. 2. Focus its receipt link. 3. Collapse through the supported interaction. 4. Separately expand p1, fail child loading, then retry.

**Expected/fixture:** **Given** focus is inside r1 details, **when** collapsing, **then** focus returns to its disclosure before content becomes unavailable and the button reports collapsed. Rows under table/grid carry no `aria-expanded`, `aria-level`, `aria-posinset` or `aria-setsize` (ARIA 1.2 prohibition). **Given** p1 uses treegrid, **when** retry loads c1, **then** parent/child identity and level remain meaningful and declared parent/child keyboard actions reach c1; loading failure was exposed with retry.

**Named boundaries:** Known/unknown child status remains distinct. Group-by-status sums ignoring null yield Open=1209 (three leaves), Closed=9 (one); group paging counts groups, leaf paging leaves, as declared. Use group:Open distinct from record IDs. Manual move is disabled with an explanation under active sorting in this fixture. Collapse preserves meaningful focus.

**Owner/method (pending):** Disclosure/tree controllers own transitions; application owns lazy requests, aggregates/order; renderer owns valid roles/metadata. Automated totals/status/identity; real-browser keyboard/collapse; manual AT hierarchy and disclosure. [B1–B3, B5, B6, B8, B13](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#disposition-of-the-provisional-baseline).

<a id="uc8"></a>
## UC8 An editor saves a record without losing work

**Goal/applicability:** Edit enabled cells/rows with explicit validation/save/conflict rules; no formulas, undo or bulk editing is implied.

**Start:** r2 amount=9, version=7; draft separate from committed values. Fixture policy: Enter saves, Escape cancels, blur retains draft, negative amounts invalid.

**Actions:** 1. Enter -1 and save. 2. Correct to 12. 3. Save and reject the request. 4. Retry and accept version 8. 5. Start another edit and cancel.

**Expected/fixture:** **Given** committed amount 9, **when** -1 is submitted, **then** textual “Amount must be zero or greater” identifies the field and no save occurs. Rejected save of 12 retains draft 12, committed 9 and Retry. Accepted retry commits 12/version 8 and updates sorting only through accepted policy. Escape from a subsequent draft 15 leaves committed 12.

**Named boundaries:** Tab/blur rules are explicit. Sort movement, refresh, remount and recycling preserve the draft by identity here. Obsolete validation/save completion cannot overwrite newer state. A version-7 save conflicting with server version 8 offers reload while retaining the draft for review under this fixture's conflict policy; overwrite/merge/undo/bulk rules need separate fixtures if offered.

**Owner/method (pending):** Editor owns draft/key/error behavior; application/backend owns acceptance, versions and recovery. Automated validation/race/version fixtures; real-browser movement/remount/focus; manual AT error association. [B3, B5, B8, B10, B13, B14](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#framework-independent-api-outline).

<a id="uc9"></a>
## UC9 A reader retrieves and shares the promised data

**Goal/applicability:** Retrieve data through each offered print/export/copy/find/search mechanism at its declared scope.

**Start:** Open-filtered order r2,r1,r4; current page r2/r1; r4 may be unfetched/unrendered. Full descriptions have truncated displays.

**Actions:** 1. Export “All filtered invoices.” 2. Print the declared scope. 3. Copy displayed content. 4. Compare browser find with component search.

**Expected/fixture:** **Given** export scope is all filtered records, **when** export completes, **then** output contains exactly r2,r1,r4 with Amount 9,1200,null and complete descriptions/headers, retrieving required records. A current-page print contains exactly r2/r1 with usable headers and unobstructed values. Selected-only export uses selected identities rather than the page.

**Named boundaries:** Virtual/server-absent r4 is not promised as a browser-find result; component/server search can locate I-104 through its separate mechanism. Copy scope is stated/tested independently. Full values replace display truncation in export. Sticky/pinned structures produce no duplicate printed records. Failure to retrieve required data exposes failure rather than presenting a partial file as complete.

**Owner/method (pending):** Application/backend supplies promised population/export values; renderer supplies print headers/layout. Automated file/content assertions; real-browser print-preview/find/copy/search checks. [B2, B6, B12, B14](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#rendering-responsive-layout-and-scale).

<a id="s1"></a>
## S1 Product provenance, feature boundaries and evidence status

**Scope/owner:** Product selection or implementation claims; integrator records package/build, copied recipe revision, dependencies, edition/license and actual engine/renderer. Distinguish Table/DataTable/DataGrid and application responsibilities; shared engines are not independent corroboration.

**Proposed fixture (pending):** **Given** HeroUI v3 wraps RAC, **when** assessing editor navigation, **then** record HeroUI's managed Tab model separately and require its integration checks; RAC source inspection supplies no HeroUI scenario pass. Recheck consequential discrepancies against the chosen pinned build. Preserve scoped not-found outcomes and unevaluated specialists; inventory inclusion cannot close them.

**Pinned evidence path:** [PrimeVue — DataTable and TreeTable](./tables-research.md#primevue--datatable-and-treetable) records published v5.0.5 TreeTable source defaulting to `treegrid` despite contradictory documentation, and body/footer `role="cell"` against ARIA-in-HTML's `gridcell` rule. This source observation resolves the default role; accessibility-tree exposure, keyboard/editor behavior and user impact remain untested. Follow that record's pinned source and standards links when checking the selected build; v4 source does not establish v5 behavior or licensing. Run [UC7](#uc7)/[S2](#s2) separately before claiming interoperability.

**Method:** Artifact/document inspection for provenance, followed by separate runtime checks where claimed. [B16](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence/limits](./tables-research.md#prerequisites-inventory-reconciliation-and-evidence-limits), [coverage gaps](./tables-research.md#remaining-uncertainty-and-focused-follow-up).

<a id="s2"></a>
## S2 Target browser and assistive-technology interoperability

**Scope/owner:** Enabled semantics, interactions, partial logical tables and hierarchy; accessibility integrator records browser/OS/AT/build and fixture.

**Proposed fixture (pending):** **Given** one logical table has one header plus 100 data records and columns 1,3,5 visible, **when** the window shows data records 21–30, **then** applicable row count is 101, row indices 22–31, and column positions remain 1,3,5. Unknown logical total uses the applicable unknown representation; a separately presented page has a different declared model. No pinned duplicate cell/focus target is exposed.

**Method:** Automated structural checks plus real-browser accessibility-tree inspection; **manual AT** reading/navigation across windows, sort announcements, grouped headers after hide/reorder, editor keys and hierarchy. Check applicable WCAG reflow, focus, dragging and target-size criteria with exceptions. Reproduce named source concerns without prelabeling measured failures. Separate user research could assess announcement comprehension; it is not an automated or AT check. [B1–B4, B11–B13](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#accessibility-and-input-contract).

<a id="s3"></a>
## S3 Equivalent workload performance and rendering correctness

**Scope/owner:** Scale strategy/comparative claims; performance integrator tests supported combinations only.

**Proposed fixture (pending):** **Given** identical production data of 10,000×20 with wrapped details and fixed browser/device/network, **when** comparing ordinary rendering, pagination, row virtualization and two-axis virtualization where supported, **then** record useful render, interaction latency, memory/DOM size and scroll stability alongside content/focus correctness. Size is a workload input, not a threshold or measured result.

**Named variations/method:** Real-browser benchmarks exercise variable/async heights, expansion, spans, pinning and navigation to absent cells; unsupported combinations are explicitly rejected. Change locale, renderer dependencies and columns under memoization/incremental rendering: displayed values refresh, progressive order/status persists. Pair measurements with manual AT checks; set product budgets from observed workloads. No universal cutoff/comparative speed follows from architecture/demo sizes. [B3, B12, B14, B15](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [protocol evidence](./tables-research.md#failure-modes-evidence-gaps-and-validation-handoff).

<a id="s4"></a>
## S4 SSR, hydration and persistent lifecycle state

**Scope/owner:** SSR claims or stateful remount/recycling; server/renderer integrators own valid matching output, state owner preserves enabled state outside recycled cells.

**Proposed fixture (pending):** **Given** server output has explicit row groups, r1/r2, en-US formatting and invoice/status/amount order, **when** hydrating the same query/IDs/locale/order, **then** no repair-induced mismatch occurs. Measurements follow hydration or the client-only boundary/script dependency is documented. Remounting selected r2 with draft 12 preserves both identities/state and meaningful focus recovery; a static table needs neither extension.

**Method:** Automated server-structure/state checks and real-browser hydration/remount inspection. Vary locale/order/query mismatch and record diagnostics; a client directive proves neither SSR absence nor hydration success. [B5, B10, B14](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages); [evidence](./tables-research.md#rendering-responsive-layout-and-scale).

<a id="coverage"></a>
## B-ID coverage

All coverage denotes proposed checks, **not passes**. Applicability follows the [source rubric](./tables-research.md#evaluation-rubric-for-both-ecosystem-stages).

| B-ID / concern | Use cases | Supplemental checks |
| --- | --- | --- |
| B1 Category | [UC1](#uc1), [UC4](#uc4), [UC5](#uc5), [UC7](#uc7) | [S2](#s2) |
| B2 Name/headers | [UC1](#uc1), [UC5](#uc5), [UC6](#uc6), [UC7](#uc7), [UC9](#uc9) | [S2](#s2) |
| B3 Keyboard/focus | [UC1](#uc1), [UC2](#uc2), [UC3](#uc3), [UC4](#uc4), [UC5](#uc5), [UC6](#uc6), [UC7](#uc7), [UC8](#uc8) | [S2](#s2), [S3](#s3) |
| B4 Sort | [UC2](#uc2) | [S2](#s2) |
| B5 Identity | [UC2](#uc2), [UC3](#uc3), [UC4](#uc4), [UC6](#uc6), [UC7](#uc7), [UC8](#uc8) | [S4](#s4) |
| B6 Query scope | [UC2](#uc2), [UC3](#uc3), [UC7](#uc7), [UC9](#uc9) | — |
| B7 Pagination | [UC2](#uc2), [UC3](#uc3) | — |
| B8 Async | [UC3](#uc3), [UC7](#uc7), [UC8](#uc8) | — |
| B9 Selection | [UC3](#uc3), [UC4](#uc4) | — |
| B10 Ownership | [UC2](#uc2), [UC3](#uc3), [UC4](#uc4), [UC6](#uc6), [UC8](#uc8) | [S4](#s4) |
| B11 Layout | [UC1](#uc1), [UC6](#uc6) | [S2](#s2) |
| B12 Partial DOM | [UC5](#uc5), [UC6](#uc6), [UC9](#uc9) | [S2](#s2), [S3](#s3) |
| B13 Extensions | [UC7](#uc7), [UC8](#uc8) | [S2](#s2) |
| B14 Lifecycle/content | [UC8](#uc8), [UC9](#uc9) | [S3](#s3), [S4](#s4) |
| B15 Scale | — | [S3](#s3) |
| B16 Provenance | — | [S1](#s1) |
