# SUMMARY - general AWS SAP community repos (cloned 2026-12-23)

Scope: 4 clones (ivpaul fork + adavoudi upstream + Ernyoke + Kotori0201). Per-repo detail: `<owner>__<repo>.inventory.md` next to this file. Stars/forks fetched with `curl` on the GitHub REST API (`gh` CLI is not installed on this machine). No code from the repos was executed.

## Comparison

| | adavoudi/aws-sap (use this) | ivpaul/aws-sap (stale fork) | Ernyoke/certified-aws-solutions-architect-professional | Kotori0201/SAP |
|---|---|---|---|---|
| Commit (date) | cd8f99c (2026-10-29) | 74d6644 (2025-06-11) | 046fb61 (2025-01-05) | 4af0409 (2026-12-14) |
| Stars / forks | 39 / 18 | 0 / 0 | 659 / 369 | 0 / 0 |
| License | **CC BY 4.0** (LICENSE file) | CC BY 4.0 (copy of upstream) | **none** (all rights reserved) | **none** (all rights reserved) |
| Size (md only) | 133 files, ~241k words | 133 files, ~238k words | 115 files, ~65k words | 172 files, ~188k words |
| Images | 260 (+12 static), provenance unstated | ~269 | 74 (from Cantrill's MIT-listed course repo; rights not guaranteed) | 0 |
| Language | English | English | English | Vietnamese (mock #2 stems English) |
| Depth | Deep on big services (S3/VPC/API GW/CloudFront/KMS/Org 5-10k words each), shallow on many small ones; prose, LLM-like; no practice Qs | = adavoudi minus later edits | Terse bullet notes (median ~250 words/page); Cantrill+Maarek course notes | Systematic study notes + cheat-sheets + traps; 470 practice Qs with explanations |
| Exam version | SAP-C02 | SAP-C02 | SAP-C01 (README says C02, `_config.yml` says C01) | **SAP-C03** (+ C02 vs C03 diff) |
| D1 Architecture | Strong (classic); no GenAI/Lattice/Cloud WAN | same | Medium; classic only | Strong, incl. Bedrock/AgentCore, Lattice, Service Connect, multi-tenant |
| D2 Security/Gov | Very strong (IAM, Org, Config, KMS, full security suite) | same | Medium, shallow | Strong, incl. Roles Anywhere, Verified Access/Permissions, Security Lake, PQC |
| D3 Cost | Thin (Savings Plans, Budgets, Cost Explorer, tags, Compute Optimizer) | same | Very thin (tags, Billing, Compute Optimizer, Trusted Advisor) | Medium, incl. Database Savings Plans, Cost Categories, AI cost |
| D4 Resilience/Migration | Good migration tool pages, FIS, Backup, DRS; no ARC/Resilience Hub | same | Medium (6R, DMS, Snow, DR page) | Good, incl. FIS, Resilience Hub, ARC, snapshot lock |
| D5 Ops/Automation | Strong (CFN, SSM 6k words, CloudWatch, CloudTrail, CodeX, CDK) | same | Medium (CFN, SSM, CI/CD, Beanstalk) | Good, incl. Hooks, Application Signals, RUM, DevSecOps |
| Practice questions | 0 | 0 | 0 | **470** (320 ON-TAP + 2x75 mocks), answers + explanations, D1-D5 tagged; LUYEN-TAP = same 150 re-formatted |
| Exam dumps? | No | No | No | No (explicitly self-authored) |
| Key doubtful facts | Alexa for Business and Pinpoint pages without sunset notes; no S3 strong-consistency mention | same | "IO2 Block Express in preview", exam time "190 min", QLDB/OpsWorks/Forecast/Fraud Detector EOL, Python 3.8 | Lambda "~2 vCPU at 1,769 MB" (is 1 vCPU); API GW 29 s limit partly outdated; C03-new content unverified (author says written from memory to mid-2026) |
| **Reusable-as-source verdict** | **Can adapt text (license allows; CC BY 4.0, credit adavoudi + indicate changes). Images: verify or redraw. C02 baseline, needs C03 updates.** | Redundant; if used, attribute adavoudi; **take adavoudi instead** | **Reference only (no license; derived from paid Cantrill/Maarek courses)** | **Reference only (no license; derived from paid Maarek slides)** - best structural/C03-topic template; ask author for permission if text is wanted |

## Notes for the planner
- Only adavoudi/aws-sap is legally adaptable into the Vietnamese doc set (attribution: "Based on 'AWS Pro Architect Prep' by adavoudi, CC BY 4.0, https://github.com/adavoudi/aws-sap, modified/translated"). It is C02-era and organised by service category, so it must be re-mapped to D1-D5 and supplemented with C03-new topics (Bedrock/AgentCore/RAG/Guardrails, VPC Lattice, ECS Service Connect, Cloud WAN, Resilience Hub/ARC, Roles Anywhere, Verified Access/Permissions, Security Lake, Database Savings Plans/Cost Categories, CloudFormation Hooks, Application Signals/RUM, multi-tenant SaaS) from official AWS docs, not from these repos' text.
- Kotori0201/SAP is the best map of what C03 needs (task statements -> sections, in-scope/out-of-scope service lists, 470 Q ideas) and it is Vietnamese, but cannot be copied; use for coverage checklist and structure only. Its out-of-scope list (IoT, WorkSpaces/AppStream, SES, Pinpoint, Service Catalog, Batch, Wavelength, standalone AI services) shows ~25% of adavoudi's pages (ML, IoT, EUC, business apps, media...) can be skipped for C03.
- Ernyoke: only useful to see C01-era topic ordering; its content is a paraphrase of paid courses.
- No repo here has C03-verified GenAI coverage except Kotori's (unverified).
- Docs pages in adavoudi are large (S3 10.5k words): chunk when summarising/translating.

## Merged list of AWS services covered by at least one repo
Legend: A = adavoudi (and ivpaul), E = Ernyoke, K = Kotori0201. (dedicated page/section; "mention" if only brief)

**Identity, security & governance**: IAM (A,E,K), IAM Access Analyzer (K), STS (E,K), MFA (E), SAML/federation (E,K), IAM Identity Center (A,E,K), Cognito (A,E,K), Directory Service/AD Connector (A,E,K), Organizations (A,E,K), SCPs (A,E,K), Control Tower (A,E,K), RAM (A,E,K), Config (A,E,K), CloudTrail (A,E,K), KMS (A,E,K), CloudHSM (A,E,K), ACM (A,E,K), Secrets Manager (A,E,K), Systems Manager Parameter Store (E,K), Macie (A,E,K), GuardDuty (A,E,K), Inspector (A,E,K), Detective (A,E,K), Security Hub (A,E,K), Shield (A,E,K), WAF (A,E,K), Firewall Manager (A,K), Network Firewall (A,E,K), Artifact (A), Audit Manager (A,E), Security Lake (K), Verified Access (K), Verified Permissions (K), IAM Roles Anywhere (K), EC2 Instance Connect (K), Service Quotas (A,E,K), Well-Architected Tool (A), Trusted Advisor (A,E,K), AWS Health / Personal Health Dashboard (A,K).

**Compute & containers**: EC2 (A,E,K), EC2 Auto Scaling / AWS Auto Scaling (A,E,K), Spot/Fleets (A,K), Elastic Load Balancing incl. GWLB (A,E,K), Lambda (A,E,K), Lambda@Edge/CloudFront Functions (K,A mention), Elastic Beanstalk (A,E,K), App Runner (A,E), Lightsail (A), Batch (A,E,K), Outposts (A,K), Wavelength (A,K), Local Zones (A,K), EC2 Image Builder (A,K), HPC/ParallelCluster/EFA (K), ECS (A,E,K), ECS Service Connect (K), Fargate (A,K), EKS (A,E,K), EKS/ECS Anywhere (K), ECR (A,K), SAM (E,K), CDK (A,K), Proton (E), OpsWorks (E).

**Networking & content delivery**: VPC (A,E,K), VPC peering (A,E,K), Transit Gateway (A,E,K), VPN / Client VPN (A,E,K), Direct Connect (A,E,K), PrivateLink/endpoints (A,E,K), Route 53 (A,E,K), CloudFront (A,E,K), Global Accelerator (E,K), VPC Flow Logs (A,E,K), BGP (E), VPC Lattice (K), VPC IPAM (K), Cloud WAN (K).

**Storage & backup**: S3 (A,E,K), EBS (A,E,K), Instance Store (E,K), EFS (A,E,K), FSx (A,E,K), Storage Gateway (A,E,K), AWS Backup (A,K), Elastic Disaster Recovery (A,E,K), Transfer Family (A,E,K), DataSync (A,E,K), Snow Family (A,E,K).

**Databases**: RDS (A,E,K), Aurora (A,E,K), DynamoDB (A,E,K), ElastiCache (A,E,K), MemoryDB (K), DocumentDB (A,K), Neptune (A,E), Timestream (A,K), Keyspaces (A), QLDB (E), Redshift (A,E,K), OpenSearch (A,E,K).

**Analytics & streaming**: Kinesis Data Streams / Firehose (A,E,K), Managed Service for Apache Flink (A,K), MSK (A,K), EMR (A,E,K), Glue (A,E,K), Lake Formation (A,K), Athena (A,E,K), QuickSight (A,E,K), Data Exchange (A,K), Clean Rooms (K).

**Application integration**: SQS (A,E,K), SNS (A,E,K), EventBridge (A,E,K), Step Functions (A,E,K), Amazon MQ (A,E,K), API Gateway (A,E,K), AppSync (A,E,K), SWF (E), Cloud Map (K).

**Migration**: 6R/7R strategies (E,K), DMS (A,E,K), SCT (K), Application Discovery Service (A,K), Application Migration Service (A,K), Migration Hub (A), Migration Evaluator (A,K), VM Import/Export / VM migration (E), Elastic Disaster Recovery (above).

**Management, observability & automation**: CloudFormation (A,E,K), CloudFormation Hooks / StackSets (K,A mention), Service Catalog (A,E,K), Systems Manager (A,E,K), CloudWatch (A,E,K), CloudWatch Synthetics/Logs/Application Signals/RUM (K), X-Ray (A,E,K), Distro for OpenTelemetry (K mention), Budgets (A,K), Cost Explorer (A,K), Cost Allocation Tags (A,E,K), Cost Categories (K), Savings Plans/RI (A,K), Database Savings Plans (K), Compute Optimizer (A,E,K), Billing (E), CodeBuild/CodeDeploy/CodePipeline/CodeArtifact (A,E,K), CodeGuru (A), Fault Injection Simulator (A,K), Resilience Hub (K), Application Recovery Controller (K), Data Lifecycle Manager (K mention).

**AI / ML / GenAI**: Bedrock incl. Knowledge Bases, Guardrails, AgentCore (K), SageMaker (A,K), Amazon Q (K), Rekognition (A,E,K), Textract (A,E,K), Comprehend (A,E,K), Lex (A,E,K), Transcribe (A,E,K), Translate (A,E,K), Polly (A,E,K), Kendra (A,E,K), Personalize (A,K), Forecast (E), Fraud Detector (E).

**Out of SAP-C03 scope / legacy (still covered by some repo)**: IoT (A,E,K), WorkSpaces (A,E,K), AppStream 2.0 (A,K), Device Farm (A,E,K), Amplify (A), Pinpoint (A,K), SES (A,K), Connect (A,E), Alexa for Business (A - retired), Managed Blockchain (A), Kinesis Video Streams (A,E,K), Mechanical Turk (E), Elastic Transcoder / MediaConvert (E).

Note: the A/E/K tags above come from page/file names and tables of contents (plus keyword greps), not a line-by-line read; "mention" entries are approximate.
