# Flagler Fishing Report

## Problem addressed

Anglers needed a local report combining weather, tides, advisories, and historical catch evidence without presenting uncertain associations as guaranteed forecasts.

## Design requirements & constraints

Separate the NOAA MRIP survey model from an operational catch forecast. Preserve source freshness checks and last-good behavior. Treat hindcast frequency as sensitivity analysis, not forecast accuracy, and distinguish modeled suitability from catch probability.

## System architecture (Mermaid)

```mermaid
flowchart LR
  N[NOAA MRIP interviews] --> Q[Trip-grain catch QA]
  Q --> M[Regularized model evaluation]
  W[Weather, tide, advisories] --> E[Report engine]
  M --> E
  E --> P[Pages report and PWA]
```

## My engineering contributions

I set product requirements and seasonal benchmark rules, contributed to the public repository, chose the catch-target definition, and interpreted evaluation and deployment evidence. Project records credit Claude Code and Codex for portions of shared logic, safety UI, accessibility, and native follow-up; exact line-level attribution is not established.

## AI-assisted implementation

Implementation was substantially AI-assisted with Claude Code and Codex under my direction. I specified, reviewed, and operated the work; this is not a claim of unaided coding proficiency.

## Technologies & methodologies

Python statistical modeling, NOAA MRIP, Node validation, GitHub Actions and Pages, PWA, and Capacitor iOS. Evaluation used nested leave-one-year-out splits with inner-fold L2 lambda selection.

## Significant engineering decisions (incl. rejected approaches)

Catch labels were corrected to personal Type A/B1/B2 catch at trip grain. Group-inclusive outcomes were rejected because proxy-row collisions and group attribution could mislabel outcomes. The model score is suitability guidance, not an individual's catch probability. Other species with near-zero or negative skill were not presented as strong predictors. Hindcast results below the inshore cell floor were retained as a failed gate, not hidden.

## Security & reliability

The Pages workflow validates generated output and source freshness, with retry and last-good behavior recorded in source. Five latest workflow runs completed successfully on Nov 30, 2026; run success alone does not establish feed freshness. No direct NOAA freshness audit was performed for this draft.

## Testing methodology

Historical modeling used 2,673 non-proxy NOAA MRIP shore interviews from 2015–2025; QA reference count was 2,703 pre-proxy interviews. Evaluation used nested leave-one-year-out splits. Reported metrics below were not independently recomputed for this revision. The iOS/Capacitor project has simulator build and test records, but no physical-device or store-distribution verification.

## Measurable outcomes (dated)

Correcting the catch definition changed historical primary rates from .1303 to 585/931 = .6284 for ocean and from .1149 to 770/1,742 = .4420 inland. The older estimates used Type-A-only catch; the corrected outcome includes personal Type A/B1/B2 catch. These are historical dataset estimates, not forecasts.

In the historical evaluation, `any_fish` had Brier 0.2252, Brier skill 0.0861, AUC 0.6815 (n=2,673; 1,355 positives). `whiting` had Brier 0.1258, skill 0.0562, AUC 0.7175 (n=2,673; 425 positives). A perfect-observation sensitivity hindcast covered 1,095 builds from 2025-10-01 to 2026-09-30: best-anywhere GO was 111/364 (30.5%); two inshore cells were 3/357 (0.8%) and 9/358 (2.5%), below the 3% floor. It is not forecast-accuracy evidence.

## Current implementation status

The public report is **deployed**; Pages API readback confirmed the site. Five latest workflow runs succeeded Nov 30, 2026, but feed freshness was not independently verified. Capacitor/iOS is **implemented** with simulator **tested** evidence; TestFlight, App Store, and physical-device notification delivery are not verified. Evidence inventory lists 47 merged PRs (#2–26, #28–42, #45–51); #27, #43, and #44 closed unmerged.

## Limitations

Survey selection, interview-time proxying, survey weights, and site-specific outcome validity limit interpretation. Model metrics are historical and not independently recalculated here. Many source catalogs are verified as sources, not integrated. Supabase migration is unapplied and unverified.

## Supporting public evidence

- [Live Flagler Fishing Report](https://cjn119-ui.github.io/flagler-fishing-report/)
- [Public repository](https://github.com/cjn119-ui/flagler-fishing-report)
- [Merged PR #11: V5 catch forecast](https://github.com/cjn119-ui/flagler-fishing-report/pull/11), [PR #13: seasonal GO hindcast](https://github.com/cjn119-ui/flagler-fishing-report/pull/13), and [PR #18: preserve last-good API on validation failure](https://github.com/cjn119-ui/flagler-fishing-report/pull/18)

## Potential practical applications

The workflow demonstrates how local decision reports can combine public data, explicit freshness guards, calibrated interpretation, and a usable mobile web interface while preserving uncertainty.
