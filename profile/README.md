# Christian Nunez

I bring an analytics background to AI engineering: define measurable objectives, trace the evidence, and check whether automation behaves as intended. My work spans agent systems, evaluation, reliability, retrieval, and data products.

## Selected work

- **Multi-agent orchestration:** I set the operating model, delegation boundaries, evidence requirements, and approval controls for custom workflows built around OpenClaw, an open-source AI-agent gateway. Fork implementation is private; upstream work is reported separately.
- **Goal Director and repair controls:** objective tracking, deterministic checks, bounded candidate repair, and owner approval.
- **Agent Crucible:** a historical, bounded builder/challenger pilot with held-out references and deterministic fuzzing.
- **Persistent memory:** cited SQLite/FTS5 retrieval, correction-aware records, and review-gated capture.
- **Flagler Fishing Report:** deployed public data product; 47 PRs merged (#2–26, #28–42, #45–51; Oct 4–Nov 26, 2026), with nested leave-one-year-out evaluation and weak species skill reported transparently.

## Dated results

- Seeded fuzz found 374/4,000 mismatches in a model-proposed fix that passed visible tests, then 0/4,000 after revision; one run was voided for conflicting oracle/specification, and Codex caught no defect beyond fuzzing. **Scope: Agent Crucible pilot, Nov 16, 2026.**
- A reboot trace showed the 120-second startup budget ending about 8 seconds before readiness; the PR author raised it to 300 seconds citing the trace, and the fix shipped in 2026.10.1. **Scope: one reboot on another contributor’s build.**
- Approval requires an off-host SSH signature over the exact action and evidence hash; stored decisions are re-verified on every read. **Scope: public signed-approval-gate reference implementation.**
- On Nov 30, five latest Pages runs succeeded; the live feed timestamp was 06:03Z. This snapshot does not establish ongoing freshness. **Scope: Flagler Pages/feed snapshot.**

## Public projects

- [job-scoring-engine](https://github.com/cjn119-ui/job-scoring-engine)
- [flagler-fishing-report](https://github.com/cjn119-ui/flagler-fishing-report)
- [signed-approval-gate](https://github.com/cjn119-ui/signed-approval-gate)
- [pdf-book-pipeline](https://github.com/cjn119-ui/pdf-book-pipeline)
- [ai-engineering-portfolio](https://github.com/cjn119-ui/ai-engineering-portfolio)

## Skills

- **Analytics:** nested leave-one-year-out evaluation, source quality, statistical calibration, deterministic scoring, evidence reporting.
- **AI systems:** agent orchestration, goal tracking, model evaluation, retrieval, MCP integrations, bounded automation.
- **Reliability & security:** test methodology, adversarial fixtures, CI, approval controls, incident analysis, operational review.
- **Product delivery:** Python and JavaScript workflows, PWAs, document pipelines, data products.

The case studies describe the contribution class and evidence for each area.

## How I work

I make success observable, keep authority explicit, record uncertainty, and use failed experiments to revise system boundaries. I distinguish implemented code, tests, deployment records, and operational verification.

Implementation was substantially AI-assisted with Claude Code and Codex. I set requirements and architecture, directed agents, reviewed changes, and operated selected systems. I do not claim unaided authorship of agent-written code.

[Portfolio site](https://cjn119-ui.github.io/ai-engineering-portfolio/) · [Evidence-backed skills matrix](https://github.com/cjn119-ui/ai-engineering-portfolio/blob/main/docs/skills-matrix.md)
