# Inventory: adavoudi/aws-sap  (original upstream of ivpaul/aws-sap)

- URL: https://github.com/adavoudi/aws-sap  (live site: https://adavoudi.info/aws-sap/)
- Local clone: `raw/github/adavoudi__aws-sap/` (`git clone --depth 1`, .git kept)
- Commit: `cd8f99ca93043e1c5fb9eaae26349ed576272bb9`, 2026-10-29 21:07:53 +0100, "Point local search at the root-level docs so the index is built again"
- Stars/forks (GitHub REST API via curl; `gh` is NOT installed on this machine): 39 stars, 18 forks, 45 commits, pushed 2026-10-29, not archived. Topics: aws, docusaurus, exam-prep, study-guide.
- **This is more up to date than the ivpaul fork** (ivpaul last push 2025-06-11, 0 stars). Use adavoudi as the canonical source; ivpaul is redundant (see ivpaul inventory).

## License
- `LICENSE` file = **Creative Commons Attribution 4.0 International (CC BY 4.0)** full legal text (GitHub detects `CC-BY-4.0`). README: "This work is licensed under the Creative Commons Attribution 4.0 International License. Feel free to share and adapt with attribution."
- Verdict: text may be adapted/translated (including into Vietnamese) provided attribution (credit adavoudi / link / indicate changes). Not NC, not SA.
- Caveat on images: 260 PNG/SVG in `docs/**/_assets/` + 12 files in `static/img/`. The CC BY grant covers the repo's own material, but image provenance is not stated (many look like AWS-documentation / AWS-icon style diagrams; AWS docs & icons carry their own terms). Treat images as unverified; do not copy them without checking each one - redraw instead.

## Basis / source claimed
- README: "The official study guide and reference site for mastering AWS and passing the AWS Certified Solutions Architect – Professional exam. ... offers in-depth coverage of AWS services, best practices, and architectural guidance." "organizing content according to the key domains of the Solutions Architect Professional certification."
- No third-party course is credited (no Cantrill/Maarek/Udemy mention). `docs/intro.md` ("AWS SAP-C02 Study Plan") only links the official AWS exam guide PDF. Prose style (uniform "Introduction / Key Features / Exam Tips" structure, long generic paragraphs) strongly suggests LLM-assisted writing from AWS docs; this is an inference, not stated.
- Exam dumps: none found (no question banks; "dump" only appears as `mongodump` / "dump/restore" in DB docs).

## Size
- Docusaurus site; content in `docs/` (133 Markdown files incl. `intro.md`), 21,279 lines, **~241,125 words** (code/JSON blocks included).
- Images: 260 in docs/ (+12 static) - almost every service page has 1-2 diagrams.
- Frontmatter `description` of every page ends with "SAP-C02 exam study notes"; `docusaurus.config.ts` tagline: "...(SAP-C02) exam".
- No `docs/` practice questions. Only 1 page has a "## Exam Tips" heading (grep) - pages are descriptive reference, not exam-pattern drilling.

## Content map vs SAP-C03 domains (by dedicated service pages; no domain-labelled structure in the repo - it is organised by AWS service category)
- D1 Architecture Design & Implementation Built for the Cloud: strong on classic building blocks - EC2 (6 pages), Auto Scaling, Lambda (7.3k words), ECS, EKS, ECR, Beanstalk, App Runner, API Gateway (7.4k), AppSync, SQS, SNS, EventBridge, Step Functions, MQ, Kinesis/Firehose/Flink/MSK, Glue, Athena, EMR, Lake Formation, Redshift, OpenSearch, S3/EBS/EFS/FSx, RDS/Aurora/DynamoDB/ElastiCache/DocumentDB/Neptune/Timestream/Keyspaces, VPC (8.4k), TGW, VPN, Direct Connect, PrivateLink, Route 53, CloudFront, ELB, Outposts, Wavelength, Local Zones. MISSING C03-new: Bedrock / GenAI / agents / RAG (only passing mentions), VPC Lattice, ECS Service Connect, Cloud WAN, multi-tenant SaaS, IPv6 design.
- D2 Security, Compliance & Governance: very strong - IAM (578 lines), Organizations (5.7k words), Control Tower, Config (531 lines), CloudTrail, KMS (5.6k), CloudHSM, ACM, Secrets Manager, Macie, Shield, WAF, Firewall Manager, Network Firewall, GuardDuty, Security Hub, Detective, Inspector, Artifact, Audit Manager, RAM, Cognito, IAM Identity Center, Directory Service. Missing: IAM Roles Anywhere, Verified Access/Permissions, Security Lake, RCPs, post-quantum.
- D3 Cost-Optimized Architecture: thin - Savings Plans (1.5k words), Budgets, Cost Explorer, Cost Allocation Tags, Compute Optimizer, Trusted Advisor, EC2 Fleets/Spot. No CUR/Cost Categories/Database Savings Plans/FinOps page.
- D4 Resilience, Migration & Business Continuity: good migration side - Backup, Elastic Disaster Recovery, Storage Gateway, DMS, Application Migration Service, Application Discovery, Migration Hub, Migration Evaluator, DataSync, Snow Family, Transfer Family; Fault Injection Simulator (787 words). Missing: Resilience Hub, Application Recovery Controller, 6R/7R strategy page, dedicated DR-patterns page (DR pieces are scattered inside service pages).
- D5 Operational Excellence & Automation: CloudFormation (407 lines), CDK, Systems Manager (6.1k words), CloudWatch, X-Ray, CodeBuild/Deploy/Pipeline/Artifact (one 3.1k page), CodeGuru, Image Builder, Service Catalog, Service Quotas, Well-Architected Tool, Health Dashboard, EventBridge. Missing: Application Signals/RUM, CloudFormation Hooks, DevSecOps multi-account pipeline patterns.

### AWS services with a dedicated page (one page each unless noted)
Analytics: Data Exchange, Glue, Lake Formation, Athena, EMR, Data Firehose, Kinesis Data Streams, Managed Service for Apache Flink, MSK, OpenSearch, QuickSight.
App integration: AppSync, Step Functions, EventBridge, MQ, SNS, SQS.
Blockchain: Managed Blockchain. Business apps: Connect, SES, Alexa for Business.
Cloud financial mgmt: Cost Allocation Tags, Savings Plans, Budgets, Cost Explorer.
Compute: Auto Scaling, Batch, App Runner, Elastic Beanstalk, Lambda, Lightsail, Outposts, Wavelength, EC2 Image Builder, EC2 (+Auto Scaling, Fleets, Monitoring, Networking, Security).
Containers: ECS, EKS, ECR.
Database: DocumentDB, DynamoDB, Keyspaces, Aurora, RDS, Redshift, ElastiCache, Neptune, Timestream.
Developer tools: CodeBuild/CodeDeploy/CodePipeline/CodeArtifact (combined), CodeGuru, Fault Injection Simulator, X-Ray.
End-user computing: AppStream 2.0, WorkSpaces. Frontend: API Gateway, Amplify, Device Farm, Pinpoint. IoT: AWS IoT Services (one page).
ML: Rekognition, Textract, SageMaker, Comprehend, Lex, Transcribe, Translate, Kendra, Personalize, Polly.
Mgmt & governance: Config, Control Tower, Organizations, Service Catalog, Service Quotas, Well-Architected Tool, CDK, CloudFormation, CloudTrail, Personal Health Dashboard, CloudWatch, Compute Optimizer, Systems Manager, Trusted Advisor.
Media: Kinesis Video Streams.
Migration: Transfer Family, Application Discovery Service, Application Migration Service, DataSync, DMS, Migration Evaluator, Migration Hub, Snow Family.
Networking: Route 53, CloudFront, PrivateLink, ELB, Direct Connect, Local Zones, Transit Gateway, VPN, VPC.
Security: Artifact, Audit Manager, RAM, ACM, CloudHSM, KMS, Macie, Secrets Manager, Directory Service, IAM Identity Center, IAM, Cognito, Firewall Manager, Network Firewall, Shield, WAF, Security Hub, Detective, GuardDuty, Inspector.
Storage: Backup, Elastic Disaster Recovery, Storage Gateway, EBS, EFS, FSx, S3.

## Practice questions
- **None.** No question banks, no quizzes, no answers/explanations. Only prose + diagrams + some "Real World Example"/"Example Scenario" sections.

## Quality
- Depth: uneven. Flagship pages are deep (S3 10.5k words, VPC 8.4k, API Gateway 7.4k, CloudFront 7.2k, Lambda 7.4k, Systems Manager 6.1k, Organizations 5.7k, KMS 5.6k). Many minor services are 400-900 words (single overview, no limits/pitfalls). Long generic intro/conclusion paragraphs; limited "which option to pick" comparison tables vs exam-style trade-offs. The biggest page (S3, ~10.5k words) should be chunked before feeding to a model.
- Language: English only.
- Targets: **SAP-C02** (stated in tagline, `intro.md` title, every page's description). Not updated for SAP-C03 (no Bedrock/GenAI domain; no Lattice/Cloud WAN/Resilience Hub/ARC). Still usable as a service-reference baseline; C03 additions must come from elsewhere (e.g. Kotori0201/SAP section 14/16).
- Outdated red flags: pages for retired / end-of-life services - **Alexa for Business** (shut down 2024-03-31), **Amazon Pinpoint** (end of support 2026-10-30; page has no sunset note), Personal Health Dashboard (now AWS Health), EC2-Classic only mentioned as deprecated (fine).
- Spot-checked facts (5):
  1. Lambda timeout 900 s / memory 128-10,240 MB / ephemeral 512-10,240 MB / 1,769 MB = 1 vCPU - CORRECT.
  2. S3 object max 5 TB, single PUT 5 GB then multipart - CORRECT.
  3. EBS io2 Block Express 256,000 IOPS, 64 TiB; io1 64,000; gp3 16,000 - CORRECT.
  4. Alexa for Business documented as a live service - DOUBTFUL (discontinued 2024).
  5. S3 page never states strong read-after-write consistency (since Dec 2020) - gap, the one place "consistency" appears is about replication. Not wrong, but an omission relevant to old-vs-new exam facts.
  Also doubtful: Pinpoint page lacks the 2026 end-of-support notice.
- Reusability: **can adapt text (license allows - CC BY 4.0, attribution required)**; images need separate verification.

## Markdown tree under docs/ (lines / words)

| File | Lines | Words |
|---|---:|---:|
| docs/Analytics/Data Integration & Management/AWS Data Exchange.md | 71 | 896 |
| docs/Analytics/Data Integration & Management/AWS Glue.md | 177 | 1765 |
| docs/Analytics/Data Integration & Management/AWS Lake Formation.md | 136 | 1293 |
| docs/Analytics/Interactive Query & Batch Processing/Amazon Athena.md | 129 | 1614 |
| docs/Analytics/Interactive Query & Batch Processing/Amazon EMR.md | 126 | 975 |
| docs/Analytics/Streaming Data & Real-Time Analytics/Amazon Data Firehose.md | 104 | 1091 |
| docs/Analytics/Streaming Data & Real-Time Analytics/Amazon Kinesis Data Streams.md | 141 | 1458 |
| docs/Analytics/Streaming Data & Real-Time Analytics/Amazon Managed Service for Apache Flink.md | 132 | 1242 |
| docs/Analytics/Streaming Data & Real-Time Analytics/Amazon Managed Streaming for Apache Kafka.md | 88 | 904 |
| docs/Analytics/Visualization & Search/Amazon OpenSearch.md | 82 | 705 |
| docs/Analytics/Visualization & Search/Amazon QuickSight.md | 50 | 523 |
| docs/Application Integration/API & Workflow Integration/AWS AppSync.md | 91 | 903 |
| docs/Application Integration/API & Workflow Integration/AWS Step Functions.md | 109 | 915 |
| docs/Application Integration/Messaging & Eventing/Amazon EventBridge.md | 64 | 771 |
| docs/Application Integration/Messaging & Eventing/Amazon MQ.md | 42 | 491 |
| docs/Application Integration/Messaging & Eventing/Amazon SNS.md | 127 | 1293 |
| docs/Application Integration/Messaging & Eventing/Amazon SQS.md | 96 | 932 |
| docs/Blockchain/Amazon Managed Blockchain.md | 45 | 435 |
| docs/Business Applications/Contact Center & Email/Amazon Connect.md | 60 | 623 |
| docs/Business Applications/Contact Center & Email/Amazon SES.md | 101 | 990 |
| docs/Business Applications/Voice & Collaboration/AWS Alexa for Business.md | 54 | 367 |
| docs/Cloud Financial Management/Cost Allocation & Savings/AWS Cost Allocation Tags.md | 70 | 885 |
| docs/Cloud Financial Management/Cost Allocation & Savings/Savings Plans.md | 86 | 1507 |
| docs/Cloud Financial Management/Cost Monitoring & Budgeting/AWS Budgets.md | 94 | 1080 |
| docs/Cloud Financial Management/Cost Monitoring & Budgeting/AWS Cost Explorer.md | 74 | 971 |
| docs/Compute/Scaling & Batch Processing/AWS Auto Scaling.md | 133 | 1292 |
| docs/Compute/Scaling & Batch Processing/AWS Batch.md | 69 | 835 |
| docs/Compute/Serverless & Managed Compute/AWS App Runner.md | 59 | 698 |
| docs/Compute/Serverless & Managed Compute/AWS Elastic Beanstalk.md | 119 | 1367 |
| docs/Compute/Serverless & Managed Compute/AWS Lambda.md | 567 | 7353 |
| docs/Compute/Simplified Compute/Amazon Lightsail.md | 61 | 687 |
| docs/Compute/Virtual Machines & Infrastructure/AWS Outposts.md | 57 | 587 |
| docs/Compute/Virtual Machines & Infrastructure/AWS Wavelength.md | 46 | 504 |
| docs/Compute/Virtual Machines & Infrastructure/EC2 Image Builder.md | 103 | 1181 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2 - Auto Scaling.md | 271 | 3448 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2 - Fleets.md | 118 | 1367 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2 - Monitoring.md | 95 | 986 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2 - Networking.md | 168 | 1748 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2 - Security.md | 106 | 1134 |
| docs/Compute/Virtual Machines & Infrastructure/EC2/Amazon EC2.md | 351 | 4981 |
| docs/Containers/Container Orchestration/Amazon ECS.md | 267 | 2894 |
| docs/Containers/Container Orchestration/Amazon EKS.md | 122 | 1591 |
| docs/Containers/Container Registry/Amazon ECR.md | 88 | 959 |
| docs/Database/NoSQL Databases/Amazon DocumentDB.md | 95 | 866 |
| docs/Database/NoSQL Databases/Amazon DynamoDB.md | 321 | 4151 |
| docs/Database/NoSQL Databases/Amazon Keyspaces.md | 60 | 642 |
| docs/Database/Relational & Data Warehouse/Amazon Aurora.md | 302 | 3966 |
| docs/Database/Relational & Data Warehouse/Amazon RDS.md | 204 | 3134 |
| docs/Database/Relational & Data Warehouse/Amazon Redshift.md | 156 | 1660 |
| docs/Database/Specialized & In-Memory/Amazon ElastiCache.md | 82 | 1403 |
| docs/Database/Specialized & In-Memory/Amazon Neptune.md | 69 | 616 |
| docs/Database/Specialized & In-Memory/Amazon Timestream.md | 74 | 754 |
| docs/Developer Tools/CICD & Code Quality/AWS CodeBuild, AWS CodeDeploy, AWS CodePipeline, AWS CodeArtifact.md | 230 | 3157 |
| docs/Developer Tools/CICD & Code Quality/Amazon CodeGuru.md | 70 | 661 |
| docs/Developer Tools/Observability & Testing/AWS Fault Injection Simulator.md | 72 | 787 |
| docs/Developer Tools/Observability & Testing/AWS X-Ray.md | 113 | 1193 |
| docs/End User Computing/Amazon AppStream 2.0.md | 53 | 551 |
| docs/End User Computing/Amazon WorkSpaces.md | 75 | 587 |
| docs/Frontend Web and Mobile/API Management/Amazon API Gateway.md | 688 | 7370 |
| docs/Frontend Web and Mobile/Development Platforms/AWS Amplify.md | 116 | 1087 |
| docs/Frontend Web and Mobile/Development Platforms/AWS Device Farm.md | 57 | 538 |
| docs/Frontend Web and Mobile/User Engagement/Amazon Pinpoint.md | 70 | 724 |
| docs/Internet of Things/AWS IoT Services.md | 131 | 1523 |
| docs/Machine Learning/Computer Vision & Document Processing/Amazon Rekognition.md | 58 | 672 |
| docs/Machine Learning/Computer Vision & Document Processing/Amazon Textract.md | 54 | 571 |
| docs/Machine Learning/ML Platform/Amazon SageMaker.md | 61 | 662 |
| docs/Machine Learning/Natural Language & Speech/Amazon Comprehend.md | 43 | 628 |
| docs/Machine Learning/Natural Language & Speech/Amazon Lex.md | 49 | 414 |
| docs/Machine Learning/Natural Language & Speech/Amazon Transcribe.md | 59 | 648 |
| docs/Machine Learning/Natural Language & Speech/Amazon Translate.md | 62 | 647 |
| docs/Machine Learning/Search & Personalization/Amazon Kendra.md | 57 | 637 |
| docs/Machine Learning/Search & Personalization/Amazon Personalize.md | 66 | 736 |
| docs/Machine Learning/Speech Synthesis/Amazon Polly.md | 57 | 763 |
| docs/Management and Governance/Governance & Compliance/AWS Config.md | 531 | 5325 |
| docs/Management and Governance/Governance & Compliance/AWS Control Tower.md | 208 | 1657 |
| docs/Management and Governance/Governance & Compliance/AWS Organizations.md | 458 | 5685 |
| docs/Management and Governance/Governance & Compliance/AWS Service Catalog.md | 149 | 1145 |
| docs/Management and Governance/Governance & Compliance/AWS Service Quotas.md | 82 | 724 |
| docs/Management and Governance/Governance & Compliance/AWS Well-Architected Tool.md | 116 | 982 |
| docs/Management and Governance/Infrastructure Automation/AWS Cloud Development Kit.md | 83 | 919 |
| docs/Management and Governance/Infrastructure Automation/AWS CloudFormation.md | 407 | 2258 |
| docs/Management and Governance/Monitoring & Observability/AWS CloudTrail.md | 392 | 4198 |
| docs/Management and Governance/Monitoring & Observability/AWS Personal Health Dashboard.md | 101 | 1107 |
| docs/Management and Governance/Monitoring & Observability/Amazon CloudWatch.md | 269 | 2975 |
| docs/Management and Governance/Operations & Optimization/AWS Compute Optimizer.md | 60 | 621 |
| docs/Management and Governance/Operations & Optimization/AWS Systems Manager.md | 362 | 6147 |
| docs/Management and Governance/Operations & Optimization/AWS Trusted Advisor.md | 147 | 1371 |
| docs/Media Services/Amazon Kinesis Video Streams.md | 70 | 799 |
| docs/Migration and Transfer/File Transfer/AWS Transfer Family.md | 94 | 928 |
| docs/Migration and Transfer/Migration Tools/AWS Application Discovery Service.md | 98 | 987 |
| docs/Migration and Transfer/Migration Tools/AWS Application Migration Service.md | 85 | 722 |
| docs/Migration and Transfer/Migration Tools/AWS DataSync.md | 118 | 1017 |
| docs/Migration and Transfer/Migration Tools/AWS Database Migration Service.md | 117 | 1037 |
| docs/Migration and Transfer/Migration Tools/AWS Migration Evaluator.md | 115 | 1044 |
| docs/Migration and Transfer/Migration Tools/AWS Migration Hub.md | 73 | 774 |
| docs/Migration and Transfer/Physical & Offline Migration/AWS Snow Family.md | 76 | 789 |
| docs/Networking and Content Delivery/CDN & DNS/AWS Route 53.md | 402 | 5065 |
| docs/Networking and Content Delivery/CDN & DNS/Amazon CloudFront.md | 628 | 7187 |
| docs/Networking and Content Delivery/Hybrid Connectivity/AWS PrivateLink.md | 87 | 1477 |
| docs/Networking and Content Delivery/Traffic Management/AWS Elastic Load Balancing.md | 464 | 5655 |
| docs/Networking and Content Delivery/Virtual Networking & Connectivity/AWS Direct Connect.md | 451 | 5943 |
| docs/Networking and Content Delivery/Virtual Networking & Connectivity/AWS Local Zones.md | 79 | 1214 |
| docs/Networking and Content Delivery/Virtual Networking & Connectivity/AWS Transit Gateway.md | 248 | 2517 |
| docs/Networking and Content Delivery/Virtual Networking & Connectivity/AWS VPN.md | 155 | 1537 |
| docs/Networking and Content Delivery/Virtual Networking & Connectivity/Amazon VPC.md | 718 | 8421 |
| docs/Security, Identity, and Compliance/Compliance & Governance/AWS Artifact.md | 80 | 891 |
| docs/Security, Identity, and Compliance/Compliance & Governance/AWS Audit Manager.md | 59 | 927 |
| docs/Security, Identity, and Compliance/Compliance & Governance/AWS Resource Access Manager.md | 80 | 1093 |
| docs/Security, Identity, and Compliance/Data Protection & Encryption/AWS Certificate Manager.md | 126 | 1584 |
| docs/Security, Identity, and Compliance/Data Protection & Encryption/AWS CloudHSM.md | 126 | 1443 |
| docs/Security, Identity, and Compliance/Data Protection & Encryption/AWS Key Management Service.md | 372 | 5648 |
| docs/Security, Identity, and Compliance/Data Protection & Encryption/AWS Macie.md | 109 | 1252 |
| docs/Security, Identity, and Compliance/Data Protection & Encryption/AWS Secrets Manager.md | 110 | 1635 |
| docs/Security, Identity, and Compliance/Identity & Access Management/AWS Directory Services.md | 162 | 1806 |
| docs/Security, Identity, and Compliance/Identity & Access Management/AWS IAM Identity Center.md | 80 | 1390 |
| docs/Security, Identity, and Compliance/Identity & Access Management/AWS Identity and Access Management.md | 578 | 4669 |
| docs/Security, Identity, and Compliance/Identity & Access Management/Amazon Cognito.md | 192 | 2841 |
| docs/Security, Identity, and Compliance/Network Security/AWS Firewall Manager.md | 68 | 879 |
| docs/Security, Identity, and Compliance/Network Security/AWS Network Firewall.md | 113 | 1376 |
| docs/Security, Identity, and Compliance/Network Security/AWS Shield.md | 85 | 1032 |
| docs/Security, Identity, and Compliance/Network Security/AWS WAF.md | 102 | 1537 |
| docs/Security, Identity, and Compliance/Security Monitoring & Threat Detection/AWS Security Hub.md | 107 | 1588 |
| docs/Security, Identity, and Compliance/Security Monitoring & Threat Detection/Amazon Detective.md | 91 | 1006 |
| docs/Security, Identity, and Compliance/Security Monitoring & Threat Detection/Amazon GuardDuty.md | 119 | 1606 |
| docs/Security, Identity, and Compliance/Security Monitoring & Threat Detection/Amazon Inspector.md | 84 | 1293 |
| docs/Storage/Backup & Disaster Recovery/AWS Backup.md | 69 | 943 |
| docs/Storage/Backup & Disaster Recovery/AWS Elastic Disaster Recovery.md | 104 | 1239 |
| docs/Storage/Backup & Disaster Recovery/AWS Storage Gateway.md | 112 | 1441 |
| docs/Storage/Object, Block, & File Storage/Amazon Elastic Block Storage.md | 290 | 4547 |
| docs/Storage/Object, Block, & File Storage/Amazon Elastic File System.md | 150 | 1810 |
| docs/Storage/Object, Block, & File Storage/Amazon FSx.md | 162 | 2061 |
| docs/Storage/Object, Block, & File Storage/Amazon S3.md | 1072 | 10498 |
| docs/intro.md | 281 | 874 |
