# Career intelligence and job scoring

## Problem addressed

Public ATS discovery can return stale, duplicated, low-evidence, or unsuitable postings. Scoring must remain separate from personal application decisions and private career records.

## Design requirements & constraints

Keep the public Job Scoring Engine distinct from the private Career Intelligence system. Use synthetic public fixtures, preserve evidence and unknowns, and omit employer-specific applications, personal records, and resume content.

## System architecture (Mermaid)

```mermaid
flowchart LR
  A[Allowlisted ATS sources] --> I[Ingestion and normalization]
  I --> D[Deduplication and closure tracking]
  D --> S[Deterministic scoring]
  S --> R[Evidence report]
  R --> H[Human review]
```

## My engineering contributions

I defined career requirements and scoring constraints, directed architecture and test scope, supplied the career profile and goal, and made deployment decisions. GitHub attribution and project records do not establish that I personally authored every implementation line.

## AI-assisted implementation

Implementation was substantially AI-assisted with Claude Code and Codex under my direction. I reviewed outputs and design decisions; this is not a claim of unaided coding proficiency.

## Technologies & methodologies

The public Job Scoring Engine uses Python, Greenhouse/Ashby/Lever source adapters, deterministic scoring, deduplication, closure tracking, pytest, and synthetic fixtures. The private Career Intelligence system includes broader reporting and owner-gated decisions; its aggregates are described here without personal data.

## Significant engineering decisions (incl. rejected approaches)

Only allowlisted HTTPS GET source requests are used. A posting is marked closed only when it is absent from a successful source listing; duplicates collapse by normalized company/title/description fingerprint. Hidden or script content and instruction-like posting text are excluded from model prompts. Response-status classification is routed to owner review. Application decisions stay owner-gated. A historical broad test checkpoint had a failure during source edits; an isolated rerun passed, but no uninterrupted all-green broad suite was recorded.

## Security & reliability

Public examples use synthetic data and omit application/submission workflows. Posting text is treated as untrusted input. The response exporter is documented as read-only and strips message bodies, IDs, and sender addresses. No duplicate-submission code is evidenced.

## Testing methodology

The public engine suite recorded 65 passing tests in 2.71 seconds in the historical evidence snapshot. Private focused tests recorded 106 collected with the command exiting 0; a separate local approvals prototype recorded 17 passing tests using temporary files and fake confirmation. These historical results were not rerun for this revision and do not represent a live application flow.

## Measurable outcomes (dated)

One historical evaluation narrowed roughly 17,000 postings to roughly 5,200 and then 59 surfaced for review; no accuracy or time-saved claim.

The historical private baseline recorded 82 verified sources and 22 not found among 104 configured candidate boards, 634–700 open postings kept, 21 actions, 386 seconds, zero tokens, and about 660 GET requests in one run. The 104 entries are configuration candidates, not verified sources. An Oct 26, 2026 partial report listed four postings without refreshing discovery.

## Current implementation status

The public Job Scoring Engine is **committed** and historically **tested**; PR #1 is **merged**. Private discovery and scheduled operation are mixed and current status is unverified. The Oct 26 report is historical, not current job freshness.

## Limitations

No live posting count, current source health, current scheduler check, or code-level duplicate application-submission guard is evidenced. The private aggregate measures are historical and not additive measures of success.

## Supporting public evidence

- [Public Job Scoring Engine](https://github.com/cjn119-ui/job-scoring-engine)
- [Merged PR #1: README and test workflow](https://github.com/cjn119-ui/job-scoring-engine/pull/1)

## Potential practical applications

Evidence-preserving scoring and closure tracking can help researchers triage public job feeds while keeping application choices under human control.
