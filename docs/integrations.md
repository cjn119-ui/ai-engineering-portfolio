# Integrations and automation

This inventory summarizes documented integration work and its evidence scope. Historical configuration or mocked adapter tests do not establish current account access or end-to-end operation.

| Integration | Status | Public-safe description | Evidence kind |
|---|---|---|---|
| Android speech and vision | implemented | Kotlin client, Python service, streamed replies, voice fallback and image routing. | [Client review and isolated service tests](case-studies/19-android-voice-assistant.md). |
| Custom MCP servers | historically operational | Scoped tools for retrieval and workflow support. | Fixed-tool implementation, tests, and dated operational records. |
| Messaging and notifications | historically operational | Messaging adapters supported owner-directed notifications and handoffs. | Dated records; current delivery health not checked. |
| Cloud storage | prototyped | Storage adapter explored for bounded project workflows. | Configuration and resource-load records. |
| Database adapter | tested | Bounded mirror adapter with failure-handling tests. | Adapter tests; no active persistent store is claimed. |
| Public feeds | implemented | Configured sources resolve links to public postings. | Dated source inventory; current freshness not checked. |
| Browser rendering | tested | Isolated browser rendering adapter for public pages. | Mocked adapter test. |

Career Intelligence supports human-approved preparation; it does not automatically submit applications. No granular job-search or application-activity details are included here.
