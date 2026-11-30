# Reliability incidents and operational learning

## Problem

Agent and gateway workflows encountered startup loops, state rollback defects, long-context failures, worker leaks, and scheduled-job failures.

## Why it mattered

Failures could interrupt work or produce misleading completion and delivery signals. Incident handling needed reproducible reports, bounded mitigations, and careful distinction between upstream and fork-local changes.

## Requirements & constraints

Report only evidenced outcomes. Do not expose exploitable security details. Do not claim authorship of upstream OpenClaw or treat a partial fix as a complete resolution.

## Architecture

```mermaid
flowchart LR
  I[Incident signal] --> T[Triage and reproduce]
  T --> U[Upstream report or local mitigation]
  U --> V[Verification evidence]
  V --> L[Ledger and follow-up]
```

## Implementation

- **Upstream:** issue #158936 recorded a macOS readiness watchdog restart loop; the owner reported five consecutive killed starts and a workaround. Upstream PR #158954 merged Oct 9. The owner tested the PR build after reboot and recorded a continuous run with one PID and no SIGTERM. The PR author later reported it shipped in 2026.10.1 with a 300-second startup budget. This is one bounded verification, not a fleet-wide claim.
- **Upstream partial fix:** issue #202772 reported rollback restoring SQLite databases in DELETE journal mode, causing a later Doctor maintenance-lease busy failure. Maintainer reproduced Linux behavior; PR #203024 merged Nov 21 for Doctor-side retry behavior. The evidence explicitly says remaining rollback journal-mode behavior needed a separate fix.
- **Open report:** #201107 reports a package-swap failure and redacted diagnostic; independent reproduction and fix are **Not evidenced**.
- **Open report:** #142770 combines rollback/state incompatibility and an ACP conversation-binding issue; later reports by others reproduced part of it. A complete fix is **Not evidenced**. #142771 was closed as a duplicate.
- **Local incidents:** a Nov 9 context preparation/compaction incident involved a 101MB transcript and a supported compaction failure; direct DB editing was avoided. A separate Nov 28 compaction-threshold trial was rolled back after repeated compactions. Do not conflate these incidents.
- **Mitigations:** local records describe a catalog-worker watchdog with fail-closed classification, ownership rechecks, health verification, and rollback paths; its current activation and recovery outcome are **Not evidenced**. A deterministic availability alert was documented as alert-only, with no restart.

## My contributions

The owner reported upstream defects, supplied reproduction context, tested a proposed upstream fix in the bounded watchdog case, and directed local incident work. Repository evidence does not prove who typed individual code lines.

## AI agent contributions

Implementation and investigation were substantially AI-assisted using Claude Code and Codex. Agent involvement is documented in local operations notes, but incident-by-incident line attribution is **Not evidenced**.

## Technologies

OpenClaw, SQLite, macOS readiness watchdog, Linux update/rollback paths, incident ledgers, deterministic watchdog and alert scripts.

## Key decisions

Separate upstream fixes from fork-local changes; retain unresolved portions in the incident record; avoid direct database edits when supported recovery failed.

## Security & reliability

Sensitive paths, host identifiers, and exploit details are omitted. Alert-only behavior and approval-gated recovery constrain automated action. No broad production reliability rate is evidenced.

## Testing & evaluation

The watchdog issue has one post-reboot PR-build verification. For #202772, maintainer reproduction supports the report; for #158936 only the owner's own trace is recorded. No tests or live systems were exercised for this portfolio draft.

## Verified results

PR #158954 merged upstream and the bounded post-reboot verification was recorded. PR #203024 merged upstream for a limited retry fix. Other listed reports remain unresolved or incompletely verified in the supplied evidence.

## Failed experiments & lessons

Compaction threshold behavior worsened under the observed session; reverting it was appropriate. Large context, environment-specific update failures, and stale feeds require separating workload faults from infrastructure faults.

## Current status

Incident findings are historical. Current service health and issue resolution state beyond the cited evidence are **Not evidenced**.

## Limitations & future work

No Nov 30 live service checks, full upstream defect resolution, or broad incident recurrence analysis was performed.

## Competencies demonstrated

Incident reporting, reproducibility reasoning, upstream collaboration, mitigation design, and precise closure criteria.

## Public evidence

- [Upstream issue #158936](https://github.com/openclaw/openclaw/issues/158936)
- [Upstream PR #158954](https://github.com/openclaw/openclaw/pull/158954)
- [Upstream issue #202772](https://github.com/openclaw/openclaw/issues/202772)
- [Upstream PR #203024](https://github.com/openclaw/openclaw/pull/203024)
- [Upstream issue #201107](https://github.com/openclaw/openclaw/issues/201107)
- [Upstream issue #142770](https://github.com/openclaw/openclaw/issues/142770)
