# Automatic bug fixing that waits until a problem is real

Automated checks fail for boring reasons all the time: a slow network, a machine out of disk space. Treat every failure as a real bug and you end up fixing things that were never broken. So nothing here starts a repair until the same failure has happened twice, and failures caused by the environment are ruled out before they can trigger anything.

## The lifecycle

Detect, classify, gather evidence, scope a repair goal, delegate it, get it independently reviewed, run the tests, verify the candidate, resume. Each step has to produce something before the next one runs.

Repairs happen in a candidate copy, never in place. Application is bound to the exact candidate contents and a set of allowed paths, with repository digest checks in between — so a patch that drifted between validation and application does not get applied. For any non-fixture repository, I sign off first.

If the required sandbox cannot be created, the whole thing stops. That is a stop condition, not an invitation to try again with less isolation.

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

```mermaid
flowchart LR
    Detect[Detect] --> Classify[Classify]
    Classify --> Evidence[Gather evidence]
    Evidence --> Goal[Scoped repair goal]
    Goal --> Delegate[Delegate]
    Delegate --> Review[Independent review]
    Review --> Tests[Run tests]
    Tests --> Verify[Verify candidate]
    Verify --> Resume[Resume workflow]
```

Illustrative sequence summarising a controlled repair workflow. It is not a claim of autonomous production remediation.

## Specification

| Parameter | Value |
| --- | --- |
| Trigger | same failure identity reproduced; single noisy scans ignored |
| Excluded from triggers | flaky, timeout and operational failures |
| Bounds | attempts, time, paths, test commands |
| Isolation | Git candidate copies; repository digests; deterministic test runners |
| Application | exact candidate binding, allowed paths, verification and rollback hooks |
| Authorisation | signed owner approval for non-fixture repositories |
| Unavailable sandbox | fail closed |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 20 Oct 2026 | controlled approval demonstration and a real-component arbitration demonstration across 14 ticks | does not establish unattended production repair |
| 26 Nov 2026 | source inspection counted 186 test functions across focused files | inventory count, not executions |

CI success for merged revisions is in the record too. CI success is not operational verification.

## What I did

I set the repair lifecycle, the risk boundaries, the opt-in rules and the authorisation requirements, then directed and reviewed the implementation and kept candidate acceptance in my hands. I reviewed the failure classification and the application evidence rather than treating a generated patch as self-validating, which is the entire difference between this and a bot that pushes fixes.

Claude Code and Codex wrote substantial portions of the code and contributed tests and review. Test runs were largely agent- or CI-executed; I verified outcomes from the controlled exercises.

## Limits

- The end-to-end demo used a disposable job; automated coverage leans on controlled fixtures and stubs.
- 186 counts test functions, not test executions.
- No production repair success rate, monitoring coverage, or autonomous production patch application is established.
- Native Codex child delivery and continuity are workflow intent here, not verified runtime evidence.
- Controlled tests cover selected paths; they do not prove safety across arbitrary repositories or live failure conditions.
- A separate VM-line deployment appears in a pull request description but is not operationally verified.

## Source

Implementation and review records are in a private repository; there is no public link.

## Where else this applies

Opt-in repository maintenance where repeatable failures trigger isolated candidate repairs, deterministic validation, and a human authorisation step before anything is applied.
