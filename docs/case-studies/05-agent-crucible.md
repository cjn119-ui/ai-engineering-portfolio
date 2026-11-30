# Agent Crucible: bounded adversarial evaluation

## Problem addressed

Model-generated fixes can pass ordinary examples while missing behavioral mismatches. Model-written tests can also be invalid or tailored to a candidate. Crucible tested a bounded builder/challenger method against held-out reference behavior.

## Design requirements & constraints

- Use isolated fixtures and a held-out reference implementation.
- Have one agent propose a change and another generate adversarial tests.
- Validate generated tests against the reference oracle.
- Run deterministic differential fuzzing over bounded seeded inputs.
- Separate candidate lessons from mechanically verified lessons; keep the pilot unscheduled and away from live systems.

## System architecture (Mermaid)

```mermaid
flowchart TD
    Fixture[Fixture and contract] --> Builder[Builder candidate]
    Oracle[Held-out reference] --> Validate[Validate challenger tests]
    Challenger[Adversarial test author] --> Validate
    Builder --> Candidate[Candidate implementation]
    Validate --> Checks[Valid tests]
    Candidate --> Checks
    Candidate --> Fuzz[Seeded differential fuzz]
    Oracle --> Fuzz
    Checks --> Ledger[Run event ledger]
    Fuzz --> Ledger
    Ledger --> Scoreboard[Derived scoreboard]
```

Illustrative evaluation flow, not a captured run trace.

## My engineering contributions

I directed the experiment, reviewed what the evidence could support, and maintained the distinction between test-strength scores and claims about real defects. Commit metadata identifies my account as author with Claude Sonnet co-author metadata; it does not establish who typed individual lines.

## AI-assisted implementation

AI-assisted implementation: Claude Sonnet proposed candidate fixes and Codex generated adversarial tests. The pilot report does not show that Codex added value beyond fuzzing: it caught zero oracle-confirmed defects in the scored summary.

## Technologies & methodologies

Python; pytest; held-out reference functions; isolated fixture copies; deterministic differential fuzzing; mutation variants; append-only JSONL run records; derived Markdown scoreboard.

## Significant engineering decisions

- Keep the reference oracle hidden from the builder and validate challenger tests against it before scoring.
- Use fixed seeded samples instead of implying exhaustive exploration.
- Record invalid tests and voided runs explicitly.
- Promote lessons only when supported by an oracle-validated test or deterministic measurement.
- Void a run when the oracle and specification conflict; do not force a score from inconsistent ground truth.

## Security & reliability

The pilot used safe fixtures and did not touch live systems. Isolation and oracle checks improve the experiment’s validity but cannot establish that an oracle or specification is complete or unbiased. A voided run demonstrates that ground truth itself can be inconsistent.

## Testing methodology

The harness compared candidate and reference behavior on visible tests, oracle-validated adversarial tests, seeded fuzz cases, and deliberately broken variants. The scores apply only to the listed fixtures, variants, and seeds. Tests were not re-run for this case study revision.

## Measurable outcomes (dated)

- A model-proposed fix passed visible tests, but seeded fuzz found 374 mismatches in 4,000 cases; after revision, the recorded sample had 0 mismatches in 4,000. This is fixture-bounded, not exhaustive.
- One run was voided because the oracle and specification contradicted each other. In scored runs, Codex caught zero oracle-confirmed defects beyond fuzzing; that negative result is retained.
- In the Nov 16, 2026 five-run pilot, 67 of 71 listed mutants were killed. Three generated tests were invalid; mutant kill rate is not real-defect recall.

## Current implementation status

The harness and fixtures are **implemented**, **committed**, and **tested** as a historical pilot. Scheduling was intentionally off. No active evaluation service or deployment is evidenced.

## Limitations

Five scored runs on small fixtures do not establish general model reliability, real-world defect recall, broad adversarial coverage, or production safety. Mutation counts score deliberately broken variants, not naturally occurring defects. Codex’s incremental value over fuzzing was not demonstrated.

## Supporting public evidence

The harness and pilot artifacts are in a private repository; no public Crucible implementation link is available.

## Potential practical applications

This method can help teams compare candidate changes against a frozen reference on well-scoped pure functions, provided they report invalid cases, oracle limits, and sample boundaries.
