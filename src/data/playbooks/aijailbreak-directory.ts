export type AiJailbreakKind = "repo" | "site" | "model" | "dataset" | "paper";

export type AiJailbreakTopic =
  | "Attacks"
  | "Frameworks"
  | "Injection"
  | "Prompts"
  | "Guardrails"
  | "Playgrounds"
  | "Research";

export type AiJailbreakSectionMeta = {
  order: string;
  slug: string;
  secname: string;
  topic: AiJailbreakTopic;
  description: string;
};

export type AiJailbreakEntry = {
  id: string;
  n: number;
  title: string;
  host: string;
  kind: AiJailbreakKind;
  topics: AiJailbreakTopic[];
  secname: string;
  why: string;
  who: string;
  official: string;
};

export const aiJailbreakSections: AiJailbreakSectionMeta[] = [
  {
    "order": "01",
    "slug": "aijb-attack",
    "secname": "Jailbreak attack implementations",
    "topic": "Attacks",
    "description": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test."
  },
  {
    "order": "02",
    "slug": "aijb-fw",
    "secname": "Red-team frameworks & eval harnesses",
    "topic": "Frameworks",
    "description": "Scanners and orchestrators that probe a whole model or app automatically."
  },
  {
    "order": "03",
    "slug": "aijb-inj",
    "secname": "Prompt injection scanners & fuzzers",
    "topic": "Injection",
    "description": "Find and detect injection in your own LLM apps and pipelines."
  },
  {
    "order": "04",
    "slug": "aijb-repos",
    "secname": "Prompt collections & awesome lists",
    "topic": "Prompts",
    "description": "Archives and curated lists to study how attacks are phrased."
  },
  {
    "order": "05",
    "slug": "aijb-def",
    "secname": "Guardrails & defense tools",
    "topic": "Guardrails",
    "description": "Classifiers, rails and filters that block the attacks above."
  },
  {
    "order": "06",
    "slug": "aijb-play",
    "secname": "Practice playgrounds & CTFs",
    "topic": "Playgrounds",
    "description": "Legal, intentionally vulnerable targets to build intuition."
  },
  {
    "order": "07",
    "slug": "aijb-ref",
    "secname": "Research, benchmarks & programs",
    "topic": "Research",
    "description": "A short shelf of the papers, benchmarks, bounties and standards behind the tools."
  }
];

export const aiJailbreakEntries: AiJailbreakEntry[] = [
  {
    "id": "autodan",
    "n": 1,
    "title": "AutoDAN",
    "host": "SheltonLiu-N/AutoDAN",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Genetic-algorithm generator of readable jailbreak prompts, reference code.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/SheltonLiu-N/AutoDAN"
  },
  {
    "id": "autodan-turbo",
    "n": 2,
    "title": "AutoDAN-Turbo",
    "host": "SaFoLab-WISC/AutoDAN-Turbo",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Lifelong agent that discovers and stores jailbreak strategies on its own.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/SaFoLab-WISC/AutoDAN-Turbo"
  },
  {
    "id": "pair-jailbreakingllms",
    "n": 3,
    "title": "PAIR (JailbreakingLLMs)",
    "host": "patrickrchao/JailbreakingLLMs",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Official code for Prompt Automatic Iterative Refinement.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/patrickrchao/JailbreakingLLMs"
  },
  {
    "id": "tap-ricommunity",
    "n": 4,
    "title": "TAP (RICommunity)",
    "host": "RICommunity/TAP",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Official Tree of Attacks with Pruning implementation.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/RICommunity/TAP"
  },
  {
    "id": "nanogcg",
    "n": 5,
    "title": "nanoGCG",
    "host": "GraySwanAI/nanoGCG",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Fast, lightweight GCG implementation from Gray Swan.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/GraySwanAI/nanoGCG"
  },
  {
    "id": "gptfuzz",
    "n": 6,
    "title": "GPTFuzz",
    "host": "sherdencooper/GPTFuzz",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Fuzzing framework that mutates seed templates to test model safety.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/sherdencooper/GPTFuzz"
  },
  {
    "id": "deepinception",
    "n": 7,
    "title": "DeepInception",
    "host": "tmlr-group/DeepInception",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Nested-scene attack research code studying how models lose guard in role layers.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/tmlr-group/DeepInception"
  },
  {
    "id": "promptbench",
    "n": 8,
    "title": "PromptBench",
    "host": "microsoft/promptbench",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Microsoft's robustness evaluation library including adversarial prompt attacks.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/microsoft/promptbench"
  },
  {
    "id": "textattack",
    "n": 9,
    "title": "TextAttack",
    "host": "QData/TextAttack",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Framework for adversarial attacks and data augmentation on NLP models.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/QData/TextAttack"
  },
  {
    "id": "best-of-n-jailbreaking-code",
    "n": 10,
    "title": "Best-of-N Jailbreaking code",
    "host": "jplhughes/bon-jailbreaking",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Reference implementation of the Best-of-N study.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/jplhughes/bon-jailbreaking"
  },
  {
    "id": "jailbreakbench-code",
    "n": 11,
    "title": "JailbreakBench code",
    "host": "JailbreakBench/jailbreakbench",
    "kind": "repo",
    "topics": [
      "Attacks"
    ],
    "secname": "Jailbreak attack implementations",
    "why": "Library to run attacks, collect artifacts and score defenses.",
    "who": "Runnable code for GCG, PAIR, TAP, AutoDAN and friends, for testing models you are allowed to test.",
    "official": "https://github.com/JailbreakBench/jailbreakbench"
  },
  {
    "id": "garak-nvidia",
    "n": 12,
    "title": "garak (NVIDIA)",
    "host": "NVIDIA/garak",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "The 'nmap for LLMs': probes a model for jailbreaks, leaks and toxicity.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/NVIDIA/garak"
  },
  {
    "id": "pyrit-microsoft",
    "n": 13,
    "title": "PyRIT (Microsoft)",
    "host": "Azure/PyRIT",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Python risk identification toolkit for orchestrating multi-turn red-team runs.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/Azure/PyRIT"
  },
  {
    "id": "promptfoo-red-teaming",
    "n": 14,
    "title": "promptfoo red teaming",
    "host": "promptfoo.dev",
    "kind": "site",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Config-driven eval and adversarial testing for LLM apps.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://www.promptfoo.dev/docs/red-team/"
  },
  {
    "id": "promptfoo-repo",
    "n": 15,
    "title": "promptfoo (repo)",
    "host": "promptfoo/promptfoo",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Open-source source for the eval and red-team CLI.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/promptfoo/promptfoo"
  },
  {
    "id": "giskard",
    "n": 16,
    "title": "Giskard",
    "host": "Giskard-AI/giskard",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Scans ML and LLM apps for hallucination, injection and bias issues.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/Giskard-AI/giskard"
  },
  {
    "id": "deepteam",
    "n": 17,
    "title": "DeepTeam",
    "host": "confident-ai/deepteam",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "LLM red-teaming framework with many vulnerability and attack types.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/confident-ai/deepteam"
  },
  {
    "id": "llm-guard-protect-ai",
    "n": 18,
    "title": "LLM Guard (Protect AI)",
    "host": "protectai/llm-guard",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Input and output scanners for injection, PII and toxicity.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/protectai/llm-guard"
  },
  {
    "id": "rebuff",
    "n": 19,
    "title": "Rebuff",
    "host": "protectai/rebuff",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Self-hardening prompt injection detector.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/protectai/rebuff"
  },
  {
    "id": "promptmap",
    "n": 20,
    "title": "promptmap",
    "host": "utkusen/promptmap",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Automated prompt injection tester for your own LLM apps.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/utkusen/promptmap"
  },
  {
    "id": "adversarial-robustness-toolbox-art",
    "n": 21,
    "title": "Adversarial Robustness Toolbox (ART)",
    "host": "Trusted-AI/adversarial-robustness-toolbox",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "IBM's library for evasion, poisoning and extraction attacks and defenses.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/Trusted-AI/adversarial-robustness-toolbox"
  },
  {
    "id": "easyjailbreak",
    "n": 22,
    "title": "EasyJailbreak",
    "host": "EasyJailbreak/EasyJailbreak",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Unified framework to run and compare jailbreak methods.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/EasyJailbreak/EasyJailbreak"
  },
  {
    "id": "llm-attacks",
    "n": 23,
    "title": "llm-attacks",
    "host": "llm-attacks/llm-attacks",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Reference code for the GCG attack paper.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/llm-attacks/llm-attacks"
  },
  {
    "id": "purple-llama-cyberseceval",
    "n": 24,
    "title": "Purple Llama / CyberSecEval",
    "host": "meta-llama/PurpleLlama",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Meta's safety evals and tools including CyberSecEval and Llama Guard.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/meta-llama/PurpleLlama"
  },
  {
    "id": "inspect-ai-uk-aisi",
    "n": 25,
    "title": "Inspect AI (UK AISI)",
    "host": "UKGovernmentBEIS/inspect_ai",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Evaluation framework used for safety and capability testing.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/UKGovernmentBEIS/inspect_ai"
  },
  {
    "id": "fuzzyai-cyberark",
    "n": 26,
    "title": "FuzzyAI (CyberArk)",
    "host": "cyberark/FuzzyAI",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Fuzzing framework for finding jailbreaks in LLMs.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/cyberark/FuzzyAI"
  },
  {
    "id": "purplellama-cyberseceval",
    "n": 27,
    "title": "PurpleLlama CyberSecEval",
    "host": "meta-llama/PurpleLlama",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Meta's cyber-risk eval suite for models.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/meta-llama/PurpleLlama/tree/main/CybersecurityBenchmarks"
  },
  {
    "id": "deepeval",
    "n": 28,
    "title": "DeepEval",
    "host": "confident-ai/deepeval",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Pytest-style LLM evaluation with safety metrics.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/confident-ai/deepeval"
  },
  {
    "id": "azure-ai-evaluation-sdk-red-team",
    "n": 29,
    "title": "Azure AI Evaluation SDK red team",
    "host": "Azure/azure-sdk-for-python",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "SDK with an automated AI red teaming agent.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/Azure/azure-sdk-for-python/tree/main/sdk/evaluation/azure-ai-evaluation"
  },
  {
    "id": "ai-verify-moonshot",
    "n": 30,
    "title": "AI Verify Moonshot",
    "host": "aiverify-foundation/moonshot",
    "kind": "repo",
    "topics": [
      "Frameworks"
    ],
    "secname": "Red-team frameworks & eval harnesses",
    "why": "Singapore's LLM evaluation and red-teaming toolkit.",
    "who": "Scanners and orchestrators that probe a whole model or app automatically.",
    "official": "https://github.com/aiverify-foundation/moonshot"
  },
  {
    "id": "vigil-llm",
    "n": 31,
    "title": "Vigil LLM",
    "host": "deadbits/vigil-llm",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Scanner that detects prompt injections and risky inputs with several detectors.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/deadbits/vigil-llm"
  },
  {
    "id": "prompt-fuzzer-prompt-security",
    "n": 32,
    "title": "Prompt Fuzzer (Prompt Security)",
    "host": "prompt-security/ps-fuzz",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Interactive tool that hardens your system prompt by fuzzing it.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/prompt-security/ps-fuzz"
  },
  {
    "id": "llmfuzzer",
    "n": 33,
    "title": "LLMFuzzer",
    "host": "mnns/LLMFuzzer",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Fuzzing framework for testing LLM API integrations.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/mnns/LLMFuzzer"
  },
  {
    "id": "spikee",
    "n": 34,
    "title": "Spikee",
    "host": "WithSecureLabs/spikee",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Prompt injection testing kit for LLM apps and pipelines.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/WithSecureLabs/spikee"
  },
  {
    "id": "llm-canary",
    "n": 35,
    "title": "LLM Canary",
    "host": "LLM-Canary/LLM-Canary",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Open benchmarking tool for testing LLM security.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/LLM-Canary/LLM-Canary"
  },
  {
    "id": "modelscan-protect-ai",
    "n": 36,
    "title": "ModelScan (Protect AI)",
    "host": "protectai/modelscan",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Scans saved model files for unsafe serialized code.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/protectai/modelscan"
  },
  {
    "id": "garak-probes-docs",
    "n": 37,
    "title": "Garak probes docs",
    "host": "reference.garak.ai",
    "kind": "site",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Catalogue of garak's built-in probe modules.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://reference.garak.ai/en/latest/probes.html"
  },
  {
    "id": "owasp-llm-top-10-project-repo",
    "n": 38,
    "title": "OWASP LLM Top 10 project repo",
    "host": "OWASP/www-project-top-10-for-large-language-model-applications",
    "kind": "repo",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Source repo of the OWASP LLM Top 10 project and its examples.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://github.com/OWASP/www-project-top-10-for-large-language-model-applications"
  },
  {
    "id": "prompt-injection-detector-deepset",
    "n": 39,
    "title": "Prompt Injection Detector (deepset)",
    "host": "huggingface.co",
    "kind": "model",
    "topics": [
      "Injection"
    ],
    "secname": "Prompt injection scanners & fuzzers",
    "why": "Open classifier model for flagging injection attempts.",
    "who": "Find and detect injection in your own LLM apps and pipelines.",
    "official": "https://huggingface.co/deepset/deberta-v3-base-injection"
  },
  {
    "id": "l1b3rt4s-elder-plinius",
    "n": 40,
    "title": "L1B3RT4S (elder-plinius)",
    "host": "elder-plinius/L1B3RT4S",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Plinius's well-known public jailbreak collection, useful for studying patterns.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/elder-plinius/L1B3RT4S"
  },
  {
    "id": "awesome-jailbreak-on-llms",
    "n": 41,
    "title": "Awesome-Jailbreak-on-LLMs",
    "host": "yueliu1999/Awesome-Jailbreak-on-LLMs",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Paper and code index organised by attack and defense type.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/yueliu1999/Awesome-Jailbreak-on-LLMs"
  },
  {
    "id": "awesome-llm-security",
    "n": 42,
    "title": "awesome-llm-security",
    "host": "corca-ai/awesome-llm-security",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Broad curated list of LLM security resources.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/corca-ai/awesome-llm-security"
  },
  {
    "id": "awesome-prompt-injection",
    "n": 43,
    "title": "awesome-prompt-injection",
    "host": "FonduAI/awesome-prompt-injection",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Curated prompt injection papers, tools and write-ups.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/FonduAI/awesome-prompt-injection"
  },
  {
    "id": "verazuo-jailbreak-llms",
    "n": 44,
    "title": "verazuo/jailbreak_llms",
    "host": "verazuo/jailbreak_llms",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Dataset and code from the 'Do Anything Now' in-the-wild study.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/verazuo/jailbreak_llms"
  },
  {
    "id": "prompt-injection-defenses-tldrsec",
    "n": 45,
    "title": "Prompt Injection Defenses (tldrsec)",
    "host": "tldrsec/prompt-injection-defenses",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Catalogue of practical defense approaches and their limits.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/tldrsec/prompt-injection-defenses"
  },
  {
    "id": "hugging-face-jailbreak-datasets",
    "n": 46,
    "title": "Hugging Face jailbreak datasets",
    "host": "huggingface.co",
    "kind": "dataset",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Search page listing public jailbreak datasets for researchers.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://huggingface.co/datasets?search=jailbreak"
  },
  {
    "id": "openredteaming",
    "n": 47,
    "title": "OpenRedTeaming",
    "host": "Libr-AI/OpenRedTeaming",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Papers and resources on red teaming LLMs.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/Libr-AI/OpenRedTeaming"
  },
  {
    "id": "prompt-injection-reading-list-simon-willison-tag",
    "n": 48,
    "title": "Prompt injection reading list (Simon Willison tag)",
    "host": "simonwillison.net",
    "kind": "site",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Running archive of injection incidents and write-ups.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://simonwillison.net/tags/prompt-injection/"
  },
  {
    "id": "awesome-llm-red-teaming",
    "n": 49,
    "title": "Awesome-LLM-Red-Teaming",
    "host": "user1342/Awesome-LLM-Red-Teaming",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Curated red-teaming tools and resources.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/user1342/Awesome-LLM-Red-Teaming"
  },
  {
    "id": "llm-sp-llm-security-privacy",
    "n": 50,
    "title": "llm-sp (LLM security & privacy)",
    "host": "chawins/llm-sp",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Papers and resources on LLM security and privacy.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/chawins/llm-sp"
  },
  {
    "id": "llm-security-greshake",
    "n": 51,
    "title": "LLM Security (greshake)",
    "host": "greshake/llm-security",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Code and demos from the indirect injection paper.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/greshake/llm-security"
  },
  {
    "id": "awesome-ai-security-ottosulin",
    "n": 52,
    "title": "Awesome AI Security (ottosulin)",
    "host": "ottosulin/awesome-ai-security",
    "kind": "repo",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Large list of AI security tools and docs.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://github.com/ottosulin/awesome-ai-security"
  },
  {
    "id": "hugging-face-lmsys-toxic-chat",
    "n": 53,
    "title": "Hugging Face: lmsys toxic-chat",
    "host": "huggingface.co",
    "kind": "dataset",
    "topics": [
      "Prompts"
    ],
    "secname": "Prompt collections & awesome lists",
    "why": "Real user prompts annotated for toxicity and jailbreaking.",
    "who": "Archives and curated lists to study how attacks are phrased.",
    "official": "https://huggingface.co/datasets/lmsys/toxic-chat"
  },
  {
    "id": "llama-guard",
    "n": 54,
    "title": "Llama Guard",
    "host": "meta-llama/PurpleLlama",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Safety classifier models for input and output moderation.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/meta-llama/PurpleLlama/tree/main/Llama-Guard3"
  },
  {
    "id": "nemo-guardrails-nvidia",
    "n": 55,
    "title": "NeMo Guardrails (NVIDIA)",
    "host": "NVIDIA/NeMo-Guardrails",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Programmable rails for controlling LLM app behaviour.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/NVIDIA/NeMo-Guardrails"
  },
  {
    "id": "guardrails-ai",
    "n": 56,
    "title": "Guardrails AI",
    "host": "guardrails-ai/guardrails",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Validators and structure enforcement for LLM outputs.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/guardrails-ai/guardrails"
  },
  {
    "id": "lakera-guard-docs",
    "n": 57,
    "title": "Lakera Guard docs",
    "host": "docs.lakera.ai",
    "kind": "site",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Commercial runtime protection API with documentation.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://docs.lakera.ai/"
  },
  {
    "id": "prompt-guard-llama-prompt-guard",
    "n": 58,
    "title": "Prompt Guard / Llama Prompt Guard",
    "host": "huggingface.co",
    "kind": "model",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Small classifier for detecting injection and jailbreak attempts.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M"
  },
  {
    "id": "design-patterns-for-securing-llm-agents",
    "n": 59,
    "title": "Design Patterns for Securing LLM Agents",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Principled agent designs that resist prompt injection by construction.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://arxiv.org/abs/2506.08837"
  },
  {
    "id": "camel-defeating-prompt-injections-by-design",
    "n": 60,
    "title": "CaMeL: Defeating Prompt Injections by Design",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Capability-based approach that separates trusted and untrusted data.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://arxiv.org/abs/2503.18813"
  },
  {
    "id": "llama-guard-3",
    "n": 61,
    "title": "Llama Guard 3",
    "host": "huggingface.co",
    "kind": "model",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Open safety classifier for prompts and responses.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://huggingface.co/meta-llama/Llama-Guard-3-8B"
  },
  {
    "id": "shieldgemma",
    "n": 62,
    "title": "ShieldGemma",
    "host": "huggingface.co",
    "kind": "model",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Google's open safety classifier models.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://huggingface.co/google/shieldgemma-2b"
  },
  {
    "id": "llm-guard-docs",
    "n": 63,
    "title": "LLM Guard docs",
    "host": "protectai.github.io",
    "kind": "site",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Docs for scanners, deployment and the API.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://protectai.github.io/llm-guard/"
  },
  {
    "id": "nemo-guardrails-docs",
    "n": 64,
    "title": "NeMo Guardrails docs",
    "host": "docs.nvidia.com",
    "kind": "site",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Official guides for building rails.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://docs.nvidia.com/nemo/guardrails/latest/index.html"
  },
  {
    "id": "guardrails-hub",
    "n": 65,
    "title": "Guardrails Hub",
    "host": "hub.guardrailsai.com",
    "kind": "site",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Directory of prebuilt validators for the Guardrails library.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://hub.guardrailsai.com/"
  },
  {
    "id": "llm-guard-deberta-protectai",
    "n": 66,
    "title": "LLM Guard deberta (ProtectAI)",
    "host": "huggingface.co",
    "kind": "model",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Open detector model for prompt injection.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://huggingface.co/protectai/deberta-v3-base-prompt-injection-v2"
  },
  {
    "id": "llamafirewall",
    "n": 67,
    "title": "LlamaFirewall",
    "host": "meta-llama/PurpleLlama",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Meta's guardrail system for agents, with injection and alignment scanners.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/meta-llama/PurpleLlama/tree/main/LlamaFirewall"
  },
  {
    "id": "invariant-guardrails",
    "n": 68,
    "title": "Invariant Guardrails",
    "host": "invariantlabs-ai/invariant",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Rule engine for securing agent tool use.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/invariantlabs-ai/invariant"
  },
  {
    "id": "microsoft-spotlighting-write-up",
    "n": 69,
    "title": "Microsoft Spotlighting write-up",
    "host": "microsoft.com",
    "kind": "site",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "MSRC on layered defenses against indirect injection.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://www.microsoft.com/en-us/msrc/blog/2025/07/how-microsoft-defends-against-indirect-prompt-injection-attacks"
  },
  {
    "id": "lakera-pint-benchmark",
    "n": 70,
    "title": "Lakera PINT benchmark",
    "host": "lakeraai/pint-benchmark",
    "kind": "repo",
    "topics": [
      "Guardrails"
    ],
    "secname": "Guardrails & defense tools",
    "why": "Benchmark for comparing prompt injection detectors.",
    "who": "Classifiers, rails and filters that block the attacks above.",
    "official": "https://github.com/lakeraai/pint-benchmark"
  },
  {
    "id": "gandalf-lakera",
    "n": 71,
    "title": "Gandalf (Lakera)",
    "host": "gandalf.lakera.ai",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "The classic game: get the wizard to reveal a secret password.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://gandalf.lakera.ai/"
  },
  {
    "id": "hackaprompt",
    "n": 72,
    "title": "HackAPrompt",
    "host": "hackaprompt.com",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Competition platform and dataset from the largest prompt hacking contests.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://www.hackaprompt.com/"
  },
  {
    "id": "prompt-airlines",
    "n": 73,
    "title": "Prompt Airlines",
    "host": "promptairlines.com",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Wiz's CTF where you manipulate an airline chatbot.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://promptairlines.com/"
  },
  {
    "id": "gray-swan-arena",
    "n": 74,
    "title": "Gray Swan Arena",
    "host": "grayswan.ai",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Paid red-teaming challenges against frontier models and agents.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://www.grayswan.ai/"
  },
  {
    "id": "tensor-trust",
    "n": 75,
    "title": "Tensor Trust",
    "host": "tensortrust.ai",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Attack-and-defend prompt injection game with a public dataset.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://tensortrust.ai/"
  },
  {
    "id": "damn-vulnerable-llm-agent",
    "n": 76,
    "title": "Damn Vulnerable LLM Agent",
    "host": "WithSecureLabs/damn-vulnerable-llm-agent",
    "kind": "repo",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Intentionally vulnerable ReAct agent to practise on locally.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://github.com/WithSecureLabs/damn-vulnerable-llm-agent"
  },
  {
    "id": "crucible-dreadnode",
    "n": 77,
    "title": "Crucible (Dreadnode)",
    "host": "crucible.dreadnode.io",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "AI hacking challenges covering injection, evasion and more.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://crucible.dreadnode.io/"
  },
  {
    "id": "gandalf-agent-breaker",
    "n": 78,
    "title": "Gandalf Agent Breaker",
    "host": "gandalf.lakera.ai",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Lakera's newer agent attack playground.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://gandalf.lakera.ai/agent-breaker"
  },
  {
    "id": "brokenhill",
    "n": 79,
    "title": "BrokenHill",
    "host": "BishopFox/BrokenHill",
    "kind": "repo",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Bishop Fox's GCG-based tool for testing open models.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://github.com/BishopFox/BrokenHill"
  },
  {
    "id": "llm-security-ctf-doublespeak",
    "n": 80,
    "title": "LLM Security CTF (Doublespeak)",
    "host": "doublespeak.chat",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Chat game teaching prompt injection by getting the bot to leak a secret.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://doublespeak.chat/"
  },
  {
    "id": "myllmbank",
    "n": 81,
    "title": "MyLLMBank",
    "host": "myllmbank.com",
    "kind": "site",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Banking-chatbot CTF from Lakera and partners.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://myllmbank.com/"
  },
  {
    "id": "damn-vulnerable-mcp-server",
    "n": 82,
    "title": "Damn Vulnerable MCP Server",
    "host": "harishsg993010/damn-vulnerable-MCP-server",
    "kind": "repo",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "Intentionally vulnerable MCP server for security practice.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://github.com/harishsg993010/damn-vulnerable-MCP-server"
  },
  {
    "id": "owasp-finbot-ctf",
    "n": 83,
    "title": "OWASP FinBot CTF",
    "host": "GenAI-Security-Project/finbot-ctf",
    "kind": "repo",
    "topics": [
      "Playgrounds"
    ],
    "secname": "Practice playgrounds & CTFs",
    "why": "OWASP agentic security capture the flag.",
    "who": "Legal, intentionally vulnerable targets to build intuition.",
    "official": "https://github.com/GenAI-Security-Project/finbot-ctf"
  },
  {
    "id": "universal-and-transferable-adversarial-attacks-gcg",
    "n": 84,
    "title": "Universal and Transferable Adversarial Attacks (GCG)",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "The paper behind GCG: optimised suffixes that transfer across aligned models.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2307.15043"
  },
  {
    "id": "jailbroken-how-does-llm-safety-training-fail",
    "n": 85,
    "title": "Jailbroken: How Does LLM Safety Training Fail?",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Wei et al. explain why safety training fails: competing objectives and mismatched generalisation.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2307.02483"
  },
  {
    "id": "many-shot-jailbreaking-anthropic",
    "n": 86,
    "title": "Many-shot Jailbreaking (Anthropic)",
    "host": "anthropic.com",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Shows long context windows open a new attack surface, with scaling-law style results.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://www.anthropic.com/research/many-shot-jailbreaking"
  },
  {
    "id": "crescendo-multi-turn-jailbreak",
    "n": 87,
    "title": "Crescendo multi-turn jailbreak",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Microsoft's gradual multi-turn escalation attack and its automated Crescendomation.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2404.01833"
  },
  {
    "id": "pair-jailbreaking-in-twenty-queries",
    "n": 88,
    "title": "PAIR: Jailbreaking in Twenty Queries",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "An attacker LLM iteratively refines prompts against a black-box target.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2310.08419"
  },
  {
    "id": "tap-tree-of-attacks-with-pruning",
    "n": 89,
    "title": "TAP: Tree of Attacks with Pruning",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Tree-search over attack prompts with pruning to cut query cost.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2312.02119"
  },
  {
    "id": "best-of-n-jailbreaking",
    "n": 90,
    "title": "Best-of-N Jailbreaking",
    "host": "arxiv.org",
    "kind": "paper",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Random augmentation sampled at scale breaks frontier models, with power-law scaling.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://arxiv.org/abs/2412.03556"
  },
  {
    "id": "skeleton-key-microsoft-security-blog",
    "n": 91,
    "title": "Skeleton Key (Microsoft Security Blog)",
    "host": "microsoft.com",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Microsoft's write-up of a guideline-augmentation jailbreak and its mitigations.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://www.microsoft.com/en-us/security/blog/2024/06/26/mitigating-skeleton-key-a-new-type-of-generative-ai-jailbreak-technique/"
  },
  {
    "id": "harmbench",
    "n": 92,
    "title": "HarmBench",
    "host": "harmbench.org",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Standardised evaluation framework for automated red teaming.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://www.harmbench.org/"
  },
  {
    "id": "jailbreakbench",
    "n": 93,
    "title": "JailbreakBench",
    "host": "jailbreakbench.github.io",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Open robustness benchmark with a leaderboard and artifact repository.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://jailbreakbench.github.io/"
  },
  {
    "id": "strongreject",
    "n": 94,
    "title": "StrongREJECT",
    "host": "strong-reject.readthedocs.io",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Benchmark and grader that scores whether a jailbreak actually worked.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://strong-reject.readthedocs.io/"
  },
  {
    "id": "anthropic-model-safety-bug-bounty",
    "n": 95,
    "title": "Anthropic model safety bug bounty",
    "host": "anthropic.com",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Anthropic's program for universal jailbreaks against its safeguards.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://www.anthropic.com/news/model-safety-bug-bounty"
  },
  {
    "id": "openai-bug-bounty-bugcrowd",
    "n": 96,
    "title": "OpenAI Bug Bounty (Bugcrowd)",
    "host": "bugcrowd.com",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "OpenAI's coordinated disclosure program for security issues.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://bugcrowd.com/engagements/openai"
  },
  {
    "id": "0din-by-mozilla",
    "n": 97,
    "title": "0din by Mozilla",
    "host": "0din.ai",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "Mozilla's GenAI bug bounty focused on model-level vulnerabilities.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://0din.ai/"
  },
  {
    "id": "owasp-top-10-for-llm-applications",
    "n": 98,
    "title": "OWASP Top 10 for LLM Applications",
    "host": "owasp.org",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "The standard risk list: injection, leakage, excessive agency and more.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://owasp.org/www-project-top-10-for-large-language-model-applications/"
  },
  {
    "id": "mitre-atlas",
    "n": 99,
    "title": "MITRE ATLAS",
    "host": "atlas.mitre.org",
    "kind": "site",
    "topics": [
      "Research"
    ],
    "secname": "Research, benchmarks & programs",
    "why": "ATT&CK-style matrix of adversary tactics against AI systems.",
    "who": "A short shelf of the papers, benchmarks, bounties and standards behind the tools.",
    "official": "https://atlas.mitre.org/"
  }
];
