# Capability coverage matrix

Each category row summarizes a portfolio area. Capability rows map capability groups to documentation locations. Status labels follow the portfolio vocabulary; a case-study link is a public summary, not proof beyond the stated note. **Not documented** identifies an explicit evidence gap.

## Original categories

| ID | Category | Doc location | Status label | Note |
|---|---|---|---|---|
| A | OpenClaw multi-agent | [OpenClaw multi-agent](case-studies/01-openclaw-architecture.md) | committed | Fork-local orchestration and child handling; present operation not checked. |
| B | Goal Director | [Goal Director](case-studies/02-goal-director.md) | historically operational | One Oct 20 tick is historical evidence, not recurring operation. |
| C | Autonomous Engineering | [Autonomous Engineering](case-studies/03-autonomous-engineering.md) | tested | Approval-gated repair proposals; no autonomous production remediation demonstrated. |
| D | Face ID | [Face ID](case-studies/04-signed-approval-faceid.md) | tested | WebAuthn user verification and SSH authorization are distinct. |
| E | Crucible | [Crucible](case-studies/05-agent-crucible.md) | tested | Finite pilot results; no general defect-recall claim. |
| F | Memory | [Memory](case-studies/06-persistent-memory.md) | historically operational | Lexical retrieval and privacy boundaries; current service not checked. |
| G | Routing | [Routing](case-studies/07-model-routing-context.md) | tested | Historical provider trials; current route not checked. |
| H | Context | [Context](case-studies/07-model-routing-context.md) | tested | Dated measurements include a rolled-back compaction trial. |
| I | Infrastructure | [Infrastructure](case-studies/08-distributed-infrastructure.md) | tested | Nov 25 scratch restore only; current topology and backup health not checked. |
| J | Reliability | [Reliability](case-studies/09-reliability-incidents.md) | reported | Upstream reports and bounded incident evidence. |
| K | Career | [Career](case-studies/10-career-intelligence.md) | tested | Public scoring project and private workflows; no personal records. |
| L | Flagler | [Flagler](case-studies/11-flagler-fishing.md) | deployed | Public PWA is deployed; workflow success does not establish freshness. |
| M | Trawl | [Trawl](case-studies/12-data-extraction-leadforge-cash-radar.md) | committed | Committed extraction code; current collection not verified. |
| N | LeadForge | [LeadForge](case-studies/12-data-extraction-leadforge-cash-radar.md) | tested | Historical mocked tests; current activity not evidenced. |
| O | Cash Task Radar | [Cash Task Radar](case-studies/12-data-extraction-leadforge-cash-radar.md) | paused | Paused research prototype. |
| P | PDF Book | [PDF Book](case-studies/13-pdf-pipeline-and-publishing.md) | committed | Committed package; test and publisher acceptance limits remain. |
| Q | TRO/commercial | [TRO/commercial](case-studies/14-commercial-products.md) | implemented | Mixed implementation and owner-reported publication evidence. |
| R | GitHub engineering | [GitHub engineering](case-studies/15-github-engineering.md) | committed | Private fork work kept distinct from public repository activity. |
| S | Upstream | [Upstream](open-source.md) | reported | Reports, reproductions, and contributor fixes separately attributed. |
| T | Additional | [Additional](skills-matrix.md) | implemented | Additional capability summaries; gaps remain explicit. |

## Individual capabilities

| Capability | Doc location | Status label | Note |
|---|---|---|---|
| Voice and photo input | [Android assistant](case-studies/19-android-voice-assistant.md) | implemented | Three isolated Python tests passed on Dec 21, 2026. The Android playback path was reviewed in code. |
| Conversational AI evaluation | [Evaluation](case-studies/20-conversation-evaluation.md) | tested | 84 checks, 47 turns and 31 scenarios in the Dec 16, 2026 run. |
| Semantic search | [Script similarity](case-studies/16-june-august-work.md) | implemented | 868 passages from 173 documents. An editor decides which matches matter. |
| Chief + specialist agents | [Case study](case-studies/01-openclaw-architecture.md) | implemented | Chief and specialist orchestration is described; current operation was not checked. |
| Native Codex child delivery | [Case study](case-studies/01-openclaw-architecture.md) | historically operational | One isolated Nov 16 run recorded child hooks, one completion wake-up, and parent resumption; separate Nov 18 run recorded parent result retrieval. General exactly-once delivery is not established. |
| Task continuity / recovery | [Case study](case-studies/02-goal-director.md) | implemented | Leases, retry and recovery are covered across the linked cases. |
| WebAuthn / platform auth | [Case study](case-studies/04-signed-approval-faceid.md) | tested | WebAuthn user verification is distinct from identity and SSH authorization. |
| Risk-based approvals | [Case study](case-studies/04-signed-approval-faceid.md) | implemented | Risk gates are covered, but the tier design is not separately detailed. |
| Secure scheduler run-now | [Case study](case-studies/04-signed-approval-faceid.md) | deployed | End-to-end owner acceptance remained pending. |
| Fuzz / mutation / adversarial | [Case study](case-studies/05-agent-crucible.md) | tested | Historical pilot; finite fixtures do not establish general defect recall. |
| MCP servers / custom integrations | [Case study](case-studies/06-persistent-memory.md) | implemented | Integrations described; current availability not checked. |
| Cross-device sync | [Case study](case-studies/06-persistent-memory.md) | historically operational | Dated sync evidence; current live sync not checked. |
| Memory dreaming + verified promotion | [Case study](case-studies/06-persistent-memory.md) | historically operational | Dreaming and evidence-gated promotion have implementation/test and historical scheduled-run evidence; latest recorded promotion job was skipped Nov 29, 2026. |
| Gemini structured decision provider | [Case study](case-studies/07-model-routing-context.md) | prototyped | Experimental provider was removed after a failure-heavy trial. |
| Ollama local inference | [Case study](case-studies/07-model-routing-context.md) | tested | Historical benchmark only; not promoted to production routing. |
| Token optimization / inference benchmarks | [Case study](case-studies/07-model-routing-context.md) | tested | Dated experiments; no production performance claim. |
| System Gardener | [Case study](case-studies/08-distributed-infrastructure.md) | prototyped | Approval was pending; end-to-end action was not accepted. |
| Backup / recovery | [Case study](case-studies/08-distributed-infrastructure.md) | tested | Nov 25, 2026 scratch restore only; not a current infrastructure check. |
| Slack & Telegram integrations | [Case study](case-studies/08-distributed-infrastructure.md) | historically operational | Selected dated use is evidenced; broad current integration health was not checked. |
| Job Scoring Engine | [Case study](case-studies/10-career-intelligence.md) | committed | PR #1 (README and CI workflow) merged; engine history is not PR-evidenced. |
| Statistical modeling | [Case study](case-studies/11-flagler-fishing.md) | tested | Historical NOAA-derived evaluation; metrics are species- and sample-specific. |
| Trawl | [Case study](case-studies/12-data-extraction-leadforge-cash-radar.md) | committed | Code is committed; current collection was not verified. |
| LeadForge | [Case study](case-studies/12-data-extraction-leadforge-cash-radar.md) | tested | Historical mocked suite; deployment and current activity are not evidenced. |
| Cash Task Radar | [Case study](case-studies/12-data-extraction-leadforge-cash-radar.md) | paused | Paused; no active collection is claimed. |
| Lobster deterministic workflows | [Case study](case-studies/17-deterministic-workflows-lobster.md) | tested | Workflow/reporting components tested in parts; foundation shadow acceptance pending and no production promotion established. |
| Integration inventory | [Integrations](integrations.md) | implemented | Public-safe summary distinguishes historical records, mocked tests, configuration, and unverified live access. |
| TRO Intelligence | [Case study](case-studies/14-commercial-products.md) | implemented | Commercial tracker/product evidence is summarized; artifacts are not linked. |
| Digital products | [Case study](case-studies/13-pdf-pipeline-and-publishing.md) | implemented | PDF and workbook artifacts; customer or publisher acceptance is not evidenced. |
| PWAs | [Case study](case-studies/11-flagler-fishing.md) | deployed | Web deployment is evidenced; workflow results do not establish source-data freshness. |
| Mobile (Capacitor / iOS) | [Case study](case-studies/11-flagler-fishing.md) | implemented | Simulator/native work is evidenced; App Store or TestFlight distribution is not. |
| ghx CLI | [Case study](case-studies/15-github-engineering.md) | committed | Tooling is private; no public source link is offered. |
| GitHub Actions / CI | [Case study](case-studies/15-github-engineering.md) | tested | Evidence is scoped to named workflow runs and revisions. |
| Upstream investigations | [Case study](case-studies/09-reliability-incidents.md) | reported | Reports, reproductions, diagnostics, and other contributors’ fixes are separated in open-source.md. |
| June–August activity | [Case study](case-studies/16-june-august-work.md) | committed | Selected repository history, Jul 26–Aug 28; operation not established. |

## Coverage limits

A documentation link does not imply current operation. Status is limited to the date and scope in the linked case. Cash Task Radar is a paused research prototype. Supabase remains a tested prototype adapter without a verified production integration. Browser rendering adapter tests are mocked; end-to-end application execution is not verified.
