# Small commercial and workflow products

## Problem

Several spreadsheet and content tools were built to address practical HR, leave, and content-production workflows. Product artifacts and user reports need to be separated from verified sales and customer outcomes.

## Why it mattered

Operational correctness and packaging are meaningful product work, but workbook scenario coverage is not the same as cross-platform compatibility or market validation.

## Requirements & constraints

Aggregate only. Do not publish personal application records, employer names, customer data, or unsupported sales claims. Treat seller publication and sales evidence according to its source.

## Architecture

```mermaid
flowchart LR
  R[Workflow requirements] --> W[Workbook or reference logic]
  W --> S[Scenario validation]
  S --> A[Buyer-facing files and listing assets]
  A --> M[Market evidence]
```

## Implementation

- **Employee compliance tracker:** Excel 365 and LibreOffice workbook variants and listing assets. The documented v7 capacity was 200 requirement rows and 20,000 training/report rows; a disposable scenario generated 17,710 report rows. Posting was owner-reported; listing contents were not independently checked.
- **Onboarding/offboarding tracker:** eight-tab tracker editions and buyer PDFs. The evidence records a max-load test that omitted 3,000 tasks and showed Missing for 50 flows; this is a known limit. Listing and bundle publication were owner-reported.
- **PTO and leave tracker:** Python reference implementation and Excel workbook scenarios. Evidence records 3 reference tests passed and nine disposable Excel scenarios across 90 active-employee balances matching the reference within 1e-8. One Etsy sale was owner-reported; amount and ongoing sales are **Not evidenced**.
- **Instagram post studio:** offline React/TypeScript composer with PNG export and browser-local storage. Hosted usage or customers are **Not evidenced**.
- Other research and product-service concepts remained proposed or paused; this case study does not present them as validated offers.

## My contributions

The owner provided product direction and clarified publication status in project records. Exact contribution for each workbook artifact is not fully recorded.

## AI agent contributions

Implementation and QA were substantially AI-assisted with Claude Code and Codex where project records attribute them. The owner designed, specified, directed, reviewed, and operated the work. No claim of unaided coding proficiency is made.

## Technologies

Excel 365, LibreOffice, Google Sheets, Python reference logic, React, TypeScript, IndexedDB/browser storage, PDF and image assets.

## Key decisions

Use reference logic and disposable workbook copies for scenario checks. Keep reported listing publication and one reported sale distinct from independent storefront verification or revenue accounting.

## Security & reliability

No customer records are reproduced. The evidence notes unresolved compatibility and input-validation risks, including invalid pasted values in Sheets and an omitted-task limit in a max-load scenario.

## Testing & evaluation

Scenario evidence is cited per product above. It does not establish Windows Excel, Sheets, and Numbers compatibility across all workflows; those gaps are explicitly recorded.

## Verified results

Workbook scenario results and capacity figures are documented. Publication and sale details remain owner-reported, not independently verified. Revenue totals, conversion, and ongoing sales are **Not evidenced**.

## Failed experiments & lessons

The onboarding tracker max-load scenario omitted tasks; the Sheets version showed Missing states for 50 flows. Fixes and broader acceptance status are **Not evidenced**. The lesson is to treat stress limits as product constraints, not hide them behind nominal capacity.

## Current status

Products are **implemented** with scenario testing documented. Selected Etsy publication is **reported by owner**; external verification is **Not evidenced**. Commercial validation is **Not evidenced**.

## Limitations & future work

Verify currently published files, resolve package/version reconciliation, and test target platform compatibility before claims of customer readiness. No buyer conversion or revenue evidence is available beyond one owner-reported sale.

## Competencies demonstrated

Analytics-oriented workflow modeling, spreadsheet product design, scenario validation, cross-platform awareness, product packaging, and evidence-calibrated commercial reporting.

## Public evidence

Not evidenced. The supplied evidence does not establish public repositories for these products.
