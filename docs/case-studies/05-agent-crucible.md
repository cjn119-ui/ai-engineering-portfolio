# Agent Crucible: bounded builder and challenger experiments

## Problem

Model-generated fixes need evaluation against requirements that are not fully visible to the builder. Ordinary example tests can miss regressions, while model-written tests can be invalid, incomplete, or tailored to the candidate.

## Why it mattered

The pilot asked a narrow question: could a builder/challenger workflow find behavioral mismatches on a small set of controlled fixtures, and could test strength be measured with deliberately broken variants? It was designed as an experiment, not as a production assurance service.

## Requirements & constraints

- Use isolated, small fixtures with a held-out reference implementation.
- Have a builder propose a change and a challenger generate adversarial tests.
- Validate challenger tests against the reference oracle.
- Run deterministic differential fuzzing on seeded, bounded inputs.
- Separate candidate lessons from mechanically verified lessons.
- Keep the pilot unscheduled and away from live systems.

## Architecture

```mermaid
flowchart TD
    Fixture[Small fixture and contract] --> Builder[Builder proposes candidate]
    Reference[Held-out reference oracle] --> Verify[Oracle validation]
    Challenger[Challenger writes tests] --> Verify
    Builder --> Candidate[Candidate implementation]
    Verify --> Tests[Visible and valid tests]
    Candidate --> Tests
    Candidate --> Fuzz[Seeded differential fuzz]
    Reference --> Fuzz
    Tests --> Ledger[Append-only run events]
    Fuzz --> Ledger
    Ledger --> Scoreboard[Derived pilot scoreboard]
```

## Implementation

The harness used Claude Sonnet to propose fixes on safe fixtures and Codex to create adversarial tests. It ran visible tests, oracle-validated tests, and deterministic differential fuzz against a held-out reference in isolated temporary copies. Five fixtures included three seeded synthetic tasks and two replays of pure functions extracted from a historical incident. The pilot recorded events and derived a role-specific scoreboard. Scheduling was intentionally off.

Across five scored runs, the report records 67 of 71 listed broken variants killed, three invalid tests, and one voided run due to an oracle/spec contradiction. A symptoms fixture had 374 mismatches among 4,000 v1 fuzz cases and zero among 4,000 recorded v2 cases after revision. Those are fixture-bounded results, not generalized defect-detection rates.

## My contributions

I directed the experiment and reviewed what the evidence could support. Repository commit metadata identifies my account as author of harness commits, with Claude Sonnet co-author metadata. The artifacts do not establish which individual lines were typed by the owner.

## AI agent contributions

Claude Sonnet proposed candidate fixes; Codex generated adversarial tests. Both substantially assisted with the broader AI engineering work. The experiment records their roles, but does not establish that Codex added value beyond fuzzing in this pilot: it caught zero oracle-confirmed defects in the scored summary.

## Technologies

Python; pytest; deterministic differential fuzzing; held-out reference implementations; isolated fixture copies; append-only JSONL run records; derived Markdown scoreboard; Claude Sonnet; Codex.

## Key decisions

- Keep the reference oracle hidden from the builder.
- Validate generated tests against the oracle before counting them.
- Compare outputs over fixed seeded samples rather than claim exhaustive exploration.
- Record invalid tests and voided runs rather than silently counting them as successes.
- Promote lessons only when supported by a valid oracle test or deterministic measurement.

## Security & reliability

The experiment used safe fixtures and did not touch live systems. Its isolation and oracle checks improve the quality of the measured experiment but do not prove the oracle/specification is complete or unbiased. A voided run demonstrates that the oracle/specification itself can be inconsistent.

## Testing & evaluation

The harness and pilot were **tested** historically. The source includes five fixtures, seeded fuzz manifests, run events, and a scoreboard. Metrics are based on five scored runs plus one voided run. No tests were run while preparing this case study, and the runtime scoreboard is historical generated state rather than evidence of an active service.

## Verified results

- **implemented / committed / tested:** the bounded harness, fixtures, report, and recorded run artifacts exist in the private OpenClaw repository.
- The report records 67/71 deliberately broken variants killed and a v1-to-v2 mismatch reduction on one bounded fixture.
- The pilot does not establish a model’s real-world defect detection rate or production safety.

## Failed experiments & lessons

One run was voided because the oracle and specification contradicted each other. Three challenger tests were invalid. The builder’s first version failed one scored fixture, found by fuzzing, while the challenger caught no oracle-confirmed defect in the summary. One mutation survivor remained. These results show why invalid test generation, oracle quality, and negative findings belong in the report.

## Current status

The harness is **implemented**, **committed**, and **tested** as a historical pilot. It is not shown as **deployed** or operationally active; scheduling is intentionally off. No broader model leaderboard or ongoing evaluation service is evidenced.

## Limitations & future work

Five scored runs over small single-function fixtures do not support general model rankings, a probability of catching defects, broad adversarial coverage, or claims that lessons improved later performance. Codex’s incremental value over plain fuzzing was not demonstrated. Broader held-out tasks and repeated independent evaluation would be needed to test those hypotheses.

## Competencies demonstrated

Evaluation design; test-oracle validation; mutation testing; differential fuzzing; experiment reporting; invalid-result accounting; cautious interpretation of small-sample metrics; AI-assisted workflow design.

## Public evidence

- The Crucible implementation and pilot artifacts are in a **private repository (not public)**. No public Crucible repository, PR, or issue was identified in the supplied public inventory.
