# PDF book pipeline

A command-line tool that turns a structured file into the inside pages of a book as a PDF, plus a report on what might be wrong with it. Laying out the pages and checking them are two separate steps, so the result can be inspected rather than taken on trust.

The scope stops at a local artifact. No publisher has accepted anything produced by it, and the page does not imply otherwise.

```mermaid
flowchart LR
  I[Structured book input] --> C[Python CLI]
  C --> P[Interior PDF]
  C --> Q[QA report]
```

## Specification

| Parameter | Value |
| --- | --- |
| Input | structured book content, with an example included |
| Output | interior PDF and a QA report |
| Checks | text and readability |
| Packaging | Python package and CLI |
| Tests | one test module present |

## Evidence

| Result | Scope |
| --- | --- |
| public repository initial commit recorded | evidence snapshot |
| no QA score, publishing metric or customer outcome measured | — |

The test suite was not run in the documented review period.

## What I did

The initial commit is attributed to my GitHub account. The available evidence does not verify who wrote individual lines or establish sustained ownership, and unlike the other projects here, no supported AI contribution attribution was found for this repository — so I am claiming neither unaided authorship nor AI authorship for it.

## Limits

- Generated PDF and QA report are output artifacts, nothing more.
- No full-suite execution, publisher validation, or production use.
- No security audit or customer-document workflow.
- Publishing status unverified; no KDP-specific result is inferred.

## Source

- [PDF Book Pipeline](https://github.com/cjn119-ui/pdf-book-pipeline)

## Where else this applies

Independent publishing workflows that want repeatable interior generation with a preflight step, subject to whatever the publisher actually checks.
