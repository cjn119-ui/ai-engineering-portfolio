# When a system says it recovered but has not

A program that kept dying as it started. A database that quietly undid its own changes. A conversation file too large to process. The same lesson came back each time: a system will tell you it has finished long before it has actually recovered, and I learned not to accept the first as proof of the second.

## The startup watchdog

I hit five consecutive killed starts on macOS and reported it upstream as issue #158936, with the reproduction context and a workaround. A contributor authored the fix in PR #158954, merged 9 Oct 2026.

The useful detail: the readiness budget was 120 seconds and readiness arrived about 8 seconds after it expired. The PR author cited my trace when raising the budget to 300 seconds. It shipped in 2026.10.1. I recorded one post-reboot trace on their build — one PID, no SIGTERM, continuous operation.

One trace, one build, one machine. I did not author the fix, and that trace is not a fleet result.

## SQLite rollback

Issue #202772. A maintainer reproduced the Linux rollback behavior, and merged PR #203024 added Doctor-side retry behavior. The separate rollback journal-mode behavior stayed unresolved — a partial fix closing part of an incident class is not the class resolved, and the record says so.

## The 101 MB transcript

A context incident on 9 Nov involved a 101 MB transcript where supported compaction failed. The tempting move was to edit the database directly. I did not, and chose supported recovery instead; a database you repaired by hand is a database you no longer understand.

A separate compaction-threshold trial on 28 Nov was rolled back after repeated compactions.

```mermaid
flowchart LR
  I[Incident signal] --> T[Triage and reproduce]
  T --> U[Upstream report or local mitigation]
  U --> V[Bounded verification]
  V --> L[Follow-up record]
```

More operational incidents, including a credential boundary that reshaped the architecture, are in [running AI agents across three machines](18-infrastructure-operations.md).

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| — | #158936: five consecutive killed starts recorded | one system |
| 9 Oct 2026 | PR #158954 merged upstream; one post-reboot trace, one PID, no SIGTERM | contributor's build, one reboot; not owner-system operation |
| — | #202772 reproduced by a maintainer; PR #203024 merged | Doctor retry only; journal-mode behavior unresolved |
| 9 Nov 2026 | 101 MB transcript, supported compaction failed | direct database editing avoided |

## What I did

I reported the upstream defects with reproduction context, tested the contributor's macOS fix in one reboot trace, directed the local incident work, and chose supported recovery over direct database edits. The incident records do not establish individual code authorship, and the upstream fixes were not mine.

Investigation and local implementation were substantially AI-assisted with Claude Code and Codex under my direction. I reviewed the evidence and set the verification boundaries.

## Limits

- No live service check on 30 Nov, no recurrence analysis, no broad production validation.
- Issues #201107 and #142770 remain unresolved or incompletely verified in the supplied record.
- Restart and repair automation is bounded; alert-only monitors do not restart services.
- A watchdog design using fail-closed classification and ownership checks exists, but its current activation and recovery outcome are unverified.
- Host details, sensitive paths and exploit mechanics are deliberately omitted.
- No broad reliability rate is claimed.

## Source

- [Issue #158936](https://github.com/openclaw/openclaw/issues/158936) and [contributor-authored PR #158954](https://github.com/openclaw/openclaw/pull/158954)
- [Issue #202772](https://github.com/openclaw/openclaw/issues/202772) and [PR #203024](https://github.com/openclaw/openclaw/pull/203024)
- [Issue #201107](https://github.com/openclaw/openclaw/issues/201107) · [issue #142770](https://github.com/openclaw/openclaw/issues/142770)

## Where else this applies

Agent gateways and scheduled services where restart loops, database recovery or context failures can produce a false completion signal.
