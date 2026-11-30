# Persistent memory with correction-aware lexical retrieval

## Problem addressed

Agent workflows need durable project knowledge with provenance while distinguishing current records from corrections, withdrawals, proposals, and historical material that may be stale.

## Design requirements & constraints

- Keep reviewed Markdown as the canonical source and indexes as derived views.
- Return citations to source records and respect supersession and withdrawal.
- Stage proposals separately; require owner review before promoting durable decisions or preferences.
- Keep retrieval bounded and read-only, and fail closed instead of inventing citations.
- Synchronize derived search data across devices without treating it as authoritative.

## System architecture (Mermaid)

```mermaid
flowchart TD
    Source[Reviewed Markdown records] --> Snapshot[Approved snapshot]
    Snapshot --> Index[SQLite FTS5 index]
    Query[Bounded search request] --> Index
    Index --> Hits[Lexical hits and citations]
    Hits --> Verify[Verify canonical source]
    Proposal[Staged proposal] --> Review[Owner review]
    Review --> Source
    Index --> Sync[Cross-device sync]
```

Illustrative data flow; it does not show a live system trace.

## My engineering contributions

I set the canonical-source, privacy, and review boundaries; supplied direction and review; and retained authority over admission of durable decisions and sensitive memory. The project records attribute search, transport, validation, and test implementation to AI-agent work.

## AI-assisted implementation

AI-assisted implementation: agents built and documented indexing, retrieval, transport, and validation components under owner direction. Agent-generated proposals remain separate from owner-reviewed canonical records.

## Technologies & methodologies

Markdown; Git; SQLite FTS5; source hashes and line citations; bounded CLI/MCP search; privacy screening; cross-device synchronization; validation and retrieval checks.

## Dreaming and verified-knowledge promotion

OpenClaw’s existing memory-core runs light, REM, and deep Dreaming stages alongside the canonical Markdown memory vault. New capture remains a pending proposal until review and promotion gates check provenance and scope; corrections and withdrawals are retained as history. Verified lessons are separated from model-suggested candidates and require mechanically checkable evidence. Sensitive preferences, policy, permissions, and deployment decisions remain owner-gated; provisional technical admissions carry provenance and review/expiry dates. Dreaming and promotion have implementation, test, and historical scheduled-run evidence. The latest recorded Dreaming Promotion job was skipped on Nov 29, 2026, so current scheduled operation is not claimed. A bounded synthetic holdout recorded 9/9 exact answers with gated lessons versus 0/9 without experience and 0/9 with misleading experience; fully specified problems scored 9/9 in all arms. This is a constrained transfer result, not evidence of sustained production benefit.

## Significant engineering decisions

- Canonical Markdown remains the source of truth; SQLite FTS5 is a derived lexical index.
- Search hits include source citations and must be checked against the canonical record.
- Corrections and withdrawals affect retrieval; proposals do not become durable memory by default.
- FTS5 is not embedding or vector search. No vector retrieval implementation is evidenced.
- Dreaming complements the canonical reviewed Markdown vault; it does not make every candidate verified or owner-approved.

## Security & reliability

The documented flow stages proposals privately, validates them, and keeps owner review for durable decisions and preferences. MCP integrations expose bounded search/passage operations; access is read-only and privacy-scoped. Historical sync and health records do not establish current device availability or freshness. Dreaming’s latest recorded promotion job was skipped; sustained current operation is not verified.

## Testing methodology

Evidence includes validation/index tests, bounded retrieval checks, and dated synchronization and retrieval records. A later restricted-worker test attempt encountered inaccessible host paths; that does not establish a host application defect. Tests and live services were not re-run for this portfolio revision.

## Measurable outcomes (dated)

- A Nov 27, 2026 history-recall health record reports four targeted checks passing on the recall integration. This is a dated scoped check, not a current availability check.
- A Nov 22, 2026 production lifecycle record documents a successful owner retrieval and synchronization flow with source citation. It is historical evidence, not a Nov 30 live check.

## Current implementation status

SQLite FTS5 retrieval, correction-aware filtering, proposal review, MCP integration, and Dreaming/promotion mechanisms are **implemented** and **tested** in the documented system. Selected sync, retrieval, and scheduled Dreaming flows have historical operational evidence. The latest recorded Dreaming Promotion job was skipped on Nov 29, 2026. Current sync freshness, remote availability, archive freshness, and scheduled Dreaming are not **operationally verified**.

## Limitations

FTS5 is lexical and can miss semantically related language. Search hits require source verification. Historical chat retrieval is separately screened and is not bulk-promoted into canonical memory. Export coverage uses differing denominators that are not reconciled. No embedding or vector search is evidenced.

## Supporting public evidence

The implementation and operational records are in private repositories; no public memory implementation link is available.

## Potential practical applications

This design can support engineering teams that need citation-backed project recall, correction handling, private proposal review, and synchronized lexical search across authorized devices.
