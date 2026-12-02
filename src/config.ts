/**
 * Site settings the owner edits. Tool facts live in src/data/tools.json, not here.
 *
 * Affiliate links: once a program approves you, add your tracking URL under
 * affiliateLinks, keyed by the tool id from tools.json. Tools without a line keep
 * linking to their official site. Do not put tracking URLs in tools.json.
 * affiliate_url, affiliate_program and affiliate_terms in tools.json are research
 * notes about the vendor's own program page. They are never the Visit button.
 */
export const siteName = "IndexHelm";
export const tagline = "Open-source AI and search tools, checked against each project's own pages";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://indexhelm.pages.dev";

export const contactUrl = "https://mokrooussov.gumroad.com";

/**
 * Tracking URLs, keyed by the tool id from tools.json. Tools without a line
 * keep linking to the project's official URL.
 */
export const affiliateLinks: Record<string, string> = {
  firecrawl: "https://firecrawl.link/ivan-mokrooussov",
};

export const affiliateDisclosure =
  "Some links may be affiliate links: if you sign up, IndexHelm may earn a commission at no extra cost to you. It never changes the order or the facts shown.";
