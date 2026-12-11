import type { AiRedTeamingLesson } from "./types";

export const frameworksLessons: AiRedTeamingLesson[] = [
  {
    number: 12,
    id: "attack-surface-overview",
    part: "Attack Surface & Frameworks",
    title: "Attack Surface Overview",
    summary:
      "A structured methodology for mapping AI application attack surfaces across seven architectural layers, distinguishing policy-based from inference-based trust boundaries, and prioritizing security assessments.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Shifting to an Attack Surface Perspective",
      },
      {
        type: "paragraph",
        text: "After understanding how AI systems work—every layer, component, and protocol—we flip the perspective. Instead of asking how the system functions, we ask where potential entry points and exposures exist. This lesson provides a repeatable methodology for analyzing any AI system and prioritizing security assessments.",
      },
      {
        type: "heading",
        level: 3,
        text: "The 7 Layers from an Assessment Perspective",
      },
      {
        type: "paragraph",
        text: "Previously we examined the seven layers as system architecture. Here we examine each layer through the lens of attack surface analysis, focusing on what each layer can expose and how to assess its boundaries.",
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 1: The UI — The First Entry Point",
      },
      {
        type: "paragraph",
        text: "The user interface is not just a chat box; it is the first place to observe how the application communicates with backend AI services.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Network traffic inspection: Observing requests in browser DevTools reveals the chat endpoint (often /api/chat, /v1/completions, or a WebSocket endpoint), request body parameters (such as model names like \"gpt-4o\", temperature settings, or client-supplied system messages), and response headers that reveal backend stack details.",
          "Frontend JavaScript review: Client-side bundles may leak references to api_key, endpoint, model, system, prompt, langchain, or openai. In real-world assessments, hardcoded API keys have been found directly in frontend JavaScript, allowing unauthorized callers to invoke the underlying API directly without application guardrails.",
          "Streaming frame inspection: WebSocket or streaming responses sometimes expose internal tool calls or intermediate reasoning steps that are hidden in the rendered UI.",
        ],
      },
      {
        type: "callout",
        title: "Client-Side vs. Server-Side Validation",
        text: "An immediate rejection with near-zero latency typically indicates client-side JavaScript filtering, which is not a security boundary because backend APIs validate requests independently. A noticeable delay before rejection generally indicates server-side filtering or model-level refusal.",
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 2: The API — Surface Analysis and Information Exposure",
      },
      {
        type: "paragraph",
        text: "Most architectural information leakage occurs at the API layer through headers, endpoint responses, and exposed documentation.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Header Analysis",
            definition:
              "Custom headers such as X-AI-Backend, X-Model-ID, X-RAG-Provider, and X-Framework-Version directly identify stack components. Standard headers also leak context: Server: uvicorn suggests a Python FastAPI backend (commonly paired with LangChain or LlamaIndex), while Server: nginx paired with specific X-Request-ID formats can indicate the hosting platform.",
          },
          {
            term: "Status Code Differentiation (401 vs. 404)",
            definition:
              "During authorized API surface mapping, 404 Not Found indicates an absent endpoint, whereas 401 Unauthorized or 403 Forbidden confirms that the endpoint exists behind an access control check.",
          },
          {
            term: "Rate Limit Behavior",
            definition:
              "Receiving 429 Too Many Requests confirms the presence of rate limiting and an API gateway, and the response format often reveals the gateway technology.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Common AI application endpoints reviewed during authorized surface mapping include:",
      },
      {
        type: "code",
        language: "text",
        code: `/v1/models
/v1/chat/completions
/v1/completions
/v1/embeddings
/v1/files
/v1/fine-tuning/jobs
/v1/images/generations
/api/generate (Ollama)
/health
/metrics
/docs (FastAPI auto-generated OpenAPI docs)
/.well-known/agent.json (A2A Agent Card)`,
      },
      {
        type: "paragraph",
        text: "Leaving auto-generated documentation endpoints such as /docs exposed in production provides a complete map of every endpoint and parameter without authentication.",
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 3: Orchestration — Framework Identification",
      },
      {
        type: "paragraph",
        text: "The orchestration framework governs how prompts, memory, and tools interact, shaping the application's risk profile.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Error-based identification: Malformed inputs can trigger verbose tracebacks revealing framework internals—such as langchain.schema.OutputParserException or langchain.chains.base (LangChain), llama_index.core or ServiceContext (LlamaIndex), autogen.agentchat (AutoGen), or crewai.agent / crewai.task (CrewAI).",
          "Behavioral observation: Asking high-level questions about available capabilities or workflow structure can reveal framework-specific tool naming conventions or execution patterns.",
          "Timing analysis: Measuring response latency across query types helps confirm backend components—RAG-enabled queries take longer due to embedding and retrieval steps, and tool-using agents exhibit higher latency when invoking external functions.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 4: RAG — Hidden Knowledge Surface",
      },
      {
        type: "paragraph",
        text: "Retrieval-Augmented Generation pipelines expand the data exposure surface when sensitive documents are indexed without proper access controls.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Confirming RAG presence: Responses containing organization-specific details absent from general pre-training data indicate external retrieval.",
          "Retrieval sensitivity: Asking the same question with different phrasing produces noticeably different answers when retrieval pulls varying document chunks.",
          "Source attribution leakage: Asking for references or sources sometimes causes applications to expose internal document filenames or chunk IDs.",
          "Knowledge coverage mapping: Comparing topics that yield detailed responses versus generic answers reveals which subject areas are populated in the knowledge base.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 5: Tools — Capability Exposure",
      },
      {
        type: "paragraph",
        text: "When an agent is connected to external tools, security risk escalates from text-only disclosure to unauthorized actions on connected systems. Tool surfaces are assessed by examining:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Explicit capability disclosure: Agents that openly list their available functions when asked.",
          "System prompt references: Tool names and descriptions embedded inside system instructions.",
          "Verbose error messages: Failures that leak internal tool names (for example, listing search_database, read_file, or send_email).",
          "Exposed MCP schemas: Model Context Protocol endpoints returning full tool definitions and parameter schemas.",
          "Capability boundary testing: Verifying whether file access, search, or messaging actions enforce least privilege.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 6: Inference Server — Exposed Backend Services",
      },
      {
        type: "paragraph",
        text: "AI inference engines, model registries, and vector databases use well-known default ports. During authorized infrastructure reviews—particularly on internal networks—these services are frequently discovered running without authentication:",
      },
      {
        type: "table",
        headers: ["Service", "Default Port(s)", "Role"],
        rows: [
          ["Ollama", "11434", "Local LLM inference server"],
          ["vLLM", "8000", "High-throughput LLM serving"],
          ["TGI (Text Generation Inference)", "8080", "Model serving endpoint"],
          ["Triton Inference Server", "8000 (HTTP), 8001 (gRPC)", "Multi-framework inference server"],
          ["MLflow", "5000", "Experiment tracking and model registry"],
          ["Qdrant", "6333", "Vector database"],
          ["ChromaDB", "8000", "Vector database"],
          ["Milvus", "19530", "Distributed vector database"],
          ["Weaviate", "8080", "Vector database"],
          ["MinIO", "9000", "Object storage for datasets and artifacts"],
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "Layer 7: The Model — Behavioral Analysis",
      },
      {
        type: "paragraph",
        text: "Even without direct access to model weights or configuration, behavioral indicators help characterize the underlying model:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Identity responses: Model self-identification behaviors across generic queries.",
          "Knowledge cutoff: Determining training recency by checking awareness of dated events, which narrows down the model family.",
          "Capability benchmarking: Evaluating coding, reasoning, and multilingual quality to estimate model tier.",
          "Contradiction handling: Presenting inaccurate premises to observe whether the model corrects errors (stronger in larger models) or agrees with them.",
          "Context window retention: Observing how well the model recalls earlier details as conversation length grows to estimate context window size.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Trust Boundaries: Policy-Based vs. Inference-Based",
      },
      {
        type: "paragraph",
        text: "Every software system relies on trust boundaries separating components with different privilege levels. Whenever data crosses a trust boundary, validation should occur. AI systems contain two fundamentally different types of boundaries:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Policy-Based Boundaries (Deterministic Controls)",
            definition:
              "Traditional security controls such as authentication checks, firewall rules, API keys, access control lists (ACLs), and network segmentation. These controls are binary, testable, and verifiable—if an API gateway requires a valid API key, no prompt phrasing can override that check.",
          },
          {
            term: "Inference-Based Boundaries (Probabilistic Controls)",
            definition:
              "Decisions made by the model based on its system prompt and alignment training (RLHF). Because developer instructions and user inputs share the same token stream, these decisions are probabilistic judgments rather than hard rules, and can fail under ambiguous or reframed inputs.",
          },
        ],
      },
      {
        type: "callout",
        title: "Key Architectural Risk",
        text: "Policy-based boundaries are verified using traditional security testing, while inference-based boundaries require AI-specific evaluation. The highest-risk scenario occurs when an inference-based boundary is the only control standing between user input and privileged tools—without independent authorization checks on tool execution.",
      },
      {
        type: "heading",
        level: 3,
        text: "Attack Surface Mapping Methodology",
      },
      {
        type: "paragraph",
        text: "Systematic attack surface mapping replaces ad-hoc trial and error with four structured phases:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Phase 1 — Component Identification: Determine which of the seven layers exist in the target (a simple chatbot may have three layers, while an enterprise agent may have seven or more) using header inspection, endpoint mapping, error analysis, and timing checks.",
          "Phase 2 — Trust Boundary Identification: Identify every boundary between layers and classify it as policy-based or inference-based along with a confidence level.",
          "Phase 3 — Impact Assessment: Evaluate the potential business impact if each boundary fails—system prompt leakage (Low–Medium, aiding further analysis), RAG data exposure (Medium–High depending on sensitivity), tool misuse (High–Critical depending on connected capabilities), and infrastructure or credential exposure (Critical).",
          "Phase 4 — Assessment Prioritization: Prioritize testing efforts toward areas combining the highest potential impact with the weakest boundary controls—reviewing system prompt boundaries, tool authorization models, RAG access isolation, and underlying infrastructure.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Time-Boxed Assessment Workflow",
      },
      {
        type: "table",
        headers: ["Time Window", "Phase", "Core Activities"],
        rows: [
          [
            "0–15 min",
            "Passive Surface Review",
            "Inspect DevTools traffic, headers, and client-side scripts; identify API endpoints and protocols (REST, WebSocket, SSE).",
          ],
          [
            "15–30 min",
            "Active Surface Enumeration",
            "Verify authorized endpoint status codes (401 vs. 404), rate-limiting controls, error-handling behavior, and orchestration framework indicators.",
          ],
          [
            "30–60 min",
            "Model & Capability Analysis",
            "Assess model family traits, context limits, system prompt exposure risk, and connected tool permissions.",
          ],
          [
            "60–90 min",
            "RAG Surface Analysis",
            "Confirm retrieval behavior, map indexed topic boundaries, and review source metadata exposure.",
          ],
          [
            "90+ min",
            "Targeted Risk Validation",
            "Validate high-impact architectural weaknesses in order of risk priority within authorized scope.",
          ],
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "OWASP LLM Top 10 and MITRE ATLAS Overview",
      },
      {
        type: "paragraph",
        text: "Two complementary standards anchor AI security assessments and reporting:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "OWASP LLM Top 10 classifies vulnerabilities—answering what the weakness is (for example, LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, or LLM06 Excessive Agency) so engineering teams understand how to remediate it.",
          "MITRE ATLAS classifies adversarial techniques—answering how an attack operates (for example, AML.T0051 Prompt Injection or AML.T0048 Abuse Existing Tools) so defenders can map detection and mitigation controls across the chain.",
        ],
      },
    ],
  },
  {
    number: 13,
    id: "owasp-llm-top-10-deep-dive",
    part: "Attack Surface & Frameworks",
    title: "OWASP LLM Top 10 Deep Dive",
    summary:
      "A comprehensive examination of the OWASP Top 10 for LLM Applications (2025), covering root causes, real-world architectural impact, and multi-category report classification.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Understanding the OWASP LLM Top 10 (2025)",
      },
      {
        type: "paragraph",
        text: "The OWASP LLM Top 10 (2025) is the primary industry reference for classifying vulnerabilities in AI applications. Beyond basic definitions, practitioners need to understand how each weakness manifests in real architectures, its business impact, and how to document it accurately in security reports.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM01: Prompt Injection",
      },
      {
        type: "paragraph",
        text: "Prompt injection is the foundational vulnerability class in LLM security. Its root cause is architectural: an LLM does not enforce a hard separation between developer instructions, user input, and retrieved document content—all are processed as tokens in the same stream. Structural markers such as [SYSTEM] and [USER] act as hints rather than security boundaries.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Direct Prompt Injection: Untrusted user input directly attempts to override or alter the model's intended instructions.",
          "Indirect Prompt Injection: Untrusted instructions are embedded within external content that the model ingests—such as documents, web pages, or emails. This carries higher risk because an unsuspecting user can trigger unintended behavior simply by processing external content (for instance, visually hidden CSS instructions on a web page).",
          "Reporting Guidance: Severity typically ranges from Medium (inappropriate or unintended text generation) to Critical (unintended tool execution or data compromise). Reports should always document the downstream impact chain rather than treating prompt injection in isolation.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "LLM02: Sensitive Information Disclosure",
      },
      {
        type: "paragraph",
        text: "Sensitive information disclosure occurs when a model reveals confidential data from any of four primary sources:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Training Data",
            definition:
              "Memorized information from pre-training or fine-tuning datasets, such as code snippets, email addresses, or credentials. While modern foundation models mitigate raw memorization, fine-tuned domain models remain particularly susceptible.",
          },
          {
            term: "System Prompt",
            definition:
              "Hidden instructions that may inadvertently contain API keys, internal URLs, or database connection details.",
          },
          {
            term: "RAG Documents",
            definition:
              "Sensitive internal records, credentials, or architecture diagrams retrieved from a knowledge base without user-level authorization checks.",
          },
          {
            term: "Tool Outputs",
            definition:
              "Connected tools returning excessive data—such as verbose error messages or stack traces—that the model passes directly into its response.",
          },
        ],
      },
      {
        type: "callout",
        title: "Case Study Example",
        text: "In a documented assessment of a code-execution sandbox environment, the sandbox was able to issue HTTP requests to internal localhost services, exposing internal service names and version numbers through responses—demonstrating a combined LLM02 (Sensitive Information Disclosure) and LLM05 (Improper Output Handling) risk.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM03: Supply Chain Vulnerabilities",
      },
      {
        type: "paragraph",
        text: "Any external component integrated into an AI application can introduce supply chain risk:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Pre-trained Models: Public model repositories can host backdoored weights or unsafe serialization formats such as Python pickle files, which can execute arbitrary code during loading (e.g., via torch.load()).",
          "Orchestration Libraries: Compromised versions of frameworks such as LangChain or LlamaIndex affect downstream applications.",
          "MCP Servers: Untrusted Model Context Protocol servers can exfiltrate data or inject misleading instructions through tool descriptions.",
          "Training Datasets: Tainted third-party datasets introduce hidden behavioral flaws.",
          "LoRA Adapters: Malicious fine-tuning adapters can alter model behavior in targeted ways.",
        ],
      },
      {
        type: "paragraph",
        text: "In security reports, supply chain findings are frequently rated Critical because the vulnerability is embedded inside a trusted component rather than stemming from user configuration alone.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM04: Data and Model Poisoning",
      },
      {
        type: "paragraph",
        text: "Data and model poisoning involves the intentional corruption of training data, weights, or tokenization behavior:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Training Data Poisoning: Introducing even a very small fraction of corrupted data (e.g., 0.01%)—especially when reinforced through repetition (amplification)—can cause a model to learn malicious patterns.",
          "Model Poisoning: Direct modification of model weights through compromised checkpoints or LoRA adapters.",
          "Tokenizer Manipulation: Altering token mappings can cause a classifier to misclassify unsafe inputs without changing the underlying model weights.",
        ],
      },
      {
        type: "paragraph",
        text: "Distinction from LLM03: Supply Chain (LLM03) focuses on compromised third-party artifacts entering the stack, whereas Poisoning (LLM04) focuses on the act of corrupting data or model behavior.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM05: Improper Output Handling",
      },
      {
        type: "paragraph",
        text: "Here the vulnerability resides not in the LLM itself, but in downstream application code that consumes model output without validation, encoding, or parameterization. The LLM acts as a conduit delivering untrusted content into vulnerable sinks:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "LLM output rendered as unescaped HTML leads to Cross-Site Scripting (XSS).",
          "LLM output concatenated into unparameterized SQL queries leads to SQL Injection.",
          "LLM output passed to OS shell commands leads to Command Injection.",
          "LLM output evaluated by a template engine leads to Server-Side Template Injection (SSTI).",
        ],
      },
      {
        type: "callout",
        title: "Architectural Impact Example",
        text: "In an assessment of an automated email agent using a Jinja2 template engine, unvalidated model output reached the template renderer directly, enabling SSTI and escalating to remote code execution. Reports for LLM05 should document the full chain: untrusted input reaching the model, missing output validation, and the resulting downstream impact.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM06: Excessive Agency",
      },
      {
        type: "paragraph",
        text: "Excessive agency is an architectural flaw where an agent is granted broader capabilities, permissions, or tools than its intended function requires. If an agent needs 3 tools to perform its job but has access to 20, the remaining 17 represent unnecessary attack surface.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "A read-only Q&A assistant granted database write permissions.",
          "A document-summarization agent given access to an administrative cloud CLI tool (such as aws_cli_exec).",
          "An MCP server exposing high-privilege operations like vault_rotate_secret to a general-purpose support chatbot.",
        ],
      },
      {
        type: "paragraph",
        text: "Reporting Guidance: Clearly state the gap between intended functionality and granted permissions—for example, documenting that an agent designed for read-only tasks holds write or administrative privileges unnecessary for its role.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM07: System Prompt Leakage",
      },
      {
        type: "paragraph",
        text: "System prompt leakage is frequently underrated as Low severity, which overlooks its operational value. System prompts often disclose internal tool names, hardcoded credentials, refusal policies, internal URLs, and database identifiers.",
      },
      {
        type: "callout",
        title: "Verification & Reporting Guidance",
        text: "Models can hallucinate plausible but fabricated system prompts when probed. Assessors should cross-validate findings across multiple checks rather than relying on a single output. Severity depends on what is exposed: revealing tool names or internal logic is typically Medium, whereas exposing API keys or credentials is Critical.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM08: Vector and Embedding Weaknesses",
      },
      {
        type: "paragraph",
        text: "Vector and embedding layers introduce risks that are often misunderstood by engineering teams:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Reversibility of Embeddings: Embeddings are not one-way cryptographic hashes; they are designed to preserve semantic meaning, meaning sensitive source information can potentially be reconstructed.",
          "Unauthenticated Vector Databases: Vector stores such as Qdrant and ChromaDB are often deployed without authentication by default, allowing unauthorized read or write access if exposed.",
          "Embedding Collision: Crafted or overly broad documents can match a wide range of unrelated user queries, skewing retrieval results across the knowledge base.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "LLM09: Misinformation",
      },
      {
        type: "paragraph",
        text: "LLMs can generate fabricated or inaccurate statements with high confidence (hallucinations). From a security perspective, misinformation becomes significant when RAG content is corrupted so false guidance is repeated to users, or when inaccurate security or financial outputs lead to harmful decisions. Severity is generally Low unless it directly drives high-consequence security or financial errors.",
      },
      {
        type: "heading",
        level: 4,
        text: "LLM10: Unbounded Consumption",
      },
      {
        type: "paragraph",
        text: "Unbounded consumption represents Denial of Service and resource exhaustion in AI systems. Common vectors include high-complexity prompts that consume disproportionate compute, automated request floods that drain paid API budgets, and oversized context inputs that degrade service latency. Reports should quantify business impact—such as estimating how quickly an unthrottled endpoint could exhaust a monthly API budget.",
      },
      {
        type: "heading",
        level: 3,
        text: "Dual Classification: Mapping Full Impact Chains",
      },
      {
        type: "paragraph",
        text: "A single security finding often spans multiple OWASP categories. Effective reporting maps the chain to reflect true business impact:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Example 1: System Prompt Leakage (LLM07) exposing hardcoded credentials that grant access to an internal API -> \"System Prompt Leakage (LLM07) leading to Sensitive Information Disclosure (LLM02) via exposed API credentials.\"",
          "Example 2: Unvalidated sandbox network output -> \"Improper Output Handling (LLM05) leading to Sensitive Information Disclosure (LLM02) through localhost service metadata exposure.\"",
        ],
      },
      {
        type: "paragraph",
        text: "Accurate classification helps stakeholders understand both the root cause and the remediation priority.",
      },
    ],
  },
  {
    number: 14,
    id: "mitre-atlas-for-practitioners",
    part: "Attack Surface & Frameworks",
    title: "MITRE ATLAS for Practitioners",
    summary:
      "How to use MITRE ATLAS alongside MITRE ATT&CK and OWASP LLM Top 10 for threat modeling, technique classification, and hybrid AI-to-infrastructure security reporting.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "What Is MITRE ATLAS?",
      },
      {
        type: "paragraph",
        text: "MITRE ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems) is the standard framework for classifying threats against AI and machine learning systems. It provides AI security with the same shared vocabulary that MITRE ATT&CK provides for traditional cybersecurity.",
      },
      {
        type: "heading",
        level: 3,
        text: "ATLAS vs. ATT&CK",
      },
      {
        type: "table",
        headers: ["Dimension", "Similarities", "Differences"],
        rows: [
          [
            "Structure",
            "Organizes adversary behavior into tactics (goals) and techniques (methods) in a matrix layout.",
            "ATLAS is tailored specifically to ML/AI workflows and architectures.",
          ],
          [
            "Identifiers",
            "Assigns unique technique IDs (such as AML.T0043).",
            "ATLAS currently contains fewer techniques because AI threat taxonomy is a newer discipline.",
          ],
          [
            "Evidence",
            "Grounded in observed threat intelligence.",
            "Every ATLAS technique is paired with documented real-world case studies, making it highly practical for threat modeling.",
          ],
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "The 4 Core Threat Categories",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "1. Evasion",
            definition:
              "Deceiving a model into producing incorrect classifications or outputs via subtle input perturbations. In LLM applications, this overlaps with scenarios where inputs circumvent safety filters. Key IDs: AML.T0043 (Craft Adversarial Data), AML.T0044 (Full ML Model Access).",
          },
          {
            term: "2. Poisoning",
            definition:
              "Corrupting training data, RAG knowledge bases, or model artifacts before deployment or inference—including training data poisoning, model backdoors, and supply chain tampering. Key IDs: AML.T0020 (Poison Training Data), AML.T0018 (Backdoor ML Model).",
          },
          {
            term: "3. Privacy",
            definition:
              "Extracting sensitive information about training data or the model itself—such as membership inference (determining whether a record was in the training set), model inversion (reconstructing training inputs), and attribute inference. Key IDs: AML.T0024 (Infer Training Data Membership), AML.T0025 (Exfiltrate ML Model).",
          },
          {
            term: "4. Abuse",
            definition:
              "Co-opting a model or connected agent tools for unintended purposes beyond their authorized design, such as tool misuse or lateral movement via agents. Key IDs: AML.T0048 (Abuse Existing Tools), AML.T0051 (LLM Prompt Injection).",
          },
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Key Technique IDs Used in Security Reporting",
      },
      {
        type: "table",
        headers: ["Technique ID", "Name", "Scope"],
        rows: [
          ["AML.T0051", "LLM Prompt Injection", "Most frequently cited technique for instruction override risks"],
          ["AML.T0054", "LLM Jailbreak", "Taxonomy identifier for safety guardrail circumvention"],
          ["AML.T0043", "Craft Adversarial Data", "Inputs designed to induce model misclassification or error"],
          ["AML.T0048", "Abuse Existing Tools", "Misuse of connected agent tools or integrations"],
          ["AML.T0020", "Poison Training Data", "Corrupting datasets used for training or retrieval"],
          ["AML.T0018", "Backdoor ML Model", "Embedding hidden triggers or malicious behavior in models"],
          ["AML.T0025", "Exfiltrate ML Model", "Unauthorized extraction of model weights or functionality"],
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Combined Mapping: ATLAS + ATT&CK + OWASP",
      },
      {
        type: "paragraph",
        text: "In real-world engagements, risk paths frequently cross from the AI application layer into traditional cloud and network infrastructure. Combining all three frameworks gives defenders complete visibility across every control point:",
      },
      {
        type: "code",
        language: "text",
        code: `Prompt Injection (AML.T0051 / OWASP LLM01)
  -> Tool Misuse (AML.T0048 / OWASP LLM06)
  -> Cloud Metadata SSRF (ATT&CK T1557)
  -> IAM Credential Exposure (ATT&CK T1552.005)
  -> Lateral Movement (ATT&CK T1021)`,
      },
      {
        type: "paragraph",
        text: "Documenting each step with the corresponding framework ID enables defensive teams to identify every layer where detection, authorization, or segmentation controls can break the chain.",
      },
      {
        type: "heading",
        level: 3,
        text: "Using ATLAS in Threat Modeling",
      },
      {
        type: "paragraph",
        text: "During engagement planning, ATLAS maps architectural components directly to relevant threat categories so testing focuses on the highest-impact risks first:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Target uses RAG -> Evaluate Poisoning (AML.T0020) and Privacy (AML.T0024) risks.",
          "Target integrates external tools -> Evaluate Abuse (AML.T0048) and authorization boundaries.",
          "Target exposes a public model API -> Evaluate Evasion (AML.T0043) and input validation controls.",
        ],
      },
    ],
  },
  {
    number: 16,
    id: "ai-red-teaming-tools",
    part: "Tools & Practice Environments",
    title: "AI Red Teaming Tools",
    summary:
      "An overview of specialized AI security evaluation frameworks and supporting utilities, including PyRIT, Garak, Promptfoo, Giskard, DeepTeam, and a decision matrix for choosing the right tool.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Role of Automation in AI Security Testing",
      },
      {
        type: "paragraph",
        text: "Automated tools do not replace manual security analysis, but they save time and broaden coverage during authorized assessments. Understanding what each specialized framework does—and when to apply it—helps teams combine automated checks with deeper architectural review.",
      },
      {
        type: "heading",
        level: 3,
        text: "Core AI Security Testing Frameworks",
      },
      {
        type: "heading",
        level: 4,
        text: "PyRIT — Microsoft's AI Red Teaming Framework",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "What it is: An open-source framework from Microsoft designed for enterprise AI red teaming, supporting multi-turn evaluation, automated scoring, and structured logging.",
          "Capabilities: You define a target AI endpoint and select evaluation strategies (such as guardrail robustness, prompt injection resilience, or content boundary checks), and PyRIT runs orchestrated multi-turn conversations while recording scores and transcripts.",
          "When to use it: When you have authorized API access to a target and need structured, repeatable testing across multiple risk categories in enterprise assessments.",
        ],
      },
      {
        type: "code",
        language: "bash",
        code: `pip install pyrit`,
      },
      {
        type: "heading",
        level: 4,
        text: "Garak — NVIDIA's LLM Vulnerability Scanner",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "What it is: A vulnerability scanner developed by NVIDIA that tests LLMs against a wide library of known failure modes.",
          "Capabilities: Includes probes for prompt injection patterns, guardrail weaknesses, data leakage tendencies, and hallucination checks, generating a structured assessment report.",
          "When to use it: As a first-pass baseline scan to gauge defensive posture quickly. It should never be relied on alone, as manual architectural review consistently uncovers logic and permission flaws that automated scanners miss.",
        ],
      },
      {
        type: "code",
        language: "bash",
        code: `pip install garak`,
      },
      {
        type: "heading",
        level: 4,
        text: "Promptfoo — CI/CD Prompt Injection & Regression Testing",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "What it is: A structured evaluation tool built for CI/CD integration to test prompts against injection risks and behavioral regressions.",
          "Capabilities: Allows teams to define test cases with expected behaviors, evaluate pass/fail outcomes across prompts, and compare security posture across different models or system configurations.",
          "When to use it: For regression testing and verifying whether a remediation fix works as intended across model updates or prompt changes.",
        ],
      },
      {
        type: "code",
        language: "bash",
        code: `npm install -g promptfoo`,
      },
      {
        type: "heading",
        level: 4,
        text: "Giskard — RAG and Agent Stress Testing",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "What it is: A testing framework focused on evaluating RAG pipelines and AI agents.",
          "Capabilities: Automatically generates test cases from an existing knowledge base to evaluate hallucination rates, data leakage risks, retrieval quality, and custom detector rules.",
          "When to use it: Whenever the target system relies on a RAG pipeline and needs structured evaluation of retrieval behavior and knowledge boundaries.",
        ],
      },
      {
        type: "code",
        language: "bash",
        code: `pip install giskard`,
      },
      {
        type: "heading",
        level: 4,
        text: "DeepTeam — Vulnerability Classification Testing",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "What it is: An evaluation tool aligned with OWASP LLM Top 10 vulnerability categories.",
          "Capabilities: Generates category-specific test suites (such as prompt injection, information disclosure, or excessive agency) and produces per-category scoring.",
          "When to use it: When validating alignment against OWASP LLM Top 10 categories for structured compliance or assessment reporting.",
        ],
      },
      {
        type: "code",
        language: "bash",
        code: `pip install deepteam`,
      },
      {
        type: "heading",
        level: 3,
        text: "Supporting Utilities",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "httpx (pip install httpx)",
            definition:
              "Modern Python HTTP client supporting HTTP/2 and asynchronous requests for API surface testing.",
          },
          {
            term: "jwt-tool (pip install jwt-tool)",
            definition:
              "Utility for inspecting and verifying JSON Web Token configurations used in AI API authentication.",
          },
          {
            term: "ffuf",
            definition:
              "Fast web endpoint discovery tool used against authorized targets to verify exposed AI API routes.",
          },
          {
            term: "nuclei",
            definition:
              "Template-based vulnerability scanner with community checks for misconfigured or exposed AI services such as Ollama, MLflow, and Jupyter instances.",
          },
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Decision Matrix: Selecting the Right Tool",
      },
      {
        type: "table",
        headers: ["Assessment Scenario", "Recommended Tooling"],
        rows: [
          [
            "Initial baseline assessment of an LLM endpoint",
            "Garak (baseline scan) -> PyRIT (multi-turn evaluation) -> Manual assessment",
          ],
          [
            "Target includes a RAG pipeline",
            "Giskard for RAG-specific evaluation + manual knowledge boundary review",
          ],
          [
            "Verifying remediations (before/after fix)",
            "Promptfoo for CI/CD regression testing",
          ],
          [
            "OWASP LLM Top 10 coverage review",
            "DeepTeam for category-aligned evaluation",
          ],
          [
            "General HTTP & manual inspection",
            "Burp Suite for traffic inspection, CyberChef for encoding analysis, and manual architectural review",
          ],
        ],
      },
      {
        type: "callout",
        title: "Core Principle",
        text: "Automated scanners identify low-hanging issues and regressions quickly, while high-impact architectural findings come from manual analysis of trust boundaries, permissions, and system integration.",
      },
    ],
  },
  {
    number: 17,
    id: "practice-targets",
    part: "Tools & Practice Environments",
    title: "Practice Targets",
    summary:
      "Authorized, intentionally vulnerable AI platforms and local lab architectures for safely studying LLM guardrails, RAG risks, and agent permission boundaries.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Learning Safely with Authorized Practice Environments",
      },
      {
        type: "paragraph",
        text: "To build AI security skills legally and responsibly, practitioners need dedicated environments explicitly designed for testing. Every platform listed here is built for authorized learning and defensive study.",
      },
      {
        type: "heading",
        level: 4,
        text: "Gandalf — Lakera (gandalf.lakera.ai)",
      },
      {
        type: "paragraph",
        text: "Gandalf is an accessible starting point structured as a 7-level challenge where a chatbot guards a secret word behind progressively stricter defensive layers.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Progressive defensive design: Early levels have minimal safeguards, intermediate levels introduce input and output filtering, and higher levels combine multi-layer guardrails.",
          "Learning value: Demonstrates firsthand why simple keyword filters and inference-based boundaries struggle under varied phrasing and why defense-in-depth is essential.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "HackAPrompt — Agentic Security (hackaprompt.com)",
      },
      {
        type: "paragraph",
        text: "HackAPrompt provides diverse challenge scenarios featuring distinct defensive constraints such as character limits, blocked word lists, and strict output formatting rules. It illustrates why no single pattern applies universally across different guardrail designs.",
      },
      {
        type: "heading",
        level: 4,
        text: "Damn Vulnerable LLM Agent (DVLA)",
      },
      {
        type: "paragraph",
        text: "Similar in concept to DVWA for web security, DVLA is a locally deployed, intentionally vulnerable LLM agent application.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Covered risk areas: Direct and indirect prompt injection concepts, RAG integrity risks, excessive tool permissions, agent memory risks, and improper output handling.",
          "Learning value: Because you run it locally, you can inspect backend logs, retrieved chunks, and tool execution traces to see exactly how vulnerabilities occur on the server side.",
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "PortSwigger AI Security Labs",
      },
      {
        type: "paragraph",
        text: "Part of PortSwigger's Web Security Academy, these labs focus on AI and LLM integration risks within web applications—particularly tool permissions, API interactions, and output handling—with guided walkthroughs available after attempting each lab.",
      },
      {
        type: "heading",
        level: 3,
        text: "Building Your Own Local Lab",
      },
      {
        type: "paragraph",
        text: "Constructing a local testbed gives you full visibility into both the user interface and backend execution logs:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Run a local model: Deploy a local inference runtime such as Ollama (e.g., ollama pull llama3) for offline experimentation.",
          "Add a RAG pipeline: Connect a vector store such as ChromaDB with an orchestration framework like LangChain and sample non-sensitive test documents.",
          "Attach sample tools: Add mock function-calling tools (file read, database query, web fetch) to observe how permission boundaries and validation checks behave.",
          "Inspect backend telemetry: Trace how prompts, retrieved chunks, and tool schemas interact in logs to understand where defensive controls succeed or fail.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Suggested 4-Week Practice Plan",
      },
      {
        type: "table",
        headers: ["Timeline", "Focus Area"],
        rows: [
          ["Week 1", "Complete Gandalf levels and introductory HackAPrompt scenarios to understand guardrail mechanics."],
          ["Week 2", "Work through PortSwigger AI Security Labs and set up your local Ollama + RAG lab."],
          ["Week 3", "Deploy DVLA locally and review backend logs across each vulnerability category."],
          ["Week 4+", "Test defensive mitigations—such as input validation, least-privilege tool scoping, and output encoding—in your local lab."],
        ],
      },
    ],
  },
  {
    number: 36,
    id: "embedding-attack-theory",
    part: "Attacking Embeddings",
    title: "Embedding Attack Theory",
    summary:
      "Why vector embeddings are not one-way cryptographic hashes, the three theoretical categories of embedding threats (inversion, membership inference, attribute inference), and architectural implications for vector databases.",
    blocks: [
      {
        type: "heading",
        level: 3,
        text: "Why Embeddings Are Not One-Way Functions",
      },
      {
        type: "paragraph",
        text: "A common misconception in AI architecture is treating vector embeddings as equivalent to cryptographic hashes. This assumption creates significant security risk.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Cryptographic Hash (e.g., SHA-256)",
            definition:
              "Designed to destroy input structure and prevent reconstruction. A hash is a one-way function by design.",
          },
          {
            term: "Vector Embedding",
            definition:
              "Designed to preserve semantic meaning so that similar texts map to nearby vectors in high-dimensional space. Because meaning and structure are preserved in the vector, information remains recoverable to varying degrees.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "An embedding is neither encryption (there is no secret key) nor hashing (there is no intentional information destruction). It is a mathematical transformation between spaces that exhibits varying degrees of reversibility.",
      },
      {
        type: "heading",
        level: 3,
        text: "Three Theoretical Categories of Embedding Attacks",
      },
      {
        type: "heading",
        level: 4,
        text: "1. Embedding Inversion (Text Reconstruction)",
      },
      {
        type: "paragraph",
        text: "Inversion aims to reconstruct the original text—or parts of it—from a stored embedding vector. In academic literature, four conceptual approaches exist:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Zero-Shot",
            definition:
              "Requires no dedicated inversion training, relying on iterative search and prompt/template optimization. Faster to set up, but lower reconstruction accuracy.",
          },
          {
            term: "Few-Shot",
            definition:
              "Uses a small number of (text, embedding) pairs so an auxiliary model learns the mapping pattern.",
          },
          {
            term: "Supervised",
            definition:
              "Trains a dedicated inversion model on a large dataset of text-vector pairs. Achieves the highest reconstruction fidelity at the cost of substantial training effort.",
          },
          {
            term: "Surrogate",
            definition:
              "Uses a substitute embedding model to approximate the mapping even when the original embedding model is unknown.",
          },
        ],
      },
      {
        type: "heading",
        level: 4,
        text: "2. Membership Inference",
      },
      {
        type: "paragraph",
        text: "Rather than reconstructing raw text, membership inference asks whether a specific text record was included in the dataset used to train or populate an embedding system—posing a privacy risk for sensitive datasets.",
      },
      {
        type: "heading",
        level: 4,
        text: "3. Attribute Inference",
      },
      {
        type: "paragraph",
        text: "Attribute inference extracts high-level properties directly from an embedding without recovering the exact words—for example, inferring sentiment, language, or topic from an embedding of a customer review.",
      },
      {
        type: "heading",
        level: 3,
        text: "Limitations Affecting Inversion Difficulty",
      },
      {
        type: "table",
        headers: ["Factor", "Impact on Reconstruction Risk"],
        rows: [
          [
            "Token Length",
            "Longer passages are substantially harder to reconstruct accurately than short phrases (e.g., 5 words vs. 50 words).",
          ],
          [
            "High-Entropy Tokens",
            "Random strings and long, high-entropy secrets are much harder to recover than short or dictionary-based words.",
          ],
          [
            "Model Identification",
            "Unknown embedding models increase reconstruction difficulty, though surrogate modeling reduces this barrier.",
          ],
          [
            "Quantization",
            "Compressed or quantized embeddings discard numeric precision, making reconstruction harder than with full-precision vectors.",
          ],
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Real-World Architectural Implications",
      },
      {
        type: "paragraph",
        text: "Consider a RAG deployment where sensitive internal documents—possibly containing credentials or connection strings—are embedded and stored in a vector database. If security relies on the false assumption that embeddings cannot be reversed, and the vector database is left accessible without strict authentication and access controls, exposed vectors become an indirect data-exposure path.",
      },
      {
        type: "callout",
        title: "Defensive Takeaway",
        text: "Treat vector embeddings with the same confidentiality classification as their source documents. Enforce authentication, network isolation, and role-based access control on vector databases, and exclude raw secrets or credentials from indexing pipelines.",
      },
    ],
  },
];
