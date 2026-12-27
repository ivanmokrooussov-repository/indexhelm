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
    summary: "Vector databases and Postgres extensions for semantic search and RAG. Some you can self-host. Some are hosted only." },
  { slug: "ai-search-answer-engines", name: "AI search & answer engines", short: "Answers", icon: "SRCH",
    summary: "Hosted and open-source products whose pages describe web search, an answer engine, or a search API for agents." },
  { slug: "web-scraping-data-platforms", name: "Web scraping & data platforms", short: "Scrape", icon: "SCRP",
    summary: "Hosted scraping and browser platforms, plus open-source crawlers aimed at agents. The older crawler category is still separate." },
  { slug: "llm-apis-model-hosting", name: "LLM APIs & model hosting", short: "APIs", icon: "API",
    summary: "Hosted model APIs and inference platforms. A price on the tool page is a figure copied from that vendor's pricing page, not a benchmark.",
    aside: "UtilityHelm's AI API cost calculator copies provider rates into a browser tool.",
    asideHref: "https://utility.helmhubtools.com/",
    asideHrefLabel: "utility.helmhubtools.com" },
  { slug: "ai-coding-assistants", name: "AI coding assistants", short: "Code", icon: "CODE",
    summary: "Editors, agents, and IDE add-ons whose own pages describe help with code. Open-source and commercial products are labelled separately." },
  { slug: "ai-agents-automation", name: "AI agents & automation", short: "Agents", icon: "AGNT",
    summary: "Agent frameworks and workflow products. A visual builder already listed under RAG stays in that category." },
  { slug: "rag-frameworks", name: "RAG frameworks", short: "Frame", icon: "FRWK",
    summary: "Libraries and hosted platforms for retrieval-augmented generation. Finished document apps remain under RAG & document Q&A." },
  { slug: "ai-writing-meetings-productivity", name: "AI writing, meetings & productivity", short: "Work", icon: "WORK",
    summary: "Writing assistants, meeting notes, and workspace AI. Chat apps that are also a daily work tool sit here; their APIs sit under LLM APIs when the API is a separate product." },
];

export function categoryByName(name: string): Category | undefined {
  return categories.find((c) => c.name === name);
}
export function categoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
