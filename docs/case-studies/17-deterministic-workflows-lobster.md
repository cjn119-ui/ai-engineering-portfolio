# Deterministic workflows with Lobster

## Problem addressed

Multi-step operational workflows need inspectable sequencing, bounded actions, evidence that can be checked, and explicit approval points. A workflow definition should make the sequence legible without implying that every operation is deterministic or production accepted.

## Design requirements & constraints

- Declare ordered workflow steps and call bounded scripts or tools.
- Keep run metadata, evidence, and approval checkpoints explicit.
- Let deterministic evaluators decide whether evidence meets a gate.
- Separate synthetic acceptance work from live dispatch and production promotion.
- Keep paused projects paused; a shadow workflow is not an active service.

## System architecture (Mermaid)

```mermaid
flowchart TD
    Definition[Lobster workflow definition] --> Runtime[Ordered runtime steps]
    Runtime --> Tools[Bounded scripts and tools]
    Tools --> Envelope[Typed run and evidence envelope]
    Envelope --> Evaluate[Deterministic evaluation]
    Evaluate -->|Pass| Approval[Approval checkpoint]
    Evaluate -->|Hold| Report[Hold and report evidence]
    Approval --> Report
```

Illustrative architecture based on implemented workflow files and Intelligence Lab components.

## My engineering contributions

Christian Nuñez set the workflow goals, evidence and approval boundaries, and acceptance criteria; directed implementation; and reviewed the test and study records. The architecture keeps workflow definitions inspectable and separates evidence evaluation from consequential action.

## AI-assisted implementation

Claude Code and Codex wrote substantial portions of the workflow, reporting, and test code under Christian’s direction. Christian designed and directed the system, reviewed test evidence, and reviewed key outcomes; test runs were largely agent/CI-executed.

## Technologies & methodologies

Lobster workflow files; bounded scripts and tools; typed run/evidence envelopes; deterministic evaluators; approval checkpoints; synthetic integration tests; offline shadow-study design.

## Significant engineering decisions (incl. rejected approaches)

- Workflow files declare step order; bounded tools perform the work.
- Deterministic checks evaluate evidence even when a workflow includes model-assisted steps.
- Synthetic reporting confinement and dependency fingerprints are acceptance evidence for bounded components, not proof of global dispatch safety.
- A shadow study must pass its acceptance gate before promotion.
- Cash Task Radar’s separate shadow workflow does not make that paused project operational.

## Security & reliability

The design uses bounded scripts, typed evidence, deterministic checks, and explicit approval points. Synthetic confinement checks and restart probes cover selected behavior; they do not prove crash-safe exactly-once recovery or safe behavior across arbitrary workflows.

## Testing methodology

Workflow, integration, and evaluator tests cover selected components. Recorded evidence includes 172 foundation tests and 129 reporting tests, independent checks of 11 dependency fingerprints, and synthetic reporting-confinement verification. These are scoped test results, not acceptance of the foundation shadow study.

## Measurable outcomes (dated)

- The documented test evidence covers 172 foundation and 129 reporting tests.
- Eleven dependency fingerprints received independent verification.
- Final offline-study acceptance remains pending; no PASS gate or live production promotion is recorded.

## Current implementation status

Lobster workflow definitions and Intelligence Lab workflow/reporting components are **implemented**, **committed**, and **tested** in parts. Foundation shadow-study acceptance is pending; no PASS gate, accepted live shadow result, or production promotion is established. Cash Task Radar remains **paused**. Intelligence Lab is the related workflow and evidence framework; its existence does not imply acceptance of every workflow.

## Limitations

The evidence does not establish a completed accepted shadow trial, global live-dispatch acceptance, process-kill journal recovery, general exactly-once behavior, or production workflow promotion. Some steps are model-assisted. Cash Task Radar is paused and its shadow workflow is not an active scheduled service.

## Supporting public evidence

The implementation and study records are in private repositories; no private source repository is linked. This page summarizes dated evidence and does not make the underlying code public.

## Potential practical applications

Inspectable deterministic workflows can coordinate repeatable reporting, data checks, and approval-gated operations when each step’s evidence and side effects are explicit.
