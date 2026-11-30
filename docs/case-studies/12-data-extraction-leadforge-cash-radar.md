# Data extraction, lead research, and paused opportunity tooling

## Problem

Web research workflows need repeatable discovery, extraction, evidence capture, and contact verification. Separate scoring tools explored whether collected signals could support a usable lead or opportunity workflow.

## Why it mattered

Scraped records can be incomplete, stale, or misclassified. A collector or dataset count does not prove lead quality, current operation, or commercial value.

## Requirements & constraints

Do not claim current collection runs or accuracy without evidence. Cash Task Radar is **paused**. Upwork is disabled and is mentioned only as historical context.

## Architecture

```mermaid
flowchart LR
  S[Configured sources] --> T[Trawl discovery and fetch]
  T --> X[Extraction and evidence]
  X --> V[Verification and classification]
  V --> L[LeadForge review and export]
  D[Historical opportunity scoring] -. paused .-> O[Owner review]
```

## Implementation

Trawl exists as committed OpenClaw package code for discovery, fetch, extraction, contact parsing, verification, batching, CLI, and a LeadForge bridge. A separate multiscraper implementation is also recorded. No Trawl run or current scheduler state was verified.

LeadForge is a local lead research app with CLI/dashboard, evidence extraction, classification, CSV import/export, and job configurations. Its evidence snapshot records a SQLite dataset of 1,973 lead rows across 20 job keys, 22 stage rows, and 769 stage-resume markers; no personal records are reproduced. A historical mocked test suite recorded 72 passed. A dated live smoke against public OSM data recorded 19 results and 9 usable websites. These are historical results and not a current full-workflow verification.

Supabase schema/permissions were not migrated; a draft sync was reverted and no LeadForge data remained in Supabase. Real-key provider/phone verification behavior is unvalidated.

Cash Task Radar has collector, scoring, alert, and Market Gap Intelligence code, but is **paused** and was not run for this work. Historical source verification found 373 unique IDs, 15 closed primary-source items, 358 unverified, and 0 actionable. A separate historical run yielded 0 new pursue alerts. These do not indicate present opportunity or active collection. Upwork removal is historical; it remains disabled.

## My contributions

The owner specified and directed these projects and reviewed outputs. Repository commit metadata records the owner's account on portions of code; precise feature-level authorship is not evidenced.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. Project records attribute some test/implementation work across those agents; they do not support precise per-feature attribution.

## Technologies

Python, HTTP scraping, extraction/classification, CSV, SQLite, CLI/browser dashboard, pytest, historical scoring and alerting.

## Key decisions

Separate collection from verification and evidence. Keep LeadForge's local database integration separate from an unapplied Supabase proposal. Pause Cash Task Radar; do not interpret unverified records as actionable opportunities.

## Security & reliability

This publication omits contact details and underlying rows. No source URLs or live scraping targets are included. The supplied evidence does not establish current provider validation, scheduler state, or live operational controls.

## Testing & evaluation

LeadForge's project state records 72 tests passed with HTTP mocked; the OSM smoke is dated. Cash Task Radar's prior 61-test and 13/13 counts are historical and the current tree was dirty; no tests or collector were run for this case study.

## Verified results

Evidence supports committed Trawl code, historical LeadForge tests/smoke, and a Cash Task Radar snapshot with no actionable result in that verification. Current Trawl collection, LeadForge deployment, and Cash Task Radar activity are **Not evidenced**.

## Failed experiments & lessons

LeadForge's Supabase draft was reverted and the schema/permissions were not migrated. Historical Cash Task Radar verification produced no actionable items; a pause avoids overstating weak signals.

## Current status

Trawl and LeadForge are **implemented**; Trawl is **committed**, LeadForge has historical **tested** evidence but current operation is unverified. Cash Task Radar is **paused**. Upwork is disabled.

## Limitations & future work

No current scraper output census, precision/recall, freshness check, LeadForge live-provider verification, or active service check is evidenced. Collection is paused; no restart is planned or claimed.

## Competencies demonstrated

Data extraction design, evidence-aware lead workflows, status classification, data quality, integration boundary management, and restraint in opportunity claims.

## Public evidence

- Trawl code is in a private repository (not public).
