# Evidence and verification methodology

## Evidence boundary

This portfolio was drafted from a private evidence bundle. Selected public repository, issue, pull request, and workflow references were inventoried read-only. Private source, local paths, runtime logs, memory databases, conversations, and account data are not published.

A public link is included only when the evidence identifies an existing public repository, issue, or pull request. A private system is labeled **private repository (not public)** and is not exposed through a guessed URL.

## Status vocabulary

- **proposed** — described or planned, with no evidence it was implemented.
- **implemented** — code or an artifact exists.
- **committed** — changes are recorded in Git history.
- **merged** — a pull request was merged into the named repository. Fork merges are not upstream merges.
- **deployed** — evidence records that a version was deployed; this is not necessarily a live readback.
- **tested** — a test or evaluation was run, with its scope and date stated where known.
- **operationally-verified** — a live or end-to-end operational behavior was checked, with date/scope. Historical verification is not a current-health claim.
- **paused** — work is intentionally not active.
- **abandoned** — an experiment or approach was stopped or removed.

These labels are independent. A test passing does not establish deployment, production correctness, or current operations. A merged PR does not by itself prove deployment.

## Claims and numbers

Numbers appear only where an evidence source is stated. Test-function inventories are labeled as inventories, not executed tests. Benchmark scores refer only to the recorded harness and sample. Dates and operational results retain their evidence window. If a requested fact is missing, the text says **Not evidenced**.

## AI-assisted work disclosure

Implementation was substantially AI-assisted with Claude Code and Codex. Christian Nunez designed and specified work, directed agents, reviewed changes, and operated selected systems. Evidence rarely establishes line-level human/agent authorship, so this portfolio does not claim unaided implementation or inflate hands-on coding proficiency. Upstream OpenClaw authorship is never claimed; fork-local work and upstream issues/PRs are kept separate.

## Privacy and safety

The portfolio excludes secrets, tokens, keys, IPs, hostnames, tailnet names, absolute home paths, raw conversations, memory database contents, approval proofs, personal application records, employer names, Slack text, and exploitable security details. Cash Task Radar is paused. Upwork is disabled; any mention is historical/paused only. Security descriptions explain control boundaries without publishing operational secrets.

## Face ID terminology

“Face ID” refers to local device authenticator verification where available. The server verifies a WebAuthn challenge and public-key assertion, including origin, RP ID, user-presence and user-verification signals. That does not prove which biometric modality was used or transmit biometric data. Scheduler authorization separately depends on a signed SSH challenge. The two steps are not conflated.

## Case studies

The fifteen case-study pages are linked by stable filenames; evidence gaps remain labeled within each page.
