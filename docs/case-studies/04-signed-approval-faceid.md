# Risk-tiered approvals and scheduler authorization

## Problem addressed

Agent and scheduler workflows need approval controls proportional to the action’s authority. A biometric prompt, a WebAuthn assertion, and a cryptographic command authorization are distinct steps with different trust roles.

## Design requirements & constraints

- Use risk-tiered approval: authority-granting actions require passkey verification; deny/reject actions may be unsigned.
- Bind WebAuthn verification to its challenge, origin, relying-party ID, user-presence/user-verification flags, and public-key signature.
- Require an off-host owner SSH signature over the exact action and evidence hash; agents cannot approve their own work. Stored decisions are re-verified on every read and are single-use for the bound action.
- Keep biometric processing on the device; do not claim the server identifies a face or the biometric modality.
- Keep the public standalone package distinct from the deployed scheduler workflow.

## System architecture (Mermaid)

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

## My engineering contributions

I specified risk tiers, approval boundaries, and the distinction between device user verification and scheduler authority; directed and reviewed the implementation; and retained owner control over authorization. The project provenance record describes requirements, architecture, and test direction; it does not establish line-by-line authorship.

## AI-assisted implementation

AI-assisted implementation: Claude Code and Codex contributed implementation and tests under owner direction. Available records do not establish a reliable line-by-line split.

## Technologies & methodologies

WebAuthn passkeys; public-key assertions; SSH signatures; canonical challenges; single-use authorization and expiry checks; Python; SQLite ledger in the standalone package; pytest.

## Significant engineering decisions

- Face ID is a possible local authenticator user-verification method; the server verifies WebAuthn, not a face or a specific biometric modality.
- WebAuthn user verification gates the PWA action; a separate SSH signature authorizes the exact scheduler action.
- The run-now guard checks the signed job request and runtime conditions, then consumes one-time authorization before invocation.
- A public standalone extraction was kept distinct from the private deployed workflow.

## Security & reliability

The documented flow checks challenge binding, relying-party/origin values, signatures, expiry, and one-time use, and fails closed on invalid authorization. Approval counts only when a key held off the automation host signs the exact action and evidence hash; stored decisions are re-verified on every read. Residual risks are tracked privately; no independent security audit is claimed. End-to-end owner acceptance remained pending in the dated deployment record.

## Testing methodology

On Nov 30, 2026, a local suite using synthetic credentials and fakes recorded 42 passing PWA/WebAuthn/scheduler-adapter tests. A separate scheduler-guard suite recorded 28 tests completed successfully the same date. No physical-device Face ID interaction or full owner-approved production run was performed.

## Measurable outcomes (dated)

- On Nov 30, 2026, the PWA/WebAuthn/scheduler-adapter suite recorded 42 passed in 13.03 seconds using synthetic credentials and fakes.
- On Nov 30, 2026, the separate scheduler-guard suite recorded 28 tests completed successfully. These are separate suites and are not combined into a single total.

## Current implementation status

The private PWA and scheduler guard are **implemented**, **committed**, and **tested**; dated records say they were **deployed**. The live request awaited owner action, so end-to-end owner acceptance is not **operationally verified**. The public standalone package is **committed** and is not the deployed guard.

## Limitations

Known limits are documented and accepted by the owner; details are withheld. No independent audit, physical-device acceptance, or completed owner-approved production run is evidenced.

## Supporting public evidence

- [Signed Approval Gate](https://github.com/cjn119-ui/signed-approval-gate) — standalone public extraction; its README states it is not the running production code.

## Potential practical applications

The pattern can protect internal administrative actions and scheduler run-now controls by separating user verification, application assertion checks, and cryptographic authorization of the exact operation.
