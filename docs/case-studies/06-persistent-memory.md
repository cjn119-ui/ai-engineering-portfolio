# Project memory with source citations

A search result can be accurate and still lead you to an outdated decision. I designed a tool that finds the original note and checks for later corrections or withdrawals.

## Retrieving a decision

I use the Model Context Protocol (MCP) to give assistants read-only access to a SQLite FTS5 index of reviewed project notes. A search returns the relevant passage and a citation. If the tool cannot link a passage back to the reviewed record, it withholds the result.

A correction can change which note the tool returns. A withdrawal stays in the history so a later search can explain why an older decision no longer applies.

Exact wording matters here. For a different task, [comparing script openings by meaning](16-june-august-work.md), I used local embeddings and LanceDB.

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

## Reviewing new entries

OpenClaw’s memory review process can propose new entries alongside the Markdown notes. I check their sources and scope before accepting them. A proposed technical lesson needs supporting evidence, and provisional entries carry a review or expiration date.

I tested whether previously reviewed lessons helped on a small synthetic set. With those lessons, the system answered nine of nine cases correctly. It answered zero with no prior information and zero with misleading information. When the task included every detail needed, all three versions scored nine of nine.

The experiment isolated a specific benefit on incomplete tasks. Longer-term performance remains unknown. The last scheduled review in the record was skipped on November 29, 2026.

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

I chose the source of record, set the review and privacy rules and decided which proposals to accept. AI agents implemented and documented the indexing, search, transfer and validation components under my direction.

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

A team reviewing a policy change could use the same search pattern to find the current decision and trace which version it replaced.
