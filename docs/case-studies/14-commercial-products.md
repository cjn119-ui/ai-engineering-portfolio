# TRO Intelligence and digital workflow products

## Problem addressed

HR, leave, and content workflows need usable records, repeatable calculations, and clear packaging. Product artifacts and owner-reported publication or sales must remain distinct from independently verified customer outcomes.

## Design requirements & constraints

Use aggregate evidence only. Do not publish personal or customer records. Treat workbook scenario coverage as bounded; it does not prove cross-platform compatibility, legal compliance, or market validation.

## System architecture (Mermaid)

```mermaid
flowchart LR
  R[Workflow requirements] --> W[Workbook or reference logic]
  W --> S[Scenario validation]
  S --> A[Buyer-facing files]
  A --> M[Market evidence]
```

## My engineering contributions

I supplied product direction and clarified publication status in project records. The build and QA work involved AI agents, but the exact contribution split for each artifact is not fully established.

## AI-assisted implementation

Implementation and QA were substantially AI-assisted with Claude Code and Codex where recorded. I defined requirements, directed work, reviewed scenarios, and reported publication; this is not a claim of unaided coding proficiency.

## Technologies & methodologies

TRO Intelligence employee compliance and onboarding/offboarding trackers, Excel 365, LibreOffice, native Google Sheets, Python reference logic, React/TypeScript post studio, and buyer-facing PDFs and images.

## Significant engineering decisions (incl. rejected approaches)

The compliance tracker documents capacity of 200 requirement rows and 20,000 training/report rows; a disposable scenario generated 17,710 report rows. The onboarding/offboarding tracker has an eight-tab edition and buyer PDFs; a max-load test omitted 3,000 tasks and showed Missing for 50 flows in the Sheets edition. The PTO reference suite recorded 3 passing tests, and nine disposable Excel scenarios across 90 active-employee balances matched the Python reference within 1e-8. An Instagram Post Studio is an offline composer with PNG export and browser-local storage. The known max-load and paste-validation limits are retained as constraints rather than represented as passed acceptance.

## Security & reliability

No customer records or uninspected screenshots are included. Invalid pasted values remain a Sheets risk; package/version reconciliation and some compatibility checks are outstanding. Tracker listing publication was owner-reported, not independently checked. A single Etsy sale was owner-reported on Oct 19, 2026; no revenue amount is evidenced.

## Testing methodology

Evidence consists of scenario testing against disposable copies and, for PTO, comparison with Python reference calculations. These checks do not cover every Excel, Sheets, Windows, or Numbers workflow. Tests were not re-run for this portfolio revision.

## Measurable outcomes (dated)

The v7 evidence dated Nov 30, 2026 shows, the compliance workbook documented capacity of 200 requirement rows and 20,000 training/report rows; a disposable scenario generated 17,710 report rows. The onboarding Sheets max-load scenario omitted 3,000 tasks and showed Missing for 50 flows. - **PTO workbook parity:** nine scenarios compared 90 balances within 1e-8 of a Python reference. These are documented capacity and test results, not user or sales metrics.

## Current implementation status

The trackers and post studio are **implemented**; scenario testing is documented. Selected listing and bundle publication is **reported by owner**; live listing contents and customer downloads are not independently verified. Commercial validation is unverified.

## Limitations

Compatibility remains incomplete, and workbook behavior differs by platform. Listing contents, package versions, conversion, revenue totals, and repeat sales are not independently verified. No screenshots are published because the available captures were not inspected for personal information.

## Supporting public evidence

- No public repository or sanitized product artifact is linked. No private repository or uninspected screenshot is linked.

## Potential practical applications

These artifacts demonstrate spreadsheet-based compliance tracking, onboarding task generation, leave calculations, and lightweight content composition for small teams, subject to platform-specific validation.
