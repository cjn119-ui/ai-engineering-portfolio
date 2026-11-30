# Goal Director: evidence-based prioritization and coordination

## Problem

Long-running agent work needs a way to decide what to do next, avoid duplicate or conflicting actions, recover interrupted work, and determine when an objective is actually complete. Free-form agent status claims alone are not reliable completion evidence.

## Why it mattered

Without explicit state and completion rules, a goal system can loop, starve other work, exceed resource limits, or mark success after a transient result. The Director was designed to make progress measurable and bounded.

## Requirements & constraints

- Score and prioritize goals using defined signals and evidence modifiers.
- Suppress duplicate or already-running work and coordinate dependencies.
- Bound retries, runtime, action count, and token use.
- Require target metrics on consecutive observations; reopen completed goals if later evidence regresses.
- Route unsafe interrupted work to owner review.
- Keep production repository changes behind candidate validation and owner authorization.

## Architecture

```mermaid
flowchart TD
    Goals[Configured goals] --> Director[Goal Director]
    Evidence[Fresh objective evidence] --> Director
    Director --> Queue[Prioritized actions]
    Queue --> Lease[Lease and duplicate checks]
    Lease --> Action[Bounded action or delegated work]
    Action --> Measure[Deterministic measurement]
    Measure --> Director
    Director --> Review[Owner review when required]
```

## Implementation

The Goal Director implements goal scoring and prioritization, evidence modifiers, action-input fingerprints, duplicate/running-work suppression, dependencies, leases and recovery, cooldowns, bounded retries, and action/runtime/token budgets. Engineering work adds concurrency checks. Completion requires target metrics on two consecutive ticks; a completed goal can be re-sensed and reopened if its metric regresses.

A separate repository-health path is opt-in and repo-scoped. It shards configured tests, fingerprints failures, repeats checks before creating repair goals, classifies operational failures separately from code failures, and applies daily caps. Reproducible failures can create bounded repair work. Timeouts, flaky results, and environment failures are excluded from the reproducible-code-failure path.

## My contributions

I defined goals and operating constraints, directed implementation, reviewed decision and approval boundaries, and supplied owner authorization where required. The source history is mixed; I do not claim sole authorship of the implementation.

## AI agent contributions

Claude Code and Codex substantially assisted with implementation and review. Codex is the documented first choice for small initial repair attempts; Claude Code handles larger or later attempts, with fallback rules. Agents propose candidate work; deterministic checks and owner authorization govern whether it may be applied.

## Technologies

Python; pytest; SQLite-backed application components; Git; GitHub Actions; Claude Code; Codex; deterministic test and metric evaluation.

## Key decisions

- Measure objective state instead of accepting a model’s self-report as progress.
- Require repeated evidence before completion to reduce transient false positives.
- Distinguish reproducible code defects from flaky, timeout, and operational failures.
- Bind candidate changes to allowed paths and repository state, then rerun checks before application.
- Require owner authorization for non-fixture repositories; keep repair opt-in and bounded.

## Security & reliability

Candidate work is isolated from the target repository. Path limits, digest checks, regression/objective reruns, exact candidate binding, and rollback hooks are documented. Production fixes are approval requests, not silently applied. If required sandboxing is unavailable, unattended candidate execution fails closed. These controls are not evidence of autonomous production remediation.

## Testing & evaluation

Source inspection found 24 test functions for the Director and 46 for repository-health sensing in the recorded phase-two tree; these are static function counts, not executed-test totals. Historical CI runs for merged private-repository pull requests succeeded. A historical October acceptance run exercised one unattended Director tick and a controlled approval demonstration. No current full suite, live scheduled tick, or current deployment fingerprint was checked for this portfolio draft.

## Verified results

- **implemented / committed / tested:** Director coordination and bounded repair logic have corresponding source and regression tests.
- **merged:** engineering and repository-health changes were merged in the private Intelligence Lab repository; listed CI runs succeeded for the recorded commits.
- **operationally-verified:** one historical tick and controlled demonstrations are documented. This does not establish current operation or broad autonomy.
- **deployed:** a pull request description reports a separate VM-line deployment. This is deployment evidence from a pull request description, not a fresh host verification.

## Failed experiments & lessons

The historical acceptance record notes that the host security configuration prevented sandbox creation, so unattended model-written candidate execution failed closed and validation waited for an attended run. This exposed an environment constraint rather than evidence that the Director could safely bypass its gate. Candidate application remains gated on the required validation and authorization.

## Current status

The Director and controlled repair pathways are **implemented**, **committed**, and **tested**. Relevant pull requests are **merged** in a **private repository (not public)**. A separate VM-line revision is **deployed** according to its pull request description; its current live status is not **operationally-verified**. Autonomous production remediation is not evidenced.

## Limitations & future work

No current deployed-code fingerprint, live schedule check, broad monitoring coverage, repair success rate, or false-positive rate is available. Test totals quoted from source are inventory counts. The evidence does not show unattended production code changes without owner approval.

## Competencies demonstrated

Goal and KPI design; state-machine reasoning; resource-bounded agent workflows; objective evaluation; failure classification; approval-gated repair; test strategy; deployment-evidence discipline; AI-assisted engineering direction.

## Public evidence

- The implementation is in a **private repository (not public)**. Public PR and CI evidence was not found for this private project.
