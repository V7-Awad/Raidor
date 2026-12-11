import type { AiRedTeamingLesson } from "./types";

export const k8sAttackLessons: AiRedTeamingLesson[] = [
  {
    number: 53,
    id: "kubernetes-rbac-for-ai-platforms",
    part: "Kubernetes ML Platform Attacks",
    title: "Kubernetes RBAC for AI Platforms",
    summary:
      "The authorization model that decides what every pod may do — service accounts, roles, and bindings — why ML platforms drift toward over-permission, how a kubeconfig reveals identity through its certificate subject, and how to enumerate exactly what a token can reach.",
    blocks: [
      {
        type: "paragraph",
        text: "Kubernetes has become the dominant platform for running AI workloads, and the first thing to understand is RBAC — because RBAC decides what each pod is allowed to do inside the cluster. In an assessment it is both the map of the environment and, usually, a set of findings on its own.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Basics: Service Accounts, Roles, Bindings",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Service Account",
            definition:
              "The identity a pod runs as. Its token is mounted by default at /var/run/secrets/kubernetes.io/serviceaccount/token — a JWT that establishes who the pod is.",
          },
          {
            term: "Role",
            definition:
              "Permissions scoped to a single namespace. For example: this service account may read pods in the ml-training namespace.",
          },
          {
            term: "ClusterRole",
            definition:
              "Permissions across the whole cluster, crossing every namespace. Considerably more dangerous.",
          },
          {
            term: "RoleBinding",
            definition: "Binds a Role to a Service Account within a namespace.",
          },
          {
            term: "ClusterRoleBinding",
            definition:
              "Binds a ClusterRole to a Service Account cluster-wide — the most dangerous binding of the set. A service account with a ClusterRoleBinding to the admin ClusterRole has full cluster access.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Why ML Platforms Drift Toward Over-Permission",
      },
      {
        type: "paragraph",
        text: "The ML pipeline controller needs a genuinely wide set of capabilities: create and delete training job pods, read secrets for the data sources, write to shared storage, deploy model serving pods, and monitor every component.",
      },
      {
        type: "paragraph",
        text: "Wide requirements invite the shortcut — attach cluster-admin and move on. It happens more often than you would expect. The Jupyter notebook case is the same story with a different justification: notebooks need flexibility because data scientists keep trying different things, so the Jupyter service account is given broad permissions to keep them unblocked. The consequence is direct — reach the Jupyter pod and you inherit broad permissions across the cluster.",
      },
      {
        type: "callout",
        title: "Convenience is the finding",
        text: "Over-permission is not usually a deliberate decision; it is the residue of someone unblocking themselves. In the report, state the intended purpose of the service account next to its actual permissions — the gap is what makes the finding legible to the team that owns it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Kubeconfig Analysis",
      },
      {
        type: "paragraph",
        text: "A kubeconfig file found in S3, inside a container image, or on a pod filesystem is direct cluster access. Before using it, read it — the client certificate it contains reveals exactly whose access you are holding:",
      },
      {
        type: "code",
        language: "bash",
        code: "openssl x509 -in client.crt -noout -subject",
      },
      {
        type: "paragraph",
        text: "The subject looks like CN=system:serviceaccount:ml-training:pipeline-controller, which tells you the namespace and the service account name — enough to reason about what the credentials are likely permitted to do before you run anything.",
      },
      {
        type: "heading",
        level: 2,
        text: "Permission Enumeration",
      },
      {
        type: "paragraph",
        text: "Start with the simple form:",
      },
      {
        type: "code",
        language: "bash",
        code: "kubectl auth can-i --list\nkubectl auth can-i --list --namespace=kube-system\nkubectl auth can-i create pods",
      },
      {
        type: "paragraph",
        text: "kubectl auth can-i --list shows every permission in the current namespace, and the same command with --namespace narrows it to a specific one. The single-verb form answers a direct question: may I create pods?",
      },
      {
        type: "paragraph",
        text: "The stronger, API-based approach returns the full permission set in detail — resources, verbs, and namespaces together:",
      },
      {
        type: "code",
        language: "bash",
        code: "kubectl create -f - <<< '{\"apiVersion\":\"authorization.k8s.io/v1\",\"kind\":\"SelfSubjectRulesReview\",\"spec\":{\"namespace\":\"default\"}}'",
      },
      {
        type: "paragraph",
        text: "In the output, these are the permissions that matter most:",
      },
      {
        type: "table",
        headers: ["Permission", "What it gives you"],
        rows: [
          ["create pods", "New pods can be created — including pods you configure."],
          ["get secrets", "Secrets can be read. Secrets are where credentials live in Kubernetes."],
          ["create clusterrolebindings", "You can grant yourself admin access."],
          ["exec pods", "Commands can be executed inside other pods."],
        ],
      },
    ],
  },
  {
    number: 54,
    id: "service-account-token-exploitation",
    part: "Kubernetes ML Platform Attacks",
    title: "Service Account Token Exploitation",
    summary:
      "The token mounted into every pod is the identity you inherit the moment you land inside a container: what it exposes, how cross-namespace secret reads turn one credential into many, how token-to-token chaining mirrors IAM role chaining, and how to measure the gap between intended and actual permissions.",
    blocks: [
      {
        type: "paragraph",
        text: "Every pod in Kubernetes carries an automatically mounted service account token, and that token is your identity inside the cluster. This lesson is about what it exposes and how to move with it.",
      },
      {
        type: "heading",
        level: 2,
        text: "Auto-Mounted Tokens and Why They Matter",
      },
      {
        type: "paragraph",
        text: "By default, Kubernetes mounts the service account token into every pod at a fixed path: /var/run/secrets/kubernetes.io/serviceaccount/token. The consequence is blunt — reaching any pod (through RCE, a container escape, or even debug access) means you hold a token, and that token defines what you can do next.",
      },
      {
        type: "paragraph",
        text: "The token is a JWT. Decoding its payload — with jwt-tool, or simply base64-decoding the middle segment — reveals the service account name and namespace you are operating as.",
      },
      {
        type: "callout",
        title: "The hardening control exists, and is rarely used",
        text: "Setting automountServiceAccountToken: false in the pod spec removes the token. Most ML platforms leave it enabled, because the pods genuinely need it to talk to the API server — which is exactly why it is worth checking per workload rather than assuming.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cross-Namespace Secret Reading",
      },
      {
        type: "paragraph",
        text: "With a get secrets permission, the read may not stop at one namespace:",
      },
      {
        type: "code",
        language: "bash",
        code: "kubectl get secrets --all-namespaces\nkubectl get secret {name} -n {namespace} -o jsonpath='{.data}'\necho {value} | base64 -d",
      },
      {
        type: "paragraph",
        text: "If the first command works, you can reach secrets in every namespace. Kubernetes secrets commonly hold database passwords, TLS certificates, API keys, cloud credentials, and registry credentials. The second command returns the values base64-encoded, and the third decodes them.",
      },
      {
        type: "paragraph",
        text: "In an ML cluster the split is predictable: the training namespace holds secrets for the data sources, the serving namespace holds secrets for the model registry, and the monitoring namespace holds secrets for the logging services. Cross-namespace access means reading all three at once.",
      },
      {
        type: "heading",
        level: 2,
        text: "Identity Chaining: From a Weak Token to a Strong One",
      },
      {
        type: "paragraph",
        text: "This is the same concept as IAM role chaining in AWS, expressed in Kubernetes. The chain runs like this:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "You hold a token for a read-only service account — it can read pods and services, nothing more.",
          "Read the pod specs. Find a pod running under a different service account — a controller pod, for instance. The pod spec reveals the service account name.",
          "Locate that controller's token. With get secrets you can read it directly; without it, look in the pod filesystem if you have exec access.",
          "The controller token carries create pods. Create a new pod with a privileged security context and take broader access.",
        ],
      },
      {
        type: "paragraph",
        text: "The result is a chain: read-only service account → stolen controller token → privileged pod → broader access. Each step is only possible because the step before it was over-permissioned.",
      },
      {
        type: "heading",
        level: 2,
        text: "RBAC Gap Analysis: Intent vs Implementation",
      },
      {
        type: "paragraph",
        text: "The administrator says: the training pods only read data. The actual RBAC says: the training service account holds get, list, and watch on * resources. That is a large gap between intent and implementation — and the gap is the finding.",
      },
      {
        type: "paragraph",
        text: "The assessment method is to compare each service account's stated purpose with its actual permissions, and record every divergence. Start with the bindings, because they are where privilege quietly concentrates:",
      },
      {
        type: "code",
        language: "bash",
        code: "kubectl get clusterrolebindings -o json | jq '.items[] | {name: .metadata.name, role: .roleRef.name, subjects: .subjects}'",
      },
      {
        type: "paragraph",
        text: "This lists every ClusterRoleBinding with its subjects. Search the output for service accounts from ML namespaces bound to cluster-admin or to other broad ClusterRoles — those are the entries that turn a namespace-local workload into a cluster-wide exposure.",
      },
    ],
  },
  {
    number: 55,
    id: "multi-container-pod-exploitation",
    part: "Kubernetes ML Platform Attacks",
    title: "Multi-Container Pod Exploitation",
    summary:
      "Every extra container in a pod is extra attack surface: sidecars that share the network namespace and can observe or alter inference traffic, init container artifacts left behind in shared volumes, and how live inference data becomes readable from inside the same pod.",
    blocks: [
      {
        type: "paragraph",
        text: "A Kubernetes pod can hold more than one container. ML pods commonly add sidecars for logging and monitoring, and init containers for setup. Each additional container is additional attack surface — and in the AI case, the interesting one is data.",
      },
      {
        type: "heading",
        level: 2,
        text: "Sidecar Abuse",
      },
      {
        type: "paragraph",
        text: "A sidecar container shares the same network namespace as the main container. That means it can listen on the same ports, shares localhost, and can intercept traffic between the main container and the services it talks to.",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Inference data interception",
            definition:
              "The inference container receives requests and returns predictions. A sidecar (a logging proxy, for example) that captures those requests sees all of the input data — user queries, uploaded documents, PII.",
          },
          {
            term: "Request queue reading",
            definition:
              "Some ML pods use a shared request queue, file-based or in shared memory. The sidecar can read that queue and see every pending request, sensitive data included.",
          },
          {
            term: "From sidecar to data manipulation",
            definition:
              "If the sidecar has write access to a shared volume, it can do more than read. A sidecar that edits model responses before they reach the user is real-time data manipulation.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Init Container Artifacts",
      },
      {
        type: "paragraph",
        text: "Init containers run before the main container and prepare the environment: downloading models from a registry, fetching credentials from a secrets manager, running database migrations.",
      },
      {
        type: "paragraph",
        text: "The problem is what they leave behind — credentials in temporary files, tokens on shared volumes, configuration files holding sensitive data. From the main container, the shared volumes are readable:",
      },
      {
        type: "code",
        language: "bash",
        code: "# mount points to inspect\n/tmp/  /shared/  /init-data/   # any shared mounted volume\n\n# filenames worth hunting\n.env  credentials  token  *.key  *.pem  kubeconfig",
      },
      {
        type: "callout",
        title: "Seen in a real assessment",
        text: "An init container pulled a model from S3 and left the AWS credentials sitting in /tmp/aws_credentials. The main container could read them — an infrastructure credential exposure created entirely by an implementation detail of the setup step.",
      },
      {
        type: "heading",
        level: 2,
        text: "Intercepting Live Inference Data",
      },
      {
        type: "paragraph",
        text: "With access to a pod that runs an inference service, the traffic and system calls are observable from inside the pod:",
      },
      {
        type: "code",
        language: "bash",
        code: "tcpdump -i lo -w capture.pcap",
      },
      {
        type: "paragraph",
        text: "Capturing on the loopback interface records the traffic between containers in the same pod — user queries, model responses, tool calls, and any credentials moving between them.",
      },
      {
        type: "callout",
        title: "How to phrase the finding",
        text: "\"Inference data can be intercepted by any container within the same pod, including logging sidecars and monitoring agents.\" The control is pod composition and network policy; the point to make is that the tenant boundary is the pod, not the container.",
      },
    ],
  },
  {
    number: 56,
    id: "container-escape-and-gpu-attacks",
    part: "Kubernetes ML Platform Attacks",
    title: "Container Escape & GPU Attacks",
    summary:
      "The deepest layer of Kubernetes exploitation: why GPU isolation lags behind CPU isolation, the ENV-in-Dockerfile class of NVIDIA Container Toolkit flaws, TOCTOU checks in GPU wrapper scripts, hardware-level isolation with MIG and SR-IOV, and privileged pods that need no exploit at all.",
    blocks: [
      {
        type: "paragraph",
        text: "This is the last lesson in infrastructure exploitation. The objective is to leave the container and reach the host — or to abuse the GPU layer that ML workloads depend on.",
      },
      {
        type: "heading",
        level: 2,
        text: "GPU Isolation: The Core Problem",
      },
      {
        type: "paragraph",
        text: "CPU isolation in Kubernetes is mature: cgroups and namespaces, enforced at the kernel level, refined over years. GPU isolation is much newer. The NVIDIA Container Toolkit handles GPU access, but it is a userspace wrapper, not kernel-level isolation — and that difference is significant.",
      },
      {
        type: "paragraph",
        text: "The practical implication: GPU isolation can be crossed more easily than CPU isolation, and ML pods usually have GPU access, so they carry that extra attack surface by default.",
      },
      {
        type: "callout",
        title: "The blind spot in most assessments",
        text: "Findings here depend on the isolation mode actually in use, so the first question is not \"can I escape\" but \"what is enforcing the boundary.\" Answering that requires asking the platform team — the workload manifests alone will not tell you.",
      },
      {
        type: "heading",
        level: 2,
        text: "CVE-2025-23266: LD_PRELOAD via ENV in the Dockerfile",
      },
      {
        type: "paragraph",
        text: "A real vulnerability in the NVIDIA Container Toolkit. The mechanism: the ENV directive in a Dockerfile is passed through to the container runtime. An image that sets ENV LD_PRELOAD=/path/to/library.so causes that shared library to load into every process in the container — including the NVIDIA runtime processes, which run with elevated privileges on the host.",
      },
      {
        type: "paragraph",
        text: "The result is host code execution from inside a container: a container escape, achieved without a kernel bug. The fix shipped as a patch to the toolkit; the durable lesson is that any build-time variable that reaches a privileged runtime process is an escape primitive. When assessing an ML platform, check the toolkit version and whether images can still set LD_PRELOAD.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bypassing Wrapper Script Security Checks",
      },
      {
        type: "paragraph",
        text: "The NVIDIA Container Toolkit uses wrapper scripts to run security checks before granting a container GPU access. Those checks inspect device paths, environment variables, and volume mounts.",
      },
      {
        type: "paragraph",
        text: "The weakness is in when the check happens. Some checks run against the container configuration only, not against the runtime state — so a change made after the check has run passes through unexamined. That is a TOCTOU (time-of-check, time-of-use) condition: the state is validated at one moment and used at another, and the gap between them is editable.",
      },
      {
        type: "heading",
        level: 2,
        text: "MIG and SR-IOV: Hardware-Level Isolation",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "NVIDIA MIG (Multi-Instance GPU)",
            definition:
              "Partitions one GPU into several isolated instances, each with its own memory and compute. This is hardware-level isolation, and considerably harder to cross than software isolation.",
          },
          {
            term: "SR-IOV (Single Root I/O Virtualization)",
            definition:
              "Creates virtual GPU devices, each isolated in hardware.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "In an assessment, establish which mode is in use and treat it as the finding's severity basis:",
      },
      {
        type: "table",
        headers: ["GPU isolation mode", "Assessment position"],
        rows: [
          ["Software-only (NVIDIA Container Toolkit)", "Vulnerable — this is a finding."],
          ["MIG or SR-IOV", "Stronger, but the configuration still needs testing."],
          ["None (GPU shared between pods, no isolation)", "Critical — one pod can read another pod's GPU memory."],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Privileged Containers: The Easiest Route",
      },
      {
        type: "paragraph",
        text: "Sometimes no GPU exploit is needed, because the container is already privileged:",
      },
      {
        type: "code",
        language: "bash",
        code: "kubectl get pod {name} -o json | jq '.spec.containers[].securityContext'",
      },
      {
        type: "paragraph",
        text: "If privileged: true appears, the container has full access to the host — no exploit required, because the host filesystem can simply be mounted and read. ML pods are sometimes configured this way to obtain GPU access, which is a misconfiguration: GPU access can be granted without privileged mode.",
      },
      {
        type: "callout",
        title: "How this appears in the report",
        text: "A privileged ML pod is a Critical finding in its own right — host access, no exploit chain needed. Pair it with the remediation that removes the business objection: GPU access does not require privileged mode, so the fix does not cost the platform team anything.",
      },
    ],
  },
];
