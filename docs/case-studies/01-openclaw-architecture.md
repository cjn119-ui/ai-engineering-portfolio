# OpenClaw orchestration and operating architecture

## Problem

A single AI assistant workflow had to coordinate research, engineering work, memory retrieval, scheduled activity, and approval-gated operations across multiple agents and devices. The system needed to keep delegated work visible until results returned, avoid overlapping or stale work, and distinguish proposals from verified completion.

## Why it mattered

An orchestration layer can fail quietly when a supervisor reports completion before its child work finishes, repeats work already in progress, or treats a model’s claim as evidence. Cross-device operation adds further risks: stale checkouts, competing workers, and conflicting gateway activity.

## Requirements & constraints

- Keep a chief supervisor responsible for the request, delegation, synthesis, and final completion decision.
- Route specialist work to bounded agents and collect their results before declaring the cycle complete.
- Use Codex as a child delivery agent for scoped implementation or investigation tasks, with a handoff that states files, status, and verification evidence.
- Track current-cycle evidence and in-flight work; prevent duplicate work with fingerprints, leases, and repository ownership rules where implemented.
- Keep cross-device access and recovery distinct from automatic failover. Do not assume paired devices can safely run the same gateway workload concurrently.
- Preserve owner review for actions that need authority.

## Architecture

```mermaid
flowchart TD
    Owner[Owner request and review] --> Chief[Chief supervisor]
    Chief --> Research[Research specialist]
    Chief --> Engineering[Engineering specialist]
    Engineering --> Codex[Codex child delivery]
    Research --> Handoff[Evidence handoff]
    Codex --> Handoff
    Handoff --> Chief
    Chief --> Verify[Current-cycle verification]
    Verify --> Owner
    Chief --> Memory[Approved memory and recall]
    Chief --> Approval[Owner approval gate]
```

The diagram summarizes the custom workflow evidenced in the private OpenClaw fork and related project records. It is not a diagram of all upstream OpenClaw behavior.

## Implementation

The upstream OpenClaw project supplies the underlying agent platform. Custom work in the fork added or coordinated chief-cycle delegation and child-result collection, current-cycle completion checks, in-flight work tracking, repository ownership guidance, approval interfaces, and supporting operational tools. The fork also contains project-specific memory, reliability, and monitoring integrations.

A chief-cycle change made pending child work block completion, collected child results, and bounded abandoned-child handling. Other committed changes require current-cycle proof before completion and add checkout-drift or repository-ownership checks. Work is split among the upstream platform, fork-local custom work, and adjacent private projects; they should not be treated as one upstream feature set.

Cross-device operation was recorded with a production gateway and paired client/recovery devices. Earlier duplicate polling and conflict behavior informed a single-primary approach. No automatic gateway failover is evidenced. The records describe a shared work queue and coordination work, but do not establish that every workflow uses it or that all concurrent access conflicts are prevented.

## My contributions

I designed and specified the operating model, chose boundaries for delegation and owner control, directed implementation, reviewed behavior, and operated the system. I also reported selected upstream defects with reproducible evidence. Public upstream reports do not imply that I authored upstream code.

## AI agent contributions

Claude Code and Codex substantially assisted with implementation, investigation, documentation, and delivery. Agents performed delegated research or code work and returned handoffs for chief review. Available evidence does not support a reliable line-by-line split of human and AI-authored code.

## Technologies

OpenClaw; Claude Code; Codex; Git and GitHub; agent delegation and handoffs; scheduled workflows; SQLite-backed components; cross-device client and gateway operation.

## Key decisions

- Treat the chief as a supervisor that gathers evidence, not as an authority that can mark work complete by assertion.
- Require child-result collection and current-cycle evidence before declaring completion.
- Use separate workspaces and repository ownership conventions to reduce checkout conflicts.
- Keep approval-bearing operations owner-gated.
- Treat paired devices as distinct roles; do not imply seamless automatic failover.

## Security & reliability

Approval-bearing operations use separate authorization controls described in the signed-approval case study. Work tracking, repository digests, leases, and current-cycle checks address selected stale or duplicate-work risks. These mechanisms do not establish universal conflict freedom, secure operation of every agent, or current production health. A live infrastructure audit was not part of this documentation work.

## Testing & evaluation

The cited evidence includes committed changes, project tests, historical operational records, and upstream issue reproductions. No tests or live services were run while preparing this case study. The evidence does not establish a single end-to-end test of the complete architecture across every device and agent.

## Verified results

- **committed:** fork-local orchestration, child collection, completion-proof, and repository workflow changes are recorded in Git history.
- **merged:** selected pull requests in the private fork were merged into that fork; this is not an upstream OpenClaw merge.
- Selected upstream issues document reported defects; the owner recorded one reboot trace verifying a contributor's fix PR for the macOS startup issue.
- **operationally-verified:** historical checks exist for specific workflows and dates. They do not establish current system health.

## Failed experiments & lessons

Running the same polling workload on two gateways caused conflicts and duplicate activity; the topology was adjusted to avoid treating paired devices as interchangeable active gateways. Child work that was still pending also exposed a false-completion risk, leading to explicit result collection and current-cycle evidence checks. These are bounded lessons from the recorded system, not proof that all failure modes are eliminated.

## Current status

Custom orchestration work is **implemented** and **committed** in a **private repository (not public)**. Some fork pull requests are **merged** within that private fork. Current deployment and runtime status were not rechecked for this portfolio draft. Upstream OpenClaw remains a separate project; no owner-authored upstream code merge is evidenced.

## Limitations & future work

A current live topology check, complete end-to-end workflow evaluation, and broader concurrency testing are not evidenced here. Public readers cannot inspect the private fork. The architecture should not be presented as a productized multi-agent framework or as autonomous, failure-free operation.

## Competencies demonstrated

Agent orchestration; delegation design; evidence-based completion; operational workflow design; cross-device coordination; failure analysis; repository hygiene; human approval boundaries; AI-assisted engineering direction and review.

## Public evidence

- [OpenClaw issue #158936: macOS startup watchdog report](https://github.com/openclaw/openclaw/issues/158936) — public upstream issue; the fix was a PR by another contributor. This is not evidence of owner-authored upstream code.
- [OpenClaw issue #202772: rollback and SQLite maintenance-lease behavior](https://github.com/openclaw/openclaw/issues/202772) — public upstream report; a related upstream change addressed Doctor retry behavior, not the full rollback issue.
- The custom implementation is in a **private repository (not public)**.
