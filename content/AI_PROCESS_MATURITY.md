# AI Process Maturity — Field Reference

A field-tested take on the operational rituals that separate AI-curious teams from AI-mature ones: pre-mortems, post-mortems, shadow mode, staged rollout, rollback discipline.

Not theory. The actual practice — what to do, what to skip, what tools earn their place.

Fork it. Argue with it.

---

## The five rituals

These are not optional. A team without all five ships AI features that work in demos and break in production. A team with all five ships features that survive their first bad week.

1. **Pre-mortem** — write down how this fails before you build it
2. **Shadow mode** — run new behavior alongside old without affecting users
3. **Staged rollout** — move from 1% to 100% with gates between
4. **Rollback discipline** — be able to undo any deploy in under 5 minutes
5. **Post-mortem** — when it breaks, extract the lesson before extracting blame

---

## 1. Pre-mortem

Write down how the project fails *before* it ships. Forces honest conversation about risk, ownership, and kill criteria while everyone still has perspective. After launch, optimism takes over and pre-mortems become impossible.

### What to actually do

- Schedule the pre-mortem session BEFORE the kickoff meeting. Not after. Not "later."
- Frame: "It's six months from now. This launched and failed. What killed it?"
- Each participant writes 3–5 failure scenarios silently for 10 minutes. No discussion.
- Then share. Cluster. Pick the top 3 most likely or most damaging.
- For each: name the early warning sign, the kill criterion, the owner.
- Document. File it where the post-mortem will live. They're the same file, written at different times.

### What earns a pre-mortem

- Any AI feature touching customer data
- Any agent that can take action without human approval
- Anything where failure costs more than $10k or reaches more than 100 users
- Any project that "the team feels good about" — those are the ones that fail in unexpected ways

### What kills a pre-mortem

- Doing it after the build starts. Sunk cost has already corrupted the conversation.
- Senior leader dominates the room. Failure modes get filtered through what's politically safe to say.
- Treating it as a checklist exercise rather than honest planning.
- Not assigning owners to early warnings. Without an owner, the warning won't be watched.

### Use the template

`/templates/PRE_MORTEM.md` — fork it, copy it, fill it before kickoff.

---

## 2. Shadow mode

Run the new AI behavior alongside the existing system. New behavior produces outputs but doesn't affect users. Compare new vs. old. Catch divergences before they're customer-visible.

### What to actually do

- New AI runs on real production traffic but its output goes to a log, not to users
- Existing system (rules-based, human, or older AI) continues to handle users normally
- Capture both outputs side-by-side with synchronized timestamps
- Compare daily. Look for: agreement rate, catastrophic disagreements, edge cases the new system handles poorly
- Run for 1–4 weeks depending on traffic volume. Long enough to see weekly patterns.
- Do NOT cut over until agreement rate is above your threshold AND catastrophic disagreements are explained

### What earns shadow mode

- Replacing a working system with AI (the old system is the baseline)
- High-stakes decisions where wrong outputs cost real money or harm users
- Systems where you can't easily roll back (e.g., outputs go to external partners)

### What can skip it

- Net-new features with no existing system to compare against (use staged rollout instead)
- Internal tools where the user IS the operator and can immediately judge output quality
- Low-stakes content generation where humans review every output anyway

### What kills shadow mode

- Comparing on agreement rate alone. 90% agreement sounds good until you realize the 10% disagreement clusters around your highest-value customers.
- Running it too short. Weekly patterns matter. Monthly patterns matter for some workflows.
- Acting on it too fast. Pressure to "just ship it" turns shadow mode into theater.

### Tools

- **Feature flags:** GrowthBook (open-source), Flagsmith (open-source), LaunchDarkly (paid)
- **Comparison logging:** custom — log both outputs to a structured table; query in BI or notebooks
- **Statistical comparison:** any notebook with pandas works; no special tool needed

---

## 3. Staged rollout

Move from 0% of users to 100% in defined steps, with gates between each step. The gates check that nothing got worse. If something did, hold.

### The standard ramp

- 1% — internal users only, full visibility
- 5% — external beta, opted-in
- 25% — broad opt-in or random sample
- 50% — half traffic
- 100% — full rollout

Each step holds for at least 24 hours. Some steps hold for a week. The hold is where you watch for slow-burning issues.

### Gates between steps

Don't proceed unless ALL of these pass:

- **Cost per request:** within budget tolerance (typically ±20%)
- **Latency:** P95 under threshold
- **Quality score:** if you have an eval running in production, it hasn't dropped
- **Error rate:** no spike vs. baseline
- **Human-override rate:** if humans review outputs, override rate hasn't climbed

### What to actually do

- Define the gates in code, not in a Notion doc. Automate the check.
- Ramp behind feature flags, not behind code deploys. Decouples rollout from release.
- Watch the gates daily. Don't auto-promote. Have a human look.
- Document the ramp schedule and stick to it. "Just push it to 100%" is the call that gets careers ended.

### What kills staged rollout

- Skipping steps because "it's working at 5%, let's just ship it." Some failures only appear at scale.
- Defining gates without thresholds. "Quality should be good" is not a gate.
- No rollback plan for each step. Every step needs a "what if this step fails" answer.

### Tools

- **Feature flags:** GrowthBook, Flagsmith, Unleash (open-source); LaunchDarkly, Statsig (paid)
- **Targeting:** all the above support percentage rollouts and user segment targeting
- **Monitoring:** Grafana + Prometheus, Datadog, or whatever you already have. Don't add a new tool for rollouts.

---

## 4. Rollback discipline

You should be able to undo any deploy in under 5 minutes. Not "we have a feature flag" — actually rolled back, in production, with a tested procedure, recently.

### What "rollback ready" actually means

- The procedure is documented in a runbook
- The runbook says exactly which commands to run, in what order
- At least two people on the team can execute the rollback
- The procedure was tested in the last 90 days (not just "we believe it works")
- Time-to-rollback was measured. If it's over 5 minutes, fix the process.

### What to actually do

- Document the rollback procedure as part of the deploy, not as an afterthought
- Schedule a rollback drill once a quarter. Pick a random recent deploy and roll it back in staging.
- After every real incident, time the rollback. If it took longer than expected, fix it before the next deploy.
- For AI specifically: rollback covers prompts, models, eval datasets, and tool definitions. All four. A "rollback" that only reverts the prompt isn't a rollback.

### What kills rollback discipline

- "We have a kill switch" — kill switches are not rollbacks. They turn things off; they don't restore the previous version.
- Procedures that haven't been tested. Untested rollback is rollback that doesn't exist.
- Rollback that requires a senior engineer's specific knowledge. Bus factor of one means rollback time depends on whether that person is awake.
- Rollback that requires a deploy. If rollback requires the same release process as deploy, it's not a rollback — it's another deploy with a smaller diff.

### Tools

- **Feature flags as rollback:** instant. Toggle off, behavior reverts. The fastest possible rollback.
- **Database migrations:** never make breaking schema changes without a backward-compatible migration path. Use tools like Atlas, Bytebase, or Liquibase that support rollback migrations natively.
- **Deployment tooling:** Argo CD, Flagger, Spinnaker — they all support automated rollback on health-check failures.

---

## 5. Post-mortem

When something broke, write down what happened, why, and what changes prevent recurrence. Blameless. Specific. Filed.

### The bones of a good post-mortem

- **Timeline:** what happened and when, in UTC. Not what people felt — what the logs show.
- **Impact:** how many users, how much money, how much time. Concrete.
- **Root cause:** the actual technical reason. Not "human error." Humans operate in systems; the system enabled the failure.
- **Detection:** how was it found, by whom, how long after it started. The detection lag is often the biggest finding.
- **Response:** what the team did, in order. Where it worked, where it didn't.
- **Action items:** specific changes with owners and dates. Tracked in your issue tracker, not lost in the doc.

### What "blameless" actually means

Not: "no one made a mistake." Mistakes happened.
But: "we focus on the system that allowed the mistake to reach production, not the individual who made it."

A post-mortem that names a specific engineer as at fault has failed. A post-mortem that explains how the deploy process let an unreviewed change reach production has succeeded.

### What kills post-mortems

- Skipping them for "small" incidents. The pattern in small incidents is what causes the big one.
- Doing them silently in a doc, never reviewed. The discussion is the value.
- Action items without owners or dates. They become the fiction the team tells itself about how lessons were learned.
- Not tracking action items to completion. A post-mortem with three action items still open six months later is a post-mortem that didn't help.

### Use the template

`/templates/POST_MORTEM.md` — based on the SRE Book and counteractive's incident-response template. Fork, fill, file.

### Reference

Two repos worth knowing about:
- **danluu/post-mortems** (`github.com/danluu/post-mortems`) — collection of real-world post-mortems from companies you've heard of. Read these. They're how you learn what good ones look like.
- **dastergon/postmortem-templates** (`github.com/dastergon/postmortem-templates`) — the SRE-style templates, the original source.

---

## Tooling — what earns its place

The whole space is feature flag tools and observability stacks repackaged. Don't overthink it.

### Feature flags

- **GrowthBook** (`github.com/growthbook/growthbook`) — open-source, MIT, self-hostable. The right pick for most teams. Includes A/B testing.
- **Flagsmith** (`github.com/Flagsmith/flagsmith`) — open-source. Strong if you want OpenTelemetry-native observability built in.
- **Unleash** (`github.com/Unleash/unleash`) — open-source, Norwegian, mature, used at scale.
- **LaunchDarkly / Statsig** — paid, polished, expensive. Buy them when team size justifies the friction reduction.

### Incident management

- **incident.io** — paid, but the right choice if your team has more than 3 incidents a month. Slack-native, automates timeline construction.
- **PagerDuty / Opsgenie** — for on-call rotation and alert routing. They are not incident management. Use them with one of the above.
- **counteractive/incident-response-plan-template** (`github.com/counteractive/incident-response-plan-template`) — free, Apache-licensed, generates customized incident response plans from templates. The best free starting point.

### Pre-mortem and post-mortem templates

The templates in this artifact (`/templates/`) are derived from:
- Site Reliability Engineering book (Google)
- Atlassian's incident management framework
- counteractive/incident-response-plan-template
- Real post-mortems published by Cloudflare, GitHub, Gitlab, incident.io

Fork the templates. Adapt them. The format matters less than the discipline of filling them in.

---

## The minimum viable maturity

If you're starting from zero:

1. One feature flag tool — GrowthBook is the safest default
2. Pre-mortem template, used before every meaningful AI launch
3. Post-mortem template, used after every incident no matter how small
4. Documented rollback procedure, tested quarterly
5. Staged rollout protocol — 1% → 5% → 25% → 50% → 100%, with gates

Skip the rest until volume justifies it. Five rituals. One tool. A document folder. That's it.

---

## What this list looks like in twelve months

Different in places, similar in shape. The rituals don't change. The tools do.

What's likely to change:

- New incident management tools that integrate with AI observability (currently a gap — your incident tooling and your eval tooling don't talk)
- More opinionated rollout patterns specific to agents (current patterns are inherited from web service deployment; agent-specific is still emerging)
- Convergence between feature flag tools and prompt versioning tools

Re-audit annually.

---

If you're missing one of these rituals and want help installing it, send a paragraph on what you're working on to oren@[domain].

*Field guide, not compliance doc. Last updated [date].*
