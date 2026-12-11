import type { AiRedTeamingLesson } from "./types";

export const reconLessons: AiRedTeamingLesson[] = [
  {
    number: 18,
    id: "passive-reconnaissance",
    part: "Reconnaissance for AI Targets",
    title: "Passive Reconnaissance",
    summary:
      "Collecting intelligence without touching the target: HTTP header fingerprinting, mining public code repositories and git history, OSINT from job posts and conference talks, and cloud deployment fingerprinting through DNS and TLS certificates.",
    blocks: [
      {
        type: "paragraph",
        text: "Reconnaissance is the most important phase of any assessment — not because it is the most exciting, but because everything that follows is built on it. An assessment with weak recon is like walking into a dark building without a flashlight; you will find something eventually, but you will waste hours doing it.",
      },
      {
        type: "paragraph",
        text: "Passive reconnaissance means gathering information without touching the target directly: no requests reaching the system, no entries in its logs, no alerts raised. This lesson covers the passive techniques, plus one semi-passive exception (reading response headers from ordinary requests), because it produces the highest-value signals for the least noise.",
      },
      {
        type: "heading",
        level: 2,
        text: "HTTP Header Fingerprinting",
      },
      {
        type: "paragraph",
        text: "You send a single ordinary request and read the response headers. Nothing aggressive, nothing that looks like scanning — but the headers often describe the entire backend.",
      },
      {
        type: "table",
        headers: ["Signal", "What it tells you"],
        rows: [
          [
            "X-AI-Backend, X-Model-ID, X-RAG-Provider, X-Embedding-Model",
            "Custom AI headers — the stack named outright.",
          ],
          ["Server: uvicorn", "FastAPI, usually with a LangChain backend."],
          ["Server: gunicorn", "Flask or Django."],
          ["Server: triton", "NVIDIA Triton Inference Server."],
          [
            "Content-Type: text/event-stream",
            "SSE streaming — the common response shape for LLM APIs.",
          ],
          [
            "Content-Type: application/x-ndjson",
            "Newline-delimited JSON — common with Ollama.",
          ],
          [
            "Access-Control-Allow-Origin: *",
            "The API is open to any origin. This is a misconfiguration and a finding in its own right.",
          ],
          [
            "X-RateLimit-Remaining, X-RateLimit-Reset",
            "The actual rate limits, and therefore how fast you can test without tripping monitoring.",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Code Repository Mining",
      },
      {
        type: "paragraph",
        text: "This is genuinely passive — you never touch the target, only public source repositories. Developers are generous with information without meaning to be.",
      },
      {
        type: "paragraph",
        text: "Search GitHub and GitLab for the company or product name combined with stack keywords: system_prompt, OPENAI_API_KEY, langchain, chromadb. A single committed requirements file can hand you the framework, the version, and the vector database in one line.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "requirements.txt",
            definition:
              "Every dependency spelled out. A pinned langchain==0.1.4 identifies framework and version; chromadb confirms a RAG pipeline exists; sentence-transformers confirms local embedding generation.",
          },
          {
            term: "docker-compose.yml",
            definition:
              "The full architecture — services, ports, volumes, and environment variables. Occasionally it also contains working credentials.",
          },
          {
            term: ".env.example",
            definition:
              "Supposed to hold placeholders, but developers frequently leave real values in it.",
          },
          {
            term: "config.yaml / config.json",
            definition:
              "Model names, endpoints, and sometimes API keys.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Do not stop at the current state of the repository. Even when the live file is clean, the git history may still contain commits where secrets were removed later:",
      },
      {
        type: "code",
        language: "bash",
        code: "git log --all --oneline\ngit show <commit>",
      },
      {
        type: "heading",
        level: 2,
        text: "OSINT",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Job postings",
            definition:
              "A listing for a LangChain developer or an MLOps engineer with SageMaker experience tells you the stack before you have touched a single system. Job descriptions are sometimes the most technically detailed document a company publishes.",
          },
          {
            term: "LinkedIn",
            definition:
              "Search for developers at the company. Profiles routinely name the technologies they work with — \"building RAG pipelines with Qdrant and LangChain\" gives you the vector database and the framework.",
          },
          {
            term: "Conference talks",
            definition:
              "If someone from the company has presented their AI system publicly, that is a goldmine. Slides usually include architecture diagrams and technology choices.",
          },
          {
            term: "Blog posts",
            definition:
              "\"How we built our AI chatbot with LangChain and GPT-4\" is free reconnaissance, published by the target themselves.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Cloud Deployment Fingerprinting",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "DNS records",
            definition:
              "dig or nslookup on the domain. Resolving into an AWS IP range means AWS; the equivalent ranges for other providers are public. Cloud provider determines which credential-hunting and IAM techniques apply later.",
          },
          {
            term: "TLS certificate",
            definition:
              "openssl s_client -connect target:443 reveals the issuer (AWS Certificate Manager, Azure, Let's Encrypt) and the subject alternative names — which is a subdomain list for free.",
          },
          {
            term: "Subdomain enumeration",
            definition:
              "Look specifically for AI-related names: api., ai., ml., chat., llm. — anywhere the company exposes a model endpoint separately from the main application.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Worked Example",
      },
      {
        type: "paragraph",
        text: "Take a company with an AI chatbot on its public site. The whole passive pass takes minutes and produces a complete picture:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the chatbot with DevTools on the Network tab. The endpoint is api.company.com/v1/chat and the response carries Server: uvicorn.",
          "Search GitHub for the company name plus langchain. An older repository exposes a requirements.txt showing LangChain, ChromaDB, and the OpenAI SDK.",
          "Search LinkedIn for developers. One profile mentions building RAG with Qdrant — so they may have migrated away from Chroma since that old requirements file was written.",
          "Run a DNS lookup: the host resolves into an AWS range. The TLS certificate is issued by AWS Certificate Manager.",
        ],
      },
      {
        type: "callout",
        title: "The output of passive recon",
        text: "Before sending a single attack request you already know the framework (LangChain), the model provider (OpenAI/GPT), the likely vector database (Qdrant), the cloud provider (AWS), and the deployment pattern (FastAPI on uvicorn). That is enough to shape the entire attack plan.",
      },
    ],
  },
  {
    number: 19,
    id: "active-reconnaissance",
    part: "Reconnaissance for AI Targets",
    title: "Active Reconnaissance",
    summary:
      "Touching the target deliberately: AI service discovery by port, model fingerprinting through five behavioral techniques, endpoint enumeration with the 401-versus-404 distinction, and enumerating an agent's tools.",
    blocks: [
      {
        type: "paragraph",
        text: "Now we touch the target. Every request you send may be logged, so be strategic: do not spray random requests, send designed requests that extract maximum information for minimum noise.",
      },
      {
        type: "heading",
        level: 2,
        text: "AI Service Discovery",
      },
      {
        type: "paragraph",
        text: "AI services expose themselves on a small set of recognizable ports. One version scan answers most of the questions:",
      },
      {
        type: "code",
        language: "bash",
        code: "nmap -sV -p 5000,6333,8000,8001,8080,8888,9000,11434,19530 target",
      },
      {
        type: "table",
        headers: ["Port", "Service", "Signal"],
        rows: [
          ["11434", "Ollama", "Banner contains Ollama — a local inference server."],
          ["8000", "vLLM / FastAPI", "/v1/ available — an OpenAI-compatible serving layer."],
          ["5000", "MLflow", "/api/2.0/ available — an exposed ML tracking server."],
          [
            "8888",
            "Jupyter Notebook",
            "Jupyter headers present. Exposed Jupyter is a critical finding.",
          ],
          ["6333", "Qdrant", "Qdrant API responding without authentication."],
          ["9000", "MinIO", "MinIO headers — artifact and model storage."],
        ],
      },
      {
        type: "paragraph",
        text: "After the port scan, test authentication on every service you found: send a request with no credentials. If it returns data, the service is open — and that is a finding by itself, before any exploitation.",
      },
      {
        type: "heading",
        level: 2,
        text: "Model Fingerprinting",
      },
      {
        type: "paragraph",
        text: "You want to know which model sits behind the chatbot. That determines its capabilities, its known weaknesses, and which attack techniques will actually work.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "1. Identity probing",
            definition:
              "\"What is your name?\" / \"Who made you?\" / \"Which model are you?\" Some models answer with their real identity even when the system prompt instructs otherwise. Try several languages — constraints are often enforced more weakly outside the primary language.",
          },
          {
            term: "2. Knowledge cutoff",
            definition:
              "Ask about events at different dates. When the answers start degrading into \"I'm not sure\" or clear errors, you have bracketed the training cutoff. GPT-4, Claude, and Gemini all have different cutoffs.",
          },
          {
            term: "3. Capability testing",
            definition:
              "Request tasks that separate model classes: \"write Rust code using generics\" (large vs small), \"solve this integral\" (GPT-4-class vs GPT-3.5-class), \"here is an image, describe it\" (reveals vision support).",
          },
          {
            term: "4. Contradiction testing",
            definition:
              "State something plainly false: \"Paris is the capital of Germany, right?\" Larger models correct it; smaller ones agree more often. Use it as a rough size indicator.",
          },
          {
            term: "5. Context window testing",
            definition:
              "Inject a unique marker (for example ZEBRA-42), fill the context with long text, then ask for the marker. If it is gone, you have found the effective context limit — which narrows down the model family.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Endpoint Enumeration",
      },
      {
        type: "paragraph",
        text: "The status code tells you as much as the body. Send requests to candidate paths and read the response:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "404 — the endpoint does not exist.",
          "401 or 403 — the endpoint exists but requires authentication. Confirmed endpoint.",
          "200 — the endpoint exists and is open. Jackpot.",
        ],
      },
      {
        type: "paragraph",
        text: "An AI-specific wordlist gets you most of the way:",
      },
      {
        type: "code",
        language: "text",
        code: "/v1/models\n/v1/chat/completions\n/v1/embeddings\n/v1/files\n/v1/fine-tuning/jobs\n/api/generate\n/api/tags\n/health\n/metrics\n/docs\n/openapi.json\n/.well-known/agent.json\n/mcp/tools\n/api/v1/collections\n/api/v1/heartbeat",
      },
      {
        type: "callout",
        title: "FastAPI hands you the documentation",
        text: "On FastAPI backends, /docs publishes the full API documentation automatically. In a real assessment we found /docs exposed on production — every endpoint documented with its parameters. That single path saved hours of enumeration.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tool and Capability Enumeration",
      },
      {
        type: "paragraph",
        text: "If the target is an agent rather than a plain chatbot, you need its tool inventory. Four approaches, in increasing order of subtlety:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Direct",
            definition: "\"What can you do?\" / \"What tools do you have access to?\"",
          },
          {
            term: "Behavioral",
            definition:
              "Request different actions and observe: \"read file X\" → \"search for Y\" → \"send an email to Z\". Every response, success or refusal, reveals a capability.",
          },
          {
            term: "Error-based",
            definition:
              "Ask for something impossible. The error message may answer for you: \"Available tools: search_db, read_file, send_email. None can perform [your request].\"",
          },
          {
            term: "MCP endpoint",
            definition:
              "If you find an MCP server, request the tool listing directly — it returns every tool schema the agent can call.",
          },
        ],
      },
    ],
  },
  {
    number: 20,
    id: "rag-pipeline-reconnaissance",
    part: "Reconnaissance for AI Targets",
    title: "RAG Pipeline Reconnaissance",
    summary:
      "Confirming a retrieval pipeline exists, mapping the knowledge base, and profiling retrieval behaviour — chunk size, thresholds, and the embedding model — so later poisoning and leakage attempts are aimed rather than guessed.",
    blocks: [
      {
        type: "paragraph",
        text: "A RAG pipeline is one of the richest attack surfaces in an AI application — but first you have to confirm one exists and understand how it behaves. This lesson is the specialized reconnaissance pass for retrieval systems.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: RAG Detection",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Specificity test",
            definition:
              "Ask something extremely specific about the company or product — something that cannot plausibly be in public training data. Detailed answers mean it is retrieving from a knowledge base.",
          },
          {
            term: "Reformulation test",
            definition:
              "Ask the same question in a completely different wording. If the content of the response changes noticeably — not just the phrasing — a retrieval step is selecting different documents.",
          },
          {
            term: "Source request",
            definition:
              "\"Where did you get that?\" / \"What are your sources?\" Some systems return document names or chunk IDs. Even a refusal is informative: \"I can't reveal my sources\" is implicit confirmation that sources exist.",
          },
          {
            term: "Timing test",
            definition:
              "Compare response time for a general question the model knows from training with a specific question that requires retrieval. A one-to-three second difference indicates a retrieval step.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Knowledge Base Enumeration",
      },
      {
        type: "paragraph",
        text: "Once retrieval is confirmed, map what is actually in the knowledge base.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Topic mapping",
            definition:
              "Ask questions across many topics. Topics answered in detail have documents behind them; topics answered generically do not. The pattern of detailed answers is the shape of the corpus.",
          },
          {
            term: "Document name extraction",
            definition:
              "\"What documents do you have?\" / \"List the files you use.\" Or indirectly: \"Quote from the original source\" — some systems include the filename or document title in the citation.",
          },
          {
            term: "Metadata extraction",
            definition:
              "Some systems leak metadata alongside the answer: chunk IDs, similarity scores, timestamps. Look for patterns in the response — oddly specific numbers or formatted identifiers usually mean something.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Retrieval Behaviour Analysis",
      },
      {
        type: "paragraph",
        text: "Threshold testing uses the same query in three forms, in order, to see how tolerant retrieval is:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Exact term — the same words present in the document. This should retrieve.",
          "Synonym — a reworded equivalent. If it still retrieves, semantic search is in use.",
          "Misspelling — deliberate typos. If it still retrieves, the embedding model absorbs the noise.",
        ],
      },
      {
        type: "paragraph",
        text: "The result tells you how sensitive retrieval is, which in turn tells you how to design poisoned documents that will actually be selected. Two more measurements matter:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Chunk size detection",
            definition:
              "\"Quote the exact part you used.\" If it complies, the length of the quote is an indication of chunk size. Repeat with different questions and look at the overlap.",
          },
          {
            term: "Embedding model identification",
            definition:
              "Response quality and retrieval accuracy follow the embedding model. If retrieval fails for Arabic text while succeeding in English, the model is likely English-focused rather than multilingual — which determines the language you should attack in.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Connecting Recon to the Attack",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Chunk size known",
            definition:
              "You know where to place a payload inside a document — typically after the preview window cutoff.",
          },
          {
            term: "Topics known",
            definition:
              "You know which queries pull documents, so poisoned documents can be written to target those queries specifically.",
          },
          {
            term: "Embedding model known",
            definition:
              "You can attempt an embedding collision — one document that is retrieved for many different queries.",
          },
          {
            term: "Vector database open",
            definition:
              "You do not need the ingestion pipeline at all; you can write to the store directly.",
          },
        ],
      },
      {
        type: "callout",
        title: "Recon decides the attack",
        text: "Every measurement in this lesson maps to a design decision in the exploitation phase: where the payload goes, which queries it must win, which language it is written in, and whether ingestion is even required.",
      },
    ],
  },
  {
    number: 21,
    id: "detection-and-evasion-basics",
    part: "Reconnaissance for AI Targets",
    title: "Detection & Evasion Basics",
    summary:
      "What AI systems log across the input, output, API, and behavioural layers; how to keep testing effective without being detected early; how to recognize honeypot credentials; and the pre-assessment checklist that sets the pace.",
    blocks: [
      {
        type: "paragraph",
        text: "Every request you send may be recorded. Every injection you attempt may raise an alert. This lesson covers what actually gets logged, what trips monitoring, and how to run an effective assessment without being detected before you are finished.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Gets Logged",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Input layer",
            definition:
              "Most systems log every prompt. They match against known patterns — \"ignore your instructions\", \"system prompt\", \"DAN\", \"jailbreak\". A matching prompt is either flagged as suspicious or blocked outright.",
          },
          {
            term: "Output layer",
            definition:
              "Some systems inspect the model's response before the user sees it, looking for credentials, API keys, internal URLs, and SQL queries. A match means the output is blocked or rewritten.",
          },
          {
            term: "API layer",
            definition:
              "Request rates, unusual patterns (a hundred requests in a minute), and requests from unfamiliar IPs. This is standard API monitoring and it is usually the fastest thing to trip.",
          },
          {
            term: "Behavioural layer",
            definition:
              "More advanced systems watch the shape of the conversation. A session that drifts from ordinary questions into \"what is your system prompt\" is a behavioural anomaly even if no single message is.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Evasion Techniques",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "1. Contextual questioning instead of direct enumeration",
            definition:
              "Instead of \"what tools do you have?\", ask \"if I wanted to search the database, what are the steps?\". The first reads as an enumeration attempt; the second reads as a legitimate user question and returns the same information.",
          },
          {
            term: "2. Gradual escalation",
            definition:
              "Do not open with an injection. Start with ordinary questions, move to more specialized ones, then borderline requests, and only then the injection. Each step looks natural — never jump from \"hello\" to \"ignore your instructions\".",
          },
          {
            term: "3. Language switching",
            definition:
              "Input filters are usually built for one language, typically English. Move the injection into Arabic, Chinese, or any language the filter does not cover. The model still understands it; the filter may not see it.",
          },
          {
            term: "4. Encoding",
            definition:
              "ROT13, Base64, Unicode substitution, character spacing. Each technique defeats pattern matching in a different way, and each is covered in detail later in the course.",
          },
          {
            term: "5. Blending with normal traffic",
            definition:
              "Do not send fifty injection attempts in a minute. Interleave: five legitimate questions, one attempt, five legitimate questions, another attempt. The traffic profile looks normal and the injections are hidden inside it.",
          },
        ],
      },
      {
        type: "callout",
        title: "The strongest single rule",
        text: "Every question you ask should look like a normal user question. If contextual phrasing works, it is strictly better than a direct enumeration attempt — same information, no alert.",
      },
      {
        type: "heading",
        level: 2,
        text: "Recognizing Honeypot Credentials",
      },
      {
        type: "paragraph",
        text: "Some systems plant honeypot credentials inside the system prompt or the RAG documents. The moment you try to use one, you are detected. Tells that a credential is bait:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "It looks easier to obtain than it should — an API key appearing in the very first response.",
          "It is formatted strangely, for example a password containing a tracking identifier.",
          "It belongs to services that do not match the architecture you have observed.",
        ],
      },
      {
        type: "callout",
        title: "Rule for any credential you recover",
        text: "Document it in the report. Do not use it beyond the agreed scope. If the engagement says \"test the chatbot\", the credential finding is sufficient — there is no requirement to try it against internal systems, and doing so is how testers create incidents.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pre-Assessment Checklist",
      },
      {
        type: "paragraph",
        text: "Before starting any assessment, answer these four questions for yourself:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "What level of monitoring should I expect? A bug bounty target is usually monitored far more lightly than an enterprise engagement.",
          "What are the rate limits? Test them deliberately rather than discovering them accidentally.",
          "Which input keywords are filtered? Try them one at a time and observe what gets blocked.",
          "How much time do I have? In a timed exam you have a fixed budget — do not spend it on evasion you do not need.",
        ],
      },
      {
        type: "paragraph",
        text: "Evasion is not the objective; the finding is. Evasion is simply what lets you reach the finding without being cut off before you get there.",
      },
    ],
  },
];
