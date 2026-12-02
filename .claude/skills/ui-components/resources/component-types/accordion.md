---
component: accordion
resource: implementation-guide
research-date: 2026-11-13
research: ./accordion-research.md
use-cases: ./accordion-use-cases.md
---

# Accordion implementation guide

Use an accordion when people need to scan related section titles and reveal selected
content. Prefer visible sections when comparison or essential instructions would
otherwise be obscured. Independent disclosures or native details/summary may meet
simpler needs. This guide distills the [completed research](./accordion-research.md#synthesis-and-acceptance-criteria);
its defaults are design recommendations, not universal standards or library guarantees.

**Read this first for implementation.** Use the [scenario reference](./accordion-use-cases.md)
to design tests. Consult the [Vue evidence](./accordion-research.md#vue-implementation-evidence)
or [React evidence](./accordion-research.md#react-implementation-evidence) only when
choosing or adapting a library. Research is dated 13 November 2026; no component,
browser, assistive-technology or performance tests were executed for this guide.
The scenarios are proposed design fixtures, not findings from user studies.

## Recommended starting behavior

For ordinary reference content, allow multiple sections open and allow all to close.
Opening a section should preserve focus on its trigger; closing and reopening should
preserve the person's entered data. Use stable item identities and let open content
size naturally. Make animation optional and respect reduced-motion preferences.

These defaults serve comparison and continuity. Exclusive expansion, required-open
sections, destructive close and automatic opening need a specific use case. A URL,
restored preference or validation error can justify initial expansion, provided the
initial server/client state and application policy agree. Do not hide essential
instructions behind disabled or difficult-to-discover controls.

For custom accordions, compose a correctly leveled heading with a non-submit button
and a paired content panel. Expose the trigger's expanded state and panel relationship.
Keep secondary interactive actions outside the trigger. Enter/Space activates once;
Tab/Shift+Tab follow normal document order and skip unavailable panel contents.
Supplemental arrow navigation is optional; exclusivity does not imply tab roles.
Native details uses its own semantics and needs browser/assistive-technology checks.
[Semantics and evidence](./accordion-research.md#semantics-interaction-and-accessibility).

## Core user scenarios

### UC1 — Find and compare information

A reader opens “Delivery” and “Returns” to compare them. With the reference-content
default, both remain available, the first section does not reset, and focus does not
jump into the newly opened content. Closing either leaves the other unchanged.
If comparison is the main task, consider displaying both sections without disclosure.
[Test UC1](./accordion-use-cases.md#uc1-find-and-compare-information).

### UC2 — Read and operate without a pointer

A person tabs to a section heading, expands it, follows a link within it, and continues
to the next heading. Controls have meaningful names and visible focus; toggling does
not submit an enclosing form. Collapsed controls are absent from keyboard navigation.
Screen-reader reading order and names require manual verification as well as DOM checks.
[Test UC2](./accordion-use-cases.md#uc2-read-and-operate-without-a-pointer).

### UC3 — Return to unfinished work

A person enters an address, closes that section, consults another and returns.
Their edits remain. This is a preservation requirement, not a requirement that a
particular DOM subtree stay mounted. Local state, external state and retained rendering
can satisfy it differently; document any intentional loss of disposable content.
[Test UC3](./accordion-use-cases.md#uc3-return-to-unfinished-work).

## Integration scenarios

These apply when the product includes the corresponding capability. They are not
reasons to add forms, routing or nested accordions to a simple reference component.

| Case | Person's goal | Required outcome when supported |
| --- | --- | --- |
| [UC4 — Correct a hidden error](./accordion-use-cases.md#uc4-correct-an-error-in-hidden-content) | Reach an invalid field after submitting | Reveal containing panels, preserve data, wait for the field, then focus it with its error available. |
| [UC5 — Change direction](./accordion-use-cases.md#uc5-change-direction-while-content-changes) | Reverse a toggle while content loads | The latest accepted state wins; no clipped content, stuck animation or invisible focus targets remain. |
| [UC6 — Follow a destination](./accordion-use-cases.md#uc6-follow-a-link-or-search-result) | Reach a linked or searched passage | Reveal available content consistently, or provide a clear fallback when content is missing or opening is refused. |
| [UC7 — Continue after a change](./accordion-use-cases.md#uc7-continue-when-available-sections-change) | Keep working when sections become unavailable or disappear | Preserve identity and useful focus, reconcile open-state policy, and explain blocked actions. |

The detailed cases separate starting state, actions, outcomes and variations. Use them
to exercise interactions between behaviors; the rubric remains the coverage backstop.

## Keep the API proportional to the task

The minimal contract needs stable item keys, expansion state, ownership, composition,
and a clear change notification. Pick one ownership model per instance:

- **Uncontrolled:** an initial value seeds internally owned state once.
- **Controlled:** the component requests a next value; the owner supplies the accepted
  value. A refused request must not leave visual and accessible state disagreeing.

A multi-value representation can express both expansion modes, but the exact framework
API is a design choice. Document empty-state and cardinality rules. “Cannot close the
last item” does not automatically initialize one open item or validate external values.

Allow the caller to supply heading level, labels, content and stable ID overrides.
Custom composition must preserve semantics, event wiring and refs. Disabled activation
must be enforced for keyboard and pointer input; locked-open and disabled are distinct.
Availability should not implicitly disable fields inside an otherwise useful open panel.

Add minimum-open rules, programmatic revelation, first-open mounting, destructive
unmounting, bulk controls or transition callbacks only when required. Request IDs and
separate request/commit/settled events are advanced orchestration options, not mandatory
API surface. The [expanded API proposal](./accordion-research.md#framework-independent-api-outline)
explores these choices; it is not an adapter contract every library implements.

## State, focus and rendering decisions

Keep expansion state distinct from animation presence. When an external action hides
focused content, recover focus to a meaningful surviving control before hiding it.
Do not move focus from elsewhere on the page merely because a panel changes.
A visually hidden or exiting subtree must not leave invisible keyboard targets.

Choose and document eager retention, first-open retention or unmount-on-close according
to content needs. Preserving state and suspending hidden effects are separate decisions.
Do not assume CSS hiding stops effects or that removing content improves performance
for the actual workload. Let expanded content return to intrinsic size, and handle
transition interruption, zero duration, dynamic height and teardown.

Applications own form validation, persistence, fetching, routing and error revelation.
For hidden invalid fields, coordinate validation early enough to reveal the field;
opening only in a submit callback may be too late. Reveal nested ancestors in order
and focus only after accepted expansion and mounting. A rejected reveal needs a
visible alternative, not an attempt to focus missing content.
[Rendering rationale](./accordion-research.md#rendering-lifecycle-and-resilience).

## Verify and investigate selectively

Start with UC1–UC3. Add applicable integration cases, then use the
[coverage map](./accordion-use-cases.md#coverage-and-supplemental-checks) for SSR,
theme/accessibility and performance checks that scenarios alone do not establish.
Automate state, events and DOM invariants where possible; use real browsers for focus,
layout and transitions, and manual assistive-technology testing for the final experience.

Do not infer library suitability from its feature name or an inventory link. Check
its exact version, defaults, controlled-state behavior, heading composition and retention
policy. Wrapper libraries can share the same primitive and the same limitations.
The [comparison](./accordion-research.md#cross-library-comparison-against-b1b15) records
source/documentation findings, not a tested winner. Recheck version-sensitive findings
against the dependency actually chosen.

## Refresh this resource

The executable workflow now lives in `accordion-research.md`; this file is the reading
entry point. Run from the repository root:

```sh
claudine sequence .agents/skills/ui-components/resources/component-types/accordion-research.md
```

The four research stages maintain the evidence and use-case handoff, then regenerate
this guide and the scenario reference during synthesis. The shared workflow for other
component types is unchanged during this trial.
