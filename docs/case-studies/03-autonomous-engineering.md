# Controlled engineering repair lifecycle

## Problem addressed

Repository monitoring can confuse flaky tests, timeouts, or infrastructure failures with code defects. Agent-generated patches also need isolation and checks before they reach a real repository.

## Design requirements & constraints

- Start repair only after reproducing the same failure identity.
- Exclude flaky, timeout, and operational failures from code-repair triggers.
- Bound attempts, time, paths, and test commands.
- Validate the exact candidate and require owner authorization for non-fixture repositories.
- Fail closed when required sandbox or validation conditions are unavailable.

## System architecture (Mermaid)

```mermaid
flowchart TD
    Scan[Opt-in repository scan] --> Classify[Classify and fingerprint]
    Classify --> Repeat[Repeat same failure check]
    Repeat --> Candidate[Repair in candidate copy]
    Candidate --> Checks[Path, digest, tests, objective checks]
    Checks --> Approval[Owner authorization]
    Approval --> Apply[Apply exact candidate]
    Apply --> Verify[Verify or roll back]
```

Illustrative lifecycle based on documented repair components.

## My engineering contributions

I set the repair lifecycle, risk boundaries, opt-in rules, and authorization requirements; directed and reviewed implementation; and retained control over candidate acceptance. I reviewed failure classification and application evidence rather than treating generated patches as self-validating.

## AI-assisted implementation

AI-assisted implementation: Claude Code and Codex contributed code, tests, and review. Repair agents work on bounded tasks in candidate copies. The documented delivery model assigns Codex as the first choice for small initial repairs and Claude Code for larger or later attempts. Task continuity depends on recorded failure identity, candidate state, and handoff evidence; available records do not establish native Codex child-execution runtime behavior as a verified feature.

## Technologies & methodologies

Python; pytest; Git candidate copies; repository digests; deterministic test runners; GitHub Actions; bounded repair specifications; signed owner authorization.

## Significant engineering decisions

- Require repeated identical failures instead of acting on one noisy scan.
- Classify environment failures separately from code defects.
- Bind application to exact candidate contents and allowed paths.
- Require an owner signature for non-fixture repositories.
- Treat inability to create the required sandbox as a stop condition, not a reason to weaken isolation.

## Security & reliability

The design includes candidate binding, path constraints, repository digest checks, authorization opt-in, verification hooks, and rollback hooks. Controlled tests and demos cover selected paths; they do not prove safety across arbitrary repositories or live failure conditions.

## Testing methodology

The evidence includes focused tests, CI records for merged revisions, and a disposable end-to-end demo. No current full suite or production repair run was performed for this case study. CI success is not operational verification.

## Measurable outcomes (dated)

- Source inspection of the Nov 26, 2026 phase-two tree counted 186 test functions across focused files; this is an inventory count, not an executed-test total.
- An Oct 20, 2026 acceptance record documents a controlled approval demonstration and a real-component arbitration demonstration across 14 ticks. This does not establish unattended production repair.

## Current implementation status

Bounded repair delegation, repository-health sensing, and approval controls are **implemented**, **committed**, **tested**, and selected changes are **merged**. A separate VM-line deployment was reported in a pull request description but is not currently **operationally verified**. Production changes remain owner-authorized.

## Limitations

The end-to-end demo used a disposable job; automated coverage relies on controlled fixtures and stubs. The 186 figure counts test functions. No production repair success rate, broad monitoring coverage, or autonomous production patch application is established. Native Codex child delivery and continuity are described as workflow intent, not verified runtime evidence.

## Supporting public evidence

The implementation and review records are in a private repository; no public implementation link is available.

## Potential practical applications

This lifecycle can support opt-in repository maintenance where repeatable failures trigger isolated candidate repairs, deterministic validation, and human authorization before application.
