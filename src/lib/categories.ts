import type { Category } from "./types";

export const categories: Category[] = [
  { slug: "local-llm-runtimes", name: "Local LLM runtimes", short: "Runtimes", icon: "LLM",
    summary: "Run or serve open models on hardware you control: your laptop, a home server, or your own GPUs." },
  { slug: "open-source-chat-uis", name: "Open-source chat UIs", short: "Chat UIs", icon: "CHAT",
    summary: "Front ends for talking to local or remote models, which you install and run yourself." },
  { slug: "self-hosted-search-metasearch", name: "Self-hosted search & metasearch", short: "Metasearch", icon: "META",
    summary: "Privacy-first search engines you host, including metasearch front ends and peer-to-peer indexes." },
  { slug: "search-engines-indexes", name: "Search engines & indexes", short: "Indexes", icon: "IDX",
    summary: "Full search and analytics engines you can self-host. Some also sell a managed cloud." },
  { slug: "web-crawlers", name: "Web crawlers", short: "Crawlers", icon: "CRAWL",
    summary: "Open-source crawlers, scrapers and web-archiving tools for collecting pages you then index or save." },
  { slug: "rag-document-qa", name: "RAG & document Q&A", short: "RAG", icon: "RAG",
    summary: "Ask questions of your own documents with retrieval-augmented generation apps you can run privately." },
  { slug: "vector-semantic-search", name: "Vector & semantic search", short: "Vectors", icon: "VEC",
    summary: "Vector databases and a Postgres extension used for semantic search and RAG, which you can self-host." },
];

export function categoryByName(name: string): Category | undefined {
  return categories.find((c) => c.name === name);
}
export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
