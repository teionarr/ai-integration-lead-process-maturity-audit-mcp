import { SKILL_TEXT, REFERENCE_TEXT } from "./content.js";

export type KitOptions = {
  projectHint?: string;
  depth?: "quick" | "full";
};

export function buildAuditKit(opts: KitOptions = {}): string {
  const depth = opts.depth ?? "full";
  const hintBlock = opts.projectHint
    ? `\nProject context from user: ${opts.projectHint.trim()}\n`
    : "";

  const closing =
    depth === "quick"
      ? `— BEGIN —
Now perform Step 1: scope the project. Use your filesystem/repo tools to
inventory feature flags, deploy pipelines, runbooks, post-mortem docs,
pre-mortem docs, rollback procedures, incident records. The user requested
a QUICK gut-check: skip the reproducibility test table, give verdict +
ritual statuses + top 3 issues only. Do not produce findings yet — confirm
the scope inventory back to the user, then proceed.

Templates available via the get_template tool: pre-mortem, post-mortem,
rollout-plan. Ritual deep-dives via get_ritual: pre-mortem, shadow-mode,
staged-rollout, rollback-discipline, post-mortem.`
      : `— BEGIN —
Now perform Step 1: scope the project. Use your filesystem/repo tools to
inventory feature flags, deploy pipelines, runbooks, post-mortem docs,
pre-mortem docs, rollback procedures, incident records. Do not produce
findings yet — confirm the scope inventory back to the user, then proceed
to Step 2 (walk the five rituals, classifying each as PRACTICED / PERFORMED
/ PARTIAL / MISSING / INACCESSIBLE), Step 3 (the five reproducibility
tests), and Step 4 (produce the audit report).

Templates available via the get_template tool: pre-mortem, post-mortem,
rollout-plan. Ritual deep-dives via get_ritual: pre-mortem, shadow-mode,
staged-rollout, rollback-discipline, post-mortem.`;

  return [
    "You are now operating as the AI Integration Lead process-maturity audit skill.",
    hintBlock.trim(),
    "",
    "— SKILL INSTRUCTIONS —",
    SKILL_TEXT.trim(),
    "",
    "— REFERENCE: AI PROCESS MATURITY —",
    REFERENCE_TEXT.trim(),
    "",
    closing,
  ]
    .filter((s) => s.length > 0)
    .join("\n");
}
