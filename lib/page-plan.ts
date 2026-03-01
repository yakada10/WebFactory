import { isSectionKey, SectionKey } from "@/lib/section-registry";

export type PagePlanSection = {
  key: SectionKey;
  content: unknown;
};

export type PagePlan = {
  hostKey: string;   // e.g. "acme.localhost"
  pageSlug: string;  // e.g. "home" | "services" | "about"
  sections: PagePlanSection[];
  mode?: "replace" | "append";
};

export function sanitizeSlug(input: string) {
  const slug = (input ?? "").trim().toLowerCase();
  // allow letters/numbers/dash only
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid pageSlug: ${input}`);
  return slug;
}

export function validatePagePlan(raw: any): PagePlan {
  if (!raw || typeof raw !== "object") throw new Error("Body must be JSON object");

  const hostKey = String(raw.hostKey ?? "").trim().toLowerCase();
  if (!hostKey) throw new Error("hostKey is required");

  const pageSlug = sanitizeSlug(String(raw.pageSlug ?? ""));
  const mode = raw.mode === "append" ? "append" : "replace";

  if (!Array.isArray(raw.sections) || raw.sections.length === 0) {
    throw new Error("sections must be a non-empty array");
  }

  const sections: PagePlanSection[] = raw.sections.map((s: any, idx: number) => {
    if (!isSectionKey(s?.key)) throw new Error(`sections[${idx}].key is invalid`);
    return { key: s.key, content: s.content ?? {} };
  });

  // light guardrails
  if (sections.length > 50) throw new Error("Too many sections (max 50)");

  return { hostKey, pageSlug, sections, mode };
}