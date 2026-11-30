# GitHub engineering and repository operations

## Problem

Work across a fork, private repositories, and upstream projects needed clear ownership, safe change tracking, CI signals, and accurate reporting of where a change landed.

## Why it mattered

Fork-local engineering, upstream contributions, and private operational changes are different evidence classes. Confusing them can overstate impact or authorship.

## Requirements & constraints

Do not claim upstream OpenClaw authorship. Keep private work described as “private repository (not public).” Public evidence links must point only to extant public repositories, PRs, or issues.

## Architecture

```mermaid
flowchart LR
  W[Working checkout] --> G[GitHub engineering tools]
  G --> P[Fork pull request]
  P --> C[CI and review evidence]
  I[Upstream issue report] --> U[Upstream maintainer workflow]
```

## Implementation

The OpenClaw fork contains custom local engineering and tools, including a GitHub CLI workflow, opt-in oversight hook, CI, secret checks, drift reporting, and deployment-record tooling. Eight of nine fork PRs in the evidence inventory were merged; one was closed without merge. A separate fork PR records reconciliation of host-only commits. This is fork engineering and does not imply upstream acceptance.

The owner also reported issues to upstream OpenClaw. The evidence found no owner-authored upstream PR in the queried search. Issue #158936 led to a separate contributor-authored upstream PR; issue #202772 led to a limited upstream retry change. Other open reports remain distinct and do not establish fixes.

The public `job-scoring-engine` repository provides an example of sanitized, product-focused open-source engineering, with a test workflow and README describing synthetic data and omitted application workflow.

## My contributions

The owner designed, specified, directed, reviewed, and operated the work. GitHub account authorship records are not sufficient to assign line-level human versus AI authorship.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. Some repository records explicitly identify co-authors or agent work; contribution is not attributed solely to the owner or solely to AI.

## Technologies

Git, GitHub PRs/issues, GitHub Actions, command-line tooling, CI, secret checks, repository drift and deployment records.

## Key decisions

Track fork PRs separately from upstream reports; make oversight hooks opt-in; use CI for deterministic regression checks; do not infer deployment from a commit or PR merge.

## Security & reliability

The public case study omits local host details and private repository paths. Secret checks and safe workflow docs are documented features, not a guarantee that no secret has ever existed in history. No exploit details are included.

## Testing & evaluation

For Intelligence Lab, PR #2 CI succeeded on the merge commit and PR #3's latest listed CI run succeeded at its checked SHA. These are repository CI results; they do not establish current production health. The portfolio draft did not run repository tests.

## Verified results

The supplied PR inventory records fork PR #5 (GitHub engineering layer), #8 (follow-up), #10 (drift), #11 (reconciliation), #12 (stabilization), and #17 (skipped-run metrics) as merged. The fork activity is **merged** where listed. Upstream code authorship by the owner is **Not evidenced**.

## Failed experiments & lessons

Fork PR #9 closed without merge. A separate upstream report's partial fix did not resolve every rollback behavior. Lesson: preserve merge status and scope of fix precisely.

## Current status

Fork PRs (private repository, not public) and the public job-scoring-engine repo are **committed**/**merged** as recorded. Private-repository runtime status is **Not evidenced** here.

## Limitations & future work

The inventory does not include every review comment or full PR trail. CI success is not production verification. Search results do not prove the absence of inaccessible or deleted upstream discussions.

## Competencies demonstrated

GitHub workflow design, repository governance, CI integration, issue reporting, evidence-based release status, and AI-assisted engineering direction.

## Public evidence

- OpenClaw fork and its PRs: private repository (not public); PR numbers are cited as inventory only.
- [Public job-scoring-engine repository](https://github.com/cjn119-ui/job-scoring-engine)
