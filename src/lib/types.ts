export interface Tool {
  id: string;
  name: string;
  category: string;
  official_url: string;
  description: string;
  license: string;
  /** open-source, open-core, or commercial. See methodology. */
  offering: string;
  self_hostable: string;
  free_to_use: string;
  paid_hosted: string;
  /** yes, no, or unknown. A hosted free plan, free credits, or a stated $0 tier. */
  free_tier: string;
  free_tier_summary: string;
  pricing_summary: string;
  /** Day the pricing and free-tier lines were checked. */
  pricing_checked: string;
  /** Day this row was added to the directory. */
  added_on: string;
  repo_url: string;
  affiliate_program: string;
  affiliate_url: string;
  affiliate_terms?: string;
  affiliate_fee?: string;
  url_status: string;
  date_verified: string;
  source_urls: string[];
  field_sources?: Record<string, string[]>;
}

export interface Category {
  slug: string;
  name: string;
  short: string;
  summary: string;
  icon: string;
  /** Optional sentence shown under the summary. */
  aside?: string;
  asideHref?: string;
  asideHrefLabel?: string;
}
