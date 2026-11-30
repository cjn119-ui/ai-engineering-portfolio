# Integrations and automation

This inventory summarizes documented integration work and its evidence scope. Historical configuration or a mocked adapter test does not prove current account access, availability, or successful end-to-end operation.

| Integration | Status | Public-safe description | Evidence kind |
|---|---|---|---|
| Custom MCP servers | historically operational | Bounded memory and history-recall tools provide scoped search and passage retrieval; remote memory access is allowlisted. | Fixed-tool implementation, tests, and dated operational records; current availability not checked. |
| Telegram | historically operational | Used for owner alerts, recall responses, and scheduled report delivery. | Dated delivery receipts and historical recall use; partial media fallback is documented; current delivery health not checked. |
| Gmail | historically operational | Career-alert intake and read-only employer-response classification support owner review. | Dated dry-run records; latest cited run had apply mode off. No mailbox access in this review. |
| Slack | historically operational | Activity handoffs use bounded snapshot and posting tools; a separate watcher that did not deliver was replaced. | Documented tooling and historical handoff use; no fresh message or current connector check. |
| Google Drive | prototyped | Drive MCP appears in prior runtime tool configuration; this inventory does not claim a verified current account workflow. | Configuration/resource-load records only; current access and use are unverified. |
| Supabase | tested | Intelligence Lab includes a bounded mirror adapter with failure-handling tests. | Adapter and tests; no verified production integration or active persistent store. |
| RSS | implemented | Career discovery includes configured feed sources that resolve links to employer postings. | Dated source inventory; partial coverage, with no current end-to-end freshness check. |
| Browser automation (Playwright) | tested | A career-discovery rendering adapter uses a fresh, isolated browser context for pages that need rendering. Application preparation retains owner review and authorization gates; confirmation checks precede any explicitly authorized retry. | Mocked Playwright adapter test and documented owner-gate procedure; no live browser application execution verified. |

Browser rendering, form filling, resume upload, and application submission are separate capabilities. No application records are included here; no autonomous application submission or successful real application execution is claimed.
