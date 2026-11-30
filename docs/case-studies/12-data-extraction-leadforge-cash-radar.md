# Data extraction, LeadForge, and opportunity tooling

## Problem addressed

Research workflows need repeatable discovery, extraction, evidence capture, verification, and classification. Separate scoring tools explored whether collected signals were sufficiently reliable for review.

## Design requirements & constraints

Keep collection distinct from verification and commercial value. Do not claim current collection, accuracy, or service operation without evidence. Cash Task Radar is **paused** and related platform access is disabled.

## System architecture (Mermaid)

```mermaid
flowchart LR
  S[Configured sources] --> T[Trawl discovery and fetch]
  T --> X[Extraction and evidence]
  X --> V[Verification and classification]
  V --> L[LeadForge review and export]
  D[Historical scoring] -. paused .-> O[Owner review]
```

## My engineering contributions

I specified workflow requirements, directed development, and reviewed evidence and status. Git author metadata records my account on portions of the repositories but does not establish feature-level authorship.

## AI-assisted implementation

Implementation and testing were substantially AI-assisted with Claude Code and Codex under my direction. I set scope and reviewed outputs; this is not a claim of unaided coding proficiency.

## Technologies & methodologies

Python, HTTP extraction, structured evidence, classification, CSV, SQLite, CLI/dashboard interfaces, and mocked HTTP tests.

## Significant engineering decisions (incl. rejected approaches)

Trawl was built as reusable discovery, fetch, extraction, contact parsing, verification, batching, CLI, and LeadForge bridge code. LeadForge's draft Supabase sync was reverted; its schema and permissions were not migrated. Cash Task Radar's historical source verification found weak or unverified signals and no actionable result, so the project remains paused.

## Security & reliability

This case omits contact details, source URLs, and underlying rows. Real-key provider and phone verification behavior is unvalidated. No current scheduler, scraper, or service health was checked.

## Testing methodology

LeadForge's historical project state records 72 passing tests with HTTP mocked and a dated public OSM smoke of 19 results, 9 with usable websites. Cash Task Radar has separate historical records of 61 prior tests and 13/13 Market Gap tests; its current tree was dirty and neither suite was rerun here.

## Measurable outcomes (dated)

A historical LeadForge database snapshot held 1,973 lead rows across 20 job keys, 22 stage rows, and 769 stage-resume markers. The snapshot is dated evidence, not a current dataset measure. Cash Task Radar's dated verification counted 373 unique IDs: 15 closed primary-source items, 358 unverified, and 0 actionable. A separate historical run produced 0 new pursue alerts.

## Current implementation status

Trawl is **implemented** and **committed**; current collection is unverified. LeadForge is **implemented** with historical **tested** evidence; current operation is unverified. Cash Task Radar is **paused**.

## Limitations

No current output census, precision/recall, freshness audit, live provider validation, or LeadForge deployment check is evidenced. Historical test counts do not prove current code health or actionable lead quality.

## Supporting public evidence

- Trawl and LeadForge implementation details are in private repositories; no private repository links are provided.

## Potential practical applications

The separation of extraction, evidence, verification, and owner review can inform research tools that must handle uncertain web data without converting collection volume into unsupported leads.
