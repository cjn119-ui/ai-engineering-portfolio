# Workflows where a fixed check, not an AI, decides what happens next

If you cannot read a workflow, you cannot check it. A plain file lists the steps in order, and small limited scripts do the work. Each step leaves a record of what it did and what it produced. A fixed set of rules then decides whether that is good enough to continue. An AI does not make that call.

Some steps are model-assisted. The check on their output is not.

## Where the approval points sit

Evaluation either passes to an approval checkpoint or holds and reports the evidence. Holding is a normal outcome, not an error state, and the evidence that caused the hold goes in the report rather than being summarised away.

Two separations matter here. Synthetic acceptance work is kept apart from live dispatch and production promotion. And a shadow workflow is not an active service — Cash Task Radar has one, and Cash Task Radar is paused. Its shadow workflow does not change that.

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

## Specification

| Parameter | Value |
| --- | --- |
| Definition | declarative Lobster workflow files, ordered steps |
| Execution | bounded scripts and tools |
| Evidence | typed run and evidence envelopes |
| Gating | deterministic evaluators, even where steps are model-assisted |
| Approval | explicit checkpoints; hold-and-report is a valid outcome |
| Promotion | shadow study must pass its acceptance gate first |

## Evidence

| Result | Scope |
| --- | --- |
| 172 foundation tests and 129 reporting tests recorded | scoped test results |
| 11 dependency fingerprints independently verified | bounded components |
| synthetic reporting-confinement verification | not proof of global dispatch safety |
| final offline-study acceptance pending | no PASS gate, no live production promotion recorded |

## What I did

I set the workflow goals, the evidence and approval boundaries, and the acceptance criteria, then directed the implementation and reviewed the test and study records. The architectural choice I would point at is keeping evidence evaluation separate from consequential action — the thing that decides is never the thing that acts.

Claude Code and Codex wrote substantial portions of the workflow, reporting and test code under that direction. Test runs were largely agent- or CI-executed; I reviewed the outcomes.

## Limits

- No completed accepted shadow trial, and no production workflow promotion.
- No global live-dispatch acceptance.
- No process-kill journal recovery or general exactly-once behaviour is established.
- Confinement checks and restart probes cover selected behaviour only.
- Cash Task Radar is paused; its shadow workflow is not an active scheduled service.
- Intelligence Lab is the surrounding evidence framework — its existence does not imply acceptance of any particular workflow.

## Source

Implementation and study records are in private repositories. This page summarises dated evidence and does not make the code public.

## Where else this applies

Repeatable reporting, data checks and approval-gated operations, wherever each step's evidence and side effects need to be explicit enough to argue about.
