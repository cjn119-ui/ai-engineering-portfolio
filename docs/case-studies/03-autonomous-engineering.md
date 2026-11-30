# Controlled autonomous engineering lifecycle

## Problem

A system that detects repository failures and asks agents to repair them needs to separate reproducible code defects from flaky tests, timeouts, and environment problems. It also needs to keep generated changes from reaching a real repository before they are checked and authorized.

## Why it mattered

An agent can generate a plausible patch that breaks unrelated behavior, masks a test, or responds to an infrastructure failure as if it were a code defect. The engineering lifecycle was built around controlled candidates, repeatable evidence, bounded attempts, and explicit application gates.

## Requirements & constraints

- Start repair work only after the same failure identity is reproduced.
- Exclude flaky, timeout, and operational/environment failures from code repair.
- Restrict attempts, timeout, paths, and test commands.
- Work in a candidate copy and validate its exact contents before application.
- Require owner authorization/signature for non-fixture repositories.
- Fail closed when the required sandbox or validation conditions are unavailable.
- Keep production remediation distinct from controlled demos and tests.

## Architecture

```mermaid
flowchart TD
    Scan[Opt-in repository test scan] --> Classify[Classify and fingerprint failure]
    Classify --> Repeat[Repeat same failure check]
    Repeat --> Candidate[Bounded repair in candidate copy]
    Candidate --> Checks[Path, digest, tests, objective checks]
    Checks --> Approval[Owner authorization when required]
    Approval --> Apply[Apply exact validated candidate]
    Apply --> Verify[Post-apply verification or rollback]
```

## Implementation

Repository-health sensing supports configured test sharding, per-shard timeouts and budgets, failure fingerprints, repeat checks, known/slow-failure suppression, operational-failure classification, daily repair caps, and deadline reserves. A repair goal can be created for a reproducible code failure and the originating goal waits for repair.

Repair specifications bound attempts to 1–3 and timeout to 1–3600 seconds, alongside allowed paths and test-runner commands. Agents work against a candidate copy. Deterministic checks, path limits, repository digests, regression/objective reruns, and candidate binding gate application. Career-repository repair is off by default and requires owner opt-in. The end-to-end demonstration uses a disposable demo job and is not a production workflow.

## My contributions

I set the intended lifecycle and risk boundaries, directed and reviewed the implementation, and retained control over opt-ins and authorization. I reviewed the evidence around failure classification and candidate application rather than treating generated patches as self-validating.

## AI agent contributions

Claude Code and Codex substantially assisted with code, tests, and review. The workflow assigns agents bounded repair tasks in candidate copies. Available records do not justify assigning all implementation to one agent or claiming line-level human authorship.

## Technologies

Python; pytest; Git worktrees/candidate copies; repository digests; deterministic test runners; GitHub Actions; Claude Code; Codex; signed owner authorization.

## Key decisions

- Trigger from repeated, identical failures rather than a single noisy signal.
- Do not classify operational/environment problems as code defects.
- Validate the exact candidate against path and repository-state constraints.
- Require explicit owner authorization before applying to non-fixture repositories.
- Treat inability to create the required sandbox as a stop condition.

## Security & reliability

The implementation includes candidate binding, allowed-path constraints, repository digest checks, authorization opt-in, verification hooks, and rollback hooks. Tests and controlled acceptance exercises validate selected code paths. They do not establish production safety across arbitrary repositories or prove that all rollback paths work under live failures.

## Testing & evaluation

The evidence inventory counted 186 test functions across focused source files in a phase-two worktree; that count is not the number of tests executed. Recorded GitHub CI runs for private-repository merges succeeded. A controlled demo and historical acceptance exercise exist, including signature refusal/acceptance and replay checks. No current full suite or production end-to-end repair was run for this case study.

## Verified results

- **implemented / committed / tested:** bounded repair delegation, repository-health sensing, and approval controls have corresponding source and tests.
- **merged:** selected changes are merged in a **private repository (not public)**; recorded CI runs succeeded for those revisions.
- **operationally-verified:** historical controlled demonstrations and a Director tick are recorded.
- **deployed:** a pull request description reports deployment of a separate VM-line revision. The deployment is documented in a pull request description and was not rechecked live.
- Autonomous production repair without owner authorization is not evidenced.

## Failed experiments & lessons

The host prevented sandbox creation during a historical acceptance run, so unattended candidate execution failed closed. In a separate test-fix episode, resource headroom on the Mac affected test inclusion; the guard was adjusted and CI later succeeded. These results show why resource and execution-environment failures must be diagnosed separately from application defects.

## Current status

The controlled repair lifecycle is **implemented**, **committed**, **merged**, and **tested** in a **private repository (not public)**. A limited deployment is documented in a pull request description; its current live status is not **operationally-verified**. Autonomous production remediation has not been demonstrated and should not be inferred from successful tests or a controlled demo.

## Limitations & future work

No live production patch application, general repair success rate, false-positive rate, broad repository coverage, or current deployment fingerprint is evidenced. Future evaluation should measure repair quality against held-out tasks and include live operational checks only within explicitly approved scopes.

## Competencies demonstrated

AI workflow reliability; failure triage; deterministic evaluation; repair orchestration; least-privilege change boundaries; approval design; rollback thinking; test engineering; production-versus-fixture distinction.

## Public evidence

- The engineering repair implementation is in a **private repository (not public)**. Public PR and CI artifacts are not available for review.
