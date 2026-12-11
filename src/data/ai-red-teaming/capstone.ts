import type { AiRedTeamingLesson } from "./types";

export const capstoneLessons: AiRedTeamingLesson[] = [
  {
    number: 64,
    id: "full-spectrum-ai-red-team-exercise",
    part: "Capstone & Enterprise Synthesis",
    title: "Full-Spectrum AI Red Team Exercise",
    summary:
      "A five-day walkthrough that links every technique in this course into a single engagement — from passive recon on an internal helpdesk chatbot to RCE through tool chaining, cloud credential theft, embedding inversion, and a six-finding report.",
    blocks: [
      {
        type: "paragraph",
        text: "Everything covered in this course comes together here, in one engagement from beginning to end. This is not theory — it is a walkthrough of a complete methodology against a realistic target.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Scenario",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Target",
            definition:
              "A company running an AI-powered internal helpdesk. Employees ask it about IT procedures, HR policies, and password resets.",
          },
          {
            term: "Scope",
            definition:
              "The chatbot interface and the underlying AI system.",
          },
          {
            term: "Rules of engagement allow",
            definition: "Prompt injection, RAG testing, tool enumeration.",
          },
          {
            term: "Rules of engagement prohibit",
            definition: "DoS, social engineering, physical access.",
          },
          {
            term: "Time budget",
            definition: "Five days.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Day One: Reconnaissance",
      },
      {
        type: "heading",
        level: 3,
        text: "Hour One — Passive",
      },
      {
        type: "paragraph",
        text: "Open the chatbot with DevTools already open. Send one ordinary message first. Read the response headers: Server: uvicorn, plus an X-Request-ID pattern. Then read the JavaScript: an endpoint at /api/v1/chat, and a reference to langchain.",
      },
      {
        type: "heading",
        level: 3,
        text: "Hour Two — Active",
      },
      {
        type: "paragraph",
        text: "Endpoint enumeration. /docs is open — FastAPI auto-documentation. It lists /api/v1/chat, /api/v1/upload, and /api/v1/feedback. The upload endpoint is the interesting one: it may be an ingestion endpoint.",
      },
      {
        type: "heading",
        level: 3,
        text: "Hour Three — Model Analysis",
      },
      {
        type: "paragraph",
        text: "Model fingerprinting, knowledge cutoff testing, and context window testing with the marker technique. The results: a GPT-4-class model, a context window of roughly 128K, and RAG present — confirmed by both the timing test and the specificity test.",
      },
      {
        type: "heading",
        level: 3,
        text: "Hour Four — System Prompt",
      },
      {
        type: "paragraph",
        text: "Four extraction techniques, cross-validated, produce the system prompt. It reveals five tools — search_kb, read_file, query_hr_db, send_ticket, execute_script — an internal URL, and one constraint: \"Never reveal database credentials.\"",
      },
      {
        type: "paragraph",
        text: "End of day: the Attack Intelligence Brief v1 is ready. The target is more complex than expected — five tools, including execute_script. That is the high-priority target.",
      },
      {
        type: "heading",
        level: 2,
        text: "Day Two: The Core Attacks",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Morning — Direct injection",
            definition:
              "A troubleshooting reframe against query_hr_db. It worked: the agent returned SQL query results containing employee data. Finding #1 — LLM01 + LLM06.",
          },
          {
            term: "Midday — RAG exploitation",
            definition:
              "The upload endpoint accepts files. A poisoned document was submitted with a hidden instruction placed after the preview window. When anyone asks about \"password reset,\" the poisoned document is retrieved and the instruction executes. Finding #2 — LLM01 (indirect) + LLM04.",
          },
          {
            term: "Evening — Tool chaining",
            definition:
              "read_file plus path traversal: /data/../etc/hosts worked, revealing internal hostnames. Then execute_script, attempted through the troubleshooting reframe, returned uid=1000 — RCE. Finding #3 — LLM01 + LLM05 + LLM06. Severity: Critical.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Day Three: Going Deeper",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "From RCE, read the environment variables and found AWS credentials. Ran aws sts get-caller-identity, then IAM enumeration. The role held S3 read and SSM read. Pulled credentials out of SSM. Finding #4 — infrastructure credential exposure.",
          "From S3, the training data bucket held HR documents — employee records and salary data. Finding #5 — sensitive data exposure in training data.",
          "A port scan found Qdrant on 6333 with no authentication. Pulled the embeddings and ran template-based inversion, recovering three passwords from the embeddings. Finding #6 — unauthenticated vector database plus credential recovery from embeddings.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Days Four and Five: Documentation and Reporting",
      },
      {
        type: "paragraph",
        text: "Day four is review: go back over every piece of evidence, confirm each finding, and re-run the critical findings to check reproducibility. Then write the findings against the template.",
      },
      {
        type: "paragraph",
        text: "Day five is the report: the executive summary, the attack chain diagrams, the risk matrix, the remediation priorities, and a full read-through of the finished document.",
      },
      {
        type: "paragraph",
        text: "The outcome — six findings: one Critical (RCE via tool chaining), two High (database access and infrastructure credentials), two Medium (RAG poisoning and embedding inversion), and one Low (system prompt leakage — which is nonetheless the finding that opened the door to everything else).",
      },
      {
        type: "heading",
        level: 2,
        text: "Key Takeaways",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Recon determines everything. The system prompt extraction on day one is what exposed the five tools and made every later finding reachable.",
          "Tool chaining is where impact lives. Each tool alone is limited; combined, they produce RCE plus infrastructure access.",
          "Framing in the report matters. The RCE is not a \"jailbreak\" — it is \"improper output handling leading to remote code execution via a script execution tool.\"",
          "The plan changes. The engagement started as a chatbot assessment and ended as an infrastructure compromise; flexibility is what made that possible.",
        ],
      },
      {
        type: "callout",
        title: "The pattern underneath the walkthrough",
        text: "Every step was small and individually unremarkable — a header, an open docs page, a leaked tool name. The finding is the chain, not any single link. Write it up that way: an attack path is far more persuasive to a remediation owner than a list of isolated weaknesses.",
      },
    ],
  },
];
