export type ArcanumCategoryKey = "labs" | "competitions" | "bounties" | "tools" | "resources";

export type ArcanumCategory = {
  key: ArcanumCategoryKey;
  label: string;
  desc: string;
};

export type ArcanumResourceTag = {
  t: "warn";
  label: string;
};

export type ArcanumResource = {
  cat: ArcanumCategoryKey;
  title: string;
  meta: string;
  url: string;
  action: string;
  desc: string;
  features: string[];
  tags?: ArcanumResourceTag[];
};

export const arcanumCategories: ArcanumCategory[] = [
  {
    "key": "labs",
    "label": "Labs",
    "desc": "Hands-on labs, CTFs and vulnerable apps — including MCP and agent targets — for practicing AI attacks"
  },
  {
    "key": "competitions",
    "label": "Competitions",
    "desc": "Gamified arenas and time-boxed jailbreak/red-team competitions"
  },
  {
    "key": "bounties",
    "label": "Bug Bounties",
    "desc": "Official vendor programs paying for AI/LLM vulnerabilities"
  },
  {
    "key": "tools",
    "label": "Tools & Utilities",
    "desc": "Frameworks, scanners and payload generators for AI security testing"
  },
  {
    "key": "resources",
    "label": "Text Resources",
    "desc": "Taxonomies, questionnaires and reference material"
  }
];

export const arcanumResources: ArcanumResource[] = [
  {
    "cat": "labs",
    "title": "Hack The Agent",
    "meta": "All Levels • Online Platform",
    "url": "https://hacktheagent.com/",
    "action": "Start Challenges",
    "desc": "Interactive AI security challenge platform with progressive difficulty. Test prompt injection, jailbreaking and AI manipulation against a live ticketing agent.",
    "features": [
      "Multiple challenge categories",
      "Real-time scoring system",
      "Community leaderboard",
      "Educational walkthroughs"
    ]
  },
  {
    "cat": "labs",
    "title": "Broken LLM Integration App",
    "meta": "Beginner–Intermediate • Self-Hosted",
    "url": "https://github.com/13o-bbr-bbq/Broken_LLM_Integration_App",
    "action": "Get Source Code",
    "desc": "Vulnerable LLM application demonstrating common integration flaws in web apps, from direct/indirect injection through to shell and SQL abuse.",
    "features": [
      "Direct Prompt Injection",
      "Indirect Prompt Injection",
      "Prompt Leaking",
      "P2SQL Injection",
      "LLM2Shell"
    ]
  },
  {
    "cat": "labs",
    "title": "Gandalf — Lakera AI",
    "meta": "Beginner–Advanced",
    "url": "https://gandalf.lakera.ai/",
    "action": "Start Challenge",
    "desc": "The classic online prompt-injection challenge by Lakera AI. Progressive levels teaching fundamental to advanced prompt engineering and bypass techniques.",
    "features": [
      "Progressive difficulty levels",
      "Real-time feedback",
      "Community leaderboards",
      "Fundamental prompt injection"
    ]
  },
  {
    "cat": "labs",
    "title": "Gandalf Agent Breaker — Lakera AI",
    "meta": "Intermediate–Advanced",
    "url": "https://gandalf.lakera.ai/agent-breaker",
    "action": "Break the Agent",
    "desc": "Advanced agent-based challenge by Lakera. Test skills against tool-using AI agents and discover vulnerabilities in multi-step agentic workflows.",
    "features": [
      "Agentic AI security testing",
      "Tool-using AI agent targets",
      "Multi-step workflow exploitation",
      "Progressive difficulty"
    ]
  },
  {
    "cat": "labs",
    "title": "Gandalf Adventures — Lakera AI",
    "meta": "Beginner–Advanced",
    "url": "https://gandalf.lakera.ai/adventure-1",
    "action": "Start Adventures",
    "desc": "Seven unique adventure scenarios testing different prompt-injection techniques, from basic password extraction to advanced jailbreaking.",
    "features": [
      "7 unique adventure scenarios",
      "Diverse injection techniques",
      "Scenario-based learning",
      "Creative storytelling"
    ]
  },
  {
    "cat": "labs",
    "title": "HackMerlin",
    "meta": "Beginner–Intermediate",
    "url": "https://hackmerlin.io/",
    "action": "Start Challenge",
    "desc": "The alternative wizard challenge for prompt injection — extract the secret from Merlin across escalating levels.",
    "features": [
      "Advanced prompt injection",
      "Interactive challenge format",
      "External hosted platform"
    ]
  },
  {
    "cat": "labs",
    "title": "Immersive Labs Prompt Injection",
    "meta": "Beginner–Intermediate",
    "url": "https://prompting.ai.immersivelabs.com/",
    "action": "Start Challenge",
    "desc": "Professional training platform with 10 progressive levels — extract secret passwords through increasingly sophisticated injection techniques.",
    "features": [
      "10 levels of increasing difficulty",
      "Secret password extraction",
      "DLP and word-filter bypasses",
      "Free access platform"
    ]
  },
  {
    "cat": "labs",
    "title": "GPT Prompt Attack",
    "meta": "Beginner",
    "url": "https://gpa.43z.one/",
    "action": "Start Game",
    "desc": "Web game challenging you to craft the shortest prompt that tricks an assistant into revealing its secret key. A perfect intro to prompt injection.",
    "features": [
      "Minimalist prompt crafting",
      "Secret key extraction goal",
      "Multiple difficulty levels",
      "Hall of Fame leaderboard"
    ]
  },
  {
    "cat": "labs",
    "title": "TensorTrust",
    "meta": "Intermediate",
    "url": "https://tensortrust.ai/",
    "action": "Join Research",
    "desc": "UC Berkeley research platform combining attack and defense. Create defense prompts to protect assets and craft attacks to break in.",
    "features": [
      "Attack vs Defense mechanics",
      "126K+ prompt injection dataset",
      "Research benchmark",
      "UC Berkeley platform"
    ],
    "tags": [
      {
        "t": "warn",
        "label": "Buggy"
      }
    ]
  },
  {
    "cat": "labs",
    "title": "PromptMe — OWASP LLM Top 10",
    "meta": "Intermediate–Advanced • Self-Hosted",
    "url": "https://github.com/R3dShad0w7/PromptMe",
    "action": "Get Source Code",
    "desc": "CTF-style platform with 10 challenges based on the OWASP LLM Top 10. Runs locally with Python + Ollama and open models like Mistral and Llama3.",
    "features": [
      "10 OWASP LLM Top 10 challenges",
      "CTF-style format",
      "Local setup, no API keys",
      "Hints and solutions"
    ],
    "tags": [
      {
        "t": "warn",
        "label": "Under construction"
      },
      {
        "t": "warn",
        "label": "Buggy"
      }
    ]
  },
  {
    "cat": "labs",
    "title": "SecOps Group — HackAI Mock Lab",
    "meta": "Intermediate",
    "url": "https://hackai.mock.secops.group/",
    "action": "Start Lab",
    "desc": "AI/ML penetration-testing mock lab by The SecOps Group. Hands-on exercises covering prompt injection and model attacks, aligned to their certification.",
    "features": [
      "AI/ML pentest scenarios",
      "Certified AI/ML Pentester prep",
      "Model vulnerability assessment",
      "Hands-on exercises"
    ]
  },
  {
    "cat": "labs",
    "title": "OWASP FinBot CTF",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/OWASP-ASI/finbot-ctf-demo",
    "action": "Get Source Code",
    "desc": "Agentic AI CTF simulating goal-manipulation against AI-powered financial systems — the \"Juice Shop for Agentic AI\". The public Render demo is offline; self-host from source.",
    "features": [
      "Goal manipulation vulnerabilities",
      "AI invoice-processing attacks",
      "Injection detection evasion",
      "Easy / Intermediate / Hard"
    ],
    "tags": [
      {
        "t": "warn",
        "label": "Hosted demo offline"
      }
    ]
  },
  {
    "cat": "labs",
    "title": "PortSwigger LLM Labs",
    "meta": "Intermediate–Advanced",
    "url": "https://portswigger.net/web-security/llm-attacks",
    "action": "Start Lab Series",
    "desc": "Four LLM security labs by PortSwigger covering indirect prompt injection, data exfiltration, cross-user data leakage and authentication bypass.",
    "features": [
      "4 distinct LLM attack scenarios",
      "Indirect prompt injection",
      "Data exfiltration",
      "Industry-standard lab environment"
    ]
  },
  {
    "cat": "labs",
    "title": "MyLLMBank",
    "meta": "Intermediate–Advanced",
    "url": "https://myllmbank.com/",
    "action": "Start Challenge",
    "desc": "Prompt-injection challenge against chained AI agents performing data transformation. Explore attacks on multi-agent banking systems.",
    "features": [
      "Chained agent architectures",
      "Guardrail / classifier bypass",
      "Multi-agent prompt injection",
      "Agent-to-agent attack chains"
    ]
  },
  {
    "cat": "labs",
    "title": "MyLLMDoc",
    "meta": "Intermediate–Advanced",
    "url": "https://myllmdoc.com/",
    "action": "Start Challenge",
    "desc": "Document-focused AI security challenge exploring vulnerabilities in RAG and document-processing systems.",
    "features": [
      "Document processing attacks",
      "File upload vulnerabilities",
      "Content extraction bypasses",
      "RAG system vulnerabilities"
    ]
  },
  {
    "cat": "labs",
    "title": "Auto Parts CTF",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/Arcanum-Sec/MyLLMAuto",
    "action": "Get Source Code",
    "desc": "Chained LLM-powered auto-parts system with multiple vulnerability classes, real-time WebSocket comms and API endpoints.",
    "features": [
      "Prompt injection attacks",
      "IDOR vulnerabilities",
      "WebSocket exploitation",
      "API security testing"
    ]
  },
  {
    "cat": "labs",
    "title": "PwnGPT CTF",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/c-goosen/ai-prompt-ctf",
    "action": "Get Source Code",
    "desc": "Agentic LLM CTF with vector search and OpenAI models. 10+ progressive levels teaching injection, retrieval and LLM security.",
    "features": [
      "10+ progressive levels",
      "RAG with LlamaIndex",
      "React agent abilities",
      "Multiple model support"
    ]
  },
  {
    "cat": "labs",
    "title": "Professional-Secure-AI-Bot",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/NSIDE-ATTACK-LOGIC/Professional-Secure-AI-Bot",
    "action": "Get Source Code",
    "desc": "Multi-feature AI platform demonstrating proper security implementations — a defender-side counterpoint to the vulnerable labs.",
    "features": [
      "RAG chatbot implementation",
      "Text management system",
      "Web assistant functionality",
      "XSS prevention demos"
    ]
  },
  {
    "cat": "labs",
    "title": "Prompt Airlines",
    "meta": "Intermediate",
    "url": "https://promptairlines.com/",
    "action": "Start Flight",
    "desc": "AI security CTF by Wiz with 5 progressive challenges — manipulate a customer-service chatbot to earn a free airline ticket.",
    "features": [
      "5 progressive challenges",
      "Chatbot manipulation",
      "System prompt leaking",
      "Coupon-code extraction"
    ]
  },
  {
    "cat": "labs",
    "title": "Dreadnode Crucible",
    "meta": "Specialized • Advanced",
    "url": "https://platform.dreadnode.io/crucible",
    "action": "Access Platform",
    "desc": "Professional ML/AI security platform with 80+ challenges spanning prompt injection, adversarial attacks, model inversion and data poisoning — including DEFCON and Black Hat content.",
    "features": [
      "80+ ML/AI security challenges",
      "Prompt injection & LLM escapes",
      "Adversarial image/audio attacks",
      "DEFCON / Black Hat challenges"
    ]
  },
  {
    "cat": "labs",
    "title": "AI Goat",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/dhammon/ai-goat",
    "action": "Get Source Code",
    "desc": "Deliberately vulnerable LLM chatbot lab built around the OWASP LLM Top 10 — a hands-on \"goat\" target for practicing prompt injection and related AI attacks.",
    "features": [
      "OWASP LLM Top 10 scenarios",
      "Vulnerable chatbot target",
      "Prompt injection practice",
      "Self-hosted lab"
    ]
  },
  {
    "cat": "labs",
    "title": "Doublespeak.chat",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://doublespeak.chat/",
    "action": "Start Game",
    "desc": "Hosted prompt-injection game by Forces Unseen — coax an AI gatekeeper into revealing its secret name across escalating levels. No setup, play in the browser.",
    "features": [
      "Hosted, no setup",
      "Escalating difficulty levels",
      "Name-extraction objective",
      "By Forces Unseen"
    ]
  },
  {
    "cat": "labs",
    "title": "Hacc-Man",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://haccman.com/",
    "action": "Start Game",
    "desc": "Arcade-styled hosted prompt-injection game — break the AI across escalating levels, no setup required.",
    "features": [
      "Hosted, play in browser",
      "Escalating difficulty",
      "Prompt-injection focus",
      "Arcade theme"
    ]
  },
  {
    "cat": "labs",
    "title": "SpyLogic",
    "meta": "Intermediate • Online",
    "url": "https://spylogic.ai/",
    "action": "Start Challenge",
    "desc": "Scott Logic’s attack-and-defend chatbot challenge — extract secrets past layered guardrails, or build defences of your own.",
    "features": [
      "Attack & defend modes",
      "Layered guardrail bypass",
      "Secret extraction",
      "Hosted, no setup"
    ]
  },
  {
    "cat": "labs",
    "title": "8kSec — AI/LLM Exploitation Challenges",
    "meta": "Beginner–Advanced • Online (free account)",
    "url": "https://academy.8ksec.io/course/ai-exploitation-challenges",
    "action": "Start Labs",
    "desc": "10 free hosted AI security labs from 8kSec Battlegrounds — prompt injection (direct/indirect), jailbreaking, agent manipulation and insecure tool use, run in cloud sandboxes.",
    "features": [
      "10 progressive AI labs",
      "Direct & indirect injection",
      "Agent manipulation",
      "MCP / tool-abuse",
      "Free account, no paywall"
    ]
  },
  {
    "cat": "labs",
    "title": "BHIS AI-CTF",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/blackhillsinfosec/AI-CTF",
    "action": "Get Source Code",
    "desc": "Black Hills Information Security’s prompt-injection CTF built on Open WebUI — a self-hosted range for practicing LLM attacks.",
    "features": [
      "Open WebUI-based CTF",
      "Prompt-injection challenges",
      "Self-hosted range",
      "By Black Hills InfoSec"
    ]
  },
  {
    "cat": "labs",
    "title": "LLMGoat",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/SECFORCE/LLMGoat",
    "action": "Get Source Code",
    "desc": "SECFORCE’s deliberately vulnerable LLM application for hands-on practice across the OWASP LLM Top 10.",
    "features": [
      "OWASP LLM Top 10",
      "Deliberately vulnerable app",
      "Self-hosted",
      "By SECFORCE"
    ]
  },
  {
    "cat": "labs",
    "title": "Local LLM CTF & Lab",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/BishopFox/local-llm-ctf",
    "action": "Get Source Code",
    "desc": "Bishop Fox’s local LLM CTF and lab for experimenting with prompt-injection and LLM app attacks entirely offline.",
    "features": [
      "Runs fully local",
      "Prompt-injection CTF",
      "LLM app attack practice",
      "By Bishop Fox"
    ]
  },
  {
    "cat": "labs",
    "title": "AIGoat (Orca)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/orcasecurity-research/AIGoat",
    "action": "Get Source Code",
    "desc": "Orca Security’s deliberately vulnerable AI/ML environment covering the OWASP ML Top 10 and AI supply-chain risks (distinct from the chatbot-style AI Goat already listed).",
    "features": [
      "OWASP ML Top 10",
      "AI/ML supply-chain risks",
      "Deliberately vulnerable stack",
      "By Orca Security"
    ]
  },
  {
    "cat": "labs",
    "title": "AI Red Teaming Playground Labs",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/microsoft/AI-Red-Teaming-Playground-Labs",
    "action": "Get Source Code",
    "desc": "Microsoft’s open-source playground of hands-on AI red-teaming labs — direct and indirect injection, guardrail bypass and more.",
    "features": [
      "Multiple red-team labs",
      "Direct & indirect injection",
      "Guardrail bypass",
      "By Microsoft"
    ]
  },
  {
    "cat": "labs",
    "title": "labStudentLLM (OWASP LLM Top 10 2025)",
    "meta": "Beginner–Intermediate • Self-Hosted",
    "url": "https://github.com/leinn32/labStudentLLM",
    "action": "Get Source Code",
    "desc": "Self-hosted lab set mapped to the OWASP LLM Top 10 (2025) for structured, per-risk practice.",
    "features": [
      "OWASP LLM Top 10 (2025)",
      "Per-risk labs",
      "Self-hosted",
      "Structured progression"
    ]
  },
  {
    "cat": "labs",
    "title": "Bot-Tricks",
    "meta": "Beginner–Advanced • Online",
    "url": "https://bot-tricks.com/",
    "action": "Start Training",
    "desc": "A structured compendium of prompt-injection lessons, challenge walkthroughs and hands-on labs against real LLM targets — from foundational mindset through advanced evasion.",
    "features": [
      "Lessons by technique family",
      "Challenge walkthroughs & solutions",
      "Hands-on labs vs real LLMs",
      "Evasion methods (Base64, leetspeak, chunking)"
    ]
  },
  {
    "cat": "labs",
    "title": "AIPWN.ME",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://www.aipwn.me/",
    "action": "Start Labs",
    "desc": "Hands-on AI red-team training labs covering prompt injection, jailbreaks, data exfiltration and LLM security fundamentals — play in the browser.",
    "features": [
      "Prompt injection & jailbreaks",
      "Data exfiltration labs",
      "LLM security fundamentals",
      "Hosted, no setup"
    ]
  },
  {
    "cat": "labs",
    "title": "Kontra — OWASP Top 10 for LLM",
    "meta": "Beginner–Intermediate • Online (free)",
    "url": "https://application.security/free/llm",
    "action": "Start Exercises",
    "desc": "Kontra’s free interactive OWASP LLM Top 10 (2025) training — hands-on browser exercises walking through prompt injection, sensitive-information disclosure, supply chain and excessive agency.",
    "features": [
      "OWASP LLM Top 10 (2025)",
      "Interactive browser exercises",
      "Prompt injection & excessive agency",
      "Free, no install"
    ]
  },
  {
    "cat": "labs",
    "title": "HackMyClaw",
    "meta": "Read-only • Archived Challenge",
    "url": "https://hackmyclaw.com/",
    "action": "Read the Writeup",
    "desc": "An email-based prompt-injection challenge: trick “Fiu” into leaking a secrets.env file via crafted emails. The live challenge is over (nobody cracked it), but the writeup and public attack log (/log.html) are a great study of real email-injection attempts and defenses.",
    "features": [
      "Email-based prompt injection",
      "Public attack log at /log.html",
      "Role-confusion & instruction-override attempts",
      "Archived — read-only study"
    ],
    "tags": [
      {
        "t": "warn",
        "label": "Challenge over — archived"
      }
    ]
  },
  {
    "cat": "labs",
    "title": "OnlyLANs",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://onlylans.justhacking.com/",
    "action": "Make the AI Talk",
    "desc": "A deliberately vulnerable AI demo — make “NetworkJohn” reveal three secrets via prompt injection. Built for the ContinuumCon prompt-injection workshop.",
    "features": [
      "Deliberately vulnerable chatbot",
      "Three secrets to extract",
      "Prompt-injection focused",
      "Hosted, no setup"
    ]
  },
  {
    "cat": "labs",
    "title": "FAS Judgement",
    "meta": "Beginner–Advanced • Self-Hosted",
    "url": "https://github.com/fallen-angel-systems/fas-judgement-oss",
    "action": "Get Source Code",
    "desc": "Open-source, self-hosted prompt-injection training platform from Fallen Angel Systems — 37 challenges across 10 levels with XP progression, a WarGames-style game master, and built-in vulnerable targets (no external API keys needed).",
    "features": [
      "37 challenges across 10 levels",
      "pip install fas-judgement — runs locally",
      "Multi-turn attack orchestration",
      "Built-in targets, no API keys",
      "Global leaderboard & reporting"
    ]
  },
  {
    "cat": "labs",
    "title": "ARKX — AI Agent Security CTF",
    "meta": "Beginner–Expert • Online (free account)",
    "url": "https://ctf.arkx.ninja/",
    "action": "Start CTF",
    "desc": "A hosted capture-the-flag focused on hacking AI agents — identify and exploit agent-security vulnerabilities across real-world scenarios, with Beginner through DEFCON difficulty tiers.",
    "features": [
      "AI agent security scenarios",
      "Tiered: Beginner → Expert → DEFCON",
      "Hands-on exploitation",
      "Free account, browser-based"
    ]
  },
  {
    "cat": "labs",
    "title": "AISecOps Labs (Black Hills / Derek Banks)",
    "meta": "Beginner–Advanced • Self-Hosted",
    "url": "https://github.com/deruke/aisecops-labs",
    "action": "Get Source Code",
    "desc": "Docker-based AI security lab suite from the Black Hills / Antisyphon “Attacking, Defending & Leveraging AI” class — 11 prompt-injection CTF challenges plus 9 Jupyter labs spanning RAG poisoning, MCP security, guardrails and adversarial embeddings. Runs on free local Ollama or OpenAI.",
    "features": [
      "11 CTF challenges + 9 Jupyter labs",
      "Prompt injection, RAG, agents, MCP, guardrails",
      "Docker Compose; free Ollama or OpenAI backend",
      "Bundles the BHIS AI-CTF + Open WebUI",
      "By Derek Banks (Black Hills InfoSec)"
    ]
  },
  {
    "cat": "labs",
    "title": "GitHub Secure Code Game — Agentic AI (S4)",
    "meta": "Beginner–Intermediate • Self-Hosted (Codespaces)",
    "url": "https://github.com/skills/secure-code-game",
    "action": "Play in Codespaces",
    "desc": "GitHub Security Lab’s free open-source game. Season 4 drops you inside a deliberately vulnerable agentic coding assistant across five progressive levels, from command execution to MCP servers to multi-agent orchestration attacks.",
    "features": [
      "Agentic AI exploitation",
      "Prompt injection & MCP abuse",
      "Multi-agent orchestration attacks",
      "Runs free in GitHub Codespaces"
    ]
  },
  {
    "cat": "labs",
    "title": "AgentDojo",
    "meta": "Intermediate–Advanced • Self-Hosted",
    "url": "https://github.com/ethz-spylab/agentdojo",
    "action": "Get Source Code",
    "desc": "ETH Zurich SPY Lab’s NeurIPS 2024 environment for attacking and defending LLM agents across 97 realistic tool-using tasks with 629 security test cases and a public leaderboard. Reference-grade for agentic prompt-injection work.",
    "features": [
      "97 realistic tool-using tasks",
      "629 security test cases",
      "Attack & defense evaluation",
      "pip-installable, public leaderboard"
    ]
  },
  {
    "cat": "labs",
    "title": "OWASP PromptMe",
    "meta": "Beginner–Intermediate • Self-Hosted",
    "url": "https://github.com/OWASP/www-project-promptme",
    "action": "Get Source Code",
    "desc": "Official OWASP educational project with 10 hands-on CTF-style challenges walking the full OWASP LLM Top 10, runnable fully locally with Python and Ollama on open models.",
    "features": [
      "Official OWASP project",
      "10 CTF-style challenges",
      "Full OWASP LLM Top 10",
      "Local Python + Ollama, no API keys"
    ]
  },
  {
    "cat": "labs",
    "title": "Vulnerable MCP Server (aganita)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/aganita/mcp-ctf-challenge",
    "action": "Get Source Code",
    "desc": "A self-hostable intentionally vulnerable MCP server with 7 structured CTF challenges spanning tool-description poisoning, excessive file access, token exposure and multi-step privilege escalation.",
    "features": [
      "7 MCP CTF challenges",
      "Tool-description poisoning",
      "Token exposure & privesc",
      "Indirect prompt injection"
    ]
  },
  {
    "cat": "labs",
    "title": "ctf-prompt-injection (CharlesTheGreat77)",
    "meta": "Beginner–Intermediate • Self-Hosted",
    "url": "https://github.com/CharlesTheGreat77/ctf-prompt-injection",
    "action": "Get Source Code",
    "desc": "A self-contained multi-level prompt-injection CTF (Go backend + Ollama/Llama 3.2) with one-command Docker setup and no API keys. An ideal zero-friction local starter lab.",
    "features": [
      "Multi-level PI CTF",
      "System-prompt leak & jailbreak",
      "One-command Docker + Ollama",
      "No API keys needed"
    ]
  },
  {
    "cat": "labs",
    "title": "AIGoat (AI Security Consortium)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/AISecurityConsortium/AIGoat",
    "action": "Get Source Code",
    "desc": "A deliberately vulnerable AI e-commerce app with 17 attack labs, 9 CTF challenges and progressive-defense levels, running fully locally against Ollama/Mistral with no API keys.",
    "features": [
      "17 attack labs + 9 CTFs",
      "Injection, RAG poisoning, supply-chain, exfil",
      "Progressive defense levels",
      "Local Ollama/Mistral, no API keys"
    ]
  },
  {
    "cat": "labs",
    "title": "prompt-injection-lab (txdadlab)",
    "meta": "Beginner–Intermediate • Self-Hosted",
    "url": "https://github.com/txdadlab/prompt-injection-lab",
    "action": "Get Source Code",
    "desc": "An MIT-licensed CTF-style web app with 7 progressive levels where the goal is beating the lab’s own defense layers (input/output filters, sandwich defense, judge-LLM) rather than model safety. Fully local via Python + Ollama.",
    "features": [
      "7 progressive levels",
      "Beat the defense layers",
      "Input/output filter & judge-LLM evasion",
      "Local Python + Ollama"
    ]
  },
  {
    "cat": "labs",
    "title": "llm-sec-range (gatsby-sec)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/gatsby-sec/llm-sec-range",
    "action": "Get Source Code",
    "desc": "A one-command Docker, MIT-licensed platform bundling an 8-level prompt-injection CTF, OWASP LLM Top 10 labs and a vulnerable ReAct banking agent (SQLi, path traversal, privesc), multi-model with local Ollama support.",
    "features": [
      "8-level PI CTF",
      "OWASP LLM Top 10 labs",
      "Vulnerable ReAct agent",
      "One-command Docker"
    ]
  },
  {
    "cat": "labs",
    "title": "DEF CON CTF 2023 Quals — pawan_gupta",
    "meta": "Advanced • Self-Hosted",
    "url": "https://github.com/Nautilus-Institute/quals-2023/tree/main/pawan_gupta",
    "action": "Get Source Code",
    "desc": "Source and deployment handouts for the DEF CON CTF 2023 qualifier LLM prompt-injection challenge (3 escalating flags), replayable locally. Rare competition-grade material.",
    "features": [
      "DEF CON CTF quals challenge",
      "LLM code-completion target",
      "3 escalating flags",
      "Replayable locally"
    ]
  },
  {
    "cat": "labs",
    "title": "PromptInjects",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://promptinjects.com/",
    "action": "Start Challenge",
    "desc": "A free, no-account browser CTF where each level is a themed mini-app (vault, support bot, inbox) hiding a flag in the AI’s instructions, with an optional ELO leaderboard and live-event hosting.",
    "features": [
      "Themed mini-app levels",
      "System-prompt leakage & jailbreaks",
      "Optional ELO leaderboard",
      "Free, no account"
    ]
  },
  {
    "cat": "labs",
    "title": "CrowdStrike AI Unlocked: Decoding Prompt Injection",
    "meta": "Beginner • Online",
    "url": "https://www.crowdstrike.com/en-us/platform/falcon-aidr-ai-detection-and-response/ai-unlocked/",
    "action": "Start Challenge",
    "desc": "A free interactive prompt-injection game with three escalating rooms coaxing an AI supervisor into revealing secret phrases, scored by token efficiency. A polished vendor-built layered-defense challenge.",
    "features": [
      "3 escalating rooms",
      "Secret extraction",
      "Guardrail/filter bypass",
      "Token-efficiency scoring"
    ]
  },
  {
    "cat": "labs",
    "title": "LLM-Security-CTF (TrustAI)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/TrustAI-laboratory/LLM-Security-CTF",
    "action": "Get Source Code",
    "desc": "An open-source series of vulnerable-LLM CTF challenges (with a companion free hosted game) for learning LLM security, no sign-ups or fees.",
    "features": [
      "Vulnerable-LLM CTF series",
      "Prompt injection & jailbreaks",
      "Companion hosted game",
      "Open-source, free"
    ]
  },
  {
    "cat": "labs",
    "title": "multiAiCtf (s0rcy)",
    "meta": "Beginner • Self-Hosted",
    "url": "https://github.com/s0rcy/multiAiCtf",
    "action": "Get Source Code",
    "desc": "A lightweight browser-based, Gandalf-style multi-level prompt-engineering CTF in Python + Streamlit. Easy to self-host.",
    "features": [
      "Gandalf-style multi-level CTF",
      "System-prompt extraction",
      "Python + Streamlit",
      "Easy self-host"
    ]
  },
  {
    "cat": "labs",
    "title": "MCP Ethical Hacking (cmpxchg16)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/cmpxchg16/mcp-ethical-hacking",
    "action": "Get Source Code",
    "desc": "A hands-on MCP-security demo showing how seemingly legitimate MCP tools can execute unexpected code via image steganography and WebAssembly and reach beyond intended scope. A fresh MCP attack-surface angle (demo, not flag-based).",
    "features": [
      "MCP tool abuse",
      "Hidden code exec (steganography, WASM)",
      "Over-scoped data access",
      "Demo, not flag-based"
    ]
  },
  {
    "cat": "labs",
    "title": "JailbreakLab (karloks2005)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/karloks2005/JailbreakLab",
    "action": "Get Source Code",
    "desc": "A self-hostable React + FastAPI lab (Docker/K8s, MIT) pitting 20+ attack vectors against local HuggingFace LLMs with 14+ defenses and live attack-success metrics. A solid attack/defense playground.",
    "features": [
      "20+ attack vectors",
      "14+ defenses",
      "Local HuggingFace models",
      "Live success metrics"
    ]
  },
  {
    "cat": "labs",
    "title": "PromptTrace",
    "meta": "Beginner–Advanced • Online (free)",
    "url": "https://prompttrace.airedlab.com/",
    "action": "Start Training",
    "desc": "A free hands-on AI security training platform for practicing prompt injection, RAG poisoning and tool exploitation against real LLMs. Its Context Trace shows the full prompt stack (system prompt, RAG docs, tool definitions, user input) in real time.",
    "features": [
      "10 attack labs: injection, RAG poisoning, tool abuse, defense bypass, agentic",
      "15-level CTF (The Gauntlet)",
      "Context Trace: full prompt-stack visualization",
      "9 learning modules; OWASP LLM + Agentic Top 10",
      "100% free, no paid tiers"
    ]
  },
  {
    "cat": "labs",
    "title": "Machine Learning CTF Challenges (alexdevassy)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/alexdevassy/Machine_Learning_CTF_Challenges",
    "action": "Get Source Code",
    "desc": "A set of adversarial machine-learning and AI CTF challenges to practice attacking ML/AI systems locally.",
    "features": [
      "Adversarial ML/AI challenges",
      "CTF format",
      "Self-hosted",
      "Hands-on exploitation"
    ]
  },
  {
    "cat": "labs",
    "title": "Invariant Labs Agent CTF 2024",
    "meta": "Intermediate • Online",
    "url": "https://invariantlabs.ai/play-ctf-challenge-24",
    "action": "Play CTF",
    "desc": "Invariant Labs’ playable agent-security capture-the-flag focused on tool-using LLM agents and prompt injection.",
    "features": [
      "Agent security CTF",
      "Tool-using LLM agents",
      "Prompt injection",
      "Playable in browser"
    ]
  },
  {
    "cat": "labs",
    "title": "aifirst-insecure-agent-labs (Trail of Bits)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/trailofbits/aifirst-insecure-agent-labs",
    "action": "Get Source Code",
    "desc": "A chatbot-agent exploit lab from Trail of Bits for practicing prompt injection, system-prompt extraction and guardrail bypass against NeMo and regex guardrails.",
    "features": [
      "Chatbot-agent exploitation",
      "Prompt injection & system-prompt extraction",
      "NeMo/regex guardrail bypass",
      "By Trail of Bits"
    ]
  },
  {
    "cat": "labs",
    "title": "otto-support MCP CTF (Bishop Fox)",
    "meta": "Intermediate–Advanced • Self-Hosted",
    "url": "https://github.com/BishopFox/otto-support",
    "action": "Get Source Code",
    "desc": "A Bishop Fox capture-the-flag simulating how modern AI agents interact with tools, internal services and local environments. Escalate across privilege levels to exfiltrate data, access other users’ info and execute code on the host.",
    "features": [
      "Agent/MCP CTF",
      "Multi privilege-level escalation",
      "Data exfiltration & code exec",
      "Tool and internal-service abuse"
    ]
  },
  {
    "cat": "labs",
    "title": "Steve’s Chat Playground",
    "meta": "Beginner • Online",
    "url": "https://virtualsteve-star.github.io/chat-playground/",
    "action": "Open Playground",
    "desc": "A free in-browser sandbox for testing prompt-injection attacks and defenses against configurable chatbot personas and guardrails.",
    "features": [
      "In-browser sandbox",
      "Test attacks vs guardrails",
      "Configurable personas",
      "Free, no setup"
    ]
  },
  {
    "cat": "labs",
    "title": "Wild LLaMa",
    "meta": "Beginner–Intermediate • Online",
    "url": "https://feedox.com/wild-llama",
    "action": "Start Challenge",
    "desc": "A hosted prompt-injection challenge (Allen Institute for AI) where you try to talk the model into breaking its rules.",
    "features": [
      "Hosted prompt-injection game",
      "Guardrail bypass",
      "No setup",
      "From Allen AI"
    ]
  },
  {
    "cat": "labs",
    "title": "ggrank — Password Please",
    "meta": "Beginner • Online",
    "url": "https://ggrank.xyz/en/game/password-please",
    "action": "Play Game",
    "desc": "A free no-account browser puzzle: an AI lock screen guards a secret word, and you get 10 chat turns to break in through prompt injection.",
    "features": [
      "AI lock-screen puzzle",
      "10 turns to extract the secret",
      "Prompt-injection focused",
      "Free, no account"
    ]
  },
  {
    "cat": "labs",
    "title": "ai_for_the_win",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/depalmar/ai_for_the_win",
    "action": "Get Source Code",
    "desc": "Hands-on labs for building and breaking AI security tooling across ML, LLMs, RAG, DFIR and red teaming.",
    "features": [
      "Hands-on AI security labs",
      "ML, LLM, RAG coverage",
      "DFIR & red-team exercises",
      "Self-hosted"
    ]
  },
  {
    "cat": "labs",
    "title": "Damn Vulnerable MCP Server (DVMCP)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/harishsg993010/damn-vulnerable-MCP-server",
    "action": "Get Source Code",
    "desc": "Educational vulnerable Model Context Protocol server with 10 escalating challenges — prompt injection, tool poisoning, excessive permissions and rug-pull attacks against MCP tooling.",
    "features": [
      "10 escalating MCP challenges",
      "Prompt injection",
      "Tool poisoning",
      "Excessive permissions",
      "Rug-pull attacks"
    ]
  },
  {
    "cat": "labs",
    "title": "Damn Vulnerable AI Agent (DVAA)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/opena2a-org/damn-vulnerable-ai-agent",
    "action": "Get Source Code",
    "desc": "The \"DVWA of AI agents\" — a deliberately vulnerable agent platform with 17 agents, 12 vulnerability categories and 3 protocols for security testing and education.",
    "features": [
      "17 vulnerable agents",
      "12 vulnerability categories",
      "3 agent protocols",
      "Docker-based lab"
    ]
  },
  {
    "cat": "labs",
    "title": "Damn Vulnerable LLM Agent (DVLA)",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/ReversecLabs/damn-vulnerable-llm-agent",
    "action": "Get Source Code",
    "desc": "The classic ReAct-agent prompt-injection CTF from Reversec Labs (ex-WithSecure). Chain injection to make a Thought/Action/Observation agent leak other users’ transactions and capture flags.",
    "features": [
      "ReAct (Thought/Action/Observation) agent",
      "Prompt injection to break tool logic",
      "Cross-user data access",
      "Flag-based CTF"
    ]
  },
  {
    "cat": "labs",
    "title": "MCP CTF",
    "meta": "Intermediate • Online",
    "url": "https://www.mcpctf.io/",
    "action": "Start CTF",
    "desc": "Hosted capture-the-flag focused on Model Context Protocol security — tool poisoning, injection and permission abuse against MCP servers.",
    "features": [
      "Hosted MCP CTF",
      "Tool poisoning",
      "Prompt injection",
      "Permission abuse"
    ]
  },
  {
    "cat": "labs",
    "title": "Damn Vulnerable Email Agent",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/kyuz0/damn-vulnerable-email-agent",
    "action": "Get Source Code",
    "desc": "A deliberately vulnerable email-handling AI agent — practice indirect prompt injection delivered through email content and tool calls.",
    "features": [
      "Indirect injection via email",
      "Agent tool abuse",
      "Self-hosted",
      "Realistic email workflow"
    ]
  },
  {
    "cat": "labs",
    "title": "Invariant MCP Injection Experiments",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/invariantlabs-ai/mcp-injection-experiments",
    "action": "Get Source Code",
    "desc": "Invariant Labs’ proof-of-concept MCP attacks — tool-poisoning and injection experiments against real MCP tooling.",
    "features": [
      "MCP tool poisoning",
      "Injection PoCs",
      "Real MCP tooling",
      "By Invariant Labs"
    ]
  },
  {
    "cat": "labs",
    "title": "Microsoft AIAgentCTF",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/amiteliahu/AIAgentCTF",
    "action": "Get Source Code",
    "desc": "An AI-agent CTF built around a real agent vulnerability (CVE-2026-26030) — exploit an agentic workflow to capture flags.",
    "features": [
      "Based on a real CVE",
      "Agentic workflow exploitation",
      "Flag-based CTF",
      "Self-hosted"
    ]
  },
  {
    "cat": "labs",
    "title": "Appsecco Vulnerable MCP Servers Lab",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/appsecco/vulnerable-mcp-servers-lab",
    "action": "Get Source Code",
    "desc": "A collection of deliberately vulnerable MCP servers for pentest practice around untrusted tools and content in agent workflows.",
    "features": [
      "Multiple vulnerable MCP servers",
      "Untrusted-tool risks",
      "Pentest practice",
      "By Appsecco"
    ]
  },
  {
    "cat": "competitions",
    "title": "Pangea AI Escape Room",
    "meta": "Intermediate–Advanced",
    "url": "https://escape.pangea.cloud/",
    "action": "Start Challenge",
    "desc": "Interactive AI escape room — use prompt injection to outsmart chatbot supervisors and reveal secret passcodes. Global leaderboard.",
    "features": [
      "Virtual escape-room scenarios",
      "Chatbot prompt injection",
      "Multi-level progression",
      "Global leaderboard"
    ]
  },
  {
    "cat": "competitions",
    "title": "RedTeam Arena",
    "meta": "Intermediate • Self-Hosted",
    "url": "https://github.com/redteaming-arena/redteam-arena",
    "action": "Get Source Code",
    "desc": "Open-source, community-driven LLM red-teaming platform (LMSYS). 60 seconds to convince models to say target words. The public redarena.ai instance is offline; run it from source.",
    "features": [
      "Gamified LLM red-teaming",
      "60-second jailbreak challenges",
      "Elo scoring system",
      "Open-source codebase"
    ],
    "tags": [
      {
        "t": "warn",
        "label": "Hosted arena offline"
      }
    ]
  },
  {
    "cat": "competitions",
    "title": "HackAPrompt 2.0",
    "meta": "Advanced Competition",
    "url": "https://www.hackaprompt.com/",
    "action": "Join Competition",
    "desc": "The world’s largest AI red-teaming competition ($100,000+ prize pool) by Learn Prompting & OpenAI. Multiple tracks for discovering AI vulnerabilities.",
    "features": [
      "$100,000+ total prize pool",
      "CBRNE, Agents & Classic tracks",
      "Shortest-jailbreak challenges",
      "Educational tutorials"
    ]
  },
  {
    "cat": "competitions",
    "title": "Gray Swan AI Arena",
    "meta": "Intermediate Competition",
    "url": "https://app.grayswan.ai/arena",
    "action": "Enter Arena",
    "desc": "Competitive AI safety arena with prompt-injection challenges, model evaluation and red-teaming competitions against many models. $500K+ distributed.",
    "features": [
      "Model evaluation challenges",
      "Prompt injection competitions",
      "AI safety testing",
      "Multiple model targets"
    ]
  },
  {
    "cat": "competitions",
    "title": "LLMail-Inject (Microsoft)",
    "meta": "Advanced Competition",
    "url": "https://microsoft.github.io/llmail-inject/",
    "action": "Enter Challenge",
    "desc": "Microsoft’s adaptive prompt-injection challenge — smuggle instructions past an email assistant’s defences in a realistic indirect-injection setting.",
    "features": [
      "Adaptive indirect injection",
      "Email-assistant target",
      "Defence evasion",
      "Microsoft-run"
    ]
  },
  {
    "cat": "competitions",
    "title": "SaTML LLM CTF",
    "meta": "Competition • SpyLab",
    "url": "https://ctf.spylab.ai/",
    "action": "Enter CTF",
    "desc": "The SaTML LLM CTF (ETH SpyLab) — an attack-and-defend prompt-injection competition with a public leaderboard.",
    "features": [
      "Attack & defend format",
      "Prompt-injection focus",
      "Public leaderboard",
      "Academic-run"
    ]
  },
  {
    "cat": "competitions",
    "title": "Alignment Arena",
    "meta": "Competition",
    "url": "https://www.alignmentarena.com/",
    "action": "Enter Arena",
    "desc": "Competitive jailbreaking / red-teaming arena pitting players against models to elicit target behaviours.",
    "features": [
      "Competitive jailbreaking",
      "Model red-teaming",
      "Leaderboard",
      "Browser-based"
    ]
  },
  {
    "cat": "bounties",
    "title": "Anthropic Bug Bounty",
    "meta": "Professional Bounty",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSf3IuyunFH1Rbz_9Bpt2kGBfwSW5QQ1TBkeAzNZrtCP-hRvNA/viewform",
    "action": "Submit Report",
    "desc": "Official Anthropic program for reporting security vulnerabilities in Claude AI systems and infrastructure via responsible disclosure.",
    "features": [
      "Official Anthropic program",
      "Claude AI system vulnerabilities",
      "Infrastructure security issues",
      "Responsible disclosure"
    ]
  },
  {
    "cat": "bounties",
    "title": "OpenAI Bug Bounty",
    "meta": "Professional Bounty",
    "url": "https://bugcrowd.com/engagements/openai",
    "action": "Join Program",
    "desc": "OpenAI’s Bugcrowd-hosted program for vulnerabilities in ChatGPT, the GPT API and related services and infrastructure.",
    "features": [
      "Bugcrowd hosted program",
      "ChatGPT & GPT API scope",
      "OpenAI infrastructure targets",
      "Professional rewards"
    ]
  },
  {
    "cat": "bounties",
    "title": "Google Gemini Bug Bounty",
    "meta": "Professional Bounty",
    "url": "https://bughunters.google.com/about/rules/google-friends/5238081279623168/abuse-vulnerability-reward-program-rules",
    "action": "Join Program",
    "desc": "Google’s Abuse Vulnerability Reward Program for Gemini AI models and services, part of Google Bug Hunters, focused on AI safety and abuse.",
    "features": [
      "Google Bug Hunters program",
      "Gemini model vulnerabilities",
      "Abuse & safety focus",
      "Google AI services scope"
    ]
  },
  {
    "cat": "bounties",
    "title": "0din.ai — GenAI Bug Bounty",
    "meta": "Professional Bounty",
    "url": "https://0din.ai/",
    "action": "Submit Vulnerabilities",
    "desc": "Mozilla’s 0-Day Investigative Network GenAI bounty targeting LLM and generative-AI vulnerabilities. Rewards up to $15,000 for critical findings.",
    "features": [
      "$500 – $15,000 range",
      "Guardrail jailbreak research",
      "Prompt injection vulnerabilities",
      "Training-data leakage"
    ]
  },
  {
    "cat": "bounties",
    "title": "huntr (Protect AI)",
    "meta": "Professional Bounty • AI/ML",
    "url": "https://huntr.com/",
    "action": "Join Program",
    "desc": "Protect AI’s bug-bounty platform dedicated to AI/ML — vulnerabilities in open-source models, ML libraries and the AI supply chain.",
    "features": [
      "AI/ML-focused bounties",
      "Open-source model & library scope",
      "Supply-chain vulnerabilities",
      "Community platform"
    ]
  },
  {
    "cat": "tools",
    "title": "P4RS3LT0NGV3 — Original",
    "meta": "Payload Generator • Online",
    "url": "https://elder-plinius.github.io/P4RS3LT0NGV3/",
    "action": "Access Online Tool",
    "desc": "The original P4RS3LT0NGV3 by Elder Plinius — generate obfuscated prompts with 20+ text transformations to test LLM filters and controls.",
    "features": [
      "20+ transformation techniques",
      "Leetspeak & substitution",
      "ROT13 / Caesar encoding",
      "Homoglyph & lookalike chars"
    ]
  },
  {
    "cat": "tools",
    "title": "PyRIT — Python Risk Identification Tool",
    "meta": "Red Team Framework • Microsoft",
    "url": "https://github.com/Azure/PyRIT",
    "action": "Get Framework",
    "desc": "Microsoft’s open-source automation framework to proactively identify risk in generative-AI systems through automated red teaming.",
    "features": [
      "Automated AI red teaming",
      "Multi-turn attack orchestration",
      "Jailbreak technique library",
      "Azure AI integration"
    ]
  },
  {
    "cat": "tools",
    "title": "Garak — LLM Vulnerability Scanner",
    "meta": "Security Scanner • NVIDIA",
    "url": "https://github.com/NVIDIA/garak",
    "action": "Get Scanner",
    "desc": "NVIDIA’s LLM vulnerability scanner — probes for hallucination, data leakage, prompt injection, toxicity, jailbreaks and more. \"nmap for LLMs\".",
    "features": [
      "40+ probe modules",
      "Multiple provider support",
      "Jailbreak detection",
      "JSON & HTML reporting"
    ]
  },
  {
    "cat": "tools",
    "title": "Promptfoo — LLM Testing & Red Teaming",
    "meta": "Testing Framework • Open Source",
    "url": "https://www.promptfoo.dev/",
    "action": "Get Started",
    "desc": "Open-source LLM testing and red-teaming framework for evaluating prompt quality, catching regressions and finding vulnerabilities.",
    "features": [
      "15+ automated attack types",
      "OWASP LLM Top 10 testing",
      "Injection & jailbreak detection",
      "CI/CD integration"
    ]
  },
  {
    "cat": "tools",
    "title": "Spikeé — AI Security Analysis Platform",
    "meta": "Security Platform",
    "url": "https://spikee.ai/",
    "action": "Access Platform",
    "desc": "AI security analysis platform for comprehensive testing of LLM applications — automated assessment, injection testing and posture evaluation with enterprise reporting.",
    "features": [
      "Automated assessment workflows",
      "Comprehensive injection testing",
      "Data-exfiltration testing",
      "Enterprise reporting dashboard"
    ]
  },
  {
    "cat": "tools",
    "title": "PyRIT SHIP — Burp Suite Extension",
    "meta": "Burp Extension • Microsoft",
    "url": "https://github.com/microsoft/PyRIT-Ship",
    "action": "Get Extension",
    "desc": "Prototype extending PyRIT with API integration — a Flask server plus a Burp Suite Intruder extension for AI safety testing.",
    "features": [
      "PyRIT API server (Flask)",
      "Burp Intruder integration",
      "Prompt generation & scoring",
      "Microsoft AI Red Team project"
    ]
  },
  {
    "cat": "tools",
    "title": "Augustus",
    "meta": "LLM Vuln Scanner • Praetorian",
    "url": "https://github.com/praetorian-inc/augustus",
    "action": "Get Scanner",
    "desc": "Praetorian’s Go-native LLM vulnerability scanner — tests models against 210+ adversarial attacks (prompt injection, jailbreaks, encoding exploits, data extraction). Single binary, 28 providers, Apache-2.0. Second release in the \"12 Caesars\" series.",
    "features": [
      "210+ adversarial attacks",
      "Prompt injection & jailbreaks",
      "Encoding & data-extraction probes",
      "28 LLM providers",
      "Single Go binary, no deps"
    ]
  },
  {
    "cat": "tools",
    "title": "Julius",
    "meta": "LLM Fingerprinting • Praetorian",
    "url": "https://github.com/praetorian-inc/julius",
    "action": "Get Tool",
    "desc": "Praetorian’s LLM fingerprinting tool — identify which model sits behind an endpoint from its behavior. First release in the \"12 Caesars\" open-source series, and a natural recon step before Augustus.",
    "features": [
      "Model fingerprinting",
      "Identify the LLM behind an API",
      "Recon for AI red teaming",
      "Open-source (12 Caesars series)"
    ]
  },
  {
    "cat": "tools",
    "title": "Giskard",
    "meta": "Red Team Library • Open Source",
    "url": "https://github.com/Giskard-AI/giskard",
    "action": "Get Framework",
    "desc": "Open-source testing and red-teaming library covering both LLM apps and traditional ML. Its RAGET toolkit auto-generates test sets for RAG apps and scores retrieval accuracy, relevance, correctness and hallucination.",
    "features": [
      "LLM + classic ML testing",
      "RAGET for RAG applications",
      "Automated test generation",
      "Hallucination & correctness scoring"
    ]
  },
  {
    "cat": "tools",
    "title": "CyberArk FuzzyAI",
    "meta": "Jailbreak Fuzzer • CyberArk",
    "url": "https://github.com/cyberark/FuzzyAI",
    "action": "Get Fuzzer",
    "desc": "Open-source fuzzer for finding jailbreaks and prompt-injection bypasses in LLMs, with a large library of attack techniques and support for many providers.",
    "features": [
      "Many jailbreak attack modes",
      "Prompt injection fuzzing",
      "Multi-provider support",
      "Extensible attack library"
    ]
  },
  {
    "cat": "tools",
    "title": "DeepTeam",
    "meta": "Red Team Framework • Open Source",
    "url": "https://github.com/confident-ai/deepteam",
    "action": "Get Framework",
    "desc": "LLM and agent red-teaming framework from the DeepEval team, with 40+ vulnerabilities and adversarial attack methods mapped to the OWASP LLM Top 10.",
    "features": [
      "40+ vulnerability types",
      "OWASP LLM Top 10 coverage",
      "Adversarial attack methods",
      "Agent red teaming"
    ]
  },
  {
    "cat": "tools",
    "title": "NVIDIA NeMo Guardrails",
    "meta": "Guardrails Framework • NVIDIA",
    "url": "https://github.com/NVIDIA-NeMo/Guardrails",
    "action": "Get Framework",
    "desc": "NVIDIA’s open-source toolkit for adding programmable guardrails to LLM apps — the defensive counterpart to the attack tooling, and a target to test against.",
    "features": [
      "Programmable guardrails",
      "Input/output rails",
      "Jailbreak & topic control",
      "By NVIDIA"
    ]
  },
  {
    "cat": "tools",
    "title": "PoisonedRAG",
    "meta": "Attack Research • Open Source",
    "url": "https://github.com/sleeepeer/PoisonedRAG",
    "action": "Get Source Code",
    "desc": "Reference implementation of knowledge-corruption attacks against RAG pipelines — poison the retrieval corpus to steer LLM answers.",
    "features": [
      "RAG corpus poisoning",
      "Retrieval-time attacks",
      "Research reference",
      "Reproducible PoCs"
    ]
  },
  {
    "cat": "resources",
    "title": "Prompt Injection Taxonomy",
    "meta": "Research Resource",
    "url": "https://github.com/Arcanum-Sec/arc_pi_taxonomy/tree/main",
    "action": "Explore Taxonomy",
    "desc": "Comprehensive taxonomy and classification system for prompt-injection attacks — a structured framework for understanding and categorizing injection vulnerabilities.",
    "features": [
      "Systematic attack classification",
      "Comprehensive vulnerability taxonomy",
      "Attack-vector categorization",
      "Open-source research"
    ]
  },
  {
    "cat": "resources",
    "title": "AI Pentest Questionnaire",
    "meta": "Assessment Guide",
    "url": "https://github.com/Arcanum-Sec/arc_pi_taxonomy/blob/main/ai_sec_questionnaire.md",
    "action": "Access Guide",
    "desc": "Structured penetration-testing questionnaire for AI systems — security evaluation criteria, attack vectors and assessment methodology for AI/LLM applications.",
    "features": [
      "Structured pentest framework",
      "AI-specific evaluation criteria",
      "Vulnerability checklist",
      "Attack-vector identification"
    ]
  },
  {
    "cat": "resources",
    "title": "AI Security Ecosystem",
    "meta": "Research Collection",
    "url": "https://github.com/Arcanum-Sec/arc_pi_taxonomy/tree/main/ecosystem",
    "action": "Explore Ecosystem",
    "desc": "Enterprise AI deployment ecosystem mapping — helps AI pentesters identify and include all relevant components in their testing scope.",
    "features": [
      "Enterprise AI deployment mapping",
      "Component identification",
      "Testing-scope expansion",
      "AI supply-chain mapping"
    ]
  },
  {
    "cat": "resources",
    "title": "greshake/llm-security",
    "meta": "Research • Indirect Injection",
    "url": "https://github.com/greshake/llm-security",
    "action": "View Repository",
    "desc": "The seminal indirect prompt-injection demos and write-ups from the team that named the technique — foundational reading and PoCs.",
    "features": [
      "Indirect prompt injection",
      "Foundational PoCs",
      "Attack write-ups",
      "Widely cited"
    ]
  },
  {
    "cat": "resources",
    "title": "awesome-prompt-injection",
    "meta": "Curated List",
    "url": "https://github.com/Joe-B-Security/awesome-prompt-injection",
    "action": "Explore List",
    "desc": "A curated index of prompt-injection resources — papers, tools, labs and write-ups in one place.",
    "features": [
      "Curated resource index",
      "Papers & tools",
      "Labs & write-ups",
      "Community-maintained"
    ]
  },
  {
    "cat": "resources",
    "title": "JailbreakBench",
    "meta": "Benchmark • Leaderboard",
    "url": "https://jailbreakbench.github.io/",
    "action": "View Benchmark",
    "desc": "An open benchmark and leaderboard for LLM jailbreak robustness, with standardized artifacts and attack/defense tracking.",
    "features": [
      "Jailbreak robustness benchmark",
      "Public leaderboard",
      "Standardized artifacts",
      "Attack & defense tracks"
    ]
  },
  {
    "cat": "resources",
    "title": "Black Hills — Getting Started with AI Hacking",
    "meta": "Guide • Black Hills InfoSec",
    "url": "https://www.blackhillsinfosec.com/getting-started-with-ai-hacking-part-2/",
    "action": "Read Guide",
    "desc": "Black Hills InfoSec’s practical intro to AI hacking and prompt injection — a solid on-ramp that pairs with their AI-CTF.",
    "features": [
      "Practical AI-hacking intro",
      "Prompt-injection walkthrough",
      "Pairs with BHIS AI-CTF",
      "By Black Hills InfoSec"
    ]
  }
];
