import { siteName, siteUrl, xProfileUrl } from "../config";
import { categories } from "./categories";
import { tools } from "./tools";

/**
 * Identity copy for the homepage, the About page, and Organization/WebSite JSON-LD.
 * sameAs is only the X profile already printed in the footer with rel=me.
 * HelmHub is the parent site, not a second profile of IndexHelm.
 * No other social URL or directory listing is added.
 */
export const brandSameAs = [xProfileUrl] as const;

export const brandAlternateName = ["index.helmhubtools.com", "IndexHelm AI software directory"] as const;

export const helmHubUrl = "https://helmhubtools.com/";

export function siteCounts() {
  return { tools: tools.length, categories: categories.length };
}

export function brandSentence(counts = siteCounts()): string {
  return `${siteName} is a free website that lists ${counts.tools} AI software tools in ${counts.categories} categories and records what each product's own pages say.`;
}

/** helm.sh was opened on 19 December 2026. The page title calls Helm the package manager for Kubernetes. */
export const brandNotHelm =
  "It is not Helm, the package manager for Kubernetes. Helm's own homepage at helm.sh, read on 19 December 2026, calls Helm the package manager for Kubernetes.";

export function brandDescription(counts = siteCounts()): string {
  return `${brandSentence(counts)} This site is ${new URL(siteUrl).host}, and it is part of the Helm Hub family. ${brandNotHelm}`;
}

export function brandJsonLd(description = brandDescription()): Record<string, unknown>[] {
  const url = `${siteUrl}/`;
  const identity = {
    name: siteName,
    alternateName: [...brandAlternateName],
    url,
    description,
    sameAs: [...brandSameAs],
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      ...identity,
      parentOrganization: { "@type": "Organization", name: "HelmHub", url: helmHubUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      ...identity,
      publisher: { "@type": "Organization", name: siteName, url },
    },
  ];
}
