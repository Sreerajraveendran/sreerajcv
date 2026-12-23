export interface ArchNode {
  id: string
  label: string
  sublabel: string
  sublabel2?: string
  x: number
  y: number
  w?: number
  h?: number
  tier: 'edge' | 'compute' | 'data' | 'ops' | 'external'
}

export interface ArchGroup {
  id: string
  label: string
  x: number
  y: number
  w: number
  h: number
  tone?: 'vpc' | 'public' | 'private'
}

export interface ArchEdge {
  from: string
  to: string
  label?: string
  animated?: boolean
  dashed?: boolean
  fromSide?: 'top' | 'right' | 'bottom' | 'left'
  toSide?: 'top' | 'right' | 'bottom' | 'left'
  /** Explicit SVG path, for routes the automatic curve cannot draw cleanly */
  path?: string
  labelX?: number
  labelY?: number
}

export interface ProjectMetric {
  label: string
  value: string
  detail: string
}

export interface IncidentEntry {
  problem: string
  fix: string
}

export interface Project {
  id: 'seniorops' | 'nurseconnect' | 'pharmacore'
  code: string
  name: string
  tagline: string
  environment: string
  liveUrl: string
  liveLabel: string
  liveNote?: string
  repoUrl: string
  period: string
  featuredSpan: 'wide' | 'split'
  summary: string
  stack: string[]
  metrics: ProjectMetric[]
  highlights: {
    category: string
    items: string[]
  }[]
  securityPosture: string[]
  incidents: IncidentEntry[]
  diagram: {
    viewBox: string
    groups?: ArchGroup[]
    nodes: ArchNode[]
    edges: ArchEdge[]
    caption: string
  }
  resumeBullets: string[]
}

export const PROFILE = {
  name: 'Sreeraj R',
  role: 'DevOps & Cloud Engineer',
  headline: 'I build secure cloud platforms and automate how they ship.',
  subheadline:
    'Hands-on with AWS, Docker, Kubernetes, Terraform, Ansible, and Argo CD across three self-built platforms, covering private networking, keyless CI/CD, GitOps, autoscaling, monitoring, and cost control. Backed by professional QA automation experience at Vital Sync (UAE, Remote), so automated testing is part of how I deliver.',
  location: 'India (Remote — UAE)',
  availability: 'Open to DevOps, Cloud & Platform roles',
  email: 'sreerajrvayala@gmail.com',
  phone: '+91 8593930749',
  phoneHref: 'tel:+918593930749',
  github: 'https://github.com/Sreerajraveendran',
  githubHandle: 'github.com/Sreerajraveendran',
  linkedin: 'https://www.linkedin.com/in/sreeraj-r-3a68591b7',
  linkedinHandle: 'linkedin.com/in/sreeraj-r-3a68591b7',
  portfolio: 'https://sreerajraveendran.github.io/sreerajcv/',
  portfolioHandle: 'sreerajraveendran.github.io/sreerajcv',
  experience: [
    {
      role: 'Quality Assurance Automation Engineer',
      company: 'Vital Sync · UAE (Remote)',
      duration: 'Present',
      focus: 'Test automation, performance testing & CI gates across healthcare systems and AI agents (voice & chat)',
      points: [
        'Build and maintain automated end-to-end test suites using Playwright and Selenium for healthcare systems and AI agents (voice and chat agents).',
        'Run performance and load testing with k6 to validate reliability and responsiveness under concurrent usage.',
        'Author and execute automated CI test workflows in GitHub Actions and Azure DevOps for repeatable release validation.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'University of Kerala',
      period: '2023 – 2025',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Mahatma Gandhi University',
      period: '2020 – 2023',
    },
  ],
}

export const SKILLS_MATRIX = [
  {
    domain: 'Cloud & Networking',
    items: [
      'AWS (VPC, ECS Fargate, EC2, ALB, RDS, ElastiCache)',
      'CloudFront + S3 (OAC)',
      'Route 53 & ACM',
      'NAT Gateway, NAT Instance & SG Chaining',
      'Tailscale Funnel & Cloudflare Workers',
    ],
  },
  {
    domain: 'IaC & Configuration',
    items: [
      'Terraform (Modules, Multi-Stack State, Imports)',
      'Ansible over AWS SSM Session Manager',
      'Kustomize (Base + Overlays)',
      'S3 Native State Locking (use_lockfile)',
      'EventBridge Scheduling & Automation',
    ],
  },
  {
    domain: 'Containers & GitOps',
    items: [
      'Docker, Docker Compose & Multi-Stage Hardened Builds',
      'Kubernetes (kind, StatefulSets, HPA)',
      'Argo CD (Core Mode, Self-Heal, Prune)',
      'nginx Unprivileged Reverse Proxy',
      'GHCR & Amazon ECR (Immutable Tags)',
    ],
  },
  {
    domain: 'CI/CD & Observability',
    items: [
      'GitHub Actions (OIDC) & Azure DevOps',
      'Prometheus (AMP), ADOT, Grafana Cloud & Alertmanager',
      'CloudWatch Alarms, Logs & SNS Alerts',
      'Playwright, Selenium, k6 & pytest Automation',
      'Grype, Checkov, TFLint, Gitleaks, pip-audit',
    ],
  },
  {
    domain: 'Security & Systems',
    items: [
      'IAM Least Privilege & GitHub OIDC Trust Policies',
      'AWS SSM Parameter Store & Secrets Manager',
      'IMDSv2, Zero-SSH Administration',
      'PostgreSQL 17, MongoDB 8, Redis/Valkey, RabbitMQ, SeaweedFS',
      'Linux, PowerShell, Bash, Python (FastAPI), Node.js',
    ],
  },
]

export const PROJECTS: Project[] = [
  {
    id: 'seniorops',
    code: 'SYS-01',
    name: 'SeniorOps AI',
    tagline: 'AWS ECS Fargate platform for a tool-calling DevOps/SRE assistant running in private subnets behind CloudFront.',
    environment: 'AWS us-east-1 · ECS Fargate · Terraform',
    liveUrl: 'https://seniorops.online',
    liveLabel: 'seniorops.online',
    liveNote: 'Page is always on. The API runs Mon–Fri, 08:00–20:00 IST to control cost, so sign-in and chat are unavailable outside those hours.',
    repoUrl: 'https://github.com/Sreerajraveendran/seniorops-ai',
    period: 'Dec 2026',
    featuredSpan: 'wide',
    summary:
      'Production-style single-environment AWS platform hosting a streaming FastAPI SRE assistant. Entire stack is codified across ~100 Terraform resources with ECS Fargate running in private subnets (private IP only, NAT gateway egress), deployed via keyless GitHub OIDC pipelines by immutable image digest, and monitored with ADOT + Amazon Managed Prometheus + Grafana Cloud.',
    stack: [
      'AWS ECS Fargate',
      'Terraform',
      'Route 53 + CloudFront',
      'NAT Gateway + EIP',
      'RDS PostgreSQL 17',
      'ElastiCache Valkey 8',
      'GitHub Actions (OIDC)',
      'ADOT + AMP + Grafana',
    ],
    metrics: [
      { label: 'Terraform Resources', value: '~100', detail: '13 .tf files · S3 lockfile state' },
      { label: 'CI/CD Workflows', value: '7', detail: 'CI, CD, deploy, TF ×2, scale, eval' },
      { label: 'Checkov Security', value: '230 pass', detail: '25 documented trade-offs' },
      { label: 'Automated Tests', value: '89', detail: '84% cov · 30 LLM eval scenarios' },
    ],
    highlights: [
      {
        category: 'Architecture & Delivery',
        items: [
          'Browser hits seniorops.online via Route 53 alias to CloudFront (TLS 1.2+), which serves "/" from a private S3 page bucket (CloudFront-only OAC) and forwards /v1/* and /readyz over HTTPS with a secret X-Origin-Verify header to origin.seniorops.online (Route 53 → ALB).',
          'ALB sits in public subnets accepting CloudFront traffic only and routes port 8000 to ECS Fargate tasks in private subnets (private IP only). Outbound traffic to Groq, Google, the ECR API, Secrets Manager, Prometheus, and Logs flows through a NAT gateway + Elastic IP, while S3 traffic (uploads and image layers) takes a free gateway endpoint.',
          'Every GitHub Actions workflow that touches AWS (5 of 7) authenticates via OIDC pinned to immutable repository owner/repo IDs — zero long-lived AWS keys in GitHub.',
          'Rolling ECS Fargate deploys run alembic upgrade head as a one-off task first, verify /readyz, and wait for final rollout state with circuit-breaker rollback enabled.',
        ],
      },
      {
        category: 'Observability & Alerting',
        items: [
          'ADOT sidecar scrapes private localhost:8000/metrics every 15s and remote-writes via NAT egress to Amazon Managed Prometheus; /metrics is never publicly exposed.',
          '11-panel Grafana Cloud dashboard fed by a read-only IAM reader scoped to one workspace, plus Alertmanager -> SNS email alerts for error-budget burn and latency.',
        ],
      },
      {
        category: 'Quality & Security Gates',
        items: [
          '89 automated tests at 84% coverage (cross-user isolation, quotas, uploads, streaming) plus a 30-scenario LLM evaluation and red-team safety suite.',
          'Container runs non-root with a read-only root filesystem, all Linux capabilities dropped, and build-time Debian security patches.',
          'Automated CI scanners: gitleaks, pip-audit, grype (fails on high CVEs), tflint, and checkov.',
        ],
      },
    ],
    securityPosture: [
      'One-way SG chain: CloudFront IP list -> ALB (443, public) -> ECS (8000, private) -> RDS (5432) / Valkey (6379)',
      'ECS tasks hold private IPs only; internet egress via NAT gateway + Elastic IP, S3 via gateway endpoint',
      'Port 80 closed; HTTP redirects to HTTPS at CloudFront with TLS 1.2+, OAC, and secret X-Origin-Verify header',
      'Secrets Manager injection at task startup; zero secrets in images or Git history',
      'Google OpenID Connect with PKCE, state, nonce; secret-redacted agent tool outputs',
    ],
    incidents: [
      {
        problem: 'CD pipeline falsely reported “rolled back” while ECS was still transitioning (IN_PROGRESS).',
        fix: 'Updated deployment workflow to poll until ECS reaches its final terminal rollout state.',
      },
      {
        problem: 'GitHub OIDC role assumption failed because token subject used immutable owner@id/repo@id format.',
        fix: 'Pinned IAM trust policies directly to immutable GitHub owner and repository IDs.',
      },
      {
        problem: 'Re-running CD on the same commit collided with ECR immutable image tags.',
        fix: 'Made CD check ECR and reuse the existing commit digest instead of rebuilding/pushing.',
      },
    ],
    diagram: {
      viewBox: '0 0 684 552',
      caption: 'Route 53 + CloudFront edge · private ECS, RDS & Valkey · OIDC deploys',
      groups: [
        { id: 'vpc', label: 'VPC', x: 16, y: 186, w: 462, h: 262, tone: 'vpc' },
        { id: 'pub', label: 'PUBLIC SUBNETS', x: 28, y: 206, w: 438, h: 72, tone: 'public' },
        { id: 'priv', label: 'PRIVATE SUBNETS', x: 28, y: 292, w: 438, h: 144, tone: 'private' },
      ],
      nodes: [
        { id: 'user', label: 'Browser', sublabel: 'https://seniorops.online', x: 16, y: 16, w: 146, h: 44, tier: 'external' },
        { id: 'r53', label: 'Route 53', sublabel: 'Alias record', x: 194, y: 16, w: 108, h: 44, tier: 'edge' },
        { id: 'cf', label: 'CloudFront', sublabel: 'Edge · TLS 1.2+', x: 334, y: 16, w: 132, h: 44, tier: 'edge' },
        { id: 's3ui', label: 'S3 Page Bucket', sublabel: 'Private · CF only', x: 520, y: 16, w: 144, h: 44, tier: 'data' },
        { id: 'origin', label: 'Route 53 Origin', sublabel: 'origin.seniorops.online', x: 314, y: 98, w: 172, h: 44, tier: 'edge' },
        { id: 'alb', label: 'Load Balancer', sublabel: 'CloudFront only', x: 42, y: 224, w: 164, h: 44, tier: 'edge' },
        { id: 'nat', label: 'NAT Gateway', sublabel: '+ Elastic IP', x: 292, y: 224, w: 160, h: 44, tier: 'ops' },
        { id: 'egress', label: 'Internet Egress', sublabel: 'Groq · Google · ECR', sublabel2: 'Secrets · AMP · Logs', x: 512, y: 218, w: 152, h: 56, tier: 'external' },
        { id: 'ecs', label: 'ECS Task', sublabel: 'Private IP only · :8000', x: 42, y: 314, w: 164, h: 42, tier: 'compute' },
        { id: 'rds', label: 'RDS Postgres', sublabel: 'Private · SSL req', x: 42, y: 384, w: 164, h: 42, tier: 'data' },
        { id: 'valkey', label: 'Valkey Cache', sublabel: 'Private · TLS', x: 292, y: 384, w: 160, h: 42, tier: 'data' },
        { id: 'amp', label: 'Managed Prometheus', sublabel: 'ADOT · 15s scrape', x: 512, y: 310, w: 152, h: 44, tier: 'ops' },
        { id: 'alerts', label: 'SNS + Grafana', sublabel: 'Email · 11 panels', x: 512, y: 392, w: 152, h: 44, tier: 'ops' },
        { id: 'gh', label: 'GitHub Actions', sublabel: 'OIDC · CI + CD', x: 42, y: 476, w: 164, h: 44, tier: 'ops' },
        { id: 'ecr', label: 'ECR', sublabel: 'Immutable SHA tags', x: 292, y: 476, w: 160, h: 44, tier: 'ops' },
        { id: 's3up', label: 'S3 Uploads', sublabel: 'Private · versioned', x: 512, y: 476, w: 152, h: 44, tier: 'data' },
      ],
      edges: [
        { from: 'user', to: 'r53', animated: true },
        { from: 'r53', to: 'cf', animated: true },
        { from: 'cf', to: 's3ui', label: '/' },
        { from: 'cf', to: 'origin', label: '/v1/*, /readyz', animated: true, fromSide: 'bottom', toSide: 'top' },
        { from: 'origin', to: 'alb', label: 'HTTPS + X-Origin-Verify', animated: true, fromSide: 'bottom', toSide: 'top', labelX: 262, labelY: 166 },
        { from: 'alb', to: 'ecs', label: 'port 8000', animated: true, fromSide: 'bottom', toSide: 'top', labelX: 124, labelY: 285 },
        { from: 'ecs', to: 'nat', label: 'egress', dashed: true, fromSide: 'right', toSide: 'bottom', labelX: 372, labelY: 285 },
        { from: 'nat', to: 'egress', label: 'outbound', dashed: true, fromSide: 'right', toSide: 'left', labelX: 482, labelY: 232 },
        { from: 'ecs', to: 'rds', fromSide: 'bottom', toSide: 'top' },
        { from: 'ecs', to: 'valkey', fromSide: 'right', toSide: 'left' },
        { from: 'ecs', to: 's3up', label: 'S3 endpoint', path: 'M 206 348 H 494 V 498 H 512', labelX: 400, labelY: 348 },
        { from: 'egress', to: 'amp', label: 'metrics', dashed: true },
        { from: 'amp', to: 'alerts', label: 'alerts', dashed: true },
        { from: 'gh', to: 'ecr', label: 'push image' },
        { from: 'gh', to: 'ecs', label: 'deploy', path: 'M 42 498 H 34 V 335 H 42', labelX: 56, labelY: 370 },
        { from: 'gh', to: 's3ui', label: 'page upload + invalidate', path: 'M 124 520 V 537 H 675 V 38 H 664', labelX: 372, labelY: 537 },
      ],
    },
    resumeBullets: [
      'Provisioned ~100 AWS resources across 13 Terraform files (Route 53, CloudFront+OAC, public ALB with X-Origin-Verify, NAT Gateway + EIP, private-subnet ECS Fargate, private RDS PostgreSQL 17, ElastiCache Valkey 8, S3, Secrets Manager, Managed Prometheus) with S3 lockfile state.',
      'Built 7 GitHub Actions workflows with AWS access through OIDC pinned to immutable repo IDs, covering ruff, pytest (89 tests, 84% cov), gitleaks, pip-audit, grype, tflint, and checkov (230 pass), plus digest-pinned ECS deploys with Alembic migrations and circuit-breaker rollback.',
      'Instrumented ADOT -> Amazon Managed Prometheus -> Grafana Cloud (11 panels) with Alertmanager/SNS alerts while isolating ECS tasks to private IPs with internet egress through a NAT gateway and S3 traffic through a gateway endpoint.',
    ],
  },
  {
    id: 'pharmacore',
    code: 'SYS-02',
    name: 'PharmaCore',
    tagline: 'Zero-SSH AWS private-network architecture imported under Terraform and deployed with Ansible over SSM.',
    environment: 'AWS eu-north-1 · Terraform + Ansible + SSM',
    liveUrl: 'https://dhs1gznocukdn.cloudfront.net/',
    liveLabel: 'dhs1gznocukdn.cloudfront.net',
    liveNote: 'Frontend is always on. The API runs on demand to control cost, so sign-in may be unavailable between sessions.',
    repoUrl: 'https://github.com/Sreerajraveendran/Pharma',
    period: 'Dec 2026',
    featuredSpan: 'split',
    summary:
      'Production-style pharmacy management platform migrated from manual console setup to a hardened private VPC, then brought under Terraform (67 live resources imported with zero downtime, 77 now managed across 10 modules) and automated via Ansible over AWS Session Manager — no SSH keys, no public IPs on app or database, and an ephemeral ALB stack destroyed after every session.',
    stack: [
      'Terraform (10 modules)',
      'Ansible over SSM',
      'EC2 + Docker Compose',
      'RDS PostgreSQL',
      'NAT EC2 Instance',
      'CloudFront + OAC',
      'EventBridge Scheduler',
      'CloudWatch Alarms',
    ],
    metrics: [
      { label: 'Terraform Resources', value: '77', detail: '72 core + 5 ephemeral ALB' },
      { label: 'Zero-Downtime Import', value: '67', detail: '67 moved blocks · 0 recreations' },
      { label: 'Ansible SSM Deploy', value: '~80 s', detail: '0 SSH keys · 0 public app IPs' },
      { label: 'Ansible Roles', value: '4', detail: 'Idempotent · yamllint + lint' },
    ],
    highlights: [
      {
        category: 'IaC Refactor & State Separation',
        items: [
          'Split Terraform into lifetime-isolated stacks: envs/dev/core (72 permanent resources) and envs/dev/alb (5 ephemeral resources), so destroying the ALB can never affect RDS or CloudFront.',
          'Imported 67 live console-created resources using import blocks, then refactored them into 9 reusable modules using 67 moved blocks with zero downtime or replacement; a 10th module (ansible-transfer) was added later.',
          'Safety rails: prevent_destroy on RDS and CloudFront, final DB snapshot, and strict ignore_changes boundaries for CI-managed origins and AMIs.',
        ],
      },
      {
        category: 'Zero-SSH Ansible Automation',
        items: [
          'Replaced shell scripts with 4 idempotent Ansible roles (common, nat, docker, pharmacore_app) connecting via amazon.aws.aws_ssm and a 1-day-expiry S3 scratch bucket.',
          'Dynamic AWS tag-based inventory picks up replaced instances automatically with zero instance IDs hardcoded in Git.',
          'Strict ansible-lint (production profile), yamllint, and syntax gates plus fail-loud inventory validation (any_unparsed_is_failed) so silent empty deploys are impossible.',
        ],
      },
      {
        category: 'Hardening & Scheduling',
        items: [
          'Chained security groups: CloudFront prefix list -> ALB (X-Origin-Verify header) -> private App EC2 -> private RDS PostgreSQL.',
          'Self-managed t4g.micro NAT EC2 instance (source/dest check off, iptables MASQUERADE) handling outbound private-subnet egress.',
          'EventBridge Scheduler enforces a 23:30 IST nightly auto-stop on both EC2s and RDS alongside 6 CloudWatch alarms routed to SNS email.',
        ],
      },
    ],
    securityPosture: [
      'App EC2 and RDS live strictly in private subnets with zero public IP addresses',
      'No SSH keys or port 22 anywhere — IMDSv2 enforced; SSM Session Manager only',
      'GitHub OIDC IAM role scoped to specific buckets, distribution, and instances',
      'Secrets stay in SSM Parameter Store SecureString with no_log on every Ansible task that handles them',
    ],
    incidents: [
      {
        problem: 'First Ansible CI deploy returned green in 3s without actually deploying anything.',
        fix: 'Made failed dynamic inventory parsing fatal (any_unparsed_is_failed) and added an explicit target-host assertion.',
      },
      {
        problem: 'During module refactoring, an AZ typo (eu-north-11a) would have replaced 5 network resources.',
        fix: 'Caught in Terraform plan review before apply; enforced strict plan inspection per stack.',
      },
      {
        problem: 'Ansible worked locally with broad IAM creds but failed under GitHub’s least-privilege OIDC role.',
        fix: 'Identified missing ec2:DescribeAvailabilityZones permission required by the dynamic inventory plugin.',
      },
    ],
    diagram: {
      viewBox: '0 0 600 430',
      caption: 'Private app + DB · per-session ALB · keyless CI · nightly auto-stop',
      groups: [
        { id: 'vpc', label: 'VPC', x: 14, y: 92, w: 410, h: 230, tone: 'vpc' },
        { id: 'public', label: 'PUBLIC SUBNETS', x: 24, y: 110, w: 390, h: 76, tone: 'public' },
        { id: 'private', label: 'PRIVATE SUBNETS', x: 24, y: 212, w: 390, h: 100, tone: 'private' },
      ],
      nodes: [
        { id: 'user', label: 'Browser', sublabel: 'HTTPS', x: 24, y: 16, w: 96, h: 44, tier: 'external' },
        { id: 'cf', label: 'CloudFront', sublabel: 'SPA + Sec Headers', x: 176, y: 16, w: 124, h: 44, tier: 'edge' },
        { id: 's3', label: 'S3 React App', sublabel: 'Private · OAC', x: 356, y: 16, w: 112, h: 44, tier: 'data' },
        { id: 'alb', label: 'ALB', sublabel: 'Created per session', x: 176, y: 130, w: 124, h: 44, tier: 'edge' },
        { id: 'nat', label: 'NAT EC2', sublabel: 't4g.micro', x: 316, y: 130, w: 92, h: 44, tier: 'compute' },
        { id: 'app', label: 'App EC2 t3.micro', sublabel: 'No public IP', sublabel2: 'nginx + FastAPI Docker', x: 176, y: 232, w: 124, h: 56, tier: 'compute' },
        { id: 'rds', label: 'RDS Postgres', sublabel: 'Encrypted', x: 32, y: 232, w: 92, h: 56, tier: 'data' },
        { id: 'aws', label: 'AWS Services', sublabel: 'ECR · SSM', sublabel2: 'CloudWatch · Updates', x: 472, y: 124, w: 116, h: 56, tier: 'external' },
        { id: 'eb', label: 'EventBridge', sublabel: 'Nightly Scheduler', x: 24, y: 340, w: 108, h: 44, tier: 'ops' },
        { id: 'gh', label: 'GitHub Actions', sublabel: 'CI/CD', x: 183, y: 340, w: 110, h: 44, tier: 'ops' },
        { id: 'iam', label: 'IAM Role', sublabel: 'Scoped', x: 338, y: 340, w: 86, h: 44, tier: 'ops' },
        { id: 'cw', label: 'CloudWatch', sublabel: 'EC2 + RDS alarms', x: 472, y: 256, w: 116, h: 44, tier: 'ops' },
        { id: 'sns', label: 'SNS', sublabel: 'Email alerts', x: 472, y: 336, w: 116, h: 44, tier: 'ops' },
      ],
      edges: [
        { from: 'user', to: 'cf', animated: true },
        { from: 'cf', to: 's3', label: '/*' },
        { from: 'cf', to: 'alb', label: '/api/* + secret header', animated: true, labelY: 78 },
        { from: 'alb', to: 'app', animated: true },
        { from: 'app', to: 'rds', label: '5432' },
        { from: 'app', to: 'nat', label: 'egress', dashed: true, fromSide: 'right', toSide: 'bottom', labelX: 362, labelY: 199 },
        { from: 'nat', to: 'aws', dashed: true },
        { from: 'gh', to: 'iam', label: 'OIDC' },
        { from: 'gh', to: 'app', label: 'Ansible / SSM', dashed: true },
        { from: 'eb', to: 'rds', dashed: true },
        { from: 'eb', to: 'app', dashed: true, path: 'M 132 352 H 154 V 278 H 176' },
        { from: 'eb', to: 'nat', label: 'stop 23:30 IST', dashed: true, path: 'M 78 384 V 399 H 442 V 166 H 408', labelX: 130, labelY: 399 },
        { from: 'gh', to: 's3', label: 'upload + invalidate', path: 'M 260 384 V 414 H 456 V 60', labelX: 456, labelY: 78 },
        { from: 'gh', to: 'aws', label: 'frontend + image', path: 'M 260 384 V 414 H 456 V 170 H 472', labelX: 356, labelY: 414 },
        { from: 'app', to: 'cw', label: 'metrics', dashed: true, path: 'M 300 278 H 472', labelX: 370, labelY: 278 },
        { from: 'cw', to: 'sns', label: 'alarm', dashed: true },
      ],
    },
    resumeBullets: [
      'Imported 67 live AWS console resources into Terraform with zero downtime and refactored them into reusable modules (67 moved blocks; now 77 resources across 10 modules) split across permanent (dev/core) and ephemeral (dev/alb) state stacks.',
      'Automated zero-SSH server provisioning and CI releases (~80s) using 4 idempotent Ansible roles over AWS SSM Session Manager with dynamic tag inventory, ansible-lint (production profile), and fail-loud deployment guards.',
      'Hardened VPC with private-only App EC2 and RDS, chained security groups, IMDSv2, SSM SecureString secrets, 6 CloudWatch alarms, EventBridge nightly stop, and a self-managed t4g.micro NAT EC2 instance.',
    ],
  },
  {
    id: 'nurseconnect',
    code: 'SYS-03',
    name: 'NurseConnect',
    tagline: 'Monolith-to-microservices platform on Kubernetes (kind) with Argo CD GitOps and HPA autoscaling.',
    environment: 'Kubernetes (kind) · Argo CD · Cloudflare + Tailscale',
    liveUrl: 'https://nurseconnect.sreerajrvayala.workers.dev/',
    liveLabel: 'nurseconnect.sreerajrvayala.workers.dev',
    liveNote: 'Frontend is always on. The API runs on demand from a laptop-hosted cluster, so sign-in may be unavailable when it is off.',
    repoUrl: 'https://github.com/Sreerajraveendran/nurseconnect',
    period: 'Aug – Dec 2026',
    featuredSpan: 'split',
    summary:
      'Refactored a Node.js monolith into 6 isolated microservices (5 domain APIs plus an SSE realtime service) behind an unprivileged nginx gateway, with enforced per-service MongoDB credentials. Delivered via GitHub Actions -> GHCR -> Argo CD GitOps on a memory-tuned Kubernetes cluster, autoscaled under k6 load, and exposed via Cloudflare Workers and Tailscale Funnel.',
    stack: [
      'Kubernetes (kind)',
      'Kustomize',
      'Argo CD (Core Mode)',
      'GitHub Actions + GHCR',
      'RabbitMQ + Redis',
      'MongoDB 8 + SeaweedFS',
      'k6 Load Testing',
      'Cloudflare + Tailscale',
    ],
    metrics: [
      { label: 'Services Split', value: '6 + 1', detail: '5 APIs + SSE realtime + gateway' },
      { label: 'GHCR Images / Push', value: '7', detail: 'Tagged by 12-char commit SHA' },
      { label: 'HPA Scale Proven', value: '1 → 3', detail: 'k6: 30 VUs, 5m · scaled back' },
      { label: 'VM Memory Cap', value: '3.5 GB', detail: 'Cluster + 3 StatefulSets + Argo' },
    ],
    highlights: [
      {
        category: 'Microservices & GitOps Delivery',
        items: [
          'Strangler-fig extraction of trust, payments, shifts, jobs, identity, and realtime SSE with zero breaking API URL changes and enforced per-service MongoDB logins.',
          'GitHub Actions runs tests, builds 7 multi-stage non-root images in parallel, pushes 12-char SHA tags to GHCR, and commits the updated tag into Kustomize gitops overlay via a branch-bypass deploy key.',
          'Argo CD (core mode) reconciles automatically with self-heal and prune, while ignoreDifferences on /spec/replicas prevents GitOps from fighting HPAs.',
        ],
      },
      {
        category: 'Autoscaling & Load Verification',
        items: [
          'Configured autoscaling/v2 HPAs (1–3 pods, 60% CPU target, 2m scale-down stabilization) backed by patched metrics-server.',
          'k6 load test (30 VUs for 5 min exercising bcrypt login, job listing, and profiles): gateway scaled to 2 pods (90% CPU), identity to 3 (203%), jobs to 3 (153%), and all scaled back to 1.',
        ],
      },
      {
        category: 'Memory Tuning & Edge Exposure',
        items: [
          'Fit the entire K8s cluster, 3 StatefulSets, and Argo CD into a 3.5 GB Docker VM (8 GB laptop) via 128 MB Node heap caps, 256 MB Mongo cache, kubelet 300 MB eviction, and Argo CD core mode.',
          'Public frontend on Cloudflare Workers static assets; API exposed via Tailscale Funnel with nginx real_ip enforcement, 20 req/s per-IP rate limits, 5 SSE streams/IP, and fail-closed public-down shutdown scripts.',
        ],
      },
    ],
    securityPosture: [
      'Enforced DB-per-service MongoDB auth; /internal/* routes never leave cluster network',
      'HMAC-verified Stripe webhooks with idempotent event recording over durable RabbitMQ queues',
      'One-time 60-second tickets for SSE streams so JWT tokens never appear in URLs',
      'public-up.ps1 blocks exposure unless prod mode, 32+ char JWT secret, and health checks pass',
    ],
    incidents: [
      {
        problem: 'Cluster froze (load avg 34, DNS/etcd timeouts) under swap storms.',
        fix: 'Replaced ~180 MB mongosh/rabbitmq-diagnostics exec probes every 10s with lightweight TCP port checks and capped memory.',
      },
      {
        problem: 'Argo CD would revert HPA-scaled deployments back to replicas: 1.',
        fix: 'Removed replicas from Git manifests and configured ignoreDifferences on /spec/replicas.',
      },
      {
        problem: 'All public visitors shared one rate-limit bucket behind the HTTPS tunnel.',
        fix: 'Enabled nginx real_ip module trusting local hops only, restoring accurate per-IP rate limiting.',
      },
    ],
    diagram: {
      viewBox: '0 0 600 414',
      caption: 'Laptop-hosted kind cluster · GitOps via Argo CD · HPA 1–3',
      groups: [
        { id: 'kind', label: 'KIND K8S', x: 14, y: 170, w: 468, h: 234, tone: 'vpc' },
      ],
      nodes: [
        { id: 'user', label: 'Browser', sublabel: 'HTTPS + SSE', x: 24, y: 16, w: 108, h: 44, tier: 'external' },
        { id: 'cfw', label: 'Cloudflare', sublabel: 'Workers · React SPA', x: 180, y: 16, w: 120, h: 44, tier: 'edge' },
        { id: 'git', label: 'GitHub', sublabel: 'Actions · 7 images', x: 356, y: 16, w: 112, h: 44, tier: 'ops' },
        { id: 'ghcr', label: 'GHCR', sublabel: 'SHA tags', x: 504, y: 16, w: 84, h: 44, tier: 'ops' },
        { id: 'ts', label: 'Tailscale', sublabel: 'Funnel · HTTPS', x: 24, y: 100, w: 108, h: 44, tier: 'edge' },
        { id: 'argo', label: 'Argo CD Core', sublabel: 'Self-Heal & Prune', x: 356, y: 190, w: 112, h: 44, tier: 'ops' },
        { id: 'gw', label: 'nginx Gateway', sublabel: 'HPA 1–3', sublabel2: '20 req/s per IP', x: 24, y: 210, w: 108, h: 56, tier: 'compute' },
        { id: 'svc', label: '5 Domain APIs', sublabel: 'identity, jobs: HPA 1–3', sublabel2: 'trust, payments, shifts', x: 176, y: 262, w: 140, h: 56, tier: 'compute' },
        { id: 'rt', label: 'Realtime SSE', sublabel: '60s one-time ticket', x: 176, y: 346, w: 140, h: 44, tier: 'compute' },
        { id: 'data', label: 'Data Tier', sublabel: 'MongoDB · Redis', sublabel2: 'RabbitMQ · SeaweedFS', x: 356, y: 262, w: 112, h: 56, tier: 'data' },
        { id: 'stripe', label: 'Stripe', sublabel: 'Webhooks', x: 504, y: 262, w: 84, h: 56, tier: 'external' },
      ],
      edges: [
        { from: 'user', to: 'cfw', animated: true },
        { from: 'user', to: 'ts', label: 'API calls', animated: true },
        { from: 'git', to: 'cfw', label: 'push', dashed: true },
        { from: 'git', to: 'ghcr' },
        { from: 'git', to: 'argo', label: 'tag in Git', dashed: true },
        { from: 'ghcr', to: 'svc', label: 'image pull', dashed: true, path: 'M 546 60 V 212 H 482', labelX: 546, labelY: 125 },
        { from: 'ts', to: 'gw', animated: true },
        { from: 'gw', to: 'svc', animated: true },
        { from: 'gw', to: 'rt', fromSide: 'bottom', toSide: 'left' },
        { from: 'argo', to: 'svc', label: 'deploy', dashed: true, fromSide: 'left', toSide: 'top', labelX: 306, labelY: 212 },
        { from: 'svc', to: 'data' },
        { from: 'data', to: 'rt', label: 'events', dashed: true, fromSide: 'bottom', toSide: 'right', labelX: 366, labelY: 367 },
        { from: 'svc', to: 'stripe', label: 'payments', path: 'M 290 318 V 334 H 546 V 318', labelX: 510, labelY: 334 },
      ],
    },
    resumeBullets: [
      'Refactored a Node.js monolith into 6 microservices (5 domain APIs and a realtime SSE service) behind an unprivileged nginx gateway with enforced DB-per-service MongoDB authentication, RabbitMQ event bus, and HMAC-verified Stripe webhooks.',
      'Implemented GitOps CI/CD using GitHub Actions (7 parallel multi-stage non-root GHCR builds tagged by commit SHA) and Argo CD core mode over Kustomize overlays with self-heal, prune, and HPA ignoreDifferences.',
      'Tuned Kubernetes (kind) to run inside a 3.5 GB VM (TCP probes, 128 MB Node heaps, 256 MB Mongo cache), proved 1->3 pod autoscaling with k6 (30 VUs, 5m), and exposed the app via Cloudflare Workers and hardened Tailscale Funnel.',
    ],
  },
]

export const OPERATING_PRINCIPLES = [
  {
    index: '01',
    title: 'Zero Long-Lived Secrets',
    description:
      'GitHub Actions authenticates to AWS exclusively through short-lived OIDC tokens pinned to immutable repository IDs. Runtime secrets inject from Secrets Manager or SSM Parameter Store with no_log enforcement.',
  },
  {
    index: '02',
    title: 'Defense-in-Depth Ingress',
    description:
      'Traffic enters strictly through Route 53 and CloudFront (TLS 1.2+, OAC) with a secret X-Origin-Verify header. Load balancers accept CloudFront traffic only, and containers run non-root with read-only filesystems.',
  },
  {
    index: '03',
    title: 'Verify Before Trusting Green',
    description:
      'Working in QA Automation, CI pipelines never pass silently: inventory parsing fails loudly, deploys assert final ECS rollout state and target host health, and k6 load tests verify real autoscaling behavior.',
  },
  {
    index: '04',
    title: 'Private by Default',
    description:
      'Compute tasks, databases, and caches stay in private subnets with private IPs only, chained security groups, and outbound egress via NAT gateway. Host administration runs strictly over AWS SSM Session Manager with IMDSv2.',
  },
]

export const TERMINAL_SNIPPETS: Record<
  Project['id'],
  { prompt: string; lines: string[] }
> = {
  seniorops: {
    prompt: 'curl -sS https://seniorops.online/readyz',
    lines: [
      'Edge:     Route 53 -> CloudFront (TLS 1.2+, OAC, X-Origin-Verify)',
      'Public:   ALB (CloudFront only) · NAT Gateway + Elastic IP',
      'Private:  ECS task (private IP, :8000) -> RDS PG 17 + Valkey 8',
      'Egress:   NAT -> Groq, Google, ECR, Secrets Mgr, AMP, Logs',
    ],
  },
  pharmacore: {
    prompt: 'ansible-playbook -i inventories/dev/aws_ec2.yml playbooks/deploy.yml',
    lines: [
      'Transport: amazon.aws.aws_ssm  ·  no SSH  ·  no public IP',
      'Guard:     any_unparsed_is_failed=true · target host asserted',
      'Checks:    yamllint + ansible-lint (production profile) PASS',
      'Verified:  ~80s rollout · HTTP 200 · commit SHA image active',
    ],
  },
  nurseconnect: {
    prompt: 'k6 run tests/load/autoscale.js  # 30 VUs · 5m · kind (3.5 GB VM)',
    lines: [
      'gateway    HPA 1 -> 2 pods  (peak CPU  90%)  scaled back: yes',
      'identity   HPA 1 -> 3 pods  (peak CPU 203%)  scaled back: yes',
      'jobs       HPA 1 -> 3 pods  (peak CPU 153%)  scaled back: yes',
      'GitOps:    Argo CD core mode · ignoreDifferences /spec/replicas',
    ],
  },
}
