import {
  PRE_MORTEM_TEMPLATE,
  POST_MORTEM_TEMPLATE,
  ROLLOUT_PLAN_TEMPLATE,
} from "./content.js";

const TEMPLATES = {
  "pre-mortem": {
    title: "Pre-mortem template",
    body: PRE_MORTEM_TEMPLATE,
    description:
      "Template for the imagined-failure exercise run BEFORE a launch. " +
      "Covers setup, top failure modes, kill criteria, mitigations, owner.",
  },
  "post-mortem": {
    title: "Post-mortem template",
    body: POST_MORTEM_TEMPLATE,
    description:
      "Template for blameless retrospective on a real incident. " +
      "Covers timeline, contributing factors, what we changed, action items.",
  },
  "rollout-plan": {
    title: "Rollout plan template",
    body: ROLLOUT_PLAN_TEMPLATE,
    description:
      "Template for staged-rollout discipline. Covers ramp stages, " +
      "graduation criteria, rollback procedure, owners, kill switches.",
  },
} as const;

export type TemplateId = keyof typeof TEMPLATES;

export function listTemplates(): {
  id: TemplateId;
  title: string;
  description: string;
}[] {
  return (Object.keys(TEMPLATES) as TemplateId[]).map((id) => ({
    id,
    title: TEMPLATES[id].title,
    description: TEMPLATES[id].description,
  }));
}

export function getTemplate(id: string): string | null {
  if ((Object.keys(TEMPLATES) as string[]).includes(id)) {
    return TEMPLATES[id as TemplateId].body;
  }
  return null;
}

export function knownTemplateIds(): TemplateId[] {
  return Object.keys(TEMPLATES) as TemplateId[];
}
