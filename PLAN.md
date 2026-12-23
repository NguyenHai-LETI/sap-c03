# PLAN — Bộ tài liệu ôn thi AWS SAP-C03 (tiếng Việt)

*Lập: 2026-12-23 · Người điều phối: Claude (Opus) · Thực hiện: worker Sonnet · Quy ước viết: [STYLE.md](STYLE.md)*

## 1. Mục tiêu

Một bộ tài liệu chuẩn cho **AWS Certified Solutions Architect – Professional SAP-C03** (thi từ 17/11/2026), cùng tinh thần với bộ SAA (`aws-saa-c03-main`): tiếng Việt, theo tình huống, có cây quyết định, từ khoá → đáp án, bẫy, câu luyện. Điểm khác so với bộ SAA:

- **Chia theo 5 domain và 21 task của exam guide chính thức**, không chia theo dịch vụ. Mỗi task là một file và phủ **đủ 115 skill**, đo được bằng script.
- **Mức Professional:** multi-account, multi-Region, hybrid, đánh đổi giữa nhiều ràng buộc, và các mảng mới của C03 (GenAI/agent, lakehouse, PQC, DevSecOps, observability, chaos engineering).

## 2. Đầu vào đã có (`raw/`)

| Nguồn | Nội dung | Vai trò |
|---|---|---|
| `raw/exam-guide/` | Exam guide C03 chính thức, gồm bản JSON và bảng so sánh C02/C03 | **Khung chuẩn** |
| `raw/github/` | 8 repo cộng đồng, mỗi repo có `*.inventory.md`; tóm tắt ở `SUMMARY-*.md` | Đối chiếu, phỏng theo nếu license cho phép (xem STYLE §3) |
| `raw/nxskillup/questions.jsonl` | 616 câu (Tutorials Dojo, Maarek, AWS Official) cho C02, có đáp án và giải thích | Chỉ nhận diện chủ đề và bẫy hay ra đề |
| `raw/aislop/questions.jsonl` | 527 câu C02 (bản sao ExamTopics) | Chỉ nhận diện chủ đề và bẫy; không chép |
| Bộ SAA của người dùng | `../aws-saa-c03-main/` | Viết lại hoặc nâng cấp tự do |

Dữ kiện khung theo exam guide: thi 180 phút, 75 câu (65 tính điểm, 10 không tính), đỗ ở **750/1000**. Năm domain: D1 25%, D2 25%, D3 15%, D4 15%, D5 20%. Tổng 21 task, 115 skill, trong đó 37 skill mới ở C03.

## 3. Cấu trúc đầu ra

```
aws-sap-co3/
├── README.md                     # hướng dẫn dùng, lộ trình học, chiến lược thi   (wave 3)
├── SUMMARY.md                    # mục lục toàn bộ + độ phủ skill                   (wave 3)
├── 00-tong-quan-sap-c03.md       # format đề, 5 domain, C02→C03, lộ trình 8 tuần   (wave 2)
├── D1-thiet-ke-kien-truc/        # Domain 1 — 25%
│   ├── 00-tong-quan-domain.md                                                     (wave 2)
│   ├── 1.1-kien-truc-cloud-native.md        # event-driven, stateless, serverless pipeline, durable workflow, container, service mesh, ECR, ingress, edge, WebSocket, multi-tenant
│   ├── 1.2-tich-hop-ai-ml.md                # Bedrock, AgentCore, Knowledge Bases/RAG, SageMaker AI inference
│   ├── 1.3-hybrid-cloud.md                  # DX/VPN redundancy, DataSync/Storage GW/Transfer Family, legacy integration, hybrid DNS, EKS/ECS Anywhere, Outposts, Local Zones
│   ├── 1.4-kien-truc-mang.md                # multi-VPC, TGW, PrivateLink, Cloud WAN, IPAM, segmentation, Network Firewall/WAF, IPv6, Route 53 + Global Accelerator
│   └── 1.5-du-lieu-luu-tru-database.md      # data lake/lakehouse (Iceberg), analytics pipeline, chọn DB, scale DB, storage, caching, Glue Catalog/Lake Formation/Clean Rooms
├── D2-bao-mat-governance/        # Domain 2 — 25%
│   ├── 00-tong-quan-domain.md
│   ├── 2.1-identity-federation.md           # Identity Center, SAML/OIDC/SCIM, Cognito, EKS Pod Identity, least privilege, data perimeter, Access Analyzer, IAM Roles Anywhere
│   ├── 2.2-ma-hoa-quan-ly-khoa.md           # KMS (CMK, rotation, multi-Region keys, key policy), ACM/Private CA, CloudHSM, PQC (ML-DSA/ML-KEM)
│   ├── 2.3-governance-da-tai-khoan.md       # Organizations/Control Tower/landing zone/AFT, centralized logging (kể cả AI invocation logs), RAM, SCP/RCP, Config/Security Hub CSPM, Inspector/Patch Manager
│   ├── 2.4-tuan-thu-compliance.md           # data protection, chủ quyền dữ liệu, audit trail (kể cả AI), data residency, Artifact, threat modeling
│   └── 2.5-bao-mat-ai-co-trach-nhiem.md     # Bedrock Guardrails, AgentCore Identity, human-in-the-loop bằng Step Functions
├── D3-toi-uu-chi-phi/            # Domain 3 — 15%
│   ├── 00-tong-quan-domain.md
│   ├── 3.1-mo-hinh-gia.md                   # RI/SP/Spot/capacity reservations, Graviton, Step Functions Standard vs Express, rightsizing (Compute Optimizer), chi phí AI/ML
│   ├── 3.2-chi-phi-truyen-du-lieu-mang.md   # CloudFront, data transfer inter-AZ/Region, PrivateLink/TGW/NAT pricing, replication cost, cross-Region inference
│   ├── 3.3-phan-bo-chi-phi.md               # tagging, CUR/Data Exports, Cost Explorer, tag policies, cost categories, split cost allocation, chargeback, Budgets/Anomaly Detection
│   └── 3.4-chi-phi-luu-tru-database.md      # S3 tiering/lifecycle, EBS gp3/io2, DynamoDB/RDS capacity, Backup/DLM retention, chi phí observability
├── D4-resilience-migration/      # Domain 4 — 15%
│   ├── 00-tong-quan-domain.md
│   ├── 4.1-chien-luoc-migration.md          # discovery/portfolio, 7R, Transform MGN, AWS Transform, DMS/SCT, replatform, strangler fig, mainframe
│   ├── 4.2-disaster-recovery.md             # RTO/RPO, 4 chiến lược DR, Elastic Disaster Recovery, Resilience Hub, multi-Region failover (Route 53 ARC), multi-cluster container
│   └── 4.3-business-continuity.md           # Backup governance cross-account, FIS, self-healing, ransomware protection (Object Lock, snapshot lock, Vault Lock), chaos engineering
├── D5-van-hanh-tu-dong-hoa/      # Domain 5 — 20%
│   ├── 00-tong-quan-domain.md
│   ├── 5.1-infrastructure-as-code.md        # CloudFormation/CDK, Hooks/Guard/cdk-nag/drift, secrets in IaC, StackSets
│   ├── 5.2-cicd-devsecops.md                # CodePipeline/Build/Deploy, scanning + signing, multi-account pipeline, Bedrock Evaluations, blue/green/canary
│   ├── 5.3-observability.md                 # CloudWatch/X-Ray/ADOT, Container Insights, cross-account logs, alerting, AI/ML metrics, Synthetics/RUM, SLO/Application Signals
│   └── 5.4-tu-dong-hoa-van-hanh.md          # health/capacity/ops response, controlled remediation (circuit breaker…), scaling policies, auto recovery, runbooks/incident response
└── X-tong-hop/                   # Tài liệu tổng hợp liên domain                    (wave 2)
    ├── X1-cay-quyet-dinh.md
    ├── X2-tu-khoa-de-thi.md
    ├── X3-so-sanh-dich-vu.md
    ├── X4-bay-thuong-gap.md
    ├── X5-so-lieu-gioi-han.md
    ├── X6-diem-moi-c03.md
    ├── X7-thuat-ngu.md
    └── X8-chien-luoc-lam-bai.md
```

### Ranh giới giữa các task (tránh viết trùng)

Mỗi chủ đề chỉ được viết đầy đủ ở **file sở hữu**. Các file khác tóm tắt 2–3 dòng rồi trỏ link.

| Chủ đề | File sở hữu | File khác chỉ trỏ link |
|---|---|---|
| Transit Gateway, PrivateLink, VPC peering, Cloud WAN | 1.4 | 1.3 (hybrid), 2.3 (RAM share), 3.2 (giá) |
| Direct Connect / VPN | 1.3 | 1.4, 3.2 |
| Route 53 routing policies, Global Accelerator | 1.4 | 4.2 (DR failover, ARC là của 4.2) |
| Route 53 Resolver / hybrid DNS | 1.3 | 1.4 |
| CloudFront (kiến trúc, edge functions) | 1.1 | 3.2 (giá, caching cho chi phí) |
| Step Functions (durable workflow) | 1.1 | 2.5 (human approval), 3.1 (Standard vs Express về giá) |
| Bedrock, AgentCore, RAG | 1.2 | 2.5 (guardrails, identity), 3.1/3.2 (chi phí AI), 5.2/5.3 (evaluate/monitor AI) |
| Lake Formation, Glue Catalog, Clean Rooms | 1.5 | 2.4 |
| Organizations, SCP/RCP, Control Tower | 2.3 | 2.1, 3.3 (tag policies), 5.1 (StackSets) |
| IAM policy và cross-account | 2.1 | 2.3 |
| Inspector, ECR scanning | 2.3 (patch/vuln), 5.2 (pipeline) | 1.1 (ECR lifecycle) |
| CloudWatch Logs aggregation, Config aggregator, org trail | 5.3 (logs), 2.3 (CloudTrail/Config) | 3.4 |
| AWS Backup | 4.3 (governance, Vault Lock) | 3.4 (retention cost), 4.2 |
| Auto Scaling | 5.4 (EC2/predictive), 1.1 (Lambda/HPA/Karpenter) | 3.1 |
| DynamoDB global tables, Aurora Global DB | 1.5 | 4.2, 3.2 |

## 4. Phân công và các đợt

### Wave 1: viết 21 file task (10 worker Sonnet, chạy tối đa 5 cùng lúc)

| Worker | File | Số skill |
|---|---|---|
| W1 | 1.1 | 13 |
| W2 | 1.2 + 2.5 (cụm AI) | 4 + 3 |
| W3 | 1.3 + 1.4 | 5 + 5 |
| W4 | 1.5 | 7 |
| W5 | 2.1 + 2.2 | 5 + 4 |
| W6 | 2.3 + 2.4 | 6 + 6 |
| W7 | 3.1 + 3.2 + 3.3 + 3.4 | 4 + 5 + 5 + 5 |
| W8 | 4.1 + 4.2 + 4.3 | 6 + 6 + 5 |
| W9 | 5.1 + 5.2 | 4 + 5 |
| W10 | 5.3 + 5.4 | 7 + 5 |

Mỗi worker phải:
1. Đọc STYLE.md và các skill của task mình trong `sap-c03-structure.json`.
2. Grep 2 ngân hàng câu theo từ khoá của task để biết đề hay hỏi gì.
3. Đọc nguồn được phép theo STYLE §3.
4. Kiểm chứng tính năng mới bằng docs AWS.
5. Viết file.
6. Tự kiểm tra: đủ mọi mã skill trong bảng đầu file, có đủ các mục PHẦN II, câu luyện có đáp án.

### Wave 2: tổng quan domain và tài liệu tổng hợp (7 worker Sonnet)

- **R1–R5 (mỗi domain 1 người):** đọc các file task của domain rồi viết `00-tong-quan-domain.md` (bản đồ skill → file, mẹo chung của domain, 10 tình huống tổng hợp). Đồng thời soát mâu thuẫn và trùng lặp, sửa link chéo, và kiểm chứng lại bằng docs AWS những con số đáng ngờ.
- **X-a:** viết X1–X4 bằng cách tổng hợp từ 21 file task (cây quyết định, từ khoá, so sánh, bẫy).
- **X-b:** viết X5–X8 và `00-tong-quan-sap-c03.md`. X6 dựa trên `c02-vs-c03.md`. X8 gồm chiến lược đọc câu dài, phân bổ 180 phút và cách loại phương án.

### Wave 3: nghiệm thu (người điều phối)

- Script đo độ phủ: đủ 115 mã skill, mỗi mã trỏ tới một mục có thật; mọi file có đủ các mục PHẦN II; link tương đối không gãy; không có đoạn trùng nguyên văn với nguồn không có license hay với ngân hàng câu.
- Viết `README.md` và `SUMMARY.md`. Sau đó giao sửa các chỗ thiếu.

## 5. Tiêu chí hoàn thành

- [ ] Đủ 21 file task, 5 tổng quan domain, 8 file X và 00-tong-quan. README và SUMMARY có mặt.
- [ ] Phủ đủ 115/115 skill, đánh dấu đủ 37 skill mới.
- [ ] Có ít nhất 150 câu tự luyện tự viết mới, kèm giải thích từng phương án.
- [ ] Không có đoạn chép từ nguồn không license hay từ ngân hàng câu crawl.
- [ ] Điểm đỗ, tên dịch vụ mới và phạm vi đề khớp exam guide C03.

## 6. Để sau (ngoài phạm vi đợt này)

- Đề luyện theo domain (`practice-exams/`) và app trainer cho SAP, port từ `aws-saa-c03-main/trainer`. Nạp 616 câu NxSkillUp và gắn nhãn lại theo domain C03.
- Official Practice Question Set trên AWS Skill Builder (cần đăng nhập).
