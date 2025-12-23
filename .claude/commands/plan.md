---
description: Create a detailed multi-phase plan with sub-agent ownership and parallel reviews for VueJS component library development
---

# Multi-Phase Planning with Sub-Agent Review (VueJS Vapor Edition)

You have been asked to create a comprehensive implementation plan for the Beautiful Things component library. This command orchestrates a sophisticated planning workflow that leverages specialized sub-agents for domain expertise and parallel review.

**IMPORTANT:** Use the TodoWrite tool to track your progress through these steps.

## Overview

This planning workflow:

1. Gathers requirements and analyzes the task
2. Creates a detailed plan with phases and assigns principal owners
3. Launches parallel reviews by domain specialists
4. Consolidates feedback and identifies parallelization opportunities
5. Produces a final, implementation-ready plan

## Available Sub-Agents (Principal Owners)

| Sub-Agent | Domain | Assign When |
|-----------|--------|-------------|
| **Frontend Developer** | Vue components, Composition API, Vapor Mode optimization | Component implementation, composables, reactive state |
| **Schema Architect** | Type systems, component prop design, TypeScript utilities | Prop interfaces, type-safe APIs, generic component types |
| **Feature Tester (TypeScript)** | Vitest testing, runtime + type tests | Testing strategy, TDD workflow, type test design |

**Note:** Backend/Database/Rust agents are NOT used in this component library project.

---

## Prerequisites

Before starting:

1. **Ensure required directories exist:**

   ```bash
   mkdir -p .ai/plans .ai/logs
   ```

2. **Verify sub-agent definitions are accessible:**

   These commands require sub-agent definitions in one of these locations:
   - `.claude/agents/` (project-level, preferred)
   - `~/.claude/agents/` (user-level, fallback)

   Required agent files:
   - `agents/frontend-developer.md`
   - `agents/schema-architect.md`
   - `agents/feature-tester-typescript.md`

---

## Step 1: Requirements Gathering

### 1.1 Understand the Task

Ask the user clarifying questions to fully understand what needs to be built:

1. **What component is being built?**
   - Component name and description
   - Primary use case and consumer value
   - Styling approach (unstyled, semantic defaults, full theming)

2. **Who are the users?**
   - Direct consumers (developers using the library)
   - End users (their application users)
   - Accessibility requirements

3. **What are the constraints?**
   - Vapor Mode compatibility (non-negotiable)
   - UnoCSS preset integration requirements
   - Browser support (modern browsers assumed)
   - Performance targets (VDOM bypass benefits)

### 1.2 Identify Requirements

Document both functional and non-functional requirements:

**Functional Requirements (FR):**

- What the component should DO
- Props API and type signatures
- Events emitted (with payloads)
- Slots provided (with scope)
- Composable functionality (if applicable)
- UnoCSS classes and theme variables

**Non-Functional Requirements (NFR):**

- Performance (reactivity efficiency, DOM updates)
- Accessibility (ARIA attributes, keyboard navigation, screen reader support)
- Type Safety (100% TypeScript, IDE autocomplete)
- Developer Experience (clear prop names, helpful error messages)
- Vapor Mode Compatibility (no incompatible patterns)
- Theme Flexibility (CSS variable overrides, dark mode)

### 1.3 Codebase Analysis

Use the Task tool with `subagent_type=Explore` to understand the current codebase:

```
Explore the codebase to understand:
1. Existing component patterns and file structure
2. Current UnoCSS preset configuration (presetBeautifulThings)
3. Storybook setup and story patterns
4. Testing infrastructure (Vitest configuration)
5. TypeScript configuration and type utilities
6. Build pipeline (Vite, library mode)
```

---

## Step 2: Create the Initial Plan

### 2.1 Plan Structure

Create a plan document at `.ai/plans/YYYY-MM-DD.plan-name.md`:

```markdown
# [Component Name] Implementation Plan

**Created:** [Date]
**Status:** Draft - Awaiting Review

## Executive Summary

[2-3 sentence overview of what this plan accomplishes]

## Requirements

### Functional Requirements

| ID | Requirement | Priority | Owner |
|----|-------------|----------|-------|
| FR-1 | [requirement] | High/Med/Low | [sub-agent] |
| FR-2 | [requirement] | High/Med/Low | [sub-agent] |

### Non-Functional Requirements

| ID | Requirement | Target | Owner |
|----|-------------|--------|-------|
| NFR-1 | [requirement] | [metric] | [sub-agent] |
| NFR-2 | [requirement] | [metric] | [sub-agent] |

## Component Architecture

### Component API

**Props:**
```typescript
interface ComponentProps {
  // Define all props with types
}
```

**Events:**
```typescript
// Define emitted events with payloads
```

**Slots:**
```typescript
// Define slots with scope
```

### UnoCSS Integration

**Theme Variables:**
- `--bt-component-*` variables needed
- Default values in preset preflights

**Shortcuts:**
- `bt-component-*` semantic aliases
- Dynamic class patterns (must be safelisted)

**Safelist Requirements:**
- List all dynamic classes that must be added to preset

### Data Flow

[How props/events/slots interact, reactive state management]

## Phases

### Phase 1: [Phase Name]

**Principal Owner:** [Frontend Developer/Schema Architect/Feature Tester]

**Goal:** [What this phase accomplishes]

**Dependencies:** None / [list dependencies]

**Blast Radius:** [Test scope - glob pattern or empty string for all tests]

**Deliverables:**
- [Deliverable 1]
- [Deliverable 2]

**Technical Details:**
- Files to create/modify (exact paths)
- Component structure (`<script setup>`, Composition API)
- Composables to create (if any)
- UnoCSS preset updates (shortcuts, safelist, preflights)
- Storybook stories to create

**Acceptance Criteria:**
- [ ] [Criterion 1 - must be verifiable]
- [ ] [Criterion 2 - must be verifiable]

---

### Phase 2: [Phase Name]

[Repeat structure - include Blast Radius field]

---

## Blast Radius Analysis

For each phase, determine the **blast radius** - the scope of tests that should be run to verify both new functionality AND detect unintended downstream effects.

### How to Determine Blast Radius

1. **Identify direct test files:**
   - Tests for components/composables being created/modified
   - Example: `pnpm test BtButton` for button changes

2. **Identify downstream dependencies:**
   - What components import/depend on the code being changed?
   - What tests cover those dependent components?

3. **Construct the test command:**
   - Use `pnpm test [component-name]` for isolated changes
   - Use `pnpm test` (full suite) for shared utilities/composables

4. **Use full test suite for foundational changes:**
   - If changes affect shared types, composables, or preset
   - If unsure about impact scope
   - Empty string `""` or `pnpm test` runs ALL tests

### Blast Radius Examples

| Change Type | Blast Radius |
|-------------|--------------|
| New standalone component | `pnpm test BtNewComponent` |
| Shared composable | `pnpm test` (full suite) |
| UnoCSS preset changes | `pnpm test` (full suite) |
| Component prop changes | `pnpm test BtComponent` + dependent components |
| TypeScript type utilities | `pnpm test` (full suite - types affect everything) |

---

## Cross-Cutting Concerns

### Testing Strategy
- **Runtime tests:** Vitest with `describe`/`it` blocks for behavior
- **Type tests:** Type-level assertions for prop interfaces, generics
- **Component tests:** Mount components, test props/events/slots
- **Composable tests:** Test reactive state, lifecycle hooks
- **Storybook:** Interactive examples, visual regression (future)

### Accessibility Strategy
- **Semantic HTML:** Use correct elements (`<button>`, `<input>`, etc.)
- **ARIA attributes:** Roles, labels, descriptions, states
- **Keyboard navigation:** Focus management, keyboard shortcuts
- **Screen readers:** Meaningful announcements, live regions
- **Color contrast:** WCAG AA minimum (theme defaults)

### UnoCSS Preset Integration
- **Theme Layer:** CSS variables as source of truth
- **Shortcuts Layer:** Semantic component aliases (e.g., `bt-btn`)
- **Safelist:** Dynamic classes must be added to preset config
- **Preflights:** Inject default CSS variable values
- **Prefix:** All utilities/shortcuts use `bt-` prefix

### Vapor Mode Compatibility
- **Avoid:** `v-model` modifiers, recursive components, teleport (check compatibility)
- **Prefer:** `defineModel()`, explicit event handling, direct DOM refs
- **Test:** Build with Vapor Mode enabled to catch incompatibilities
- **Document:** Note any known Vapor Mode limitations

### Type Safety & DX
- **Prop types:** Strict TypeScript interfaces with JSDoc comments
- **Generic components:** Type-safe slot props, event payloads
- **IDE autocomplete:** Export types, use `withDefaults()` for defaults
- **Error messages:** Runtime validation with helpful error messages

### Storybook Documentation
- **Stories:** One story per variant/state
- **Controls:** Interactive prop editing
- **Args:** Sensible defaults for exploration
- **Docs:** Auto-generated from JSDoc and types

## Parallelization Opportunities

[Phases that can be executed in parallel]

| Parallel Group | Phases | Reason |
|----------------|--------|--------|
| Group A | Phase 1, Phase 2 | No dependencies |
| Group B | Phase 3 | Depends on Group A |

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| [Risk 1] | High/Med/Low | [Mitigation strategy] |

## Open Questions

- [ ] [Question 1]
- [ ] [Question 2]
```

### 2.2 Assign Principal Owners

For each phase and requirement, assign a principal owner based on:

| Content Type | Primary Owner | Secondary |
|--------------|---------------|-----------|
| Vue component implementation | Frontend Developer | - |
| Composables, reactive state | Frontend Developer | - |
| Component prop interfaces, type utilities | Schema Architect | Frontend Developer |
| Testing strategy, runtime + type tests | Feature Tester (TypeScript) | Frontend Developer |
| UnoCSS preset configuration | Frontend Developer | - |
| Storybook stories | Frontend Developer | - |
| Accessibility implementation | Frontend Developer | - |

---

## Step 3: Parallel Sub-Agent Reviews

**CRITICAL:** Launch ALL reviews in PARALLEL using multiple Task tool calls in a single message.

### 3.1 Review Prompts

For each sub-agent with assigned ownership, create a review task:

**Frontend Developer Review:**

```typescript
Task({
    subagent_type: "general-purpose",
    description: "Frontend/Vue review of [plan-name]",
    model: "claude-sonnet-4-5-20250929",
    run_in_background: true,
    prompt: `You are the Frontend Developer sub-agent reviewing a plan.

## First: Activate Skills
Activate relevant Vue/frontend skills based on task type:
- \`vue-vapor\` - For Vapor Mode specific patterns
- \`vue-composition-api\` - For Composition API patterns
- \`unocss\` - For UnoCSS preset and styling
- \`typescript\` - For type safety concerns
- \`vitepress\` or \`storybook\` - For documentation

## Context
Read your expertise guidelines in: .claude/agents/frontend-developer.md

## Plan to Review
Read the plan at: .ai/plans/YYYY-MM-DD.plan-name.md

## Your Review Focus
Review ALL sections where Frontend Developer is assigned as owner, plus:

1. **Component Architecture**
   - Is the component API intuitive and composable?
   - Are props, events, and slots well-designed?
   - Is \`<script setup>\` used correctly?
   - Is Composition API used idiomatically?

2. **Vapor Mode Compatibility**
   - Are there any incompatible patterns (check Vapor docs)?
   - Is \`defineModel()\` used instead of complex \`v-model\`?
   - Are refs and reactive state minimal?
   - Is there unnecessary Virtual DOM overhead?

3. **UnoCSS Integration**
   - Are theme variables correctly defined (\`--bt-*\`)?
   - Are shortcuts semantic and reusable?
   - Are dynamic classes added to safelist?
   - Are preflights injecting defaults correctly?
   - Is the \`bt-\` prefix used consistently?

4. **Accessibility**
   - Are ARIA attributes correct and sufficient?
   - Is keyboard navigation implemented?
   - Are focus states visible and logical?
   - Is the component screen reader friendly?
   - Are color contrasts WCAG AA compliant?

5. **Type Safety**
   - Are prop types strict and well-documented?
   - Are generics used correctly (if applicable)?
   - Will IDE autocomplete work well?
   - Are type exports correct for consumers?

6. **Developer Experience**
   - Is the component API intuitive?
   - Are defaults sensible?
   - Are error messages helpful?
   - Is the component easy to theme/customize?

7. **Storybook Integration**
   - Are stories planned for all variants?
   - Are controls configured for interactive testing?
   - Are args defaults sensible?

8. **Performance Considerations**
   - Is reactivity efficient (no unnecessary watchers)?
   - Are computed properties used correctly?
   - Is there unnecessary re-rendering potential?
   - Are Vapor Mode benefits maximized?

## Output Format
Return your review as:

### Frontend Developer Review

**Overall Assessment:** [Approve / Approve with Changes / Request Revision]

**Strengths:**
- [strength 1]
- [strength 2]

**Concerns:**
- [concern 1 with suggested fix]
- [concern 2 with suggested fix]

**Suggested Changes:**
1. [specific change to plan]
2. [specific change to plan]

**Parallelization Notes:**
- [which frontend phases can run in parallel]
- [dependencies to be aware of]

**Missing Considerations:**
- [anything overlooked]`
})
```

**Schema Architect Review:**

```typescript
Task({
    subagent_type: "general-purpose",
    description: "Type system/API design review of [plan-name]",
    model: "claude-sonnet-4-5-20250929",
    run_in_background: true,
    prompt: `You are the Schema Architect sub-agent reviewing a plan.

## Context
Read your expertise guidelines in: .claude/agents/schema-architect.md

## Plan to Review
Read the plan at: .ai/plans/YYYY-MM-DD.plan-name.md

## Your Review Focus
Review ALL sections where Schema Architect is assigned as owner, plus:

1. **Type System Design**
   - Are prop interfaces well-defined and strict?
   - Are discriminated unions used appropriately?
   - Are generic types correct (for polymorphic components)?
   - Are type exports correct for consumer imports?

2. **API Design**
   - Is the prop API intuitive and type-safe?
   - Are prop names descriptive and conventional?
   - Are event payloads correctly typed?
   - Are slot props correctly scoped and typed?

3. **Type Safety**
   - Can invalid states be represented? (they shouldn't be)
   - Are type guards needed (for runtime validation)?
   - Are type utilities reusable across components?
   - Is IDE autocomplete maximized?

4. **Component Polymorphism**
   - If component is polymorphic (e.g., \`as\` prop), is typing correct?
   - Are generic constraints appropriate?
   - Are slot types correctly propagated?

5. **Validation Strategy**
   - Is validation at component boundaries (prop validators)?
   - Are business rules encoded in types vs runtime checks?
   - Are error messages informative?

6. **TypeScript Integration**
   - Are types compatible with Vue 3.6+ Vapor Mode?
   - Is \`defineProps\` with type parameter used?
   - Is \`withDefaults()\` used for optional props?
   - Are JSDoc comments provided for IDE hints?

7. **Evolution & Versioning**
   - How will prop types evolve?
   - Is backwards compatibility considered?
   - Are breaking changes identified?

## Output Format
Return your review as:

### Schema Architect Review

**Overall Assessment:** [Approve / Approve with Changes / Request Revision]

**Strengths:**
- [strength 1]
- [strength 2]

**Concerns:**
- [concern 1 with suggested fix]
- [concern 2 with suggested fix]

**Suggested Changes:**
1. [specific change to plan]
2. [specific change to plan]

**Parallelization Notes:**
- [which type/API phases can run in parallel]
- [dependencies to be aware of]

**Missing Considerations:**
- [anything overlooked]`
})
```

**Feature Tester Review (TypeScript):**

```typescript
Task({
    subagent_type: "general-purpose",
    description: "TypeScript testing strategy review of [plan-name]",
    model: "claude-sonnet-4-5-20250929",
    run_in_background: true,
    prompt: `You are the Feature Tester (TypeScript) sub-agent reviewing a plan.

## First: Activate Skills
Activate the \`vitest\` and \`typescript-testing\` skills before proceeding with the review.

## Context
Read your expertise guidelines in: .claude/agents/feature-tester-typescript.md

## Plan to Review
Read the plan at: .ai/plans/YYYY-MM-DD.plan-name.md

## Your Review Focus
Review the TypeScript testing strategy and ensure comprehensive test coverage:

1. **Test Strategy Completeness**
   - Are runtime tests planned (Vitest with describe/it)?
   - Are type tests planned (type-level assertions)?
   - Is TDD workflow incorporated appropriately?
   - Are component mount/interaction tests planned?

2. **Test Coverage**
   - Are happy paths covered?
   - Are edge cases and error conditions addressed?
   - Are accessibility features tested (ARIA, keyboard)?
   - Are all props, events, and slots tested?
   - Are composables tested (if any)?

3. **Test Organization**
   - Are tests colocated with components (or in tests/)?
   - Is test data organized (fixture components)?
   - Are test utilities reusable?

4. **Acceptance Criteria Testability**
   - Can each acceptance criterion be verified by a test?
   - Are there missing criteria that should be added?
   - Are UnoCSS class applications testable?

5. **Testing Dependencies**
   - Is @vue/test-utils configured?
   - Are Happy DOM or JSDOM configured for Vitest?
   - Are type test utilities available?
   - Is Storybook configured for visual testing?

6. **TypeScript-Specific Testing**
   - Are prop type constraints tested (type tests)?
   - Are generic component types tested?
   - Are event payload types tested?
   - Are type exports verified?

7. **Component Library Testing**
   - Are components tested in isolation?
   - Are integration scenarios tested?
   - Is UnoCSS preset integration tested?
   - Is Vapor Mode build tested (no errors)?

## Output Format
Return your review as:

### Feature Tester (TypeScript) Review

**Overall Assessment:** [Approve / Approve with Changes / Request Revision]

**Strengths:**
- [strength 1]
- [strength 2]

**Concerns:**
- [concern 1 with suggested fix]
- [concern 2 with suggested fix]

**Suggested Changes:**
1. [specific change to plan]
2. [specific change to plan]

**Test Scenarios to Add:**
- [missing test scenario 1]
- [missing test scenario 2]

**Missing Considerations:**
- [anything overlooked]`
})
```

### 3.2 Launch Reviews in Parallel

**IMPORTANT:** Send ALL relevant Task calls in a SINGLE message to run them in parallel.

Only invoke sub-agents that have assigned ownership in the plan.

Example parallel invocation:

```typescript
// All in ONE message for parallel execution
Task({ /* Frontend Developer review */ run_in_background: true })
Task({ /* Schema Architect review */ run_in_background: true })
Task({ /* Feature Tester (TypeScript) review */ run_in_background: true })
```

### 3.3 Collect Review Results

Use TaskOutput to collect results from all background tasks:

```typescript
TaskOutput({ task_id: "frontend-review-id", block: true })
TaskOutput({ task_id: "schema-review-id", block: true })
TaskOutput({ task_id: "tester-review-id", block: true })
```

---

## Step 4: Consolidation and Optimization

After all reviews complete, perform a final consolidation pass:

### 4.1 Synthesize Feedback

1. **Aggregate Concerns:** Group similar concerns across reviews
2. **Resolve Conflicts:** If reviewers disagree, determine the best path
3. **Prioritize Changes:** Order suggested changes by impact

### 4.2 Update the Plan

Incorporate review feedback into the plan:

1. Update requirement assignments if suggested
2. Modify phase details based on concerns
3. Add missing considerations identified by reviewers
4. Update acceptance criteria
5. Add component-specific considerations:
   - Vapor Mode compatibility checks
   - UnoCSS preset updates (safelist, shortcuts, preflights)
   - Accessibility features
   - Type safety improvements
   - Storybook story enhancements

### 4.3 Finalize Parallelization Analysis

Based on all reviews, create the final parallelization strategy:

```markdown
## Implementation Parallelization Strategy

### Parallel Execution Groups

| Group | Phases | Can Start After | Assignees |
|-------|--------|-----------------|-----------|
| A | 1, 2 | Plan approval | Frontend, Schema |
| B | 3 | Group A complete | Frontend, Tester |

### Parallelization Diagram
```

```text
Timeline:
─────────────────────────────────────────────────────►

Group A: ████████████ (Phase 1 + Phase 2 in parallel)
                     │
Group B:             └──████████ (Phase 3)
```

### Synchronization Points

1. **After Group A:** Component types and API must be finalized
2. **Final:** Full test suite + Storybook build + Vapor Mode build

### 4.4 Update Plan Status

Change the plan status and add the review summary:

```markdown
**Status:** Reviewed - Ready for Implementation

## Review Summary

**Reviews Completed:** [Date]

**Reviewers:**
- Frontend Developer: [Approve/Approve with Changes/Request Revision]
- Schema Architect: [Approve/Approve with Changes/Request Revision]
- Feature Tester (TypeScript): [Approve/Approve with Changes/Request Revision]

**Key Changes from Review:**
1. [Change 1]
2. [Change 2]
3. [Change 3]

**Resolved Concerns:**
- [Concern] → [Resolution]
```

---

## Step 5: Present to User

### 5.1 Summary Report

Present the final plan to the user with:

1. **Executive Summary** - What component will be built
2. **Phase Overview** - High-level view of all phases
3. **Owner Assignments** - Who owns what
4. **Parallelization Strategy** - How to maximize efficiency
5. **Key Risks** - Top risks and mitigations
6. **Open Questions** - Items needing user input

### 5.2 Request Approval

Ask the user to:

1. Review the plan at `.ai/plans/YYYY-MM-DD.plan-name.md`
2. Answer any open questions
3. Approve or request changes

---

## Output Artifacts

This command produces:

| Artifact | Location | Purpose |
|----------|----------|---------|
| Plan Document | `.ai/plans/YYYY-MM-DD.plan-name.md` | Complete implementation plan |
| Review Log | Embedded in plan | Sub-agent feedback |

---

## Example Workflow

```text
User: Create a plan for adding a data table component with sorting and filtering

Main Thread:
├── Step 1: Gather requirements
│   ├── Ask clarifying questions
│   ├── Document FR and NFR
│   └── Explore codebase (existing components, UnoCSS preset)
│
├── Step 2: Create initial plan
│   ├── Draft plan with phases
│   ├── Assign principal owners:
│   │   ├── Frontend Developer: Component implementation, UnoCSS styles
│   │   ├── Schema Architect: Table prop types, generic row/column types
│   │   └── Feature Tester: Test strategy for sorting/filtering logic
│   └── Save to .ai/plans/
│
├── Step 3: Parallel reviews (ALL AT ONCE)
│   ├── Frontend Developer ──────┐
│   ├── Schema Architect ─────────├── Running in parallel
│   └── Feature Tester (TS) ──────┘
│
├── Step 4: Consolidation
│   ├── Synthesize feedback
│   ├── Update plan
│   ├── Finalize parallelization:
│   │   ├── Group A: Types + base component (parallel)
│   │   ├── Group B: Sorting/filtering logic (after Group A)
│   │   └── Group C: Storybook + tests (after Group B)
│   └── Mark as reviewed
│
└── Step 5: Present to user
    └── Request approval
```

---

## Tips for Success

1. **Be thorough in Step 1** - Good requirements lead to good plans
2. **Assign owners carefully** - Match expertise to tasks
3. **Always run reviews in parallel** - This is the key efficiency gain
4. **Don't skip consolidation** - Cross-cutting concerns emerge in review
5. **Document parallelization clearly** - Implementation teams need this
6. **Keep the plan living** - Update as implementation reveals new information
7. **Consider Beautiful Things specifics:**
   - Vapor Mode compatibility is non-negotiable
   - UnoCSS preset must be updated for new components
   - All components need Storybook stories
   - Type safety is critical for library consumers
   - Accessibility is a first-class concern

---

## Next Steps After Planning

Once the plan is approved:

1. **For TDD workflow:** Use `/execute-phase` to implement each phase
2. **For feature workflow:** Use `/add-feature` with the plan as context
3. **For parallel implementation:** Coordinate sub-agents based on parallelization groups
4. **Run tests:** `pnpm test`
5. **Check Storybook:** `pnpm storybook` to verify stories
6. **Build library:** `pnpm build` to ensure Vapor Mode compatibility

---

## ⚠️ CRITICAL: Plan Execution Warning

**If you use `/execute-plan` to implement this plan:**

The `/execute-plan` command uses orchestrator agents to coordinate implementation. **These orchestrators have historically failed by writing completion reports WITHOUT actually creating code.**

**To prevent this failure, your plan MUST:**

1. **Be EXTREMELY specific about files to create:**
   - List EXACT file paths for every file
   - Don't say "create table component" - say "create src/components/BtTable/BtTable.vue, src/components/BtTable/types.ts, src/components/BtTable/index.ts"

2. **Include verification steps in acceptance criteria:**
   - ✅ GOOD: "File `src/components/BtTable/BtTable.vue` exists with BtTable component"
   - ❌ BAD: "Table component implemented"

3. **Specify test count expectations:**
   - ✅ GOOD: "Add 8 unit tests for BtTable sorting logic"
   - ❌ BAD: "Tests cover table component"

4. **List UnoCSS preset updates explicitly:**
   - ✅ GOOD: "Add `bt-table-row-hover` to shortcuts in src/preset.ts, add `bt-table-${size}` to safelist"
   - ❌ BAD: "Update UnoCSS preset"

5. **Specify Storybook stories:**
   - ✅ GOOD: "Create stories/BtTable.stories.ts with 5 stories: Default, Sorted, Filtered, Empty, Loading"
   - ❌ BAD: "Add Storybook stories"

**Why This Matters:**

Orchestrators will verify implementation by:
- Running `ls` on expected files
- Running `grep` on package.json for dependencies
- Running `pnpm test` within the blast radius
- Checking line counts with `wc -l`
- Building Storybook to verify stories exist

If your plan is vague, orchestrators may SIMULATE completion instead of VERIFYING it.

**Example of a GOOD Phase:**

```markdown
### Phase 1: Core Component Structure

**Files to create:**
- `src/components/BtTable/BtTable.vue` - Main table component
- `src/components/BtTable/types.ts` - Table prop interfaces
- `src/components/BtTable/index.ts` - Public exports

**Files to modify:**
- `src/preset.ts` - Add shortcuts: `bt-table`, `bt-table-header`, `bt-table-row`
- `src/preset.ts` - Add safelist: `bt-table-sm`, `bt-table-md`, `bt-table-lg`
- `src/preset.ts` - Add preflights: `--bt-table-border`, `--bt-table-bg`

**Acceptance Criteria:**
- [ ] File `src/components/BtTable/BtTable.vue` exists with >150 lines
- [ ] File `src/components/BtTable/types.ts` exports `TableProps` interface
- [ ] `grep "export \{ BtTable \}" src/components/BtTable/index.ts` succeeds
- [ ] `grep "bt-table:" src/preset.ts` shows shortcut definition
- [ ] `pnpm test BtTable` runs 5+ tests
- [ ] All new tests pass
- [ ] `pnpm build` succeeds (Vapor Mode compatibility)
```

**Example of a BAD Phase:**

```markdown
### Phase 1: Core Component Structure

**Deliverables:**
- Table component
- UnoCSS styles

**Acceptance Criteria:**
- [ ] Component is implemented
- [ ] Styles work
```

The BAD example gives orchestrators no way to verify success, so they'll just write a report claiming success.

---
