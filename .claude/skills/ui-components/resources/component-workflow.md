# Research to implementation references

Use a completed research document as evidence, then run a separate distillation
sequence. The research remains useful for audit and library-specific questions;
the smaller guide becomes the component's normal reading entry point.

The tables trial uses [tables-workflow.md](./component-types/tables-workflow.md),
[the shared distillation prompt](./component-distillation.md) and
[the validator](../scripts/validate-distillation.py). It does not change other
components' running research sequences.

## Artifacts and authority

| Artifact | Purpose |
| --- | --- |
| `<name>-research.md` | Complete research, inventories and original four-stage research workflow. Historical baseline statements remain historical; the completed synthesis takes precedence. |
| `<name>-distillation.json` | Decisions with authority and source links, stable scenario IDs, complete rubric mapping, output paths and source SHA-256. Machine-readable handoff, not a second prose guide. |
| `<name>-use-cases.md` | Goal-based scenarios, concrete fixtures, conditional variations, responsibility and proposed testing methods. |
| `<name>.md` | Short reading entry point: current recommendations, ordinary use cases, minimal contract and navigation to detail. |
| `<name>-review.md` | Editorial lookup-task evaluation, limits and validator result. Neither an independent benchmark nor UI testing. |
| `<name>-workflow.md` | Small component configuration selecting the common stages, paths and provider. |

Research evidence and derived guidance have different authority. Distillation cannot
establish browser support, fix missing research or promote source inspection to a
passed interaction test. A source hash detects mid-run changes and lets a reader
check whether a guide still corresponds to its research snapshot.

## Sequence

1. **Optional research refresh:** run the existing baseline, Vue, React and synthesis
   sequence in the research workspace. Off by default for already completed research.
2. **Extract decisions and coverage:** read the research; pin the source hash; record
   material decisions, their authority and source sections; plan 5–9 scenarios; map
   all rubric IDs to scenarios or supplemental checks.
3. **Write cases:** create explicit starting conditions, actions and observable results,
   then add consequential variations. Cover ordinary success and applicable failures.
4. **Write the guide:** distill current conclusions into 800–1,500 words, linking detail.
   Preserve category boundaries and avoid copying an advanced combined API as a minimum.
5. **Review and repair:** perform practical lookup tasks, check fidelity and applicability,
   repair the four derived artifacts and document residual uncertainty.
6. **Deterministic gate:** require unchanged source, complete rubric coverage, valid local
   links/headings, matching case IDs, distinct source/output paths and bounded lengths.
   A nonzero validator result fails the sequence.

The agent stages use ordinary composition: each writes its named artifact. They do not
rewrite the workflow body or rely on inline-compose's changed-body check as proof that
separate outputs are correct. The final gate reads the artifacts themselves.

The validator cannot prove prose accuracy or that a meaningful test exists behind every
ID. The editorial review handles those concerns, and real component tests remain separate.
Multiple output writes are not transactional: a failed run can leave partial artifacts.
Treat them as ready only after the review and gate succeed; the source remains available.
Do not run two distillations writing the same component's outputs concurrently.

## Run tables

From the repository root, reuse the completed research:

```sh
claudine sequence .agents/skills/ui-components/resources/component-types/tables-workflow.md --codex -- --sandbox workspace-write
```

Refresh research and then distill in the same workflow:

```sh
claudine sequence .agents/skills/ui-components/resources/component-types/tables-workflow.md refresh-research=true --codex -- --sandbox workspace-write
```

Preview with `--dry-run`. Claudine asks for its shell approvals when needed, including
conditional commands; choose exact or once approval as appropriate. The refresh command
starts the research sequence as a separate Claudine invocation so its frontmatter and
inline write-back target stay isolated. Its provider selection is explicit in the
component workflow; edit that row if changing providers. The derived-file gate is a
read-only Python standard-library script.

Check the artifacts again without using a model:

```sh
python3 .agents/skills/ui-components/scripts/validate-distillation.py .agents/skills/ui-components/resources/component-types/tables-distillation.json
```

The `gpt-6.1-sol` model comes from the existing research setup. A caller can select a
supported model with Claudine's normal flags; a dry run does not prove provider availability.

## Adopt for another completed component

Preserve the full document as `<name>-research.md` in the same directory before allowing
the guide to be replaced. Keep its four research stages and confirmed inventories.
Check that `libraries` still uses the stage's research-file lookup rather than a generated
fixed list; do not treat inventory output as workflow configuration. Remove a stale
body hash if manually changing the research document's authored configuration.

Copy the small tables workflow and change `component`, the source/output paths and the
research-refresh command. Retain the common distillation inclusion and validator command.
The research must expose its rubric as Markdown rows with `B1`, `B2`, etc., as the current
shared research prompt does. Keep component-specific scope in research, not in branches
of the common distillation prompt. No new output files need to exist before the run.

On later runs, reuse IDs where their meanings survive. Record retired/renamed IDs.
The planning stage repins the hash after reading new research; later stages must not
update the hash to hide a changed source. Re-run the full distillation after substantive
research changes so guide, scenarios and review refer to the same evidence snapshot.

## Spike: guidance-first workflow (calendar)

Calendar trials an alternative that teaches *how to think* about a component instead
of converging on one design. The skill holds portable knowledge and advice, never
product decisions: each consuming repository (beautiful-things first, others later)
answers the guide's decision checklist in its own design record. Compare the output
with tables before choosing a direction.

| File | Role |
| --- | --- |
| [component-guidance-research.md](./component-guidance-research.md) | Shared research prompt: triage → baseline → evidence → synthesis |
| [component-guidance-distill.md](./component-guidance-distill.md) | Shared distillation prompt: distill → cold read → repair |
| [calendar-research.md](./component-types/calendar-research.md) | Inline research sequence; body becomes the research |
| [calendar.md](./component-types/calendar.md) | Inline distillation sequence; body becomes the guide |
| [calendar.yaml](./component-types/calendar.yaml) | Wrapper: runs research, distillation, then the validator |
| [validate-guidance.ts](../scripts/validate-guidance.ts) | Bun validator for `schema_version: 2` manifests |

Differences from the tables workflow:

- **Decision points, not a contract.** Research and guide are organized around `D` IDs:
  question, failure prevented, options with consequences, signals, and an evidence lean
  paired with when another option fits. No API outline or component contract. Cases
  state which option they assume, and the guide ends with a decision checklist.
- **Portable paths.** Manifest paths are relative to the manifest, so the validator
  works wherever the skill is installed.
- **Cheap triage first.** Claude Haiku screens candidates from the library surveys;
  Codex then researches only selected Vue candidates and at most `react-max` React ones.
- **Synthesis writes the manifest**, removing the separate planning re-read.
- **Cold-reader check.** Haiku answers `coldread-tasks` from the guide and cases alone;
  Codex repairs gaps from research and records them in `calendar-reader-check.md`.
- Each sequence row selects its provider with `agent`/`model`; the documents use
  `agent: "{{ seq.agent }}"`. Do not pass `--codex` or provider arguments after `--`,
  because that would force every row, including Haiku rows, onto one provider.

Run from the repository root:

```sh
claudine sequence .claude/skills/ui-components/resources/component-types/calendar.yaml
claudine sequence .claude/skills/ui-components/resources/component-types/calendar.yaml research=false  # redistill only
```

The wrapper calls each child through a `claudine sequence` shell step. Referencing them
with `sequence:` does not work: a referenced file is not run as an inline sequence (its
`prompt` is ignored) and its `$schema` validates step rows instead of frontmatter. The
children can still be run individually, and the validator alone with
`bun .claude/skills/ui-components/scripts/validate-guidance.ts <manifest>`.
