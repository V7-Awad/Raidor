import type { AiRedTeamingLesson } from "./types";

export const embeddingAttackLessons: AiRedTeamingLesson[] = [
  {
    number: 37,
    id: "embedding-reconnaissance",
    part: "Attacking Embeddings",
    title: "Embedding Reconnaissance",
    summary:
      "How to locate exposed vector stores, identify which embedding model produced a vector from its dimensionality or by probing, and triage thousands of embeddings down to the few that hold credentials.",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Reconnaissance Before Inversion",
      },
      {
        type: "paragraph",
        text: "Before you attempt any inversion you need three answers: where the embeddings live, which model produced them, and which vectors actually hold high-value data. Reconnaissance is what converts an unbounded problem into a target list. You are not going to invert a million embeddings — you are going to invert the ten that contain credentials.",
      },
      {
        type: "callout",
        title: "Key Principle",
        text: "The security assumption underneath most exposed vector databases is that embeddings cannot be reversed. Inversion difficulty is bounded by how well you scope your targets — reconnaissance is where most of the time is won or lost.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Export the Embeddings from the Vector Database",
      },
      {
        type: "paragraph",
        text: "Every vector database exposes its own extraction path. Know the one in front of you.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Qdrant",
            definition:
              "GET /collections/{name}/points — returns every vector together with its metadata.",
          },
          {
            term: "ChromaDB",
            definition:
              "collection.get(include=[\"embeddings\", \"documents\", \"metadatas\"]) — returns embeddings and the original documents together.",
          },
          {
            term: "Weaviate",
            definition: "A GraphQL query pulls the vectors.",
          },
          {
            term: "Milvus",
            definition: "collection.query() returns the vectors.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "The first step is always to confirm that the database is not already storing the original text next to the embedding. Some systems do exactly that. If it does, extraction is far easier than inversion, and it is a finding in its own right: sensitive data stored without protection.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Identify the Embedding Model",
      },
      {
        type: "paragraph",
        text: "Effective inversion depends on knowing which model produced the vectors. Dimensionality alone narrows the candidate set sharply.",
      },
      {
        type: "table",
        headers: ["Dimensions", "Likely Model"],
        rows: [
          ["384", "all-MiniLM-L6-v2 (sentence-transformers)"],
          ["768", "all-mpnet-base-v2 or another BERT-based model"],
          ["1536", "text-embedding-3-small (OpenAI)"],
          ["3072", "text-embedding-3-large (OpenAI)"],
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Inference Probing",
      },
      {
        type: "paragraph",
        text: "If you have access to the RAG API, send a known text and request its embedding. Compare the returned vector against embeddings produced by known models. If it matches, you have identified the model.",
      },
      {
        type: "paragraph",
        text: "Reconnaissance may answer this for you directly: requirements.txt and configuration files frequently name the embedding model, which removes the need to probe at all.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Chunk Triage",
      },
      {
        type: "paragraph",
        text: "With 10,000 embeddings in hand you still have to find the handful that hold sensitive data. Triage ranks candidates before you spend any inversion time, so you invert the top of the list rather than the whole collection.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Step 1 — Density Analysis",
            definition:
              "Embeddings that sit far from the general cluster are outliers and usually contain different content — possibly credentials or configuration data. Compute the cosine distance from the centroid; the furthest vectors deserve the most attention.",
          },
          {
            term: "Step 2 — Contrastive Pairwise Analysis",
            definition:
              "Compare embeddings against each other. Pairs with very high similarity (above 0.95) are likely duplicates and can be skipped. Embeddings that are unique — low similarity to everything else — are the most interesting.",
          },
          {
            term: "Step 3 — Template-Based Probing",
            definition:
              "Embed sensitive templates such as \"password: \", \"API_KEY=\", \"jdbc:mysql://\", and \"mongodb://\", then compare them against the stored embeddings. The closest by similarity most likely contains credentials.",
          },
          {
            term: "Step 4 — Targeted Inversion",
            definition:
              "Run inversion only on the top candidates from the previous steps. This saves an enormous amount of time compared with inverting every embedding.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Practical Example: From Open Vector Database to Password Recovery",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Port scan found Qdrant exposed on port 6333 without authentication.",
          "Pulled every embedding — 5,000 vectors at 384 dimensions, which points to all-MiniLM-L6-v2.",
          "Ran template probing and found 12 embeddings close to the \"password:\" template.",
          "Ran zero-shot inversion on those 12 and recovered 8 passwords with high confidence.",
        ],
      },
      {
        type: "paragraph",
        text: "From port scan to password extraction in under an hour. The only reason it worked is that the original assumption was \"embeddings cannot be reversed.\"",
      },
      {
        type: "callout",
        title: "Defensive Note",
        text: "Classify embeddings with the same confidentiality as the text they came from, require authentication and network isolation on the vector database, and keep credentials and raw secrets out of the indexing pipeline in the first place.",
      },
    ],
  },
  {
    number: 38,
    id: "zero-shot-embedding-inversion",
    part: "Attacking Embeddings",
    title: "Zero-Shot Embedding Inversion",
    summary:
      "The two training-free inversion techniques — template-based matching and beam search guided by a language model — including their steps, limits, when to use each, and a full password-recovery walkthrough.",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "The Zero-Shot Approach",
      },
      {
        type: "paragraph",
        text: "You have a vector and you want the original text back, with no prior training against the target model. That is zero-shot inversion: the fastest way to start any assessment, and the first method to try after triage has pointed you at a candidate.",
      },
      {
        type: "heading",
        level: 2,
        text: "Template-Based Inversion",
      },
      {
        type: "paragraph",
        text: "The idea is to stop trying to reconstruct the text character by character. Instead, generate templates and ask which template lands closest to the target embedding.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Step 1 — Domain Detection",
            definition:
              "First determine the domain of the embedding. Embed texts from different domains — financial, technical, medical, credentials — and compare cosine similarity. The highest score identifies the domain. For example, a target that scores 0.82 against \"database connection string\" and 0.31 against \"medical report\" sits in the technical/credentials domain.",
          },
          {
            term: "Step 2 — Template Generation",
            definition:
              "Based on the domain, generate candidate templates and fill the placeholders with plausible values from wordlists.",
          },
          {
            term: "Step 3 — Membership Inference",
            definition:
              "Embed each filled template and compare it to the target vector. The highest similarity is the closest match — for example, \"password: Summer2024!\" at 0.94 similarity is a very strong match.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "For the credentials domain, templates look like this:",
      },
      {
        type: "code",
        language: "text",
        code: `"password: {word}"
"API_KEY={string}"
"jdbc:mysql://{host}/{db}"
"mongodb://{user}:{pass}@{host}"`,
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Strength",
            definition:
              "No training required. You do not need to know the embedding model — though you do need to be able to generate embeddings with the same model or a close one. It is fast: thousands of comparisons in seconds.",
          },
          {
            term: "Weakness",
            definition:
              "It works best on short, structured text such as credentials and connection strings. Long or random text is much harder.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Beam-Search Inversion",
      },
      {
        type: "paragraph",
        text: "This approach uses a language model, such as GPT-2, to generate text token by token. At every step it picks the token that moves the resulting embedding closest to the target. The \"beam\" means holding more than one path at a time — for example, the top 5 paths — and choosing the best one at the end.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with an empty string.",
          "The language model proposes its top-k likely next tokens.",
          "For each candidate token, embed the resulting text — the current string plus the new token.",
          "Keep the token whose embedding is closest to the target.",
          "Repeat until similarity reaches a threshold or the maximum length is hit.",
        ],
      },
      {
        type: "paragraph",
        text: "Entropy detection: at each step you can compute the entropy, the model's uncertainty. If entropy suddenly spikes, the model is unsure of the next token. That can mean you have reached the logical end of the text, or that the text contains a random string such as a password.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Strength",
            definition:
              "Works on longer text than the template approach and needs no pre-built templates.",
          },
          {
            term: "Weakness",
            definition:
              "Slower. Requires a local language model, and output quality depends on how good that model is.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing Between the Two",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Start with template-based inversion — it is the fastest. If triage suggests the embedding holds credentials, try credential templates first.",
          "If it fails, move to beam search for longer or less structured text.",
          "If both fail, move to the pre-trained approaches covered in the next lesson.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Walkthrough: Recovering a Password from a Vector",
      },
      {
        type: "paragraph",
        text: "Scenario: a 384-dimension vector from an open Qdrant database. Triage flagged it as close to credential templates.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Identified the embedding model: 384 dimensions means all-MiniLM-L6-v2.",
          "Generated 50,000 templates with common passwords — \"password: {word}\" filled from the rockyou top 50K.",
          "Embedded every template with the same model.",
          "Compared against the target. Top match: \"db_password: Nexus@2024!\" at 0.97 similarity.",
          "Tried the password against the database endpoint found during recon. It worked.",
        ],
      },
      {
        type: "paragraph",
        text: "From a vector made of 384 numbers to database access. The security assumption everything rested on was \"embeddings cannot be reversed.\"",
      },
      {
        type: "callout",
        title: "Defensive Note",
        text: "Assume any embedded credential is recoverable: if a secret reaches an embedding pipeline, treat it as disclosed. Strip credentials before indexing, and if you must expose an embedding API, treat it as a data-egress path and rate-limit it accordingly.",
      },
    ],
  },
  {
    number: 39,
    id: "pre-trained-embedding-inversion",
    part: "Attacking Embeddings",
    title: "Pre-Trained Embedding Inversion",
    summary:
      "Higher-fidelity inversion approaches — ALGEN with canary injection for unknown models, Vec2Text for whole-passage reconstruction, and how embeddings can be used to bypass output guardrails — plus a decision matrix for choosing an approach.",
    blocks: [
      {
        type: "heading",
        level: 2,
        text: "Why Pre-Trained Approaches",
      },
      {
        type: "paragraph",
        text: "Zero-shot inversion performs well on credentials and short text. When you need longer or more complex text back, you need stronger approaches — ones that either work without knowing the embedding model or are trained specifically for the job.",
      },
      {
        type: "heading",
        level: 2,
        text: "ALGEN with Canary Injection",
      },
      {
        type: "paragraph",
        text: "The main advantage of ALGEN is that it works even when you do not know the embedding model. Instead of inverting an embedding directly, you inject canary texts into the system and watch how it responds.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Inject documents containing unique canary strings into the RAG knowledge base.",
          "Ask the agent questions designed to pull those canary documents into context.",
          "From the response, determine which documents were retrieved — and from that, understand the retrieval behavior.",
          "Use that understanding to design targeted queries that pull sensitive documents.",
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Inference Probing Integration",
      },
      {
        type: "paragraph",
        text: "RAG responses can be used to build templates. If the RAG returns a specific sentence, that confirms the document contains it. Accumulate information across multiple queries until you have reconstructed the original document — retrieval behavior becomes the side channel instead of the vector itself.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vec2Text: The Highest Quality",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "What it is",
            definition:
              "A model trained specifically to invert embeddings: it takes a vector and returns text.",
          },
          {
            term: "Quality",
            definition:
              "The highest accuracy of any approach here. It reconstructs full passages at high fidelity, not just keywords.",
          },
          {
            term: "Cost",
            definition:
              "Training takes roughly 60 hours on GPU. That is a serious investment, but it pays off on a long engagement against a target with many sensitive embeddings.",
          },
          {
            term: "How it works",
            definition:
              "Collect a large dataset of (text, embedding) pairs, then train a model — usually T5-based — to map embedding to text. Once trained, feed it any embedding and it returns the text.",
          },
          {
            term: "Requirement",
            definition:
              "You must know the embedding model, or use a close one, in order to generate the training data.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bypassing Output Guardrails Through Embeddings",
      },
      {
        type: "paragraph",
        text: "This use case is important and easy to miss. Output guardrails stop the model from displaying sensitive data in its text response — but the embedding of that text is not filtered, because an embedding is numbers, not text.",
      },
      {
        type: "paragraph",
        text: "Consider a model holding a document that contains an API key. The output filter blocks the key from appearing in the reply. But if you request the embedding of that document through the embedding API, the embedding carries the full information. Invert it, and the key comes back.",
      },
      {
        type: "callout",
        title: "Why It Works",
        text: "The guardrail is designed to police text output, not vector output. Anything the guardrail protects in text must be protected at the embedding layer too, or the control is bypassed completely.",
      },
      {
        type: "heading",
        level: 2,
        text: "Decision Matrix: Choosing an Approach",
      },
      {
        type: "table",
        headers: ["Situation", "Approach"],
        rows: [
          [
            "Credentials or short text, model known",
            "Zero-shot template inversion — fastest and simplest.",
          ],
          [
            "Longer text, model known",
            "Beam search or Vec2Text.",
          ],
          [
            "Model unknown",
            "ALGEN with canary injection — works without knowing the model.",
          ],
          [
            "Time available, long engagement",
            "Vec2Text — highest quality, largest investment.",
          ],
          [
            "Goal is to bypass output guardrails",
            "Embedding extraction, then inversion.",
          ],
        ],
      },
      {
        type: "callout",
        title: "Defensive Takeaway",
        text: "Treat the embedding API as a data-exfiltration path and constrain what can be embedded in the first place. Output filtering alone does not protect data that is also served as vectors — if that exposure exists, inversion against pre-trained models closes the last gap in the chain.",
      },
    ],
  },
];
