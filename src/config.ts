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
export const tagline = "AI software, open-source and commercial, checked against each product's own pages";

/**
 * Sister sites. Blurbs are taken from each site's own homepage on 2026-12-05.
 * They are not affiliate links.
 */
export const sisterSites: { href: string; name: string; blurb: string }[] = [
  {
    href: "https://utilityhelm.pages.dev/",
    name: "UtilityHelm",
    blurb: "Free browser tools for DNS, SEO, AI API costs, and everyday developer work. The AI cost calculator and model price comparison copy provider rates and say when they were checked.",
  },
  {
    href: "https://ai-model-review-hub.pages.dev/",
    name: "AI Model & Tool Review Hub",
    blurb: "Practical model comparisons and API cost notes for freelancers and small teams. The homepage says prices were checked on 2026-11-25 and that it does not invent scores.",
  },
  {
    href: "https://privateasync.pages.dev/",
    name: "PrivateAsync",
    blurb: "A directory of private and async team tools, with prices kept as shown on vendor pages. The homepage's verified date for that set is 2026-11-26.",
  },
];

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
