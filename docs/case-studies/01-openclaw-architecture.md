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

AI-assisted implementation: Claude Code and Codex contributed code, investigation, documentation, and delivery under scoped direction. Records do not support line-by-line authorship claims. Codex was assigned bounded child delivery work, but the available project evidence does not establish native Codex child-execution runtime behavior as a verified feature.

## Technologies & methodologies

OpenClaw; chief/specialist delegation; Codex task handoffs; Git; SQLite-backed components; scheduled workflows; paired gateway and client/recovery devices; evidence-based completion.

## Significant engineering decisions

- Pending child work blocks completion; collect child output before synthesis.
- Use current-cycle evidence instead of accepting an agent’s completion assertion.
- Separate workspaces and repository ownership guidance reduce checkout conflicts.
- A duplicate-polling experiment on two gateways caused conflicts and duplicate activity; the operating model retained a single active gateway instead of assuming automatic failover.

## Security & reliability

Approval gates retain owner authority. Work fingerprints, leases, repository-state checks, and current-cycle checks address selected stale or duplicate-work risks. These controls do not establish universal conflict freedom or current runtime health.

## Testing methodology

Evidence consists of fork commits, project records, bounded tests, and dated operational traces. Tests and live services were not re-run for this portfolio revision. The records do not show one end-to-end evaluation spanning every agent and device.

## Measurable outcomes (dated)

- On Oct 9, 2026, one reboot trace on a contributor’s macOS startup-fix build recorded continuous operation with one process and no termination signal. This verifies that trace only; the contributor authored the upstream fix.
- On Nov 30, 2026, the upstream activity audit found no owner-authored upstream PR in its queried results. This is a scoped search result, not proof about inaccessible or deleted records.

## Current implementation status

Fork-local orchestration changes are **committed**; selected changes are **merged** within the fork. Historical checks exist for specific workflows. Current deployment and runtime health are not **operationally verified**.

## Limitations

The custom fork is not publicly inspectable. Native Codex child execution and delivery are not independently established by the available evidence. There is no demonstrated automatic gateway failover or full end-to-end multi-device concurrency evaluation.

## Supporting public evidence

- [OpenClaw issue #158936](https://github.com/openclaw/openclaw/issues/158936) — startup-watchdog report; the fix was authored by another contributor.
- [OpenClaw issue #202772](https://github.com/openclaw/openclaw/issues/202772) — SQLite rollback and maintenance-lease report; a related contributor fix addressed Doctor retry behavior, not the entire rollback issue.

## Potential practical applications

This pattern applies to engineering support workflows that delegate bounded research or code tasks, require returned evidence, and reserve consequential decisions for a human reviewer.
