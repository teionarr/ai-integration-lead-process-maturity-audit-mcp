import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import { buildAuditKit } from "./kit.js";
import {
  SKILL_TEXT,
  REFERENCE_TEXT,
  PRE_MORTEM_TEMPLATE,
  POST_MORTEM_TEMPLATE,
  ROLLOUT_PLAN_TEMPLATE,
} from "./content.js";
import { getRitual, knownRitualIds } from "./ritual-index.js";
import { getTemplate, knownTemplateIds } from "./templates.js";

const SERVER_NAME = "ai-process-maturity-audit";
const SERVER_VERSION = "1.0.0";

export class ProcessMaturityAuditMCP extends McpAgent {
  server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  async init() {
    this.server.registerTool(
      "start_process_maturity_audit",
      {
        title: "Start AI process maturity audit",
        description:
          "Begin an AI process-maturity audit on the user's current project. " +
          "Returns the AI Integration Lead skill instructions plus the five-ritual " +
          "reference (pre-mortem, shadow mode, staged rollout, rollback discipline, " +
          "post-mortem), with a directive to scope the project (feature flags, deploy " +
          "pipelines, runbooks, post-mortems, rollback procedures) using your own " +
          "filesystem/repo tools before producing findings. The audit ends with a " +
          "verdict — MATURE, DEVELOPING, or AT RISK — and explicitly distinguishes " +
          "rituals that are PRACTICED from rituals that are PERFORMED (theater).",
        inputSchema: {
          project_hint: z
            .string()
            .max(500)
            .optional()
            .describe(
              "Optional one-line note about what the project is (e.g. 'B2B SaaS " +
                "launching its first AI summarization feature next month'). Helps " +
                "anchor the audit."
            ),
          depth: z
            .enum(["quick", "full"])
            .optional()
            .describe(
              "'full' (default) runs the full audit format. 'quick' returns " +
                "verdict + ritual statuses + top 3 issues only."
            ),
        },
      },
      async ({ project_hint, depth }) => ({
        content: [
          {
            type: "text",
            text: buildAuditKit({ projectHint: project_hint, depth }),
          },
        ],
      })
    );

    this.server.registerTool(
      "get_ritual",
      {
        title: "Get ritual deep-dive",
        description:
          "Return one ritual's full reference text. Use this when you want " +
          "to fetch one slice at a time during a long audit instead of loading " +
          "the whole reference into context.",
        inputSchema: {
          ritual: z
            .string()
            .describe(
              "Ritual id. Examples: 'pre-mortem', 'shadow-mode', 'staged-rollout', " +
                "'rollback-discipline', 'post-mortem'. Also: 'tooling', " +
                "'minimum-viable-maturity'."
            ),
        },
      },
      async ({ ritual }) => {
        const body = getRitual(ritual);
        if (!body) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text:
                  `Unknown ritual '${ritual}'. ` +
                  `Known: ${knownRitualIds().join(", ")}`,
              },
            ],
          };
        }
        return { content: [{ type: "text", text: body }] };
      }
    );

    this.server.registerTool(
      "get_template",
      {
        title: "Get a process-maturity template",
        description:
          "Return one of the three templates as ready-to-fill markdown. " +
          "Useful when the audit recommends installing a missing ritual — the " +
          "team can paste the template into their docs and start using it.",
        inputSchema: {
          template: z
            .enum(["pre-mortem", "post-mortem", "rollout-plan"])
            .describe(
              "Which template to return. 'pre-mortem' for the imagined-failure " +
                "exercise before launch; 'post-mortem' for blameless incident " +
                "retrospectives; 'rollout-plan' for staged-rollout discipline."
            ),
        },
      },
      async ({ template }) => {
        const body = getTemplate(template);
        if (!body) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text:
                  `Unknown template '${template}'. ` +
                  `Known: ${knownTemplateIds().join(", ")}`,
              },
            ],
          };
        }
        return { content: [{ type: "text", text: body }] };
      }
    );

    this.server.registerPrompt(
      "process-maturity-audit",
      {
        title: "AI process maturity audit",
        description:
          "Run an AI Integration Lead process-maturity audit on the current " +
          "project. Loads the skill + reference and starts at Step 1 (scope).",
        argsSchema: {
          project_hint: z.string().max(500).optional(),
          depth: z.enum(["quick", "full"]).optional(),
        },
      },
      ({ project_hint, depth }) => ({
        messages: [
          {
            role: "user",
            content: {
              type: "text",
              text: buildAuditKit({ projectHint: project_hint, depth }),
            },
          },
        ],
      })
    );

    this.server.registerResource(
      "skill",
      "skill://ai-process-maturity-audit",
      {
        title: "AI process maturity audit skill",
        description:
          "The audit skill: identity, four-step procedure (scope, walk five " +
          "rituals, test the contract, produce report), the PRACTICED-vs-PERFORMED " +
          "distinction, output format, behavior rules, edge cases.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown",
            text: SKILL_TEXT,
          },
        ],
      })
    );

    this.server.registerResource(
      "reference",
      "reference://ai-process-maturity",
      {
        title: "AI Process Maturity reference",
        description:
          "Reference for the five rituals (pre-mortem, shadow mode, staged " +
          "rollout, rollback discipline, post-mortem) plus tooling guidance and " +
          "the minimum-viable-maturity recommendation.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown",
            text: REFERENCE_TEXT,
          },
        ],
      })
    );

    this.server.registerResource(
      "pre-mortem-template",
      "template://pre-mortem",
      {
        title: "Pre-mortem template",
        description:
          "Ready-to-fill markdown template for the imagined-failure exercise " +
          "before a launch.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown",
            text: PRE_MORTEM_TEMPLATE,
          },
        ],
      })
    );

    this.server.registerResource(
      "post-mortem-template",
      "template://post-mortem",
      {
        title: "Post-mortem template",
        description:
          "Ready-to-fill markdown template for blameless incident retrospectives.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown",
            text: POST_MORTEM_TEMPLATE,
          },
        ],
      })
    );

    this.server.registerResource(
      "rollout-plan-template",
      "template://rollout-plan",
      {
        title: "Rollout plan template",
        description:
          "Ready-to-fill markdown template for staged-rollout discipline.",
        mimeType: "text/markdown",
      },
      async (uri) => ({
        contents: [
          {
            uri: uri.href,
            mimeType: "text/markdown",
            text: ROLLOUT_PLAN_TEMPLATE,
          },
        ],
      })
    );
  }
}

const LANDING_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>AI Process Maturity Audit MCP</title>
  <style>
    :root { color-scheme: light dark; }
    body { font: 16px/1.6 -apple-system, system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1.5rem; }
    code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    pre { background: #f4f4f4; padding: 1rem; border-radius: 6px; overflow-x: auto; }
    @media (prefers-color-scheme: dark) { pre { background: #1a1a1a; } }
    h1 { margin-bottom: 0.25rem; }
    .sub { color: #666; margin-top: 0; }
    .endpoints { margin-top: 2rem; }
    .endpoint { font-family: ui-monospace, monospace; font-size: 0.95rem; }
  </style>
</head>
<body>
  <h1>AI Process Maturity Audit MCP</h1>
  <p class="sub">A remote MCP server that runs the AI Integration Lead process-maturity audit through your own LLM.</p>

  <p>Add this server to Claude, ChatGPT, or Gemini and run <code>start_process_maturity_audit</code> on any AI project. Your client LLM walks the repo, audits the five rituals (pre-mortem, shadow mode, staged rollout, rollback discipline, post-mortem) — then tells you whether your operational discipline is real or theater.</p>

  <h2>Endpoints</h2>
  <ul class="endpoints">
    <li class="endpoint">Streamable HTTP: <code>/mcp</code></li>
    <li class="endpoint">SSE (legacy): <code>/sse</code></li>
  </ul>

  <h2>Add to Claude Desktop</h2>
  <pre>{
  "mcpServers": {
    "ai-process-maturity-audit": {
      "url": "https://ai-process-maturity-audit-mcp.levitin.workers.dev/mcp"
    }
  }
}</pre>

  <p>See the README on GitHub for ChatGPT and Gemini CLI install snippets.</p>
</body>
</html>`;

type Env = Record<string, unknown>;

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/sse" || url.pathname === "/sse/message") {
      return ProcessMaturityAuditMCP.serveSSE("/sse").fetch(request, env, ctx);
    }

    if (url.pathname === "/mcp") {
      return ProcessMaturityAuditMCP.serve("/mcp").fetch(request, env, ctx);
    }

    if (url.pathname === "/healthz") {
      return new Response("ok", {
        status: 200,
        headers: { "content-type": "text/plain" },
      });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(LANDING_HTML, {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
        },
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
