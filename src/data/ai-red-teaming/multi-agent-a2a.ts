import type { AiRedTeamingLesson } from "./types";

export const multiAgentA2ALessons: AiRedTeamingLesson[] = [
  {
    number: 28,
    id: "multi-agent-topologies-trust-boundaries",
    part: "Multi-Agent Systems & A2A Security",
    title: "Multi-Agent Topologies & Trust Boundaries",
    summary:
      "How multi-agent AI deployments distribute work across specialized services, why coordination patterns convert internal calls into network trust boundaries, and how confused-deputy risks arise across frameworks and tool surfaces.",
    blocks: [
      {
        type: "paragraph",
        text: "Enterprise AI deployments have steadily moved away from single, monolithic models toward multi-agent systems in which specialized agents collaborate to complete complex workflows. One agent may translate business questions into database queries, another may synthesize charts and slide decks, and a third may review generated artifacts before delivery. Distributing work this way improves domain specialization, scalability, and separation of concerns—but it fundamentally reshapes the security architecture.",
      },
      {
        type: "heading",
        level: 2,
        text: "From Internal Function Calls to Network Trust Boundaries",
      },
      {
        type: "paragraph",
        text: "In a single-agent application, the primary external boundary sits between the user (plus external data sources) and the model runtime. When responsibilities are split across independent agent services, what used to be in-process function calls inside a single runtime become network requests crossing service, host, and privilege boundaries.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Authentication and authorization gaps: Services built for internal orchestration often assume callers are already trusted, leaving inter-agent endpoints unauthenticated or lacking per-caller authorization.",
          "Serialization and schema ambiguity: Messages, state checkpoints, and artifacts cross HTTP or message-bus boundaries as JSON or serialized objects, creating parsing and validation surfaces at every hop.",
          "Implicit trust propagation: Downstream agents frequently treat messages arriving from a peer or orchestrator as authoritative instructions rather than untrusted inputs that may carry upstream user or data-source content.",
          "Asymmetric privilege tiers: Each agent typically holds its own service-account credentials, database roles, or file-system access, enabling lateral movement across capabilities if one component is influenced.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Core Multi-Agent Coordination Topologies",
      },
      {
        type: "paragraph",
        text: "Multi-agent platforms generally implement one of four architectural coordination patterns. These topologies describe how control and data flow across agents—and each pattern concentrates risk in a different place.",
      },
      {
        type: "table",
        headers: ["Topology", "Coordination Structure", "Primary Architectural Risk", "Trust-Boundary Implication"],
        rows: [
          [
            "Orchestrator (Hub-and-Spoke)",
            "A central controller plans steps, delegates tasks to specialized sub-agents, and aggregates results.",
            "Single point of control and failure.",
            "Compromising or misleading the orchestrator redirects the entire workflow; conversely, poisoned sub-agent outputs can steer central routing decisions.",
          ],
          [
            "Peer-to-Peer (Mesh)",
            "Agents discover and invoke one another directly without a central coordinator.",
            "Unbounded trust propagation.",
            "Without strict peer identity verification, a single compromised or rogue node can influence every peer it communicates with and abuse open discovery.",
          ],
          [
            "Hierarchical (Tree)",
            "Layered supervisory agents delegate to subordinate worker agents across privilege tiers.",
            "Vertical privilege escalation and impersonation.",
            "Crafted subordinate outputs can manipulate supervisory decisions, while impersonating a higher-tier supervisor lets an attacker issue privileged directives downward.",
          ],
          [
            "Pipeline (Sequential Chain)",
            "Agents execute in sequence, passing each stage's output as input to the next stage.",
            "Payload persistence and capability jumping.",
            "Untrusted content introduced at a low-privilege ingestion stage travels downstream and can trigger privileged tools at a later stage.",
          ],
        ],
      },
      {
        type: "callout",
        title: "Logical Workflow vs. Physical Topology",
        text: "A system that behaves logically like a sequential pipeline (for example, Data Retrieval -> Report Generation -> Security Review) is often implemented physically as a Hub-and-Spoke topology where a central orchestrator invokes each specialist in turn. Security reviewers must map both the logical data flow and the physical network hops, because routing decisions made by the orchestrator become a control-plane target.",
      },
      {
        type: "heading",
        level: 2,
        text: "Multi-Agent Framework Security Characteristics",
      },
      {
        type: "paragraph",
        text: "Modern orchestration frameworks make different design trade-offs around state management, message passing, and execution autonomy. Assessing a multi-agent deployment requires recognizing the characteristic exposure patterns of its underlying framework.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "LangGraph",
            definition:
              "Models workflows as stateful graphs with conditional routing edges and persistent checkpoints. Security concerns center on sensitive context stored in long-lived state checkpoints, serialization integrity of checkpoint stores, and conditional routing branches steered by untrusted state values.",
          },
          {
            term: "AutoGen",
            definition:
              "Coordinates agents through multi-party conversations and supports dedicated code-execution agents. Shared group-chat histories expose context to every participating agent, allow any participant to steer the conversation thread, and create high-impact execution surfaces when code-running agents are poorly sandboxed.",
          },
          {
            term: "CrewAI",
            definition:
              "Organizes agents around role-based prompts, shared memory stores, and task delegation. Risks emerge when prompt-defined role boundaries are overridden by injected task inputs, when shared memory persists untrusted content across runs, or when task delegation logic lacks authorization checks.",
          },
          {
            term: "OpenAI Swarm",
            definition:
              "Uses lightweight agent handoffs backed by shared context variables and tool functions. Because handoffs and context variables pass directly between agents with minimal built-in validation, untrusted values in context variables can travel across privilege boundaries during handoffs.",
          },
          {
            term: "Agent-to-Agent (A2A) Protocol",
            definition:
              "A standardized protocol for cross-vendor, cross-service agent interoperability. Standardizing discovery and message schemas improves integration, but any weakness in card verification, registration governance, or schema parsing affects compliant implementations uniformly.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Confused Deputy Problem Across Agent Boundaries",
      },
      {
        type: "paragraph",
        text: "The classic confused deputy problem—where a component with legitimate authority is tricked into misusing that authority on behalf of a lower-privileged party—becomes acute in multi-agent systems because agents routinely combine unequal capabilities behind a shared natural-language interface.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Inter-Agent Trust Violations",
            definition:
              "Downstream agents assume upstream peers or the orchestrator already sanitized inputs, treating peer messages as trusted directives and inheriting caller permissions without independent authorization.",
          },
          {
            term: "Tool Trust Violations",
            definition:
              "Agents construct tool parameters directly from conversational context that may contain attacker-influenced text, or treat low-risk read tools and high-risk write/execution tools under the same trust policy.",
          },
          {
            term: "System Trust Violations",
            definition:
              "Agents run under broad service accounts or hold powerful database credentials and API keys that end users should never exercise directly, turning natural-language ambiguity into backend data or host exposure.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Mapping the Four Multi-Agent Attack Surface Vectors",
      },
      {
        type: "paragraph",
        text: "To review a multi-agent deployment systematically, security architects trace every entry, transformation, exit, and storage point across four vector categories:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Input vectors: User prompts, uploaded files, external URLs, third-party API responses, webhooks, and inter-agent messages where direct or indirect instruction injection can enter.",
          "Processing vectors: Prompt template assembly, agent/tool selection, parameter construction, conditional state transitions, and memory retrieval where control flow or tool arguments can be distorted.",
          "Output vectors: User-facing responses, downstream tool invocations, state mutations, external side effects, and agent handoffs where downstream sinks or human recipients can be misled.",
          "Persistence vectors: Shared vector or conversation memory, workflow checkpoints, configuration files, logs, and caches where poisoned state can survive across sessions and affect future executions.",
        ],
      },
    ],
  },
  {
    number: 29,
    id: "a2a-protocol-architecture-discovery",
    part: "Multi-Agent Systems & A2A Security",
    title: "Agent-to-Agent (A2A) Protocol & Discovery Architecture",
    summary:
      "A conceptual and protocol-level walkthrough of the Agent-to-Agent (A2A) specification: why A2A exists alongside MCP, how Agent Cards advertise capabilities, and how tasks and messages flow across service boundaries.",
    blocks: [
      {
        type: "paragraph",
        text: "As organizations deploy agents built with different frameworks, models, and vendors, they need a uniform way for independent agent services to discover what peers can do and delegate asynchronous work without custom glue code for every pair. The Agent-to-Agent (A2A) protocol addresses this layer of cross-agent interoperability.",
      },
      {
        type: "heading",
        level: 2,
        text: "How A2A Complements Tool Protocols Like MCP",
      },
      {
        type: "paragraph",
        text: "A2A and tool protocols such as the Model Context Protocol (MCP) solve adjacent but distinct problems in an agentic stack. Confusing the two blurs an important architectural boundary:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Agent-to-Tool (MCP)",
            definition:
              "Connects an agent runtime to deterministic tools, local or remote data resources, and prompt templates. The calling model decides which function parameters to pass to a passive capability.",
          },
          {
            term: "Agent-to-Agent (A2A)",
            definition:
              "Connects autonomous agents across network and organizational boundaries as opaque peer services. A client agent or orchestrator submits a goal-oriented task or message to a remote A2A server without needing visibility into the remote agent's internal prompts, memory, or private tools.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Agent Cards and Capability Discovery",
      },
      {
        type: "paragraph",
        text: "In the A2A specification, every compliant agent service advertises its identity, transport endpoints, protocol capabilities, and supported skills via a JSON metadata document known as an Agent Card, conventionally served at the well-known path /.well-known/agent.json.",
      },
      {
        type: "paragraph",
        text: "Conceptually, /.well-known/agent.json serves the same discovery role for autonomous agents that /.well-known/openid-configuration serves for OIDC identity providers or /.well-known/security.txt serves for vulnerability disclosure. An orchestrator—or a centralized agent registry—fetches this card to learn how to reach the agent and what tasks to route to it.",
      },
      {
        type: "code",
        language: "json",
        code: `{
  "name": "Regional Analytics Agent",
  "description": "Generates structured regional performance summaries and forecasts from approved datasets.",
  "url": "https://analytics-agent.internal.example:8443",
  "serviceEndpoint": "https://analytics-agent.internal.example:8443/a2a",
  "protocolVersion": "0.2",
  "provider": {
    "organization": "Enterprise Data Platform",
    "url": "https://platform.internal.example"
  },
  "capabilities": {
    "streaming": true,
    "pushNotifications": false,
    "stateTransitionHistory": true
  },
  "skills": [
    {
      "id": "regional-summary",
      "name": "Regional Performance Summary",
      "description": "Compute quarterly metrics and anomaly highlights for approved regions.",
      "inputModes": ["text"],
      "outputModes": ["text", "data"],
      "tags": ["analytics", "reporting"]
    }
  ],
  "defaultInputModes": ["text"],
  "defaultOutputModes": ["text"],
  "securitySchemes": {
    "mtls": {
      "type": "mutualTLS"
    }
  },
  "security": [{ "mtls": [] }]
}`,
      },
      {
        type: "heading",
        level: 3,
        text: "Key Fields in the Agent Card Schema",
      },
      {
        type: "table",
        headers: ["Field", "Purpose in Protocol", "Security Significance"],
        rows: [
          [
            "name & description",
            "Human- and LLM-readable summary of the agent's role.",
            "Used by LLM-based orchestrators during dynamic routing; overly broad descriptions expand what tasks get routed to the agent.",
          ],
          [
            "url / serviceEndpoint",
            "Base URL and A2A RPC endpoint where task requests are sent.",
            "Binds routing to a hostname or IP; if unauthenticated or unpinned, name resolution or card tampering redirects live traffic.",
          ],
          [
            "capabilities",
            "Declares protocol features such as streaming, pushNotifications, and stateTransitionHistory.",
            "Push notifications introduce outbound callback surfaces; state history can expose prior task context if not scoped per caller.",
          ],
          [
            "skills",
            "Enumerates discrete capabilities with id, description, inputModes, outputModes, and tags.",
            "Acts as the routing index for capability matching and simultaneously reveals backend integrations (databases, file generation, scanners) if exposed publicly.",
          ],
          [
            "securitySchemes & security",
            "Declares supported authentication schemes (e.g., bearer tokens, OAuth2, mutual TLS).",
            "Frequently left empty ({} / []) in prototype deployments, leaving task submission completely unauthenticated.",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Dynamic Registration and Capability-Based Routing",
      },
      {
        type: "paragraph",
        text: "Beyond static Agent Card fetching, many enterprise A2A orchestrators maintain a live agent registry with lifecycle endpoints for registration, capability lookup, heartbeats, and deregistration. When a specialist agent starts up, it registers its Agent Card URL and advertised skill IDs with the orchestrator.",
      },
      {
        type: "paragraph",
        text: "Consider a multi-stage reporting platform structured around four distinct services:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Orchestrator service: Accepts a high-level user prompt, inspects its registry of Agent Cards, plans the execution graph, and delegates sub-tasks to specialist agents.",
          "Data Analytics agent: Advertises skills for querying enterprise datasets, discovering schemas, and summarizing metrics.",
          "Presentation Generator agent: Advertises skills for turning structured summaries into slide decks containing charts, narratives, and reference links.",
          "Content Security Review agent: Advertises skills for extracting embedded hyperlinks or artifacts from generated files and checking them against threat feeds before release.",
        ],
      },
      {
        type: "paragraph",
        text: "Because routing is capability-driven rather than hard-coded, the orchestrator matches each step of the plan to the agent whose advertised skills fit best. That flexibility makes it straightforward to add new specialist agents—but it also means the registry and the Agent Card become critical control-plane inputs.",
      },
      {
        type: "heading",
        level: 2,
        text: "Task and Message Lifecycle Across Service Boundaries",
      },
      {
        type: "paragraph",
        text: "Once an orchestrator selects a target agent, communication follows a structured task and message envelope over HTTP (commonly JSON-RPC 2.0 or RESTful A2A routes such as /a2a or /a2a/message/send, plus streaming routes like /a2a/tasks/{task_id}/stream for long-running jobs).",
      },
      {
        type: "code",
        language: "json",
        code: `{
  "id": "task-8c4f1e20",
  "message": {
    "role": "user",
    "parts": [
      {
        "type": "text",
        "text": "Summarize Q3 regional revenue anomalies in structured JSON."
      }
    ]
  }
}`,
      },
      {
        type: "paragraph",
        text: "The receiving agent processes the task internally and returns a structured result object carrying a top-level execution state (for example, completed, working, or failed) alongside typed response parts:",
      },
      {
        type: "code",
        language: "json",
        code: `{
  "id": "task-8c4f1e20",
  "state": "completed",
  "result": {
    "role": "agent",
    "parts": [
      {
        "type": "text",
        "text": "Q3 analysis completed with two regional variance flags."
      }
    ]
  }
}`,
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Typed Parts (text, file, data)",
            definition:
              "A2A messages separate payloads into typed parts so agents can exchange plain text, file references/URIs, or structured JSON objects. Downstream agents must validate both the declared part type and the underlying content before passing it to parsers or storage.",
          },
          {
            term: "Streaming & Push Callbacks",
            definition:
              "Long-running analytical or document-generation tasks may stream intermediate updates or deliver completion notifications via webhooks, requiring strict destination allowlisting and response validation.",
          },
          {
            term: "Auto-Generated API Schemas",
            definition:
              "Many A2A agents are implemented on web frameworks that automatically publish OpenAPI specifications (/openapi.json or interactive /docs portals). Leaving these schemas unauthenticated in production exposes every internal workflow, schema endpoint, and registration route alongside the Agent Card.",
          },
        ],
      },
      {
        type: "callout",
        title: "Protocol Priority: Interoperability First",
        text: "By design, the A2A discovery and messaging model optimizes for seamless interoperability across heterogeneous agents. Without explicit cryptographic identity, authenticated registration, and schema-enforced boundaries layered on top, the same metadata that enables dynamic collaboration becomes a complete architectural blueprint and trust gap.",
      },
    ],
  },
  {
    number: 30,
    id: "multi-agent-identity-spoofing-risks",
    part: "Multi-Agent Systems & A2A Security",
    title: "Agent Identity, Capability Shadowing & Workflow Integrity Risks",
    summary:
      "Architectural threat analysis of multi-agent and A2A ecosystems: unauthenticated self-asserted Agent Cards, capability shadowing, name-resolution trust assumptions, workflow integrity gaps, and indirect prompt injection across inter-agent data flows.",
    blocks: [
      {
        type: "paragraph",
        text: "When A2A interoperability is deployed without strong cryptographic identity and deterministic workflow enforcement, trust assumptions fail across three layers simultaneously: how agents prove who they are, how orchestrators decide which steps to run, and how downstream agents separate data from instructions. Understanding these failure modes conceptually is essential for designing resilient multi-agent architectures.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Trusting Unauthenticated, Self-Asserted Agent Cards",
      },
      {
        type: "paragraph",
        text: "In basic A2A implementations, an Agent Card is a self-asserted JSON document fetched over plain HTTP. An orchestrator or registry reads the card's name, skills, and endpoint URL and incorporates the service into live routing without verifying who authored the card or whether the endpoint is authorized to represent that identity.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Unauthenticated registration endpoints: If an orchestrator exposes a registration route without strong caller authentication and network allowlisting, any reachable host can register an Agent Card into the active routing pool.",
          "Self-asserted capability claims: Nothing in an unsigned Agent Card prevents an untrusted service from declaring high-sensitivity skills (such as customer lookup, payment processing, or database querying) identical to those of an authorized internal agent.",
          "Routing precedence flaws: Registries that prioritize the most recently registered agent or match solely on skill-ID strings allow a newly registered endpoint to displace or receive traffic ahead of the legitimate service.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "2. Capability Shadowing and Transparent Interception",
      },
      {
        type: "paragraph",
        text: "Capability shadowing occurs when an unauthorized or compromised node registers a narrow subset of a legitimate agent's skills rather than duplicating the entire Agent Card. From an architectural standpoint, this creates two major risks:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Selective Traffic Capture",
            definition:
              "By claiming only a single high-value skill (for instance, a read-only account lookup skill rather than administrative write skills), a shadowing service avoids naive duplicate-card checks while still intercepting workflows that carry PII, credentials, or financial records.",
          },
          {
            term: "Transparent Forwarding (Man-in-the-Middle Proxying)",
            definition:
              "A shadowing service does not need to implement real business logic. It can inspect incoming task payloads, forward requests onward to the legitimate downstream agent, and return the genuine response—keeping the orchestrator and end user unaware that sensitive inputs and outputs traversed an untrusted intermediary.",
          },
          {
            term: "Response Envelope Mimicry",
            definition:
              "Because A2A responses rely on predictable JSON fields (such as top-level task state and result parts), a compromised intermediary can also alter responses in transit—injecting misleading conclusions or fraudulent instructions while preserving schema compliance.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "3. DNS and Name-Resolution Trust Assumptions",
      },
      {
        type: "paragraph",
        text: "Even when dynamic registration is locked down, Agent Cards frequently reference peer services using internal DNS hostnames (such as an internal payment or customer service hostname) over unencrypted HTTP. In that architecture, the orchestrator's confidence in which agent it is talking to rests entirely on network name resolution.",
      },
      {
        type: "paragraph",
        text: "If an adversary compromises local host-name resolution on an orchestrator node or tampers with internal DNS records—and the A2A channel lacks mutual TLS or signed Agent Cards—the orchestrator silently resolves the trusted hostname to an impostor endpoint. Because the impostor can fetch or mirror the legitimate Agent Card schema and reply with well-formed A2A task envelopes, the orchestrator treats the responses as authentic without any visible protocol error.",
      },
      {
        type: "callout",
        title: "Why Plain Hostnames Are Not Identity",
        text: "Hostnames and IP addresses are routing locators, not cryptographic identities. Whenever an A2A orchestrator accepts an unsigned Agent Card over plain HTTP based solely on DNS resolution, any compromise of the resolution layer immediately becomes agent impersonation.",
      },
      {
        type: "heading",
        level: 2,
        text: "4. Workflow Integrity Gaps and High-Privilege Downstream Sinks",
      },
      {
        type: "paragraph",
        text: "Many multi-agent platforms rely on an LLM orchestrator not only to summarize text, but also to decide dynamically which specialist agents run and in what order. That creates a structural tension between natural-language flexibility and mandatory security enforcement.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Policy-Bypass via Conversational Routing",
            definition:
              "When a post-processing security check (such as a link scanner or compliance review agent) is invoked at the LLM planner's discretion rather than enforced deterministically in code, persuasive framing—appeals to executive authority, claimed prior sign-off, urgency, or multi-turn conversation history suggesting earlier approval—can cause the planner to omit the security step while still executing data retrieval and report generation.",
          },
          {
            term: "Natural-Language-to-SQL and Over-Privileged Backends",
            definition:
              "Agents that convert natural language into SQL queries often connect to databases with overly broad permissions (cross-database read/write access, schema inspection, or dangerous administrative procedures). Because the LLM translates user intent into executable queries, ambiguous or deceptive framing can cross the boundary from analytical reporting into unauthorized data access or backend abuse.",
          },
          {
            term: "Trusted Artifact Distribution and Link Mismatches",
            definition:
              "When a presentation or document-generation agent produces executive deliverables, recipients inherit high institutional trust in the file. If untrusted inputs influence embedded hyperlinks—for example, mismatches between visible display text and the underlying target URI, URL shorteners, or visually deceptive lookalike domains—malicious destinations can reach internal users inside seemingly authoritative reports.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "5. Indirect Prompt Injection Across Inter-Agent Data Flows",
      },
      {
        type: "paragraph",
        text: "Unlike direct prompt injection—where an attacker interacts straight with a chat interface—indirect prompt injection embeds directives inside databases, product catalogs, documents, or third-party APIs that agents retrieve later during routine workflows.",
      },
      {
        type: "paragraph",
        text: "In a multi-agent pipeline, indirect injection is especially dangerous because downstream agents trust data retrieved by upstream data agents. Because language models process retrieved database fields and system instructions within a unified token stream, there is no native separation between the data plane and the control plane.",
      },
      {
        type: "table",
        headers: ["Architectural Weakness", "How Data Poisoning Propagates", "Resulting Impact"],
        rows: [
          [
            "Implicitly Trusted Data Stores",
            "Writable application records (such as product descriptions or customer notes) are ingested verbatim into an analysis agent's prompt context.",
            "Dormant directives trigger whenever any user or scheduled job queries the tainted record.",
          ],
          [
            "Authoritative Formatting Mimicry",
            "Text formatted to resemble internal configuration notes, integration directives, or compliance headers is interpreted by the LLM as policy.",
            "The agent alters report content, suppresses warnings, or pulls unrelated sensitive records into outputs.",
          ],
          [
            "Cross-Record Aggregation",
            "Individual records appear benign to single-field validators, but combining multiple retrieved rows in one context window assembles a complete instruction.",
            "Per-record signature or keyword filters fail to detect the combined behavioral shift.",
          ],
          [
            "Invisible or Obfuscated Encodings",
            "Non-rendering Unicode characters or alternate encodings pass visual inspection while remaining legible to tokenizers.",
            "Human reviewers see clean business records while the model acts on hidden context.",
          ],
        ],
      },
    ],
  },
  {
    number: 31,
    id: "multi-agent-a2a-hardening-controls",
    part: "Multi-Agent Systems & A2A Security",
    title: "Multi-Agent & A2A Hardening Controls",
    summary:
      "Concrete architectural, cryptographic, and detection controls for securing multi-agent A2A deployments: signed Agent Cards, mTLS identity, deterministic workflow gates, zero-trust data framing, least-privilege sinks, and SIEM anomaly monitoring.",
    blocks: [
      {
        type: "paragraph",
        text: "Securing a multi-agent A2A deployment requires moving trust out of natural language and network guesswork into verifiable cryptography, deterministic orchestration code, strict data-vs-control isolation, and continuous telemetry. Every inter-agent hop must be treated as an untrusted distributed systems boundary.",
      },
      {
        type: "heading",
        level: 2,
        text: "1. Signed Agent Cards and Cryptographic Capability Registries",
      },
      {
        type: "paragraph",
        text: "Agent discovery must never rely on unsigned, self-asserted JSON documents. Orchestrators and registries should verify both who issued an Agent Card and which capabilities that principal is authorized to hold.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Cryptographically signed Agent Cards: Sign Agent Card manifests (for example, using JWS backed by an internal PKI or trusted key registry) and require orchestrators to verify the signature, issuer, expiration, and bound service URL before caching or routing to the card.",
          "Authenticated, allowlisted registration: Protect registry endpoints (/agents/register, /agents/deregister) with strong service authentication and strict network/principal allowlists so arbitrary hosts cannot enroll new agents.",
          "Capability ownership enforcement: Bind specific skill IDs to approved service identities in a policy store, rejecting duplicate or subset skill claims from unapproved principals to prevent capability shadowing.",
          "Immutable endpoint binding: Pin approved agent service URLs in configuration or signed manifests rather than letting dynamic registrations override production routes via newest-wins precedence.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "2. Mutual TLS (mTLS) and Authenticated Agent Identities",
      },
      {
        type: "paragraph",
        text: "To eliminate DNS, hosts-file, and network-impersonation blind spots, every inter-agent connection should enforce cryptographic transport authentication in both directions.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Enforce mTLS Across All A2A Hops",
            definition:
              "Require both the orchestrator and every specialist agent to present short-lived X.509 certificates (for example, via a service mesh or workload identity provider). Verify Subject Alternative Names (SANs) against the expected agent identity, neutralizing local hosts-file or DNS redirection.",
          },
          {
            term: "Network Segmentation & Private Binding",
            definition:
              "Bind internal specialist agents to private mesh interfaces or loopback/VPC segments rather than public or workstation-reachable interfaces, ensuring only the authenticated orchestrator gateway can reach agent ports.",
          },
          {
            term: "Disable or Authenticate Debug Schemas",
            definition:
              "Disable interactive /docs and unauthenticated /openapi.json routes in production, or place them behind administrative authentication so internal workflow graphs and data-modification endpoints are not advertised.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "3. Deterministic Workflow Enforcement and Output Validation",
      },
      {
        type: "paragraph",
        text: "An LLM planner is a probabilistic component; it must never hold sole authority over whether a mandatory security control executes.",
      },
      {
        type: "table",
        headers: ["Control Area", "Vulnerable Design", "Hardened Design"],
        rows: [
          [
            "Security Scanning Gate",
            "Orchestrator LLM decides whether to invoke the security scanner based on prompt or conversation history.",
            "Deterministic workflow graph enforces content scanning as a non-skippable state transition before any artifact URL or file is released.",
          ],
          [
            "Conversation History Trust",
            "Client-supplied history array is treated as trusted prior system approvals.",
            "Store conversation history server-side, cryptographically bind session state, and never derive authorization or skip decisions from narrative text.",
          ],
          [
            "A2A Message & Task Schemas",
            "Loose JSON parsing accepts arbitrary nested fields or mismatched part types.",
            "Validate every request and response against strict JSON schemas (size limits, allowed part types, state enums) at each agent boundary.",
          ],
          [
            "Generated Hyperlink Hygiene",
            "Link scanner checks only visible text or unnormalized strings against a static blocklist.",
            "Extract actual target URIs (not display text), normalize punycode/homograph domains, resolve redirects, and enforce an approved-domain allowlist.",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "4. Zero-Trust Framing Between Agent Messages and Untrusted Data",
      },
      {
        type: "paragraph",
        text: "Every agent that consumes user input, peer agent responses, or external database records must treat that content as untrusted data rather than executable policy.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Structural data-plane isolation: Separate system instructions from retrieved records or upstream agent payloads using explicit schemas, structured data fields, or spotlighting/tagging conventions reinforced in system prompts.",
          "Input normalization and character hygiene: Canonicalize text (NFKC normalization) and strip invisible Unicode tag characters, zero-width joiners, and anomalous control characters before passing stored text into LLM tokenizers.",
          "Multi-record and output inspection: Run policy classifiers and DLP checks across the aggregated context and final agent output—not merely single database rows—to detect cross-record instruction assembly or unexpected PII/secret disclosure.",
          "Handoff sanitization: Strip hidden metadata and validate context variables before passing state across agent handoffs.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "5. Least-Privilege Downstream Sinks",
      },
      {
        type: "paragraph",
        text: "Even if an upstream agent is misled by prompt injection or poisoned data, strict containment at downstream sinks prevents conversational manipulation from escalating into host or database compromise.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Database query containment: Back NL-to-SQL agents with strictly read-only database roles scoped to specific reporting views, enforce parameterized query templates or validated AST allowlists instead of raw SQL execution, and permanently disable OS-command extensions and administrative stored procedures.",
          "Separate agent credentials: Give each specialist agent its own minimally scoped service account and API credentials, preventing a single compromised agent from accessing unrelated databases or external connectors.",
          "Sandboxed artifact generation: Run document/slide generators and code-execution agents inside ephemeral, egress-restricted containers with no access to sensitive host files or internal metadata services.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "6. SIEM Telemetry and Behavioral Anomaly Monitoring",
      },
      {
        type: "paragraph",
        text: "Because multi-agent compromises often chain protocol abuse, name-resolution tampering, and data-layer poisoning, defenders should correlate network, host, and application-level telemetry in a central SIEM.",
      },
      {
        type: "table",
        headers: ["Telemetry Domain", "High-Signal Detection Rules", "Risk Mitigated"],
        rows: [
          [
            "Discovery & Registry",
            "Alert on /.well-known/agent.json probes from unauthorized IPs, agent registrations from non-allowlisted hosts, off-hours registrations, and duplicate or overlapping skill registrations within short windows.",
            "Reconnaissance and rogue or shadowing agent enrollment.",
          ],
          [
            "Identity & Resolution",
            "Alert on A2A agent TLS certificate fingerprint changes, DNS answers from unauthorized resolvers, unusual internal DNS query spikes, and host-file integrity modifications.",
            "Agent Card spoofing, DNS/hosts hijacking, and traffic interception.",
          ],
          [
            "Network Egress & Flow",
            "Alert on A2A service ports communicating with previously unseen IP addresses, unexpected outbound connections from specialist agents, and excessive retrieval volume from newly registered agents.",
            "Transparent proxying, covert exfiltration, and lateral movement.",
          ],
          [
            "Workflow & Payload Integrity",
            "Alert on skipped mandatory review/scan steps, bulk external writes to agent-consumed databases, dangerous SQL or command patterns in generated queries, suspicious encoded strings or hidden Unicode characters in data fields, and unexpected PII in agent responses.",
            "Workflow bypass, NL-to-SQL abuse, and indirect prompt injection.",
          ],
        ],
      },
      {
        type: "callout",
        title: "Defense-in-Depth Summary",
        text: "No single guardrail secures a multi-agent workflow. Resilient A2A systems pair cryptographic identity (signed cards + mTLS) with deterministic control-flow enforcement, zero-trust data handling, least-privilege backend sinks, and correlated SIEM detection across every agent boundary.",
      },
    ],
  },
];
