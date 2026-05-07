import { REFERENCE_TEXT } from "./content.js";

type Section = {
  id: string;     // slug
  title: string;
  body: string;
};

const sections = parseSections(REFERENCE_TEXT);

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")            // strip "1. ", "2. ", etc.
    .replace(/\s+—.*$/, "")              // drop em-dash subtitle ("Tooling — what earns its place")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/^the-/, "");
}

function parseSections(md: string): Section[] {
  const out: Section[] = [];
  const lines = md.split("\n");

  type Open = { id: string; title: string; start: number };
  let open: Open | null = null;

  const flush = (endLineExclusive: number) => {
    if (!open) return;
    const body = lines.slice(open.start, endLineExclusive).join("\n").trimEnd();
    out.push({ id: open.id, title: open.title, body });
    open = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    const m = /^## (.+)$/.exec(line);
    if (m) {
      flush(i);
      const title = m[1]!.trim();
      open = { id: slugify(title), title, start: i };
    }
  }
  flush(lines.length);
  return out;
}

export function listRituals(): { id: string; title: string }[] {
  return sections.map(({ id, title }) => ({ id, title }));
}

export function getRitual(id: string): string | null {
  const trimmed = id.trim().toLowerCase();
  const hit = sections.find((s) => s.id === trimmed);
  return hit ? hit.body : null;
}

export function knownRitualIds(): string[] {
  return sections.map((s) => s.id);
}
