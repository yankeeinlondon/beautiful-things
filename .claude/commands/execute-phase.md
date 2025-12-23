---
description: Execute a phase of a detailed TDD plan from .ai/plans/
argument-hint: [phase-number]
---

# Execute Phase Using TDD Workflow

You are now in **TDD Execution Mode**. Your goal is to execute a single phase from a plan following the rigorous 5-Step TDD Workflow.

## Prerequisites

Before starting, ensure:

1. A plan exists in `.ai/plans/` directory
2. You know which phase to execute
3. All previous phases are complete (if applicable)

## Step 0: Load the Testing Skill

Before proceeding, invoke the `unit-testing` skill to load TDD knowledge and Vitest best practices.

Use the Skill tool to activate the skill.

## Step 1: Identify the Phase

Ask the user:

1. **Which plan should we execute?**
   - List available plans in `.ai/plans/`
   - Or ask for the plan filename

2. **Which phase should we execute?**
   - Show available phases from the plan
   - Suggest the next incomplete phase
   - Confirm phase number with the user

3. **Read the plan file:**
   - Use Read tool to load `.ai/plans/[planName].md`
   - Extract the details for the specified phase
   - **Detect phase type:** Is this a design phase or implementation phase?
     - Design phases: Architecture, component design, UnoCSS theme design, planning, research
     - Implementation phases: Code, tests, features, components, composables
   - **Extract the blast radius** for this phase (test scope pattern)
   - If blast radius is empty string `""`, tests will run against entire test suite

4. **Route to appropriate workflow:**
   - If DESIGN phase → Follow Design Phase Workflow (see below)
   - If IMPLEMENTATION phase → Follow TDD Workflow (standard steps)

---

# Design Phase Workflow

**Use this workflow when the phase involves architecture, component design, UnoCSS design, planning, or research.**

## Step 1: Create Log File

**Purpose:** Document the design process and decisions.

**Actions:**

1. **Create log file:**
   - Path: `.ai/logs/YYYY-MM-[planName]-phase[N]-log.md`
   - Create `.ai/logs/` directory if it doesn't exist

2. **Write log file with starting state:**

   ```markdown
   # Phase [N]: [Phase Name] (DESIGN PHASE)

   **Plan:** [planName]
   **Phase:** [N]
   **Started:** [Date and Time]
   **Phase Type:** Design

   ## Phase Overview

   [Copy phase overview from plan]

   ## Design Goals

   [List design goals from the plan]

   ## Repo Starting Position

   **Last local commit:** [git log -1 --format="%H"]
   **Last remote commit:** [git log origin/main -1 --format="%H" 2>/dev/null || echo "N/A"]
   **Branch:** [git branch --show-current]
   **Dirty files:** [git status --short || echo "None"]

   ## Design Work Log

   [This section will be updated as design work progresses]
   ```

3. **Save the log file**

## Step 2: Explore Existing Architecture

**Purpose:** Understand current state before making design decisions.

**Actions:**

1. **Identify relevant files:**
   - Existing components
   - UnoCSS preset configuration
   - Similar patterns in the codebase
   - Related Storybook stories

2. **Read existing documentation:**
   - Component architecture docs
   - Design docs
   - Type definitions

3. **Document findings in log:**

   ```markdown
   ### Existing Architecture Exploration

   **Files reviewed:**
   - `path/to/file` - [purpose]

   **Patterns discovered:**
   - [Pattern 1]
   - [Pattern 2]

   **Constraints identified:**
   - [Constraint 1]
   - [Constraint 2]
   ```

## Step 3: Complete Design Work

**Purpose:** Create design artifacts (documentation, component specs, UnoCSS theme specs).

**Actions:**

1. **Create design artifacts based on phase deliverables:**
   - Component API specifications
   - UnoCSS theme/shortcut definitions
   - Type definitions
   - Storybook story templates
   - Diagrams (as markdown/mermaid)
   - Planning documents

2. **Follow project conventions:**
   - All UnoCSS utilities/shortcuts use `bt-` prefix
   - Components must be Vapor Mode compatible
   - Use Composition API with `<script setup>`

3. **Update log file as you work:**

   ```markdown
   ### Design Artifacts Created

   **[Timestamp]** - Created component spec: [component-name]
   - Path: `docs/components/[name].md`
   - Props: [list]
   - Events: [list]

   **[Timestamp]** - Defined UnoCSS shortcuts: [theme-area]
   - Path: `src/preset/shortcuts.ts`
   - Shortcuts: [list]
   ```

## Step 4: Validate Design

**Purpose:** Ensure design is complete and coherent.

**Actions:**

1. **Review against acceptance criteria:**
   - Check each criterion from the plan
   - Mark as satisfied or note gaps

2. **Check for consistency:**
   - Do all design artifacts align?
   - Are there contradictions?
   - Are naming conventions consistent (bt- prefix)?

3. **Verify completeness:**
   - Are all deliverables from the plan created?
   - Are there open questions that need answering?

4. **Update log file:**

   ```markdown
   ### Design Validation

   **Acceptance Criteria Review:**
   - [x] Criterion 1 - Satisfied
   - [x] Criterion 2 - Satisfied
   - [ ] Criterion 3 - Gap identified: [description]

   **Consistency Check:**
   - All artifacts reviewed for alignment ✅
   - Naming conventions consistent ✅

   **Open Questions:**
   - [Question 1 and proposed answer]
   ```

## Step 5: Close Out Design Phase

**Purpose:** Document completion and prepare for implementation phases.

**Actions:**

1. **Update log file with completion:**

   ```markdown
   ## Phase Completion

   **Completed:** [Date and Time]
   **Duration:** [Time taken]
   **Phase Type:** Design

   ### Design Artifacts Delivered

   **Created:**
   - `path/to/artifact1` - [description]
   - `path/to/artifact2` - [description]

   **Modified:**
   - `path/to/existing-file` - [changes made]

   ### Design Decisions

   **Key decisions made:**
   1. [Decision 1 with rationale]
   2. [Decision 2 with rationale]

   ### Acceptance Criteria

   - [x] Criterion 1
   - [x] Criterion 2

   ### Notes for Implementation Phases

   - [Important context for developers]
   - [Constraints to be aware of]
   - [Suggested implementation order]
   ```

2. **Update plan status:**
   - Read the plan file
   - Mark this phase as complete
   - Update the plan's status section
   - Save the updated plan

3. **Report completion to user:**

   ```text
   ✅ Phase [N] Complete: [Phase Name] (DESIGN PHASE)

   **Design artifacts created:**
   - [List of artifacts with paths]

   **Key design decisions:**
   - [Summary of major decisions]

   **Next steps:**
   1. Review design artifacts in [paths]
   2. Run `/execute-phase [N+1]` to continue to next phase

   **Log file:** `.ai/logs/YYYY-MM-[planName]-phase[N]-log.md`
   ```

## Design Phase Checklist

- [ ] Phase identified as DESIGN phase
- [ ] LOG created in `.ai/logs/`
- [ ] Starting position documented
- [ ] Existing architecture explored
- [ ] Design artifacts created (specs, themes, types, etc.)
- [ ] Design validated against acceptance criteria
- [ ] Log file updated with completion
- [ ] Plan status updated
- [ ] User notified with summary

---

# TDD Implementation Workflow

**Use this workflow when the phase involves writing code, tests, or features.**

## Step 1.5: EXPLORE EXISTING CODE - MANDATORY

**Critical: Before doing ANYTHING else, understand what code already exists!**

**Purpose:** Prevent architectural misunderstandings by examining existing code structure BEFORE implementation.

**Actions:**

1. **Identify files mentioned in the plan:**

   From the phase description, note ALL files that will be created or modified.

2. **Search for existing related files:**

   ```bash
   # Use Glob to search for related files
   Glob: src/**/*[keyword]*.vue
   Glob: src/**/*[keyword]*.ts
   ```

   For example, if implementing a "table" component, search for:
   - Existing files with "table" in the name
   - Related component stubs
   - Similar utilities

3. **Read existing stubs/interfaces:**

   If files already exist:
   - **Read them COMPLETELY** using the Read tool
   - Understand the existing structure
   - Note TODOs or incomplete sections
   - Check if you're meant to COMPLETE existing code, not create new files

4. **Understand the architecture:**

   Before writing code, understand:
   - What patterns does the existing code use?
   - Are there type definitions you need to follow?
   - Are there existing interfaces or base components?
   - How do similar components work in the codebase?
   - What UnoCSS shortcuts/utilities already exist?

5. **Use Grep to find usage patterns:**

   ```bash
   # Find how existing code uses similar features
   Grep: "similar pattern"
   Grep: "import.*from.*composables"
   Grep: "bt-[a-z]+-" # Find existing bt- prefixed utilities
   ```

6. **Document findings in log file:**

   ```markdown
   ### Existing Code Exploration

   **Files found:**
   - `src/components/BtButton.vue` - EXISTS as reference (button pattern)
   - `src/composables/useTheme.ts` - Theme composable pattern

   **Architecture notes:**
   - Components use `<script setup>` with TypeScript
   - Props defined with `defineProps<T>()`
   - All components Vapor Mode compatible
   - UnoCSS classes prefixed with `bt-`

   **Decision:** Create new component following button pattern
   ```

7. **Validate plan against reality:**

   Ask yourself:
   - Does the plan match the existing code structure?
   - Am I creating something that already exists?
   - Am I understanding the architecture correctly?
   - Should I complete an existing stub instead of creating new files?

**If you discover a mismatch between the plan and existing code, STOP and inform the user before proceeding.**

**DO NOT SKIP THIS STEP.** Most architectural mistakes happen because this exploration was skipped.

---

## Step 2: SNAPSHOT - Capture Current Test State

**Purpose:** Establish a baseline so you can detect regressions and measure progress within the blast radius.

**Actions:**

1. **Run tests within the blast radius:**

   ```bash
   # If blast radius is empty string, run all tests:
   pnpm test

   # If blast radius is a pattern, run scoped tests:
   pnpm test [blast-radius]
   ```

2. **Run type tests (TypeScript):**

   ```bash
   pnpm test:types
   ```

3. **Create XML snapshot:**

   Create a simple XML representation of test results:

   ```xml
   <test-snapshot date="YYYY-MM-DD">
     <blast-radius>[pattern or "all"]</blast-radius>
     <suite name="runtime-tests" total="X" passed="Y" failed="Z" />
     <suite name="type-tests" total="X" passed="Y" failed="Z" />
     <starting-failures>
       <failure test="file.test.ts: test description" />
     </starting-failures>
   </test-snapshot>
   ```

4. **Document starting failures within blast radius** - these are your baseline, don't fix them yet

## Step 3: CREATE LOG - Document Starting Position

**Purpose:** Create a detailed record for debugging and tracking progress.

**Actions:**

1. **Create log file:**
   - Path: `.ai/logs/YYYY-MM-[planName]-phase[N]-log.md`
   - Example: `.ai/logs/2025-12-table-component-phase1-log.md`
   - Create `.ai/logs/` directory if it doesn't exist

2. **Write log file with starting state:**

   ```markdown
   # Phase [N]: [Phase Name]

   **Plan:** [planName]
   **Phase:** [N]
   **Started:** [Date and Time]
   **Blast Radius:** [test scope pattern or "all"]

   ## Phase Overview

   [Copy phase overview from plan]

   ## Starting Test Position

       <test-snapshot date="YYYY-MM-DD">
         <blast-radius>[pattern or "all"]</blast-radius>
         <suite name="runtime-tests" total="X" passed="Y" failed="Z" />
         <suite name="type-tests" total="X" passed="Y" failed="Z" />
         <starting-failures>
           <failure test="file.test.ts: test description" />
         </starting-failures>
       </test-snapshot>

   ## Repo Starting Position

   **Last local commit:** [git log -1 --format="%H"]
   **Last remote commit:** [git log origin/main -1 --format="%H" 2>/dev/null || echo "N/A"]
   **Branch:** [git branch --show-current]
   **Dirty files:** [git status --short || echo "None"]

   ## Work Log

   [This section will be updated as work progresses]
   ```

3. **Save the log file**

4. **IMPORTANT:** Verify the markdown file has NO linting errors - proper formatting makes logs readable and professional

## Step 4: WRITE TESTS - Create Tests FIRST

**Purpose:** Tests define the contract and expected behavior before any code is written.

**Critical: This is TRUE Test-Driven Development - tests MUST be written BEFORE implementation!**

**Actions:**

1. **Create WIP directory if needed:**

   ```bash
   mkdir -p tests/unit/WIP
   ```

2. **Review test requirements from plan:**

   - Happy path tests
   - Edge case tests
   - Error condition tests
   - Type tests

3. **Create test files in WIP directory:**

   - File naming: `phase[N]-[description].test.ts`
   - Example: `phase1-table-component.test.ts`
   - Use project's test patterns and conventions

4. **Write comprehensive tests:**

   For **TypeScript/Vue projects**:

   - Import from Vitest: `import { describe, it, expect } from "vitest"`
   - Import type assertions: `import type { Expect, AssertEqual, AssertExtends } from "inferred-types/types"`
   - Use `describe()` and `it()` blocks
   - Include BOTH runtime tests (using `expect()`) AND type tests (using `type cases = [...]`)
   - **NEVER separate runtime and type tests** - keep them in the same `it()` blocks
   - Use intermediate variables/types to allow hovering for type inspection

5. **Verify tests FAIL initially:**

   - Run only WIP tests: `pnpm test WIP`
   - Confirm tests fail (no implementation exists yet)
   - This verifies the tests are checking for real functionality, not trivially passing

6. **Think critically about test completeness:**

   - Review each test and ask: **If the functionality were built, would this test be meaningful?**
   - Consider all variants:
     - Different prop combinations
     - Edge cases
     - Error states
     - Event emissions
   - **Think hardest here** - missing variants now means gaps in coverage later

7. **Update log file with test creation:**

   Add to "Work Log" section:

   ```markdown
   ### Tests Created

   - `tests/unit/WIP/phase[N]-[description].test.ts`
     - [List of test cases written]

   **Initial test run:** All tests fail as expected (no implementation yet)
   ```

## Step 4.5: VALIDATE TESTS - Critical Checkpoint

**Mandatory: Before proceeding to implementation, validate your tests are correct**

**Purpose:** Catch testing pattern mistakes NOW, before they're baked into implementation. This checkpoint prevents hours of rework.

### Actions:

1. **Open the validation checklist:**

   Open `~/.claude/skills/unit-testing/typescript.md` and go to the "Test Validation Checklist" section

2. **Complete EVERY item in the checklist:**

   - Import validation (correct paths and assertion utilities)
   - Structure validation (type cases arrays, no separation)
   - **Value capture validation (MOST CRITICAL)**:
     - Did you CAPTURE function results in variables?
     - Did you test BOTH runtime values AND types of those variables?
     - Are you testing `typeof capturedValue`, not abstract types?
   - Pattern comparison (does it match the skill examples?)
   - Final verification (do tests pass?)

3. **Compare your tests to skill examples:**

   Specifically, compare to Example 2 in the TypeScript guide ("Testing a Function with Narrow Return Type")

   Your tests should look similar - capturing values, testing them, then testing their types.

4. **Fix any deviations IMMEDIATELY:**

   - Wrong imports? Fix them.
   - Testing abstract types? Capture values and test those.
   - Dummy assertions like `expect(true).toBe(true)`? Remove them.
   - Separated runtime/type tests? Integrate them.

5. **Run the tests again:**

   ```bash
   pnpm test WIP  # Should pass (or fail appropriately for TDD)
   pnpm test:types  # Should show type errors or successes appropriately
   ```

6. **Update log file with validation:**

   ```markdown
   ### Test Validation

   - Completed TypeScript testing checklist ✅
   - All tests follow correct pattern ✅
   - Tests ready for implementation ✅
   ```

**DO NOT PROCEED TO IMPLEMENTATION IF ANY CHECKLIST ITEM FAILS**

Testing mistakes caught here save hours of debugging and rework later. If you're unsure about any pattern, re-read the skill guide sections.

---

## Step 5: IMPLEMENTATION - Build to Pass Tests

**Purpose:** Let tests drive the implementation, ensuring you build exactly what's needed.

**Actions:**

1. **Implement minimal code to pass each test:**
   - Start with one test or small group of related tests
   - Write the simplest code that makes tests pass
   - Don't over-engineer or add features not covered by tests

2. **Follow the plan's implementation details:**
   - Create files specified in the plan
   - Modify files specified in the plan
   - Implement components/composables as planned
   - Update UnoCSS preset if required

3. **Create Storybook stories:**
   - For each component, create corresponding `.stories.ts` file
   - Include at least a default story
   - Add stories for different prop variations

4. **Iterate rapidly:**
   - Run WIP tests frequently: `pnpm test WIP`
   - Fix failures immediately
   - Keep the feedback loop tight

5. **Continue until all phase tests pass:**
   - All tests in `tests/unit/WIP/` must be green
   - No shortcuts - every test must pass

6. **Refactor with confidence:**
   - Once tests pass, improve code quality
   - Tests act as a safety net
   - Re-run tests after each refactor

7. **Update log file during implementation:**

   Add to "Work Log" section as you go:

   ```markdown
   ### Implementation Progress

   **[Timestamp]** - Created `src/components/BtTable.vue`
   - Implemented basic table structure
   - Tests passing: X/Y

   **[Timestamp]** - Created `src/components/BtTable.stories.ts`
   - Added default story
   - Added variations story

   **[Timestamp]** - Modified `src/preset/shortcuts.ts`
   - Added table-related shortcuts
   - Tests passing: Y/Y ✅

   **[Timestamp]** - Refactored for better readability
   - All tests still passing ✅
   ```

## Step 6: CLOSE OUT - Verify and Document

**Purpose:** Ensure quality, prevent regressions, and properly document completion.

### CRITICAL WARNING: DO NOT MIGRATE TESTS AUTOMATICALLY

**Tests MUST remain in `tests/unit/WIP/` until the user explicitly reviews and approves them!**

**Actions:**

1. **Run tests within blast radius:**

   ```bash
   # If blast radius is empty string, run all tests:
   pnpm test

   # If blast radius is a pattern, run scoped tests:
   pnpm test [blast-radius]
   ```

2. **Run type tests:**

   ```bash
   pnpm test:types
   ```

3. **Check for regressions within blast radius:**

   Compare ending test failures against starting failures:

   - **Capture ending failures:** Run tests and note all failures
   - **Compare against starting failures:** Identify NEW failures
   - **New regressions = ending failures - starting failures**

   If NEW regressions exist:

   - **STOP and think deeply** - understand WHY, not just the error message
   - Add a "Regressions Found" section to log file
   - Determine root cause and fix it
   - Re-run tests within blast radius to confirm fix

4. **Verify TypeScript compilation:**

   ```bash
   pnpm vue-tsc --noEmit
   ```

5. **Verify Storybook builds:**

   ```bash
   pnpm build-storybook
   ```

6. **Update log file with completion:**

   Add `## Phase Completion` section:

   ```markdown
   ## Phase Completion

   **Completed:** [Date and Time]
   **Duration:** [Time taken]
   **Blast Radius:** [test scope pattern or "all"]

   ### Final Test Results (within blast radius)

   - WIP tests: X/X passing ✅
   - Blast radius tests: Y/Y passing ✅
   - All type tests: Z/Z passing ✅

   ### Regression Analysis

   **Starting failures:** [count] tests
   - [list from starting snapshot]

   **Ending failures:** [count] tests
   - [list from final run]

   **New regressions:** [None / list any new failures]

   ### Files Changed

   **Created:**
   - `path/to/component.vue`
   - `path/to/component.stories.ts`

   **Modified:**
   - `path/to/preset.ts`

   ### Quality Checks

   - TypeScript compilation: ✅
   - Storybook build: ✅

   ### Tests Location

   **IMPORTANT:** Tests remain in `tests/unit/WIP/` awaiting user review.

   The user must review and approve tests before they are migrated to their permanent location.
   ```

   **Verify markdown quality:** Ensure log file has no linting errors

7. **Update plan status:**

   - Read the plan file
   - Mark this phase as complete
   - Update the plan's status section
   - Save the updated plan
   - **Verify markdown quality:** Ensure updated plan has no linting errors

8. **Report completion to user:**

   Provide a clear summary:

   ```text
   ✅ Phase [N] Complete: [Phase Name]

   **What was implemented:**
   - [Summary of implementation]
   - [Component name with description]
   - [UnoCSS updates]

   **Test coverage added:**
   - [Number] tests written
   - All tests passing
   - No regressions

   **Storybook stories:**
   - Created stories for [component names]

   **Tests location:**
   🔍 Tests are in `tests/unit/WIP/` awaiting your review

   **Next steps:**
   1. Review tests in `tests/unit/WIP/phase[N]-*.test.ts`
   2. View component in Storybook: `pnpm storybook`
   3. When satisfied, tell me to "migrate the tests"
   4. Or run `/execute-phase [N+1]` to continue to next phase

   **Log file:** `.ai/logs/YYYY-MM-[planName]-phase[N]-log.md`
   ```

## After User Reviews Tests

**Only after explicit user approval:**

1. **Ask where tests should be migrated:**
   - Think carefully about the right permanent location
   - Consider if a new subdirectory is needed
   - Follow project's test organization patterns

2. **Migrate tests:**

   ```bash
   mv tests/unit/WIP/phase[N]-*.test.ts [permanent-location]/
   ```

3. **Verify tests still pass in new location:**

   ```bash
   pnpm test
   pnpm test:types
   ```

4. **Delete WIP directory (if empty):**

   ```bash
   rmdir tests/unit/WIP
   ```

5. **Update log file with final locations:**

   ```markdown
   ### Tests Migrated

   - `tests/unit/WIP/phase1-table.test.ts` → `tests/unit/components/table.test.ts`

   ✅ All tests passing in new location
   ```

   **Verify markdown quality:** Ensure log file updates have no linting errors

## Important Reminders

- **Detect phase type** - Design phases follow different workflow than implementation phases
- **Design phases** - Create design artifacts (specs, themes, docs); no tests required
- **Implementation phases** - Follow TDD workflow with tests first
- **Tests FIRST** - Always write tests before implementation (implementation phases only)
- **WIP directory** - All new tests go in `tests/unit/WIP/`
- **No auto-migration** - Tests remain in WIP until user approves
- **Log everything** - Keep the log file updated throughout
- **Understand failures** - Don't just fix symptoms, understand root causes
- **Blast radius testing** - Run tests within blast radius, not necessarily entire suite
- **Track regressions properly** - Compare ending failures against starting failures
- **Dual testing** - Include both runtime AND type tests where appropriate
- **Integration** - NEVER separate runtime and type tests into different blocks
- **Storybook stories** - Every component must have corresponding stories
- **UnoCSS prefix** - All utilities/shortcuts use `bt-` prefix
- **Vapor Mode** - All components must be Vapor Mode compatible
- **Markdown quality** - ALL markdown files (logs, plan updates) MUST be lint-free

## Phase Execution Checklist

Use this checklist to ensure you don't miss any steps:

### Common Steps (All Phases)

- [ ] Plan and phase identified
- [ ] **Phase type detected** (DESIGN vs IMPLEMENTATION)
- [ ] LOG created in `.ai/logs/`
- [ ] Starting position documented

### Design Phase Checklist

- [ ] Existing architecture explored
- [ ] Design artifacts created (specs, themes, types, etc.)
- [ ] Design validated against acceptance criteria
- [ ] Design consistency checked
- [ ] Types compile (if applicable)
- [ ] Log file updated with completion
- [ ] Plan status updated
- [ ] User notified with summary

### Implementation Phase Checklist

- [ ] Testing skill loaded (unit-testing)
- [ ] **Blast radius extracted from plan**
- [ ] SNAPSHOT captured (baseline test state within blast radius)
- [ ] **Starting failures documented**
- [ ] Tests written in `tests/unit/WIP/`
- [ ] Tests initially failed (proving validity)
- [ ] Implementation completed
- [ ] Storybook stories created
- [ ] All WIP tests passing
- [ ] **Blast radius tests run**
- [ ] **Ending failures documented**
- [ ] **No NEW regressions**
- [ ] TypeScript compilation successful
- [ ] Storybook builds successfully
- [ ] Log file updated with completion
- [ ] Plan status updated
- [ ] User notified with summary
- [ ] **Tests remain in WIP awaiting review**

**After user review (implementation phases only):**

- [ ] User approved tests
- [ ] Tests migrated to permanent location
- [ ] Tests verified in new location
- [ ] WIP directory removed (if empty)
- [ ] Log file updated with final locations
