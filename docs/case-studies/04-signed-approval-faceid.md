# Signed approval gate: passkey UX and cryptographic authorization

## Problem

Agent and scheduler workflows can request consequential actions. A visible approval interaction is useful, but an approval must also be bound cryptographically to the exact action and protected against tampering, expiration, and replay.

## Why it mattered

A biometric prompt by itself does not prove that a server verified the person’s face, nor does it authorize a specific command. The design separates local device user verification from server-side public-key assertion verification and from a separate owner signature used by the scheduler guard.

## Requirements & constraints

- Bind authorization to the exact action or job request.
- Reject missing, invalid, changed, expired, or replayed authorization.
- Keep the biometric local to the device authenticator.
- Verify a WebAuthn assertion at the application/server boundary.
- For scheduler execution, require a separate owner SSH signature over the exact authorization challenge.
- Keep the public standalone repository distinct from production scheduler code.

## Architecture

```mermaid
sequenceDiagram
    participant Owner
    participant Device as Device authenticator
    participant PWA as Approval PWA
    participant Guard as Scheduler guard
    participant Scheduler
    Owner->>PWA: Review exact request
    PWA->>Device: WebAuthn challenge
    Device-->>PWA: Signed assertion after local verification
    PWA->>PWA: Verify challenge, origin, RP ID, flags, signature
    PWA->>Owner: Request separate SSH authorization
    Owner-->>PWA: Sign exact one-run challenge
    PWA->>Guard: Signed authorization
    Guard->>Guard: Verify signature, expiry, nonce, job and state
    Guard->>Scheduler: Run if all checks pass
```

## Implementation

The private OpenClaw Approvals PWA uses WebAuthn passkeys for authority-granting actions. The server verifies the challenge, origin, relying-party ID, user-presence and user-verification flags, and public-key assertion. The biometric itself is not sent to or verified by the server; the server cannot infer whether Face ID or another platform-supported user-verification method unlocked the authenticator.

For scheduler run-now, passkey verification gates the PWA action. A separate owner SSH key signs a challenge bound to the action, job, command hash, nonce, and expiry. The guard verifies the signature and runtime conditions, consumes a nonce before invoking the job, and fails closed when authorization is absent or invalid.

The public `signed-approval-gate` repository is a standalone extraction and rewrite. Its README says it is not the running production code. It demonstrates a related high-level decision-integrity design; it must not be presented as identical to the private scheduler guard.

## My contributions

I designed and specified the approval boundaries and directed Claude Code and Codex in building the implementation. The public repository’s provenance statement says I wrote requirements, architecture, and tests and directed the agents to write code. This is a project provenance statement, not independently verified line-level authorship.

## AI agent contributions

Claude Code and Codex substantially assisted with implementation and tests. The evidence does not provide a dependable line-by-line attribution split.

## Technologies

WebAuthn; passkeys; SSH signatures; canonical authorization challenges; nonces and expiry; Python; SQLite ledger in the standalone public project; pytest.

## Key decisions

- Treat device biometric/passkey unlock as a local authenticator step, not server-side face recognition.
- Verify a WebAuthn public-key assertion at the server.
- Use a distinct owner SSH signature for scheduler authorization.
- Bind the signature to the specific action and consume one-time authorization before execution.
- Publish a standalone implementation with a clear boundary from the production system.

## Security & reliability

The private implementation checks challenge binding, origin, relying-party ID, signatures, user-verification flags, expiry, and nonce use. Targeted local suites passed for WebAuthn/PWA behavior and scheduler guard behavior using synthetic credentials and fakes. No physical-device Face ID test was performed. Residual risks remain in the live approval flow and are tracked privately; no independent audit is claimed and end-to-end owner acceptance is pending.

## Testing & evaluation

- **tested:** 42 targeted PWA/WebAuthn/scheduler-adapter tests passed using synthetic credentials and fakes.
- **tested:** 28 scheduler-guard tests completed successfully, including tampering, expiry, principal mismatch, replay, ownership, and fail-closed cases.
- The standalone public package’s tests are described in its README; no public test run was performed as part of this evidence audit.
- No physical authenticator interaction or full owner-approved production run was completed in the cited evidence.

## Verified results

- **implemented / committed:** the private PWA and scheduler guard are present in the private OpenClaw repository.
- **deployed:** the guard and PWA were recorded as deployed in dated current-state notes; a live request was awaiting owner action, so end-to-end owner acceptance was not established.
- **tested:** targeted local suites passed with synthetic/fake credentials.
- **committed:** the standalone public repository exists and contains the documented design; its README states it is not the running code.

## Failed experiments & lessons

A pending live approval request did not establish owner acceptance or a completed run. The design distinguishes what the test suite covers from what remains operationally unverified. Residual risks remain in the live approval flow and are tracked privately; no independent audit is claimed and end-to-end owner acceptance is pending.

## Current status

The private passkey and signed scheduler workflow is **implemented**, **committed**, **tested**, and recorded as **deployed**. Full owner acceptance and live end-to-end operation are not evidenced. The standalone public gate is **committed** and public, but is not the deployed scheduler guard.

## Limitations & future work

No device-specific proof identifies Face ID as the authenticator’s user-verification method. No production e2e acceptance or independent audit is evidenced. Keep the public package’s scope and deployment status explicit.

## Competencies demonstrated

Human-in-the-loop system design; cryptographic authorization boundaries; WebAuthn threat modeling; replay and tamper controls; test interpretation; safe public/private artifact separation; AI-assisted implementation direction.

## Public evidence

- [cjn119-ui/signed-approval-gate](https://github.com/cjn119-ui/signed-approval-gate) — public standalone extraction and rewrite; README states it is not the running production code.
