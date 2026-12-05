import { requireTool } from "./tools";

export interface Block { h: string; p?: string[]; ul?: string[] }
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
}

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
