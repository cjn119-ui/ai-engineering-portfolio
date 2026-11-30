# Flagler Fishing Report

A public report for anglers on the Flagler coast. It takes weather, tides, warnings and records of past catches, and turns them into one call: go, maybe, or skip. Building it was not the hard part. The hard part was keeping it from promising more than the data can support.

## The error that mattered most

The original catch rates were wrong, and not by a little. They counted Type-A catch only, which undercounts what an angler actually experiences on a trip. Correcting the definition to personal Type A/B1/B2 catch at trip grain moved the historical ocean rate from .1303 to 585/931 = .6284, and inland from .1149 to 770/1,742 = .4420.

I considered group-inclusive outcomes and rejected them: proxy-row collisions and group attribution can mislabel who actually caught what, and a tidier number built on a mislabel is worse than an untidy honest one.

These are historical dataset estimates. They are not forecasts, and the report does not present them as such.

## What the model does and does not say

The score is suitability guidance. It is not an individual's probability of catching a fish, and the report keeps that distinction visible rather than burying it in a footnote. Species with near-zero or negative skill are not dressed up as strong predictors.

The seasonal hindcast is sensitivity analysis, not forecast accuracy. It failed its own gate in two inshore cells and I left that in the record rather than quietly dropping the cells.

```mermaid
flowchart LR
  N[NOAA MRIP interviews] --> Q[Trip-grain catch QA]
  Q --> M[Regularized model evaluation]
  W[Weather, tide, advisories] --> E[Report engine]
  M --> E
  E --> P[Pages report and PWA]
```

## Specification

| Parameter | Value |
| --- | --- |
| Historical sample | 2,673 non-proxy NOAA MRIP shore interviews, 2015–2025 |
| QA reference count | 2,703 pre-proxy interviews |
| Evaluation | nested leave-one-year-out, inner-fold L2 lambda selection |
| Catch definition | personal Type A/B1/B2 at trip grain |
| Live inputs | weather, tide, advisories |
| Freshness guard | source checks with retry and last-good behaviour |
| Stack | Python modelling, Node validation, GitHub Actions and Pages, PWA, Capacitor iOS |

## Evidence

| Measure | Result | Scope |
| --- | --- | --- |
| `any_fish` | Brier 0.2252, skill 0.0861, AUC 0.6815 | n=2,673; 1,355 positives |
| `whiting` | Brier 0.1258, skill 0.0562, AUC 0.7175 | n=2,673; 425 positives |
| Hindcast, best-anywhere GO | 111/364 (30.5%) | 1,095 builds, 2025-10-01 to 2026-09-30 |
| Hindcast, two inshore cells | 3/357 (0.8%) and 9/358 (2.5%) | below the 3% floor — a failed gate, retained |
| Deploy workflow, 30 Nov 2026 | five latest runs succeeded | run success does not prove feed freshness |
| Repository | 47 merged PRs (#2–26, #28–42, #45–51) | #27, #43, #44 closed unmerged |

Reported metrics were not independently recomputed for this revision.

## What I did

I set the product requirements and the seasonal benchmark rules, chose the catch-target definition, contributed to the public repository, and interpreted the evaluation and deployment evidence. The judgement calls that shaped this one were mine: which outcome to count, what the score is allowed to claim, and whether a failed gate stays visible.

Claude Code and Codex wrote substantial portions of shared logic, safety UI, accessibility work and the native follow-up, under my direction. Line-level attribution is not established, and I am not claiming unaided coding proficiency.

## Limits

- Survey selection, interview-time proxying, survey weights and site-specific outcome validity all limit interpretation.
- Model metrics are historical and were not recalculated here.
- No direct NOAA freshness audit was performed for this draft.
- Capacitor/iOS has simulator build and test records only — no physical-device, TestFlight or App Store verification, and no verified push delivery.
- Many source catalogues are verified as sources, not integrated.
- The Supabase migration is unapplied and unverified.

## Source

- [Live report](https://cjn119-ui.github.io/flagler-fishing-report/)
- [Public repository](https://github.com/cjn119-ui/flagler-fishing-report)
- [PR #11: V5 catch forecast](https://github.com/cjn119-ui/flagler-fishing-report/pull/11) · [PR #13: seasonal GO hindcast](https://github.com/cjn119-ui/flagler-fishing-report/pull/13) · [PR #18: preserve last-good API on validation failure](https://github.com/cjn119-ui/flagler-fishing-report/pull/18)

## Where else this applies

Any local decision product built on public data: explicit freshness guards, last-good behaviour when a feed misbehaves, and a calibrated claim that survives someone checking it.
