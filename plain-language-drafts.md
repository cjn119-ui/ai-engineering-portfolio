# Plain-language drafts

Working file, not published by the build. The index rows and the case-study
openings here were applied to the site on 30 Nov 2026. The glossary and the
body-prose tier were not; they are kept as the record of what was considered.

## The approach I recommend

Three tiers, rather than simplifying everything:

1. **Index and the first paragraph of each case study** — zero jargon. This is what a recruiter reads in the first twenty seconds, and it decides whether they keep going.
2. **Body prose** — plain, with each technical term glossed on first use.
3. **Spec and evidence tables** — leave technical. These are what a hiring engineer checks, and stripping the precision out of them removes the credibility that makes the rest worth reading.

The risk of flattening everything is real. "374 of 4,000 generated cases" is a specific, checkable claim. "Lots of hidden problems" is not, and the person who can actually approve a hire will notice the difference.

---

## Index rows

### Masthead

Current: I build agent systems and the controls that keep them honest.

Option A: I build AI systems, and the controls that stop them doing something stupid.
Option B: I build AI systems that have to ask permission.
Option C: I build AI systems and the safeguards that keep them honest.

### 1. Signed approval gate

Current title: Signed approval gate
Plainer: Making AI ask permission

Current: Two keys, not one. A passkey proves I decided; an SSH key my agents cannot reach proves which exact command I decided on.

Rewrite: Two separate approvals, not one. The first proves I personally said yes. The second is signed by a key my AI agents cannot reach, and it proves exactly what I said yes to. If either is missing, nothing runs.

### 2. Agent Crucible

Current title: Agent Crucible
Plainer: Testing whether AI fixes actually work

Current: A fix passed every test I could see. I generated 4,000 more cases and it failed 374 of them. AI review had found nothing.

Rewrite: An AI wrote a fix and it passed every test I had. So I checked it against a known-good version across 4,000 generated cases. It failed 374 of them. An AI review of the same code had found nothing wrong.

### 3. Career Intelligence

Current title: Career Intelligence
Plainer: Sorting 17,000 job postings

Current: Scores job postings against recorded reasoning, so every ranking can be argued with. It submits nothing; I approve each one.

Rewrite: Ranks job postings and writes down why it ranked each one, so I can disagree with it. It never applies to anything. Every application waits for me.

### 4. Flagler Fishing Report

Current title: Flagler Fishing Report (keep, it is a product name)

Current: NOAA, NWS and buoy feeds become a go / maybe / skip call every 30 minutes. Bad data is dropped rather than published.

Rewrite: Public weather, tide and ocean data turned into a go / maybe / skip call for local anglers, updated every 30 minutes. If the incoming data looks wrong, the last good report stays up instead.

### 5. The model route I retired

Current title: The model route I retired
Plainer: The AI service I switched off

Current: Seven days of runs logged 73 failures against 10 successes, so I pulled the route. Most of that project is things I turned off.

Rewrite: I tested one AI provider for a week. It failed 73 times out of 83. I stopped sending work to it. Most of that project is things I measured and then switched off.

---

## Case study openings

### 01 OpenClaw orchestration

Plainer title: A team of AI agents that cannot mark their own work done

Current: Eleven agents across twenty-odd workflows, with one rule doing most of the work: a task is not done because an agent says it is done. It is done when it returns evidence from the current cycle.

Rewrite: I run eleven AI agents across twenty-odd workflows. One rule does most of the work: an agent saying "done" counts for nothing. A task is finished only when it brings back proof from the current round of work.

### 02 Goal Director

Plainer title: A goal tracker that will not take an AI's word for it

Current: Agents are good at reporting progress. The Goal Director does not accept those reports. A goal is complete when the target metric holds on two consecutive observations, and it reopens if later evidence regresses.

Rewrite: AI agents are quick to report progress, and I do not trust those reports. A goal here counts as complete only when the number it is measured by holds up on two checks in a row. If later evidence shows it slipping, the goal reopens on its own.

### 03 Controlled engineering repair

Plainer title: Automatic bug fixing that waits until a problem is real

Current: Monitoring that cannot tell a flaky test from a real defect will cheerfully generate patches for problems that do not exist. So nothing here starts repairing until the same failure identity has reproduced, and environment failures are classified out before they can trigger anything.

Rewrite: Automated checks fail for boring reasons all the time: a slow network, a machine out of disk space. Treat every failure as a real bug and you end up fixing things that were never broken. So nothing here starts a repair until the same failure has happened twice, and failures caused by the environment are ruled out before they can trigger anything.

### 04 Signed approval gate

Current: An agent that can approve its own risky action has not been approved by anyone. So the approval here is split in two: a passkey proves the owner decided, and a separate SSH key, held off the automation host where no agent can reach it, signs the exact command that was decided on. Both have to hold, or nothing runs.

Rewrite: If software can approve its own risky actions, then nobody has really approved them. So approval here takes two separate keys. The first proves I personally said yes. The second lives on a device my AI agents cannot reach, and it signs the exact command I agreed to. If either one is missing or does not match, nothing runs.

### 05 Agent Crucible

Current: A model-proposed fix passed every test I could see. I kept a reference implementation hidden from the agent that wrote the fix, generated 4,000 seeded cases against it, and 374 of them came back wrong. The visible tests had been satisfied the whole time.

Rewrite: An AI wrote a fix. It passed every test I had. Then I checked it against a known-good version the AI had never seen, across 4,000 generated cases, and 374 came back wrong. The tests I could see had been green the entire time.

### 06 Memory with provenance

Plainer title: A project memory that shows where every fact came from

Current: Durable project knowledge is only useful if you can tell a current record from one that was corrected, withdrawn, or merely proposed. This system keeps reviewed Markdown as the source of truth and treats everything else, including the search index, as a derived view.

Rewrite: A saved note is only useful if you can tell whether it still holds, or has since been corrected, withdrawn, or was only ever a suggestion. The reviewed notes are the official record here. Everything else, including the search index, is a copy that points back to them.

### 07 Model routing

Current: Most of this case study is things I turned off. A seven-day trial of Gemini decision assistance logged 73 failures against 10 successes, so the route came out.

Rewrite: Most of this project is things I turned off. I gave one AI provider a week of real work. It failed 73 times and succeeded 10, so I stopped sending work to it.

### 08 Infrastructure and recovery

Plainer title: Backups I tested by actually restoring them

Current: Agent workloads, scheduling and recall data spread across a primary host, a paired client and a recall node. Pairing makes people assume failover. There is none here, and the design does not pretend otherwise.

Rewrite: My AI agents, their schedules and their stored memory run across three machines. Linking two machines makes people assume the second takes over if the first fails. It does not here, and I have not built that.

### 09 Reliability incidents

Plainer title: When a system says it recovered but has not

Current: Startup loops, state rollback defects, long-context failures, worker leaks, failed scheduled jobs. The recurring lesson across all of them is that a completion signal and an actual recovery are different things, and systems are happy to give you the first without the second.

Rewrite: A program that kept dying as it started. A database that quietly undid its own changes. A conversation file too large to process. The same lesson came back each time: a system will tell you it has finished long before it has actually recovered, and I learned not to accept the first as proof of the second.

### 12 Data extraction and LeadForge

Plainer title: Collecting sales leads, and stopping when they did not check out

Current: Collection volume is not evidence. Trawl discovers, fetches, extracts and parses; verification and classification happen separately; and what survives both goes to review.

Rewrite: Collecting a lot of web data does not prove you found anything useful. One tool gathers and reads the pages. A separate step checks and sorts what it found, and only what survives both goes to review. Keeping those apart is what stops a big pile of scraped rows being presented as a pile of leads.

### 14 Compliance and training products

Plainer title: Spreadsheet tools for HR teams, with the limits written down

Current: Spreadsheet products for HR workflows: an employee compliance tracker, an onboarding and offboarding tracker, a PTO calculation suite, and an offline Instagram post composer. Practical things, built to be used by someone who is not me.

Rewrite: Four tools built for other people to use: a spreadsheet that tracks employee compliance, one for onboarding and offboarding, a set that works out paid time off, and an offline composer for Instagram posts. This page also says where each one stops working, because a buyer should know that first.

### 15 GitHub engineering

Plainer title: Whose code is whose

Current: Work spread across a private fork, public projects and upstream repositories, and the thing that mattered most was keeping straight which was which.

Rewrite: My code lives in three places: a private copy of someone else's project, a few public projects of my own, and the original projects themselves. In a portfolio it is easy to let work on a private copy sound like work accepted into the original. Those are different claims and I keep them apart.

### 16 June to August 2026

Current: Earlier work, before the agent systems. Product tooling, audience learning, analytics and publishing workflows for Reality Offset, eventually split into separate intelligence and content repositories.

Rewrite: Earlier work, before the AI agent systems. Software for a product business called Reality Offset: tools for making products, learning about its audience, tracking what sold, and publishing content. I later split the code into two parts, one for the learning side and one for content.

### 17 Lobster workflows

Plainer title: Workflows where a fixed check, not an AI, decides what happens next

Current: A workflow you cannot read is a workflow you cannot audit. Lobster definitions declare the step order in a file; bounded scripts and tools do the actual work. Each step produces a typed run and evidence envelope, and a deterministic evaluator, not a model, decides whether that evidence clears the gate.

Rewrite: If you cannot read a workflow, you cannot check it. A plain file lists the steps in order, and small limited scripts do the work. Each step leaves a record of what it did and what it produced. A fixed set of rules then decides whether that is good enough to continue. An AI does not make that call.

---

## Glossary, for first use inline or as tooltips

- Passkey: the fingerprint or face unlock on a phone, used instead of a password.
- SSH key: a secret file used to prove identity, like a physical key.
- Agent: a program that carries out a task on its own, using AI to decide the steps.
- Chief agent: the lead AI that hands out tasks and gathers the results.
- Child session: a smaller task the lead agent starts and waits on.
- Fuzzing: throwing thousands of generated inputs at code to find cases a human would not think to test.
- Mutation testing: breaking the code on purpose to check the tests notice.
- Oracle or reference implementation: a known-good version used as the answer key.
- Flaky test: a check that sometimes fails for no real reason.
- Sandbox: a sealed workspace, so a mistake cannot reach anything real.
- Fail closed: when something needed is missing, stop rather than carry on with less protection.
- Rollback: undoing a change to return to the last working state.
- Fork: a personal copy of someone else's project.
- Upstream: the original project a copy came from.
- Pull request: a proposed code change that someone reviews before it is accepted.
- CI: automatic checks that run on every code change.
- Repository: a project folder that stores code with its full history.
- Hindcast: testing a forecasting method against weather that already happened.
- Brier score and AUC: standard measures of how well a prediction performed.
- Provenance: a record of where a piece of information came from.
- Lexical search: matching the words typed rather than the meaning, so it can miss rephrasing.
- Failover: a backup that automatically takes over when the main system fails.
- Deterministic: gives the same answer every time, with no AI judgement involved.

---

## What I would not change

- The numbers in the evidence tables, and their scope columns.
- Status words such as paused, pending, not operationally verified.
- "I did not author the upstream fix" and similar attribution limits.
- The authorship line in the footer.
- Product names used as proper nouns: Flagler Fishing Report, LeadForge, Trawl, Lobster.
