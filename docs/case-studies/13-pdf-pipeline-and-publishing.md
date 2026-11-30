# PDF book pipeline

## Problem

Preparing a book interior as PDF involves layout generation and checks for common text and readability issues.

## Why it mattered

A repeatable CLI can make document preparation easier to inspect, while publisher acceptance requires separate validation.

## Requirements & constraints

Describe the artifact and QA tooling without claiming publication, publisher acceptance, or production readiness absent evidence.

## Architecture

```mermaid
flowchart LR
  I[Structured book input] --> C[Python CLI]
  C --> P[Interior PDF]
  C --> Q[QA report]
```

## Implementation

A public Python repository contains a CLI/package for generating book interiors and QA. Components include layout, QA, text checks, readability checks, an example input, one test module, and generated PDF/report artifacts. The evidence snapshot identifies the initial commit; no broader release history is claimed.

## My contributions

The initial commit is attributed to the owner's GitHub account. The supplied evidence does not verify who authored individual implementation lines.

## AI agent contributions

The broader portfolio disclosure applies: implementation was substantially AI-assisted with Claude Code and Codex where documented, while the owner designed, specified, directed, reviewed, and operated. Feature-specific AI attribution for this repository is **Not evidenced**.

## Technologies

Python, command-line interface, PDF layout and QA utilities.

## Key decisions

Keep generation and QA available as repeatable local steps. Treat generated artifacts as evidence of output existence, not external acceptance.

## Security & reliability

No security audit, external publisher validation, or customer-document workflow is evidenced.

## Testing & evaluation

One test module exists; the suite was not run in the evidence audit or for this draft.

## Verified results

The repository snapshot includes a generated interior PDF and QA report. KDP acceptance, production use, and successful full-suite execution are **Not evidenced**.

## Failed experiments & lessons

Not evidenced.

## Current status

Repository is **implemented** and **committed**. Publishing status is **Not evidenced**.

## Limitations & future work

Run the suite and validate representative interiors against target publisher requirements before making acceptance claims. No customer, sales, or publishing outcomes are available in the evidence.

## Competencies demonstrated

Document pipeline design, modular QA, command-line tooling, and careful separation of artifact generation from external acceptance.

## Public evidence

- [PDF Book Pipeline repository](https://github.com/cjn119-ui/pdf-book-pipeline)
