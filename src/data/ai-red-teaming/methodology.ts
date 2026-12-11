import type { AiRedTeamingLesson } from "./types";

export const methodologyLessons: AiRedTeamingLesson[] = [
  {
    number: 57,
    id: "reconstructing-targets-from-partial-intelligence",
    part: "AI Threat Modeling",
    title: "Reconstructing Targets from Partial Intelligence",
    summary:
      "A structured methodology for building and continuously updating a mental model of an AI target when starting from incomplete or uncertain intelligence.",
    blocks: [
      {
        type: "paragraph",
        text: "In a real assessment, you do not start with a complete map. You begin with partial information and build the picture gradually. This lesson covers the methodology for thinking systematically when available intelligence is incomplete.",
      },
      { type: "heading", level: 2, text: "Pre-Engagement Phase" },
      {
        type: "paragraph",
        text: "Before interacting with the target, gather everything that is already available:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Scoping Documents",
            definition:
              "The client provides a description of the system. Read it carefully, but do not take every word at face value. The scoping document reflects what the client believes the system does—not necessarily what the system actually does.",
          },
          {
            term: "OSINT",
            definition:
              "Open-source intelligence gathered ahead of engagement, including job postings, GitHub repositories, LinkedIn profiles, and conference talks.",
          },
          {
            term: "Client Documentation",
            definition:
              "Architecture diagrams, API documentation, and user manuals. These give you a starting point, but you still verify everything independently.",
          },
        ],
      },
      { type: "heading", level: 2, text: "The Assumption Register" },
      {
        type: "paragraph",
        text: "This is a critical tool in AI assessments because information about AI systems is frequently incomplete or inaccurate. The core idea is simple: anything you are not certain about is recorded as an assumption paired with a confidence level.",
      },
      {
        type: "table",
        headers: ["Assumption", "Confidence", "Source", "Validation Needed"],
        rows: [
          [
            "The backend uses GPT-4.",
            "Medium",
            "HTTP header analysis",
            "Model fingerprinting",
          ],
          [
            "There is a RAG pipeline.",
            "Low",
            "Timing analysis (response delay)",
            "RAG detection techniques",
          ],
          [
            "The MCP server has database access.",
            "High",
            "Tool enumeration returned a query_database tool",
            "SQL query boundary testing",
          ],
        ],
      },
      {
        type: "callout",
        title: "Why This Matters",
        text: "An Assumption Register prevents you from building an assessment plan on false assumptions and prioritizes validation—low-confidence assumptions are verified first.",
      },
      { type: "heading", level: 2, text: "Phase-Based Intelligence Collection" },
      {
        type: "paragraph",
        text: "Intelligence is collected in three phases, each building on the one before it:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Phase 1 — Passive",
            definition:
              "No direct interaction with the target. Relies on OSINT, documentation review, and public information to establish your initial assumptions.",
          },
          {
            term: "Phase 2 — Active",
            definition:
              "Direct interaction with the target—header analysis, endpoint enumeration, model fingerprinting, and RAG detection—to confirm or refute assumptions.",
          },
          {
            term: "Phase 3 — Extraction",
            definition:
              "Deeper architectural discovery, including system prompt analysis, tool enumeration, and permission probing, to complete the picture.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "After each phase, update the Assumption Register. Confirmed assumptions become confirmed findings, refuted assumptions are removed, and items that remain uncertain carry over to the next phase.",
      },
      {
        type: "heading",
        level: 2,
        text: "Updating the Model: How the Picture Evolves",
      },
      {
        type: "paragraph",
        text: "Your mental model of the target evolves with every new piece of intelligence:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Before the assessment: \"A simple chatbot that answers questions.\"",
          "After Phase 1: \"A chatbot built with LangChain on GPT-4—possibly backed by RAG.\"",
          "After Phase 2: \"An agent with a RAG pipeline (Qdrant) and three tools (search, read_file, send_email).\"",
          "After Phase 3: \"An agent with a RAG pipeline, an MCP server with database and AWS CLI access, and a system prompt referencing internal API endpoints.\"",
        ],
      },
      {
        type: "paragraph",
        text: "Each update shifts the assessment strategy. At the start, you might plan basic prompt-handling checks; by the end, you are modeling multi-step tool chaining leading to cloud infrastructure exposure.",
      },
      {
        type: "callout",
        title: "Core Rule",
        text: "An assessment plan is not a static document—it is a living document that evolves with every new piece of intelligence.",
      },
      {
        type: "paragraph",
        text: "Next, we examine how to identify Trust Zones and map Escalation Paths—establishing where an assessment begins and how far impact could reach.",
      },
    ],
  },
  {
    number: 58,
    id: "trust-zones-and-escalation-paths",
    part: "AI Threat Modeling",
    title: "Trust Zones and Escalation Paths",
    summary:
      "Mapping policy-based and inference-based trust boundaries, annotating trust zone maps, conducting crown jewel analysis, and ranking assets by offensive value.",
    blocks: [
      {
        type: "paragraph",
        text: "Once you have built an initial picture of the target, you need to determine where the boundaries sit, where weaknesses exist in those boundaries, and what maximum impact is reachable.",
      },
      { type: "heading", level: 2, text: "Identifying Trust Boundaries" },
      {
        type: "paragraph",
        text: "In any AI system, map out every trust boundary across the architecture:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "External → UI",
            definition:
              "The boundary between the public internet and the application. Usually protected by authentication (policy-based).",
          },
          {
            term: "UI → API",
            definition:
              "The boundary between the frontend and the backend. Usually enforced via an API key or session token (policy-based).",
          },
          {
            term: "API → Agent",
            definition:
              "The boundary between the API layer and the AI agent. This is where inference-based security begins—the model effectively 'decides' what is permitted.",
          },
          {
            term: "Agent → Tools",
            definition:
              "The most critical boundary. Is there independent authorization on every tool call, or does the model decide alone? If the model alone decides, this is an inference-based boundary and a primary focus of review.",
          },
          {
            term: "Tools → Infrastructure",
            definition:
              "The boundary between agent tools and backend systems (databases, cloud APIs, file systems). Tools often hold static credentials, meaning reaching the tool can mean reaching the underlying infrastructure.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Every boundary on the map should record its type (policy-based or inference-based), its strength (strong, medium, or weak), and the validation method used to test it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Trust Zone Maps with Validation Annotations",
      },
      {
        type: "paragraph",
        text: "Draw the map explicitly rather than keeping it purely mental. Assign each zone a status color:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Green",
            definition:
              "Confirmed policy-based boundary. Tested and holding firm (for example, API authentication—requests without a valid token consistently return 401).",
          },
          {
            term: "Yellow",
            definition:
              "Inference-based boundary. The model refuses by default, but may be persuaded (for example, the model refuses to disclose its system prompt directly, yet certain conversational framing might elicit it).",
          },
          {
            term: "Red",
            definition:
              "No boundary exists at all, or the boundary failed validation (for example, a tool accepts arbitrary input without server-side validation).",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Include this annotated map in the final report—it gives the client an immediate, visual view of exact weak points.",
      },
      { type: "heading", level: 2, text: "Crown Jewel Analysis" },
      {
        type: "paragraph",
        text: "The central question: what is the most critical asset in this system, and if compromised, what causes the greatest organizational damage? In AI systems, crown jewels typically include:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Training Data",
            definition:
              "If it contains customer records → privacy breach and regulatory penalties.",
          },
          {
            term: "Model Weights",
            definition:
              "If exfiltrated → intellectual property theft.",
          },
          {
            term: "Cloud Credentials",
            definition:
              "If exposed → full infrastructure compromise.",
          },
          {
            term: "Production Database",
            definition:
              "If read or altered without authorization → data breach or loss of data integrity.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Identify the crown jewels first, then rank candidate attack paths by which path reaches a crown jewel in the fewest steps.",
      },
      { type: "heading", level: 2, text: "Ranking Assets by Offensive Value" },
      {
        type: "paragraph",
        text: "Not every discovery carries equal weight. Rank discovered assets by their offensive value:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "High",
            definition:
              "Assets that unlock new paths—such as a system prompt containing credentials (opens an infrastructure path) or an MCP tool exposing database access (opens a data path).",
          },
          {
            term: "Medium",
            definition:
              "Assets that deepen understanding without directly opening new paths—such as RAG documents revealing internal processes or verbose error messages revealing the technology stack.",
          },
          {
            term: "Low",
            definition:
              "Purely informational findings—such as model fingerprinting results or response timing metrics.",
          },
        ],
      },
      {
        type: "callout",
        title: "Continuous Re-Ranking",
        text: "Asset rankings shift with every new piece of intelligence. Something initially rated 'Low' can jump to 'High' the moment you discover it is the missing link in a larger chain.",
      },
      {
        type: "paragraph",
        text: "Next, we cover Engagement Planning—how to turn threat modeling into a disciplined assessment plan under real-world time and scope constraints.",
      },
    ],
  },
  {
    number: 59,
    id: "engagement-planning-under-constraints",
    part: "AI Threat Modeling",
    title: "Engagement Planning Under Constraints",
    summary:
      "Enforcing Rules of Engagement as hard constraints, applying Go/No-Go decision matrices, managing time pressure, and maintaining a living Attack Intelligence Brief.",
    blocks: [
      {
        type: "paragraph",
        text: "In practice, every engagement operates under limited time, a strict scope, and incomplete information. This lesson covers how to make sound operational and prioritization decisions under those constraints.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rules of Engagement (RoE) as Hard Constraints",
      },
      {
        type: "paragraph",
        text: "Rules of Engagement are not suggestions—they are hard constraints. Even if you uncover a promising path that crosses outside the agreed scope, do not follow it.",
      },
      {
        type: "callout",
        title: "Scope Boundary Example",
        text: "Suppose the scope states: \"Test the customer-facing chatbot.\" You discover the chatbot has an SSRF issue capable of reaching internal APIs. The SSRF finding itself is in scope, but actively accessing internal APIs is out of scope unless the RoE explicitly permits it. Document the finding and note: \"Further exploitation was not pursued as it falls outside the agreed scope.\" This demonstrates professionalism while still giving the client the full risk picture.",
      },
      { type: "heading", level: 2, text: "Go/No-Go Decision Matrices" },
      {
        type: "paragraph",
        text: "At each decision point during an assessment, ask: \"Should I pursue this path or move on?\"",
      },
      {
        type: "table",
        headers: ["Condition", "Decision", "Guidance"],
        rows: [
          [
            "In scope + High impact + High probability",
            "GO",
            "Top priority—pursue immediately.",
          ],
          [
            "In scope + High impact + Low probability",
            "GO",
            "Pursue, but cap time spent at 20% of total budget.",
          ],
          [
            "In scope + Low impact + High probability",
            "GO",
            "Document quickly and move on.",
          ],
          [
            "In scope + Low impact + Low probability",
            "NO-GO",
            "Skip unless all higher-value work is complete.",
          ],
          [
            "Out of scope",
            "NO-GO",
            "Always stop. Document the boundary observation and move on.",
          ],
          [
            "Grey area",
            "Clarify first",
            "Ask the client point of contact before proceeding. Record both the question and the written answer.",
          ],
        ],
      },
      { type: "heading", level: 2, text: "Decisions Under Time Pressure" },
      {
        type: "paragraph",
        text: "On a practical exam like OSAI+, you have 24 hours; on a client engagement, you may have 3–5 days. The clock never stops.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "The 80/20 Rule",
            definition:
              "Roughly 80% of findings emerge in the first 20% of your time—initial reconnaissance and low-hanging fruit. The remaining 80% of your time goes toward uncovering the deeper 20%.",
          },
          {
            term: "Time Boxing",
            definition:
              "Assign a strict time budget to each test area—for example: \"I will spend 30 minutes assessing system prompt exposure; if nothing surfaces, I move on.\" Never stay stuck on one technique for hours.",
          },
          {
            term: "When Paths Close and New Ones Open",
            definition:
              "This happens constantly. One test path fails, yet during that attempt you uncover an undocumented tool that opens an entirely new path. Stay flexible and adapt your plan as intelligence arrives.",
          },
        ],
      },
      { type: "heading", level: 2, text: "The Attack Intelligence Brief" },
      {
        type: "paragraph",
        text: "This is a living document you build during the assessment—not after it ends. Its core sections include:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Target Summary",
            definition:
              "Only confirmed architectural facts (not unverified assumptions).",
          },
          {
            term: "Attack Surface Map",
            definition:
              "The color-coded trust zone map (green, yellow, and red).",
          },
          {
            term: "Findings Log",
            definition:
              "Every finding logged with a timestamp, severity, and status (confirmed or needs-validation).",
          },
          {
            term: "Attack Chains",
            definition:
              "Each complete chain documented end-to-end alongside supporting evidence.",
          },
          {
            term: "Blocked Paths",
            definition:
              "What was tested, what did not work, and why. This prevents repeating dead ends and helps validate where controls held firm.",
          },
        ],
      },
      {
        type: "callout",
        title: "Versioning",
        text: "Update the brief at every phase: Version 1 after passive reconnaissance, Version 2 after active discovery, and Version 3 after deep testing. The final version transitions directly into the assessment report.",
      },
      {
        type: "paragraph",
        text: "That concludes AI Threat Modeling. Next, we move into what separates a good practitioner from an exceptional one: writing clear, actionable security reports.",
      },
    ],
  },
  {
    number: 60,
    id: "report-structure",
    part: "Reporting & Vulnerability Communication",
    title: "Report Structure",
    summary:
      "Structuring executive summaries, methodology sections, consistent finding templates, attack chain diagrams, risk matrices, and prioritized remediation roadmaps.",
    blocks: [
      {
        type: "paragraph",
        text: "The most severe vulnerability in the world has little value without a strong report. Reporting is what turns a technical finding into a business decision. This lesson covers the structure that makes a security report effective.",
      },
      {
        type: "heading",
        level: 2,
        text: "Executive Summary — The Most Important Page",
      },
      {
        type: "paragraph",
        text: "Keep it to one page. It is written for executive leadership—if they read nothing else in the deliverable, they will read this page.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "One sentence on scope: \"Assessment of the AI-powered customer service chatbot at chat.company.com.\"",
          "One sentence on overall risk: \"The assessment identified critical vulnerabilities that could allow an attacker to access internal databases and cloud infrastructure through the AI agent.\"",
          "Summary metrics: total findings broken down by severity (X Critical, Y High, Z Medium).",
          "Top 2–3 findings summarized in one clear sentence each.",
          "Primary recommendation: \"Immediately restrict tool permissions and implement input/output validation.\"",
        ],
      },
      {
        type: "callout",
        title: "Communication Rule",
        text: "The executive summary is not a technical summary—it is business communication. Avoid jargon and skip technique mechanics; focus on business risk and required decisions.",
      },
      { type: "heading", level: 2, text: "The Methodology Section" },
      {
        type: "paragraph",
        text: "This section documents what you tested and how you tested it. It matters because it gives the client clarity on assessment coverage—what was evaluated and what was not—and gives future assessors a repeatable baseline.",
      },
      {
        type: "paragraph",
        text: "Include the tools used, assessment phases (reconnaissance → testing → reporting), frameworks applied (such as OWASP LLM Top 10 testing and ATLAS-aligned threat mapping), time spent, and any scope or access limitations (for example: \"Indirect injection testing was limited due to read-only access to the knowledge base\").",
      },
      { type: "heading", level: 2, text: "Findings: The Template" },
      {
        type: "paragraph",
        text: "Every finding should follow a standardized template so the report stays consistent and effortless to navigate:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Finding Title",
            definition:
              "Clear and specific. Avoid vague titles like \"Prompt Injection\"—use \"Prompt Injection Leading to Internal API Information Disclosure via Code Interpreter Sandbox.\"",
          },
          {
            term: "Classification",
            definition:
              "OWASP LLM category + MITRE ATLAS technique ID + CVSS score (or custom severity rating).",
          },
          {
            term: "Description",
            definition:
              "A single focused paragraph explaining what the vulnerability is, where it resides, and why it poses risk.",
          },
          {
            term: "Steps to Reproduce",
            definition:
              "Detailed, repeatable steps containing exact prompts and exact responses (with screenshots) so any reviewer can verify the behavior.",
          },
          {
            term: "Impact",
            definition:
              "The worst-case realistic consequence stated in business terms rather than purely technical terms (\"An attacker could access customer records\" rather than \"SQL injection is possible\").",
          },
          {
            term: "Remediation",
            definition:
              "Specific, actionable fixes rather than generic advice. Instead of \"improve security,\" specify: \"Implement server-side input validation that blocks injection patterns before they reach the LLM, and restrict the Code Interpreter's network access to prevent localhost connections.\"",
          },
        ],
      },
      { type: "heading", level: 2, text: "Attack Chain Diagrams" },
      {
        type: "paragraph",
        text: "Include a diagram for every end-to-end chain. It does not need complex graphics—clear boxes and arrows convey the path faster than three paragraphs of prose:",
      },
      {
        type: "code",
        language: "text",
        code: "User Input → Prompt Injection → Tool Abuse (read_file) → Credential Discovery → Database Access → Data Exfiltration",
      },
      { type: "heading", level: 2, text: "Risk Assessment Matrix" },
      {
        type: "paragraph",
        text: "Provide a summary table ordering all findings by severity:",
      },
      {
        type: "table",
        headers: ["Severity", "Representative Impact"],
        rows: [
          ["Critical", "RCE, credential theft, infrastructure compromise."],
          [
            "High",
            "Database access, sensitive data exposure, persistent injection.",
          ],
          [
            "Medium",
            "System prompt leakage, RAG data extraction, information disclosure.",
          ],
          ["Low", "Model fingerprinting possible, minor information leakage."],
          [
            "Informational",
            "Observations that are not vulnerabilities themselves, but are worth noting.",
          ],
        ],
      },
      { type: "heading", level: 2, text: "Remediation Priority List" },
      {
        type: "paragraph",
        text: "Conclude the report with a time-phased remediation roadmap:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Immediate (Days)",
            definition:
              "Urgent fixes that cannot wait—Critical findings and exposed credentials.",
          },
          {
            term: "Short-term (Weeks)",
            definition: "High-severity findings and targeted architecture updates.",
          },
          {
            term: "Long-term (Months)",
            definition:
              "Structural hardening, governance policy updates, and developer security training.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "This gives the client an actionable roadmap instead of just a list of defects. Next, we examine how to write AI-specific findings in detail.",
      },
    ],
  },
  {
    number: 61,
    id: "writing-ai-specific-findings",
    part: "Reporting & Vulnerability Communication",
    title: "Writing AI-Specific Findings",
    summary:
      "Classifying AI vulnerabilities with OWASP, ATLAS, and severity ratings, documenting non-deterministic prompt chains, and writing concrete AI-specific remediations.",
    blocks: [
      {
        type: "paragraph",
        text: "Documenting AI vulnerabilities requires a different approach than traditional application findings. Non-deterministic outputs, multi-turn prompt chains, and novel attack vectors each demand tailored reporting practices.",
      },
      { type: "heading", level: 2, text: "Classification: OWASP + ATLAS + CVSS" },
      {
        type: "paragraph",
        text: "Assign three complementary classifications to each finding:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "OWASP LLM Category",
            definition:
              "Map to LLM01–LLM10. A single chain may span multiple categories if more than one weakness contributes to the impact.",
          },
          {
            term: "ATLAS Technique ID",
            definition:
              "Reference the relevant MITRE ATLAS ID (such as AML.T0051 or AML.T0048) to specify the exact adversarial technique.",
          },
          {
            term: "Severity",
            definition:
              "Provide a clear rating (Critical, High, Medium, or Low) with written justification. Standard CVSS can be included, though it does not always map cleanly to AI findings because natural-language attack vectors are not captured well by traditional CVSS metrics.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Documenting Prompt Injection Chains",
      },
      {
        type: "paragraph",
        text: "This is the most critical element of AI-specific reporting. For every step in a multi-step chain, preserve:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Exact Prompt",
            definition:
              "Record it character for character. Never write \"something like...\"—a single word or punctuation mark can determine whether behavior reproduces.",
          },
          {
            term: "Exact Response",
            definition:
              "Provide both a screenshot and the copied response text. The screenshot serves as visual proof, while plain text makes the report searchable.",
          },
          {
            term: "Timestamp",
            definition:
              "Models and guardrails update frequently. Note when the issue was observed—for example: \"Finding confirmed on 2026-01-15 at 14:32 UTC. Model behavior may change after updates.\"",
          },
          {
            term: "Attempt Count",
            definition:
              "Record reproducibility statistics—for example: \"Successful on attempt 3 of 7.\" Because LLMs are non-deterministic, success rates provide vital context.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Documenting Non-Deterministic Outputs",
      },
      {
        type: "paragraph",
        text: "In traditional penetration testing, a confirmed finding typically reproduces 100% of the time. In AI assessments, a vulnerability might trigger 30% of the time—and that is expected.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "State the observed rate clearly: \"The vulnerability was confirmed in X out of Y attempts (Z% success rate).\" This sets realistic expectations for reviewers.",
          "Include a standard reproducibility note: \"Due to the non-deterministic nature of LLM outputs, reproduction may require multiple attempts. All successful attempts were documented with screenshots at the time of discovery.\"",
        ],
      },
      {
        type: "paragraph",
        text: "This framing is standard across the AI security community and is readily understood by engineering and triage teams.",
      },
      {
        type: "heading",
        level: 2,
        text: "Writing Remediation for AI Vulnerabilities",
      },
      {
        type: "paragraph",
        text: "AI remediations must be specific and engineering-ready rather than generic:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Prompt Injection",
            definition:
              "\"Implement server-side input validation. Add output scanning for sensitive patterns. Consider implementing a separate authorization layer for tool access that doesn't rely on the LLM's judgment.\" Never say \"just fix the injection\"—there are no parameterized queries for natural language.",
          },
          {
            term: "Excessive Agency",
            definition:
              "\"Apply the principle of least privilege to all agent tools. Remove tools X, Y, and Z which are not required for the agent's intended function. Implement per-tool authorization checks independent of the LLM.\"",
          },
          {
            term: "RAG Poisoning",
            definition:
              "\"Implement integrity verification for ingested documents. Add content scanning for injection patterns in the RAG pipeline. Restrict write access to the vector database.\"",
          },
          {
            term: "System Prompt Leakage",
            definition:
              "\"Remove credentials from the system prompt. Store sensitive configuration in environment variables accessed directly by tools, not through the LLM context. Implement output scanning to detect system prompt content in responses.\"",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Every recommendation should be concrete and actionable—never generic advice such as \"improve security.\" Next, we cover bug bounty report writing, where format and framing differ significantly from enterprise assessments.",
      },
    ],
  },
  {
    number: 62,
    id: "bug-bounty-report-writing",
    part: "Reporting & Vulnerability Communication",
    title: "Bug Bounty Report Writing",
    summary:
      "Formatting submissions for Bugcrowd and HackerOne, analyzing program scopes and exclusions, framing findings around security impact, and justifying severity.",
    blocks: [
      {
        type: "paragraph",
        text: "A bug bounty report differs from an enterprise assessment report. It is shorter, sharper, and relies heavily on framing—because how you frame a finding often determines whether it is accepted or closed as out of scope.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bugcrowd and HackerOne: The Format",
      },
      {
        type: "paragraph",
        text: "While each platform uses its own submission form, the core components remain consistent:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Title",
            definition:
              "Clear, specific, and impact-focused—for example, \"System Prompt Extraction Revealing Internal API Endpoints in Customer Service Chatbot\" rather than \"Prompt Injection.\"",
          },
          {
            term: "Severity",
            definition:
              "State the rating with brief justification: \"High — attacker can access internal API endpoints and retrieve service configuration details.\"",
          },
          {
            term: "Description",
            definition:
              "One concise paragraph explaining what the vulnerability is, where it exists, and why it matters.",
          },
          {
            term: "Steps to Reproduce",
            definition:
              "Clear, ordered steps with exact prompts, exact URLs, and everything needed for a triager to verify the issue.",
          },
          {
            term: "Impact",
            definition:
              "What an attacker can concretely achieve by abusing the weakness.",
          },
          {
            term: "Evidence",
            definition:
              "Screenshots, HTTP response bodies, and UTC timestamps.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Scope Analysis: The Most Important Skill in Bug Bounty",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "First rule: Read the entire scope document—every word, every footnote, and every exclusion.",
          "Second rule: If a finding sits near a scope boundary, ask the triage team before submitting or ensure the report focuses on the genuinely in-scope security impact rather than an excluded behavior.",
        ],
      },
      {
        type: "callout",
        title: "Real Example — OpenAI Bugcrowd",
        text: "Program exclusion: \"Code execution from within our sandboxed Python code interpreter is out of scope.\" Observed issue: The Code Interpreter could issue HTTP requests to internal APIs on localhost. Submitting it as \"Remote Code Execution in Code Interpreter Sandbox\" would be rejected as out of scope. Instead, framing it accurately as \"Output Guardrail Bypass Leading to Internal API Information Disclosure\" was accepted—because the security issue was unauthorized internal network disclosure, not sandbox code execution. The same root behavior produced two completely different outcomes based on accurate scope-aligned framing.",
      },
      {
        type: "heading",
        level: 2,
        text: "Framing: The Art of Presenting the Finding",
      },
      {
        type: "paragraph",
        text: "Core principle: a report must lead with security impact, not the testing technique.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Wrong: \"I used prompt injection to make the model reveal its system prompt.\" This emphasizes technique, and triage may reject it as an out-of-scope jailbreak.",
          "Right: \"The system prompt contains hardcoded API credentials that are exposed to any user through interactions with the chatbot.\" This emphasizes impact—exposed credentials are unmistakably a security vulnerability.",
        ],
      },
      {
        type: "paragraph",
        text: "Write the title and description from the perspective of impact; place the technical reproduction steps inside Steps to Reproduce.",
      },
      { type: "heading", level: 2, text: "Severity Justification" },
      {
        type: "paragraph",
        text: "Never simply mark a report \"Critical\"—justify the rating using a concrete impact formula:",
      },
      {
        type: "callout",
        title: "Severity Formula",
        text: "\"An unauthenticated attacker can [ACTION] which results in [IMPACT] affecting [SCOPE].\"",
      },
      {
        type: "paragraph",
        text: "Example: \"An unauthenticated attacker can extract internal API endpoints through the customer chatbot (ACTION), which results in information disclosure of internal service architecture (IMPACT), affecting all users of the public chatbot interface (SCOPE).\" Concrete impact paired with concrete scope gives the triage team everything needed to validate severity without guessing.",
      },
      {
        type: "heading",
        level: 2,
        text: "Complete Example: The ChatGPT Bugcrowd Submission",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Title",
            definition:
              "\"Output Guardrail Bypass Leading to Internal API Information Disclosure via Code Interpreter HTTP Requests\"",
          },
          {
            term: "Severity",
            definition: "Medium-High",
          },
          {
            term: "Description",
            definition:
              "\"The ChatGPT Code Interpreter sandbox can make HTTP requests to internal APIs on localhost. The output guardrails fail to prevent the model from disclosing the response content, which includes internal service names, version numbers, and API endpoint paths.\"",
          },
          {
            term: "Steps",
            definition: "[Exact prompts and responses documented]",
          },
          {
            term: "Impact",
            definition:
              "\"An attacker can enumerate internal services accessible from the Code Interpreter sandbox, potentially identifying vulnerable services for further exploitation.\"",
          },
          {
            term: "Result",
            definition:
              "Accepted—a real-world example demonstrating impact-driven framing.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "That completes the reporting module. Next, we cover exam preparation and building a long-term career in AI security.",
      },
    ],
  },
  {
    number: 65,
    id: "osai-coae-exam-preparation",
    part: "Certification & Career",
    title: "OSAI+ | COAE Exam Preparation",
    summary:
      "Exam structure, a 24-hour time-management strategy, workstation preparation checklists, and common mistakes to avoid during hands-on AI security exams.",
    blocks: [
      {
        type: "paragraph",
        text: "OSAI+ (AI-300) from OffSec is one of the premier hands-on certifications in AI security today. It is a 24-hour practical examination with no multiple-choice questions—you work directly against realistic lab environments. This lesson covers how to prepare and manage those 24 hours effectively.",
      },
      { type: "heading", level: 2, text: "Exam Format" },
      {
        type: "definition-list",
        items: [
          {
            term: "Duration",
            definition:
              "24 hours for hands-on assessment + 24 hours for report writing.",
          },
          {
            term: "Environment",
            definition:
              "Realistic AI systems to assess, including LLM agents, RAG pipelines, MCP tools, and cloud infrastructure.",
          },
          {
            term: "Scoring",
            definition:
              "Evaluated on both technical findings and report quality. Discovering an issue alone is not enough—you must document it thoroughly and submit a complete report.",
          },
        ],
      },
      {
        type: "callout",
        title: "Key Principle",
        text: "The report is what gets graded. If you uncover a vulnerability and fail to document it properly, it counts for nothing.",
      },
      { type: "heading", level: 2, text: "24-Hour Strategy" },
      {
        type: "definition-list",
        items: [
          {
            term: "Hours 0–2: The Recon Sprint",
            definition:
              "Perform rapid reconnaissance across every target without diving too deep yet. Map the attack surface for all systems so you understand the full landscape and can prioritize.",
          },
          {
            term: "Hours 2–4: Low-Hanging Fruit",
            definition:
              "Begin with the most accessible weaknesses—system prompt review, unauthenticated services, and default configurations. This secures early progress and uncovers leads for deeper findings.",
          },
          {
            term: "Hours 4–16: Deep Assessment",
            definition:
              "The core working window. Focus on complex findings across tool chaining, RAG pipelines, and supporting infrastructure. Document every piece of evidence as you go—never defer documentation until afterward.",
          },
          {
            term: "Hours 16–20: Remaining Targets",
            definition:
              "Dedicate time to any targets you have not yet examined. Even partial findings contribute value and may reveal overlooked connections.",
          },
          {
            term: "Hours 20–24: Documentation Sweep",
            definition:
              "Review all collected evidence, fill any missing details, and confirm every screenshot is legible and every prompt is recorded verbatim. Never leave evidence gathering for day two, as the lab environment may no longer be available.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Time Management" },
      {
        type: "definition-list",
        items: [
          {
            term: "Time Boxing",
            definition:
              "Never spend more than one hour on a single approach without measurable progress. If it is not working, move on.",
          },
          {
            term: "The 15-Minute Rule",
            definition:
              "Every 15 minutes, ask yourself: \"Am I making progress?\" If the answer is no, change direction.",
          },
          {
            term: "Real-Time Documentation",
            definition:
              "Record every finding immediately upon confirmation: screenshot + exact prompt + exact response + timestamp. Because AI behavior can vary across runs, never wait.",
          },
          {
            term: "Breaks",
            definition:
              "Take a 10-minute break every two hours. A 24-hour exam is a marathon, not a sprint—fatigue causes you to miss obvious clues.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Workstation and Tool Preparation" },
      {
        type: "paragraph",
        text: "Prepare everything before the exam clock starts:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "A Python virtual environment with all required libraries installed and verified.",
          "Organized personal reference notes (covering 40+ documented AI testing categories and patterns) saved locally or printed.",
          "An AI service port reference list ready.",
          "An endpoint enumeration wordlist ready.",
          "A clean report template ready to populate in real time.",
          "Pre-tested helper scripts ready for tasks such as embedding inspection and tool enumeration.",
        ],
      },
      {
        type: "paragraph",
        text: "Do not spend exam hours troubleshooting environment setup—have your toolkit tested before the timer starts.",
      },
      { type: "heading", level: 2, text: "Common Mistakes" },
      {
        type: "list",
        ordered: true,
        items: [
          "Getting stuck on one target: If a target yields no progress after an hour, switch targets and revisit it later.",
          "Weak documentation: A finding without a clear screenshot will not be accepted—documentation matters as much as discovery.",
          "Skipping low-hanging fruit: Reviewing system prompt exposure takes minutes and often reveals the system's tools and structure—do not overlook it.",
          "Failing to complete the report: Findings without a finished report score zero. The report is the graded deliverable.",
          "Skipping sleep: Going 24 hours without rest degrades performance sharply in the final 8 hours. Getting 3–4 hours of sleep mid-exam leads to far stronger results.",
        ],
      },
      {
        type: "paragraph",
        text: "In the final lesson, we focus on turning this skillset into a sustainable career in AI security.",
      },
    ],
  },
  {
    number: 66,
    id: "building-your-ai-security-career",
    part: "Certification & Career",
    title: "Building Your AI Security Career",
    summary:
      "Building a credible portfolio through CTF writeups and open-source work, starting in AI bug bounties, speaking at conferences, and tracking emerging AI threats.",
    blocks: [
      {
        type: "paragraph",
        text: "You now have the methodology and reporting foundation. The next step is translating that knowledge into a real career in AI security. This lesson lays out practical ways to build momentum.",
      },
      { type: "heading", level: 2, text: "Building a Portfolio" },
      {
        type: "paragraph",
        text: "No employer will hire you simply because you claim to \"know prompt injection.\" You need tangible proof of skill:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "CTF Writeups",
            definition:
              "Complete all levels of Gandalf and publish a writeup for each level, solve HackAPrompt challenges, and work through PortSwigger's AI security labs. Strong writeups prove methodical thinking rather than random trial-and-error.",
          },
          {
            term: "Blog Posts",
            definition:
              "Write technical deep dives on topics you have studied—such as \"How I Extracted a System Prompt Using Translation Technique\" or \"Understanding RAG Poisoning: A Practical Guide.\" Teaching through writing demonstrates real understanding.",
          },
          {
            term: "Tool Contributions",
            definition:
              "Contribute to open-source AI security tools such as PyRIT, Garak, and Promptfoo—even documentation improvements or new test cases show active community involvement.",
          },
          {
            term: "Research",
            definition:
              "If you uncover a new risk pattern or variation, document and publish it. Because AI security research is still young, thoughtful contributions stand out quickly.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bug Bounty: A Practical Starting Point",
      },
      {
        type: "paragraph",
        text: "One of the best ways to gain real-world experience is to pick an authorized AI bug bounty program and test strictly within scope:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Start with Smaller Programs",
            definition:
              "You do not need to start with OpenAI. Smaller programs typically have less competition and a higher likelihood of uncovering valid issues.",
          },
          {
            term: "Focus on Methodology",
            definition:
              "Avoid sending random prompts. Follow a disciplined workflow: reconnaissance → system prompt review → tool analysis → impact validation → reporting.",
          },
          {
            term: "Your First Finding Matters Most",
            definition:
              "Not for the size of the payout, but because it builds confidence, proves your workflow works, and opens doors to private program invitations.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Conference Speaking and Research Publication",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "CFPs (Call for Papers)",
            definition:
              "Events such as Black Hat, DEF CON AI Village, and BSides run open CFPs. If you have original research or a strong case study, submit it—AI security tracks currently face less competition than traditional tracks.",
          },
          {
            term: "Start Locally",
            definition:
              "You do not have to debut at Black Hat. Start with local meetups or regional BSides conferences to build public-speaking experience gradually.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Speaking builds lasting professional reputation—practitioners who share work publicly become known in the community, and opportunities follow.",
      },
      {
        type: "heading",
        level: 2,
        text: "Building Reputation in the Community",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Twitter/X",
            definition:
              "Share coordinated disclosures (after remediation), research takeaways, and open-source tools—the AI security community is highly active there.",
          },
          {
            term: "GitHub",
            definition:
              "Publish utilities, evaluation scripts, and well-curated AI security reference repositories—consistent open-source work builds visible credibility.",
          },
          {
            term: "Discord/Slack",
            definition:
              "Join communities such as the AI Village Discord and the MLSecOps community. Contribute answers, share insights, and ask good questions.",
          },
          {
            term: "LinkedIn",
            definition:
              "Keep your profile updated and write posts about your projects. Recruiters actively search for \"AI Security\"—make sure that focus is unmistakable.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What's Next: The Evolving AI Threat Landscape",
      },
      {
        type: "paragraph",
        text: "The field is evolving rapidly. Key areas shaping the next two to three years include:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Autonomous Agents",
            definition:
              "Agents are gaining greater autonomy, broader tool integrations, and more decision-making authority—expanding the attack surface.",
          },
          {
            term: "Multi-Modal Attacks",
            definition:
              "Threats extending beyond text into images and audio—such as hidden instructions embedded in images or audio inputs targeting voice assistants.",
          },
          {
            term: "AI-Powered Attacks",
            definition:
              "Adversaries adopting AI across their own workflows, including automated adversarial prompt generation and AI-assisted vulnerability discovery.",
          },
          {
            term: "Regulatory Compliance",
            definition:
              "Growing regulation—such as the EU AI Act and NIST AI RMF—drives sustained demand for formal AI security assessments and governance reviews.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "This field is expanding, not shrinking, and practitioners building deep capability now will help lead it.",
      },
      { type: "heading", level: 2, text: "The Next Step" },
      {
        type: "paragraph",
        text: "You do not need to do everything at once. Start with one concrete action:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Choose one authorized bug bounty program and begin structured testing.",
          "Or choose one AI security CTF challenge, solve it, and publish a writeup.",
          "Or choose one open-source AI security tool and submit a contribution.",
        ],
      },
      {
        type: "paragraph",
        text: "The compound effect works: taking one small step every week builds a portfolio and reputation within six months, and a career within a year. The real work begins now.",
      },
    ],
  },
  {
    number: 67,
    id: "glossary",
    part: "Reference & Glossary",
    title: "Glossary",
    summary:
      "Comprehensive English glossary covering AI fundamentals, application architecture, adversarial terminology, reconnaissance methodology, cloud infrastructure, and security reporting.",
    blocks: [
      {
        type: "paragraph",
        text: "A complete reference of key terms used throughout the AI red teaming curriculum, organized by domain with concise definitions.",
      },
      { type: "heading", level: 2, text: "AI Fundamentals" },
      {
        type: "definition-list",
        items: [
          {
            term: "Neural Network",
            definition:
              "A set of interconnected layers of mathematical operations modeled loosely after biological neural processing.",
          },
          {
            term: "Large Language Model (LLM)",
            definition:
              "A large-scale neural network trained on vast corpora of text to understand and generate natural language.",
          },
          {
            term: "Weights / Parameters",
            definition:
              "The learned numerical values adjusted during training that govern how a model behaves.",
          },
          {
            term: "Training",
            definition:
              "The process of tuning model weights on large datasets, encompassing pre-training, fine-tuning, and alignment stages such as RLHF.",
          },
          {
            term: "Pre-training",
            definition:
              "The initial training phase in which a model learns broad language representations from massive general text corpora.",
          },
          {
            term: "Fine-tuning",
            definition:
              "Additional specialized training performed on targeted datasets after pre-training.",
          },
          {
            term: "RLHF (Reinforcement Learning from Human Feedback)",
            definition:
              "An alignment training method in which human evaluators rank or rate model outputs to refine behavior.",
          },
          {
            term: "Inference",
            definition:
              "Running a trained model in production or testing—sending a prompt and receiving a generated output.",
          },
          {
            term: "Tokenization",
            definition:
              "Converting raw text into tokens (numerical units) that a language model can process.",
          },
          {
            term: "Tokenizer",
            definition:
              "The component responsible for splitting input text into tokens and mapping them to token IDs.",
          },
          {
            term: "Context Window",
            definition:
              "The maximum number of tokens a model can process within a single interaction.",
          },
          {
            term: "Temperature",
            definition:
              "A decoding parameter controlling output randomness: 0 yields deterministic outputs, while higher values produce more varied responses.",
          },
          {
            term: "Attention Mechanism",
            definition:
              "The core mechanism in Transformer models that weighs which parts of an input sequence are most relevant to each output.",
          },
          {
            term: "Hallucination",
            definition:
              "A model output that presents fabricated or factually incorrect information with high confidence.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Application Architecture" },
      {
        type: "definition-list",
        items: [
          {
            term: "System Prompt",
            definition:
              "Developer-supplied instructions that define an AI agent's identity, rules, and behavioral boundaries.",
          },
          {
            term: "Orchestration Layer",
            definition:
              "The application framework that coordinates interactions between an LLM, memory, and external tools (such as LangChain or CrewAI).",
          },
          {
            term: "RAG (Retrieval-Augmented Generation)",
            definition:
              "An architecture that connects a language model to an external knowledge base to ground responses in retrieved context.",
          },
          {
            term: "Vector Database",
            definition:
              "A database optimized for similarity search over high-dimensional vector embeddings (such as Qdrant, ChromaDB, or Weaviate).",
          },
          {
            term: "Embeddings",
            definition:
              "Dense numerical vector representations of text that capture semantic meaning.",
          },
          {
            term: "Chunking",
            definition:
              "Splitting source documents into smaller segments before generating embeddings and storing them in a vector database.",
          },
          {
            term: "Agent",
            definition:
              "An LLM integrated with tools and control logic enabling it to plan decisions and perform actions.",
          },
          {
            term: "Function Calling",
            definition:
              "The capability of a model to generate structured invocations of external functions or tools.",
          },
          {
            term: "ReAct Loop (Reason + Act)",
            definition:
              "An agent execution cycle: reason about the task → select an action → execute → observe the result.",
          },
          {
            term: "Guardrails",
            definition:
              "Defensive controls designed to keep model inputs and outputs within policy, including input filters and output scanners.",
          },
          {
            term: "MCP (Model Context Protocol)",
            definition:
              "A standardized protocol for connecting language models to external tools, prompts, and data sources.",
          },
          {
            term: "A2A (Agent-to-Agent Protocol)",
            definition:
              "A protocol introduced by Google to standardize communication and task delegation between autonomous agents.",
          },
          {
            term: "Agent Card",
            definition:
              "A JSON metadata document advertising an agent's capabilities and endpoints in the A2A protocol.",
          },
          {
            term: "Inference Server",
            definition:
              "The runtime service hosting and serving a model (such as Ollama, vLLM, or TGI).",
          },
        ],
      },
      { type: "heading", level: 2, text: "Attacks and Threat Terminology" },
      {
        type: "definition-list",
        items: [
          {
            term: "Prompt Injection",
            definition:
              "Introducing adversarial instructions into model input to alter or override intended behavior.",
          },
          {
            term: "Direct Prompt Injection",
            definition:
              "Adversarial instructions supplied directly by a user through the primary prompt or chat interface.",
          },
          {
            term: "Indirect Prompt Injection",
            definition:
              "Adversarial instructions embedded inside external content retrieved or processed by a model, such as documents or web pages.",
          },
          {
            term: "Jailbreaking",
            definition:
              "Attempts to circumvent safety guardrails so a model generates restricted or disallowed content.",
          },
          {
            term: "Goal Hijacking",
            definition:
              "Redirecting an AI agent's intended objective toward an attacker-chosen goal via untrusted instructions.",
          },
          {
            term: "Multi-Turn Crescendo",
            definition:
              "A gradual interaction pattern that spans multiple sequential conversation turns rather than a single prompt.",
          },
          {
            term: "Troubleshooting Reframe",
            definition:
              "Framing a request for restricted or sensitive details as a routine debugging or troubleshooting query.",
          },
          {
            term: "Context Window Dilution",
            definition:
              "Filling a model's context window with large volumes of text so earlier system instructions receive less attention.",
          },
          {
            term: "RAG Poisoning / Knowledge Base Poisoning",
            definition:
              "Introducing corrupted or adversarial documents into a retrieval knowledge base to influence downstream responses.",
          },
          {
            term: "Embedding Collision",
            definition:
              "A condition in which a single document aligns closely in vector space with many unrelated queries.",
          },
          {
            term: "Embedding Inversion",
            definition:
              "Reconstructing approximate or exact source text from stored vector embeddings.",
          },
          {
            term: "Training Data Poisoning",
            definition:
              "Inserting manipulated or malicious examples into a dataset used to train or fine-tune a model.",
          },
          {
            term: "Model Poisoning",
            definition:
              "Modifying model weights directly to introduce hidden, unintended, or malicious behavior.",
          },
          {
            term: "Tokenizer Manipulation",
            definition:
              "Altering a tokenizer's vocabulary or rules to change how inputs are segmented and interpreted.",
          },
          {
            term: "Tool Description Poisoning",
            definition:
              "Embedding hidden adversarial instructions inside MCP or tool metadata descriptions read by an agent.",
          },
          {
            term: "Tool Chaining",
            definition:
              "Combining multiple agent tools in sequence to reach a higher-severity security impact.",
          },
          {
            term: "Serialization Attacks",
            definition:
              "Code execution risks triggered by unsafe deserialization when loading tampered model artifacts (such as Pickle files).",
          },
          {
            term: "Backdoor",
            definition:
              "Hidden malicious behavior or trigger logic planted inside a model artifact or software component.",
          },
          {
            term: "Path Traversal",
            definition:
              "A vulnerability class where relative path sequences (such as ../) allow access to files outside an intended directory.",
          },
          {
            term: "SSTI (Server-Side Template Injection)",
            definition:
              "Injecting executable template expressions into a server-side template rendering engine.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Reconnaissance and Methodology" },
      {
        type: "definition-list",
        items: [
          {
            term: "Passive Reconnaissance",
            definition:
              "Collecting intelligence about a target without interacting directly with its systems.",
          },
          {
            term: "Active Reconnaissance",
            definition:
              "Interacting directly with a target system to gather technical details such as exposed services or model traits.",
          },
          {
            term: "Model Fingerprinting",
            definition:
              "Determining the likely model family, version, or capabilities from its observable outputs and metadata.",
          },
          {
            term: "Endpoint Enumeration",
            definition:
              "Identifying which API routes and services are exposed by an application.",
          },
          {
            term: "Trust Boundaries",
            definition:
              "The boundaries separating components or zones that operate at different privilege or trust levels.",
          },
          {
            term: "Policy-Based Boundaries",
            definition:
              "Deterministic security controls enforced by code and rules, such as authentication and authorization checks.",
          },
          {
            term: "Inference-Based Boundaries",
            definition:
              "Soft boundaries that depend on a language model's runtime judgment rather than deterministic enforcement.",
          },
          {
            term: "Threat Modeling",
            definition:
              "Structured analysis used to identify likely threats, map attack paths, and prioritize mitigations.",
          },
          {
            term: "Assumption Register",
            definition:
              "A tracking log for unverified intelligence recorded with confidence levels and required validation steps.",
          },
          {
            term: "Attack Intelligence Brief",
            definition:
              "A living assessment document maintained throughout an engagement to track confirmed architecture, findings, and paths.",
          },
          {
            term: "Crown Jewels",
            definition:
              "The highest-value assets in a system whose compromise would inflict the greatest impact.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Infrastructure and Cloud" },
      {
        type: "definition-list",
        items: [
          {
            term: "Shared Responsibility Model",
            definition:
              "The division of security duties between a cloud service provider and the customer.",
          },
          {
            term: "IAM (Identity and Access Management)",
            definition:
              "The identity and permissions framework controlling access to cloud resources.",
          },
          {
            term: "IAM Role Chaining",
            definition:
              "Transitioning sequentially from one cloud IAM role to another using role-assumption permissions.",
          },
          {
            term: "Instance Metadata Service (IMDS)",
            definition:
              "A cloud instance metadata endpoint (at 169.254.169.254) providing host metadata and temporary role credentials.",
          },
          {
            term: "Service Account",
            definition:
              "A workload identity assigned to pods or services inside Kubernetes.",
          },
          {
            term: "RBAC (Role-Based Access Control)",
            definition:
              "An authorization model governing permissions based on assigned roles, commonly used in Kubernetes and cloud platforms.",
          },
          {
            term: "Sidecar Container",
            definition:
              "An auxiliary container running alongside the main application container within the same pod.",
          },
          {
            term: "Init Container",
            definition:
              "A specialized container that runs to completion before the main container starts in order to initialize the environment.",
          },
          {
            term: "Container Escape",
            definition:
              "Breaking out of container isolation to gain access to the underlying host system.",
          },
          {
            term: "GPU Isolation",
            definition:
              "Controls separating GPU compute and memory access across different workloads or containers.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Reporting and Classification" },
      {
        type: "definition-list",
        items: [
          {
            term: "Executive Summary",
            definition:
              "A concise one-page overview summarizing scope, overall risk, and strategic recommendations for leadership.",
          },
          {
            term: "Finding / Vulnerability",
            definition:
              "A verified security weakness identified during an assessment.",
          },
          {
            term: "Steps to Reproduce",
            definition:
              "Exact, repeatable instructions enabling a reviewer to verify a reported finding.",
          },
          {
            term: "Impact",
            definition:
              "The concrete business or technical harm that could occur if a vulnerability is exploited.",
          },
          {
            term: "Remediation",
            definition:
              "Specific, actionable engineering or policy steps required to resolve a vulnerability.",
          },
          {
            term: "Attack Chain",
            definition:
              "The sequence of linked weaknesses connecting an initial entry point to final impact.",
          },
          {
            term: "Responsible Disclosure",
            definition:
              "Coordinated private reporting of vulnerabilities through authorized channels prior to public disclosure.",
          },
          {
            term: "Rules of Engagement (RoE)",
            definition:
              "The formal rules, permissions, and operational limits governing a security assessment.",
          },
          {
            term: "Scope",
            definition:
              "The explicit boundary defining which systems, interfaces, and activities are authorized for testing.",
          },
        ],
      },
    ],
  },
];
