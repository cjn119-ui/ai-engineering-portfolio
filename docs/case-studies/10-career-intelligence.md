# Career intelligence and job scoring

## Problem addressed

Public job-posting sources can contain stale, duplicated, low-evidence, or unsuitable postings. Scoring should help organize evidence while keeping decisions with the person reviewing it.

## Design and public implementation

The public Job Scoring Engine is a rule-based reference implementation using public ATS postings, normalization, deduplication, closure tracking, deterministic scoring, and synthetic fixtures. It separates qualification evidence from personal application decisions.

## My contribution and authorship

Implementation and tests were substantially written by AI coding agents (Claude Code, Codex); I defined the requirements and architecture, directed the work, and reviewed and accepted the results.

## Human review

Career Intelligence supports human-approved preparation. It does not automatically submit applications. The public reference implementation uses synthetic fixtures and contains no personal application records.

## Testing and evidence

The public engine recorded 65 passing tests in a historical evidence snapshot. This is a historical test result, not a measure of application outcomes or current source freshness.

One historical evaluation narrowed roughly 17,000 postings to roughly 5,200 and then 59 surfaced for review. This is a single historical evaluation; it does not establish accuracy or time saved.

## Limitations

No current posting count, source health, or application outcome is claimed. Scoring supports human review and does not make application decisions.

## Supporting public evidence

- [Public Job Scoring Engine](https://github.com/cjn119-ui/job-scoring-engine)

## Potential practical applications

Evidence-preserving scoring and closure tracking can help people review public job feeds while keeping decisions under human control.
