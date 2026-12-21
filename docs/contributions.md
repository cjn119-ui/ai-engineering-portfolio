# My role in the work

## How to read attribution

I define the requirements and architecture, direct development, review changes and decide what to release. Claude Code and Codex wrote substantial portions of the code and tests.

Git author names and co-author trailers show account-level attribution signals. They do not prove who wrote each line. A test result may have been designed, generated, or executed by different people or agents; credit only what the evidence establishes.

## Evidence-based classification

| Work area | Evidence-backed classification | Owner contribution | AI-agent / other contribution | Boundary |
|---|---|---|---|---|
| OpenClaw custom engineering | AI-assisted implementation; architecture/design; operational oversight | Set requirements and safety boundaries, directed work, managed review and dated operational decisions | Many commits carry agent co-author trailers; some commits are agent-authored | Private fork. Commit identity is not line-level attribution; current service state was not checked. |
| Goal Director and autonomous engineering | AI-assisted implementation; architecture/design; testing methodology | Defined goal/acceptance semantics, failure handling, and approval constraints; reviewed results | Agent-assisted code, test and CI work is represented in repository history | Historical tests and one dated operational tick do not establish ongoing autonomy. |
| Signed approval and scheduler guard | AI-assisted implementation; security architecture; verification | Specified trust boundaries and signed authorization requirements; reviewed tests and deployment state | Commit records Claude co-authorship; evidence attributes implementation/deployment work to agents | Owner end-to-end acceptance remained pending; no independent security audit is claimed. |
| Agent Crucible | AI-assisted implementation; evaluation design | Set fixture boundaries, oracle review, held-out evaluation and interpretation | Agent-assisted harness, test execution and reporting | Pilot numbers describe finite fixtures, not general defect recall. |
| Persistent memory and MCP retrieval | AI-assisted implementation; architecture; operational oversight | Specified privacy, citations, allowlisting and owner-gated promotion; reviewed dated operations | Agent-assisted retrieval and integration code | Historical operational evidence; current service availability not checked. |
| Flagler Fishing | AI-assisted implementation; analytical contribution; product direction | Chose modeling questions, reviewed calibration limits, defined freshness and fallback requirements | AI-assisted code and workflow work appears in project history | Public deployment and successful workflow runs do not establish source freshness or forecast accuracy. |
| PDF pipeline | AI-assisted implementation (limited evidence) | Initial committed package is owner-attributed; broader direction is not established in scoped records | Initial commit contains an AI co-author trailer | One initial commit does not establish sustained ownership, full validation, or publisher acceptance. |
| June–August work | Architecture/design; AI-assisted implementation | Set product direction and selected architecture; reviewed dated repository evidence | AI agents contributed implementation across several repositories | Commit history establishes activity, not deployment or customer outcomes. |
| Upstream OpenClaw | Reporting, investigation, bounded verification | Reported issues and supplied diagnostics; recorded a reboot trace on another contributor’s fix build | Upstream fixes were authored by other contributors | No owner-authored upstream PR is evidenced. |
| OpenClaw fork PRs | Fork-local implementation and repository management | Directed and reviewed custom work | Fork PR inventory includes owner-account activity and extensive AI co-author metadata | Fork merges are not upstream changes; no per-line attribution. |
| Commercial/data products | AI-assisted implementation; product and analytical direction | Defined scenarios and product requirements; reviewed evidence and publication boundaries | Agent-maintained or co-authored implementation appears in available records | Buyer, revenue, and publisher outcomes are only stated where separately evidenced. |
| Android voice assistant | Architecture/design | Specified tap-to-interrupt, voice fallback and photo routing | AI-assisted Kotlin client, Python service and tests | Service tests covered simulated requests. Device timing was outside their scope. |
| Conversation evaluation | Testing methodology | Defined response and tool expectations and interpreted failures | AI-assisted Python runner and test definitions | One recorded run measured compliance with individual rules. |
| Script similarity | Analytical contribution | Defined the editorial comparison and review step | AI-assisted indexing and search implementation | Suggested matches require review. |

## Classification rules

- **AI-assisted implementation** requires evidence of code/artifact work with AI-agent contribution; it is not a claim of unaided coding.
- **Architecture/design** requires evidence of requirements, system boundaries, or design decisions.
- **Analytical contribution** requires evidence of evaluation choices or interpretation, with metric scope retained.
- **Testing methodology** describes test design and scope; it does not imply the owner personally wrote or executed every test.
- **Verification** is limited to the named check, date, and environment.
- **Operational oversight** describes evidenced deployment, rollback, scheduling, recovery, or acceptance decisions; historical records do not imply present health.

The [skills matrix](skills-matrix.md) applies these rules by capability. The [methodology](methodology.md) defines the status vocabulary and quantitative-claim rules.
