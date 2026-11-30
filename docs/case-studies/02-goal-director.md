# A goal tracker that will not take an AI's word for it

AI agents are quick to report progress, and I do not trust those reports. A goal here counts as complete only when the number it is measured by holds up on two checks in a row. If later evidence shows it slipping, the goal reopens on its own.

## What it does

It scores goals from defined signals and fresh evidence, coordinates dependencies against work already running, and hands out bounded actions — bounded in retries, action count, runtime and token use, because an unbounded agent with a goal is just an expensive loop.

Generated work is bound to a candidate copy. Before anything is applied it is checked against allowed paths and rechecked against repository state, and non-fixture repositories need my authorisation.

Failures get sorted before anything reacts to them. A reproducible code failure is a different animal from a flaky test, a timeout or a broken environment, and treating them alike is how automation starts fixing things that were never broken.

```mermaid
flowchart TD
    Goals[Configured goals] --> Director[Goal Director]
    Evidence[Objective evidence] --> Director
    Director --> Queue[Prioritized actions]
    Queue --> Lease[Lease and duplicate checks]
    Lease --> Work[Bounded action or delegated task]
    Work --> Measure[Deterministic measurement]
    Measure --> Director
    Director --> Review[Owner review when required]
```

Illustrative architecture based on documented components.

## The time it stopped

During a historical acceptance exercise the host could not create the required sandbox. Unattended candidate execution stopped there. It did not proceed with weaker isolation, which is the behaviour I wanted and the only kind of evidence that the gate is real.

## Specification

| Parameter | Value |
| --- | --- |
| Completion rule | target metrics on two consecutive observations |
| Regression | goal reopens on later contrary evidence |
| Bounds | retries, action count, runtime, token use |
| Failure handling | reproducible code failures separated from flaky, timeout and environment failures |
| Application | exact candidate binding, allowed paths, digest checks, rollback hooks |
| Authorisation | owner signature required for non-fixture repositories |
| Stack | Python, pytest, SQLite-backed state, Git, deterministic metrics |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 20 Oct 2026 | acceptance record: 29-second tick, one action, zero tokens | single historical tick on the then-deployed commit |
| 26 Nov 2026 | source inspection counted 24 Director and 46 repository-health test functions | inventory count, not executions |

## What I did

I defined the goal and resource constraints, set the approval boundaries, directed the implementation and reviewed the evidence model. The two-consecutive-observations rule and the decision to stop rather than relax the sandbox are mine.

Claude Code and Codex contributed implementation and review under that direction. For scoped repair, Codex takes small first attempts and Claude Code the larger or later ones, with fallback rules. The source history is mixed and I do not claim sole authorship.

## Limits

- No current host schedule, deployed-code fingerprint, repair success rate, false-positive rate, or monitoring coverage is established.
- The 24 and 46 figures count test functions, not test runs.
- No unattended production patch application is evidenced, and production repair stays owner-gated.
- A separate VM-line deployment appears in a pull request description but is not operationally verified.
- The documented controls do not establish safe autonomous production remediation.

## Source

The implementation repository and its review records are private; there is no public link.

## Where else this applies

Internal backlogs that need evidence-weighted prioritisation, bounded automation, reproducible failure triage, and a person signing off before anything touches a repository.
