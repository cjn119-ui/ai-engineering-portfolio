# June–August 2026: Reality Offset

Earlier work, before the AI agent systems. Software for a product business called Reality Offset: tools for making products, learning about its audience, tracking what sold, and publishing content. I later split the code into two parts, one for the learning side and one for content.

This page is built from dated Git history and nothing else. Repository activity proves code was written. It does not prove anything was deployed, published, adopted or sold, and this window has no customer, revenue or audience metric attached to it.

## What the history shows

Commits on 26 Jul added a recommendation engine based on weight changes, with tracked score history. On 30 Jul, production tooling covering 30 products, white-background processing, an Etsy carousel, and an EPUB workflow for the Field Manual line — 30 is a tooling scope count, not a published catalogue.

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
| 26 Jul – 20 Aug 2026 | continuous commit activity across the Reality Offset family | repository history only |
| 30 Jul 2026 | production tooling describing 30 products in pipeline context | tooling scope count, not a verified catalogue or sales result |
| 26–28 Aug 2026 | Pin Studio checkpoint and styling refactor | later item explicitly WIP |

## What I did

I shaped the product and workflow requirements and directed the split between intelligence and content tooling. The Git record shows owner-attributed commits alongside Claude co-author metadata on measured feature work, which is AI-assisted implementation under my direction and review — not code authored solely by me.

## Limits

- A historical activity window, not a current health review.
- Commit records do not prove features stayed active, that YouTube publishing was ever used, that a product was published, or that anyone adopted the tools.
- Repository split and migration work was partly in progress.
- Approval and watchdog components evidence implementation, not deployment or continuous operation.
- August archive and screenshot evidence was not used to support any implementation claim.
- No new tests were run; no June–August test totals are claimed.

## Source

No public repository links, because the reviewed evidence does not establish that the relevant repositories are public.

## Where else this applies

Small creator operations that want their experiments and recommendations recorded alongside the publishing workflow, rather than remembered.
