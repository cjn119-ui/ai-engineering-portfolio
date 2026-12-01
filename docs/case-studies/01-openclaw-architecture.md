# A team of AI agents that cannot mark their own work done

I run eleven AI agents across twenty-odd workflows. One rule does most of the work: an agent saying "done" counts for nothing. A task is finished only when it brings back proof from the current round of work.

That sounds pedantic until you watch a coordinating agent close out work whose child never reported back.

## How work moves

A chief agent delegates bounded work to research and engineering specialists, then synthesises. It cannot close a cycle while child work is pending — the guard keeps the cycle open, collects child results on a later pass, and bounds how long a stale child can hold things up.

Consequential actions stop at an owner approval gate. Paired devices exist, but pairing is not failover, and I have not built or claimed automatic gateway failover. The operating model assumes one active polling owner.

Work fingerprints, leases and repository-state checks handle some stale and duplicate-work risk. Some, not all — separate workspaces and clear repository ownership do more for checkout conflicts than any lock I could write.

```mermaid
flowchart TD
    Owner[Owner request and review] --> Chief[Chief agent]
    Chief --> Research[Research specialist]
    Chief --> Engineering[Engineering specialist]
    Engineering --> Codex[Codex delivery task]
    Research --> Results[Evidence handoff]
    Codex --> Results
    Results --> Chief
    Chief --> Verify[Current-cycle verification]
    Verify --> Owner
    Chief --> Memory[Approved memory and recall]
    Chief --> Approval[Owner approval gate]
```

Illustrative workflow summary; it does not depict every OpenClaw component.

## Child-session delivery, and what the runs actually showed

The native lifecycle spawns a child session, waits, wakes the parent, and lets the parent read the child thread history. A fork-local scope-exit overlay covers hook relay and completion delivery when the upstream plugin invocation scope closes too early.

In an isolated live run on 16 Nov, child hooks succeeded, one completion wake-up was delivered, and the parent resumed. The wake-up carried a continuation event rather than the result, so the parent had to go and read thread history for it. A separate isolated run on 18 Nov recorded the parent retrieving and returning the child result.

Two runs. That is what they establish and nothing more: not exactly-once delivery, not universal payload delivery, not automatic redelivery of old children.

The machines those agents run on, and the boundaries between them, are covered in [running AI agents across three machines](18-infrastructure-operations.md).

## Specification

| Parameter | Value |
| --- | --- |
| Topology | chief agent delegating to research and engineering specialists |
| Completion rule | current-cycle evidence, not an agent's assertion |
| Pending children | block completion; collected on a later cycle; stale abandonment bounded |
| Consequential actions | owner approval gate |
| Failover | none; single active polling owner |
| Stack | OpenClaw fork, Codex task handoffs, Git, SQLite-backed components, scheduled workflows |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 16 Nov 2026 | child hooks succeeded, one completion wake-up delivered, parent resumed | one isolated run |
| 18 Nov 2026 | parent retrieved and returned the child result | one isolated run |
| 9 Oct 2026 | one reboot trace on a contributor's macOS startup-fix build: continuous operation, one process, no termination signal | that trace only; the contributor authored the fix |
| 30 Nov 2026 | upstream activity audit found no owner-authored upstream PR | scoped search; not proof about inaccessible or deleted records |

## What I did

I specified the operating model, the delegation boundaries, the owner-control requirements and the completion criteria, then directed and reviewed the implementation and operated the system. The evidence-based completion rule is the design decision I would defend hardest.

I also reported upstream defects with reproducible evidence. Reporting a defect is not authoring a fix, and no owner-authored upstream merge is evidenced — the child-result collection and current-cycle checks are fork-local.

Claude Code and Codex wrote substantial portions of the code and contributed investigation and documentation. Test runs were largely agent- or CI-executed; I reviewed the outcomes.

## Limits

- The fork is not publicly inspectable.
- Two isolated runs establish nothing about exactly-once semantics, broad workload reliability, or recovery across restart and rotation.
- No automatic gateway failover, and no full end-to-end multi-device concurrency evaluation.
- No single end-to-end evaluation spans every agent and device.
- Tests and live services were not re-run for this revision; current runtime health is unverified.

## Source

- [OpenClaw issue #158936](https://github.com/openclaw/openclaw/issues/158936) — startup-watchdog report; another contributor authored the fix.
- [OpenClaw issue #202772](https://github.com/openclaw/openclaw/issues/202772) — SQLite rollback and maintenance-lease report; a related contributor fix addressed Doctor retry behavior, not the whole issue.

## Where else this applies

Engineering support workflows that delegate bounded work, need evidence back before anything closes, and keep consequential decisions with a person.
