# Flagler Fishing Report

## Problem

Anglers needed a local conditions report combining weather, tides, advisories, and historical catch evidence without presenting uncertain associations as guaranteed forecasts.

## Why it mattered

Data grain, catch attribution, stale feeds, and misleading GO labels can change a user decision. The product needed data-quality rules and conservative interpretation.

## Requirements & constraints

Distinguish the NOAA MRIP survey model from an operational catch forecast. State hindcast limits and avoid implying universal spot-level accuracy. Preserve source freshness checks and last-good behavior.

## Architecture

```mermaid
flowchart LR
  N[NOAA MRIP survey data] --> Q[QA and catch correction]
  Q --> M[Regularized model evaluation]
  W[Weather, tide, advisory sources] --> E[Report engine]
  M --> E
  E --> P[Public Pages report and PWA]
```

## Implementation

The public GitHub Pages app includes a V5 live-data engine, scheduled generation/deployment, freshness validation, fallback handling, and a PWA. Historical model evaluation used **2,673 non-proxy NOAA MRIP shore interviews from 2015–2025** (QA reference: 2,703 pre-proxy interviews), nested leave-one-year-out evaluation, and inner-fold L2 lambda selection.

The data QA corrected catch attribution to personal Type A/B1/B2 catch at trip grain. Group-inclusive outcomes were rejected after identifying proxy-row collision risk and trips with group catch attribution issues. This correction changes the target definition; it is not evidence that the model now forecasts individual anglers accurately.

## My contributions

The owner directed product and seasonal benchmark decisions and contributed to the public repository. Project records attribute portions of shared logic, safety UI, accessibility, and native follow-up to Claude Code/Codex. Exact line-level contribution is not established.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. The owner designed, specified, directed, reviewed, and operated the work; this case study does not claim unaided hands-on coding.

## Technologies

Python and statistical modeling, NOAA MRIP data, Node validation, GitHub Actions, GitHub Pages, PWA, Capacitor iOS.

## Key decisions

Use personal catch definitions at trip grain; use time-aware nested evaluation; reject group-inclusive labels with known attribution/collision problems. Treat the product score as suitability guidance, not a catch probability. Hindcast frequency does not establish forecast accuracy.

## Security & reliability

Pages workflow validates generated output and checks freshness; source records describe last-good behavior on validation failure and fallbacks for stale weather. Five latest remote workflow runs in the evidence audit completed successfully, but a workflow conclusion alone does not establish feed freshness at all times.

## Testing & evaluation

Reported `any_fish` metrics: Brier 0.2252, Brier skill 0.0861, AUC 0.6815, n=2,673, positives=1,355. `whiting`: Brier 0.1258, skill 0.0562, AUC 0.7175, n=2,673, positives=425. Other species included near-zero/negative skill. Hindcast: 1,095 builds from 2025-10-01 to 2026-09-30; best-anywhere GO 111/364 (30.5%). Two inshore cells were 3/357 (0.8%) and 9/358 (2.5%), below the 3% cell floor. The report characterizes this as perfect-observation sensitivity, not forecast accuracy.

## Verified results

Public repository and Pages deployment are evidenced. The report provides retrospective model metrics and an explicit failed cell-floor gate. These results do not establish calibrated catch prediction or generalization to all anglers/spots.

## Failed experiments & lessons

Group-inclusive outcomes were rejected due to catch attribution and proxy-row collision concerns. The hindcast failed the stated inshore cell-floor gate. Small positive skills for several species were judged not meaningful; negative skills were recorded for catfish and croaker.

## Current status

Public report is **deployed** (Pages API readback); the five latest workflow runs succeeded on Nov 30. Feed freshness was not independently verified. The iOS/Capacitor project is **implemented** and **tested** in simulator records, but TestFlight/App Store distribution and physical-device notification delivery are **Not evidenced**.

## Limitations & future work

Survey selection, interview-time proxying, survey weights, and site-specific outcome validity remain limitations. No live NOAA freshness audit or independent metric recomputation was done for this draft. Many catalogs are verified as sources, not integrated; Supabase migration is unapplied/unverified.

## Competencies demonstrated

Analytics engineering, target definition, data QA, temporal evaluation, model rejection, production data validation, product interpretation, and status-aware delivery.

## Public evidence

- [Flagler Fishing Report repository](https://github.com/cjn119-ui/flagler-fishing-report)
- [Merged PR #11: V5 catch forecast](https://github.com/cjn119-ui/flagler-fishing-report/pull/11)
- [Merged PR #13: seasonal GO hindcast](https://github.com/cjn119-ui/flagler-fishing-report/pull/13)
- [Merged PR #18: preserve last-good API on validation failure](https://github.com/cjn119-ui/flagler-fishing-report/pull/18)
