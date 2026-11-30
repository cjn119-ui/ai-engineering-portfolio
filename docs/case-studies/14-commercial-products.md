# Spreadsheet tools for HR teams, with the limits written down

Four tools built for other people to use: a spreadsheet that tracks employee compliance, one for onboarding and offboarding, a set that works out paid time off, and an offline composer for Instagram posts. This page also says where each one stops working, because a buyer should know that first.

## The limits are part of the product

The onboarding tracker's max-load scenario omitted 3,000 tasks and showed Missing for 50 flows in the Sheets edition. Invalid pasted values remain a live risk in Sheets. Both are documented as constraints rather than dressed up as passed acceptance — a buyer who hits the ceiling should have read about it first.

The PTO suite is the one with real parity evidence: nine disposable Excel scenarios covering 90 active-employee balances matched a Python reference within 1e-8.

```mermaid
flowchart LR
  R[Workflow requirements] --> W[Workbook or reference logic]
  W --> S[Scenario validation]
  S --> A[Buyer-facing files]
  A --> M[Market evidence]
```

## Specification

| Product | Detail |
| --- | --- |
| Compliance tracker | documented capacity 200 requirement rows, 20,000 training/report rows |
| Onboarding/offboarding tracker | eight-tab edition with buyer PDFs |
| PTO suite | Python reference logic plus workbook; 3 passing reference tests |
| Post studio | React/TypeScript, offline composer, PNG export, browser-local storage |
| Platforms | Excel 365, LibreOffice, native Google Sheets |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 30 Nov 2026 | disposable scenario generated 17,710 report rows | against documented capacity |
| 30 Nov 2026 | onboarding Sheets max-load omitted 3,000 tasks, Missing for 50 flows | known limit, retained |
| — | PTO parity: nine scenarios, 90 balances, within 1e-8 of Python reference | disposable copies |
| 19 Oct 2026 | one Etsy sale | owner-reported; no revenue amount evidenced |

Capacity and test results. Not user or sales metrics.

## What I did

I defined the requirements, gave product direction, reviewed the scenarios and reported publication status. The build and QA work involved AI agents — Claude Code and Codex where recorded — and the exact contribution split per artifact is not fully established.

## Limits

- Compatibility is incomplete and workbook behaviour differs by platform; these checks do not cover every Excel, Sheets, Windows or Numbers workflow.
- Listing contents, package versions, conversion, revenue totals and repeat sales are not independently verified.
- Tracker listing publication was owner-reported, not independently checked.
- Package and version reconciliation is outstanding.
- No screenshots are published, because the available captures were not inspected for personal information.
- No customer records appear anywhere in this evidence.
- Tests were not re-run for this revision.

## Source

No public repository or sanitised product artifact is linked.

## Where else this applies

Small teams needing compliance tracking, onboarding task generation and leave calculations in tools they already have — subject to validating it on the platform they actually use.
