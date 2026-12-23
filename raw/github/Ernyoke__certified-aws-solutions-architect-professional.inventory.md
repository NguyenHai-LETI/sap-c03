# Inventory: Ernyoke/certified-aws-solutions-architect-professional

- URL: https://github.com/Ernyoke/certified-aws-solutions-architect-professional
- Local clone: `raw/github/Ernyoke__certified-aws-solutions-architect-professional/` (`git clone --depth 1`, .git kept)
- Commit: `046fb616d59645344e0aa496d5c2c18934d798e3`, 2025-01-05 15:08:45 +0200, "Emphasize that subnets can only be shared with accounts within the same AWS Organization"
- Stars/forks (REST API via curl; `gh` not installed): **659 stars, 369 forks**, pushed 2025-01-05, not archived. No recent activity (almost 2 years before today, 2026-12-23).

## License
- **No LICENSE file; GitHub API `license: null`. => All rights reserved by default. Reference only.**
- Third-party material: notes are derived from two paid courses (see below) - so even a permissive license from the repo owner could not clear them.
- Images: README says "All images present in the notes are taken from Adrian Cantrill's GitHub repository for his course". The linked repo `Ernyoke/aws-sa-pro` is a **fork** of `acantril/aws-sa-pro` ("Course Files for AWS Certified Solutions Architect - Professional - Adrian Cantrill", 833 stars), which GitHub reports as **MIT**-licensed. So the images' ultimate source is MIT (as per GitHub's detection - the license text/copyright holder was not read), but that does not license this repo's notes, and per-image rights (Cantrill's course diagrams) are not guaranteed by an MIT repo notice. Treat images as NOT reusable without re-checking; redraw.

## Basis / source claimed (README "Credits", verbatim)
> "These notes are based on the AWS Certified Solutions Architect - Professional course by Adrian Cantrill and on Ultimate AWS Certified Solutions Architect Professional 2021 by Stephane Maarek. All images present in the notes are taken from Adrian Cantrill's GitHub repository for his course."
- I.e. personal paraphrased/condensed notes of two commercial video courses (Cantrill SAP-C01-era course; Maarek 2021 = C01). Derivative of copyrighted course content => extra reason not to copy.
- Exam dumps: none (no question content at all).

## Size
- 115 Markdown files (incl. README), 6,035 lines, **~64,700 words**. Images: 74 (PNG/JPG in per-chapter `images/` dirs; 71 referenced from md). 16 chapter folders.
- Bullet-style notes, very terse (median page ~250 words; many services 70-200 words). Big pages: S3 3.8k words, DX 2.4k, Route 53 2.4k, EC2 2.6k, CloudFront 2.5k, VPC 2.1k, RDS 2.1k, CloudFormation 2.0k, Lambda 2.0k, DynamoDB 1.9k.

## Content map vs SAP-C03 domains (organised by Cantrill/Maarek section, not by exam domain)
- D1 Architecture/Implementation: ch 03 networking (VPC, VPN, TGW, BGP, Global Accelerator, DX, Route 53, PrivateLink), 04 storage, 05 compute (EC2, ELB, ASG, GWLB), 07 databases, 08 analytics, 09 containers & serverless (ECS, EKS, Lambda, API Gateway, SQS/SNS, EventBridge, Step Functions, MQ, AppSync...), 10 caching. No GenAI/Bedrock, VPC Lattice, Cloud WAN, multi-tenant.
- D2 Security/Compliance/Governance: ch 01 accounts (IAM, MFA, Organizations, STS, Policies, RAM), 02 identity (SAML, Identity Center, Cognito, Control Tower, AD Connector), 12 security (GuardDuty, Config, Inspector, KMS, CloudHSM, ACM, Parameter Store, Secrets Manager, Flow Logs, WAF/L7 firewalls, Shield, Network/DNS Firewall, Detective, Security Hub, Audit Manager, Macie). Reasonable breadth, shallow depth (GuardDuty 85 words, Detective 89, Secrets Manager 73).
- D3 Cost: ch 06 only - Billing, Cost Allocation Tags, Compute Optimizer (124 words), Trusted Advisor. No Budgets/Cost Explorer/Savings Plans pages. Very thin.
- D4 Resilience/Migration/BC: ch 11 (6R, DMS, VM migration, Storage Gateway, Snow, DataSync), ch 13 (DR architecture 949 words, DRS 140 words). No Backup, Resilience Hub, ARC, FIS.
- D5 Ops Excellence/Automation: ch 14 CloudFormation (2.0k), ch 15 (CI/CD, Beanstalk, OpsWorks, Proton, Service Catalog, SSM), ch 06 (CloudWatch, CloudTrail 429 words, X-Ray), EventBridge, SAM. No CDK, Health, Well-Architected Tool.

### AWS services with a dedicated page
MFA, IAM, Organizations, STS, Policies, RAM, Service Quotas, SAML, IAM Identity Center, Cognito, WorkSpaces, Control Tower, AD Connector, VPC, VPN, Transit Gateway, BGP, Global Accelerator, Direct Connect, Route 53, PrivateLink, FSx, EFS, S3, Macie, EBS/instance store, Transfer Family, EC2, ELB, ASG, GWLB, other compute (one page), CloudWatch, CloudTrail, X-Ray, Cost Allocation Tags, Trusted Advisor, Billing, Compute Optimizer, RDS, Aurora, DynamoDB, OpenSearch, Athena, Neptune, QLDB, Kinesis, EMR, Redshift, AWS Batch, QuickSight, other analytics (one page), ECS, EKS, SNS, SQS, MQ, Lambda, EventBridge, API Gateway, Step Functions, SWF, Mechanical Turk, Elastic Transcoder/MediaConvert, IoT, SAM, App Runner, AppSync, CloudFront, ElastiCache, 6R, DataSync, DMS, Snow family, Storage Gateway, VM migration, ACM, WAF/Shield/L7 firewalls, Audit Manager, CloudHSM, Config, Detective, GuardDuty, Inspector, KMS, Network & DNS Firewall, Parameter Store, Secrets Manager, Security Hub, Shield, VPC Flow Logs, DR architecture, Elastic Disaster Recovery, CloudFormation, CI/CD (CodeX), Elastic Beanstalk, OpsWorks, Proton, Service Catalog, Systems Manager, Comprehend, Device Farm, Forecast, Fraud Detector, Glue, Kendra, Kinesis Video Streams, Lex (+Connect), Polly, Rekognition, Textract, Transcribe, Translate.

## Practice questions
- **None.** (README has an "Exam Description"/"Preparation" section only.) No answers/explanations.

## Quality
- Depth: shallow-to-moderate; terse bullets; strong on networking (DX, VPN, Route 53), S3, CloudFront, CloudFormation, DR concepts; very thin elsewhere. Good for "how Cantrill/Maarek frame the topic" but not a standalone reference.
- Language: English.
- Exam version: **SAP-C01**. Inconsistent labelling: `_config.yml` title "(SAP-C01) Exam Notes", README title "(SAP-C02) Notes". Content is the 2021-era C01 syllabus (SWF, Mechanical Turk, OpsWorks, Elastic Transcoder, QLDB, Forecast, Fraud Detector; nothing from the 2022-2026 era - no Bedrock, Lattice, Resilience Hub, Verified Access...).
- Outdated red flags: README "Time: 190 minutes" (exam is 180 minutes since C02; C01 was 180 as well - the "190" looks like an error/mix-up); OpsWorks (EOL 2024-05-26), QLDB (end of support 2025-07-31), Forecast & Fraud Detector (closed to new customers), SWF/Mechanical Turk/Elastic Transcoder (legacy), Lambda page lists "Python 3.8" runtimes (deprecated), IO2 Block Express "currently in preview" (GA since 2021), no S3 strong consistency mention.
- Spot-checked facts (5): (1) "IO2 Block Express (currently in preview)" - OUTDATED/WRONG (GA July 2021). (2) Exam time 190 min - WRONG. (3) Direct Connect ports 1/10/100 Gbps - CORRECT (400 Gbps now also exists - incomplete). (4) gp3 baseline 3,000 IOPS/125 MiB/s, up to 16,000 IOPS & 1,000 MiB/s; gp2 burst 3,000 - CORRECT. (5) IAM Identity Center described as successor to AWS SSO - CORRECT. Also: Lambda page has no limits/numbers at all (gap); S3 page has no strong-consistency statement (pre-Dec-2020 framing absent, but also no updated one).
- Reusability: **reference only (no license; derivative of paid courses)**. Use only to see topic coverage/ordering; do not copy text or images.

## Markdown tree (lines / words)

| File | Lines | Words |
|---|---:|---:|
| 01-accounts/iam.md | 28 | 279 |
| 01-accounts/mfa.md | 10 | 72 |
| 01-accounts/organizations.md | 57 | 686 |
| 01-accounts/policies.md | 94 | 828 |
| 01-accounts/ram.md | 40 | 471 |
| 01-accounts/service-quotas.md | 20 | 203 |
| 01-accounts/sts.md | 34 | 291 |
| 02-identity/ad-connector.md | 23 | 283 |
| 02-identity/cognito.md | 17 | 163 |
| 02-identity/control-tower.md | 63 | 510 |
| 02-identity/identity-center.md | 18 | 151 |
| 02-identity/saml.md | 25 | 217 |
| 02-identity/workspaces.md | 25 | 265 |
| 03-networking/bgp.md | 20 | 251 |
| 03-networking/direct-connect.md | 204 | 2420 |
| 03-networking/global-accelerator.md | 15 | 215 |
| 03-networking/privatelink.md | 49 | 592 |
| 03-networking/route53.md | 224 | 2436 |
| 03-networking/transit-gateway.md | 52 | 587 |
| 03-networking/vpc.md | 163 | 2117 |
| 03-networking/vpn.md | 82 | 1063 |
| 04-storage/ebs.md | 93 | 1133 |
| 04-storage/efs.md | 23 | 307 |
| 04-storage/fsx.md | 85 | 927 |
| 04-storage/macie.md | 41 | 572 |
| 04-storage/s3.md | 292 | 3761 |
| 04-storage/transfer-family.md | 49 | 474 |
| 05-compute/asg.md | 105 | 1179 |
| 05-compute/aws-architecture.md | 25 | 158 |
| 05-compute/ec2.md | 213 | 2596 |
| 05-compute/elb.md | 138 | 1724 |
| 05-compute/gwlb.md | 34 | 461 |
| 05-compute/others.md | 26 | 253 |
| 06-monitoring/billing.md | 37 | 498 |
| 06-monitoring/cloudtrail.md | 27 | 429 |
| 06-monitoring/cloudwatch.md | 85 | 992 |
| 06-monitoring/compute-optimizer.md | 15 | 124 |
| 06-monitoring/cost-allocation-tags.md | 11 | 127 |
| 06-monitoring/trusted-advisor.md | 50 | 416 |
| 06-monitoring/xray.md | 18 | 224 |
| 07-databases/athena.md | 13 | 195 |
| 07-databases/aurora.md | 75 | 908 |
| 07-databases/dynamodb.md | 190 | 1871 |
| 07-databases/neptune.md | 13 | 103 |
| 07-databases/opensearch.md | 14 | 105 |
| 07-databases/quantum-ledger.md | 16 | 149 |
| 07-databases/rds.md | 160 | 2091 |
| 08-data-analytics/aws-batch.md | 35 | 372 |
| 08-data-analytics/emr.md | 54 | 605 |
| 08-data-analytics/kinesis.md | 64 | 595 |
| 08-data-analytics/others.md | 24 | 321 |
| 08-data-analytics/quicksight.md | 12 | 77 |
| 08-data-analytics/redshift.md | 57 | 811 |
| 09-containers-and-serverless/api-gateway.md | 108 | 1001 |
| 09-containers-and-serverless/app-runner.md | 11 | 75 |
| 09-containers-and-serverless/appsync.md | 47 | 182 |
| 09-containers-and-serverless/ecs.md | 49 | 601 |
| 09-containers-and-serverless/eks.md | 68 | 692 |
| 09-containers-and-serverless/eventbridge.md | 10 | 145 |
| 09-containers-and-serverless/iot.md | 56 | 462 |
| 09-containers-and-serverless/lambda.md | 178 | 1952 |
| 09-containers-and-serverless/mechanical-turk.md | 9 | 90 |
| 09-containers-and-serverless/mediaconvert.md | 19 | 165 |
| 09-containers-and-serverless/mq.md | 17 | 216 |
| 09-containers-and-serverless/sam.md | 11 | 119 |
| 09-containers-and-serverless/sns.md | 24 | 190 |
| 09-containers-and-serverless/sqs.md | 70 | 812 |
| 09-containers-and-serverless/step-functions.md | 26 | 263 |
| 09-containers-and-serverless/swf.md | 22 | 249 |
| 10-caching/cloudfront.md | 233 | 2544 |
| 10-caching/elasticache.md | 19 | 203 |
| 11-migrations/6r.md | 78 | 637 |
| 11-migrations/datasync.md | 24 | 204 |
| 11-migrations/dms.md | 31 | 385 |
| 11-migrations/snow.md | 45 | 434 |
| 11-migrations/storage-gateway.md | 66 | 714 |
| 11-migrations/vm-migration.md | 49 | 480 |
| 12-security-and-config/acm.md | 13 | 208 |
| 12-security-and-config/application-firewalls.md | 88 | 970 |
| 12-security-and-config/audit-manager.md | 7 | 100 |
| 12-security-and-config/cloudhsm.md | 27 | 377 |
| 12-security-and-config/config.md | 28 | 310 |
| 12-security-and-config/detective.md | 7 | 89 |
| 12-security-and-config/guard-duty.md | 10 | 85 |
| 12-security-and-config/inspector.md | 23 | 214 |
| 12-security-and-config/kms.md | 81 | 762 |
| 12-security-and-config/network-and-dns-firewall.md | 25 | 241 |
| 12-security-and-config/parameter-store.md | 12 | 133 |
| 12-security-and-config/secrets-manager.md | 8 | 73 |
| 12-security-and-config/security-hub.md | 23 | 278 |
| 12-security-and-config/shield.md | 27 | 354 |
| 12-security-and-config/vpc-flow-logs.md | 34 | 267 |
| 13-disaster-recovery/dr.md | 111 | 949 |
| 13-disaster-recovery/drs.md | 9 | 140 |
| 14-iac/cloudformation.md | 225 | 2021 |
| 15-deployment/cicd.md | 88 | 817 |
| 15-deployment/eb.md | 121 | 1245 |
| 15-deployment/opsworks.md | 30 | 348 |
| 15-deployment/proton.md | 12 | 115 |
| 15-deployment/service-catalog.md | 16 | 123 |
| 15-deployment/ssm.md | 45 | 456 |
| 16-other/comprehend.md | 12 | 115 |
| 16-other/device-farm.md | 9 | 127 |
| 16-other/forecast.md | 6 | 114 |
| 16-other/fraud-detector.md | 9 | 115 |
| 16-other/glue.md | 24 | 211 |
| 16-other/kendra.md | 19 | 160 |
| 16-other/kinesis-video-streams.md | 9 | 95 |
| 16-other/lex.md | 26 | 195 |
| 16-other/polly.md | 13 | 138 |
| 16-other/rekognition.md | 7 | 72 |
| 16-other/textract.md | 14 | 169 |
| 16-other/transcribe.md | 19 | 142 |
| 16-other/translate.md | 14 | 138 |
| README.md | 157 | 773 |
