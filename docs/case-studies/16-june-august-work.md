# Finding similar script openings

Two scripts can open with the same idea without using the same words. I wanted an editor to see those openings side by side and decide whether one needed a rewrite.

## Search by meaning

I designed a pipeline that checks for changed content, divides documents into passages and uses a local Nomic model to represent each passage as a list of 768 numbers. These representations, called embeddings, let LanceDB find passages with similar meanings.

The index held **868 passages from 173 documents**. A search using the openings of 11 scripts returned 55 suggested links for review. A link from one script to another counts in its own direction. The same pair can therefore appear twice. Only an editor can decide whether a suggestion is useful.

For [project notes](06-persistent-memory.md), I use a separate search tool built on SQLite FTS5. It finds the original wording of a decision and returns a citation to the note.

## Creator tools

I also worked on software for Reality Offset to plan content, track experiments and prepare products. The project history below describes repository activity. The index counts above come from a separate review of stored passages and source documents.

## What the history shows

Commits on 26 Jul added a recommendation engine based on weight changes, with tracked score history. On 30 Jul, production tooling covering 30 products, white-background processing, an Etsy carousel, and an EPUB workflow for the Field Manual line — 30 is a tooling scope count, not a published catalog.

From 31 Jul the learning engine took shape: schema and migrations, content experiment tracking, audience-language memory, analytics ingestion, derived metrics, weekly reporting, an approval ledger, a watchdog, a heartbeat CLI and OpenClaw wrappers.

On 19 Aug the intelligence and content repositories were split, with Instagram Studio and a script-tracker PWA landing in content tooling. A write-capable YouTube metadata tool was committed on 20 Aug — committed, with no evidence it was ever invoked or used to publish. Pin Studio had an implemented checkpoint and a styling refactor between 26 and 28 Aug, with a later item explicitly marked work in progress.

The KDP opportunity repository has activity on 25 Aug. That establishes repository work; the reviewed evidence does not establish what the features do.

```mermaid
flowchart LR
  P[Product and audience signals] --> L[Learning and analytics]
  L --> R[Recommendations and score history]
  C[Content workflow] --> A[Production and publishing tools]
  L --> C
```

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 26 Jul – 2 Aug 2026 | 868 passages matched to 173 documents by identifiers and content hashes | 55 suggested links from 11 source scripts, with no estimate of editorial acceptance |
| 26 Jul – 20 Aug 2026 | continuous commit activity across the Reality Offset family | repository history only |
| 30 Jul 2026 | production tooling describing 30 products in pipeline context | tooling scope count, not a verified catalog or sales result |
| 26–28 Aug 2026 | Pin Studio checkpoint and styling refactor | later item explicitly WIP |

## What I did

I defined the editorial question, designed the similarity workflow and directed the split between analytics and content tools. Coding agents helped implement the pipeline under my direction and review.

## Limits

- The search produced candidates. I did not measure duplicate prevention, precision or time saved.
- Commit records do not prove features stayed active, that YouTube publishing was ever used, that a product was published, or that anyone adopted the tools.
- Repository split and migration work was partly in progress.
- Approval and watchdog components evidence implementation, not deployment or continuous operation.
- August archive and screenshot evidence was not used to support any implementation claim.
- No new tests were run; no June–August test totals are claimed.

## Source

No public repository links, because the reviewed evidence does not establish that the relevant repositories are public.

## Where else this applies

Small creator operations that want their experiments and recommendations recorded alongside the publishing workflow, rather than remembered.
