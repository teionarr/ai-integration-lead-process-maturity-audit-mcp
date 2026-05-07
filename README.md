<h1 align="center">AI Process Maturity Audit MCP</h1>

<p align="center">
  <b>One URL. Any LLM. Find out if your operational rituals are real — or theater.</b>
</p>

<p align="center">
  <a href="https://ai-process-maturity-audit-mcp.levitin.workers.dev"><img alt="Live" src="https://img.shields.io/badge/live-ai--process--maturity--audit--mcp.levitin.workers.dev-00C7B7?style=flat-square"></a>
  <img alt="MCP" src="https://img.shields.io/badge/MCP-Streamable_HTTP-7C3AED?style=flat-square">
  <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square">
</p>

---

## What this is

A remote **Model Context Protocol** server that turns your favorite LLM — Claude, ChatGPT, or Gemini — into an **AI Integration Lead** that audits whether your team has the operational discipline to ship AI features safely and recover when they break.

Add the URL to your MCP-aware client. Run `start_process_maturity_audit`. Your LLM walks the repo and produces a structured audit covering the **five rituals**:

> **Pre-mortem · Shadow mode · Staged rollout · Rollback discipline · Post-mortem**

The audit doesn't just check whether the rituals exist. It checks whether they're **PRACTICED** — done with rigor — or merely **PERFORMED** — going through the motions while action items rot. That distinction is the whole point. Most teams adopt the language of process maturity faster than the practice. This audit names theater for what it is.

The server itself runs no LLM. It delivers a battle-tested skill, a reference, and three ready-to-fill templates into whatever LLM you're already paying for. Free to use, free to host, identical behavior across all three vendors.

---

## Quick install

> **Endpoint** — `https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp`

<details open>
<summary><b>Claude Desktop</b></summary>

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "ai-process-maturity-audit": {
      "url": "https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp"
    }
  }
}
```

Restart Claude Desktop. The `start_process_maturity_audit` tool, two helper tools, and the `process-maturity-audit` prompt will appear.
</details>

<details>
<summary><b>Claude.ai (web)</b></summary>

Settings → **Connectors** → **Add custom connector** → paste:

```
https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp
```
</details>

<details>
<summary><b>ChatGPT</b> (Pro / Team / Enterprise)</summary>

Settings → **Connectors** → **Custom MCP** → paste the URL above.
</details>

<details>
<summary><b>OpenAI Responses API</b></summary>

```ts
const response = await openai.responses.create({
  model: "gpt-4.1",
  tools: [{
    type: "mcp",
    server_label: "ai-process-maturity-audit",
    server_url: "https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp",
  }],
  input: "Audit my team's process maturity for our next AI launch.",
});
```
</details>

<details>
<summary><b>Gemini CLI</b></summary>

`~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "ai-process-maturity-audit": {
      "httpUrl": "https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp"
    }
  }
}
```
</details>

---

## How to use it

After install, in any conversation with your LLM:

```
You: audit my team's process maturity before this launch
LLM: [calls start_process_maturity_audit, then walks your repo]
```

That's it. The model handles scoping (feature flags, deploy pipelines, post-mortems, runbooks), classifies each of the five rituals, runs five reproducibility tests, and produces a verdict — **MATURE**, **DEVELOPING**, or **AT RISK**.

Ask for one ritual at a time:

```
You: just audit our rollback discipline
LLM: [calls get_ritual("rollback-discipline")]
```

Or pull a ready-to-fill template if a ritual is missing:

```
You: we don't have a pre-mortem doc — give me a template
LLM: [calls get_template("pre-mortem")]
```

---

## What the audit looks like

```markdown
# Process Maturity Audit
## Project: invoice-classifier launch
## Date: 2026-05-07
## Scope: deploy.yml, runbooks/, post-mortems/, growthbook config

## Verdict
DEVELOPING — the team has the tooling for staged rollouts and post-mortems
but uses neither with rigor. The most important launch of the year is
gated on rituals that are PERFORMED, not PRACTICED.

## The Five Rituals

### Pre-mortem: MISSING
- Evidence: No pre-mortem document found in docs/launches/. Last 3 launch
  kickoffs in calendar have no associated written artifact.
- What I'd change first: Adopt the template at template://pre-mortem.
  Run one for the upcoming launch before week-of.

### Shadow mode: PARTIAL
- Evidence: Shadow mode infrastructure exists in src/ml/shadow.ts, used
  for the recommendation model in 2025-Q4. Not used since.
- What's missing: No documented criteria for when to require shadow mode.

### Staged rollout: PERFORMED
- Evidence: GrowthBook is installed (config in growthbook.yml). Last 3
  launches all went out at 100% in a single GrowthBook update — see
  audit log entries 2026-04-12, 2026-03-28, 2026-02-15.
- What I'd change first: Define explicit ramp stages (1% → 10% → 50% →
  100%) in the rollout-plan template before next launch.

### Rollback discipline: MISSING
- Evidence: Kill switch exists in feature flag config; no documented
  rollback procedure in runbooks/. No record of a tested rollback in the
  last 90 days.
- What I'd change first: Document the rollback runbook AND test it on a
  non-critical feature this sprint.

### Post-mortem: PERFORMED
- Evidence: 4 post-mortems written in last 6 months (good). 3 of 4 have
  action items still open >90 days. The ritual produces docs but not change.

## Reproducibility tests

| Test | Result | Notes |
|------|--------|-------|
| Pre-mortems exist BEFORE kickoff for recent launches | Fail | 0 of last 3 |
| Shadow mode used in last 90 days | Fail | Last use 2025-Q4 |
| Staged rollout used for recent launches | Fail | All went out at 100% |
| Rollback procedure tested in last 90 days | Fail | No record |
| Post-mortem action items being closed | Fail | 25% closure rate |

## Theater vs. substance

Three of the five rituals are PERFORMED, not PRACTICED. Specifically:
post-mortems are written but not acted on; staged-rollout tooling is
installed but ramps are skipped; pre-mortems have a template but no
filled instances. The team has bought the tools and the language without
the practice.

## Hard fails
### F1. No tested rollback for the upcoming launch
...
```

The full audit format is defined by the [skill](content/SKILL_process_maturity_audit.md).

---

## What gets checked

The reference covers the five rituals. Highlights:

| Ritual | What this catches |
|---|---|
| **Pre-mortem** | Launches that proceed without anyone writing down "what could kill this." Templates that exist but are never filled. Pre-mortems written *after* launch (i.e. fiction). |
| **Shadow mode** | AI features deployed straight to live traffic with no comparison run. Shadow infrastructure that exists but isn't used. No criteria for when shadow is required. |
| **Staged rollout** | Features ramped from "10 internal users" to "100% traffic" in one step. Feature flag tools installed but never used for actual ramps. No documented graduation criteria. |
| **Rollback discipline** | Kill switches that have never been tested. Rollback procedures living in someone's head. No record of a real rollback in the last 90 days. |
| **Post-mortem** | Templates with no filled instances. Filled instances with action items open >90 days. Post-mortems written but never read. Blame creep into "blameless" docs. |

The full reference — including specific tooling guidance and the minimum-viable-maturity recommendation — is at [content/AI_PROCESS_MATURITY.md](content/AI_PROCESS_MATURITY.md).

---

## Templates included

The MCP exposes three ready-to-fill markdown templates via both the `get_template` tool and as MCP resources:

| Template | When to use |
|---|---|
| `pre-mortem` | Before a launch. Imagine it failed; write down why. |
| `post-mortem` | After an incident. Blameless retrospective with concrete action items. |
| `rollout-plan` | Before a launch. Define the ramp stages, graduation criteria, and rollback. |

A team going from "MISSING" to "PRACTICED" on any ritual can paste a template into their docs and start using it the same day. That's the whole point.

---

## How it works

```
┌────────────────┐      MCP      ┌──────────────────┐      reads      ┌──────────────┐
│  Your LLM      │ ───────────►  │  This server     │                 │  Your repo   │
│  (Claude /     │  start_audit  │  (Cloudflare     │                 │  (filesystem │
│   ChatGPT /    │ ◄───────────  │   Worker)        │                 │   tools used │
│   Gemini)      │   skill +     │                  │                 │   by your    │
└────────────────┘   reference   └──────────────────┘                 │   LLM)       │
       │                                                              └──────┬───────┘
       │                walks code, audits artifacts, names theater          │
       └──────────────────────────────────────────────────────────────────► │
                              produces audit report
```

**Passive design.** The server returns text; the LLM does the audit. This is deliberate:

- **Free.** No LLM costs on the server side. Cloudflare Workers free tier covers it.
- **Private.** Your code never leaves your machine. The server only sees the audit's `start` call.
- **Portable.** Works the same in Claude, ChatGPT, and Gemini — no vendor-specific glue.

---

## What the server exposes

| Type | Name | Description |
|---|---|---|
| Tool | `start_process_maturity_audit` | Begin the audit. Returns the skill + reference + a directive to scope the project first. Optional args: `project_hint`, `depth` (`quick` or `full`). |
| Tool | `get_ritual` | Fetch one ritual's deep-dive (`pre-mortem`, `shadow-mode`, `staged-rollout`, `rollback-discipline`, `post-mortem`, plus `tooling`, `minimum-viable-maturity`). |
| Tool | `get_template` | Fetch a ready-to-fill template (`pre-mortem`, `post-mortem`, `rollout-plan`). |
| Prompt | `process-maturity-audit` | Same as the audit tool; surfaces in clients that show prompts. |
| Resource | `skill://ai-process-maturity-audit` | The audit skill as an attachable markdown resource. |
| Resource | `reference://ai-process-maturity` | The five-ritual reference as an attachable resource. |
| Resource | `template://pre-mortem` | Pre-mortem template. |
| Resource | `template://post-mortem` | Post-mortem template. |
| Resource | `template://rollout-plan` | Rollout plan template. |

---

## Privacy

- **No authentication.** Public read-only endpoint.
- **No tracking.** No analytics, no per-user logs, no data collection.
- **No code uploads.** The server only sees that an audit started, not what's being audited.
- **Cloudflare's standard logs** apply (request IPs, timing) — typical for any Workers deployment.

If you'd rather not send any signal to this server, fork and host your own copy in 5 minutes.

---

## Run your own copy

```bash
git clone git@github.com:teionarr/ai-integration-lead-process-maturity-audit-mcp.git
cd ai-integration-lead-process-maturity-audit-mcp
npm install
npx wrangler login
npm run deploy
```

Free Cloudflare account is enough. After first deploy you'll have your own `https://ai-process-maturity-audit-mcp.<your-subdomain>.workers.dev`.

To bind a custom domain, the zone must be on Cloudflare DNS — uncomment the `routes` block in `wrangler.toml`.

---

## Local development

```bash
npm install
npm run dev          # boots wrangler on :8787
```

Test the protocol with the [MCP Inspector](https://github.com/modelcontextprotocol/inspector):

```bash
npx @modelcontextprotocol/inspector
```

Point it at `http://localhost:8787/mcp`. List tools, prompts, and resources. Call `start_process_maturity_audit` and confirm the kit returns.

---

## Project layout

```
ai-integration-lead-process-maturity-audit-mcp/
├── src/
│   ├── index.ts             # Worker entry: tools, prompt, resources, landing
│   ├── kit.ts               # Builds the audit kit (skill + reference + begin block)
│   ├── content.ts           # Generated string constants — do not edit
│   ├── ritual-index.ts      # Ritual parser for get_ritual
│   └── templates.ts         # Template registry for get_template
├── content/
│   ├── SKILL_process_maturity_audit.md
│   ├── AI_PROCESS_MATURITY.md
│   └── templates/
│       ├── PRE_MORTEM.md
│       ├── POST_MORTEM.md
│       └── ROLLOUT_PLAN.md
├── scripts/
│   └── sync-content.mjs     # Regenerates src/content.ts from content/*.md
├── wrangler.toml
└── package.json
```

To edit the audit content, change the markdown in `content/`, then `npm run sync-content`.

---

## Sibling projects

This is one of three AI audit MCPs. The full set:

| Audit | What it tells you | URL |
|---|---|---|
| **[Security review](https://github.com/teionarr/ai-security-review-mcp)** | Is it safe to ship? | `https://ai-security-review-mcp.levitin.workers.dev/mcp` |
| **[Versioning](https://github.com/teionarr/ai-versioning-audit-mcp)** | Can you reproduce production from six months ago? | `https://ai-versioning-audit-mcp.levitin.workers.dev/mcp` |
| **Process maturity** (this) | Can your team recover when it breaks? | `https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp` |

Install all three. They're complementary: security tells you whether to ship; versioning tells you whether you can roll back; process maturity tells you whether your team will actually do either ritual when it counts.

---

## Why this exists

Process maturity is the discipline most teams skip because it doesn't ship features. Pre-mortems, shadow mode, staged rollouts, tested rollbacks, post-mortems with closed action items — none of these get rewarded until the day a launch goes wrong. Then they're the only things that matter.

This audit forces the question, with no judgment about character — only observation about state. Read the reference, fork it, hold it against your team's actual artifacts.

---

## License

MIT. The skill, reference, and templates are original work by [@teionarr](https://github.com/teionarr).

If this saves you a real incident, [say hi](https://github.com/teionarr/ai-integration-lead-process-maturity-audit-mcp/issues).
