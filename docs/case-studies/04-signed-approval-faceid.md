# Making AI ask permission

If software can approve its own risky actions, then nobody has really approved them. So approval here takes two separate keys. The first is a passkey, the face or fingerprint unlock on my phone, and it proves I personally said yes. The second is an SSH key, a secret file held off the automation host where no agent can reach it, and it signs the exact command I agreed to. If either one is missing or does not match, nothing runs.

## How the two factors differ

The passkey answers "did a person authorise this?" The signature answers "authorise *what*, exactly?" Keeping them apart matters, because a session that proves someone was present proves nothing about scope. The SSH signature covers the specific action and its evidence hash, is single-use, and expires. Stored decisions get re-verified every time they are read, not trusted because they were valid once.

Approval is also tiered by risk. Granting authority needs the passkey; declining something does not — a rejection that is hard to give is a rejection that gets skipped.

One thing worth stating plainly, because the phrase "Face ID" invites the wrong reading: the server never sees a face. Face ID is one way the local authenticator may unlock the key. What reaches the server is a WebAuthn assertion, checked against its challenge, origin, relying-party ID, and user-presence and user-verification flags.

```mermaid
sequenceDiagram
    participant Owner
    participant Device as Passkey authenticator
    participant PWA as Approval PWA
    participant Guard as Scheduler guard
    participant Job as Scheduled job
    Owner->>PWA: Review requested action
    PWA->>Device: WebAuthn challenge
    Device-->>PWA: Signed assertion after local verification
    PWA->>PWA: Verify WebAuthn assertion
    Owner->>PWA: Sign exact run-now challenge with SSH key
    PWA->>Guard: Submit signed authorization
    Guard->>Guard: Check signature, expiry, job and state
    Guard->>Job: Invoke when checks pass
```

Illustrative authorization sequence; not a live trace.

## Specification

| Parameter | Value |
| --- | --- |
| Decision factor | WebAuthn passkey assertion |
| Authorisation factor | SSH signature from an off-host key |
| Signature binds | exact action, evidence hash, single use, expiry |
| Assertion checked against | challenge, origin, relying-party ID, UP and UV flags |
| Stored decisions | re-verified on every read |
| Low-risk path | deny and reject actions may be unsigned |
| Failure mode | fail closed |
| Biometric processing | stays on device; server verifies WebAuthn, not a face |
| Implementation | Python, SQLite ledger in the standalone package, pytest |

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 30 Nov 2026 | 42 PWA, WebAuthn and scheduler-adapter tests passed in 13.03s | synthetic credentials and fakes |
| 30 Nov 2026 | 28 scheduler-guard tests passed | separate suite |

The two suites are separate and are deliberately not added into one headline number.

## What I did

I set the risk tiers and the approval boundaries, and I drew the line between device user verification and scheduler authority — which is the decision the whole design rests on. I directed and reviewed the implementation and kept authorisation in my own hands. Claude Code and Codex wrote implementation and tests under that direction; the records do not support a line-by-line split, so I am not claiming one.

## Limits

- No physical-device Face ID acceptance has been performed.
- No completed owner-approved production run; the live request was still waiting on owner action in the dated deployment record.
- No independent security audit.
- Remaining risks are tracked privately and accepted by me; details withheld.
- The public package is a standalone extraction, not the running guard.

## Source

- [Signed Approval Gate](https://github.com/cjn119-ui/signed-approval-gate) — public extraction; its README states it is not the running production code.

## Where else this applies

The same split works for any internal action where "someone approved it" is too weak a claim: admin operations, scheduler run-now controls, anything where the question is not whether a human was present but which exact operation they agreed to.
