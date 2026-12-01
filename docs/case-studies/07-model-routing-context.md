# Choosing which AI model does what

Most of this project is things I turned off. I gave one AI provider a week of real work. It failed 73 times and succeeded 10, so I stopped sending work to it. That is the shape of this work: run it, measure it, and be willing to delete it.

## Why things got rejected

A local Qwen 3 4B benchmark looked respectable at first glance — 88.0% accuracy and 92.0% JSON validity across 25 cases, 1.603 s mean latency, 23.7 tokens/s. Then agent-routing accuracy came in at 66.7%, which is the number that actually matters for the job, so it was not promoted. A benchmark that measures the wrong thing well is still a benchmark that measures the wrong thing.

Qwen 2.5 0.5B produced schema-valid observer output in 0 of 3 cases. A separate non-observer run gave mixed recommendations.

The TokenJuice wrapper trial was rejected for a plain reason: its roughly 30,000-token fixed prefix erased the savings it was meant to deliver. Dynamic tool trimming was deferred because the reload risk outweighed a benefit I had not measured.

Two settings were rolled back. A 110,000-token compaction threshold produced 16 compactions in 10 minutes and went back. A 4,000-token output cap was kept on 28 Nov 2026 after a single 51 KB result caused 792 tokens of growth in the next request.

Where those models actually run, and why the cloud node cannot call one of them at all, is covered in [running AI agents across three machines](18-infrastructure-operations.md).

## Specification

| Parameter | Value |
| --- | --- |
| Default model (21 Nov 2026 record) | Nemotron; 30 agent-turn jobs pinned after an inference-account issue |
| Components | OpenClaw routing, Gemini, OpenRouter, Ollama/Qwen, TokenJuice, context audits |
| Benchmark method | separate observer and non-observer runs, stated denominators |
| Output cap | 4,000 tokens, retained |
| Compaction threshold | 110,000 tokens, rolled back |

```mermaid
flowchart LR
  A[Agent task] --> R[Model routing]
  R --> C[Cloud provider]
  R --> L[Ollama local inference trials]
  A --> X[Context and output controls]
  X --> A
```

Illustrative system diagram; not a captured production trace.

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| Nov 2026 | Gemini decision assistance: 73 failures, 10 successes over seven days | removed |
| Jun–Nov 2026 | Qwen 3 4B: 88.0% accuracy, 92.0% JSON validity, 1.603 s mean, 23.7 tok/s | 25 cases; agent-routing accuracy 66.7%, not promoted |
| — | Qwen 2.5 0.5B observer output schema-valid in 0/3 cases | single small run |
| 28 Nov 2026 | one first request fell 29,817 → 23,557 tokens (~21%) after disabling Codex-local memories | one request, one audit |
| 28 Nov 2026 | 1,407 resent tool outputs ≈ 30.4M tokens, ~28% of 110M cumulative input | dated audit, not a live counter |

These are historical measurements. They are not current system totals.

## What I did

I set the routing and cost requirements, designed the evaluation questions, directed provider changes, reviewed the results and operated the environment. Deciding that 66.7% routing accuracy disqualified an otherwise good-looking benchmark is the kind of call this work is made of.

Claude Code and Codex wrote substantially all of the implementation under my direction. This is not a claim of unaided coding proficiency.

## Limits

- No live configuration check was performed on 30 Nov 2026; the routing record is historical.
- Small benchmark samples establish nothing about production quality.
- No broad model-quality benchmark or end-to-end task-success comparison exists.
- Fallbacks and model selection do not prove reliable task completion.
- Current provider health and live routes are unverified.

## Source

No public repository or artifact for the private routing and benchmark work.

## Where else this applies

Comparing hosted against local inference, capping tool-output growth, and — the part teams skip — rejecting an optimization once its measured overhead exceeds its benefit.
