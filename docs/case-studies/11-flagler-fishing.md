# Flagler Fishing Report

Should I go fishing today? I built a public report for the Flagler coast that combines weather, tides, advisories and historical catch data to help anglers make that call.

## What counts as a catch?

My first analysis counted only one of the three catch categories in the survey. That left out fish anglers reported catching and releasing. I went back to 2,673 NOAA shore interviews from 2015 through 2025 and counted whether each person caught a fish on that trip.

| Trips in the sample | Original definition | Revised definition |
| --- | --- | --- |
| Ocean | 13.0% | 62.8% (585 of 931) |
| Inland | 11.5% | 44.2% (770 of 1,742) |

The revised measure includes personal Type A, B1 and B2 catches. I excluded proxy interviews and group totals because assigning another angler’s catch to the person interviewed would distort the result. These percentages describe trips in the historical sample.

## Interpreting the score

The report gives a recommendation for the conditions at a particular place and time. I kept predictions about a person’s chance of catching a fish out of the interface. I flag species for which the model showed little or no predictive value.

<figure class="report-figure">
  <img src="../../site/assets/img/flagler-app-mobile.png" width="450" height="900" alt="Flagler Fishing mobile report for Matanzas Inlet showing the recommended time window, advisory, tides and wind." loading="lazy">
  <figcaption><strong>What an angler sees</strong><br>The report puts the time window, local advisories and conditions together. This saved screen illustrates the interface. See the <a href="https://cjn119-ui.github.io/flagler-fishing-report/">live report</a> for current information.</figcaption>
</figure>

## Testing across seasons

I held out entire years to test the model on data it had never seen. In a separate historical simulation, two inshore groups fell below the 3% threshold I set for a “go” recommendation. I kept both failures in the results. This simulation measured sensitivity across seasons. Forecast accuracy would need a separate test.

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
| Freshness guard | source checks with retry and last-good behavior |
| Stack | Python modeling, Node validation, GitHub Actions and Pages, PWA, Capacitor iOS |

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

I defined the recommendation, chose how to count catches, set the seasonal evaluation rules and reviewed model and deployment results. I contributed to the public repository and directed development. Claude Code and Codex wrote substantial portions of the shared logic, advisory interface, accessibility work and native app follow-up.

## Limits

- Survey selection, interview-time proxying, survey weights and site-specific outcome validity all limit interpretation.
- Model metrics are historical and were not recalculated here.
- No direct NOAA freshness audit was performed for this draft.
- Capacitor/iOS has simulator build and test records only — no physical-device, TestFlight or App Store verification, and no verified push delivery.
- Many source catalogs are verified as sources, not integrated.
- The Supabase migration is unapplied and unverified.

## Source

- [Live report](https://cjn119-ui.github.io/flagler-fishing-report/)
- [Public repository](https://github.com/cjn119-ui/flagler-fishing-report)
- [PR #11: V5 catch forecast](https://github.com/cjn119-ui/flagler-fishing-report/pull/11) · [PR #13: seasonal GO hindcast](https://github.com/cjn119-ui/flagler-fishing-report/pull/13) · [PR #18: preserve last-good API on validation failure](https://github.com/cjn119-ui/flagler-fishing-report/pull/18)

## Where else this applies

Travel and outdoor planning tools face a similar problem. A change in the definition of an outcome can change the result as much as a change in the model.
