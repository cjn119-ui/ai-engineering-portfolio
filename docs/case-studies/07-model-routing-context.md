# Model routing and context engineering

## Problem addressed

An agent system spanning cloud providers and local machines needed bounded context, predictable routing, and evidence-based cost controls. Provider and model settings changed over time, so dated records must not be presented as live configuration.

## Design requirements & constraints

Separate configuration snapshots, historical provider trials, and local benchmarks. Do not promote a benchmark to production routing without representative task evidence. Preserve rollback criteria and avoid risky gateway reloads without a measured reason.

## System architecture (Mermaid)

```mermaid
flowchart LR
  A[Agent task] --> R[Model routing]
  R --> C[Cloud provider]
  R --> L[Ollama local inference trials]
  A --> X[Context and output controls]
  X --> A
```

Illustrative system diagram; not a captured production trace.

## My engineering contributions

I set routing and cost requirements, directed provider changes, designed evaluation questions, reviewed results, and operated the environment. Records identify owner-requested configuration decisions; they do not establish line-by-line authorship.

## AI-assisted implementation

Implementation was substantially AI-assisted with Claude Code and Codex. I directed and reviewed changes and performed operational decisions; this is not a claim of unaided coding proficiency.

## Technologies & methodologies

OpenClaw routing, NVIDIA Nemotron, Gemini, OpenRouter, Ollama/Qwen, TokenJuice, context audits, and a local benchmark harness. Benchmarks used separate observer and non-observer runs.

## Significant engineering decisions (incl. rejected approaches)

The Nov 21, 2026 record names Nemotron as the default and says 30 agent-turn jobs were pinned after an inference-account issue; live configuration was not rechecked afterward. Gemini decision assistance was removed after a seven-day November 2026 trial logged 73 failures and 10 successes. In a single Qwen 3 4B benchmark within the Jun–Nov 2026 evidence period, 25 cases measured 88.0% accuracy, 92.0% JSON validity, 1.603 s mean latency, and 23.7 tokens/s; agent-routing accuracy was 66.7%, so it was not promoted. Qwen 2.5 0.5B observer output was schema-valid in 0/3 cases; a distinct non-observer run had mixed recommendations. On Nov 28, 2026, a 4,000-token output cap was retained after one 51 KB result led to 792 tokens of next-request growth. A 110,000-token compaction threshold was rolled back after 16 compactions in 10 minutes. The TokenJuice wrapper trial was rejected because its roughly 30,000-token fixed prefix erased savings; dynamic tool trimming was deferred over reload risk.

## Security & reliability

No current provider health or live route was checked. Fallbacks and model selection do not prove reliable task completion. Context totals and token estimates are dated audit measurements, not universal counters.

## Testing methodology

Local inference results came from dated benchmark reports with stated denominators. No benchmark or test suite was rerun for this revision. Context audits compared specific requests and sessions rather than claiming general savings.

## Measurable outcomes (dated)

In a Nov 28, 2026 context audit, one first request fell from 29,817 to 23,557 tokens (about 21%) after disabling Codex-local memories. The same audit counted 1,407 resent tool outputs, about 30.4 million tokens or 28% of 110 million cumulative input. These are historical measurements, not current system totals.

## Current implementation status

Routing configuration is **historical** as of the Nov 21, 2026 record; Gemini and Qwen trials are **tested** and not promoted. Current live routing and provider health are not verified.

## Limitations

No Nov 30 live configuration check, broad model-quality benchmark, or end-to-end task-success comparison is available. The small benchmark samples do not establish production quality.

## Supporting public evidence

- No public repository or artifact for the private routing and benchmark work is included here.

## Potential practical applications

The evaluation and rollback approach can help teams compare hosted and local inference, cap tool-output growth, and reject optimizations whose measured overhead exceeds their benefit.
