# Whose code is whose

My code lives in three places: a private copy of someone else's project, a few public projects of my own, and the original projects themselves. In a portfolio it is easy to let work on a private copy sound like work accepted into the original. Those are different claims and I keep them apart.

To be unambiguous: no owner-authored upstream OpenClaw PR appears in the queried inventory. The upstream fixes referenced here were authored by other contributors after I reported the issues.

## How concurrent work stayed out of its own way

Worktrees isolate concurrent changes, which is what stops two streams of work from fighting over one checkout. CI results were read for the specific revision tested and nothing broader — a green run says that revision passed, not that the service is healthy.

The private fork holds custom engineering: a GitHub CLI workflow, an opt-in oversight hook, CI, secret checks, drift reporting and deployment records. Private fork work, not upstream acceptance.

```mermaid
flowchart LR
  W[Working tree] --> G[Git and GitHub tools]
  G --> P[Pull request]
  P --> C[Actions and review evidence]
  I[Upstream issue report] --> U[Upstream contribution]
```

## Evidence

| Result | Scope |
| --- | --- |
| 8 of 10 selected private-fork PRs merged; #1 and #9 closed unmerged | historical inventory through Nov 2026 |
| no owner-authored upstream PR found | queried search; does not prove absence of deleted or inaccessible records |
| Flagler: 47 merged PRs (#2–26, #28–42, #45–51); #27, #43, #44 closed unmerged | supplied inventory and date range |
| Intelligence Lab PR #2 CI succeeded on the merge commit; PR #3's latest run succeeded at its checked SHA | dated repository CI, tested revision only |
| Job Scoring Engine PR #1 (README and CI workflow) merged | does not establish a feature contribution |

These counts describe the supplied inventory, not total engineering output.

## What I did

I designed the repository workflows, directed and reviewed changes, reported upstream issues, and coordinated work across worktrees and contributors. Account and co-author metadata are attribution signals, not proof of unaided authorship of any line.

Implementation was substantially AI-assisted with Claude Code and Codex. I specified requirements, coordinated the agent work, reviewed diffs and CI, and ran the repository operations.

## Limits

- The inventory is selective and omits many review comments and PRs.
- CI success applies only to the tested revision.
- Secret checks are documented tooling, not a guarantee that no secret ever entered history.
- Opt-in hooks and CI give bounded signals, not production health.
- Current runtime status of the private tooling is unverified.
- The private fork, hosts, paths and operational tooling are not linked.

## Source

- [Public Job Scoring Engine](https://github.com/cjn119-ui/job-scoring-engine) and [merged PR #1](https://github.com/cjn119-ui/job-scoring-engine/pull/1)
- [Issue #158936](https://github.com/openclaw/openclaw/issues/158936) and [contributor-authored fix PR #158954](https://github.com/openclaw/openclaw/pull/158954)
- [Issue #202772](https://github.com/openclaw/openclaw/issues/202772) and [limited retry PR #203024](https://github.com/openclaw/openclaw/pull/203024)

## Where else this applies

Isolating concurrent work, preserving CI evidence, keeping private and upstream contributions distinct, and making a release claim traceable to a revision.
