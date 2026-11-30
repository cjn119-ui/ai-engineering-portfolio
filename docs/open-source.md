# Open-source work

This page distinguishes owner activity from fixes authored by other contributors and changes merged only into a private fork. Repository and pull request states were checked with GitHub API on Nov 30, 2026. A merge is attributed only to its target repository.

## Upstream OpenClaw activity

### Reported

- [Issue #158936](https://github.com/openclaw/openclaw/issues/158936): macOS readiness watchdog restart loop; reported with timeline and workaround. Issue closed after the contributor fix below.
- [Issue #142770](https://github.com/openclaw/openclaw/issues/142770): rollback/state and WebChat binding incident; others reproduced portions. Full resolution is not evidenced. Duplicate #142771 is not counted separately.
- [Issue #202772](https://github.com/openclaw/openclaw/issues/202772): rollback left SQLite in DELETE journal mode and a later Doctor step failed. The issue was closed after the partial fix below; remaining rollback behavior was explicitly separate.
- [Issue #201107](https://github.com/openclaw/openclaw/issues/201107): package-swap failure and diagnostic redaction; no independent reproduction or fix verified in the reviewed evidence.

### Investigated and reproduced

The owner investigated and reported the incidents above. For #202772, a maintainer independently reproduced the Linux behavior. For #142770, others reproduced parts of the report; this does not establish full resolution. No independent reproduction is established for #201107.

### Diagnostics supplied

Issue reports included timelines, reproduction context, and workarounds for #158936 and #142770; #202772 included the rollback/Doctor sequence. These are reported diagnostics, not claims of upstream code authorship.

### Fixes tested and proposed

- [PR #158954](https://github.com/openclaw/openclaw/pull/158954) was authored by another contributor and merged upstream Oct 9, 2026. The owner’s reboot trace on the PR build showed the original 120-second budget ending about 8 seconds before the gateway became ready. The PR author cited the trace when raising the budget to 300 seconds; the change shipped in 2026.10.1. This verifies one reboot trace on another contributor’s build, not fleet-wide operation.
- [PR #203024](https://github.com/openclaw/openclaw/pull/203024) was authored by another contributor and merged upstream Nov 21, 2026. It changes Doctor-side retry behavior; it does not establish that the separate rollback journal-mode issue was fully fixed.
- No owner-authored upstream fix PR is evidenced. No additional owner-proposed patch is claimed here.

## OpenClaw fork-local work

The OpenClaw fork is a private repository (not public). Its changes are fork-local and are not upstream merges. GitHub API inventory on Nov 30, 2026 showed eight of ten fork PRs merged; #1 and #9 closed unmerged. Representative work includes orchestration and child-result handling, ownership and GitHub workflows, drift handling, and recovery. The fork’s local commits and PRs are not linked because the repository is private; code-level human/AI authorship is not established line by line.

## Other public repositories

- [job-scoring-engine](https://github.com/cjn119-ui/job-scoring-engine) — PR #1 (README and CI workflow) merged; deterministic job evidence and scoring are separate committed project work.
- [flagler-fishing-report](https://github.com/cjn119-ui/flagler-fishing-report) — public deployed PWA; recent workflow results are date-scoped and do not establish source freshness.
- [pdf-book-pipeline](https://github.com/cjn119-ui/pdf-book-pipeline) — committed PDF generation and QA package; a full test run and publisher acceptance are not evidenced.
- [signed-approval-gate](https://github.com/cjn119-ui/signed-approval-gate) — standalone educational extraction; its README says it is not the running production code.

## Attribution summary

| Classification | Evidence-backed statement |
|---|---|
| Reported | Owner-authored upstream issue reports listed above. |
| Investigated | Owner supplied incident context and diagnostics; scope varies by issue. |
| Reproduced | Maintainer reproduced #202772; others reproduced portions of #142770. |
| Diagnostics supplied | Timelines, sequences, and workarounds are described in the issue records. |
| Fixes tested | Owner reboot trace on another contributor’s #158954 build; PR author used it to set the shipped 300-second startup budget. |
| Proposed | No owner-authored upstream patch is evidenced. |
| Fork-local | Eight PRs merged in the private OpenClaw fork; these did not merge upstream. |
| Other contributors’ upstream changes | #158954 and #203024 were authored by other contributors and merged upstream. |
| Owner-authored upstream changes | None evidenced. |

Issue/PR existence establishes the referenced repository event, not current deployment, broad reliability, or ownership of another contributor’s code.
