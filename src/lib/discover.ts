import { requireTool } from "./tools";

export interface Block { h: string; p?: string[]; ul?: string[] }
export interface CiteRow { name: string; href?: string; cells: string[] }
export interface CiteTable { columns: string[]; rows: CiteRow[] }
export interface DiscoverPage {
  slug: string;
  kind: "alternatives" | "versus" | "best";
  title: string;
  h1: string;
  description: string;
  lede: string;
  sections: Block[];
  toolIds: string[];
  /** Versus pages name the two tools. The table still lists toolIds. */
  pair?: [string, string];
  /** Short reading shown above the lede. Used by the December 2026 cite pages. */
  verdict?: string;
  /** Caption for citeTable. Cite pages use "Checked December 2026". */
  checkedLabel?: string;
  /** Facts read from official pages for this page, not the older directory columns. */
  citeTable?: CiteTable;
  related?: { href: string; label: string }[];
}

/** Caption on the new cite pages. Each page also names the day the source pages were opened. */
export const citeCheckedLabel = "Checked December 2026";

const noAffiliateHere =
  "No link in the table is an affiliate link. The only tracking URL in this site's affiliate config is Firecrawl's, and Firecrawl is not on this page. The footer disclosure still applies.";

const note = "This page does not score quality, speed, or accuracy. It groups tools by what their own pages said, and by the licence, hosting, and price lines already copied into the directory. Open a tool for the source URL and the date.";

export const discoverPages: DiscoverPage[] = [
  {
    kind: "alternatives",
    slug: "chatgpt",
    title: "Open-source alternatives to ChatGPT | IndexHelm",
    h1: "Alternatives to ChatGPT",
    description: "Chat tools you can run yourself, and other hosted assistants, from the IndexHelm directory. No quality ranking.",
    lede: "ChatGPT's own pricing page lists a free plan and paid plans. If you want software you run, the open-source chat UIs and local runtimes below are the rows whose pages say that. Other hosted assistants are listed after them, not as open-source substitutes.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "Open-source chat windows: the chat UI category. You install them and point them at a model.",
        "Apps that run a model on your machine: Jan, Ollama, and LocalAI, from the local runtime category.",
        "Vane is an open-source answering engine, which is a different job from a general chat app. It is included because its repository describes that job.",
        "Claude and Grok are commercial hosted assistants. They are not open-source alternatives. Their prices are on their own rows.",
      ] },
      { h: "What this page does not claim", p: [
        "It does not say any of these matches ChatGPT. It does not compare model names. A self-hosted UI still needs a model, local or remote, and that model's licence is not this list.",
      ] },
    ],
    toolIds: ["open-webui", "librechat", "lobe-chat", "sillytavern", "nextchat", "hf-chat-ui", "cherry-studio", "jan", "ollama", "localai", "vane", "claude", "grok", "chatgpt"],
  },
  {
    kind: "alternatives",
    slug: "github-copilot",
    title: "Alternatives to GitHub Copilot | IndexHelm",
    h1: "Alternatives to GitHub Copilot",
    description: "Open-source coding agents and other commercial coding tools in the IndexHelm directory, with licences and prices from their own pages.",
    lede: "GitHub's plans page describes Copilot Free and paid Copilot plans, and says Copilot is not currently available for GitHub Enterprise Server. The open-source rows below are tools whose repositories publish an OSI-style licence. The commercial rows are other products whose pages also describe coding help.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "Open-source: Continue, Aider, Cline, OpenHands, and Roo Code. Zed's repository says the editor is GPL-3.0-or-later, with a paid Pro plan for Zed-hosted models.",
        "Commercial, from their own pricing pages: Cursor, Claude Code, Amazon Q Developer, and Devin. Cursor's billing help describes Grok Build as part of The X Subscription.",
        "On 2026-12-05, windsurf.com and codeium.com pricing URLs redirected to Devin. Windsurf is not a separate row.",
      ] },
    ],
    toolIds: ["continue", "aider", "cline", "openhands", "roo-code", "zed", "cursor", "claude-code", "amazon-q-developer", "devin", "github-copilot"],
  },
  {
    kind: "alternatives",
    slug: "pinecone",
    title: "Open-source alternatives to Pinecone | IndexHelm",
    h1: "Alternatives to Pinecone",
    description: "Vector databases you can run yourself, next to Pinecone's hosted plans, from each project's own pages.",
    lede: "Pinecone's pricing page describes a managed database with a free Starter plan and paid Builder, Standard, and Enterprise plans. The tools below are the vector projects whose pages say you can run them yourself. Zilliz Cloud is hosted, not an open-source alternative. It is the managed service named beside Milvus.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "Qdrant, Weaviate, Chroma, Milvus, LanceDB, and pgvector were already in the directory as self-hosted vector stores. Their free-tier lines were re-checked on 2026-12-05 where a pricing page was opened.",
        "pg_pinecone is Pinecone's own Apache-2.0 Postgres extension. The Pinecone FAQ says search can run inside your Postgres, and that the remote engine uses a Pinecone index.",
        "turbopuffer is a commercial hosted engine with a $16/month launch minimum. It is not an open-source alternative.",
      ] },
    ],
    toolIds: ["qdrant", "weaviate", "chroma", "milvus", "lancedb", "pgvector", "pg-pinecone", "zilliz-cloud", "turbopuffer", "pinecone"],
  },
  {
    kind: "alternatives",
    slug: "perplexity",
    title: "Alternatives to Perplexity | IndexHelm",
    h1: "Alternatives to Perplexity",
    description: "Self-hosted metasearch and other search APIs in the directory. Perplexity's consumer site returned 403, so the Perplexity row is the API docs.",
    lede: "Perplexity's consumer homepage returned 403 on 2026-12-05, so this directory lists the Perplexity API from the docs, not a consumer plan price. The open-source rows are metasearch and an answering engine you can run. The other rows are commercial search products whose pricing pages were opened.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "SearXNG, Whoogle, 4get, LibreY, and YaCy are self-hosted search or metasearch. Their 2026-11-30 rows found no paid hosted product.",
        "Vane is an open-source answering engine. The repository topics name SearXNG.",
        "Kagi, You.com, Brave Search API, Exa, and Tavily have prices on their own rows, including free allowances where the page stated one.",
      ] },
    ],
    toolIds: ["searxng", "whoogle", "fourget", "librey", "yacy", "vane", "kagi", "you-com", "brave-search-api", "exa", "tavily", "perplexity"],
  },
  {
    kind: "alternatives",
    slug: "zapier",
    title: "Open-source alternatives to Zapier | IndexHelm",
    h1: "Alternatives to Zapier",
    description: "n8n and Activepieces next to Zapier, with the licence and price each site actually published.",
    lede: "Zapier's pricing page lists a Free plan at $0/month and Professional at $19.99/month. n8n and Activepieces are the workflow tools in this directory whose pages say you can run them yourself. n8n's README calls the licence fair-code, not MIT. Activepieces' README says the Community Edition is MIT and enterprise features are commercial.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "n8n's pricing page names Starter, Pro, and Enterprise and points at a self-hosted version on GitHub. No plan price was copied, because a dollar figure in the fetch was not clearly a plan price.",
        "Activepieces' pricing table lists Free at $0, Plus at $20/month, and Team at $200/month.",
        "Make.com's pricing page returned 403, so Make is not listed.",
      ] },
    ],
    toolIds: ["n8n", "activepieces", "zapier"],
  },
  {
    kind: "alternatives",
    slug: "otter",
    title: "Alternatives to Otter | IndexHelm",
    h1: "Alternatives to Otter",
    description: "Meeting-note products in the directory, with the free plan and the price figures copied from each pricing page.",
    lede: "Otter's pricing page lists a Free plan and Pro at $16.99 per user per month, and also shows $8.49 per user per month marked save 50%. The other tools here are meeting or media products whose pages describe notes, summaries, or an AI editor. None of them is ranked.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "Fireflies, Granola, and Fathom each describe meeting notes and list a free plan. The dollar figures, where the page made them plain, are on the tool row.",
        "Descript is a video and podcast editor, not a meeting bot. It is included because the pricing page describes AI editing tools and a free plan.",
        "A self-hosted meeting recorder was not added. One was not verified.",
      ] },
    ],
    toolIds: ["fireflies", "granola", "fathom", "descript", "otter"],
  },
  {
    kind: "alternatives",
    slug: "openai-api",
    title: "Alternatives to the OpenAI API | IndexHelm",
    h1: "Alternatives to the OpenAI API",
    description: "Other hosted model APIs, and local runtimes, from pages checked for IndexHelm. Token prices are copied only when the table columns were clear.",
    lede: "The OpenAI API pricing page lists per-1M-token prices. gpt-6.2-sol in the Standard table is $2.00 input and $10.00 output. A $0 API allowance was not in that table. The hosted rows below are other APIs. The local rows are software you run, which is a different bill: your hardware, not a token price.",
    sections: [
      { h: "How this list was chosen", p: [note], ul: [
        "Hosted APIs with a free allowance stated on the page: OpenRouter (25+ free models), Gemini API (free input and output tokens on certain models), and Cloudflare Workers AI (10,000 neurons per day).",
        "Hosted APIs where a free allowance was not found: Claude Platform, Groq, Mistral's API example, and DeepSeek. Mistral's FAQ does describe a free Vibe plan for the app.",
        "Local runtimes already in the directory: Ollama, vLLM, llama.cpp, and LocalAI. Ollama's cloud pricing was re-checked on 2026-12-05.",
      ] },
    ],
    toolIds: ["anthropic-api", "groq", "mistral", "openrouter", "gemini-api", "deepseek", "cloudflare-workers-ai", "ollama", "vllm", "llama-cpp", "localai", "openai-api"],
  },
  {
    kind: "versus",
    slug: "chatgpt-vs-claude",
    pair: ["chatgpt", "claude"],
    title: "ChatGPT vs Claude | IndexHelm",
    h1: "ChatGPT vs Claude",
    description: "What ChatGPT's and Claude's own pricing pages said on 2026-12-05. Not a quality comparison.",
    lede: "Both are commercial hosted chat products. Both list a free plan. Claude's page states dollar prices for Pro, Max, and Ultra. ChatGPT's fetched page names Go, Plus, Pro, Business, and Enterprise, and the FAQ says paid plans are priced per user per month, but Go and Plus dollar amounts were not in the HTML.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Claude Free is $0. Pro is $17 per month on annual billing ($200 up front) or $20 monthly. Max is $100. Ultra is $200. The page says Claude Code is included on the paid plans and not on Free.",
        "ChatGPT's Free plan is described as unlimited text chats with GPT-6, subject to the page's abuse-guardrail note. Page data includes the label \"Pro $100\", and the Pro card says \"From\" with three usage tiers, so this directory does not record $100 as the only Pro price.",
        "Neither page, in the check, said you can run the service on your own servers.",
      ] },
    ],
    toolIds: ["chatgpt", "claude"],
  },
  {
    kind: "versus",
    slug: "copilot-vs-cursor",
    pair: ["github-copilot", "cursor"],
    title: "GitHub Copilot vs Cursor | IndexHelm",
    h1: "GitHub Copilot vs Cursor",
    description: "Plan prices from GitHub's Copilot docs and from Cursor's billing help, which describes Grok Build and The X Subscription.",
    lede: "Both are commercial coding products. GitHub publishes Copilot plan prices in its docs. Cursor's homepage still describes a coding agent. On 2026-12-05, cursor.com/pricing redirected to grok.com/pricing, and the billing help calls the product Grok Build and says new customers use The X Subscription.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Copilot Free exists, with 2,000 inline completions a month stated for that plan. Pro is $10 USD per month. Pro+ is $39. Copilot Max is $100. Business is $19 per seat. Enterprise is $39 per seat.",
        "The X Subscription help table lists Free $0, Plus $8/month, Premium $30/month, Super $100/month, and Ultra $200/month. Legacy Grok Build plans (Hobby free, Pro $20/month, Pro+ $60/month) are described as not for new customers.",
        "GitHub says Copilot is not currently available for GitHub Enterprise Server. Cursor's pages checked did not describe a self-hosted editor licence.",
      ] },
    ],
    toolIds: ["github-copilot", "cursor"],
  },
  {
    kind: "versus",
    slug: "pinecone-vs-qdrant",
    pair: ["pinecone", "qdrant"],
    title: "Pinecone vs Qdrant | IndexHelm",
    h1: "Pinecone vs Qdrant",
    description: "A hosted vector database and an open-source one, from their pricing pages on 2026-12-05.",
    lede: "Pinecone's page describes a managed service with a free Starter plan. Qdrant's page describes a vector database you can run yourself and a cloud free tier. This page does not compare latency or recall.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Pinecone Starter is free, with up to 2 GB storage and monthly read and write allowances. Usage past the allowance is blocked until the next period, not billed. Builder is $20/month. Standard has a $50/month minimum.",
        "Qdrant is Apache-2.0 in the directory's licence cell. The cloud free tier is a single node, 0.5 vCPU, 1 GB RAM, 4 GB disk, described as free forever.",
        "Choose Qdrant when you need the software on your own servers. Choose Pinecone when you want the managed limits on its pricing page. Those are different requirements, not a winner.",
      ] },
    ],
    toolIds: ["pinecone", "qdrant"],
  },
  {
    kind: "versus",
    slug: "openai-vs-claude-api",
    pair: ["openai-api", "anthropic-api"],
    title: "OpenAI API vs Claude Platform | IndexHelm",
    h1: "OpenAI API vs Claude Platform",
    description: "Token prices copied from OpenAI's and Anthropic's API pricing pages on 2026-12-05. One example model each, not a full catalogue.",
    lede: "Both pages price models per million tokens and use more than one column. This page repeats one clearly labelled row from each table. The rest of each table is on the vendor's page, linked from the tool.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "OpenAI's Standard table columns include Input and Output. gpt-6.2-sol is $2.00 input and $10.00 output per 1M tokens. A $0 API allowance was not in that table.",
        "Anthropic's columns are Input, Output, 5m writes, 1h writes, and Hits and refreshes. Claude Sonnet 5.5 is $2 input and $10 output per MTok. Claude Haiku 5.5 is $0.10 input and $0.50 output for prompts up to 100,000 tokens.",
        "The chat subscriptions are separate rows (ChatGPT and Claude). A Claude Pro subscription is not the API rate.",
      ] },
    ],
    toolIds: ["openai-api", "anthropic-api"],
  },
  {
    kind: "versus",
    slug: "n8n-vs-zapier",
    pair: ["n8n", "zapier"],
    title: "n8n vs Zapier | IndexHelm",
    h1: "n8n vs Zapier",
    description: "A fair-code workflow tool you can self-host, and Zapier's hosted plans, from their own pages.",
    lede: "Zapier publishes a free hosted plan and a Professional price. n8n publishes a self-hosted edition and names cloud plans, without a plan price this directory was willing to copy.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Zapier Free is $0/month, labelled free forever. Professional is $19.99/month.",
        "n8n's README says fair-code under the Sustainable Use License and the n8n Enterprise License. The docs describe self-hosting. The pricing page names Starter, Pro, and Enterprise. No dollar amount was copied.",
        "Activepieces is the other self-hosted workflow tool in the alternatives page, with a MIT community edition and a published cloud price table.",
      ] },
    ],
    toolIds: ["n8n", "zapier"],
  },
  {
    kind: "versus",
    slug: "weaviate-vs-pinecone",
    pair: ["weaviate", "pinecone"],
    title: "Weaviate vs Pinecone | IndexHelm",
    h1: "Weaviate vs Pinecone",
    description: "Weaviate's open-source database and cloud free plan, next to Pinecone's managed plans.",
    lede: "Weaviate's licence cell quotes BSD-3-Clause plus a separate enterprise licence on the wl/ directory. Pinecone's managed database did not publish an open-source licence on the pricing page. Both describe a $0 way to start on their cloud.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Weaviate Cloud Free is $0/month, no credit card: 100,000 objects, 1 GB memory, 10 GB disk, and the other limits on the tool page.",
        "Pinecone Starter is free with up to 2 GB storage and monthly read and write caps. Builder is $20/month.",
        "Weaviate can be self-hosted. Pinecone's page describes a managed service and a bring-your-own-cloud option that Pinecone operates in your account. That is not the same as running the database software yourself.",
      ] },
    ],
    toolIds: ["weaviate", "pinecone"],
  },
  {
    kind: "versus",
    slug: "firecrawl-vs-apify",
    pair: ["firecrawl", "apify"],
    title: "Firecrawl vs Apify | IndexHelm",
    h1: "Firecrawl vs Apify",
    description: "Two hosted crawling products. Firecrawl also publishes an AGPL repository you can self-host. Apify's platform page did not.",
    lede: "Both sell a cloud crawler and list a $0 plan. Firecrawl's directory row is the open-source project, AGPL-3.0, with a paid cloud. Apify is the commercial platform. Crawlee, the Apache-2.0 library Apify publishes, is a third row, not a second Apify.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Firecrawl's pricing page, re-checked 2026-12-05: Free is $0/month for 1,000 credits, no card. Hobby is 5,000 credits at $16. Standard is $83/month.",
        "Apify's pricing page: Free is $0, with $0.2 per compute unit in that section, and a line that describes a $19 Starter plan plus pay as you go.",
        "The Visit button for Firecrawl is an affiliate link. Apify's is not. The label is on the button. It does not change this comparison.",
      ] },
    ],
    toolIds: ["firecrawl", "apify", "crawlee"],
  },
  {
    kind: "versus",
    slug: "ollama-vs-openai",
    pair: ["ollama", "openai-api"],
    title: "Ollama vs the OpenAI API | IndexHelm",
    h1: "Ollama vs the OpenAI API",
    description: "A local model runner with an optional cloud, and OpenAI's token prices. Different bills.",
    lede: "Ollama is MIT-licensed software you run, and Ollama also sells a cloud. The OpenAI API is a hosted token price list. Comparing them is about where the model runs, not which answer is better.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Ollama's pricing page on 2026-12-05: pay as you go is a $0 subscription, you pay per token for cloud models, and running models locally is included. Pro is $20/month or $200/year. Max is $100/month. No free cloud token allowance was stated.",
        "OpenAI's Standard table: gpt-6.2-sol is $2.00 input and $10.00 output per 1M tokens. A $0 API allowance was not in that table.",
        "Use Ollama when the requirement is hardware you control. Use the API when the requirement is OpenAI's hosted models. The directory does not measure which is cheaper for a given prompt.",
      ] },
    ],
    toolIds: ["ollama", "openai-api"],
  },
  {
    kind: "versus",
    slug: "langchain-vs-llamaindex",
    pair: ["langchain", "llamaindex"],
    title: "LangChain vs LlamaIndex | IndexHelm",
    h1: "LangChain vs LlamaIndex",
    description: "Two MIT-licensed libraries. LlamaIndex also publishes hosted credit prices. LangSmith is a separate hosted product.",
    lede: "Both repositories show an MIT licence and describe frameworks you run. LlamaIndex's company site also sells hosted credits. LangChain's pricing page is LangSmith, listed on its own row, not as a price for the library.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "LangChain's GitHub page calls it an agent engineering platform. No library price was on that page.",
        "LlamaIndex pay-as-you-go is $0/month with 10,000 free credits, then $1.50 per 1,000 credits. Pro is $500/month.",
        "LangSmith Developer is $0 per seat per month. Plus is $39 per seat per month.",
        "The names are not interchangeable. Read the repository description before you pick a library. This page does not rank them.",
      ] },
    ],
    toolIds: ["langchain", "llamaindex", "langsmith"],
  },
  {
    kind: "versus",
    slug: "otter-vs-fireflies",
    pair: ["otter", "fireflies"],
    title: "Otter vs Fireflies | IndexHelm",
    h1: "Otter vs Fireflies",
    description: "Two commercial meeting-note products. Free plans and the seat prices their pages stated on 2026-12-05.",
    lede: "Both are hosted. Both list a free plan. The paid figures below are the ones that sat next to a plan name. Annual and monthly cards sometimes show two numbers. Where that happened, both numbers are named and neither is guessed into a single price.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Otter Pro is $16.99 per user per month. The card also shows $8.49 per user per month, marked save 50%. The free section lists 300 monthly transcription minutes.",
        "Fireflies Free is $0, free forever. A line says Pro is $10 per seat per month billed annually, and the card also shows $18. Business is $19 per seat per month billed annually, and the card also shows $29.",
        "Neither page said you can host the product yourself.",
      ] },
    ],
    toolIds: ["otter", "fireflies"],
  },
  {
    kind: "versus",
    slug: "groq-vs-openai",
    pair: ["groq", "openai-api"],
    title: "Groq vs the OpenAI API | IndexHelm",
    h1: "Groq vs the OpenAI API",
    description: "Two hosted inference prices. One example model from Groq's docs and one from OpenAI's Standard table.",
    lede: "Groq's docs list a price per 1M tokens by model. OpenAI's pricing page does the same, with several speed tiers. A free allowance was not found on either table in this check. This is not a speed test.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Groq's supported-models page: GPT OSS 120B is $0.33 input and $0.71 output per 1M tokens. GPT OSS 20B is $0.17 input and $0.36 output.",
        "OpenAI Standard: gpt-6.2-sol is $2.00 input and $10.00 output per 1M tokens. Other models and the batch, flex, and fast tables are on the same page.",
        "The models are not the same model. A lower token price is not, by itself, the same capability.",
      ] },
    ],
    toolIds: ["groq", "openai-api"],
  },
  {
    kind: "versus",
    slug: "perplexity-vs-kagi",
    pair: ["perplexity", "kagi"],
    title: "Perplexity API vs Kagi | IndexHelm",
    h1: "Perplexity API vs Kagi",
    description: "A metered search API and a subscriber search engine. Prices from their own pages on 2026-12-05.",
    lede: "These are different products. Perplexity's row is the API, because the consumer site returned 403. Kagi's row is the search subscription, with a small free trial.",
    sections: [
      { h: "What the pages support", p: [note], ul: [
        "Perplexity's docs list web_search at $0.0025 per invocation and Fast Search at $0.001. A free API allowance was not in the section checked.",
        "Kagi Trial is free for 100 searches. Starter is $5/month for 300 searches. Professional is $10/month for unlimited searches. Ultimate is $25/month. Prices are plus sales tax.",
        "If you want a self-hosted metasearch instead of either, the alternatives page names SearXNG and the other metasearch tools.",
      ] },
    ],
    toolIds: ["perplexity", "kagi"],
  },
  {
    kind: "best",
    slug: "scraping",
    title: "Tools for web scraping | IndexHelm",
    h1: "Tools for scraping",
    description: "Crawlers and scraping platforms in the directory, grouped by self-hosting and by whether a free tier was stated. Not a quality ranking.",
    lede: "\"Best\" here means a fit you can check: can you run it, is there a free hosted allowance, and what licence did the page quote. It does not mean a scrape-quality score. IndexHelm did not run these tools.",
    sections: [
      { h: "Run it yourself", p: [note], ul: [
        "Scrapy, Apache Nutch, StormCrawler, Crawlee, Heritrix, ArchiveBox, and Browsertrix were already in the crawler category. Their 2026-11-30 rows are unchanged.",
        "Crawl4AI's repository is Apache-2.0 and says you can run it with Python or Docker. It also offers a cloud key with 1,000 credits a month.",
        "Browser Use is MIT and says it runs locally or on Browser Use Cloud. A cloud price was not copied.",
        "Firecrawl is AGPL-3.0 and self-hostable, and it sells a cloud. The Visit button is the one affiliate link on this site.",
      ] },
      { h: "Hosted, with a free tier the page stated", ul: [
        "Apify Free is $0. Browserbase has a free plan with 1 browser hour. Scrapfly's Free plan is 1,000 credits a month, no card. Firecrawl Free is 1,000 credits a month, no card.",
        "Spider's headlines are a per-gigabyte price and an unlimited plan from $40 a month. A $0 plan was not named, so it is not in the free-tier list.",
      ] },
    ],
    toolIds: ["scrapy", "nutch", "crawlee", "firecrawl", "crawl4ai", "browser-use", "apify", "browserbase", "scrapfly", "spider"],
  },
  {
    kind: "best",
    slug: "rag",
    title: "Tools for RAG | IndexHelm",
    h1: "Tools for RAG",
    description: "Document apps, frameworks, and hosted retrieval products. Grouped by whether you run them. No answer-quality score.",
    lede: "Retrieval-augmented generation here means the product's own page describes searching your documents or building that pipeline. The older RAG category is mostly apps you can run. The frameworks category is libraries and hosted RAG platforms added on 2026-12-05.",
    sections: [
      { h: "A way to choose", p: [note], ul: [
        "One app over a folder of files: the RAG and document Q&A category, including PrivateGPT, AnythingLLM, Khoj, and RAGFlow. AnythingLLM's cloud page lists $50 and $99 monthly plans. The software is still MIT.",
        "A library you import: LlamaIndex and LangChain are MIT. DSPy and GraphRAG and Ragas are also open-source rows. Haystack was already in the document Q&A category, with a commercial enterprise platform recorded on 2026-11-30.",
        "A hosted retrieval API: Ragie has a free Developer plan and Starter at $100/month. Vectara's page starts at $100K per year for SaaS and does not list a free plan. Unstructured's library is Apache-2.0, and the hosted signup includes a one-time $150 credit.",
        "The vector store underneath is often separate. See the vector category and the Pinecone alternatives page.",
      ] },
    ],
    toolIds: ["privategpt", "anythingllm", "khoj", "ragflow", "haystack", "llamaindex", "langchain", "dspy", "graphrag", "ragas", "unstructured", "mem0", "ragie", "vectara"],
  },
  {
    kind: "best",
    slug: "coding",
    title: "Tools for coding with AI | IndexHelm",
    h1: "Tools for coding",
    description: "Coding assistants in the directory, split into software you can run and hosted products with a stated free plan.",
    lede: "Pick from the constraint you actually have. If the code must stay on a machine you control, start with the open-source agents and point them at a local runtime or an API key you already pay for. If you want a hosted assistant with a $0 plan the vendor stated, use the commercial rows whose free-tier line says yes.",
    sections: [
      { h: "A way to choose", p: [note], ul: [
        "Open-source agents: Continue, Aider, Cline, OpenHands, Roo Code. Zed's editor is GPL and free; Pro is $10/month for Zed-hosted models.",
        "Hosted, with a free plan on the page: GitHub Copilot Free (2,000 completions a month on that plan), Cursor via The X Subscription's Free tier, Devin's Free plan, and Amazon Q Developer's free tier (50 agentic requests a month).",
        "Claude Code is included in Claude's paid chat plans, not in Claude Free. The product page also says Console use is billed as API tokens.",
        "Augment Code's page lists Standard at $20/month and Business at $100/month, flat for up to 50 seats. A $0 plan was not in those sections.",
      ] },
    ],
    toolIds: ["continue", "aider", "cline", "openhands", "roo-code", "zed", "github-copilot", "cursor", "devin", "amazon-q-developer", "claude-code", "augment-code", "qodo"],
  },
  {
    kind: "best",
    slug: "local-private",
    title: "Tools you can run locally | IndexHelm",
    h1: "Tools for a private or local setup",
    description: "A starting set of tools whose pages say you can run them on hardware you control. Not a privacy audit.",
    lede: "IndexHelm did not audit what each tool logs. \"Local\" here means the official pages say you can run it yourself. A tool can be self-hostable and still offer a paid cloud. Read the paid-cloud line before you assume the vendor never sees a request.",
    sections: [
      { h: "A way to choose", p: [note], ul: [
        "A model on your machine: Ollama, llama.cpp, Jan, LocalAI, and the rest of the local runtime category. Ollama is the one in that original set whose cloud price was copied on 2026-12-05.",
        "A chat window you host: Open WebUI, LibreChat, and the other chat UIs. Open WebUI's licence is not a plain BSD grant. The licence cell quotes the extra conditions.",
        "Search without a hosted answer engine: SearXNG and the other metasearch tools. Vane is an open-source answering engine in front of that kind of search.",
        "Documents: PrivateGPT's pages describe questions over your documents on your own infrastructure. The paid-cloud value for PrivateGPT was Unknown on 2026-11-30.",
      ] },
    ],
    toolIds: ["ollama", "llama-cpp", "jan", "localai", "open-webui", "librechat", "searxng", "vane", "privategpt", "gpt4all"],
  },
  {
    kind: "best",
    slug: "meetings",
    title: "Tools for meeting notes | IndexHelm",
    h1: "Tools for meetings",
    description: "Meeting-note and transcript products whose pricing pages were opened on 2026-12-05. No accuracy ranking.",
    lede: "Every product in this set is commercial and hosted. The useful difference on the pages is the free plan and whether a seat price was stated plainly. A 14-day trial is not the same as a free plan. The tool page says which is which.",
    sections: [
      { h: "A way to choose", p: [note], ul: [
        "A free plan the page called free forever or $0 per user: Fireflies, Fathom, Granola Basic, and Otter's Free plan.",
        "Seat prices that were next to the plan name: Granola Business $14 and Enterprise $35 per user per month. Otter Pro $16.99 per user per month, with $8.49 also shown as save 50%. Fireflies' annual lines are $10, $19, and $39 per seat, and the cards also show $18 and $29.",
        "Descript is an editor for video and podcasts, with a free plan and a Hobbyist card that shows $16 and $24 per person per month on the annual view. Use it for recorded media, not as a meeting bot.",
        "No open-source meeting recorder was verified, so none is listed as one.",
      ] },
    ],
    toolIds: ["otter", "fireflies", "granola", "fathom", "descript"],
  },
  {
    kind: "best",
    slug: "free-llm-apis",
    title: "LLM APIs with a free tier | IndexHelm",
    h1: "LLM APIs with a free tier",
    description: "Hosted model APIs whose own pages described a free allowance on 2026-12-05. The allowance is quoted on the tool page, not simplified into one number here.",
    lede: "A free tier is whatever the pricing page called free: a $0 plan, free tokens, free models, or a daily neuron allowance. A one-time credit is labelled as one-time on the tool page. If the page did not describe a free allowance, the API is not in this list, even if it is cheap.",
    sections: [
      { h: "In this list", p: [note], ul: [
        "Gemini API: a Free card with free input and output tokens on certain models. The page says Gemini 4 Carbon is not on the Free tier, and that free-tier content is used to improve Google's products.",
        "OpenRouter: a Free plan with 25+ free models.",
        "Cloudflare Workers AI: 10,000 neurons per day, then $0.011 per 1,000 neurons on the paid Workers plan.",
        "Cerebras: a one-time $5 credit if you add a payment method. It expires in 30 days. The page says you are not charged. That is not an ongoing free tier.",
        "Mistral's FAQ describes a free Vibe plan for the app, and gives an API example price. The API itself did not get a separate free-tier yes beyond that app plan.",
        "Not in this list, because a $0 allowance was not found: the OpenAI API table, the Claude Platform table, Groq's model table, and DeepSeek's pricing table. Local runtimes are a different page.",
      ] },
    ],
    toolIds: ["gemini-api", "openrouter", "cloudflare-workers-ai", "cerebras", "mistral", "huggingface"],
  },
  {
    kind: "best",
    slug: "free-coding-agents",
    title: "Best free open-source coding agents | IndexHelm",
    h1: "Best free open-source coding agents",
    description: "A short verdict and a comparison of open-source coding agents from their own repositories, read on 19 December 2026. Not a quality ranking.",
    verdict: "Aider and Cline are the two whose repositories still present an Apache-2.0 coding agent you can run, and do not say the project has shut down. OpenHands is MIT-licensed and describes a self-hosted control center, with an optional cloud. Continue's README still says Apache-2.0, and the same file says that repository is no longer actively maintained. Roo Code's README says the extension was shut down on May 15th, so it is not a current pick. A model API you connect can still cost money. This is not a quality ranking.",
    lede: "“Best free” here means the repository publishes a licence that grants use without a fee, and the README describes a coding agent. IndexHelm did not run these tools. The repositories and licence files were read on 19 December 2026.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Tool", "What its repository said", "Licence file"],
      rows: [
        {
          name: "Aider",
          href: "https://github.com/Aider-AI/aider",
          cells: [
            "The README title is “AI Pair Programming in Your Terminal.” It says Aider lets you pair program with LLMs.",
            "Apache License, Version 2.0, in LICENSE.txt.",
          ],
        },
        {
          name: "Cline",
          href: "https://github.com/cline/cline",
          cells: [
            "The README calls it “The open source coding agent in your IDE, terminal, & desktop!”",
            "Apache License, Version 2.0. The README credits “Apache 2.0 © 2026 Cline Bot Inc.”",
          ],
        },
        {
          name: "OpenHands",
          href: "https://github.com/OpenHands/OpenHands",
          cells: [
            "The README calls it a self-hosted developer control center for coding agents. It says it runs locally by default, and that you can optionally run agents on OpenHands Cloud or OpenHands Enterprise.",
            "The MIT License, in the LICENSE file.",
          ],
        },
        {
          name: "Continue",
          href: "https://github.com/continuedev/continue",
          cells: [
            "The README calls it an open-source coding agent, available as a CLI, a VS Code extension, and a JetBrains plugin. The same README says the continuedev/continue repository is no longer actively maintained and is read-only.",
            "Apache License, Version 2.0.",
          ],
        },
        {
          name: "Roo Code",
          href: "https://github.com/RooCodeInc/Roo-Code",
          cells: [
            "The README says “Your AI-Powered Dev Team, Right in Your Editor,” and then says the Roo Code Extension was shut down on May 15th. It names ZooCode and Cline as places to look. ZooCode's own pages were not opened.",
            "Apache License, Version 2.0. The README credits “Apache 2.0 © 2026 Roo Code, Inc.” The shutdown note is why this row is not a recommendation.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere], ul: [
        "The commercial coding products already in the directory, including GitHub Copilot and Cursor, are on the coding collection. Their pricing pages were not re-opened for this table.",
        "The longer coding collection is still the place that mixes open-source and hosted products.",
      ] },
    ],
    related: [
      { href: "/best/coding/", label: "Tools for coding, including hosted products" },
      { href: "/alternatives/github-copilot/", label: "Alternatives to GitHub Copilot" },
      { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
    ],
    toolIds: ["aider", "cline", "openhands", "continue", "roo-code"],
  },
  {
    kind: "best",
    slug: "free-local-models",
    title: "Best free tools to run a model locally | IndexHelm",
    h1: "Best free tools to run a model on your own computer",
    description: "A short verdict and a comparison of Ollama, llama.cpp, Jan, and LocalAI from pages read on 19 December 2026. Not a speed test.",
    verdict: "llama.cpp, LocalAI, and Jan are free to run from the licences and READMEs opened on 19 December 2026, and none of those three pages listed a subscription. Ollama is also MIT-licensed, and its pricing page says running models on your own hardware is included with no subscription. Cloud models on Ollama are a separate, paid option. Pick llama.cpp for the C/C++ project, LocalAI for an API on your machines, Jan for a desktop app, and Ollama when you also want that cloud price list. This is not a speed test.",
    lede: "“Best free” here means you can run the software without a licence fee the page stated. It does not mean the model file is free of its own licence, and it does not mean a benchmark. The pages below were read on 19 December 2026. A longer guide from the 2026-11-30 check is linked under Related.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Tool", "What the page said", "Licence", "Price stated"],
      rows: [
        {
          name: "llama.cpp",
          href: "https://github.com/ggml-org/llama.cpp",
          cells: [
            "The README says the goal is LLM inference in C/C++ on a wide range of hardware, locally and in the cloud, and it shows install commands for your own machine.",
            "MIT License. Copyright 2023-2026 The ggml authors.",
            "No price on the README or the LICENSE file.",
          ],
        },
        {
          name: "LocalAI",
          href: "https://github.com/mudler/LocalAI",
          cells: [
            "The README says LocalAI runs open models for chat, images, speech, and video on your own machines, and that the API speaks the OpenAI and Anthropic formats. It also says no GPU is needed, though a GPU makes it faster.",
            "MIT License.",
            "No price on the README.",
          ],
        },
        {
          name: "Jan",
          href: "https://github.com/menloresearch/jan",
          cells: [
            "The README title is “Jan - Open-source ChatGPT replacement.” It says you download and run LLMs with full control and privacy, and that everything runs locally when you want it to.",
            "The README says Apache 2.0. The LICENSE file names the Apache License, Version 2.0.",
            "No price on the README.",
          ],
        },
        {
          name: "Ollama",
          href: "https://ollama.com/pricing",
          cells: [
            "The pricing page lists Pay as you go at $0, including “Run models locally” and “No subscription,” and says you pay per token for cloud models. The FAQ says running models on your own hardware is always unlimited, and that prompt or response data is never logged or trained on.",
            "MIT License, in the repository LICENSE file. Copyright Ollama.",
            "Local runs are included. Pro is $20/month, or $16.67/month when $200 is billed annually. Max is $100/month. Team is $500/month. Enterprise is listed as custom. Those cloud plans are not required to run models locally.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere], ul: [
        "“Locally and in the cloud” on the llama.cpp README describes where the software can run. The README does not list a llama.cpp subscription.",
        "Jan's sentence “when you want it to” means the README does not claim that every mode stays on the machine. The jan.ai homepage was not the page opened for this table. The GitHub README was.",
      ] },
    ],
    related: [
      { href: "/guides/run-an-open-model-locally/", label: "How to run an open model on your own computer" },
      { href: "/vs/ollama-vs-llama-cpp/", label: "Ollama vs llama.cpp" },
      { href: "/alternatives/ollama/", label: "Alternatives to Ollama" },
      { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
    ],
    toolIds: ["llama-cpp", "localai", "jan", "ollama"],
  },
  {
    kind: "alternatives",
    slug: "claude",
    title: "Alternatives to Claude | IndexHelm",
    h1: "Alternatives to Claude",
    description: "A short verdict, then Claude's own plan prices beside chat software and local runners whose pages were read on 19 December 2026.",
    verdict: "Stay on Claude's Free plan if the $0 limits on its pricing page are enough. That page does not include Claude Code on Free. Pro is $17 per month when $200 is billed up front, or $20 billed monthly, and it includes Claude Code. If you want software you host instead of a Claude subscription, LibreChat and Open WebUI are chat windows, and Ollama and llama.cpp run models on your computer. Those are different products, not copies of Claude.",
    lede: "Claude's pricing page was read on 19 December 2026. The other rows are repositories and licence files read the same day, plus Ollama's pricing page. ChatGPT and Grok are other hosted assistants in this directory. Their pricing pages were not re-opened for this table, so their prices are not repeated here.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Option", "Use it when", "What the page said on 19 December 2026"],
      rows: [
        {
          name: "Claude",
          href: "https://claude.com/pricing",
          cells: [
            "You want Anthropic's hosted chat and you accept the plan limits.",
            "Free is $0, described as free for everyone, with limited usage every 5 hours and every week. Pro is $17 per month with annual billing ($200 billed up front) or $20 if billed monthly, and it includes Claude Code. Max is $100 per month. Ultra is $200 per month. The page says prices exclude tax and can change. It does not describe running the service on your own servers.",
          ],
        },
        {
          name: "LibreChat",
          href: "https://github.com/danny-avila/LibreChat",
          cells: [
            "You want a chat window you host, under the MIT licence.",
            "The README says LibreChat is a self-hosted AI chat platform that unifies major AI providers in one interface. The LICENSE file is the MIT License, copyright 2026 LibreChat. No seat price was in those two files.",
          ],
        },
        {
          name: "Open WebUI",
          href: "https://github.com/open-webui/open-webui",
          cells: [
            "You want a self-hosted window the README says can run offline, and you accept the branding condition.",
            "The README says it is a self-hosted platform built to run entirely offline, and that you can connect local models through Ollama or use OpenAI-compatible APIs. The licence says Open WebUI branding may not be removed, except for listed cases. One case is a deployment of no more than 50 end users in any rolling 30 days. No seat price was in the README or the licence file.",
          ],
        },
        {
          name: "Ollama",
          href: "https://ollama.com/pricing",
          cells: [
            "You want to run open models on your own computer.",
            "The repository LICENSE file is the MIT License. The pricing page says running models locally is included, with no subscription, and that cloud models are pay per token.",
          ],
        },
        {
          name: "llama.cpp",
          href: "https://github.com/ggml-org/llama.cpp",
          cells: [
            "You want the C/C++ inference project rather than a hosted chat plan.",
            "The README describes inference you install yourself. The LICENSE file is the MIT License. No price was on either file.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere], ul: [
        "The open-source alternatives to ChatGPT page is a different list. It includes Claude as a commercial hosted assistant, not as the product being replaced.",
      ] },
    ],
    related: [
      { href: "/alternatives/chatgpt/", label: "Alternatives to ChatGPT" },
      { href: "/vs/chatgpt-vs-claude/", label: "ChatGPT vs Claude" },
      { href: "/tools/claude/", label: "Claude in the directory" },
      { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
    ],
    toolIds: ["claude", "librechat", "open-webui", "ollama", "llama-cpp"],
  },
  {
    kind: "alternatives",
    slug: "ollama",
    title: "Alternatives to Ollama | IndexHelm",
    h1: "Alternatives to Ollama",
    description: "llama.cpp, LocalAI, and Jan next to Ollama, from pages read on 19 December 2026. A verdict first, then the table.",
    verdict: "Use llama.cpp when you want MIT-licensed inference and the README does not list a subscription. Use LocalAI when you want an MIT-licensed server on your machines with an OpenAI-compatible API. Use Jan when you want the Apache-2.0 desktop app its README describes. Stay with Ollama when you want its runner and you have read the cloud prices: local runs are included, and Pro is $20 per month or $200 billed annually. None of these was ranked by answer quality.",
    lede: "Ollama's pricing page and MIT licence, and the READMEs and licence files for llama.cpp, LocalAI, and Jan, were read on 19 December 2026. The Ollama versus OpenAI API page is a different comparison: a local runner next to a hosted token price.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Alternative", "Use it when", "Licence and price the page stated"],
      rows: [
        {
          name: "llama.cpp",
          href: "https://github.com/ggml-org/llama.cpp",
          cells: [
            "You want the C/C++ project and its own install path.",
            "MIT License, copyright 2023-2026 The ggml authors. The README describes inference on a wide range of hardware and does not list a price.",
          ],
        },
        {
          name: "LocalAI",
          href: "https://github.com/mudler/LocalAI",
          cells: [
            "You want an API on hardware you control, speaking the OpenAI and Anthropic formats.",
            "MIT License. The README describes models on your own machines. No price was on that README.",
          ],
        },
        {
          name: "Jan",
          href: "https://github.com/menloresearch/jan",
          cells: [
            "You want a desktop app the README calls an open-source ChatGPT replacement.",
            "Apache License, Version 2.0. The README says you download and run LLMs locally when you want to. No price was on that README.",
          ],
        },
        {
          name: "Ollama",
          href: "https://ollama.com/pricing",
          cells: [
            "You want Ollama's own app, and you have read the cloud plans.",
            "MIT License. Pay as you go is $0 and includes running models locally, with no subscription. Pro is $20/month or $16.67/month when $200 is billed annually. Max is $100/month.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere] },
    ],
    related: [
      { href: "/vs/ollama-vs-llama-cpp/", label: "Ollama vs llama.cpp" },
      { href: "/vs/ollama-vs-openai/", label: "Ollama vs the OpenAI API" },
      { href: "/best/free-local-models/", label: "Best free tools to run a model locally" },
      { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
    ],
    toolIds: ["llama-cpp", "localai", "jan", "ollama"],
  },
  {
    kind: "versus",
    slug: "ollama-vs-llama-cpp",
    pair: ["ollama", "llama-cpp"],
    title: "Ollama vs llama.cpp | IndexHelm",
    h1: "Ollama vs llama.cpp",
    description: "Ollama's pricing page and llama.cpp's README, both read on 19 December 2026. Both licence files are MIT. Not a speed comparison.",
    verdict: "Choose llama.cpp when you want the C/C++ project and a README that does not list a subscription. Choose Ollama when you want its runner and you accept a separate cloud price list: local runs are included, and Pro is $20 per month or $200 billed annually. Both LICENSE files are the MIT License. This page does not say which is faster.",
    lede: "The two pages do different jobs. llama.cpp's README describes inference software you install. Ollama's pricing page sells cloud usage and says running models on your own hardware is included. Both were read on 19 December 2026.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Field", "Ollama", "llama.cpp"],
      rows: [
        {
          name: "Licence",
          cells: [
            "MIT License. Copyright Ollama. Read from the repository LICENSE file.",
            "MIT License. Copyright 2023-2026 The ggml authors.",
          ],
        },
        {
          name: "What the page says it is",
          cells: [
            "The pricing page says you pay per token for cloud models. Pay as you go is $0 and includes “Run models locally” and “No subscription.”",
            "The README says the goal is LLM inference in C/C++ on a wide range of hardware, locally and in the cloud.",
          ],
        },
        {
          name: "Price on the page",
          cells: [
            "Pro is $20/month, or $16.67/month when $200 is billed annually. Max is $100/month. The FAQ says running models on your own hardware is always unlimited. Team is $500/month and Enterprise is custom.",
            "No price on the README or the LICENSE file.",
          ],
        },
        {
          name: "Where it runs",
          cells: [
            "Local hardware is included. The FAQ says cloud models are hosted primarily in the United States, and that prompt or response data is never logged or trained on.",
            "You install it, including with the curl command, Docker, pre-built binaries, or a build from the repository. The README does not offer a llama.cpp subscription.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere] },
    ],
    related: [
      { href: "https://ollama.com/pricing", label: "Ollama pricing, read 19 December 2026" },
      { href: "https://github.com/ggml-org/llama.cpp", label: "llama.cpp README, read 19 December 2026" },
      { href: "/alternatives/ollama/", label: "Alternatives to Ollama" },
      { href: "/tools/ollama/", label: "Ollama in the directory" },
      { href: "/tools/llama-cpp/", label: "llama.cpp in the directory" },
    ],
    toolIds: ["ollama", "llama-cpp"],
  },
  {
    kind: "versus",
    slug: "open-webui-vs-librechat",
    pair: ["open-webui", "librechat"],
    title: "Open WebUI vs LibreChat | IndexHelm",
    h1: "Open WebUI vs LibreChat",
    description: "Two self-hosted chat windows. READMEs and licence files read on 19 December 2026. LibreChat is MIT. Open WebUI adds a branding condition.",
    verdict: "Choose LibreChat when you need the MIT licence. Its LICENSE file is the MIT License, and the README describes a self-hosted chat platform for many providers. Choose Open WebUI when you want the offline self-hosted platform its README describes, and you can live with the branding rule, including the exception for 50 end users. Neither file stated a seat price. This is not a feature-completeness test.",
    lede: "Both are windows you host in front of a model. The model is separate. The README and the licence file for each project were read on 19 December 2026. Their marketing homepages were not the pages used for this table.",
    checkedLabel: citeCheckedLabel,
    citeTable: {
      columns: ["Field", "Open WebUI", "LibreChat"],
      rows: [
        {
          name: "What the README says",
          cells: [
            "A self-hosted platform built to run entirely offline. It says you can connect local models through Ollama or use OpenAI-compatible APIs.",
            "A self-hosted AI chat platform that unifies major AI providers in one interface. The feature list says the UI is inspired by ChatGPT.",
          ],
        },
        {
          name: "Licence",
          cells: [
            "The file is titled Open WebUI License. It says branding may not be removed, except for listed cases. One case is no more than 50 end users in any rolling 30 days. The others are written permission or an enterprise licence.",
            "The MIT License. Copyright 2026 LibreChat.",
          ],
        },
        {
          name: "Price in the files opened",
          cells: [
            "No seat price in the README or the licence file.",
            "No seat price in the README or the licence file.",
          ],
        },
      ],
    },
    sections: [
      { h: "How to read this", p: [noAffiliateHere], ul: [
        "A chat UI still needs a model. Ollama and llama.cpp are separate rows.",
      ] },
    ],
    related: [
      { href: "https://github.com/open-webui/open-webui", label: "Open WebUI repository, read 19 December 2026" },
      { href: "https://github.com/danny-avila/LibreChat", label: "LibreChat repository, read 19 December 2026" },
      { href: "/guides/open-source-chat-uis/", label: "Open-source chat UIs you can run yourself" },
      { href: "/tools/open-webui/", label: "Open WebUI in the directory" },
      { href: "/tools/librechat/", label: "LibreChat in the directory" },
    ],
    toolIds: ["open-webui", "librechat"],
  },
];

const slugs = new Set<string>();
for (const page of discoverPages) {
  if (slugs.has(page.slug)) throw new Error(`Duplicate discover slug ${page.slug}`);
  slugs.add(page.slug);
  if (!page.toolIds.length) throw new Error(`${page.slug} has no tools`);
  for (const id of page.toolIds) requireTool(id);
  if (page.kind === "versus") {
    if (!page.pair) throw new Error(`${page.slug} versus page needs a pair`);
    for (const id of page.pair) if (!page.toolIds.includes(id)) throw new Error(`${page.slug} pair ${id} missing from toolIds`);
  }
  if (page.citeTable) {
    if (page.checkedLabel !== citeCheckedLabel) throw new Error(`${page.slug} cite table needs the December 2026 caption`);
    if (!page.verdict) throw new Error(`${page.slug} cite page needs a verdict`);
    for (const row of page.citeTable.rows) {
      if (row.cells.length !== page.citeTable.columns.length - 1) {
        throw new Error(`${page.slug} row ${row.name} has ${row.cells.length} cells`);
      }
    }
  }
}

export const alternatives = discoverPages.filter((p) => p.kind === "alternatives");
export const versusPages = discoverPages.filter((p) => p.kind === "versus");
export const bestPages = discoverPages.filter((p) => p.kind === "best");
export const discoverBySlug = (slug: string) => discoverPages.find((p) => p.slug === slug);

export function pagesMentioning(id: string): { href: string; label: string }[] {
  const out: { href: string; label: string }[] = [];
  for (const p of discoverPages) {
    if (!p.toolIds.includes(id)) continue;
    const prefix = p.kind === "alternatives" ? "/alternatives/" : p.kind === "versus" ? "/vs/" : "/best/";
    out.push({ href: `${prefix}${p.slug}/`, label: p.h1 });
  }
  return out;
}
