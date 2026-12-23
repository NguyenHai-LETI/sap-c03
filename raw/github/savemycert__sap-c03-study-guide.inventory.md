# Inventory: savemycert/sap-c03-study-guide

| Field | Value |
|---|---|
| URL | https://github.com/savemycert/sap-c03-study-guide |
| Local path | raw/github/savemycert__sap-c03-study-guide/ (shallow clone, .git kept) |
| Commit | `c0eda72ccae187a9beceea975b26d7be1a0d0595`, 2026-12-12T09:06:55+05:30 |
| Repo created / last push | 2026-12-12 / 2026-12-12 |
| Stars / forks | 0 / 0 (GitHub REST API; `gh` CLI not installed) |
| LICENSE | **CC BY 4.0** (Creative Commons Attribution 4.0 International). Reuse and adaptation OK, including commercial, **provided credit to "SaveMyCert" with link https://www.savemycert.com/** and indication of changes. |
| Language | English |
| Size | 4 files, 1,031 lines md, ~15.1k words (~131 KB) |

## Claimed source / basis
README: "A free, open study guide ... It covers every domain and topic in the official exam guide as a checklist, lists the facts worth memorizing, and links each topic to a full free lesson." "This guide is generated from the SaveMyCert content library" (CONTRIBUTING). Disclaimer: "independent study resource ... not affiliated with AWS. Exam domains and weights are taken from the official exam guide".
- Commercial funnel: every topic links to savemycert.com lessons (UTM-tagged), practice questions and paid mocks; this repo is the free teaser. The full lessons are NOT in the repo (links only).
- The per-topic "skills" paragraphs reproduce the **official exam guide task statements** nearly verbatim (AWS text; fine for reference, but it is AWS content, not the author's).
- No exam-dump claim; the 20 questions are scenario-style and look originally written (AI-generated/editorial quality), "Must know" facts are original phrasing.

## File tree (markdown) - lines / words
| File | Lines | Words |
|---|---|---|
| README.md | 217 | 5,307 |
| sample-questions.md | 806 | 9,731 |
| CONTRIBUTING.md | 8 | 94 |
| **Total** | **1,031** | **15,132** |
(+ LICENSE text)

## Content map (official C03 five-domain split, 22 topics)
README syllabus checklist, each topic = official skill list + 2 "Must know" bullets + lesson link:
- **D1 (6 topics):** event-driven/serverless/multi-tenant; containers/scaling/ingress/edge (VPC Lattice, Service Connect, ECR); AI/ML integration (multi-account Bedrock, AgentCore, SageMaker AI, RAG); hybrid (DX resiliency, DataSync, hybrid DNS); network (TGW, PrivateLink, IPAM, Network Firewall, IPv6); data/lakehouse (Iceberg, S3 Tables, Lake Formation, global DBs, caching).
- **D2 (5):** identity (Identity Center SAML/SCIM, Cognito, ABAC, data perimeters); encryption (KMS rotation, ACM/Private CA, CloudHSM, PQC); multi-account governance (Control Tower, SCP/RCP, Config, Security Lake); compliance (residency, Object Lock, Artifact, threat modeling); responsible AI (Guardrails, AgentCore Identity/Policy, Step Functions approvals).
- **D3 (4):** pricing models; data-transfer/network cost; cost allocation/visibility; storage/DB cost.
- **D4 (3):** migration frameworks (7 Rs, AWS Transform waves); DR architectures; business continuity (Backup policies, StackSets, Vault Lock).
- **D5 (4):** IaC (CDK vs CFN, Fn::ForEach, logical IDs); CI/CD and DevSecOps (CodePipeline V2); observability (OpenTelemetry, Transaction Search); operational automation (EventBridge/Health/SSM runbooks).
- Not a full explanatory text: the only notes are ~2 bullet "Must know" facts per topic (~44 facts total).

## Practice questions (sample-questions.md)
- **20 questions**, domain spread D1 5, D2 5, D3 3, D4 3, D5 4 (D5 slightly low vs 20% weight, D4 ok).
- Format: long-stem scenario (3-5 sentences, "least overhead/most cost-effective" style), 4-5 options a-e, 19 single-answer + 1 multi-answer (Q6, answer a,c). Answer hidden in `<details>`.
- **Answers + per-option explanations: yes**, plus "The concept", "Why this is correct", "How to reason it out" steps, "Exam tip", and a lesson link. Excellent explanation quality, close to real exam style.
- Originality: appear original (not dumps): scenarios cite modern C03 topics (AWS Transform wave planning with RVTools, Okta+Identity Center SCIM, Bedrock SCPs). No dump markers.
- Spot-check of Q1 (SQS FIFO group per merchant + dedup ID), Q2 (DynamoDB conditional put idempotency), Q6 (Identity Center SAML+SCIM), Q16 (backup-and-restore for 24h RTO/RPO): answers correct.

## Quality notes
- Depth: dense cheat-sheet bullets (README) + deep worked questions. Best of the four for exam-style practice and reasoning patterns; weak as standalone notes.
- Spot checks (5 verified correct): KMS rotation 90-2,560 days, AWS managed keys yearly; CodePipeline V2 execution modes SUPERSEDED/QUEUED/PARALLEL; X-Ray SDK/daemon in maintenance mode -> ADOT/OpenTelemetry; RDS encryption fixed at creation (snapshot copy to encrypt); SQS dedup 5-minute interval.
- Doubtful: none found among facts; the README facts say **passing 750** (matches official guide, unlike the two repos saying 720).
- Minor: lessons are hosted off-repo so many "Must know" lines are context-free without the linked lesson.

## C03-specific coverage
Bedrock/AgentCore/Guardrails/KB/SageMaker AI, VPC Lattice, ECS Service Connect, Iceberg, Lake Formation, S3 Tables, ML-DSA/ML-KEM, RCPs, AWS Transform, Resilience Hub (3), FIS (1 mention only), Clean Rooms (1 mention only), Security Lake, OpenTelemetry/Application Signals. Mostly at the level of the official skill list.

## Verdict
**Best usable source for practice questions** and for syllabus structure; CC BY 4.0 allows adaptation with attribution to SaveMyCert. Keep a provenance note; do not copy their full question set verbatim without attribution, and note it funnels to a commercial product.
