# Running AI agents across three machines

My AI agents need a program that is always listening and always running scheduled work. A laptop that closes at night cannot do that, so the always-on part lives on a rented cloud machine. It is rented, and it is the machine I control least, so I keep my main model credential off it as a precaution. Anything that needs that model has to happen on hardware I control directly. The work is split by what each machine is allowed to hold, not by how fast it is.

## What runs where

As of 1 Dec 2026 the configuration listed 11 agents and 29 scheduled jobs, all of them registered on the gateway, which is where agents and schedules live. The other two machines run no agents and no scheduled agent jobs.

The gateway runs on an ARM Linux VM in Oracle Cloud, as a system service. It is the one piece that has to stay up. I checked it as a running service in the 20 Nov 2026 audit. That is the most recent reading I hold, and I do not make current-state claims about a host I have not just checked.

An Apple M2 Mac is the engineering and local-inference node. It is a paired node, not the runtime. It serves the models the cloud machine cannot.

A repurposed x86 Linux worker is the search and archive node. It makes no model calls by design. It exists to hold data and answer questions about it.

The split follows what each machine is allowed to hold. The two jobs that do not need to be always-on, local inference and search, sit on hardware that was already in the house rather than on a second rented box.

<figure class="diagram-figure" role="region" aria-label="Scrollable architecture diagram" tabindex="0">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 470" width="100%" height="auto" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="arch-title arch-desc" font-family="var(--mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace)">
  <title id="arch-title">Architecture: three owned machines, one external provider box, one approval gate</title>
  <desc id="arch-desc">A rented cloud VM on ARM Linux sits at the center, running the gateway, the scheduler and 11 agents. A Mac reaches it over an SSH tunnel and sends inference back over a reverse tunnel, because the cloud node deliberately holds no Anthropic credential. A repurposed x86 Linux worker pulls an index from the cloud VM every five minutes and returns search results without making any model calls. The cloud VM makes routed calls with ordered fallback to model providers, which sit outside the boundary of machines the owner operates, and an owner approval box gates the scheduler with a signed approval bound to one run.</desc>
  <defs>
    <marker id="arch-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
      <path d="M0 0L10 5L0 10z" fill="var(--draw,#2b2b28)"/>
    </marker>
    <marker id="arch-ac" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
      <path d="M0 0L10 5L0 10z" fill="var(--accent,#0f6b47)"/>
    </marker>
  </defs>

  <!-- owned-hardware boundary -->
  <rect x="12" y="92" width="636" height="366" fill="none" stroke="var(--faint,#8a8a80)" stroke-width="1" stroke-dasharray="5 4"/>
  <text x="24" y="112" font-size="11" fill="var(--faint,#8a8a80)">machines I operate (the cloud VM is rented)</text>

  <!-- Owner approval -->
  <rect x="370" y="14" width="240" height="54" fill="var(--paper,#fcfcfa)" stroke="var(--ink,#121210)" stroke-width="1.5"/>
  <text x="386" y="37" font-size="13" fill="var(--ink,#121210)">Owner approval</text>
  <text x="386" y="55" font-size="11" fill="var(--mid,#4e4e47)">passkey + separately signed key</text>

  <!-- Mac -->
  <rect x="24" y="180" width="140" height="150" fill="var(--paper,#fcfcfa)" stroke="var(--draw,#2b2b28)" stroke-width="1.25"/>
  <text x="36" y="202" font-size="13" fill="var(--ink,#121210)">Mac / Apple M2</text>
  <text x="36" y="240" font-size="11" fill="var(--mid,#4e4e47)">engineering node,</text>
  <text x="36" y="254" font-size="11" fill="var(--mid,#4e4e47)">local inference</text>

  <!-- Cloud VM -->
  <rect x="300" y="170" width="230" height="170" fill="var(--paper,#fcfcfa)" stroke="var(--ink,#121210)" stroke-width="2"/>
  <text x="316" y="192" font-size="13" fill="var(--ink,#121210)">Cloud VM / ARM Linux</text>
  <text x="316" y="208" font-size="11" fill="var(--mid,#4e4e47)">gateway, 11 agents</text>
  <rect x="312" y="224" width="206" height="32" fill="none" stroke="var(--ink,#121210)" stroke-width="1"/>
  <text x="324" y="244" font-size="13" fill="var(--ink,#121210)">scheduler</text>
  <line x1="308" y1="224" x2="522" y2="224" stroke="var(--ink,#121210)" stroke-width="3.5"/>
  <rect x="312" y="274" width="206" height="52" fill="var(--accent-soft,#edf5f0)" stroke="var(--accent,#0f6b47)" stroke-width="1"/>
  <text x="322" y="294" font-size="13" fill="var(--ink,#121210)">no Anthropic credential</text>
  <text x="322" y="313" font-size="11" fill="var(--accent,#0f6b47)">hence the reverse tunnel</text>

  <!-- Linux node -->
  <rect x="244" y="392" width="342" height="52" fill="var(--paper,#fcfcfa)" stroke="var(--draw,#2b2b28)" stroke-width="1.25"/>
  <text x="260" y="414" font-size="13" fill="var(--ink,#121210)">Linux worker / repurposed x86</text>
  <text x="260" y="431" font-size="11" fill="var(--mid,#4e4e47)">search and archive, no model calls</text>

  <!-- Model providers (outside) -->
  <rect x="706" y="190" width="140" height="140" fill="var(--paper,#fcfcfa)" stroke="var(--draw,#2b2b28)" stroke-width="1.25"/>
  <text x="718" y="212" font-size="13" fill="var(--ink,#121210)">Model providers</text>
  <text x="718" y="260" font-size="11" fill="var(--mid,#4e4e47)">several hosted,</text>
  <text x="718" y="274" font-size="11" fill="var(--mid,#4e4e47)">plus a local one</text>
  <text x="718" y="318" font-size="11" fill="var(--faint,#8a8a80)">external</text>

  <!-- flows -->
  <line x1="490" y1="68" x2="490" y2="222" stroke="var(--ink,#121210)" stroke-width="1.5" marker-end="url(#arch-ah)"/>
  <text x="480" y="134" font-size="11" text-anchor="end" fill="var(--ink,#121210)">signed, one run,</text>
  <text x="480" y="148" font-size="11" text-anchor="end" fill="var(--ink,#121210)">expires</text>

  <line x1="164" y1="225" x2="299" y2="225" stroke="var(--accent,#0f6b47)" stroke-width="2" marker-end="url(#arch-ac)"/>
  <text x="232" y="215" font-size="11" text-anchor="middle" fill="var(--accent,#0f6b47)">SSH tunnel</text>

  <line x1="312" y1="300" x2="165" y2="300" stroke="var(--accent,#0f6b47)" stroke-width="2" marker-end="url(#arch-ac)"/>
  <text x="232" y="276" font-size="11" text-anchor="middle" fill="var(--accent,#0f6b47)">reverse tunnel:</text>
  <text x="232" y="290" font-size="11" text-anchor="middle" fill="var(--accent,#0f6b47)">the model it cannot call</text>

  <line x1="530" y1="260" x2="705" y2="260" stroke="var(--draw,#2b2b28)" stroke-width="1.5" marker-end="url(#arch-ah)"/>
  <text x="538" y="240" font-size="11" fill="var(--ink,#121210)">routed calls,</text>
  <text x="538" y="254" font-size="11" fill="var(--ink,#121210)">ordered fallback</text>

  <line x1="360" y1="391" x2="360" y2="340" stroke="var(--draw,#2b2b28)" stroke-width="1.5" marker-end="url(#arch-ah)"/>
  <text x="350" y="362" font-size="11" text-anchor="end" fill="var(--ink,#121210)">pulls index,</text>
  <text x="350" y="376" font-size="11" text-anchor="end" fill="var(--ink,#121210)">every 5 min</text>

  <line x1="470" y1="392" x2="470" y2="341" stroke="var(--draw,#2b2b28)" stroke-width="1.5" marker-end="url(#arch-ah)"/>
  <text x="480" y="362" font-size="11" fill="var(--ink,#121210)">search results,</text>
  <text x="480" y="376" font-size="11" fill="var(--ink,#121210)">no model calls</text>
</svg>
<figcaption class="diagram-note">Logical architecture. Hosts, addresses, ports and paths are omitted deliberately. Illustrative, not a captured trace.</figcaption>
</figure>

## How the machines reach each other

The Mac reaches the gateway over SSH tunnels, with a strict host-key policy. Five tunnel jobs were configured on the Mac when I read it on 1 Dec 2026. A reverse tunnel goes the other way: it publishes Mac-hosted inference back to the cloud gateway. As of 30 Nov 2026 that tunnel was configured as the route for those calls.

A probe of the Mac node was scheduled on the cloud side every five minutes, recorded on 19 Nov 2026. That shows the schedule exists. It is not a measurement of how often the node answered.

On 19 Oct 2026 a tunnel link broke. The cause was not the network. A default connection mode in the Mac app had flipped it to local. I traced it to a client default instead of accepting a dropped tunnel as the answer. The lesson: a link that fails may have been reconfigured, so check settings before blaming the wire.

## Why there is no failover

On 9 Oct 2026 I found that a second gateway running on the same messaging token caused polling conflicts and duplicate scheduled sends. Two pollers on one token fight each other.

On 21 Oct 2026 I decided there would be no automatic failover until a standby has its own token and its own runbook. That was the rule as of that date.

This is a capability I chose not to build, and the reason is on this page rather than the constraint, which is stated in [the orchestration page](01-openclaw-architecture.md) and [the recovery page](08-distributed-infrastructure.md). A duplicate poller is a class of bug that is miserable to diagnose and trivial to prevent by not having two.

## When the credential boundary moved the architecture

Problem. The cloud node holds no Anthropic key by design. The utility tier, which handles small background calls, therefore could not call that model from the cloud. I routed it to a bridge hosted on the Mac, over a reverse tunnel.

Then, in the window checked on 30 Nov 2026, 17 of 17 utility calls failed authorization.

Investigation. Only one agent failed: the system agent that owns utility calls. It carried a stale auth profile. The other ten agents had the valid one.

Decision. Remove the stale profile. That meant taking the gateway offline for about three minutes.

Partial verification. On 1 Dec 2026, after the restart, a direct model run succeeded for all 11 agents. That exercises the credential, not the utility path.

Still open. Two sampled bridge calls took 20.0 s and 30.9 s, against about 4 s for the same prompts run directly on the Mac. Two observations are not a distribution, and the gap is undiagnosed. No utility call has been logged succeeding through the bridge since the fix, because successes are not logged. The stale profile is gone and the authorization error stopped. The utility path itself is unconfirmed, and that sentence stays in.

## Memory pressure, bounded rather than wished away

Between 26 Sep 2026 and 10 Oct 2026 a plugin leaked memory on the Mac, which was the runtime at the time. Captured sizes ranged from 9.2 to 12.4 GB, and each gateway start wrote about 7 GB to disk.

I did not fix the leak. I put a guard around it. The memory watchdog restarts the gateway only when memory crosses a threshold, and then holds a 30-minute cooldown so it cannot restart in a loop. I added a trigger for lock contention on 27 Sep 2026. The job was recorded as loaded and running on 28 Sep 2026. No firing is recorded in the evidence I hold. So this is a guard I installed, not a guard I have watched catch anything, and I draw that line myself rather than let a reader draw it for me.

A local mitigation patch for the vendor plugin was prepared and hash-checked, together with an apply and a rollback script. As of 27 Sep 2026 none of them had been run. I did not author or submit anything upstream.

On the cloud side, the 9 Oct 2026 record shows the gateway bounded by systemd memory limits, 6 GiB of swap and a daily restart.

The point is the blast radius. I cannot claim a fix I do not have, and I will not claim the guard worked without a record of it firing. What I can show is the decision to bound a problem I could not patch, and the restraint not to apply an unverified patch to a running system.

## What each machine is allowed to do

Other pages on this site call these the paired client and the recall node. Same machines, named here for what they do rather than how they are paired.

The search node carries the narrowest permissions of the three. It runs no model calls at all, and when checked on 27 Nov 2026 its exec policy denied by default with an allowlist of exactly two binaries. It holds data and answers questions about it. Anything outside those two entries has to be added deliberately before it can run.

The cloud gateway is the opposite case. It holds the scheduler and the agent runtime, so it needs room to work. What I constrain there is not what it can run but what it holds and what it can start on its own: it carries no Anthropic credential, and a scheduled job outside the allowlist is designed to require a signature from me that is bound to one run and expires within 24 hours. How that signature is built is its own page: [making AI ask permission](04-signed-approval-faceid.md). I deployed that guard on 29 Nov 2026. It has not been exercised end to end, so it is deployed, not proven, and I will call it that until a tap says otherwise.

I ran a security audit on 26 Sep 2026. It found one critical issue. A repair on 29 Sep 2026 brought that count to zero, with some lower-severity findings still open at that re-check. Separately, the gateway token was rotated on 10 Oct 2026 as a routine rotation, and the old one stopped working afterwards.

## Knowing a job is stuck

A run that never reports is worse than a run that fails, because nothing tells you. Two rules give the system an opinion rather than leaving it waiting. A run that launched more than 90 minutes ago counts as timed out. A run queued for more than 3 hours counts as stale. Both were deployed and verified on 27 Nov 2026, alongside a timer that re-checks the work-cycle job every 30 minutes and re-queues it if it is missing. What those thresholds show is that the rules were deployed. I have no count of how many runs they have since classified.

Readiness alerting fires on the third consecutive failure and again on recovery. Readiness alerting restarts nothing. Two other things do restart the gateway, and I keep them separate in my head for a reason: the memory watchdog above, which acts on a threshold with a cooldown, and a daily restart timer on the cloud side. One of those is a human telling me something is wrong. The others are blunt instruments with narrow triggers. Neither is a system deciding on its own that a service should come back.

The memory watchdog records the reading it saw and the decision it took on every run, and rotates its own log past about 1 MB so it cannot fill the disk it is meant to protect. That record is the part I care about: a restart I cannot explain afterwards is not a control.

## Measured changes

These are measured changes on stated dates. None of them is a cost saving, and I do not present them as one.

On 22 Nov 2026 the idle heartbeat went from about 250,000 tokens per run to 0.

On 19 Nov 2026 a gateway overload led me to cut concurrency from 8 to 3. The trade is less parallel work at once.

The two machines run different utility configurations. Read on 1 Dec 2026, the Mac's own client configuration, which points at the remote gateway rather than running one, sets its utility tier to a small local model. The cloud gateway's utility tier, per the 30 Nov and 1 Dec 2026 records, routes to a hosted provider first and falls back to the Mac bridge described above. The small local model has not been shown fit for that tier. One of those models produced schema-valid output in 0 of 3 cases in an earlier trial, recorded in [choosing which AI model does what](07-model-routing-context.md). None of this becomes a dollar figure.

## What I did

I own this system. I set the requirements, chose the topology, drew the security boundaries, decided what gets verified and how, and I run it day to day. Every decision on this page is mine: where each workload sits, which machine is allowed to hold which credential, that there would be no automatic failover, which problems to bound rather than fix, and which open questions stay written down instead of quietly dropped.

Claude Code and Codex wrote substantial portions of the code and configuration under my direction.

## Specification

| Parameter | Value |
| --- | --- |
| Topology | cloud VM gateway (ARM Linux); Mac engineering and local-inference node; repurposed x86 Linux search and archive worker |
| Agents | 11 configured |
| Scheduled jobs | 29 |
| Node transport | SSH tunnels, strict host-key policy; five tunnel jobs on the Mac |
| Local inference | Ollama; small Qwen utility models |
| Model routing | ordered per-agent fallback chains across hosted and local providers |
| Agent concurrency | 3, reduced from 8 |
| Readiness alerting | third consecutive failure and again on recovery; alert only, nothing restarts |
| Stuck-run classification | launched over 90 minutes counts as timed out; queued over 3 hours counts as stale |
| Self-heal timer | every 30 minutes |
| Search-node exec policy | deny by default, two-binary allowlist |
| Scheduler authorization | owner signature, single run, expiry within 24 hours |

Hostnames, addresses, ports, paths, credential names and alert-channel details are deliberately omitted.

## Evidence

| Date | Result | Scope |
| --- | --- | --- |
| 29 Sep 2026 | security audit finding repaired from 1 critical to 0 critical | that audit only; lower-severity findings remained |
| 10 Oct 2026 | gateway token rotated; the old token was rejected afterwards | one rotation |
| 21 Oct 2026 | automatic failover rejected after a shared messaging token produced duplicate scheduled sends | decision record, not a test |
| 19 Nov 2026 | agent concurrency reduced from 8 to 3 after a gateway overload | config change recorded in the operations log |
| 22 Nov 2026 | idle heartbeat cost went from about 250,000 tokens per run to 0 | that change, measured |
| 22 Nov 2026 | search node p50 233 ms, p95 497 ms; index sync 2.4 s per run with no model calls | measured on that node; sample size and query set not recorded, and the node was corrected two days later |
| 26 Nov 2026 | 34,465-event agent export archived to the search node; hash and round trip verified | one export |
| 27 Nov 2026 | deny-by-default exec allowlist on the search node verified | node exec only |
| 29 Nov 2026 | signed run-now authorization deployed | live owner tap still pending |
| 1 Dec 2026 | utility-model authorization failure fixed; a model run then succeeded for all 11 agents | that fix; no successful organic utility call is logged yet |
| 1 Dec 2026 | five SSH tunnel jobs configured on the Mac | configuration read, not a health check |

These are dated observations. None of them establishes that any host is healthy now.

## Limits

- Nothing here establishes current live state. The most recent reading is dated, and a dated reading is not a health check.
- There is no automatic failover and no high availability. The paired Mac cannot take over while it shares the gateway's messaging token.
- No semantic, vector or embedding retrieval is claimed anywhere here. A vector backend was disabled by decision in Oct 2026 and a check that month found its vectors empty.
- The bridge fallback latency of 20.0 s and 30.9 s is undiagnosed.
- The signed scheduler guard has not had an end-to-end owner tap. A residual risk within the signature's expiry window was reviewed and accepted rather than engineered away.
- The memory-pressure watchdog bounds a leak. It does not fix one, and the prepared vendor patch was never applied.
- Some lower-severity findings from the September 2026 audit were still open at that month's re-check.
- Agent, job and tunnel counts are configuration readings, not throughput, load or health measurements.
- No uptime, cost saving, scale or security guarantee is claimed anywhere on this page.

## Source

No public repository, host or operational artifact is linked. The public repositories that carry CI for other projects are listed in the [project index](../project-index.md).

## Where else this applies

Small teams running agent workloads across a cloud box and whatever hardware they already own: splitting work by what each machine is allowed to hold rather than by capacity, keeping one owner for scheduling, bounding a leak you cannot patch, and writing down the capability you chose not to build.
