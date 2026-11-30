# A project memory that shows where every fact came from

A saved note is only useful if you can tell whether it still holds, or has since been corrected, withdrawn, or was only ever a suggestion. The reviewed notes are the official record here. Everything else, including the search index, is a copy that points back to them.

## How retrieval stays honest

Search runs over a SQLite FTS5 index built from an approved snapshot. Every hit carries a citation back to the canonical record, and the hit is meant to be checked against that record rather than quoted on its own. Retrieval is bounded and read-only, and it fails closed rather than inventing a citation it cannot support.

Corrections and withdrawals affect what comes back. A proposal does not become durable memory by default — staged proposals stay private until I review and promote them, and sensitive preferences, policy, permissions and deployment decisions stay owner-gated.

To be explicit about what this is not: FTS5 is lexical search. There is no embedding or vector retrieval here, and none is claimed.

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

## Dreaming and promotion

OpenClaw's memory core runs light, REM and deep Dreaming stages alongside the Markdown vault. New capture stays a pending proposal until review and promotion gates check provenance and scope; corrections and withdrawals are kept as history rather than erased. Verified lessons are held apart from model-suggested candidates and need mechanically checkable evidence to cross over. Provisional technical admissions carry provenance and review or expiry dates.

A bounded synthetic holdout recorded 9/9 exact answers with gated lessons, against 0/9 with no experience and 0/9 with misleading experience. Fully specified problems scored 9/9 in every arm, which is the control that stops the first number meaning more than it should. This is a constrained transfer result, not evidence of sustained production benefit.

The latest recorded Dreaming Promotion job was skipped on 29 Nov 2026, so I am not claiming current scheduled operation.

## Specification

| Parameter | Value |
| --- | --- |
| Canonical source | reviewed Markdown in Git |
| Index | SQLite FTS5, derived, non-authoritative |
| Retrieval | bounded, read-only, citation-backed, fails closed |
| Supersession | corrections and withdrawals affect retrieval |
| Proposals | staged privately; owner review before promotion |
| Interfaces | bounded CLI and MCP search and passage operations |
| Not implemented | embedding or vector retrieval |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 27 Nov 2026 | four targeted checks passing on the recall integration | dated scoped check, not current availability |
| 22 Nov 2026 | successful owner retrieval and synchronisation flow with source citation | historical production lifecycle record |
| — | synthetic holdout: 9/9 with gated lessons, 0/9 without, 0/9 with misleading experience | bounded; fully specified problems scored 9/9 in all arms |

## What I did

I set the canonical-source, privacy and review boundaries, and I kept authority over what gets admitted as a durable decision or sensitive memory. Deciding that an index is never authoritative — that a hit is a pointer, not an answer — is the constraint everything else hangs off.

Agents built and documented the indexing, retrieval, transport and validation components under my direction. Agent-generated proposals stay separate from owner-reviewed canonical records.

## Limits

- FTS5 is lexical and will miss semantically related wording.
- Hits require source verification; they are not quotable on their own.
- Historical chat retrieval is separately screened and never bulk-promoted into canonical memory.
- Export coverage uses differing denominators that are not reconciled.
- Current sync freshness, remote availability, archive freshness and scheduled Dreaming are unverified.
- A later restricted-worker test attempt hit inaccessible host paths; that does not establish a host defect.

## Source

Implementation and operational records are in private repositories; there is no public link.

## Where else this applies

Teams that need citation-backed project recall, correction handling, private proposal review, and lexical search synchronised across authorised devices.
