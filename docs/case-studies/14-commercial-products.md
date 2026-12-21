# Validating HR workbooks

How do you know a paid time off workbook calculates leave correctly? I compared 90 Excel balances with a Python reference and tested a separate onboarding tracker under load.

## Testing the workbooks

I reviewed nine scenarios using disposable copies of the leave workbook. Across 90 employee balances, the Excel calculations matched the Python reference within a tolerance of 1e-8.

The Google Sheets onboarding tracker behaved differently at its maximum test load. It omitted 3,000 tasks and flagged 50 workflows as missing. Pasting invalid values could also bypass checks. I documented those limits so a team could assess the workbook against its own volumes and platform.

A related compliance tracker generated 17,710 report rows during testing. The specification also lists a separate offline publishing tool from the same product work.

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

The workbook counts come from test scenarios. The single sale is a separate, self-reported result.

## What I did

I defined the requirements, reviewed test scenarios and decided which limitations to document. AI coding agents, including Claude Code and Codex, helped build and test the tools. The records do not establish the exact split for each product.

## Limits

- Compatibility is incomplete and workbook behavior differs by platform; these checks do not cover every Excel, Sheets, Windows or Numbers workflow.
- Listing contents, package versions, conversion, revenue totals and repeat sales are not independently verified.
- Tracker listing publication was owner-reported, not independently checked.
- Package and version reconciliation is outstanding.
- No screenshots are published, because the available captures were not inspected for personal information.
- No customer records appear anywhere in this evidence.
- Tests were not re-run for this revision.

## Source

No public repository or sanitized product artifact is linked.

## Where else this applies

HR teams moving calculations between Excel and Google Sheets can compare employee balances against an independent reference, then test the highest expected volume on each platform.
