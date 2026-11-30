# Open-source work

## Upstream OpenClaw

Work on `openclaw/openclaw` documented here consists of issue reports and scoped verification, not authored upstream pull requests. The evidence search found no upstream PR authored by `cjn119-ui`. The upstream project’s source and authorship remain its own.

| Reference | Evidence-backed classification | Outcome and boundary |
|---|---|---|
| [Issue #158936](https://github.com/openclaw/openclaw/issues/158936) | Reported with timeline and workaround; fix PR [#158954](https://github.com/openclaw/openclaw/pull/158954) authored by another contributor and merged; the owner verified one reboot trace on that PR build | The PR author noted shipment in 2026.10.1. The owner’s check applies to that build and reboot trace, not every macOS system. |
| [Issue #142770](https://github.com/openclaw/openclaw/issues/142770) | Reported; reproduced by others | The full rollback/ACP report is not evidenced as resolved. Duplicate issue #142771 is not counted separately. |
| [Issue #202772](https://github.com/openclaw/openclaw/issues/202772) | Reported; reproduced by maintainer; issue closed; associated [PR #203024](https://github.com/openclaw/openclaw/pull/203024) merged | PR addresses Doctor-side retry behavior. Do not claim it fixed the separate rollback journal-mode behavior. |
| [Issue #201107](https://github.com/openclaw/openclaw/issues/201107) | Reported | Independent reproduction or fix is not evidenced. |

No upstream authorship or upstream merge is claimed for the portfolio owner.

## OpenClaw fork

The OpenClaw fork is a private repository (not public). Its PRs and custom engineering are fork-local and are not upstream merges. No per-line human/AI attribution is established.

- OpenClaw fork: private repository (not public).

## Public project repositories

- [job-scoring-engine](https://github.com/cjn119-ui/job-scoring-engine) — evidence-based deterministic scoring; published README explicitly excludes application submission.
- [flagler-fishing-report](https://github.com/cjn119-ui/flagler-fishing-report) — deployed Pages PWA; forecast limitations are summarized in the project evidence.
- [pdf-book-pipeline](https://github.com/cjn119-ui/pdf-book-pipeline) — committed PDF generation and QA package; a full test run is not evidenced in the audit.
- [signed-approval-gate](https://github.com/cjn119-ui/signed-approval-gate) — standalone educational extraction; repository README says this is not the running production code.

## Verification vocabulary

“Reported” means an issue was filed. “Reproduced” is stated only when the evidence records a reproduction. “Proposed” refers to a proposed fix. “Merged” applies to the specific repository receiving the merge. “Verified” is scoped to the recorded check. Public issue or PR existence does not prove current deployment or broad reliability.
