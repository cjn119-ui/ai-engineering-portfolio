# Backups I tested by actually restoring them

My AI agents, their schedules and their stored memory run across three machines. Linking two machines makes people assume the second takes over if the first fails. It does not here, and I have not built that.

## What the restore drill proved, and what it didn't

On 25 Nov 2026 I ran a scratch restore from the offsite snapshot: 8,329 files, 4.7 GB, the global database plus 12 agent database exports. Manifest and hash checks, row counts and SQLite integrity all passed.

That is a scratch restore, not disaster recovery. Application-level recovery was not exercised, and the drill says nothing about whether every backup tier is currently fresh. A restore that passes integrity checks has proved the bytes survived — not that the system would come back.

## Decisions

The topology was simplified in October 2026 around a cloud primary and a paired recovery client, and polling ownership was consolidated to one owner. Two concurrent pollers is a class of bug that is miserable to diagnose and trivial to prevent.

An inefficient watcher with no delivery was replaced by a deterministic one. Readiness alerts fire after three consecutive failures and again on recovery, and they are alert-only — nothing restarts a service on their behalf.

System Gardener's signed run-now guard was deployed on 29 Nov. Its request was still waiting on my tap; end-to-end approval stayed pending.

```mermaid
flowchart LR
  O[Primary host] --> M[Paired client]
  O --> D[Recall node]
  S[Scheduled services] --> O
  B[Offsite snapshots] --> R[Scratch restore checks]
```

Illustrative system diagram; not a captured production trace.

## Specification

| Parameter | Value |
| --- | --- |
| Topology | cloud primary, paired recovery client, recall node |
| Polling ownership | consolidated to one owner |
| Failover | none; pairing does not imply automatic failover |
| Snapshots | encrypted, offsite |
| Restore checks | manifest and hash, row counts, SQLite integrity |
| Alerting | after three consecutive failures and on recovery; alert-only, no restart |

Hostnames, addresses, paths, credentials, vendor and alert-channel details are deliberately omitted.

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 25 Nov 2026 | scratch restore: 8,329 files (4.7 GB), global plus 12 agent database exports; manifest/hash, row-count and integrity checks passed | that drill only; no application-level recovery |
| 29 Nov 2026 | System Gardener signed run-now guard deployed | request still awaiting owner tap |

## What I did

I set the topology and recovery requirements, operated the infrastructure, coordinated the backup verification and consolidated polling ownership. The recovery and rollback decisions were mine.

Infrastructure changes and investigations were substantially AI-assisted with Claude Code and Codex under my direction. The records do not assign every change to one author, and I make no unaided coding claim.

## Limits

- The drill does not establish that every backup tier is current or recoverable.
- No automatic failover, no complete recovery rehearsal, no 30 Nov runtime check.
- Recall redundancy was partially implemented; refresh and weekly verification were not completed in the evidence.
- Current topology and backup freshness are unverified.
- Alerting and signed authorization do not prove a recovery action ran successfully.

## Source

No public repository or sanitized restore artifact.

## Where else this applies

Small distributed agent systems that need honest recovery planning: role separation, one polling owner, and a manifest-backed restore drill — without overstating it as high availability.

The wider architecture these backups protect, and why the work is split across three machines, is covered in [running AI agents across three machines](18-infrastructure-operations.md).
