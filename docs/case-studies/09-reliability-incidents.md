# Reliability incidents and operational learning

## Problem addressed

Agent and gateway workflows encountered startup loops, state rollback defects, long-context failures, worker leaks, and scheduled-job failures. Completion and delivery signals needed to remain distinct from actual recovery.

## Design requirements & constraints

Record reproducible symptoms, scope, and bounded mitigations. Separate upstream fixes from private changes, avoid exploitable detail, and do not claim a partial fix resolved an entire incident class.

## System architecture (Mermaid)

```mermaid
flowchart LR
  I[Incident signal] --> T[Triage and reproduce]
  T --> U[Upstream report or local mitigation]
  U --> V[Bounded verification]
  V --> L[Follow-up record]
```

## My engineering contributions

I reported upstream defects with reproduction context, tested a contributor's macOS startup fix in one reboot trace, directed local incident work, and chose supported recovery over direct database edits. Individual code authorship is not established by the incident records.

## AI-assisted implementation

Investigation and local implementation were substantially AI-assisted with Claude Code and Codex under my direction. I reviewed incident evidence and set verification boundaries.

## Technologies & methodologies

OpenClaw, Linux and macOS startup/update paths, SQLite rollback behavior, incident ledgers, deterministic watchdogs, alert-only monitors, and bounded reproduction traces.

## Significant engineering decisions (incl. rejected approaches)

For upstream issue #158936, I reported a macOS readiness-watchdog loop and workaround after five consecutive killed starts. Contributor-authored PR #158954 merged Oct 9, 2026; I recorded one post-reboot trace with one PID and no SIGTERM. The PR author cited my trace when raising the startup budget from 120 to 300 seconds; the 120-second budget expired about 8 seconds before readiness. The change shipped in 2026.10.1. For #202772, a maintainer reproduced Linux rollback behavior; merged PR #203024 added Doctor-side retry behavior, while separate rollback journal-mode behavior remained unresolved. A Nov 9 context incident involved a 101 MB transcript and failed supported compaction; direct database editing was avoided. A separate Nov 28 compaction-threshold trial was rolled back after repeated compactions. A watchdog design uses fail-closed classification and ownership checks; current activation and recovery outcome were not verified.

## Security & reliability

Host details, sensitive paths, and exploit mechanics are omitted. Restart and repair automation is bounded; alert-only behavior does not restart services. No broad reliability rate or complete resolution of the open reports is claimed.

## Testing methodology

The macOS fix has one owner-recorded post-reboot trace on the contributor's PR build. The #202772 maintainer reproduction is separate evidence. Tests and live systems were not re-run for this portfolio revision.

## Measurable outcomes (dated)

The #158936 report recorded five consecutive killed starts; one later reboot trace recorded a continuous run with one PID and no SIGTERM. These are observations from one system and build, not a fleet-wide result. The Nov 9 context incident recorded a 101 MB transcript.

## Current implementation status

PR #158954 and PR #203024 are **merged** upstream with the limited scopes above. The reboot trace was **verified** on the contributor’s PR build for one reboot; this is not owner-system operation. Issues #201107 and #142770 remain unresolved or incompletely verified in the supplied record. Current service health is not verified.

## Limitations

No Nov 30 live service check, recurrence analysis, complete fix for all reported behavior, or broad production validation was performed.

## Supporting public evidence

- [Upstream issue #158936](https://github.com/openclaw/openclaw/issues/158936) and [contributor-authored PR #158954](https://github.com/openclaw/openclaw/pull/158954)
- [Upstream issue #202772](https://github.com/openclaw/openclaw/issues/202772) and [PR #203024](https://github.com/openclaw/openclaw/pull/203024)
- [Upstream issue #201107](https://github.com/openclaw/openclaw/issues/201107) and [issue #142770](https://github.com/openclaw/openclaw/issues/142770)

## Potential practical applications

This incident method applies to agent gateways and scheduled services where restart loops, database recovery, or context failures can produce false completion signals.
