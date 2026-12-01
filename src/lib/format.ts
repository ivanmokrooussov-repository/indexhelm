export const YESNO_LABEL: Record<string, string> = {
  yes: "Yes", no: "No", unknown: "Unknown",
};
export const SELF_LABEL: Record<string, string> = {
  yes: "Self-host / local", no: "No", unknown: "Unknown",
};
export const HOSTED_LABEL: Record<string, string> = {
  yes: "Paid cloud exists", no: "No hosted product found", unknown: "Unknown",
};
export const FREE_LABEL: Record<string, string> = {
  yes: "Free to run", no: "Paid", unknown: "Unknown",
};
export const AFF_LABEL: Record<string, string> = {
  public_program: "Public program",
  partner_only: "Partner program only",
  none_found: "None found",
  unknown: "Unknown",
};
export const VALUE_MEANS: [string, string][] = [
  ["Free to run", "The project's own pages describe software you can run without paying a license fee. Limits may still apply."],
  ["Self-host / local", "The official pages say you can run it on your own computer or servers."],
  ["Paid cloud exists", "The vendor's own pricing or cloud page describes a paid hosted or managed product."],
  ["No hosted product found", "The official pages we opened did not describe a current paid hosted product (or they said a hosted service had shut down)."],
  ["Unknown", "The pages checked did not say. We do not guess."],
];
export function sourceLabel(url: string): string {
  try {
    const u = new URL(url);
    const p = u.pathname === "/" ? "" : u.pathname.replace(/\/$/, "");
    return `${u.host.replace(/^www\./, "")}${p}`;
  } catch { return url; }
}
export const host = (url: string) => { try { return new URL(url).host.replace(/^www\./, ""); } catch { return url; } };
