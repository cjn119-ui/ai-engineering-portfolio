# Distributed agent infrastructure

## Problem

Agent workloads and recovery data spanned multiple machines, creating coordination, backup, and availability concerns.

## Why it mattered

The topology needed clear primary and recovery roles, safe remote access, and evidence-based backup claims without implying automatic failover.

## Requirements & constraints

Sanitize all addresses and machine identifiers. Distinguish dated operational reports from present-day checks. Do not expose secrets or claim universal recoverability.

## Architecture

```mermaid
flowchart LR
  O[Primary gateway] -->|secure tunnel| M[Paired client and recovery]
  O --> D[Recall and encrypted recovery copy]
  S[Schedulers and watchdogs] --> O
  B[Offsite snapshots] --> R[Scratch restore verification]
```

## Implementation

Records describe a primary gateway, paired Mac client/recovery node, and recall node recovery copy. The Mac primary gateway was retired in October. No automatic gateway failover was found; simultaneous polling by two gateways had caused conflicts and duplicate sends. A Nov 25 scratch restore drill checked an offsite snapshot of 8,329 files / 4.7 GB and global plus 12 agent database exports; integrity and manifest/row-count checks passed. Full schema replay requires SQLite-vec (a dependency of OpenClaw's own database; no vector retrieval is claimed in this portfolio). Legacy unmarked snapshots were not pruned. Recall node redundancy was only partial: a refresh script existed, but owner-run refresh was pending; weekly verification was proposed.

## My contributions

The owner directed the infrastructure design and operated it. The source record does not assign every infrastructure change to a specific author.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. Operational notes credit agent investigation/deployment in places; exact contribution per component is not evidenced.

## Technologies

OpenClaw, SQLite, offsite snapshots, watchdogs.

## Key decisions

Use one primary gateway role and explicit recovery tiers; avoid concurrent ownership of the same polling integration. Keep verification cadence proposals separate from completed drills.

## Security & reliability

The topology is generalized to protect operational identifiers. A restore drill on scratch data does not prove every backup tier is current or restorable. A run-now guard and signed authorization are documented separately; they do not establish that scheduler execution itself runs as root.

## Testing & evaluation

The Nov 25 scratch restore drill reported hash and row-count matches and SQLite integrity success. No live infrastructure, tunnel, scheduler, or backup check was run for this draft.

## Verified results

Historical restore evidence supports one dated scratch drill. Current availability, backup freshness, and failover readiness are **Not evidenced**.

## Failed experiments & lessons

Dual gateway polling produced conflicts/duplicate sends. The records support explicit ownership and alerting, not automatic failover.

## Current status

Topology and restore details are historical operational records. Current live topology is **Not evidenced**; recall node redundancy was partly implemented with refresh pending.

## Limitations & future work

SQLite-vec (a dependency of OpenClaw's own database; no vector retrieval is claimed in this portfolio) is needed for full schema replay; legacy snapshot pruning, broader restore drills, and a verified recall node refresh remain gaps. No present runtime query was performed.

## Competencies demonstrated

Distributed-system role design, recovery planning, backup verification, operational boundaries, and reliability documentation.

## Public evidence

- OpenClaw fork: private repository (not public).
