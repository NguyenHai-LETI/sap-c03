# Inventory: Kotori0201/SAP  (Vietnamese SAP-C03 study plan + notes + mock exams)

- URL: https://github.com/Kotori0201/SAP
- Local clone: `raw/github/Kotori0201__SAP/` (`git clone --depth 1`, .git kept)
- Commit: `4af0409fe956be97a641c1e764e0cfa597dd5e7e`, 2026-12-14 01:38:53 UTC, "Add per-question practice files (LUYEN-TAP.md) for both mock exams"
- Stars/forks (REST API via curl; `gh` not installed): 0 stars, 0 forks, pushed 2026-12-14 (9 days before today) - a personal, actively-edited repo. Study progress checkboxes show only "Phần 01" done as of the last commit.

## License
- **No LICENSE file; GitHub API `license: null` => all rights reserved. Reference only.**
- Third-party derivation: `knowledge/README.md` and each section README say notes follow "Slide Stephane Maarek SAP v38" + the Udemy course sections (Maarek's course is commercial and written for SAP-C02), i.e. a personal rewrite of paid slides, plus self-written C03 additions. Another reason not to copy wholesale. No images in the repo (0), so no image-licence question.

## Basis / source claimed (verbatim)
- `01-lo-trinh-on-tap.md` "Nguồn học chính": "Udemy - Ultimate AWS Certified Solutions Architect Professional (Stephane Maarek) | Kiến thức cốt lõi (khóa viết cho SAP-C02, slide-based, không hands-on)"; "Exam guide SAP-C03 ... Danh sách task & dịch vụ in-scope"; "AWS Docs / FAQ / Skill Builder | Các chủ đề mới của C03 (section 16)".
- `knowledge/03-.../README.md`: "Nguồn: Slide Stephane Maarek SAP v38 (trang 174-317) + section Compute & Load Balancing trên Udemy, có bổ sung cập nhật AWS (🆕). Ghi chú viết lại để ôn tập."
- `knowledge/00-sap-c02-vs-c03.md`: "Nguồn: exam guide SAP-C03 và trang so sánh C02/C03 của AWS (đọc ngày 09/12/2026)", with links to the official AWS SAP-C03 exam guide / comparison / in-scope pages.
- Mock exams: "Đây là đề tự biên soạn để luyện tập, không phải câu hỏi thật của AWS. Một số chủ đề 🆕 ... dựa trên kiến thức tới giữa 2026 - hãy đối chiếu tài liệu AWS mới nhất." and section 🆕 files say "Nội dung viết từ kiến thức về tài liệu AWS tới giữa 2026 - nên đối chiếu tài liệu mới nhất." (The new-C03 material is AI/self-authored from memory, not verified against live docs - the author says so.)
- Exam dumps: **none** - explicitly self-authored questions; also mentions Tutorials Dojo / Maarek's Udemy tests only as *suggested external sources* in `02-lich-thi-thu.md` (no copied content found).

## Size
- 172 Markdown files, 22,554 lines, **~188,000 words**, 0 images (tables, bullet lists, emoji markers; some JSON policy snippets).
- Structure: `01-lo-trinh-on-tap.md` (8-week day-by-day plan, exam 2027-01-30 or Feb), `02-lich-thi-thu.md` (mock schedule), `notes/mistakes.md` (empty template), `knowledge/` (16 section folders, each with README (definitions + scenario cheat-sheet + traps), topic files each starting with a "📖 Định nghĩa" table, TONG-KET.md (summary/comparison tables), ON-TAP.md (20 questions)), `mock-exam/` and `mock-exam-2/` (75 q each).
- Notation: 🆕 = beyond Maarek slides / C03-new; ⛔ = out of SAP-C03 scope per exam guide.

## Content map vs SAP-C03 domains
Unique: it is the only one of the 4 repos built around the **5-domain SAP-C03** structure (weights 25/25/15/15/20, task statements 1.1-5.x mapped to sections in `knowledge/00-sap-c02-vs-c03.md`; every mock question is tagged D1-D5; DAP-AN scores per domain).
- D1 Architecture (25%): sections 03 compute/LB/API/Route 53, 04 storage, 05 caching/CloudFront, 06 databases, 07 service communication (Step Functions, SQS, MQ, SNS), 08 data engineering, 13 VPC, **14 ML & GenAI (Bedrock, Knowledge Bases, Guardrails, AgentCore, RAG, SageMaker, Amazon Q)**, 16 (multi-tenant SaaS, Lambda durable functions, WebSocket API, ECR lifecycle, EKS/ECS Anywhere, VPC Lattice, ECS Service Connect, IPv6, Cloud WAN).
- D2 Security (25%): 01 identity & federation (IAM, boundaries, Access Analyzer, STS, SAML, Directory Service, Organizations, SCP evaluation, Identity Center, Control Tower, RAM), 02 security (CloudTrail, KMS incl. post-quantum, Parameter Store/Secrets Manager, ACM, CloudHSM, S3/RDS security, Shield/WAF/Firewall Manager, Inspector/Config/GuardDuty, Security Hub/Detective), 16 (Roles Anywhere, Verified Access/Permissions, Security Lake, RCP, zero trust).
- D3 Cost (15%): 11 (tags, Trusted Advisor, Service Quotas, EC2 pricing/Savings Plans/RI, S3 cost, Budgets, Cost Explorer, Compute Optimizer) + 16/06 (**Database Savings Plans, Cost Categories**, AI cost, split cost allocation, per-tenant cost) + 04 storage cost architecture.
- D4 Resilience/Migration/BC (15%): 12 (7R, Storage Gateway, Snow, DMS/SCT, Discovery/MGN/DRS/Evaluator, DR & resilience, Backup) + 16/07 (**FIS, Resilience Hub, Application Recovery Controller, snapshot lock/ransomware**).
- D5 Ops Excellence/Automation (20%): 09 monitoring (CloudWatch metrics/logs/Synthetics, EventBridge, X-Ray, Health), 10 deployment (Beanstalk, CodeDeploy, CloudFormation/SAM/CDK/Service Catalog, Systems Manager/Cloud Map), 15/01 CI/CD & Image Builder, 16/08 (**policy-as-code, SLO, CloudFormation Hooks, Application Signals, RUM, DevSecOps multi-account**).
- Out-of-scope (⛔) older services (IoT, WorkSpaces/AppStream, SES, Pinpoint, Kinesis Video, Device Farm, individual AI services) kept as low-priority stubs.

### AWS services with a dedicated topic file / section
IAM, Access Analyzer, STS, Identity federation (SAML/OIDC), Directory Service, Organizations (+SCP), IAM Identity Center, Control Tower, RAM; CloudTrail, KMS, Parameter Store, Secrets Manager, ACM, CloudHSM, S3 security, RDS security, Shield, WAF, Firewall Manager, Inspector, Config, GuardDuty, Security Hub, Detective, EC2 Instance Connect; EC2, HPC (EFA, ParallelCluster), Auto Scaling, Spot/Spot Fleet, ECS/Fargate/ECR (+Service Connect), EKS (+Anywhere), Lambda, ELB, API Gateway, AppSync, Route 53, Global Accelerator, Outposts, Wavelength, Local Zones; EBS/instance store, EFS, S3 (classes/replication/events/performance/Express One Zone), FSx, DataSync, Data Exchange, Transfer Family; CloudFront (+Functions, Lambda@Edge), ElastiCache; DynamoDB, OpenSearch, RDS, Aurora, DocumentDB, Timestream; Step Functions, SQS, Amazon MQ, SNS; Kinesis/Firehose/Flink, MSK, AWS Batch, EMR, Glue/Lake Formation, Redshift, Athena, QuickSight; CloudWatch (metrics/alarms/Synthetics/Logs), EventBridge, X-Ray, Health; Elastic Beanstalk, CodeDeploy, CloudFormation, SAM, CDK, Service Catalog, Systems Manager, Cloud Map, Image Builder/CodePipeline; Trusted Advisor, Service Quotas, tags, Savings Plans/RI, Budgets, Cost Explorer, Compute Optimizer; Storage Gateway, Snow Family, DMS/SCT, Application Discovery/MGN/DRS/Migration Evaluator, AWS Backup; VPC, peering, TGW, endpoints/PrivateLink, Site-to-Site/Client VPN, Direct Connect (+MACsec), Flow Logs, Network Firewall, VPC Lattice, IPAM; Bedrock (+Knowledge Bases, Guardrails, AgentCore), AI services (Rekognition/Comprehend/etc.), SageMaker, Amazon Q; WorkSpaces/AppStream/Device Farm, Kinesis Video, IoT Core, SES/Pinpoint/Macie; section 16 C03 additions (Roles Anywhere, Verified Access, Verified Permissions, Security Lake, Cloud WAN, MemoryDB, Clean Rooms, Database Savings Plans, FIS, Resilience Hub, ARC, CloudFormation Hooks, Application Signals, RUM).

## Practice questions
- **470 unique questions, all with answers and explanations (Vietnamese explanations):**
  - 16 x `ON-TAP.md` = **320** scenario questions (20 per section, 4 options, collapsed `<details>` answer with 1-3 line explanation).
  - `mock-exam/` = **75** (Vietnamese stem); `mock-exam-2/` = **75** (English stem, Vietnamese explanations). Domain-tagged D1-D5, with "(Chọn HAI)/(Choose TWO)" multi-select items, weights matched to C03 (19/19/11/11/15), per-question explanations explain each wrong option, link back to the study section.
  - `LUYEN-TAP.md` in each mock folder re-formats the same 75 questions (not extra questions).
- No questions copied from real exams; all self-authored (stated). Correctness of every answer not audited by me; the two sampled mock answers (SCP at root to block LeaveOrganization/StopLogging; DMS full-load+CDC for MySQL->Aurora MySQL) are correct. Author warns C03-new topics need verification.

## Quality
- Depth: good, systematic study-note depth (about 500-1,500 words per topic file, many "số cần nhớ" tables, trade-off tables, "đề hỏi X -> chọn Y" cheat-sheets). Mix of compressed Maarek-slide material and AI-written C03 additions. Uniform template makes it very reusable as a *structure* (definitions -> comparison -> traps -> 20 Qs).
- Language: **Vietnamese** (mock #2 stems in English). Technical terms kept in English - directly relevant to the Vietnamese target doc set.
- Exam version: **SAP-C03** (the only C03-aware repo; includes C02-vs-C03 comparison, Nov-17-2026 cut-over, new in-scope/out-of-scope services).
- Outdated/doubtful red flags: little is outdated (author updates to mid/late 2026). Open concerns: (a) C03-new content is written "from memory to mid-2026" and not source-verified (author says so); (b) the notes rest on C02-era Maarek slides v38; (c) possible small factual slips (below); (d) the repo is a live personal workspace (progress checkboxes, personal exam dates) - will change.
- Spot-checked facts (5):
  1. Lambda "~2 vCPU at 1,769 MB, 6 vCPU at 10,240 MB" (`knowledge/03-compute-load-balancing/07-lambda.md`) - **DOUBTFUL/WRONG for the first half**: 1,769 MB = 1 vCPU (AWS docs); 6 vCPU at 10,240 MB is right. Other Lambda limits (128-10,240 MB, 15 min, 10 GB /tmp, 10 GB image) correct.
  2. Placement groups: spread 7 instances/AZ; Spot up to 90% off with 2-minute notice - CORRECT.
  3. API Gateway "29 s timeout, 10 MB payload" (TONG-KET 03) - PARTLY OUTDATED: since 2024 Regional/private REST APIs can raise the integration timeout above 29 s (default still 29 s).
  4. Database Savings Plans "1-year commitment, up to 35%, covers Aurora/RDS/DynamoDB/ElastiCache/DocumentDB/Neptune/Keyspaces/Timestream/DMS" - matches the Dec 2025 announcement (plausible/CORRECT; list "may still expand").
  5. Direct Connect MACsec for dedicated 10/100/400 Gbps; Pinpoint end-of-support flagged with "kiểm tra lại" - CORRECT/ appropriately hedged. Access Analyzer policy generation from up to 90 days CloudTrail - CORRECT.
- Reusability: **reference only (no license; derived from paid Maarek slides)**. Best used as the structural/topic template and as a checklist of C03 topics; any reuse of text needs the author's permission. Questions here are the only ones in this set that are SAP-C03-aligned and domain-tagged.

## Markdown tree (lines / words)

| File | Lines | Words |
|---|---:|---:|
| 01-lo-trinh-on-tap.md | 133 | 1535 |
| 02-lich-thi-thu.md | 50 | 620 |
| README.md | 35 | 434 |
| knowledge/00-sap-c02-vs-c03.md | 169 | 2050 |
| knowledge/01-identity-federation/01-iam-va-policy.md | 111 | 1043 |
| knowledge/01-identity-federation/02-role-vs-resource-based-policy.md | 26 | 259 |
| knowledge/01-identity-federation/03-permission-boundaries.md | 32 | 231 |
| knowledge/01-identity-federation/04-iam-access-analyzer.md | 25 | 254 |
| knowledge/01-identity-federation/05-aws-sts.md | 92 | 809 |
| knowledge/01-identity-federation/06-identity-federation.md | 68 | 710 |
| knowledge/01-identity-federation/07-directory-services.md | 59 | 683 |
| knowledge/01-identity-federation/08-aws-organizations.md | 67 | 601 |
| knowledge/01-identity-federation/09-scp-va-policy-evaluation.md | 117 | 1129 |
| knowledge/01-identity-federation/10-iam-identity-center.md | 39 | 392 |
| knowledge/01-identity-federation/11-aws-control-tower.md | 47 | 460 |
| knowledge/01-identity-federation/12-aws-ram.md | 44 | 460 |
| knowledge/01-identity-federation/ON-TAP.md | 286 | 1501 |
| knowledge/01-identity-federation/README.md | 82 | 972 |
| knowledge/01-identity-federation/TONG-KET.md | 103 | 887 |
| knowledge/02-security/01-cloudtrail.md | 99 | 931 |
| knowledge/02-security/02-kms.md | 107 | 1315 |
| knowledge/02-security/03-parameter-store-va-secrets-manager.md | 94 | 864 |
| knowledge/02-security/04-ssl-tls-acm.md | 80 | 940 |
| knowledge/02-security/05-cloudhsm.md | 68 | 669 |
| knowledge/02-security/06-s3-security.md | 136 | 1349 |
| knowledge/02-security/07-rds-security.md | 46 | 374 |
| knowledge/02-security/08-ddos-shield-waf-firewall-manager.md | 135 | 1336 |
| knowledge/02-security/09-inspector-config-guardduty.md | 93 | 924 |
| knowledge/02-security/10-iam-conditions-va-ec2-instance-connect.md | 71 | 578 |
| knowledge/02-security/11-security-hub-va-detective.md | 64 | 526 |
| knowledge/02-security/ON-TAP.md | 286 | 1252 |
| knowledge/02-security/README.md | 101 | 1123 |
| knowledge/02-security/TONG-KET.md | 109 | 970 |
| knowledge/03-compute-load-balancing/01-ec2.md | 115 | 1184 |
| knowledge/03-compute-load-balancing/02-hpc.md | 71 | 701 |
| knowledge/03-compute-load-balancing/03-auto-scaling.md | 108 | 965 |
| knowledge/03-compute-load-balancing/04-spot-instances-va-spot-fleet.md | 62 | 581 |
| knowledge/03-compute-load-balancing/05-ecs-fargate-ecr.md | 139 | 1284 |
| knowledge/03-compute-load-balancing/06-eks.md | 80 | 718 |
| knowledge/03-compute-load-balancing/07-lambda.md | 131 | 1196 |
| knowledge/03-compute-load-balancing/08-elastic-load-balancing.md | 120 | 1115 |
| knowledge/03-compute-load-balancing/09-api-gateway.md | 156 | 1357 |
| knowledge/03-compute-load-balancing/10-appsync.md | 43 | 344 |
| knowledge/03-compute-load-balancing/11-route-53.md | 155 | 1430 |
| knowledge/03-compute-load-balancing/12-global-accelerator.md | 54 | 479 |
| knowledge/03-compute-load-balancing/13-so-sanh-kien-truc.md | 58 | 669 |
| knowledge/03-compute-load-balancing/14-outposts-wavelength-local-zones.md | 74 | 686 |
| knowledge/03-compute-load-balancing/ON-TAP.md | 286 | 1034 |
| knowledge/03-compute-load-balancing/README.md | 118 | 1263 |
| knowledge/03-compute-load-balancing/TONG-KET.md | 125 | 1095 |
| knowledge/04-storage/01-ebs-va-instance-store.md | 112 | 1159 |
| knowledge/04-storage/02-efs.md | 102 | 862 |
| knowledge/04-storage/03-s3-storage-classes-replication-events.md | 97 | 981 |
| knowledge/04-storage/04-s3-performance-va-analytics.md | 93 | 777 |
| knowledge/04-storage/05-fsx.md | 115 | 917 |
| knowledge/04-storage/06-datasync.md | 57 | 491 |
| knowledge/04-storage/07-data-exchange-va-transfer-family.md | 60 | 595 |
| knowledge/04-storage/08-kien-truc-va-chi-phi-storage.md | 73 | 613 |
| knowledge/04-storage/ON-TAP.md | 286 | 1017 |
| knowledge/04-storage/README.md | 98 | 1038 |
| knowledge/04-storage/TONG-KET.md | 98 | 891 |
| knowledge/05-caching/01-cloudfront.md | 145 | 1303 |
| knowledge/05-caching/02-cloudfront-functions-va-lambda-edge.md | 98 | 883 |
| knowledge/05-caching/03-elasticache.md | 70 | 583 |
| knowledge/05-caching/04-xu-ly-tai-cuc-lon.md | 58 | 515 |
| knowledge/05-caching/ON-TAP.md | 286 | 1026 |
| knowledge/05-caching/README.md | 65 | 637 |
| knowledge/05-caching/TONG-KET.md | 75 | 617 |
| knowledge/06-databases/01-dynamodb.md | 128 | 1163 |
| knowledge/06-databases/02-opensearch.md | 57 | 493 |
| knowledge/06-databases/03-rds.md | 117 | 1019 |
| knowledge/06-databases/04-aurora.md | 147 | 1218 |
| knowledge/06-databases/ON-TAP.md | 286 | 987 |
| knowledge/06-databases/README.md | 73 | 699 |
| knowledge/06-databases/TONG-KET.md | 81 | 760 |
| knowledge/07-service-communication/01-step-functions.md | 127 | 1097 |
| knowledge/07-service-communication/02-sqs.md | 101 | 903 |
| knowledge/07-service-communication/03-amazon-mq.md | 52 | 390 |
| knowledge/07-service-communication/04-sns.md | 122 | 947 |
| knowledge/07-service-communication/ON-TAP.md | 286 | 985 |
| knowledge/07-service-communication/README.md | 70 | 692 |
| knowledge/07-service-communication/TONG-KET.md | 80 | 739 |
| knowledge/08-data-engineering/01-kinesis-firehose-flink.md | 103 | 898 |
| knowledge/08-data-engineering/02-msk.md | 66 | 530 |
| knowledge/08-data-engineering/03-aws-batch.md | 82 | 709 |
| knowledge/08-data-engineering/04-emr.md | 83 | 680 |
| knowledge/08-data-engineering/05-glue-va-lakehouse.md | 61 | 599 |
| knowledge/08-data-engineering/06-redshift.md | 100 | 815 |
| knowledge/08-data-engineering/07-documentdb-timestream.md | 66 | 477 |
| knowledge/08-data-engineering/08-athena-quicksight.md | 88 | 683 |
| knowledge/08-data-engineering/09-kien-truc-pipeline-va-so-sanh.md | 93 | 803 |
| knowledge/08-data-engineering/ON-TAP.md | 286 | 1072 |
| knowledge/08-data-engineering/README.md | 88 | 839 |
| knowledge/08-data-engineering/TONG-KET.md | 97 | 900 |
| knowledge/09-monitoring/01-cloudwatch-metrics-alarms-synthetics.md | 83 | 710 |
| knowledge/09-monitoring/02-cloudwatch-logs.md | 87 | 643 |
| knowledge/09-monitoring/03-eventbridge.md | 74 | 557 |
| knowledge/09-monitoring/04-xray-va-health.md | 63 | 539 |
| knowledge/09-monitoring/ON-TAP.md | 286 | 979 |
| knowledge/09-monitoring/README.md | 60 | 525 |
| knowledge/09-monitoring/TONG-KET.md | 61 | 505 |
| knowledge/10-deployment-instance-management/01-elastic-beanstalk.md | 62 | 480 |
| knowledge/10-deployment-instance-management/02-codedeploy.md | 67 | 476 |
| knowledge/10-deployment-instance-management/03-cloudformation-sam-cdk-service-catalog.md | 126 | 974 |
| knowledge/10-deployment-instance-management/04-systems-manager-va-cloud-map.md | 107 | 854 |
| knowledge/10-deployment-instance-management/ON-TAP.md | 286 | 996 |
| knowledge/10-deployment-instance-management/README.md | 63 | 536 |
| knowledge/10-deployment-instance-management/TONG-KET.md | 73 | 605 |
| knowledge/11-cost-control/01-tags-trusted-advisor-service-quotas.md | 83 | 743 |
| knowledge/11-cost-control/02-ec2-pricing-savings-plans-ri.md | 57 | 467 |
| knowledge/11-cost-control/03-s3-cost-optimization.md | 72 | 535 |
| knowledge/11-cost-control/04-budgets-cost-explorer-compute-optimizer.md | 83 | 662 |
| knowledge/11-cost-control/ON-TAP.md | 286 | 999 |
| knowledge/11-cost-control/README.md | 58 | 548 |
| knowledge/11-cost-control/TONG-KET.md | 68 | 629 |
| knowledge/12-migration-dr/01-chien-luoc-7r.md | 49 | 516 |
| knowledge/12-migration-dr/02-storage-gateway.md | 80 | 693 |
| knowledge/12-migration-dr/03-snow-family.md | 69 | 563 |
| knowledge/12-migration-dr/04-dms-sct.md | 81 | 612 |
| knowledge/12-migration-dr/05-discovery-mgn-drs-evaluator.md | 79 | 784 |
| knowledge/12-migration-dr/06-disaster-recovery-va-resilience.md | 95 | 966 |
| knowledge/12-migration-dr/07-aws-backup.md | 59 | 436 |
| knowledge/12-migration-dr/ON-TAP.md | 286 | 1049 |
| knowledge/12-migration-dr/README.md | 78 | 689 |
| knowledge/12-migration-dr/TONG-KET.md | 83 | 741 |
| knowledge/13-vpc/01-vpc-co-ban.md | 99 | 828 |
| knowledge/13-vpc/02-vpc-peering-transit-gateway.md | 76 | 661 |
| knowledge/13-vpc/03-vpc-endpoints-privatelink.md | 106 | 830 |
| knowledge/13-vpc/04-site-to-site-vpn-client-vpn.md | 81 | 680 |
| knowledge/13-vpc/05-direct-connect.md | 113 | 887 |
| knowledge/13-vpc/06-vpc-flow-logs-network-firewall.md | 110 | 859 |
| knowledge/13-vpc/07-vpc-lattice-va-ipam.md | 60 | 596 |
| knowledge/13-vpc/ON-TAP.md | 286 | 1083 |
| knowledge/13-vpc/README.md | 79 | 721 |
| knowledge/13-vpc/TONG-KET.md | 102 | 927 |
| knowledge/14-machine-learning-genai/01-amazon-bedrock.md | 137 | 1569 |
| knowledge/14-machine-learning-genai/02-ai-services.md | 115 | 1142 |
| knowledge/14-machine-learning-genai/03-sagemaker-va-amazon-q.md | 67 | 681 |
| knowledge/14-machine-learning-genai/ON-TAP.md | 286 | 1057 |
| knowledge/14-machine-learning-genai/README.md | 69 | 659 |
| knowledge/14-machine-learning-genai/TONG-KET.md | 76 | 735 |
| knowledge/15-other-services/01-cicd-va-ec2-image-builder.md | 76 | 701 |
| knowledge/15-other-services/02-workspaces-appstream-device-farm.md | 90 | 714 |
| knowledge/15-other-services/03-kinesis-video-va-iot-core.md | 62 | 550 |
| knowledge/15-other-services/04-ses-pinpoint-macie.md | 71 | 592 |
| knowledge/15-other-services/05-chien-luoc-lam-bai-sap.md | 104 | 966 |
| knowledge/15-other-services/ON-TAP.md | 286 | 1097 |
| knowledge/15-other-services/README.md | 58 | 533 |
| knowledge/15-other-services/TONG-KET.md | 64 | 537 |
| knowledge/16-c03-bo-sung/01-multi-tenant-va-cloud-native-moi.md | 112 | 1155 |
| knowledge/16-c03-bo-sung/02-identity-va-zero-trust.md | 94 | 935 |
| knowledge/16-c03-bo-sung/03-security-governance-compliance.md | 91 | 992 |
| knowledge/16-c03-bo-sung/04-network-c03.md | 64 | 708 |
| knowledge/16-c03-bo-sung/05-data-va-database-c03.md | 71 | 787 |
| knowledge/16-c03-bo-sung/06-cost-c03.md | 98 | 1147 |
| knowledge/16-c03-bo-sung/07-resilience-c03.md | 65 | 763 |
| knowledge/16-c03-bo-sung/08-ops-devsecops-observability-c03.md | 102 | 1174 |
| knowledge/16-c03-bo-sung/ON-TAP.md | 286 | 2081 |
| knowledge/16-c03-bo-sung/README.md | 65 | 776 |
| knowledge/16-c03-bo-sung/TONG-KET.md | 103 | 1120 |
| knowledge/README.md | 33 | 450 |
| mock-exam-2/DAP-AN.md | 509 | 5419 |
| mock-exam-2/DE-THI.md | 616 | 9293 |
| mock-exam-2/LUYEN-TAP.md | 1596 | 14908 |
| mock-exam-2/PHIEU-TRA-LOI.md | 54 | 558 |
| mock-exam-2/README.md | 49 | 538 |
| mock-exam/DAP-AN.md | 509 | 4692 |
| mock-exam/DE-THI.md | 617 | 6844 |
| mock-exam/LUYEN-TAP.md | 1597 | 11733 |
| mock-exam/PHIEU-TRA-LOI.md | 44 | 514 |
| mock-exam/README.md | 39 | 498 |
| notes/mistakes.md | 6 | 43 |
