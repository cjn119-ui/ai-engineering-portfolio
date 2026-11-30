# Collecting sales leads, and stopping when they did not check out

Collecting a lot of web data does not prove you found anything useful. One tool, Trawl, gathers and reads the pages. A separate step checks and sorts what it found, and only what survives both goes to review. Keeping those apart is what stops a big pile of scraped rows being presented as a pile of leads.

## Cash Task Radar is paused, and that is the finding

The honest result from Cash Task Radar is a negative one. Its source verification counted 373 unique IDs: 15 closed primary-source items, 358 unverified, and zero actionable. A separate historical run produced zero new pursue alerts.

The signals were too weak to act on, so the project is paused and related platform access is disabled. I have left it in the portfolio because a project that was stopped on evidence is worth more than one quietly dropped.

LeadForge's draft Supabase sync was also reverted — schema and permissions were never migrated.

```mermaid
flowchart LR
  S[Configured sources] --> T[Trawl discovery and fetch]
  T --> X[Extraction and evidence]
  X --> V[Verification and classification]
  V --> L[LeadForge review and export]
  D[Historical scoring] -. paused .-> O[Owner review]
```

## Specification

| Parameter | Value |
| --- | --- |
| Stages | discovery, fetch, extraction, contact parsing, verification, batching, review |
| Interfaces | CLI and dashboard, LeadForge bridge, CSV and SQLite |
| Testing | mocked HTTP |
| Cash Task Radar | paused; platform access disabled |

Contact details, source URLs and underlying rows are omitted from this page.

## Evidence

| Result | Scope |
| --- | --- |
| LeadForge: 72 tests passing with HTTP mocked | historical project state |
| public OSM smoke: 19 results, 9 with usable websites | dated |
| LeadForge snapshot: 1,973 lead rows across 20 job keys, 22 stage rows, 769 stage-resume markers | dated snapshot, not a current dataset measure |
| Cash Task Radar: 373 unique IDs — 15 closed primary-source, 358 unverified, 0 actionable | dated verification |
| Cash Task Radar: 61 prior tests and 13/13 Market Gap tests | historical; tree was dirty, neither suite rerun |

## What I did

I specified the workflow requirements, directed development, and reviewed the evidence and status — including the decision to pause rather than keep building on signals that did not verify. Git author metadata records my account on portions of the repositories, which does not establish feature-level authorship.

Implementation and testing were substantially AI-assisted with Claude Code and Codex under my direction. This is not a claim of unaided coding proficiency.

## Limits

- No current output census, precision or recall, freshness audit, live provider validation, or LeadForge deployment check.
- Historical test counts do not prove current code health or lead quality.
- Real-key provider and phone verification behaviour is unvalidated.
- No current scheduler, scraper or service health was checked.

## Source

Trawl and LeadForge are in private repositories; no links are provided.

## Where else this applies

Research tooling over uncertain web data, where the discipline is refusing to convert collection volume into claimed leads — and being willing to stop when verification says there is nothing there.
