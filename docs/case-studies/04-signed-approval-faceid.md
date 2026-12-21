# Approving a specific action

I wanted to authorize exactly one scheduled action. The design pairs a passkey check on my device with a separate signature that ties my approval to the command I reviewed.

## Identity and scope

My phone checks the passkey locally. The server receives a WebAuthn assertion and verifies the challenge, origin, relying party and verification flags. Biometric data stays on the device.

A separate SSH key, held off the automation host, signs the action and a hash of its supporting evidence. The authorization expires, works once and gets checked again when the scheduler reads it. If the action changes, it needs fresh approval.

I made rejection simpler. Declining a request grants no authority, so I can stop it without completing the approval flow.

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
| Authorization factor | SSH signature from an off-host key |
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

I defined the risk tiers and separated device verification from permission to run a job. I retained approval authority, directed implementation and reviewed the tests. Claude Code and Codex contributed code and tests.

## Limits

- No physical-device Face ID acceptance has been performed.
- No completed owner-approved production run; the live request was still waiting on owner action in the dated deployment record.
- No independent security audit.
- Remaining risks are tracked privately and accepted by me; details withheld.
- The public package is a standalone extraction, not the running guard.

## Source

- [Signed Approval Gate](https://github.com/cjn119-ui/signed-approval-gate) — public extraction; its README states it is not the running production code.

## Where else this applies

For an internal admin tool, a reviewer could approve a single data export with a specific scope and expiration time. A later change to the export would need another review.
