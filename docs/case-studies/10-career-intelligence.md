# Career Intelligence and job scoring

Public job feeds are full of old posts, duplicates and listings that closed weeks ago. This tool sorts through them, ranks what is left, and writes down why it ranked each one the way it did, so I can disagree with it instead of taking it on faith.

It does not apply to anything. Every application waits for me.

## How it works

Postings come from public ATS sources, get normalised and deduplicated, and are tracked for closure so a dead listing stops resurfacing. Scoring is deterministic and rule-based — the same posting scores the same way twice, and the reasoning is recorded alongside the score.

The design keeps two things apart that are easy to conflate: evidence about whether I qualify, and the decision about whether to apply. The first is something software can help with. The second is not.

## Specification

| Parameter | Value |
| --- | --- |
| Sources | public ATS job boards |
| Pipeline | normalise, deduplicate, track closure, score |
| Scoring | deterministic rule-based, reasoning recorded per posting |
| Submission | none; human-approved preparation only |
| Public fixtures | synthetic; no personal application records |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| historical snapshot | 65 tests passing in the public engine | not a measure of application outcomes |
| one historical evaluation | ~17,000 postings narrowed to ~5,200, then 59 surfaced for review | single run; no accuracy or time-saved claim |

## What I did

I defined the requirements and the architecture, directed the work, and reviewed and accepted the results. Claude Code and Codex wrote substantially all of the implementation and tests.

The constraint I care most about is the one that cost the most convenience: no auto-submission, ever. An agent that can send applications on my behalf is an agent that can embarrass me at scale, and the time it would save is not worth that.

## Limits

- No current posting count, source health or application outcome is claimed.
- The 17,000 → 59 figure is one historical evaluation, not a benchmark.
- Scoring supports review. It does not decide anything.

## Source

- [Public Job Scoring Engine](https://github.com/cjn119-ui/job-scoring-engine)

## Where else this applies

Any feed where volume hides the few items worth attention and the ranking needs to survive being questioned — vendor lists, inbound leads, grant calls. Recorded reasoning and closure tracking are the parts that transfer.
