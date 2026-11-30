# Agent Crucible

A model-proposed fix passed every test I could see. I kept a reference implementation hidden from the agent that wrote the fix, generated 4,000 seeded cases against it, and 374 of them came back wrong. The visible tests had been satisfied the whole time.

That gap is the reason this harness exists. A fix that passes the tests in front of it has demonstrated that it passes the tests in front of it, and a model asked to write its own tests will happily write ones its candidate already satisfies.

## How it works

One agent proposes a change. A second writes adversarial tests against it. Before any of those tests count, they are checked against a held-out reference the builder never sees — because a test that is simply wrong is worse than no test, and models produce those. Three of the generated tests in the pilot were invalid and were recorded as such.

On top of that, deterministic differential fuzzing runs candidate and reference over bounded seeded inputs. Fixed seeds, stated sample sizes; I would rather report a boundary than imply exhaustive search.

Lessons only get promoted when an oracle-validated test or a deterministic measurement supports them. Everything else stays a candidate.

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

## Specification

| Parameter | Value |
| --- | --- |
| Method | builder proposes, challenger attacks, hidden reference arbitrates |
| Fuzzing | deterministic differential, bounded seeded inputs |
| Test validation | challenger tests checked against the oracle before scoring |
| Invalid tests | recorded explicitly, not silently dropped |
| Run records | append-only JSONL, derived Markdown scoreboard |
| Isolation | fixture copies only; no live systems; scheduling off |
| Implementation | Python, pytest, held-out reference functions, mutation variants |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| — | fix passed visible tests; seeded fuzz found 374 mismatches in 4,000 cases | one fixture, bounded sample |
| — | after revision, 0 mismatches in 4,000 recorded | same fixture and seeds |
| 16 Nov 2026 | 67 of 71 listed mutants killed, five-run pilot | 3 generated tests invalid |
| — | one run voided: oracle and specification contradicted each other | ground truth itself was inconsistent |
| — | Codex caught zero oracle-confirmed defects beyond fuzzing | negative result, retained deliberately |

Mutant kill rate measures how well the tests catch variants I broke on purpose. It is not real-defect recall, and the two should not be confused.

## What I did

I ran the experiment and, more to the point, decided what the evidence could and could not support. The distinction between test-strength scores and claims about real defects is mine to hold, and it would have been easy to report the mutation number alone and let it imply more. Commit metadata lists my account as author with Claude Sonnet co-author metadata, which says nothing about who typed individual lines.

The negative result stayed in the record. Codex generating adversarial tests did not beat plain fuzzing in the scored runs, and that is worth knowing.

## Limits

- Five scored runs on small fixtures. This establishes nothing about general model reliability.
- Mutation counts score deliberately broken variants, not naturally occurring defects.
- Codex's incremental value over fuzzing was not demonstrated.
- Oracle checks improve validity but cannot prove an oracle or specification is complete or unbiased — the voided run is the proof of that.
- Tests were not re-run for this revision.

## Source

Harness and pilot artifacts are in a private repository; there is no public Crucible implementation to link.

## Where else this applies

Useful wherever a candidate change can be compared against a frozen reference on well-scoped pure functions — provided invalid cases, oracle limits and sample boundaries are reported rather than rounded away.
