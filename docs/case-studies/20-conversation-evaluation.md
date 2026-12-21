# What went wrong in two conversations?

One answer missed two required phrases about a project. Another used wording a privacy rule excluded. Three checks failed, which left me with two conversations to review.

## What I counted

I wanted to know when an assistant used a tool, whether it recalled specific details and how it responded after a follow-up. I wrote the requirements as rules that could be checked again after a change.

Each scenario starts a fresh session. Follow-up turns stay in that session. The runner records the responses and successful tool calls, checks the combined reply text for required and excluded patterns, and checks for execution errors. A scenario passes only when every applicable rule passes.

## Specification

| Unit | Meaning |
| --- | --- |
| Scenario | One conversation with its own rules and session |
| Turn | One request and the recorded result |
| Check | One yes-or-no test of wording, tool activity or execution |

## Evidence

**December 16, 2026 · One saved run**

The suite contained 37 definitions. The saved run covered 31 distinct scenarios and 47 turns. Twenty-one scenarios had one turn, five had two, four had three and one had four. Only the 31 recorded scenarios count toward the result.

| Rule | Checks | Passed | Missed |
| --- | ---: | ---: | ---: |
| Required wording appeared | 16 | 14 | 2 |
| Excluded wording stayed out | 14 | 13 | 1 |
| No successful tool call recorded | 20 | 20 | 0 |
| At least one successful tool call recorded | 3 | 3 | 0 |
| No execution error recorded | 31 | 31 | 0 |
| **Total** | **84** | **81** | **3** |

**29 of 31 scenarios passed every check.** Both misses were in single-turn scenarios. The ten conversations with follow-up turns passed their recorded rules.

## What I did

I chose the behaviors to evaluate and reviewed the failures. Claude Code and Codex helped implement the Python runner and tests. I kept the wording checks separate from the tool checks because a successful call can still lead to an incomplete answer.

## Limits

A phrase can appear in the wrong turn and still pass a check against the combined text. A good paraphrase can also miss a required pattern. The privacy miss concerns wording. The check alone cannot tell us whether information was disclosed.

These counts measure rule compliance in one run. They say little about general model accuracy, speech quality or the performance of a deployed contact center. The next test I’d add would check the specific turn where each detail was due.

## Source

The table summarizes the recorded checks without exposing prompts, responses or project details. Recounting the individual checks reproduced the saved result for all 31 scenarios. A separate [code evaluation](05-agent-crucible.md) uses generated inputs and a reference implementation.

## Where else this applies

For a service assistant, a useful scenario might start with a request for a delivery date, then change the order number. A turn-specific check could catch an answer that still relies on the first order.
