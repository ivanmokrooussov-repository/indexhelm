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
 * The family of sites. One line each. Not affiliate links.
 * RecordHelm's URL was confirmed with HTTP 200 on 2026-12-05.
 * HelmHub, DataHelm, and StatusHelm blurbs follow their homepages opened on 19 December 2026.
 */
export const sisterSites: { href: string; name: string; blurb: string }[] = [
  {
    href: "https://helmhubtools.com/",
    name: "HelmHub",
    blurb: "Free tools, directories, and guides, in one place.",
  },
  {
    href: "https://utility.helmhubtools.com/",
    name: "UtilityHelm",
    blurb: "Free browser tools.",
  },
  {
    href: "https://async.helmhubtools.com/",
    name: "PrivateAsync",
    blurb: "Privacy-first software for teams.",
  },
  {
    href: "https://ai.helmhubtools.com/",
    name: "AI Model & Tool Review Hub",
    blurb: "Practical AI model comparisons.",
  },
  {
    href: "https://record.helmhubtools.com/",
    name: "RecordHelm",
    blurb: "Email and DNS tools, checked against vendor pages.",
  },
  {
    href: "https://data.helmhubtools.com/",
    name: "DataHelm",
    blurb: "Free browser data tools, plus scraping and pipeline guides.",
  },
  {
    href: "https://status.helmhubtools.com/",
    name: "StatusHelm",
    blurb: "Free website checks, plus hosting and monitoring guides.",
  },
  {
    href: "https://hollyberryletters.com/",
    name: "Hollyberry Letters",
    blurb: "Personalized letters from Santa.",
  },
];

/** Owner profile. Used as a rel=me footer link and as twitter:site / twitter:creator. */
export const xProfileUrl = "https://x.com/Mokroousso49370";
export const xHandle = "@Mokroousso49370";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://index.helmhubtools.com";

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
