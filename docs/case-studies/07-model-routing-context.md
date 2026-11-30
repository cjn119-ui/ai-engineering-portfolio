# Model routing and context engineering

## Problem

An agent system spanning several providers and machines needed predictable routing, bounded context use, and cost controls. Model choices and context settings changed over time; snapshots must not be mistaken for today's live configuration.

## Why it mattered

Provider failures, oversized prompts, and repeated tool output affected reliability and cost. Changes needed measurement and rollback criteria.

## Requirements & constraints

Keep dated configurations distinct; do not promote benchmark results to production claims. Preserve bounded outputs and avoid risky gateway reloads without evidence.

## Architecture

```mermaid
flowchart LR
  A[Agent task] --> R[Model router]
  R --> C[Cloud providers]
  R --> L[Local model experiments]
  A --> X[Context and tool-output controls]
  X --> A
```

## Implementation

- **Current in dated record (Nov 21; live state not rechecked):** NVIDIA Nemotron configured for default and agent entries; 30 agent-turn jobs were pinned after an inference-account issue. Main/research heartbeat and research tools were verified, while one Chief tool call rendered as plain text. Treat this as the record’s current config, not a Nov 30 live check. [Evidence: dated routing/infrastructure operations records.]
- **Historical:** Nov 23 cost pass used Luna with DeepSeek v4.1 Flash and Nemotron fallbacks; `openrouter/auto` was removed after billing failover. Gemini decision provider was trialed then removed after 26+24+23 failures versus 10 successes over seven days.
- **Experimental:** Qwen 3 4B benchmark measured 25 cases, 88.0% accuracy, 92.0% JSON validity, 1.603s average latency, and 23.7 tokens/sec; agent-routing category scored 66.7%. It was not promoted. Qwen 2.5 0.5B observer run produced schema-valid output in 0/3 cases and was not promoted. These are separate benchmark reports.
- **Context audit:** a chars/4.18 proxy was calibrated against a 30,014-token first request. Disabling Codex-local memories reduced the first request from 29,817 to 23,557 tokens (about 6.3k, 21%); shared recall was unaffected. Chief audit counted 1,407 resent tool outputs (~30.4M tokens, 28% of 110M cumulative input).
- **Kept optimization:** 4,000-token tool-output cap truncated a 51KB output and next-request growth was 792 tokens.
- **Rejected/rolled back optimizations:** 110,000-token auto-compaction threshold caused 16 compactions in 10 minutes with ~112k retained context and 1.8M input over 32 requests; it was removed. TokenJuice `tj-run` trial was not recommended because a ~30k fixed prefix erased savings. Trimming Chief's dynamic tool surface was deferred over gateway reload risk. Per-tool compaction and session rotation remained recommendations, not deployed changes.

## My contributions

The owner designed and specified the system, directed and reviewed changes, and operated the environment. Attribution of individual routing edits is not established line by line.

## AI agent contributions

Implementation was substantially AI-assisted using Claude Code and Codex. Operational records credit agents for investigations and deployment work in some cases, but do not support precise per-change authorship.

## Technologies

OpenClaw routing, OpenRouter, NVIDIA/Nemotron, Gemini, Ollama/Qwen, TokenJuice, context and token audits, local benchmark harness.

## Key decisions

Separate current-in-record, historical, and experimental configurations. Keep benchmark runs distinct, including observer and non-observer results. Prefer measured output caps; roll back compaction settings when observed behavior worsens.

## Security & reliability

No provider health, live route, or present configuration was queried for this case study. Provider fallback and model selection are not evidence of reliable task completion.

## Testing & evaluation

Benchmark values above come from dated reports; no suite or benchmark was run for this portfolio draft. Historical audits measured context use; they are not universal token counters.

## Verified results

The supplied evidence records reduced first-request context, bounded tool output, failed compaction threshold behavior, and local model scores. None establishes current production routing quality.

## Failed experiments & lessons

Gemini had a high observed failure count; the Qwen observer run failed schema validation; the compaction threshold thrashed; the small-output TokenJuice wrapper's fixed prefix erased savings. Experimental results did not justify production promotion.

## Current status

Model labels are **current in dated record**, **historical**, or **experimental** as stated above. Current live routing is **Not evidenced**.

## Limitations & future work

No live Nov 30 configuration/provider check, broad model-quality benchmark, or end-to-end task success comparison is evidenced. Reassess any route against current provider health and representative task evaluations before reuse.

## Competencies demonstrated

Model routing analysis, cost and context measurement, benchmark interpretation, rollback discipline, and separation of experimental results from operational evidence.

## Public evidence

- OpenClaw fork: private repository (not public).
