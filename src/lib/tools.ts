import raw from "../data/tools.json";
import { categories, categoryByName } from "./categories";
import type { Tool } from "./types";

export const byName = (a: Tool, b: Tool) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
export const tools: Tool[] = (raw as Tool[]).slice().sort(byName);
export const toolById = new Map(tools.map((t) => [t.id, t]));

export function requireTool(id: string): Tool {
  const t = toolById.get(id);
  if (!t) throw new Error(`No tool with id "${id}" in src/data/tools.json.`);
  return t;
}
export const toolsInCategory = (name: string) => tools.filter((t) => t.category === name);

const YNU = ["yes", "no", "unknown"];
const AFF = ["public_program", "partner_only", "none_found", "unknown"];
const OFFERING = ["open-source", "open-core", "commercial"];
const seen = new Set<string>();
for (const t of tools) {
  if (seen.has(t.id)) throw new Error(`Duplicate id ${t.id}`);
  seen.add(t.id);
  if (!categoryByName(t.category)) throw new Error(`${t.name}: category "${t.category}" is not in src/lib/categories.ts`);
  if (!OFFERING.includes(t.offering)) throw new Error(`${t.name}: offering "${t.offering}"`);
  if (!YNU.includes(t.self_hostable)) throw new Error(`${t.name}: self_hostable "${t.self_hostable}"`);
  if (!YNU.includes(t.free_to_use)) throw new Error(`${t.name}: free_to_use "${t.free_to_use}"`);
  if (!YNU.includes(t.paid_hosted)) throw new Error(`${t.name}: paid_hosted "${t.paid_hosted}"`);
  if (!YNU.includes(t.free_tier)) throw new Error(`${t.name}: free_tier "${t.free_tier}"`);
  if (!t.free_tier_summary?.trim()) throw new Error(`${t.name}: free_tier_summary`);
  if (!t.pricing_summary?.trim()) throw new Error(`${t.name}: pricing_summary`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.pricing_checked)) throw new Error(`${t.name}: pricing_checked`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.added_on)) throw new Error(`${t.name}: added_on`);
  if (!AFF.includes(t.affiliate_program)) throw new Error(`${t.name}: affiliate_program "${t.affiliate_program}"`);
  if (!t.official_url.startsWith("https://")) throw new Error(`${t.name}: official_url must be https`);
  if (t.official_url.includes("?")) throw new Error(`${t.name}: official_url must not include a query string`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.date_verified)) throw new Error(`${t.name}: date_verified`);
  if (!t.source_urls.length) throw new Error(`${t.name}: needs a source URL`);
  if (!t.license.trim()) throw new Error(`${t.name}: license`);
  if (t.added_on > t.date_verified) throw new Error(`${t.name}: added_on is after date_verified`);
}
for (const c of categories) if (!tools.some((t) => t.category === c.name)) throw new Error(`Empty category ${c.name}`);
