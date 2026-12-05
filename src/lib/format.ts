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
  yes: "Free to use", no: "Payment required", unknown: "Unknown",
};
export const OFFERING_LABEL: Record<string, string> = {
  "open-source": "Open-source",
  "open-core": "Open-core",
  commercial: "Commercial",
};
export const TIER_LABEL: Record<string, string> = {
  yes: "Free tier", no: "No free tier found", unknown: "Free tier unknown",
};
export const AFF_LABEL: Record<string, string> = {
  public_program: "Public program",
  partner_only: "Partner program only",
  none_found: "None found",
  unknown: "Unknown",
};
export const VALUE_MEANS: [string, string][] = [
  ["Open-source", "The license field quotes an OSI or FSF-style grant (MIT, Apache, BSD, GPL, AGPL, LGPL, MPL, PostgreSQL, or CC-BY for docs) and does not also describe a proprietary or commercial edition."],
  ["Open-core", "The license field, or the vendor page, describes a separate commercial or enterprise license, a proprietary directory, or extra conditions on commercial use. The license cell still quotes the file."],
  ["Commercial", "The pages checked describe a hosted or proprietary product and did not publish an open-source license for it."],
  ["Free to use", "The pages describe a way to use the product without a license fee. For downloadable software, that means you can run it. For a hosted product, it means a free plan, free tier, or free credits were stated. Limits may still apply."],
  ["Payment required", "The pages said payment is required to use the product. A trial, if one was stated, is in the free-tier line."],
  ["Self-host / local", "The official pages say you can run it on your own computer or servers."],
  ["Paid cloud exists", "The vendor's own pricing or cloud page describes a paid hosted or managed product."],
  ["No hosted product found", "The official pages we opened did not describe a current paid hosted product (or they said a hosted service had shut down)."],
  ["Free tier", "A pricing or product page describes a hosted free plan, ongoing free credits, or a $0 tier. The summary says whether that is ongoing or a one-time credit. Software that is only free to run yourself is not, by itself, a hosted free tier."],
  ["No free tier found", "The pages checked did not describe a hosted free plan or free credits."],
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
