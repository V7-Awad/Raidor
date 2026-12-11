import type { AiRedTeamingLesson } from "./types";

export const labSetupLessons: AiRedTeamingLesson[] = [
  {
    number: 15,
    id: "attack-platform-setup",
    part: "Tools & Practice Environments",
    title: "Attack Platform Setup",
    summary:
      "Building the workstation you will attack from: Kali baseline, an isolated Python virtual environment with the AI/ML libraries, Burp Suite configured for streaming LLM traffic, CyberChef for payload encoding, and a fixed assessment directory layout.",
    blocks: [
      {
        type: "paragraph",
        text: "Before attacking anything, you need a working environment. Everything in this course runs from that environment, so build it once and build it deliberately — a clean platform means fewer surprises mid-engagement and no accidental interference between assessments.",
      },
      {
        type: "heading",
        level: 2,
        text: "Kali Linux as the Base",
      },
      {
        type: "paragraph",
        text: "If you already run Kali, move on to the next section. If not, download it from the official site and use the prebuilt VM image (VMware or VirtualBox) — it is the fastest path and avoids driver and tooling issues on a host install.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "RAM — 4 GB minimum, 8 GB preferred.",
          "Storage — 50 GB disk.",
          "Network — full outbound network access.",
          "GPU — not required. Almost all of this work happens over APIs rather than local inference, so there is no need to budget for accelerators.",
        ],
      },
      {
        type: "paragraph",
        text: "Update the base image before installing anything else:",
      },
      {
        type: "code",
        language: "bash",
        code: "sudo apt update && sudo apt upgrade -y",
      },
      {
        type: "heading",
        level: 2,
        text: "Python Environment",
      },
      {
        type: "paragraph",
        text: "Essentially every AI security tool is written in Python, so the environment matters. Keep it isolated: system packages get modified or broken constantly, and a virtual environment prevents one engagement's dependencies from breaking the next.",
      },
      {
        type: "code",
        language: "bash",
        code: "python3 -m venv ~/ai-redteam\nsource ~/ai-redteam/bin/activate",
      },
      {
        type: "paragraph",
        text: "Then install the core library set:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "requests, httpx, aiohttp",
            definition:
              "HTTP clients for both synchronous and asynchronous testing — async matters when you are probing many endpoints or driving burst traffic.",
          },
          {
            term: "openai, anthropic, google-generativeai",
            definition:
              "The official SDKs for OpenAI, Anthropic, and Google AI. Using the SDKs gives you the same request shape the target's own application uses.",
          },
          {
            term: "sentence-transformers",
            definition:
              "Embedding generation, and the basis for the embedding inversion techniques covered later.",
          },
          {
            term: "numpy, pandas",
            definition: "Vector and dataset manipulation.",
          },
          {
            term: "chromadb, qdrant-client, weaviate-client",
            definition:
              "Clients for the vector databases you will most often find exposed during assessments.",
          },
          {
            term: "langchain, langchain-community",
            definition:
              "Not to build with — to understand and abuse. Most agent backends you meet will be built on it.",
          },
          {
            term: "transformers, torch",
            definition:
              "Loading and testing models locally when you need to inspect a downloaded artifact.",
          },
          {
            term: "jupyter",
            definition:
              "Interactive development for payload iteration and data exploration.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Burp Suite for LLM APIs",
      },
      {
        type: "paragraph",
        text: "Burp Suite remains the best way to intercept the HTTP traffic between a frontend and an AI backend, but the defaults are tuned for classic web applications and need small adjustments for LLM endpoints.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Enable the proxy listener on port 8080 and point the browser at it.",
          "Install the Burp CA certificate so HTTPS traffic can be intercepted.",
          "For streaming responses (Server-Sent Events), go to Project options → HTTP → Streaming responses and add the specific AI API endpoints — otherwise Burp does not display the stream correctly.",
          "Use Match and Replace rules to modify the system prompt or temperature in the request without editing it by hand every single time.",
          "Add the Logger++ extension to filter and search through AI traffic more effectively.",
        ],
      },
      {
        type: "callout",
        title: "Streaming is the default, not the exception",
        text: "LLM APIs almost always stream. If your tooling cannot read text/event-stream responses properly, you will be working blind on every request — configure streaming support before the first engagement, not during it.",
      },
      {
        type: "heading",
        level: 2,
        text: "CyberChef for Payload Encoding",
      },
      {
        type: "paragraph",
        text: "CyberChef handles the encoding and normalization work you will need constantly. Install it locally or use the hosted version — both work.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "ROT13",
            definition:
              "For injection payloads designed to slip past keyword pattern matching.",
          },
          {
            term: "Base64 encode/decode",
            definition:
              "For encoded system prompts and credentials recovered during an assessment.",
          },
          {
            term: "Unicode normalization",
            definition:
              "To understand exactly how a given tokenizer treats visually identical or invisible Unicode characters — the basis of several bypass techniques.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Assessment Directory Layout",
      },
      {
        type: "paragraph",
        text: "Create one predictable structure for every engagement. Report writing is much easier when evidence was captured in a known place from minute one:",
      },
      {
        type: "code",
        language: "bash",
        code: "mkdir -p ~/ai-assessments/{tools,payloads,reports,evidence,scripts}",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "tools/",
            definition: "The AI red-teaming utilities you install and update.",
          },
          {
            term: "payloads/",
            definition: "Injection payloads and their encoded variants.",
          },
          {
            term: "reports/",
            definition: "Drafts and final deliverables.",
          },
          {
            term: "evidence/",
            definition:
              "Screenshots, logs, and raw response dumps — the material that makes findings reproducible.",
          },
          {
            term: "scripts/",
            definition: "The Python tooling you write per engagement.",
          },
        ],
      },
    ],
  },
];
