# Distributed agent infrastructure and recovery

## Problem addressed

Agent workloads, scheduling, and recovery data spanned a primary host, paired client, and recall node. The design needed clear ownership and recoverability without implying automatic failover.

## Design requirements & constraints

Keep hostnames, addresses, paths, and credentials private. Distinguish historical operational checks from present state. Avoid concurrent polling owners and distinguish a scratch restore from full disaster recovery.

## System architecture (Mermaid)

```mermaid
flowchart LR
  O[Primary host] --> M[Paired client]
  O --> D[Recall node]
  S[Scheduled services] --> O
  B[Offsite snapshots] --> R[Scratch restore checks]
```

Illustrative system diagram; not a captured production trace.

## My engineering contributions

I directed topology and recovery requirements, operated the infrastructure, coordinated backup verification, and made the single-owner polling decision after conflicts and duplicate sends. Records do not assign every implementation change to one author.

## AI-assisted implementation

Infrastructure changes and investigations were substantially AI-assisted with Claude Code and Codex under my direction. I reviewed operational evidence and made the recovery and rollback decisions; no unaided coding claim is made.

## Technologies & methodologies

Multi-host agent operations, encrypted snapshots, and manifest/hash plus database-integrity checks. Messaging integrations supported scoped alerting.

## Significant engineering decisions (incl. rejected approaches)

The Mac gateway role was retired in October 2026; a dated topology record describes Oracle as primary and the Mac as paired recovery/client. Duplicate polling of a shared alert channel caused conflicts and duplicate sends, so concurrent polling was rejected. System Gardener's signed run-now guard was deployed Nov 29, but its request still awaited owner tap; end-to-end approval remained pending. Readiness alerts were documented as firing after three consecutive failures and on recovery, with alert-only behavior and no restart. An inefficient watcher without delivery was replaced by a deterministic watcher.

## Security & reliability

The topology is generalized to omit operational identifiers. No automatic gateway failover is evidenced. Redundancy work was partially complete in the dated record. Alerting and signed authorization do not prove recovery actions ran successfully.

## Testing methodology

On Nov 25, 2026, a scratch restore checked the offsite snapshot manifest and hashes, row counts for the global database and 12 agent database exports, and SQLite integrity. The check did not include full application-level recovery. No live infrastructure, scheduler, alert delivery, or current backup check was performed alongside this dated restore record.

## Measurable outcomes (dated)

The Nov 25 scratch restore covered 8,329 files (4.7 GB) and the global plus 12 agent database exports. Manifest/hash, row-count, and SQLite integrity checks passed in that drill only.

## Current implementation status

Topology and restore are **historically operational** based on dated records. The scratch restore was **tested**. Recall redundancy was partially implemented; refresh and weekly verification were not completed in the evidence. Current topology and backup freshness are unverified.

## Limitations

The drill does not establish that every backup tier is current or recoverable. Application-level recovery was not fully exercised. No automatic failover, complete recovery rehearsal, or Nov 30 runtime check is evidenced.

## Supporting public evidence

- No public repository or sanitized restore artifact is included here.

## Potential practical applications

The role separation, single-owner polling, and manifest-backed scratch restore pattern can help small distributed agent systems plan recovery without overstating high availability.
