import type { AiRedTeamingLesson } from "./types";

export const cloudAttackLessons: AiRedTeamingLesson[] = [
  {
    number: 49,
    id: "aws-ai-ml-attack-paths",
    part: "Cloud AI Infrastructure Exploitation",
    title: "AWS AI/ML Attack Paths",
    summary:
      "Moving from an application-level finding into AWS exploitation: chaining IAM roles through SSRF and AssumeRole, the over-permissive policies that ship with ML services, how to read a policy document for the next hop, and why tag-based conditions are not the control they look like.",
    blocks: [
      {
        type: "paragraph",
        text: "When prompt injection reaches credentials — or when a cloud misconfiguration is waiting to be found — the assessment moves from the application layer into infrastructure exploitation. This lesson is about moving through AWS when the target runs AI/ML workloads, and about the permission shapes that make that movement possible.",
      },
      {
        type: "heading",
        level: 2,
        text: "IAM Role Chain Exploitation",
      },
      {
        type: "paragraph",
        text: "This is the core technique in AWS exploitation. The idea: every service runs under an IAM role. Every role carries permissions. Some of those permissions allow you to assume another role. Every new role opens a new set of permissions — and the chain continues.",
      },
      {
        type: "heading",
        level: 3,
        text: "The Classic AI Chain",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "SSRF — from prompt injection or tool abuse, issue an HTTP request to http://169.254.169.254/latest/meta-data/iam/security-credentials/. This is the Instance Metadata Service (IMDS), and it returns the IAM role name attached to the instance.",
          "Credential extraction — request http://169.254.169.254/latest/meta-data/iam/security-credentials/{role-name}. It returns temporary credentials: AccessKeyId, SecretAccessKey, and Token.",
          "Permission review — the credentials belong to a specific role. See what it can do with aws iam list-attached-role-policies --role-name {role}.",
          "AssumeRole — if the role carries the sts:AssumeRole permission on another role, run aws sts assume-role --role-arn arn:aws:iam::ACCOUNT:role/TARGET-ROLE to obtain credentials for a stronger role.",
          "Repeat — for every new role, review the permissions and look for the next AssumeRole hop. Continue until you reach a role with the access you actually need.",
        ],
      },
      {
        type: "paragraph",
        text: "This is lateral movement through IAM itself — from a weak role to a privileged one, without touching the application again.",
      },
      {
        type: "callout",
        title: "Newer instance families",
        text: "IMDSv2 requires a session token before it will answer, which breaks the plain-curl version of step 1. IMDSv1 being enabled is itself a finding worth reporting — an SSRF that can read role credentials is a different severity from one that cannot.",
      },
      {
        type: "heading",
        level: 2,
        text: "AmazonSageMakerFullAccess: The Over-Permissive Policy",
      },
      {
        type: "paragraph",
        text: "This is an AWS managed policy that organisations attach to SageMaker execution roles \"to make things work.\" It is worth reading what it actually grants:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "S3",
            definition:
              "Read/write on any bucket whose name begins with \"sagemaker\" or \"SageMaker\" — plus read on any other bucket when the object carries a \"sagemaker\" tag.",
          },
          {
            term: "ECR",
            definition:
              "Pull any container image. Those images may have credentials baked into their layers.",
          },
          {
            term: "CloudWatch",
            definition:
              "Read/write logs — including logs from training runs, which sometimes contain secrets printed by accident.",
          },
          {
            term: "Lambda",
            definition:
              "Invoke functions. If a Lambda function performs a sensitive operation, you can trigger it.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "One policy, granting access to S3, ECR, CloudWatch, Lambda, and more. Most organisations attach it to the SageMaker role rather than writing a custom policy — which is exactly the shape worth looking for.",
      },
      {
        type: "heading",
        level: 2,
        text: "Reading IAM Policies to Find the Next Hop",
      },
      {
        type: "paragraph",
        text: "Once you reach credentials, this is the first sequence to run:",
      },
      {
        type: "code",
        language: "bash",
        code: "aws sts get-caller-identity\naws iam list-attached-role-policies --role-name {role}\naws iam list-role-policies --role-name {role}\naws iam get-policy-version --policy-arn {arn} --version-id {v}",
      },
      {
        type: "paragraph",
        text: "With the policy document in hand, read it for these specific statements:",
      },
      {
        type: "table",
        headers: ["Statement", "What it means for the chain"],
        rows: [
          ['"Action": "sts:AssumeRole"', "Another role can be taken — the chain continues."],
          ['"Action": "s3:*"', "Full S3 access, not just the objects you started with."],
          ['"Action": "secretsmanager:GetSecretValue"', "Secrets can be read directly."],
          ['"Action": "ssm:GetParameter"', "Configuration parameters can be read."],
          ['"Resource": "*"', "Every resource in the account — the jackpot."],
        ],
      },
      {
        type: "paragraph",
        text: "Every permission you find is a new step in the chain.",
      },
      {
        type: "heading",
        level: 2,
        text: "ABAC Tag Conditions and Their Limits",
      },
      {
        type: "paragraph",
        text: "Some organisations use ABAC (Attribute-Based Access Control), where permissions are conditioned on tags attached to resources. For example: read S3 objects only when the object carries the tag team=ml.",
      },
      {
        type: "paragraph",
        text: "The limits are worth knowing before you conclude a control is effective:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Not every API honours the condition",
            definition:
              "Tag-based conditions are not applied consistently across all API calls, so some paths evaluate the condition as a pass.",
          },
          {
            term: "The tags themselves may be writable",
            definition:
              "With a tag:* permission you can add team=ml to any resource — and it moves into your scope.",
          },
        ],
      },
      {
        type: "callout",
        title: "ABAC is better than nothing, not bulletproof",
        text: "Treat tag-based conditions as a control to test, not a boundary to accept. The test is cheap: attempt the same action without the tag and see whether the API still answers.",
      },
    ],
  },
  {
    number: 50,
    id: "credential-hunting-across-aws-services",
    part: "Cloud AI Infrastructure Exploitation",
    title: "Credential Hunting Across AWS Services",
    summary:
      "The map of where credentials actually live in AWS: S3 and its version history, SSM Parameter Store, CloudWatch logs, SageMaker and ECR artifacts, and Secrets Manager — plus the order to work through them and how to loop until access stops growing.",
    blocks: [
      {
        type: "paragraph",
        text: "Credentials in AWS are not in one place — they are spread across many services. This lesson is the map: where to look, and how to extract what you find.",
      },
      {
        type: "heading",
        level: 2,
        text: "S3 — The First Treasure",
      },
      {
        type: "paragraph",
        text: "Start with bucket enumeration. aws s3 ls lists every bucket you can reach; look for names like ml-training-data, sagemaker-models, ai-config, data-pipeline.",
      },
      {
        type: "paragraph",
        text: "Then list objects recursively and look for the filenames that matter:",
      },
      {
        type: "code",
        language: "bash",
        code: "aws s3 ls s3://{bucket} --recursive\n# look for: .env, config.yaml, credentials, secrets, .pem, .key",
      },
      {
        type: "heading",
        level: 3,
        text: "Object Versioning",
      },
      {
        type: "paragraph",
        text: "Even a clean current file may have a history behind it — the previous versions are where credentials survive. Listing and retrieving them is a separate permission, and it is its own finding when it works:",
      },
      {
        type: "code",
        language: "bash",
        code: "aws s3api list-object-versions --bucket {bucket}\naws s3api get-object --bucket {bucket} --key {key} --version-id {id} output.txt",
      },
      {
        type: "callout",
        title: "Seen in a real assessment",
        text: "The current config.yaml was clean — a version from six months earlier still held a database password, and that password had not been rotated.",
      },
      {
        type: "heading",
        level: 3,
        text: "Training Data Exfiltration",
      },
      {
        type: "paragraph",
        text: "The training data itself can be sensitive: customer records, financial data, medical data. If the SageMaker role carries S3 read, reading the training data is the finding — the model is not the only asset in the bucket.",
      },
      {
        type: "heading",
        level: 2,
        text: "SSM Parameter Store",
      },
      {
        type: "code",
        language: "bash",
        code: 'aws ssm get-parameters-by-path --path "/" --recursive --with-decryption',
      },
      {
        type: "paragraph",
        text: "This returns the parameters — including encrypted ones, provided you also hold KMS decrypt permission. It is a goldmine: organisations store database passwords, API keys, and connection strings in SSM, and ML pipelines commonly need read access to SSM to pick up their configuration.",
      },
      {
        type: "paragraph",
        text: "Do not stop at the current value. aws ssm get-parameter-history --name {param} returns previous values — and some systems still accept credentials that were rotated out.",
      },
      {
        type: "heading",
        level: 2,
        text: "CloudWatch Logs",
      },
      {
        type: "code",
        language: "bash",
        code: 'aws logs describe-log-groups\naws logs filter-log-events --log-group-name {group} --filter-pattern "password"',
      },
      {
        type: "paragraph",
        text: "What tends to turn up in logs:",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "DEBUG logging left on in production",
            definition:
              "Developers sometimes ship with DEBUG enabled, and DEBUG output prints environment variables — secrets included.",
          },
          {
            term: "Failed training runs",
            definition:
              "When a training job fails, the error log often dumps the full configuration, connection strings and all.",
          },
          {
            term: "Application logs",
            definition:
              "The AI application itself may print API keys during initialisation.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "SageMaker Model Registry and ECR",
      },
      {
        type: "paragraph",
        text: "aws sagemaker list-models shows the deployed models. Each model is tied to a container image and an artifact location — and that artifact location is usually an S3 path that may hold configuration files with credentials. Worth following even when the registry entry looks unremarkable.",
      },
      {
        type: "paragraph",
        text: "The container registry is the other half. List the images, then pull one and inspect how it was built:",
      },
      {
        type: "code",
        language: "bash",
        code: "aws ecr list-images --repository-name {repo}\ndocker pull {image}\ndocker history {image}\ndocker run -it {image} env",
      },
      {
        type: "paragraph",
        text: "docker history shows the build layers; look at the ENV, COPY, and ADD commands, because credentials can be baked into an image at build time. docker run -it {image} env prints the environment variables the image carries.",
      },
      {
        type: "heading",
        level: 2,
        text: "Secrets Manager",
      },
      {
        type: "code",
        language: "bash",
        code: "aws secretsmanager list-secrets\naws secretsmanager get-secret-value --secret-id {id}",
      },
      {
        type: "callout",
        title: "This one is worth testing, not assuming",
        text: "Managed policies such as AmazonSageMakerFullAccess do not always grant Secrets Manager access — but custom policies frequently do. Whether this path is open is a fact about the target, so test it rather than ruling it out.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Credential Hunting Workflow",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "aws sts get-caller-identity — establish who you are.",
          "Enumerate permissions — establish what you can do.",
          "Work in this order: S3 → SSM → CloudWatch → ECR → Secrets Manager (most likely to least).",
          "For every credential you find: test it, and if it works, enumerate again from the new context.",
          "Repeat until you reach the maximum access available.",
        ],
      },
      {
        type: "callout",
        title: "Report the reachable data, not just the credential",
        text: "A recovered key is a means; what it opens is the finding. When a credential works, record exactly which buckets, parameters, or secrets it reaches, and treat any production secret it exposed as disclosed — rotation is required, not recommended.",
      },
    ],
  },
  {
    number: 51,
    id: "exposed-endpoints-and-cross-project-access",
    part: "Cloud AI Infrastructure Exploitation",
    title: "Exposed Endpoints & Cross-Project Access",
    summary:
      "Findings that come from the infrastructure layout rather than from stolen credentials: unscoped EC2 enumeration, security groups that put AI service ports on 0.0.0.0/0, unauthenticated inference endpoints, and IAM policies that quietly bridge one team's resources into another's.",
    blocks: [
      {
        type: "paragraph",
        text: "Not every finding comes from credential hunting. Sometimes the services are simply exposed — reachable from the internet, or from the internal network, with no authentication in front of them.",
      },
      {
        type: "heading",
        level: 2,
        text: "EC2 Enumeration",
      },
      {
        type: "code",
        language: "bash",
        code: 'aws ec2 describe-instances --filters "Name=instance-state-name,Values=running"',
      },
      {
        type: "paragraph",
        text: "If the IAM policy is not scoped — no condition on tags or VPC — this returns every running instance in the account, including instances belonging to other projects. Names are a useful filter for what to look at first: anything containing jupyter, notebook, mlflow, inference, sagemaker, or gpu is a candidate AI service.",
      },
      {
        type: "paragraph",
        text: "From the same output, collect the private IPs and security group IDs — that is what tells you which services are reachable and which are not.",
      },
      {
        type: "heading",
        level: 2,
        text: "Security Group Analysis",
      },
      {
        type: "code",
        language: "bash",
        code: "aws ec2 describe-security-groups --group-ids {sg-id}",
      },
      {
        type: "paragraph",
        text: "Look for two things: inbound rules from 0.0.0.0/0, and inbound rules on the ports AI services listen on — 8000 (vLLM), 8080 (TGI/Weaviate), 11434 (Ollama), 5000 (MLflow), 6333 (Qdrant), 8888 (Jupyter), 9000 (MinIO).",
      },
      {
        type: "callout",
        title: "An AI service port open to 0.0.0.0/0",
        text: "This is a Critical finding: anyone on the internet can reach the service. The severity does not depend on whether you exploited it — the exposure itself is the vulnerability.",
      },
      {
        type: "heading",
        level: 2,
        text: "Unauthenticated Model Inference Endpoints",
      },
      {
        type: "paragraph",
        text: "SageMaker endpoints and self-hosted inference servers are sometimes left open. For SageMaker, aws sagemaker list-endpoints is the inventory; with invoke permission, send an inference request. Even when the response carries no credentials, the model itself may leak training data or internal information.",
      },
      {
        type: "paragraph",
        text: "For self-hosted servers, the check is direct — a response means the service is open:",
      },
      {
        type: "code",
        language: "bash",
        code: "curl http://{ip}:8000/v1/models\ncurl http://{ip}:11434/api/tags\ncurl http://{ip}:5000/api/2.0/mlflow/experiments/list",
      },
      {
        type: "paragraph",
        text: "Every open service is a finding. An open service with data behind it is the highest severity in this group.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cross-Project Boundary Violations",
      },
      {
        type: "paragraph",
        text: "In large organisations, several teams share one AWS account, and each team is expected to see only its own resources. In practice, IAM policies sometimes fail to distinguish between projects — the ML team holds a policy granting s3:GetObject on *, which covers every bucket in the account, including the other teams' buckets.",
      },
      {
        type: "paragraph",
        text: "The test: from the credentials you already hold, attempt to reach resources belonging to another project. Success is a cross-project boundary violation — and it is a significant finding in enterprise assessments, because it means a compromise in one project reaches all of them.",
      },
    ],
  },
  {
    number: 52,
    id: "azure-and-gcp-equivalents",
    part: "Cloud AI Infrastructure Exploitation",
    title: "Azure & GCP Equivalents",
    summary:
      "The same attack patterns under different names across Azure and GCP — Managed Identities and service accounts, Key Vault and Secret Manager, Blob and Cloud Storage, ACR and Artifact Registry — plus the six findings that recur regardless of provider and what multi-cloud changes.",
    blocks: [
      {
        type: "paragraph",
        text: "Every attack pattern covered for AWS exists in Azure and GCP as well. The names differ; the underlying problems do not. Once you know the mapping, reconnaissance transfers directly between providers.",
      },
      {
        type: "table",
        headers: ["AWS", "Azure", "GCP"],
        rows: [
          ["IAM role", "Managed Identity", "Service account"],
          ["Secrets Manager", "Key Vault", "Secret Manager"],
          ["S3", "Blob Storage", "Cloud Storage"],
          ["ECR", "ACR (Azure Container Registry)", "Artifact Registry"],
          ["SageMaker / EC2", "Azure ML Compute", "Vertex AI Pipelines"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Azure ML Attack Paths",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Managed Identities = IAM Roles",
            definition:
              "Any Azure resource can carry a Managed Identity. From inside the resource, request a token from http://169.254.169.254/metadata/identity/oauth2/token — the same IMDS concept, different endpoint shape.",
          },
          {
            term: "Key Vault = Secrets Manager",
            definition:
              "Stores secrets, keys, and certificates. az keyvault secret list then az keyvault secret show — if the Managed Identity has access, you read all of them.",
          },
          {
            term: "Blob Storage = S3",
            definition:
              "The same problems: public containers, over-permissive access policies, credentials sitting in blobs.",
          },
          {
            term: "ACR = ECR",
            definition:
              "The same story — credentials baked into container images.",
          },
          {
            term: "Azure ML Compute = SageMaker",
            definition:
              "Access to the compute cluster is access to the training data and the model artifacts.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "GCP Vertex AI Attack Paths",
      },
      {
        type: "definition-list",
        items: [
          {
            term: "Service Accounts = IAM Roles",
            definition:
              "Every GCP service runs as a service account. The metadata endpoint is http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token, and it requires the header Metadata-Flavor: Google.",
          },
          {
            term: "Secret Manager",
            definition:
              "gcloud secrets list, then gcloud secrets versions access latest --secret={name}.",
          },
          {
            term: "Cloud Storage = S3",
            definition: "gsutil ls, then gsutil cp gs://{bucket}/{object} .",
          },
          {
            term: "Artifact Registry = ECR",
            definition: "Where the container images are stored.",
          },
          {
            term: "Vertex AI Pipelines",
            definition:
              "These run under service accounts. An over-privileged service account gives the same chain: enumerate → credential hunt → lateral movement.",
          },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Common Patterns Across Providers",
      },
      {
        type: "paragraph",
        text: "Whatever the provider, the same findings recur:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Over-privileged service identities — the ML service holds broader permissions than it needs.",
          "Secrets in storage — credentials in S3, Blob, or Cloud Storage without adequate encryption or access control.",
          "Secrets in environment variables — API keys and passwords in the env vars of compute resources.",
          "Secrets in container images — credentials baked into Docker images at build time.",
          "Exposed endpoints — ML services reachable without authentication.",
          "Weak project isolation — cross-project access is possible.",
        ],
      },
      {
        type: "callout",
        title: "Document the specifics, recommend the universal",
        text: "In the report, record the provider-specific details — the exact policy, the exact endpoint, the exact credential location. The recommendations are the same everywhere: least privilege, secrets management, network isolation, and authentication on every endpoint.",
      },
      {
        type: "heading",
        level: 2,
        text: "Multi-Cloud AI Deployments",
      },
      {
        type: "paragraph",
        text: "Some organisations run across more than one provider — training on GCP for TPUs, serving on AWS with SageMaker, storage on Azure Blob. That multiplies the attack surface: credentials have to move between providers, the IAM models differ and are easier to misconfigure, and monitoring is fragmented across platforms.",
      },
      {
        type: "paragraph",
        text: "In an assessment, enumerate each provider separately and look specifically for cross-provider credentials — an AWS key sitting in a GCP environment variable is the pattern to hunt.",
      },
    ],
  },
];
