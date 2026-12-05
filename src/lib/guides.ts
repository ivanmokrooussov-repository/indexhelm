import { tools, toolsInCategory, requireTool } from "./tools";
import type { Tool } from "./types";

export interface Section { h: string; p?: string[]; ol?: string[]; ul?: string[]; code?: string }
export interface Guide {
  slug: string; title: string; h1: string; description: string; lede: string;
  sections: Section[]; tableTitle: string; toolIds?: string[]; categories?: string[]; filter?: (t: Tool) => boolean;
  related: string[];
}

export const guides: Guide[] = [
  {
    slug: "run-an-open-model-locally",
    title: "How to run an open model on your own computer | IndexHelm",
    h1: "How to run an open model on your own computer",
    description: "How the local LLM runtimes in this directory differ, from desktop apps to servers you host, using only what their own pages said on 2026-11-30.",
    lede: "These programs run a language model on hardware you control. The rows were checked on 2026-11-30 against each project's own pages. This guide does not rank them, and it does not name a model file to download.",
    sections: [
      { h: "Two shapes, from the project pages", ul: [
        "An app you open on one computer. Jan's page describes a desktop app. llamafile's page describes a single file. KoboldCpp's page describes one file and a UI. GPT4All's page describes a local chatbot on your device, including local document chat.",
        "A library or server you run yourself. llama.cpp, LocalAI, vLLM, Text Generation Inference, SGLang, MLC LLM, MLX LM, TensorRT-LLM, GPUStack, Exo and text-generation-webui are listed for that job. Their descriptions are not interchangeable; read the tool page.",
        "text-generation-webui sits in this category because its page describes a web UI for running models locally, not only a window in front of a separate server.",
      ] },
      { h: "APIs the pages actually name", ul: [
        "LocalAI's page says it offers an OpenAI-compatible and Anthropic-compatible API on your own hardware.",
        "vLLM's page says it offers an OpenAI-compatible API.",
        "Exo's README says an OpenAI-compatible and Ollama-compatible API. Exo's own marketing site did not respond on 2026-11-30, so that row uses the GitHub README.",
        "Ollama's page describes an API, and also Ollama's cloud. The other compatibility claims above were not re-tested here.",
      ] },
      { h: "Hardware the pages call out", ul: [
        "MLX LM's page is about Apple silicon and the MLX framework.",
        "TensorRT-LLM's page is NVIDIA's library for running inference with TensorRT.",
        "SGLang's docs describe GPU serving. This guide does not turn that into a hardware requirement for the other tools.",
      ] },
      { h: "What the check recorded", p: [
        "On 2026-11-30 every tool in this category was marked self-host / local and free to run. Only Ollama was recorded as also offering a paid cloud. GPT4All, Jan, GPUStack, TensorRT-LLM and Text Generation Inference are Unknown for a paid hosted product: the pages checked did not confirm one. Nomic's pricing page was not treated as a GPT4All hosted product. Jan's pricing URLs returned 404. Hugging Face platform pricing was opened while checking Text Generation Inference and was not treated as a TGI product.",
        "Where the row says No, the pages opened did not describe a current paid hosted product. Speed, memory use, and which model files each tool accepts were not measured.",
      ] },
      { h: "A modest way to choose", ol: [
        "If you want one program on a single computer, start with Jan, llamafile, KoboldCpp or GPT4All and read that project's install page.",
        "If another program on your machine needs an API, read LocalAI, vLLM, Exo or Ollama. Confirm the API on the current docs before you rely on it.",
        "If the license matters, open the tool page. Most of this category quote MIT or Apache-2.0. KoboldCpp and text-generation-webui quote AGPL-3.0. TensorRT-LLM's file also lists third-party notices.",
        "A separate chat window is the next guide. Asking questions of your own files is the RAG guide.",
      ] },
    ],
    tableTitle: "Local LLM runtimes in the directory",
    categories: ["Local LLM runtimes"],
    related: ["open-source-chat-uis", "self-hosted-document-qa", "how-to-read-a-tool-row"],
  },
  {
    slug: "self-hosted-metasearch",
    title: "Self-hosted search and metasearch, compared | IndexHelm",
    h1: "Self-hosted search and metasearch, compared",
    description: "SearXNG, Whoogle, 4get, LibreY and YaCy, compared from their own pages on 2026-11-30. No ranking and no uptime claims.",
    lede: "A metasearch tool sends your query on to other search engines and shows what comes back. Five projects in this category were checked on 2026-11-30. All five are marked self-host / local, free to run, and no paid hosted product found.",
    sections: [
      { h: "What each project's page says it is", ul: [
        "SearXNG's docs describe a metasearch engine that aggregates other search services and does not track you.",
        "Whoogle Search's README describes a self-hosted, ad-free frontend for Google Search.",
        "4get's git page describes a proxy search engine that does not track you.",
        "LibreY's README describes a framework-free, JavaScript-free metasearch engine, and says it is a fork of LibreX.",
        "YaCy's site describes a peer-to-peer search engine with your own crawl and index.",
      ] },
      { h: "What was not checked", p: [
        "These projects were not installed for this directory. The list of upstream engines, and what a public instance logs, is on each project's own docs. A metasearch you host can still send the query to the engines it uses.",
      ] },
      { h: "Licenses, as copied", p: [
        "SearXNG and LibreY quote AGPL-3.0. 4get quotes AGPL-3.0-only. Whoogle Search quotes MIT. YaCy's COPYRIGHT file is quoted as GPL-2.0-or-later, with some files under the LGPL.",
      ] },
      { h: "A modest way to choose", ol: [
        "For aggregated results from existing engines, read SearXNG, Whoogle, 4get and LibreY, and pick the upstream list and license you accept.",
        "For your own index of pages you crawl, YaCy is the project in this category whose page describes that. Solr, OpenSearch, Meilisearch and the other engines are a separate category.",
        "None of these five rows recorded a paid cloud. That means the pages opened on 2026-11-30 did not describe one.",
      ] },
    ],
    tableTitle: "Self-hosted search and metasearch tools",
    categories: ["Self-hosted search & metasearch"],
    related: ["self-hosted-search-engines", "crawlers-for-search-and-ai", "how-to-read-a-tool-row"],
  },
  {
    slug: "open-source-chat-uis",
    title: "Open-source chat UIs you can run yourself | IndexHelm",
    h1: "Open-source chat UIs you can run yourself",
    description: "Seven open-source chat front ends, with the license and hosting facts copied from their own pages on 2026-11-30.",
    lede: "A chat UI is the window you type into. The model runs somewhere else: on your machine, or at a provider the UI calls. Seven front ends were checked on 2026-11-30. Which runtime each one can call was not re-tested.",
    sections: [
      { h: "What the pages say they are", ul: [
        "Open WebUI: a self-hosted workspace for local and cloud models and agents, on your own infrastructure.",
        "LibreChat: a ChatGPT-style UI you can self-host and connect to many providers.",
        "LobeChat: a chat UI for many AI providers.",
        "SillyTavern: a locally installed front end for text generation models.",
        "Cherry Studio: a desktop client for many LLM providers.",
        "NextChat: a web UI you deploy yourself for chatting with LLM APIs.",
        "Hugging Face chat-ui: the interface used to run HuggingChat, which the project says you can also deploy yourself.",
      ] },
      { h: "Self-hosting and paid cloud", p: [
        "All seven are marked self-host / local and free to run. SillyTavern is marked no hosted product found. The other six are Unknown: the pages checked did not confirm a paid hosted product. Unknown is not a claim that a cloud exists, and it is not a claim that one never will.",
      ] },
      { h: "Licenses that add conditions", p: [
        "Open WebUI's license field quotes an Open WebUI License: BSD-3-Clause-style terms plus branding conditions, including a 50-user exception. LobeChat quotes the LobeHub Community License, based on Apache-2.0, with extra conditions on derivative commercial distribution. LobeChat's marketing site returned HTTP 402 on 2026-11-30, so the license and description come from the GitHub LICENSE and README, and the affiliate field is Unknown.",
        "Cherry Studio and SillyTavern quote AGPL-3.0. LibreChat and NextChat quote MIT. Hugging Face chat-ui quotes Apache-2.0.",
      ] },
      { h: "A modest way to choose", ol: [
        "Read the license before you ship one inside a product. Open WebUI and LobeChat are the two whose files add conditions beyond a plain MIT or Apache grant.",
        "Cherry Studio's page describes a desktop client. The others describe a UI you install or deploy. Jan is not in this table: its page describes an app that runs models, so it is listed under local runtimes.",
        "Point the UI at a runtime from the local-model guide, or at a remote API, using that project's current instructions.",
      ] },
    ],
    tableTitle: "Open-source chat UIs in the directory",
    categories: ["Open-source chat UIs"],
    related: ["run-an-open-model-locally", "self-hosted-document-qa", "how-to-read-a-tool-row"],
  },
  {
    slug: "self-hosted-document-qa",
    title: "RAG and document Q&A you can self-host | IndexHelm",
    h1: "RAG and document Q&A you can self-host",
    description: "Open-source RAG apps and frameworks in this directory, with self-host and paid-cloud facts from their own pages on 2026-11-30.",
    lede: "Retrieval-augmented generation means the program searches your documents and then asks a model to answer from those passages. Twelve projects were checked on 2026-11-30. All twelve are marked self-host / local and free to run. This guide does not score answer quality.",
    sections: [
      { h: "Apps and frameworks the pages describe", ul: [
        "PrivateGPT's docs describe asking questions of your documents on your own infrastructure.",
        "AnythingLLM's page describes an all-in-one workspace for documents and agents, self-hosted or hosted by the vendor.",
        "Khoj's page describes a personal AI over your own notes and documents. kotaemon's page describes a RAG UI for chatting with documents. RAGFlow's page describes a RAG engine with document layout, OCR and tables.",
        "DocsGPT's docs describe agents grounded in your docs. Verba is Weaviate's RAG application. LLMWare's page describes agent workflows on your device or private infrastructure.",
        "Dify, Flowise and Langflow describe platforms or visual builders for agents and workflows, with a way to run them yourself. Haystack's page describes a Python framework for RAG and search, plus a commercial Haystack Enterprise Platform.",
      ] },
      { h: "Paid cloud, only where a page supported it", p: [
        "Marked yes: AnythingLLM (its pricing page), Dify (Dify Cloud on its pricing page), Flowise (the homepage describes cloud and on-premises options; the pricing URL was a sign-in wall, so no plan price is repeated here), Haystack (Haystack Enterprise Platform pricing, including cloud or custom deployment), DocsGPT (the README names DocsGPT Cloud; a pricing page confirming a price was not used), and Langflow (the homepage offers a free cloud account as well as self-deployment; a pricing URL returned 404, so no paid-tier price is stated here).",
        "Marked no: kotaemon and Verba. Khoj is also no, because its app page said the hosted service had shut down. PrivateGPT, RAGFlow and LLMWare are Unknown. LLMWare's own wording says no cloud dependency and no token costs; a separate paid hosted product was still not confirmed. PrivateGPT's company site describes an on-prem server, and its pricing URL returned 404.",
      ] },
      { h: "Licenses with extra lines", p: [
        "Dify's LICENSE is a modified Apache-2.0 with conditions on multi-tenant use and on logo and copyright. Flowise quotes Apache-2.0, with an enterprise directory under a Commercial License. The others in this category quote Apache-2.0, MIT, AGPL-3.0 (Khoj) or BSD-3-Clause (Verba), as copied on each tool page.",
      ] },
      { h: "A modest way to choose", ol: [
        "If you want one app over a folder of documents, read PrivateGPT, AnythingLLM, Khoj, kotaemon, RAGFlow, DocsGPT, Verba and LLMWare, and open the one whose license and hosting note you accept.",
        "If you are building a pipeline rather than installing a finished app, read Haystack, Dify, Flowise and Langflow.",
        "The vector database underneath is often separate. See the vector-search guide. DocsGPT's official pages used here are docs.docsgpt.cloud and the GitHub repo. A different docsgpt.com address was not used as a source.",
      ] },
    ],
    tableTitle: "RAG and document Q&A tools",
    categories: ["RAG & document Q&A"],
    related: ["vector-search-you-can-self-host", "run-an-open-model-locally", "crawlers-for-search-and-ai"],
  },
  {
    slug: "crawlers-for-search-and-ai",
    title: "Crawlers that collect pages for search or for AI | IndexHelm",
    h1: "Crawlers that collect pages for search or for AI",
    description: "Open-source crawlers and archivers in this directory, and which of them say they prepare pages for a model, checked 2026-11-30.",
    lede: "A crawler fetches pages so you can index them, archive them, or pass the text to a model. Eight projects were checked on 2026-11-30. Fetching the web is not the same job as searching it, and only one of these pages describes the output as data for a model.",
    sections: [
      { h: "What the pages say", ul: [
        "Scrapy's docs describe a Python framework for crawling sites and extracting structured data.",
        "Apache Nutch's site describes a web crawler often used as the fetching layer in a search stack. Apache Solr, in the search-engine category, is a separate project.",
        "Heritrix is the Internet Archive's crawler for archiving the web. Browsertrix Crawler's repo describes browser-based crawling for high-fidelity archiving. ArchiveBox's site describes saving pages, media and other content you browse or crawl.",
        "StormCrawler's site describes an SDK for building crawlers. Crawlee's site describes a scraping and crawling library for Node.js and Python that you run yourself.",
        "Firecrawl's site describes turning sites into data for language models, with a repo you can self-host and a paid hosted cloud.",
      ] },
      { h: "Paid cloud, without inventing a product name", p: [
        "Firecrawl is marked yes from its own pricing page. Browsertrix Crawler is Unknown. The others in this category are marked no, except Crawlee.",
        "Crawlee is marked yes because the check used Apify's pages. Apify publishes Crawlee. That source is not a Crawlee pricing page, and this guide does not call it a Crawlee-branded cloud.",
      ] },
      { h: "A modest way to choose", ol: [
        "To collect text you will index yourself, read Scrapy, Nutch, StormCrawler or Crawlee, then the search-engine guide.",
        "To keep a copy of pages, read ArchiveBox, Heritrix or Browsertrix Crawler. ArchiveBox is an archiver; its page does not describe it as a search engine.",
        "When the next step is a model, Firecrawl is the project whose page says that in those words. The other crawlers can still feed a RAG app; their pages do not promise that format.",
        "Licenses copied on 2026-11-30: Scrapy quotes BSD-3-Clause. Nutch, Heritrix and StormCrawler quote Apache-2.0. Crawlee quotes Apache-2.0. ArchiveBox quotes MIT. Firecrawl and Browsertrix Crawler quote AGPL-3.0.",
      ] },
    ],
    tableTitle: "Web crawlers in the directory",
    categories: ["Web crawlers"],
    related: ["self-hosted-search-engines", "self-hosted-document-qa", "self-hosted-metasearch"],
  },
  {
    slug: "vector-search-you-can-self-host",
    title: "Vector and semantic search you can self-host | IndexHelm",
    h1: "Vector and semantic search you can self-host",
    description: "Qdrant, Weaviate, Chroma, Milvus, LanceDB and pgvector, with license and paid-cloud facts from their own pages on 2026-11-30.",
    lede: "A vector database stores embeddings so a program can search by meaning. Six projects were checked on 2026-11-30, and those six were marked self-host / local and free to use. The table lists the category as it is now, including hosted databases added later. This guide does not compare query speed.",
    sections: [
      { h: "What each page says you can run", ul: [
        "Qdrant's site describes an open-source vector database, and also Qdrant Managed Cloud, Hybrid Cloud and Private Cloud.",
        "Weaviate's site describes a vector database you can self-host or use as Weaviate Cloud. Its pricing page describes a free tier.",
        "Chroma's site describes search infrastructure for AI, including vector, full-text and metadata, and a usage-based Chroma Cloud.",
        "Milvus's site describes a vector database you can self-host. Zilliz Cloud is the managed offering named on that page.",
        "LanceDB's site describes a retrieval library you can run yourself, plus LanceDB Enterprise, including a deployment LanceDB manages.",
        "pgvector is an extension on PostgreSQL you run. Its row does not record a separate hosted product.",
      ] },
      { h: "Licenses, including the extra directory", p: [
        "Qdrant, Chroma, Milvus and LanceDB quote Apache-2.0. Weaviate quotes BSD-3-Clause, with the wl/ directory under a separate enterprise license. pgvector's LICENSE file does not use a short title; the field quotes the PostgreSQL license text.",
      ] },
      { h: "A modest way to choose", ol: [
        "If you already run PostgreSQL, read pgvector before adding another database.",
        "If you want a dedicated server and also see a managed option on the vendor's own pages, read Qdrant, Weaviate, Chroma, Milvus and LanceDB. The managed product is optional; the row still says you can self-host.",
        "A RAG app in the document Q&A guide may embed one of these, or bring its own store. Verba is Weaviate's RAG app and is listed there, not here.",
      ] },
    ],
    tableTitle: "Vector and semantic search tools",
    categories: ["Vector & semantic search"],
    related: ["self-hosted-document-qa", "self-hosted-search-engines", "how-to-read-a-tool-row"],
  },
  {
    slug: "self-hosted-search-engines",
    title: "Search engines you can host yourself | IndexHelm",
    h1: "Search engines you can host yourself",
    description: "Open-source search and analytics engines in this directory, separate from metasearch, checked against their own pages on 2026-11-30.",
    lede: "These engines index content you give them: a site, files, or logs. They are a different job from metasearch, which queries someone else's index. Nine projects were checked on 2026-11-30, and those nine were marked self-host / local and free to use. The table lists the category as it is now, including later additions.",
    sections: [
      { h: "Indexes, not metasearch front ends", p: [
        "Apache Solr's site describes a search platform for indexing and querying documents. Fess's site describes an enterprise search server that crawls sites and files you point it at. Meilisearch and Typesense describe typo-tolerant engines you can self-host, each with a cloud the vendor offers. OpenSearch describes a search and analytics suite you can self-host. Manticore Search describes full-text and vector search on your own servers. ParadeDB describes Postgres-native search, from self-hosted to managed. Vespa describes large-scale search you can self-host, and also Vespa Cloud. Quickwit's homepage describes a search engine on cloud storage, and says Quickwit has joined Datadog.",
      ] },
      { h: "Paid cloud, and where the page was", ul: [
        "Yes, from the vendor's own cloud or pricing page: Meilisearch, Typesense, ParadeDB and Vespa. The price, when a page stated one, stays on the tool page. This guide does not repeat it.",
        "OpenSearch is marked yes from Amazon OpenSearch Service's pricing page. That is Amazon's service, not a cloud product described on opensearch.org.",
        "Apache Solr and Fess are marked no hosted product found.",
        "Manticore Search is Unknown: its pricing URL returned 404. Quickwit is Unknown: the homepage says it joined Datadog, and no Datadog Quickwit pricing page was opened.",
      ] },
      { h: "Licenses worth reading past the short name", p: [
        "Solr, Fess, OpenSearch, Quickwit and Vespa quote Apache-2.0. Manticore Search and Typesense quote GPL-3.0. ParadeDB quotes AGPL-3.0. Meilisearch's LICENSE identifier is MIT AND OpenLDAP AND BUSL-1.1, and the tool page notes an enterprise edition under BUSL 1.1.",
      ] },
      { h: "A modest way to choose", ol: [
        "For a small site search you host yourself, read Meilisearch, Typesense and Manticore, then the license.",
        "For a search platform or analytics stack, read Solr, OpenSearch, Vespa, Quickwit and ParadeDB.",
        "Fess is the one in this category whose page leads with crawling the sources it indexes. Pairing a crawler with a separate engine is the crawler guide.",
        "Elasticsearch was added on 2026-12-05. The license cell quotes the repository LICENSE: a default triple of AGPL-3.0-only, SSPL-1.0, and Elastic License 2.0, with x-pack under Elastic License 2.0 only. Elastic Cloud pricing was opened, and no dollar amount from that page was copied.",
      ] },
    ],
    tableTitle: "Search engines and indexes",
    categories: ["Search engines & indexes"],
    related: ["self-hosted-metasearch", "crawlers-for-search-and-ai", "vector-search-you-can-self-host"],
  },
  {
    slug: "how-to-read-a-tool-row",
    title: "How to read a row in this directory | IndexHelm",
    h1: "How to read a row in this directory",
    description: "What yes, no and unknown mean on an IndexHelm tool page, with a few examples from the 2026-11-30 check.",
    lede: "Each tool page copies a few values from pages opened on 2026-11-30. If those pages did not say, the value is Unknown. The table on this guide is a set of examples, not a shortlist.",
    sections: [
      { h: "Order and payment", p: [
        "Tables are alphabetical. Nobody pays to be listed, and a program page does not move a row. The same rule is on the about page.",
      ] },
      { h: "The three yes, no and unknown fields", ul: [
        "Self-host / local means the official pages say you can run it on your own computer or servers. On 2026-11-30 every tool then in the directory was Yes. Rows added later can be No or Unknown.",
        "Free to use means the pages describe a way to use the product without a license fee. For the open-source tools checked on 2026-11-30, that meant you can run the software. A hosted free plan is a separate free-tier line. Rows added later can be No or Unknown.",
        "Paid cloud Yes means a pricing or cloud page described a paid hosted product. No means the pages opened did not describe a current one, or they said a hosted service had shut down. Unknown means the check did not find it.",
        "Ollama is Yes: its cloud page was opened. llama.cpp is No. GPT4All is Unknown. Nomic publishes a partner page and a pricing page; that pricing page was not recorded as a GPT4All hosted product.",
      ] },
      { h: "The license cell is a quote", p: [
        "It copies the LICENSE file or an official statement. It does not relabel a custom license as a plain OSI name. Open WebUI, Dify, LobeChat, Flowise, Meilisearch and Weaviate each have extra conditions in that field. pgvector's file has no short title, so the cell quotes the license text's description instead.",
      ] },
      { h: "What the Visit button uses", p: [
        "The Visit button uses official_url unless a tracking URL is added in src/config.ts under affiliateLinks. In this build, Firecrawl's Visit button uses that tracking URL and is labelled affiliate. Every other Visit button goes to the official site. affiliate_url in the data file is the vendor's program page when one was found. It is a research note. It is not the button. Firecrawl and Flowise have public program pages recorded that way. Crawlee's program note points at Apify's program, for Apify, not at a tracking link.",
      ] },
    ],
    tableTitle: "Examples of how a row is filled in",
    toolIds: ["ollama", "llama-cpp", "gpt4all", "open-webui", "dify", "lobe-chat", "flowise", "meilisearch", "weaviate", "pgvector", "firecrawl", "crawlee"],
    related: ["run-an-open-model-locally", "self-hosted-metasearch", "self-hosted-document-qa"],
  },
];

export function guideTools(g: Guide): Tool[] {
  const set = new Map<string, Tool>();
  for (const c of g.categories ?? []) for (const t of toolsInCategory(c)) set.set(t.id, t);
  for (const id of g.toolIds ?? []) set.set(id, requireTool(id));
  const list = [...set.values()].filter(g.filter ?? (() => true));
  return list.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}
export const guideBySlug = (s: string) => guides.find((g) => g.slug === s);
for (const g of guides) {
  for (const r of g.related) if (!guideBySlug(r)) throw new Error(`Guide ${g.slug} links to unknown guide ${r}`);
  if (guideTools(g).length === 0) throw new Error(`Guide ${g.slug} has no tools`);
}
void tools;
