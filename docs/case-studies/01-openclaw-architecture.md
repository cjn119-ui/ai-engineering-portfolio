# OpenClaw orchestration and operating architecture

## Problem addressed

Coordinate research, engineering, memory retrieval, scheduled work, and approval-gated actions across a chief agent, specialist agents, and paired devices. The system needed to track delegated work through delivery and verify completion from evidence.

## Design requirements & constraints

- Keep the chief responsible for delegation, synthesis, and completion decisions; route bounded work to research and engineering specialists.
- Collect child results and current-cycle evidence before closing work.
- Preserve task state and handoffs across interruptions; prevent duplicate or stale work where mechanisms exist.
- Keep owner authority for consequential actions. Paired devices do not imply automatic failover.

## System architecture (Mermaid)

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

## My engineering contributions

I specified the operating model, delegation boundaries, owner-control requirements, and completion criteria; directed and reviewed implementation; and operated the system. I also reported selected upstream defects with reproducible evidence. Upstream reports are distinct from code authorship: no owner-authored upstream merge is evidenced. The fork’s child-result collection and current-cycle completion checks are fork-local changes.

## AI-assisted implementation

AI-assisted implementation: Christian Nuñez designed and directed the system, specified its boundaries, reviewed test evidence, and verified selected outcomes. Test runs were largely agent/CI-executed. Claude Code and Codex wrote substantial portions of the code and contributed investigation and documentation. Codex child-session behavior is described below with the scope of the observed run; it does not establish a general delivery guarantee.

## Technologies & methodologies

OpenClaw; chief/specialist delegation; Codex task handoffs; Git; SQLite-backed components; scheduled workflows; paired gateway and client/recovery devices; evidence-based completion.

## Significant engineering decisions

- Pending child work blocks completion; collect child output before synthesis.
- Use current-cycle evidence instead of accepting an agent’s completion assertion.
- Separate workspaces and repository ownership guidance reduce checkout conflicts.
- The operating model retained a single active polling owner and did not assume automatic failover.

## Security & reliability

Approval gates retain owner authority. Work fingerprints, leases, repository-state checks, and current-cycle checks address selected stale or duplicate-work risks. A fork-local cycle guard keeps work open while children are pending, collects child results on a later cycle, and bounds stale-child abandonment. This does not establish universal conflict freedom or current runtime health.

## Native Codex child-result delivery

The native lifecycle spawns a child session, waits for completion, wakes the parent, and lets the parent retrieve the child thread history. A fork-local scope-exit overlay covers hook relay and completion delivery when the upstream plugin invocation scope closes too early; a separate Chief cycle guard governs pending-child collection and completion. In an isolated live Chief-session run on Nov 16, child hooks succeeded, one completion wake-up was delivered, and the parent resumed. The wake-up carried a continuation event, so the parent needed thread history to obtain the result. A separate Nov 18 isolated run recorded the parent retrieving and returning the child result. These observations verify those runs only: general exactly-once delivery, universal payload delivery, and automatic redelivery of old children are not established.

## Testing methodology

Evidence consists of fork commits, project records, bounded tests, and dated operational traces. Tests and live services were not re-run for this portfolio revision. The records do not show one end-to-end evaluation spanning every agent and device.

## Measurable outcomes (dated)

- On Oct 9, 2026, one reboot trace on a contributor’s macOS startup-fix build recorded continuous operation with one process and no termination signal. This verifies that trace only; the contributor authored the upstream fix.
- On Nov 30, 2026, the upstream activity audit found no owner-authored upstream PR in its queried results. This is a scoped search result, not proof about inaccessible or deleted records.

## Current implementation status

Fork-local orchestration changes are **committed**; selected changes are **merged** within the fork. Native child wake/resume and result retrieval were **historically operational** in isolated Nov 16 and 18 runs. Current deployment and runtime health are not **operationally verified**.

## Limitations

The custom fork is not publicly inspectable. The isolated runs do not establish exactly-once semantics, broad workload reliability, or recovery across restart and rotation. There is no demonstrated automatic gateway failover or full end-to-end multi-device concurrency evaluation.

## Supporting public evidence

- [OpenClaw issue #158936](https://github.com/openclaw/openclaw/issues/158936) — startup-watchdog report; the fix was authored by another contributor.
- [OpenClaw issue #202772](https://github.com/openclaw/openclaw/issues/202772) — SQLite rollback and maintenance-lease report; a related contributor fix addressed Doctor retry behavior, not the entire rollback issue.

## Potential practical applications

This pattern applies to engineering support workflows that delegate bounded research or code tasks, require returned evidence, and reserve consequential decisions for a human reviewer.
