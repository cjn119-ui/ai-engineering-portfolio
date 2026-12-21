# Testing whether AI fixes actually work

An AI-generated fix passed every visible test. When I compared it with a hidden reference, I found 374 differences in 4,000 cases. The revised fix matched all 4,000 on the same inputs.

## How Agent Crucible works

One agent proposes a change. A second writes tests intended to expose mistakes. I check those tests against a reference implementation the first agent cannot see. Three generated tests failed that check and were excluded from scoring.

I also run the proposed code and the reference on identical inputs. A fixed random seed lets me reproduce a failure and compare the next revision against exactly the same cases. This is how I found the 374 differences.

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

| Check | Result | Scope |
| --- | --- | --- |
| First fix | 374 differences across 4,000 inputs | One example that passed all visible tests |
| Revised fix | No differences across 4,000 inputs | Same example and random seeds |
| Mutation testing | 67 of 71 deliberately broken variants detected | Five runs on Nov 16, 2026. Three generated tests were invalid. |
| Reference review | One run discarded | Written requirements conflicted with the reference. |
| Additional tests | No new confirmed defects beyond the input comparison | Codex in the scored runs |

I introduced small, deliberate mistakes to see how many the tests would catch. They detected 67 of 71 variants in the pilot. I also discarded one run because the reference and written requirements disagreed.

## What I did

I designed the evaluation, decided what to count and reviewed the failures. AI coding agents helped implement and run the experiments.

I wanted to know whether asking an agent for additional tests would find defects that a repeatable input comparison missed. In the scored runs, Codex found no additional confirmed defects. That result matters when deciding whether to add a second agent to the workflow.

## Limits

- Five scored runs on small fixtures. This establishes nothing about general model reliability.
- Mutation counts score deliberately broken variants, not naturally occurring defects.
- Codex's incremental value over fuzzing was not demonstrated.
- Oracle checks improve validity but cannot prove an oracle or specification is complete or unbiased — the voided run is the proof of that.
- Tests were not re-run for this revision.

## Source

The evaluation framework and pilot records are private.

## Where else this applies

A team replacing a pricing rule or report calculation could run both versions on the same sample and review every difference before switching over.
