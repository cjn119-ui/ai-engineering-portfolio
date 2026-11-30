# Goal Director: evidence-based prioritization and coordination

## Problem addressed

Long-running agent work needs prioritization, duplicate suppression, interruption recovery, bounded execution, and objective completion checks. Model status claims alone are not reliable evidence of progress.

## Design requirements & constraints

- Score goals from defined signals and fresh evidence; coordinate dependencies and active work.
- Bound retries, action count, runtime, and token use.
- Require repeated target evidence for completion and reopen a goal if later evidence regresses.
- Send unsafe interrupted work to owner review; require authorization before applying changes to non-fixture repositories.

## System architecture (Mermaid)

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

## My engineering contributions

I defined goal and resource constraints, directed implementation, set approval boundaries, and reviewed the evidence model. The source history is mixed; I do not claim sole authorship.

## AI-assisted implementation

AI-assisted implementation: Claude Code and Codex contributed implementation and review under owner direction. For scoped engineering repair, Codex is documented as the first choice for small initial attempts, with Claude Code for larger or later attempts and fallback rules. The system binds generated work to a candidate copy and evidence checks.

## Technologies & methodologies

Python; pytest; SQLite-backed state; Git; deterministic metrics; candidate copies; repository fingerprints; bounded agent tasks; owner authorization.

## Significant engineering decisions

- Completion requires target metrics on two consecutive observations, not an agent’s self-report.
- Reproducible code failures are separated from flaky, timeout, and environment failures.
- Candidate changes are constrained to allowed paths and rechecked against repository state before application.
- When the host could not create the required sandbox during a historical acceptance exercise, unattended candidate execution stopped; the system did not bypass the gate.

## Security & reliability

Documented controls include opt-in repair, allowed-path limits, digest checks, regression/objective reruns, exact candidate binding, owner approval, and rollback hooks. They do not establish safe autonomous production remediation.

## Testing methodology

Historical tests and controlled acceptance exercises cover selected coordination and approval paths. Static function counts are inventory figures, not executed-test totals. No current full suite, scheduled tick, or deployment fingerprint was checked for this case study.

## Measurable outcomes (dated)

- One Oct 20, 2026 acceptance record reports a 29-second tick, one action, and zero tokens. This is a single historical tick on the then-deployed commit.
- Source inspection of the Nov 26, 2026 phase-two tree counted 24 Director and 46 repository-health test functions; these were not execution counts.

## Current implementation status

The Director and bounded repair logic are **implemented**, **committed**, and **tested** in recorded revisions; related changes are **merged** in the private project repository. A separate VM-line deployment was reported in a pull request description, but is not currently **operationally verified**. Production repair remains owner-gated.

## Limitations

No current host schedule, deployed-code fingerprint, repair success rate, false-positive rate, or broad monitoring coverage is established. The 24/46 counts describe test functions, not test executions. No unattended production patch application is evidenced.

## Supporting public evidence

The implementation repository and its review records are private; no public implementation link is available.

## Potential practical applications

The pattern suits internal backlogs where teams need evidence-weighted prioritization, bounded automation, reproducible failure triage, and human approval before repository changes.
