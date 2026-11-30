# Evidence and verification methodology

## Evidence boundary

This portfolio summarizes dated evidence records and selected public repository, issue, pull request, and workflow references. Private source, infrastructure identifiers, runtime logs, memory databases, conversations, and account data are not published. Public links are included only when the destination is verified public.

## Status vocabulary

- **conceptual** — described as an idea; implementation is not evidenced.
- **prototyped** — a bounded or exploratory artifact exists.
- **implemented** — code or an artifact exists.
- **tested** — a test or evaluation was run; scope and date are stated where known.
- **committed** — changes are recorded in Git history.
- **merged** — a pull request was merged into the named repository. A fork merge is not an upstream merge.
- **deployed** — evidence records deployment; this alone does not establish a live readback.
- **operationally verified** — live or end-to-end behavior was checked with date and scope. Historical verification does not establish current health.
- **historically operational** — operation is evidenced for a dated past window only.
- **paused** — work is intentionally inactive.
- **under development** — active implementation is evidenced but is incomplete.

These labels are independent. Tests, workflow runs, merges, and deployment metadata alone never establish operational verification. A successful workflow does not establish data freshness. Use the most specific label supported by evidence and state date and scope for measurements.

## Claims and numbers

Numbers carry date, denominator, and scope. Distinguish historical results from current observations, and do not combine different measures into a more impressive number. Test-function inventories are not executed tests. Benchmark scores apply only to their recorded harness and sample. A missing fact is labeled **Not documented**.

## Owner and AI-agent contribution

Implementation was AI-assisted with Claude Code and Codex. Credit the owner’s evidenced architecture, requirements, analytical judgment, test methodology, verification, review, and operations separately from code authorship. For code authored by agents under owner direction, use **AI-assisted implementation** and name the owner’s actual contribution. Commit authorship and co-author trailers are attribution signals, not line-level proof. Do not claim unaided coding proficiency. Upstream OpenClaw authorship is not claimed; upstream reports, other contributors’ fixes, and private fork work are separate.

## Privacy and safety

The portfolio excludes secrets, IPs, hostnames, absolute paths, raw conversations, memory database contents, approval proofs, personal records, private-repository links, and exploitable security details.  Security descriptions explain control boundaries without disclosing operational weaknesses.

## Face ID terminology

“Face ID” refers to local device authenticator verification where available. The server verifies a WebAuthn challenge and public-key assertion, including origin, RP ID, user-presence and user-verification signals. This does not prove which biometric modality was used or transmit biometric data. Scheduler authorization separately depends on a signed SSH challenge.

## Case studies

The case-study pages are linked by stable filenames in the project index. Evidence gaps remain explicit within each page.
