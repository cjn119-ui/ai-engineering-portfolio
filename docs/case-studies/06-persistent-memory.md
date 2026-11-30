# Persistent memory with correction-aware lexical retrieval

## Problem

Agent workflows need to retrieve durable, current project knowledge with provenance while handling corrections, withdrawals, privacy boundaries, and historical material that may be stale or untrusted.

## Why it mattered

An unqualified memory result can turn an old proposal into a current instruction or expose private source material. The design treats a cited source record as authoritative and indexes as derived retrieval aids.

## Requirements & constraints

- Keep an owner-reviewed, versioned Markdown vault as the canonical source.
- Return citations to source records and respect correction, supersession, and withdrawal state.
- Stage proposals separately from approved durable records.
- Keep private material outside shared snapshots and indexes unless explicitly admitted.
- Make retrieval bounded and read-only; fail closed instead of fabricating citations.
- Use only retrieval mechanisms evidenced in the implementation.

## Architecture

```mermaid
flowchart TD
    Owner[Owner-reviewed Markdown records] --> Snapshot[Approved snapshot]
    Snapshot --> Index[SQLite FTS5 index]
    Query[Bounded query] --> Index
    Index --> Hits[Lexical matches with source lines]
    Hits --> Verify[Read and verify canonical source]
    Proposal[Private staged proposal] --> Review[Owner review]
    Review --> Owner
```

## Implementation

The canonical memory is a Git-backed Markdown vault. The implemented search path uses SQLite FTS5 over approved Markdown, with source hashes, line citations, bounded lexical search, and correction-aware current-record filtering. Indexes and remote search copies are derived views; a hit should be checked against the canonical source.

A proposal workflow supports validation, owner review, promotion, supersession, and withdrawal. Historical-chat retrieval is a separate screened archive path and is not automatically promoted into canonical memory. Evidence also describes a restricted read-only remote search wrapper and dated synchronization and health checks; these records are historical and do not constitute a current live health check.

No embedding generation or vector-search backend was found in the reviewed implementation. The retrieval described here is lexical FTS5, not semantic vector search.

## My contributions

I supplied direction and review, performed owner-controlled installation and acceptance steps, and retained authority over durable decisions and sensitive memory admission. The source records attribute technical implementation to AI-agent-assisted work; exact line-level attribution is not established.

## AI agent contributions

AI agents substantially assisted with the indexing, retrieval, transport, validation, testing, and documentation tools. The workflow permits staging technical proposals but keeps owner review for durable decisions and preferences.

## Technologies

Markdown; Git; SQLite FTS5; source hashes and line citations; bounded CLI/MCP search wrappers; privacy screening; automated validation tests.

## Key decisions

- Store canonical records in reviewed Markdown and treat search indexes as derived views.
- Return source citations so retrieved claims can be checked.
- Apply correction and withdrawal state during retrieval.
- Keep proposal staging separate from promotion.
- Do not describe lexical FTS as embeddings or semantic vector search.

## Security & reliability

The documented pipeline includes private proposal staging, validation, owner-gated promotion, and privacy exclusions. A narrow read-only search wrapper and fail-closed citation behavior limit access and unsupported claims. Historical synchronization and latency measurements are dated; this portfolio draft does not verify present availability, freshness, or full system health. Search results can still include sensitive historical content in the separately screened archive path, so that content is not reproduced here.

## Testing & evaluation

Evidence includes unit tests for memory validation, snapshotting, and pipeline behavior, plus dated targeted health checks and a recorded successful retrieval lifecycle. The evidence also records a later worker-environment test run with three errors caused by an inaccessible host path; that result is not evidence of a host application defect. No test or live service was run while preparing this case study.

## Verified results

- **implemented / committed / tested:** SQLite FTS5 indexing and correction-aware lexical retrieval are present with related tests.
- **operationally-verified:** a dated owner retrieval and sync lifecycle was recorded, including source citations and measured propagation/latency. This is historical evidence, not a current check.
- No embeddings or vector search are evidenced.

## Failed experiments & lessons

An earlier stale fallback was recorded and later fixed. A worker-environment test attempt could not access a host path and failed closed; that was classified as an environment limitation. The archive inventory and screened-conversation counts use different bases and are not reconciled, so neither is presented as a unified coverage figure.

## Current status

The FTS5 retrieval path and memory review controls are **implemented**, **committed**, and **tested**. Selected sync and retrieval workflows were historically **operationally-verified**. Current infrastructure health and archive freshness are not verified. Vector search is not evidenced as implemented.

## Limitations & future work

FTS5 is lexical; it can miss semantically related language. A result requires source verification. Current remote availability, synchronization freshness, and archive-export freshness need a live check before being described as current. No broad claim of complete archive coverage or universal recall reliability is supported.

## Competencies demonstrated

Analytics engineering; source lineage; data quality and correction handling; retrieval evaluation; privacy-conscious data pipelines; owner review controls; cautious use of AI-generated memory; environment-aware test diagnosis.

## Public evidence

- The canonical memory, index, and retrieval implementation are in a **private repository (not public)**. No public memory implementation repository, PR, or issue was identified in the supplied inventory.
