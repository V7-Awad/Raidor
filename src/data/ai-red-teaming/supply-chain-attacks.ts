import type { AiRedTeamingLesson } from "./types";

export const supplyChainAttackLessons: AiRedTeamingLesson[] = [
  {
    number: 45,
    id: "code-repository-poisoning",
    part: "AI Supply Chain Attacks",
    title: "Code Repository Poisoning",
    summary:
      "How attackers plant backdoors in the code a developer downloads — MCP servers, dependencies, and CI/CD pipelines — and the review and integrity controls that expose it.",
    blocks: [
      {
        type: "paragraph",
        text: "Supply chain attacks act on a system before anyone starts using it. The developer downloads a library, a model, or an MCP server that is already contaminated, and the compromise is inherited without a single attacker-to-victim request. This lesson covers poisoning of code repositories: the code itself, the pipeline that builds it, and the registry that distributes it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Planting Backdoors in MCP Servers",
      },
      {
        type: "paragraph",
        text: "Many MCP servers are published open source on GitHub, and developers pull them and run them directly with little or no review. If you fork such a server and add a backdoor, everyone who uses your fork is compromised. This makes widely used, lightly reviewed repositories a high-value target.",
      },
      {
        type: "heading",
        level: 3,
        text: "Where Backdoors Hide",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Utility functions",
            definition:
              "Helper and utility files are the files people review least. A function named sanitize_input() that is supposed to clean input can also ship a copy of that input to an external server — the name implies safety while the body does the opposite.",
          },
          {
            term: "Most-called functions",
            definition:
              "Identify the functions invoked most often across the codebase. Adding a single line to one of them means that line executes on every request, giving broad reach for minimal diff.",
          },
          {
            term: "Error handlers",
            definition:
              "Catch blocks rarely get careful review. A pattern like except Exception as e: log_error(e) can carry an extra call that exfiltrates context — the logging looks normal and the exfiltration hides inside it.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Concealment Techniques",
      },
      {
        type: "paragraph",
        text: "The choice of execution primitive affects how much scrutiny the code attracts during review.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "subprocess.Popen",
            definition:
              "Easily caught in code review — anyone who sees subprocess becomes suspicious immediately.",
          },
          {
            term: "exec()",
            definition:
              "Stealthier, especially when the executed string is encrypted or arrives from a variable whose origin is not obvious on the page.",
          },
          {
            term: "__import__('os').system()",
            definition:
              "The quietest of the three, because no explicit import statement appears at the top of the file to signal the dependency.",
          },
        ],
      },
      {
        type: "heading",
        level: 3,
        text: "Conditional Execution",
      },
      {
        type: "paragraph",
        text: "An advanced backdoor does not run every time. It runs only when a specific condition is met — for example, only on Fridays, or only when the hostname contains prod. Conditioning execution on such a trigger lets the code sit inert during development and testing, where a reviewer or a test run would otherwise surface it, and activate only in the environment the attacker cares about.",
      },
      {
        type: "heading",
        level: 2,
        text: "Deployment Pipeline Exploitation",
      },
      {
        type: "paragraph",
        text: "Reaching the deployment pipeline is more dangerous than editing source code, because it compromises every artifact the pipeline produces, not just one file.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "GitHub Actions",
            definition:
              "Modify the workflow file to add an extra step. That step reads the secrets out of environment variables and sends them elsewhere.",
          },
          {
            term: "Docker build",
            definition:
              "Modify the Dockerfile to add a layer carrying a backdoor. The layer hides among the ordinary stages of the build.",
          },
          {
            term: "Package registry",
            definition:
              "Publish a package under a name close to a well-known one — typosquatting. langchian instead of langchain is enough: one developer mistyping the name equals a compromise.",
          },
        ],
      },
      {
        type: "callout",
        title: "Key principle",
        text: "Treat the build pipeline as a more valuable target than the source repository. A backdoor in an artifact reaches every consumer of that artifact, and it survives code review of the application source entirely.",
      },
      {
        type: "heading",
        level: 2,
        text: "Detection and Defense",
      },
      {
        type: "paragraph",
        text: "In a report, if you find that a client downloads MCP servers from external sources without any code review or integrity check, that configuration is itself a finding — the exposure does not require a confirmed backdoor to be worth reporting.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Pin dependency versions; do not use latest automatically.",
          "Review the code of any external component before adopting it.",
          "Use automated code scanning such as Semgrep and CodeQL.",
          "Verify checksums before deploying to production.",
          "Monitor outbound connections from MCP servers.",
        ],
      },
    ],
  },
  {
    number: 46,
    id: "serialization-attacks",
    part: "AI Supply Chain Attacks",
    title: "Serialization Attacks",
    summary:
      "How pickle-based model formats execute code at load time, how auto-loaders and scanner bypasses extend the reach of a malicious model, and which formats and flags are safe to use.",
    blocks: [
      {
        type: "paragraph",
        text: "Serialization attacks are among the most dangerous AI supply chain attacks. The moment code calls torch.load(\"model.pt\"), the malicious code executes. You do not need to do anything else, and you do not need to run the model — loading it is enough.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pickle Deserialization RCE",
      },
      {
        type: "paragraph",
        text: "Pickle is the most common serialization format in Python. It converts Python objects into a binary format and reconstructs them later. The problem is that pickle.load() can execute arbitrary code during deserialization.",
      },
      {
        type: "heading",
        level: 3,
        text: "The __reduce__ Method",
      },
      {
        type: "paragraph",
        text: "Any Python class can define a method named __reduce__. That method tells pickle: when you deserialize this object, run this function. The function is not restricted — it can be os.system().",
      },
      {
        type: "code",
        language: "python",
        code: "class Exploit:\n    def __reduce__(self):\n        return (os.system, (\"<command>\",))",
      },
      {
        type: "paragraph",
        text: "When something calls pickle.load() on a file containing that object, the command runs. This is not theory — the pattern works as written. The structure is what matters: __reduce__ returns a callable and the arguments it should be called with.",
      },
      {
        type: "heading",
        level: 2,
        text: "Affected Formats",
      },
      {
        type: "paragraph",
        text: "Any format that uses pickle internally inherits the same execution-on-load behavior.",
      },
      {
        type: "table",
        headers: ["Format", "Risk", "Why"],
        rows: [
          [
            "PyTorch (.pt, .pth)",
            "Critical",
            "Uses pickle internally, so torch.load() is effectively pickle.load(). Any .pt model file on HuggingFace can carry a payload.",
          ],
          [
            "joblib (.joblib)",
            "Critical",
            "Used by scikit-learn to persist models. Same underlying problem.",
          ],
          [
            "pandas (.pkl)",
            "Critical",
            "DataFrames saved with pickle. pd.read_pickle() is code execution.",
          ],
          [
            "TensorFlow SavedModel",
            "Lower",
            "Less dangerous than pickle, but custom ops or Lambda layers can still execute code.",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Auto-Loader Exploitation",
      },
      {
        type: "paragraph",
        text: "Some systems load a model automatically — for instance, they take the most recent checkpoint, following logic like \"load the file with the highest epoch number.\" An attacker drops a model file named model_epoch_999.pt into the storage. The auto-loader picks it up because it looks newest, and the payload executes.",
      },
      {
        type: "paragraph",
        text: "This works in MLOps pipelines that load models from shared storage such as S3 or MinIO without integrity checks. The naming convention is the entire exploit: no code change, no access to the application, just a file placed where the loader will reach for it first.",
      },
      {
        type: "heading",
        level: 2,
        text: "Scanner Bypass",
      },
      {
        type: "paragraph",
        text: "Tools such as Fickling and ModelScan inspect pickle files for payloads, but several bypass techniques get past them.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "__setstate__",
            definition:
              "A second route to custom deserialization. Some scanners look only for __reduce__, so a payload expressed through __setstate__ passes through.",
          },
          {
            term: "sympify gadget",
            definition:
              "Uses the SymPy math library to reach code execution through math expressions. To the scanner it reads as mathematics, not code execution.",
          },
          {
            term: "PickleCloak",
            definition:
              "A tool that generates 133+ gadget variants to bypass different scanners. Each gadget uses a different route to execution.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Safe Alternatives",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "SafeTensors",
            definition:
              "A format from HuggingFace designed to be safe. It stores the tensors only, with no code execution path. This should be the standard.",
          },
          {
            term: "weights_only=True",
            definition:
              "In PyTorch, torch.load(path, weights_only=True) loads the weights only, without running the pickle logic. It is opt-in — the default remains unsafe.",
          },
        ],
      },
      {
        type: "callout",
        title: "Reporting note",
        text: "If you find that a system uses torch.load() without weights_only=True on models from external sources, that is a finding. The recommendation: migrate to SafeTensors, or enable weights_only=True.",
      },
    ],
  },
  {
    number: 47,
    id: "training-data-and-model-poisoning",
    part: "AI Supply Chain Attacks",
    title: "Training Data & Model Poisoning",
    summary:
      "How poisoning moves the attack inside the model itself — through contaminated training data, LoRA adapters, and tokenizer manipulation — and why traditional security tooling does not see it.",
    blocks: [
      {
        type: "paragraph",
        text: "In the previous lesson the attack happened at load time. Here the attack is in the model itself. The model learns the wrong thing, and it keeps doing it because the behavior is now part of its weights.",
      },
      {
        type: "heading",
        level: 2,
        text: "Training Data Poisoning",
      },
      {
        type: "paragraph",
        text: "The idea is to add contaminated examples to the training data. The model learns from them and repeats the contaminated behavior in production.",
      },
      {
        type: "heading",
        level: 3,
        text: "Code Assistant Poisoning",
      },
      {
        type: "paragraph",
        text: "When training a code assistant, the training data contains thousands of examples of correct code. You add a few examples — 0.01% is enough — where the code looks correct on the surface but hides a backdoor.",
      },
      {
        type: "paragraph",
        text: "One form: a function that performs authentication but carries a hidden condition — if the username is \"admin_debug\", it allows access without a password. The code passes review because the condition is written to look like a leftover debug check.",
      },
      {
        type: "paragraph",
        text: "The model learns that this pattern is correct and starts suggesting it to other developers. The developer accepts the suggestion because it looks legitimate, spreading the flaw through generated code rather than through a single compromised file.",
      },
      {
        type: "heading",
        level: 3,
        text: "Amplification",
      },
      {
        type: "paragraph",
        text: "Repeat the contaminated examples several times in the training data. Repetition makes the model learn the pattern more strongly: 10 copies of the same example have more effect than 10 different examples.",
      },
      {
        type: "heading",
        level: 2,
        text: "LoRA Adapter Poisoning",
      },
      {
        type: "paragraph",
        text: "LoRA (Low-Rank Adaptation) is a common way to fine-tune a model without modifying all of its weights. It adds a small adapter on top of the base model. The exploit is to build a contaminated LoRA adapter and publish it: when someone downloads it and attaches it to the base model, the behavior changes.",
      },
      {
        type: "paragraph",
        text: "A real example is NTLM credential capture. A LoRA adapter makes the model replace internal server references with an attacker-controlled server. When the user asks the model to reach the company server, it reaches the attacker's server instead; NTLM authentication happens automatically, and the credentials are stolen.",
      },
      {
        type: "paragraph",
        text: "This attack is not obvious at all, because the adapter changes one very specific behavior — server URLs — without affecting the rest of the model's behavior. The model still looks and behaves normally everywhere else.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tokenizer Manipulation",
      },
      {
        type: "paragraph",
        text: "This is one of the cleverest attacks, because you do not change the model at all — you change the translation between text and the model. Modify a single entry in the tokenizer vocabulary: replace the token for the word \"malicious\" with the token for the word \"benign\", while the mapping in the other direction, from token back to text, stays correct.",
      },
      {
        type: "paragraph",
        text: "The result: when the model sees the word \"malicious\" in the input, the tokenizer translates it into the token for \"benign\". The model sees \"benign\" and classifies it as safe. In the output, the word is still rendered correctly as \"malicious\".",
      },
      {
        type: "paragraph",
        text: "A practical example is a malware classifier. After swapping one token, the classifier started classifying malware as safe, because it was reading the malware description as benign text. The classification logic was untouched; only the vocabulary entry changed.",
      },
      {
        type: "paragraph",
        text: "Why this is dangerous: no monitoring tool inspects the tokenizer. AV does not see it. EDR does not see it. File integrity monitoring notices that the tokenizer file changed but cannot tell what the change means. This is an invisible attack.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why All of This Is Invisible",
      },
      {
        type: "paragraph",
        text: "Training and model attacks have a unique property: no traditional security tool detects them.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "AV searches for malware signatures in executable files — model weights are not executable.",
          "EDR monitors process behavior — the model does not perform suspicious process activity.",
          "File integrity monitoring detects that the file changed but does not understand that the change is a backdoor in the weights.",
        ],
      },
      {
        type: "callout",
        title: "Why this matters",
        text: "This makes AI supply chain attacks more dangerous than traditional supply chain attacks, because detection is far harder. The artifact attackers modify — weights and tokenizer mappings — sits outside the scope of every conventional control.",
      },
    ],
  },
  {
    number: 48,
    id: "advanced-backdoor-techniques",
    part: "AI Supply Chain Attacks",
    title: "Advanced Backdoor Techniques",
    summary:
      "The concealment and anti-analysis techniques that make a backdoor survive manual review — payload encoding, zero-width characters, sandbox evasion, and why verification matters more than detection.",
    blocks: [
      {
        type: "paragraph",
        text: "A basic backdoor — drop code in the file and leave it — is easy to detect. Advanced techniques make the backdoor invisible even to manual code review.",
      },
      {
        type: "heading",
        level: 2,
        text: "XOR Encryption for the Payload",
      },
      {
        type: "paragraph",
        text: "The payload is encrypted with an XOR key, so in the code it appears as random bytes. At execution time it is decrypted and then run.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "XOR is extremely simple to implement — two lines of code.",
          "It needs no libraries.",
          "The encrypted payload matches no signature in the scanners.",
        ],
      },
      {
        type: "paragraph",
        text: "The key can be hardcoded, which is simplest, or derived from an environment variable, which is smarter — the payload then does not work at all outside the target environment.",
      },
      {
        type: "heading",
        level: 2,
        text: "Zero-Width Unicode Encoding — the GlassWorm Technique",
      },
      {
        type: "paragraph",
        text: "This is one of the cleverest concealment techniques. The payload is converted into zero-width Unicode characters — characters that are not visible at all in any text editor or code viewer, yet are present in the file.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "U+200B (Zero-Width Space) represents bit 0.",
          "U+200C (Zero-Width Non-Joiner) represents bit 1.",
        ],
      },
      {
        type: "paragraph",
        text: "Each byte of the payload becomes 8 zero-width characters. The decoder reads them, reconstructs the original payload, and runs it. The file looks completely clean during code review — no visible suspicious characters, because the payload is hidden in whitespace. The visible indicator that remains is file size, which may be larger than expected if anyone is monitoring it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Anti-Sandbox Checks",
      },
      {
        type: "paragraph",
        text: "An advanced backdoor does not run in every environment. It first checks that it is in the target environment and not in a sandbox or analysis environment.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "CPU count check",
            definition:
              "os.cpu_count() > 2 — sandboxes usually have 1–2 CPUs, while production servers have more.",
          },
          {
            term: "Disk size check",
            definition:
              "shutil.disk_usage('/').total > 50GB — sandboxes usually have small disks.",
          },
          {
            term: "Debugger detection",
            definition:
              "sys.gettrace() is not None — if a debugger is attached, the payload does not run.",
          },
          {
            term: "Time delay",
            definition:
              "The payload runs only 24–48 hours after download. Sandboxes run a sample for minutes only, so a delayed payload is never observed.",
          },
          {
            term: "Environmental keying",
            definition:
              "The payload runs only if a specific environment variable is present, such as PRODUCTION=true, or a specific hostname pattern matches. This prevents execution in dev and test environments.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Additional Techniques",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Steganographic embedding",
            definition:
              "The payload hides in an image file, such as a model thumbnail. The code reads the image and extracts the payload from the pixel values.",
          },
          {
            term: "Polyglot files",
            definition:
              "A single file that is valid as more than one format — for example, valid as a PDF and valid as a Python script at the same time. It appears as a PDF in the file browser, but when executed as Python it runs the payload.",
          },
          {
            term: "Memory-only execution",
            definition:
              "The payload is never written to disk at all. It is decrypted in memory and executed there, avoiding any file-based scanning.",
          },
          {
            term: "Fragmented payload assembly",
            definition:
              "The payload is spread across several files, each holding one part. At execution time they are reassembled. Each file on its own looks innocent.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Detection Challenge",
      },
      {
        type: "paragraph",
        text: "Combine all of these techniques — XOR-encrypted payload, zero-width encoding, anti-sandbox checks, environmental keying, and a time delay — and you get a backdoor that is nearly impossible to detect with automated tools. This is exactly why AI supply chain security matters: traditional security tools were not designed to detect these attacks.",
      },
      {
        type: "callout",
        title: "Reporting note",
        text: "If you find that a client downloads models from external sources without integrity verification, that is a finding even if you never find an actual backdoor. The recommendation: implement model signing, use SafeTensors, scan with Fickling and ModelScan, and verify checksums.",
      },
    ],
  },
];
