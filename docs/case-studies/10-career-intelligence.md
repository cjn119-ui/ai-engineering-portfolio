# Career intelligence and job scoring

## Problem

Job discovery across public ATS boards can produce stale, duplicated, low-evidence, or unsuitable postings. Career research also needs clear separation from application decisions.

## Why it mattered

Trustworthy shortlists require evidence-backed scoring, source verification, closure tracking, and privacy-conscious handling of application data.

## Requirements & constraints

This public case study uses aggregate figures only. It excludes employer names tied to personal applications, records, and resume content. The public repository omits application/submission workflows.

## Architecture

```mermaid
flowchart LR
  A[Allowlisted ATS sources] --> I[Ingestion and normalization]
  I --> D[Dedupe and closure tracking]
  D --> S[Deterministic scoring]
  S --> R[Evidence report]
  R --> H[Human review]
```

## Implementation

The private Intelligence Lab contains ATS adapters, deterministic posting evaluation, reporting, and closure tracking. A separate public `job-scoring-engine` repository provides sanitized extraction, scoring, deduplication, closure tracking, and regression tests. Source requests are allowlisted HTTPS GETs. Posting text is treated as untrusted data; hidden/script content is removed and instruction-like content is excluded from model prompts. The response classifier maps normalized replies to status categories and routes uncertain matches for owner review; it does not fetch mail itself.

## My contributions

The owner designed requirements, architecture, test scope, career profile/goal, and deployment decisions, and directed Claude Code/Codex. This attribution is stated in the public repository README.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. The repository provenance describes the owner directing code generation; it does not imply the owner personally authored all implementation code.

## Technologies

Python, ATS adapters (Greenhouse, Ashby, Lever), deterministic scoring, pytest, structured evidence reports.

## Key decisions

Treat candidate-board counts as candidates rather than verified sources; preserve evidence and unknowns; mark a posting closed only after a successful source list omits it; keep application decisions owner-gated.

## Security & reliability

The public repo uses synthetic profile/board/fixture data and contains no personal application data. Injection-like posting text is treated as data. The response exporter is documented as read-only and strips message bodies, IDs, and sender addresses. No duplicate-submission code is evidenced.

## Testing & evaluation

The public engine suite passed **65 tests in 2.71 seconds**. Private focused career tests recorded **106 collected; command exited 0**. A separate local approvals prototype recorded 17 tests passed with temporary files/fake confirmation; it was uncommitted and does not prove a live application flow. These are evidence-file results, not tests run for this draft.

## Verified results

At the evidence snapshot, configuration contained 104 candidate board entries and 3 ATS adapters. A historical baseline recorded 82 verified, 22 not found, 634–700 open postings kept, 21 actions, 386 seconds, 0 tokens, and approximately 660 GET requests. On Oct 26, a scheduled-context run delivered a four-posting list, but discovery did not refresh and the report was partial/dirty. All counts are historical and have distinct meanings.

## Failed experiments & lessons

Historical broad test checkpoints included one failure during source edits; an isolated rerun passed, but no uninterrupted all-green broad suite was recorded. Successful parsing and scoring do not verify current source coverage or live job freshness.

## Current status

Public repository is **committed** and **tested**. Private discovery changes and deployment status are mixed; current scheduled operation is **Not evidenced**.

## Limitations & future work

The 104 count is configuration candidates, not verified sources. Current live job counts, current scheduler health, resume tailoring, and code-level duplicate submission prevention are **Not evidenced**. Application workflows are intentionally not part of the public repo.

## Competencies demonstrated

Analytics engineering, source quality controls, deterministic ranking, deduplication, evaluation, prompt-injection resistance, and privacy-aware publication.

## Public evidence

- [Public job-scoring-engine repository](https://github.com/cjn119-ui/job-scoring-engine)
- [Merged PR #1: README and test workflow](https://github.com/cjn119-ui/job-scoring-engine/pull/1)
