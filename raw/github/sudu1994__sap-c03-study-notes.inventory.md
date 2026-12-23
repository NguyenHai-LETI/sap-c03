# Inventory: sudu1994/sap-c03-study-notes

| Field | Value |
|---|---|
| URL | https://github.com/sudu1994/sap-c03-study-notes |
| Local path | raw/github/sudu1994__sap-c03-study-notes/ (shallow clone, .git kept) |
| Commit | `5986e76241debf531a125c922b39c4172bfca6e1`, 2026-12-02T16:46:15+09:00 ("Expand architecture basics into plain-English primer; update README study guide") |
| Repo created / last push | 2026-11-19 / 2026-12-02 |
| Stars / forks | 1 / 0 (GitHub REST API, unauthenticated; `gh` CLI was not installed) |
| LICENSE | **NONE** (no LICENSE file, API reports no license). Default copyright applies: all rights reserved. Do not copy text verbatim into a published doc set; use only as a read-only reference and re-write from AWS sources. |
| Language | English |
| Size | 9 files, 3,904 lines, ~46.7k words (~527 KB) |

## Claimed source / basis
README: "Self-contained study notes for SAP-C03 (in use from November 17, 2026; SAP-C02 retired November 16, 2026), built from the official exam guide and its in-scope service list. Every term is defined where it's used."
- Structure follows official task/skill numbering (skill 1.1.1 ... 5.4.5). No mention of a paid course, no exam dumps, no "real exam question" wording found (grepped dump/actual exam/braindump/Udemy/Cantrill/Tutorials Dojo/Whizlabs: nothing relevant). Looks like AI-assisted / original prose built from the exam guide. No sources or URL citations per fact.
- Cross-tags `[also: SAA, ANS, DOP, SOA, DVA, SCS, MLA, DEA, AIP]` indicate the author maintains a sibling series of notes repos.
- Formatting quirk: the whole corpus is written in "bionic reading" markup (`<b>Ea</b>ch <b>wo</b>rd`) - about 2,400 `<b>` tags. Must be stripped (`sed 's#</\?b>##g'`) before ingestion. Words stay intact.

## File tree (markdown) - lines / words
| File | Lines | Words |
|---|---|---|
| README.md | 35 | 377 |
| 00-abbreviations-glossary.md | 218 | 1,606 |
| 00-architecture-basics.md | 383 | 4,026 |
| 01-architecture-design.md | 1,130 | 15,685 |
| 02-security-compliance-governance.md | 635 | 7,860 |
| 03-cost-optimized-architecture.md | 440 | 5,149 |
| 04-resilience-migration-continuity.md | 430 | 4,788 |
| 05-operational-excellence-automation.md | 445 | 5,219 |
| 06-cheat-sheet.md | 188 | 2,021 |
| **Total** | **3,904** | **46,731** |

## Content map (uses the official C03 split, 25/25/15/15/20)
- 00-architecture-basics: cross-domain 101 layer (idempotency, sagas, tenancy, BGP, consistency, RPO/RTO, SLO, RAG, agents, guardrails, PQC). 00-glossary: A-Z abbreviations.
- **D1** (01): 1.1 messaging, stateless, serverless pipelines, durable workflows, cross-account events, ECS/EKS/Fargate, VPC Lattice/Service Connect, ECR, scaling, ingress, edge compute, WebSockets, multi-tenant SaaS (silo/pool/bridge); 1.2 Bedrock multi-account, agents/AgentCore, SageMaker AI inference, RAG; 1.3 DX/VPN resiliency, DataSync/Storage Gateway/Transfer, legacy integration, hybrid DNS, Outposts/Local Zones; 1.4 multi-VPC, IPAM, Network Firewall/WAF/GWLB, IPv6, global routing; 1.5 lakehouse/Iceberg/Lake Formation, analytics, DB choice/HA, storage, caching, catalogs/data sharing.
- **D2** (02): 2.1 IAM Identity Center/SAML/SCIM, Cognito, least privilege, data perimeters, Roles Anywhere; 2.2 KMS, ACM/Private CA, CloudHSM, PQC (ML-KEM/ML-DSA); 2.3 Organizations/Control Tower, org logging incl. AI, RAM, SCP/RCP/declarative policies, Config/Security Hub, Inspector/patching; 2.4 data protection, sovereignty, audit trails, residency, Artifact/Audit Manager, threat modeling; 2.5 Bedrock Guardrails, AgentCore Identity, human-in-the-loop Step Functions.
- **D3** (03): purchase options, Graviton/Step Functions cost, rightsizing, AI/ML cost, data-transfer pricing, CloudFront/endpoints/NAT/TGW costs, replication cost, tagging/CUR/chargeback/Budgets/Anomaly, S3 tiering, EBS, DB cost, backup retention, observability cost.
- **D4** (04): 7 Rs, discovery/waves (AWS Transform, Application Discovery), MGN rehost, DMS/SCT, replatform, refactor, mainframe/.NET modernization; DR strategies, Elastic Disaster Recovery, multi-Region DR, DR testing, multi-cluster containers; AWS Backup governance, failover tests, Resilience Hub, ransomware/Vault Lock, chaos engineering/FIS.
- **D5** (05): CloudFormation/CDK, policy-as-code, secrets in IaC, StackSets; CodePipeline/CI-CD, signing/scanning, artifact promotion, AI eval in pipelines, deployment strategies; OpenTelemetry/ADOT, Container Insights, log aggregation, alerting, AI/ML metrics, RUM/synthetics, SLOs; Health/capacity, safe remediation, scaling, self-healing, SSM Automation runbooks.
- 06-cheat-sheet: keyword-to-answer decoder per domain, top 12 traps, numbers table.
- Each domain file ends with "Gotchas and exam traps" and "Quick-recall summary".

## Practice questions
**None.** No question bank; only a "How SAP questions are built" explainer and ~110 "Exam traps" keyword to answer bullets. (README does not promise questions.)

## Quality notes
- Depth: explanatory, beginner-friendly ("what it is, why it exists, how it works, how to choose, comparison, exam traps"). Longest and most thorough of the four; reads like a textbook with decision rules. High signal, many comparison tables.
- Terminology is current for C03 (Bedrock AgentCore, RCPs, declarative policies, PQC, Lambda durable functions, VPC Lattice, AWS Transform, X-Ray to OpenTelemetry).
- Spot checks (5 verified correct): KMS rotation 90-2,560 days default 365; Spot up to 90% / Compute SP 66% / EC2 SP 72%; Lambda 15 min / 10 GB and 1,000 concurrency per 10 s scale rate; SQS FIFO 300 TPS per API (3,000 batched); Backup cold storage >= 90 days, S3 min storage durations 30/90/180.
- Doubtful / to verify against AWS docs before reuse:
  1. **Passing score "720"** (README exam facts + cheat sheet). The official SAP-C03 exam guide (fetched 2026-12-23) says minimum passing score is **750**. Wrong.
  2. "AWS Transform MGN (formerly AWS Application Migration Service)" - rebrand claim; verify against current AWS docs before using the name.
  3. "CodeCommit is available only to existing customers" - may be outdated (AWS reportedly reopened it to new customers late 2025); verify.
  4. Aurora Global Database "up to 10 secondary Regions" - verify current limit (historically 5).
  5. "AWS Migration Hub Refactor Spaces" mentioned as past/packaged - minor; Refactor Spaces status should be verified.
- No obvious retired-service misuse otherwise.

## C03-specific coverage
All present with dedicated sections: Bedrock (68 mentions), AgentCore (23), Guardrails, Knowledge Bases/RAG, SageMaker AI, VPC Lattice + ECS Service Connect, Iceberg/Lake Formation/S3 Tables, Clean Rooms (5), Resilience Hub (7), FIS/chaos engineering (18), ML-KEM/ML-DSA PQC, Lambda durable functions/Step Functions, RCPs and declarative policies, AWS Transform (VMware, mainframe, .NET), IPv6 dual stack, Application Signals, Verified Permissions, Audit Manager.

## Verdict
Best content base of the four for **concept coverage and C03 topicality**, but **no license**, so it is a read-only reference: re-derive facts independently, do not copy prose/tables. Fix the 720 vs 750 error if cross-referenced.
