---
component: accordion
resource: use-cases-and-test-specifications
research-date: 2026-11-13
status: proposed-unexecuted
---

# Accordion use cases and tests

These cases derive from the [accordion research](./accordion-research.md#synthesis-and-acceptance-criteria)
and support the [implementation guide](./accordion.md). They are hypothetical task
scenarios, not observed user sessions. **Every test below is proposed and unexecuted.**
Each case states observable behavior rather than prescribing a DOM lifecycle strategy.

UC1–UC3 cover common reading, navigation and continuity. Apply the other cases only to
features the product supports. Stable UC IDs identify scenarios; B IDs refer to the
[baseline rubric](./accordion-research.md#evaluation-rubric). “Required” means required
for the stated fixture/contract, not that every optional feature must exist.

## UC1 Find and compare information

**Goal/context:** a shopper compares delivery and returns policies. Applies to related
reference content; the default fixture allows multiple open panels and all closed.

**Start:** both named sections are closed, with meaningful visible headings. No data
fetching or form behavior is needed for this fixture.

**Actions:** open Delivery; read it; open Returns; compare; close Delivery; reopen it.

**Outcomes:** both sections can be read together, only the activated section toggles,
labels remain recognizable, and opening does not move focus into content. Closing one
does not close or reset the other. Keyboard focus after pointer use follows the target
platform; do not assert universal pointer-focus behavior.

**Fixture UC1-A:** Given both closed, when the two triggers are activated in order,
then both expose expanded state and both contents are available; when Delivery is
activated again, only it closes.

**Variations:** UC1-B uses a deliberately exclusive fixture and expects only the latest
accepted panel open; it tests policy, not suitability for comparison. UC1-C uses long
translated labels and narrow/zoomed layout; labels and content remain readable. Evaluate
visible sections as a product alternative with representative users, not a unit test.

**Ownership/testing:** component owns transitions and independent state; application
owns pattern choice and labels. Automate state/DOM checks; inspect responsive layout
in-browser; task suitability needs user evaluation. **Rubric:** B1, B4, B13.

## UC2 Read and operate without a pointer

**Goal/context:** a keyboard or screen-reader user reads sections and follows their
links. Applies to all interactive accordions; use native or custom semantics as appropriate.

**Start:** two closed sections inside a form. The first panel contains a link and an
input; a submit button exists outside the accordion. The custom fixture uses a heading
with a non-submit trigger and a paired panel.

**Actions:** Tab to the first trigger; press Enter; Tab through its controls; reach the
next trigger. Return to the first trigger and press Space to close it; continue tabbing.

**Outcomes:** activation toggles once without submitting; expanded state and names match
presentation; focus remains useful and visible. Open content is reachable; collapsed
controls are skipped. Tab order continues normally without trapping or forcing a tablist
interaction model. Screen-reader heading navigation reaches the intended section labels.

**Fixture UC2-A:** Given focus on the first trigger and zero submissions, when Enter
opens it and Space later closes it, then two state changes occur, submissions remain
zero, and collapsed descendants are not reached by subsequent Tab navigation.

**Variations:** UC2-B supplies adjacent secondary actions: activating them does not
toggle the section. UC2-C tests a disabled trigger with pointer and keyboard using its
documented focus policy. UC2-D exercises supported arrow keys inside nested instances:
only the owning group responds, and text-field keys remain available to the field.

**Ownership/testing:** component and consumer composition share responsibility. Automate
DOM/event checks; use browser keyboard tests for focus and manual screen-reader tests
for names/reading/navigation. A DOM role assertion does not prove usability. **Rubric:**
B2, B3, B5, B13; optional nested keys B14.

## UC3 Return to unfinished work

**Goal/context:** a person pauses address entry to read another section, then returns.
Applies when panels contain editable or otherwise stateful content.

**Start:** Address is open with a partly completed text field and a selected option;
Help is closed. The fixture promises preservation on close.

**Actions:** enter an address and select an option; close Address; open Help; return
to Address. Repeat after the application reorders sections without changing their keys.

**Outcomes:** entered values and intended child state remain attached to Address.
Reordering does not transfer state to a different section. Closing does not implicitly
submit, reset or revalidate the entire form.

**Fixture UC3-A:** Given Address contains `12 Oak Road` and option `Home`, when it closes
and reopens, then those exact values remain regardless of whether preservation uses
retained DOM or externally stored state.

**Variations:** UC3-B checks a documented destructive-close mode with disposable content;
expect its declared reset rather than treating it as a failure of that mode. UC3-C
replaces Address with a genuinely new identity; stale values must not leak into the new
item. UC3-D verifies any promised hidden-effect suspension separately from value retention.

**Ownership/testing:** component documents lifecycle; application owns external form data
and identity. Automate observable values across transitions; inspect effects only when
the contract promises suspension/cleanup. **Rubric:** B7, B8.

## UC4 Correct an error in hidden content

**Goal/context:** a person submits a form and needs to correct an invalid field inside
a collapsed section. Applies to accordion/form integration, not every accordion.

**Start:** Address is collapsed and contains an invalid required postcode; a different
field already contains valid user-entered data. The application exposes validation errors.
Use a flat fixture first; enable a nested Billing → Address variant only if supported.

**Actions:** submit the form or activate its error-summary link; correct the postcode;
submit again.

**Outcomes:** the application reveals the necessary panels, waits for committed state
and field availability, then focuses the postcode with its label/error accessible.
Existing values remain. Group rules are preserved. If the owner refuses expansion,
show an actionable explanation or alternative; never claim the field was focused.

**Fixture UC4-A:** Given the hidden invalid postcode, when its error-summary link is
activated, then Address becomes visibly expanded before the postcode receives focus,
its error is associated, and the unrelated valid field retains its value.

**Variations:** UC4-B uses lazy nested panels and verifies outer-to-inner revelation.
UC4-C rejects the controlled opening request: state stays consistent, focus remains on
an available control, and the error remains discoverable through the fallback. UC4-D
uses native form validation and verifies that reveal coordination works even when an
invalid control prevents a submit callback. UC4-E removes the target during reveal:
use a meaningful fallback rather than focusing a stale reference.

**Ownership/testing:** application orchestrates validation/reveal; component exposes
state/refs and safe focus behavior. Real-browser tests cover timing and native validation;
manual testing covers error announcements. **Rubric:** B4, B6, B8, B9.

## UC5 Change direction while content changes

**Goal/context:** a reader opens an answer, changes their mind, then opens it again while
an image or fetched result arrives. Applies to dynamic content; motion variants are optional.

**Start:** one closed panel contains delayed content. Run both animated and no-motion
fixtures, using a deterministic delayed response rather than arbitrary sleep durations.

**Actions:** open, close and reopen before any animation completes; resolve the delayed
content; resize the viewport. Separately, collapse externally while focus is in the panel.

**Outcomes:** the latest accepted state settles; expanded content fits its current size;
no stale callback hides it or leaves fixed-height clipping. Exiting content does not
leave invisible keyboard targets. External collapse recovers focus before hiding;
ordinary toggling does not steal focus from unrelated content.

**Fixture UC5-A:** Given a delayed image and motion enabled, when open/close/open is
followed by image completion, then the panel remains expanded, all content is reachable,
and no obsolete completion changes its state.

**Variations:** UC5-B enables reduced motion or zero duration and expects the same final
state and cleanup. UC5-C cancels motion or removes the node mid-transition: no stale
work or invalid focus remains. UC5-D fires a descendant transition completion: it must
not incorrectly settle the panel. UC5-E grows nested content while already expanded.

**Ownership/testing:** component owns transition cleanup and focus exclusion; application
owns content requests. Use real-browser geometry/focus tests, plus fake clocks or controlled
completion events where meaningful. No generic speed threshold is implied. **Rubric:** B6,
B11, B12.

## UC6 Follow a link or search result

**Goal/context:** a reader reaches a passage through a URL fragment or browser search.
Applies only where discoverable hidden content and revelation are supported.

**Start:** the target passage exists in a collapsed retained panel. Keep fragment and
browser-search fixtures separate: support for one does not establish the other.

**Actions:** navigate to the target fragment; separately search for a unique hidden phrase.
For SSR-capable native disclosure, also toggle before hydration completes.

**Outcomes:** available target content becomes visible and component state agrees with
that visibility. Fragment navigation scrolls appropriately; do not prescribe focus transfer
for browser find. Native/pre-hydration changes reconcile without unexplained collapse.

**Fixture UC6-A:** Given the retained passage with an ID, when its fragment link is
followed, then every required ancestor is expanded, the passage is reachable in view,
and the controlling expanded states agree with the visible content.

**Variations:** UC6-B executes browser find manually in each supported browser. UC6-C
rejects or delays a controlled reveal: no lasting split between visibility and state;
apply a documented fallback. UC6-D uses unmounted or absent content: document that browser
find cannot locate absent text and test the application's separate loading/navigation
path if provided. UC6-E uses several nested ancestors and independent accordion roots.

**Ownership/testing:** application owns routing; browser and component cooperate on search.
Automate supported fragment/SSR paths; real browser-find and assistive-technology behavior
need explicit manual checks. **Rubric:** B7, B10, B14.

## UC7 Continue when available sections change

**Goal/context:** a person continues working when a prerequisite changes or a section is
removed. Applies to dynamic item sets, disabled state or minimum-open policies.

**Start:** section A is open with focus inside it; B is available. Use a single-open,
minimum-one fixture only for the policy variation, not as the default accordion behavior.

**Actions:** the application removes A, disables a trigger, or changes the available
items while a controlled opening request is pending.

**Outcomes:** identities remain stable, focus moves to a meaningful surviving control
before its target disappears, and user availability differs from locked-open behavior.
Rejecting a request leaves committed visual/accessible state consistent. If no eligible
item remains, report an unsatisfied policy with a useful empty state instead of opening
unrelated content or inventing eligibility.

**Fixture UC7-A:** Given focus in A and B's surviving trigger, when A is removed, then
focus recovers to B's trigger (the fixture's declared fallback), no reference targets
removed content, and expansion state excludes A.

**Variations:** UC7-B attempts to close the last required-open item: it remains open and
unavailable collapse is conveyed. UC7-C disables an open trigger: preserve useful content
unless the declared policy explicitly changes it. UC7-D removes every eligible item:
show the defined empty-state/policy result. UC7-E resolves two application permission
requests out of order: the older response cannot override the latest accepted intent.

**Ownership/testing:** component manages registry, state requests and focus hooks;
application owns availability/permission decisions and the empty-state policy. Automate
state and rejection ordering, then verify focus in-browser. **Rubric:** B4, B5, B6, B7.

## Coverage and supplemental checks

This map prevents the scenarios from replacing broader requirements. Apply optional
checks only to supported claims. Every mapped test still has status **pending**.

| Rubric / concern | Cases or supplemental check |
| --- | --- |
| B1 Pattern suitability | UC1; representative user task evaluation |
| B2 Semantics and relationships | UC2; rendered heading/name/ID inspection |
| B3 Keyboard operation | UC2 |
| B4 Expansion invariants | UC1, UC4, UC7 |
| B5 Availability | UC2-C, UC7 |
| B6 Focus recovery | UC4, UC5, UC7 |
| B7 State ownership and identity | UC3, UC6, UC7 |
| B8 Preservation and lifecycle | UC3, UC4; S3 profiling where needed |
| B9 Hidden validation | UC4 |
| B10 SSR and hydration | UC6; S1 |
| B11 Dynamic sizing and interruption | UC5 |
| B12 Reduced motion | UC5-B |
| B13 Theme, locale and accessibility | UC1-C, UC2; S2 |
| B14 Optional navigation and revelation | UC2-D, UC6; S4 |
| B15 Interoperability and performance unknowns | S2, S3; targeted browser checks in applicable cases |

**S1 — Rendering:** verify unique stable IDs, initial expansion, multiple roots, streaming
or reordered content and claimed no-JavaScript fallback in the deployed renderer.

**S2 — Presentation and interoperability:** exercise actual themes, forced colors, long
labels, RTL, zoom/reflow and intended browser/screen-reader combinations. Validate the
adopted contrast, focus and target-size requirements with their applicable exceptions.

**S3 — Workload:** profile realistic content under the offered retention/mount policies;
record first-open and repeated-interaction costs, layout, memory and effect lifecycle.
Do not infer a performance advantage from code structure or invent universal budgets.

**S4 — Other optional features:** test show/hide-all against exclusive/minimum-open
policies, restored preferences against removed identities, and required content in print.

Record results per fixture/variation with implementation version, browser/environment,
expected and observed outcomes, status, and evidence link. Keep source inspection,
automation, manual accessibility and user research results distinguishable. A library
record referring to B6 is not evidence that it passed UC4 or UC7.
