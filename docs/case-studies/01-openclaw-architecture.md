# Coordinating 11 AI agents

I watched a coordinator close a task before the agent doing the work had reported back. I redesigned the handoff so every task needs a result from the current run.

## How a handoff works

I designed a set of workflows on OpenClaw that divides research and engineering tasks among 11 agents. Across more than 20 workflows, the same rule applies. The coordinator checks what the specialist actually returned before it marks the task complete.

When a result is still pending, the coordinator keeps the task open and checks again later. A time limit keeps an abandoned task from blocking work indefinitely. Sensitive actions still need my approval.

To reduce duplicate work, the system compares task identifiers, checks repository state and gives workers time-limited claims on tasks. Separate workspaces also keep two agents from editing the same checkout.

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

This diagram shows one handoff through the system.

## Two handoff tests

OpenClaw can wake the coordinator when a specialist finishes. My private fork also handles cases where the original plugin call ends before the completion event arrives.

In the November 16 test, the coordinator woke up, but the event only told it to continue. It still had to retrieve the result from the specialist’s history. On November 18, a second test showed the coordinator retrieving that result and returning it.

Those runs explain why I check for the result as a separate step. Testing retries, duplicate delivery and restarts would take additional runs. I describe the underlying setup in [Running AI agents across three machines](18-infrastructure-operations.md).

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

I defined the agent roles, task boundaries, approval rules and completion criteria. I directed development, reviewed the results and operated the system. Claude Code and Codex wrote substantial portions of the code, ran tests and helped document the work.

The handoff checks are part of my private fork. Separately, I reported upstream defects and supplied a reboot trace for a [startup fix written by another contributor](https://github.com/openclaw/openclaw/pull/158954).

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

An engineering support team could use the same rule to keep a ticket open until the assigned specialist returns a test result or a reproduction case.
