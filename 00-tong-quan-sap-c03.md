# 🎯 Tổng quan kỳ thi AWS Certified Solutions Architect – Professional (SAP-C03)

> Điểm vào của cả bộ tài liệu: kỳ thi kiểm tra điều gì, đề có hình dạng ra sao, 5 domain và 21 task nằm ở file nào, nên học theo lộ trình nào (8 tuần hoặc 4 tuần), dùng ngân hàng câu hỏi C02 đã có thế nào, và việc cần làm trong ngày thi.
> Nguồn khung: exam guide C03 chính thức (`raw/exam-guide/`), truy xuất 2026-12-22.

## 📋 Mục lục nhanh

1. [Chứng chỉ này kiểm tra điều gì](#1-chứng-chỉ-này-kiểm-tra-điều-gì)
2. [Định dạng đề thi và cách chấm điểm](#2-định-dạng-đề-thi-và-cách-chấm-điểm)
3. [Năm domain, trọng số và bản đồ task](#3-năm-domain-trọng-số-và-bản-đồ-task)
4. [Thí sinh mục tiêu](#4-thí-sinh-mục-tiêu)
5. [Dịch vụ trong và ngoài phạm vi](#5-dịch-vụ-trong-và-ngoài-phạm-vi)
6. [Lộ trình 8 tuần](#6-lộ-trình-8-tuần)
7. [Lộ trình rút gọn 4 tuần](#7-lộ-trình-rút-gọn-4-tuần)
8. [Dùng bộ tài liệu này cùng ngân hàng câu hỏi đã có](#8-dùng-bộ-tài-liệu-này-cùng-ngân-hàng-câu-hỏi-đã-có)
9. [Checklist ngày thi](#9-checklist-ngày-thi)
10. [Bản đồ file toàn bộ bộ tài liệu](#10-bản-đồ-file-toàn-bộ-bộ-tài-liệu)
11. [🔗 Tham khảo](#-tham-khảo)

---

# 1. Chứng chỉ này kiểm tra điều gì

Theo exam guide, SAP-C03 dành cho người làm vai trò solutions architect. Đề xác nhận **kỹ năng kỹ thuật nâng cao và kinh nghiệm thiết kế giải pháp AWS tối ưu, dựa trên AWS Well-Architected Framework**. Cụ thể, người đậu phải chứng minh được khả năng:

| # | Khả năng (theo exam guide) | Domain tương ứng |
|---|---|---|
| 1 | Thiết kế kiến trúc xây cho cloud, có tích hợp AI/ML | D1 |
| 2 | Thiết kế kiến trúc bảo mật, tuân thủ, governance | D2 |
| 3 | Thiết kế kiến trúc tối ưu chi phí | D3 |
| 4 | Thiết kế cho resilience, migration, business continuity | D4 |
| 5 | Thiết kế cho operational excellence và tự động hoá | D5 |

Điểm khác của đề Professional so với Associate (SAA):

- **Câu hỏi là tình huống dài, nhiều ràng buộc cùng lúc** (đa account, đa Region, hybrid, ngân sách, tuân thủ, thời gian chuyển đổi). Không có đáp án "đúng tuyệt đối", chỉ có đáp án **thoả nhiều ràng buộc nhất**.
- Bốn phương án thường đều khả thi về kỹ thuật; bạn phải chọn theo **qualifier** ở câu cuối (LEAST operational overhead, MOST cost-effective, MOST secure…). Xem [X8 — Chiến lược làm bài](X-tong-hop/X8-chien-luoc-lam-bai.md).
- Cần hiểu **đánh đổi** giữa các dịch vụ gần giống nhau, chứ không chỉ biết dịch vụ làm gì.

Phần C03 mới so với C02 (37 trong 115 skill, trọng tâm AI/GenAI, data lakehouse, observability, DevSecOps, PQC…) nằm ở [X6 — Điểm mới C03](X-tong-hop/X6-diem-moi-c03.md).

---

# 2. Định dạng đề thi và cách chấm điểm

## 2.1 Bảng thông số

| Hạng mục | Giá trị | Ghi chú |
|---|---|---|
| Số câu | **75** | 65 câu tính điểm + **10 câu không tính điểm** |
| Thời gian | **180 phút** | Trung bình 2,4 phút/câu |
| Lệ phí | **USD 300** | Theo trang chứng chỉ AWS (không có trong exam guide) |
| Thang điểm | 100–1.000 (scaled) | |
| Điểm đỗ | **750 / 1.000** | Không phải 720 |
| Cách chấm | Compensatory (bù trừ) | Không cần đạt ngưỡng từng domain, chỉ cần đạt tổng |
| Dạng câu | Multiple choice, multiple response | Xem 2.2 |
| Câu bỏ trống | Tính là sai | |
| Phạt khi đoán sai | **Không** | Luôn chọn đáp án cho mọi câu |
| Kết quả | Đạt / Không đạt | Kèm bảng phân loại theo section (chỉ để tham khảo) |
| Ngày áp dụng | **C03 dùng từ 2026-11-17**; C02 dùng đến hết **2026-11-16** | Hiện nay (12/2026) chỉ còn đề C03 |

## 2.2 Hai dạng câu hỏi

- **Multiple choice:** 1 đáp án đúng, 3 đáp án nhiễu (4 phương án).
- **Multiple response:** từ 2 đáp án đúng trở lên trong **5 phương án trở lên**. Phải chọn **đủ và đúng tất cả** mới được điểm (theo exam guide: "You must select all the correct responses to receive credit"). Đề thường ghi rõ "Choose TWO" hoặc "Choose THREE" nên bạn biết cần chọn bao nhiêu.

## 2.3 Câu không tính điểm

10 câu thử nghiệm được trộn lẫn, **không được đánh dấu**. Hệ quả thực tế: nếu gặp một câu kỳ quặc, quá khó, hoặc nói về dịch vụ lạ, đừng hoảng — có thể đó là câu thử. Nhưng cũng đừng đoán câu nào là câu thử để bỏ qua; hãy làm hết sức mọi câu.

## 2.4 Compensatory scoring nghĩa là gì với chiến lược học

- Bạn **được phép yếu một domain**, miễn tổng điểm đủ 750. Nhưng điểm 750/1000 là mức khá cao: thực tế cần đúng phần lớn câu.
- Số câu tính điểm theo domain (xấp xỉ, làm tròn từ 65 câu):

| Domain | Trọng số | Số câu tính điểm xấp xỉ |
|---|---|---|
| D1 Kiến trúc xây cho cloud | 25% | ~16 |
| D2 Bảo mật, tuân thủ, governance | 25% | ~16 |
| D3 Tối ưu chi phí | 15% | ~10 |
| D4 Resilience, migration, business continuity | 15% | ~10 |
| D5 Vận hành và tự động hoá | 20% | ~13 |
| **Tổng** | 100% | **65** |

Đây là số tính từ trọng số, không phải số liệu AWS công bố; 10 câu không tính điểm phân bố ra sao thì không rõ. Dùng nó để cân đối thời gian học, không để "đoán trúng tủ".

- Khuyến nghị: D1 + D2 chiếm một nửa đề — học chắc hai domain này trước; D5 (20%) là domain **hoàn toàn mới**, nhiều người học C02 bị hổng chỗ này.

---

# 3. Năm domain, trọng số và bản đồ task

Quy ước: "Skill" = số bullet skill của task trong exam guide (tổng 115). "Mới" = số skill mới ở C03 (tổng 37).

## 3.1 Domain 1 — Kiến trúc xây cho cloud (25%)

Tổng quan: [D1/00-tong-quan-domain.md](D1-thiet-ke-kien-truc/00-tong-quan-domain.md)

| Task | Nội dung | Skill | Mới | File |
|---|---|---|---|---|
| 1.1 | Kiến trúc cloud-native: event-driven, stateless, pipeline serverless, durable workflow, container, service mesh, ECR, ingress, edge, WebSocket, multi-tenant | 13 | 7 | [1.1](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md) |
| 1.2 | Tích hợp AI/ML: Bedrock, AgentCore, Knowledge Bases/RAG, SageMaker AI | 4 | 4 | [1.2](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md) |
| 1.3 | Hybrid cloud: Direct Connect/VPN, DataSync/Storage Gateway, tích hợp hệ thống cũ, DNS hybrid, Outposts/Local Zones/EKS Anywhere | 5 | 1 | [1.3](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md) |
| 1.4 | Kiến trúc mạng: multi-VPC, TGW, PrivateLink, Cloud WAN, IPAM, Network Firewall/WAF, IPv6, Route 53 + Global Accelerator | 5 | 1 | [1.4](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) |
| 1.5 | Dữ liệu, lưu trữ, database: lakehouse, pipeline phân tích, chọn DB, scale DB, storage, caching, catalog/chia sẻ dữ liệu | 7 | 3 | [1.5](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md) |

## 3.2 Domain 2 — Bảo mật, tuân thủ, governance (25%)

Tổng quan: [D2/00-tong-quan-domain.md](D2-bao-mat-governance/00-tong-quan-domain.md)

| Task | Nội dung | Skill | Mới | File |
|---|---|---|---|---|
| 2.1 | Identity: Identity Center, SAML/OIDC/SCIM, Cognito, EKS Pod Identity, least privilege, data perimeter, Roles Anywhere | 5 | 2 | [2.1](D2-bao-mat-governance/2.1-identity-federation.md) |
| 2.2 | Mã hoá và quản lý khoá: KMS, ACM/Private CA, CloudHSM, mật mã hậu lượng tử | 4 | 1 | [2.2](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md) |
| 2.3 | Governance đa tài khoản: Organizations, Control Tower, SCP/RCP, logging tập trung, RAM, Config, Security Hub CSPM, Inspector, Patch Manager | 6 | 0 | [2.3](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md) |
| 2.4 | Tuân thủ: bảo vệ dữ liệu, chủ quyền dữ liệu, audit trail, data residency, Artifact, threat modeling | 6 | 3 | [2.4](D2-bao-mat-governance/2.4-tuan-thu-compliance.md) |
| 2.5 | Bảo mật và AI có trách nhiệm: Bedrock Guardrails, AgentCore Identity, human-in-the-loop bằng Step Functions | 3 | 3 | [2.5](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md) |

## 3.3 Domain 3 — Tối ưu chi phí (15%)

Tổng quan: [D3/00-tong-quan-domain.md](D3-toi-uu-chi-phi/00-tong-quan-domain.md)

| Task | Nội dung | Skill | Mới | File |
|---|---|---|---|---|
| 3.1 | Mô hình giá: RI/Savings Plans/Spot, Graviton, Step Functions Standard vs Express, rightsizing, chi phí AI/ML | 4 | 1 | [3.1](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md) |
| 3.2 | Chi phí truyền dữ liệu và mạng: CloudFront, inter-AZ/Region, NAT/PrivateLink/TGW, replication, cross-Region inference | 5 | 1 | [3.2](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md) |
| 3.3 | Phân bổ chi phí: tagging, CUR/Data Exports, Cost Explorer, cost categories, chargeback, Budgets/Anomaly Detection | 5 | 0 | [3.3](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md) |
| 3.4 | Chi phí storage/database: S3 tiering, EBS, DynamoDB/RDS capacity, Backup/DLM retention, chi phí observability | 5 | 1 | [3.4](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md) |

> Domain 3 và 4 đang được các worker khác hoàn thiện; đường dẫn lấy theo PLAN. Nếu file chưa xuất hiện, quay lại sau.

## 3.4 Domain 4 — Resilience, migration, business continuity (15%)

Tổng quan: [D4/00-tong-quan-domain.md](D4-resilience-migration/00-tong-quan-domain.md)

| Task | Nội dung | Skill | Mới | File |
|---|---|---|---|---|
| 4.1 | Chiến lược migration: discovery, 7R, Transform MGN, AWS Transform, DMS/SCT, replatform, strangler fig, mainframe | 6 | 0 | [4.1](D4-resilience-migration/4.1-chien-luoc-migration.md) |
| 4.2 | Disaster recovery: RTO/RPO, 4 chiến lược DR, Elastic Disaster Recovery, Resilience Hub, Route 53 ARC, multi-cluster container | 6 | 1 | [4.2](D4-resilience-migration/4.2-disaster-recovery.md) |
| 4.3 | Business continuity: Backup governance, FIS, self-healing, chống ransomware (Object Lock, Vault Lock), chaos engineering | 5 | 0 | [4.3](D4-resilience-migration/4.3-business-continuity.md) |

## 3.5 Domain 5 — Vận hành và tự động hoá (20%) — domain mới hoàn toàn

Tổng quan: [D5/00-tong-quan-domain.md](D5-van-hanh-tu-dong-hoa/00-tong-quan-domain.md)

| Task | Nội dung | Skill | Mới | File |
|---|---|---|---|---|
| 5.1 | Infrastructure as code: CloudFormation/CDK, Hooks/Guard/drift, secrets trong IaC, StackSets | 4 | 0 | [5.1](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md) |
| 5.2 | CI/CD và DevSecOps: CodePipeline/Build/Deploy, scan + ký artifact, pipeline đa account, Bedrock Evaluations, blue/green/canary | 5 | 3 | [5.2](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md) |
| 5.3 | Observability: CloudWatch/X-Ray/ADOT, Container Insights, log đa account, alerting, metric AI/ML, Synthetics/RUM, SLO | 7 | 3 | [5.3](D5-van-hanh-tu-dong-hoa/5.3-observability.md) |
| 5.4 | Tự động hoá vận hành: health/capacity, controlled remediation, scaling policy, auto recovery, runbook/incident response | 5 | 2 | [5.4](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) |

## 3.6 Tổng hợp

| Domain | Trọng số | Task | Skill | Skill mới |
|---|---|---|---|---|
| D1 | 25% | 5 | 34 | 16 |
| D2 | 25% | 5 | 24 | 9 |
| D3 | 15% | 4 | 19 | 3 |
| D4 | 15% | 3 | 17 | 1 |
| D5 | 20% | 4 | 21 | 8 |
| **Cộng** | 100% | **21** | **115** | **37** |

Nhận xét khi lập kế hoạch học: **D1 chứa 16/37 skill mới** (AI, data, container), D2 chứa 9 (AI security, PQC, workload identity), D5 chứa 8. Nếu bạn đã quen C02, thời gian học thêm nên dồn vào D1.2, D2.5, D5, rồi đến phần mới của D1.5 và D1.1.

---

# 4. Thí sinh mục tiêu

Theo exam guide: người có **từ 2 năm trở lên kinh nghiệm** dùng dịch vụ AWS để thiết kế và triển khai giải pháp cloud; đánh giá yêu cầu ứng dụng và đưa khuyến nghị kiến trúc; tư vấn kiến trúc **xuyên nhiều ứng dụng và dự án trong tổ chức phức tạp** (kiến trúc cloud-native, serverless, tích hợp AI, môi trường đa tài khoản).

## 4.1 Ngoài phạm vi vai trò (exam guide nói rõ)

- Hiểu sâu hệ điều hành.
- Huấn luyện/fine-tune mô hình AI/ML, quy trình data science.
- Điều tra sự cố bảo mật chuyên sâu (forensics, threat investigation).
- Viết và debug code ứng dụng.

Hệ quả: đề hỏi "dùng **dịch vụ** nào cho **tích hợp** AI", không hỏi "chỉnh hyperparameter thế nào". Đề hỏi "thiết kế thế nào để nhật ký bất biến phục vụ điều tra", không hỏi "đọc memory dump ra sao".

## 4.2 Tự đánh giá nhanh trước khi bắt đầu

| Câu hỏi | Nếu "không chắc" thì |
|---|---|
| Bạn tự vẽ được kiến trúc multi-account với Organizations + Control Tower + TGW? | Ưu tiên Tuần 3–4 |
| Bạn phân biệt SCP với RCP, permission boundary, session policy? | Học kỹ Task 2.1 và 2.3 |
| Bạn giải thích được RTO/RPO ứng với từng chiến lược DR? | Học Task 4.2 trước |
| Bạn đã dùng Bedrock/Knowledge Bases/AgentCore, dù chỉ trong lab? | Làm lab Tuần 2 |
| Bạn đã có chứng chỉ SAA hoặc kinh nghiệm tương đương? | Có thể dùng lộ trình 4 tuần |

---

# 5. Dịch vụ trong và ngoài phạm vi

Exam guide ghi danh sách này "không đầy đủ và có thể thay đổi". C03 chỉ liệt kê **dịch vụ cha** (105 mục, so với 150 mục ở C02), tính năng con coi như bao gồm. Tên nào xuất hiện trong ví dụ của một skill cũng nên coi là trong phạm vi.

## 5.1 Trong phạm vi, theo nhóm

| Nhóm | Dịch vụ |
|---|---|
| Analytics | AppFlow, Athena, EMR, Kinesis Data Streams, MSK, OpenSearch Service, QuickSight, Redshift, Clean Rooms, Glue, Lake Formation |
| Application Integration | EventBridge, Amazon MQ, SNS, SQS, Step Functions |
| Cloud Financial Management | Budgets, Cost and Usage Report, Cost Categories, Cost Explorer, Reserved Instances, Savings Plans |
| Compute | EC2, Application Auto Scaling, Elastic Beanstalk, Fargate, Lambda, Local Zones, Outposts |
| Containers | ECR, ECS, EKS |
| Database | Aurora, DocumentDB, DynamoDB, ElastiCache, Keyspaces, MemoryDB, Neptune, RDS, Timestream |
| Developer Tools | CDK, CloudFormation, CodeBuild, CodeCommit, CodeDeploy, CodePipeline, Distro for OpenTelemetry, X-Ray |
| ML và AI | **Amazon Bedrock, Amazon SageMaker AI** (hai "dịch vụ cha" thay cho Comprehend, Lex, Rekognition, Textract…) |
| Management & Governance | CloudWatch, CloudTrail, Compute Optimizer, Config, Control Tower, Organizations, Resilience Hub, RAM, Service Quotas, Systems Manager |
| Migration & Transfer | Transform MGN (trước đây Application Migration Service), Data Transfer Terminal, DMS, DataSync, SCT, Storage Gateway, Transfer Family, AWS Transform |
| Networking & Content Delivery | API Gateway, CloudFront, Route 53, VPC, VPC Lattice, Cloud WAN, Direct Connect, Global Accelerator, Network Firewall, PrivateLink, Transit Gateway, VPN, ELB |
| Security, Identity, Compliance | Cognito, GuardDuty, Inspector, Security Lake, Verified Permissions, ACM, CloudHSM, Directory Service, IAM, KMS, Secrets Manager, Security Hub, Shield, Verified Access, WAF |
| Storage | Data Lifecycle Manager, EBS, EFS, FSx, S3, AWS Backup, Elastic Disaster Recovery |
| Testing and Resilience (nhóm mới) | Fault Injection Service |

Lưu ý quan trọng: nhiều tên **không có trong danh sách cha** nhưng **có trong ví dụ của skill**, vẫn thi: IAM Identity Center (2.1.1), AWS Artifact (2.4.5), Private CA (2.2.2), Cost Anomaly Detection (3.3.5), Application Recovery Controller (4.2.4), Bedrock AgentCore/Guardrails/Knowledge Bases/Evaluations, ECS Service Connect, EKS Pod Identity, CloudFormation Hooks, CloudWatch Synthetics/RUM/Application Signals, AWS Load Balancer Controller, Redshift Spectrum. Chi tiết thay đổi xem [X6 §4](X-tong-hop/X6-diem-moi-c03.md#4-thay-đổi-danh-sách-dịch-vụ-trong-phạm-vi).

## 5.2 Ngoài phạm vi (exam guide liệt kê)

| Nhóm | Dịch vụ |
|---|---|
| Blockchain | Amazon Managed Blockchain |
| Compute | Amazon Lightsail |
| Database | RDS Custom for Oracle |
| Frontend/Mobile | AWS Device Farm |
| Game Tech | Amazon GameLift |
| ML/AI | Comprehend Medical, Transcribe Medical, DeepComposer, DeepRacer |
| Media | Amazon IVS, Elemental MediaConvert, Elemental MediaLive |
| Quantum | Amazon Braket |
| Satellite | AWS Ground Station |

C03 cũng bỏ khỏi danh sách trong phạm vi: toàn bộ IoT, End User Computing (WorkSpaces, AppStream 2.0), Media Services (Elastic Transcoder, Kinesis Video Streams), các dịch vụ AI đơn lẻ (Rekognition, Textract, Lex, Comprehend, Kendra, Personalize, Polly, Transcribe, Translate, Fraud Detector), cùng CodeGuru, Pinpoint, SES, Amplify, App Runner, Batch, CodeArtifact, Data Exchange, Health Dashboard, License Manager, Proton, Service Catalog, Wavelength.

**Cách dùng thực tế:** dịch vụ đã bị bỏ vẫn có thể xuất hiện làm **phương án nhiễu** (distractor) hoặc trong ngân hàng câu C02 bạn đang luyện. Gặp chúng khi ôn: ghi chú "ngoài phạm vi C03", đừng dành thời gian học sâu.

---

# 6. Lộ trình 8 tuần

Giả định: **~10 giờ/tuần** (tổng ~80 giờ), học buổi tối 1–2 giờ + một buổi cuối tuần 4–5 giờ. Nếu đã vững AWS, giảm lab; nếu mới, kéo dài thêm 2–4 tuần.

Mỗi tuần chia: **đọc (≈50%) – lab hoặc vẽ sơ đồ (≈20%) – làm câu hỏi (≈30%)**. Đọc xong Phần I của task thì làm ngay "Câu hỏi tự luyện" cuối file.

| Tuần | Trọng tâm | File chính | Giờ | Cột mốc kết thúc tuần |
|---|---|---|---|---|
| 1 | Nền tảng và mạng: mạng, hybrid, đọc bản đồ kỳ thi | Tài liệu này; [X8](X-tong-hop/X8-chien-luoc-lam-bai.md) (đọc §1–§3); [1.3](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md), [1.4](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) | 10 | Vẽ được sơ đồ hub-spoke TGW + Direct Connect + DNS hybrid; đủ 10 câu về mạng |
| 2 | Cloud-native và AI | [1.1](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [1.2](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md) | 12 | Lab: Bedrock Knowledge Base + một agent đơn giản; so sánh SQS/SNS/EventBridge/Kinesis không cần xem tài liệu |
| 3 | Dữ liệu và storage | [1.5](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md), D1 [tổng quan](D1-thiet-ke-kien-truc/00-tong-quan-domain.md) | 10 | Chọn đúng database cho 10 workload; sơ đồ lakehouse S3 + Iceberg + Lake Formation; hoàn thành Domain 1 |
| 4 | Identity, mã hoá, governance | [2.1](D2-bao-mat-governance/2.1-identity-federation.md), [2.2](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md), [2.3](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md) | 12 | Viết được SCP, RCP, key policy mẫu; vẽ landing zone nhiều OU |
| 5 | Tuân thủ, AI an toàn, chi phí | [2.4](D2-bao-mat-governance/2.4-tuan-thu-compliance.md), [2.5](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md), [3.1](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md)–[3.4](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md) | 12 | Hoàn thành Domain 2 và 3; làm đề mini 25 câu D1–D3 |
| 6 | Resilience và migration | [4.1](D4-resilience-migration/4.1-chien-luoc-migration.md), [4.2](D4-resilience-migration/4.2-disaster-recovery.md), [4.3](D4-resilience-migration/4.3-business-continuity.md) | 10 | Bảng RTO/RPO ↔ chiến lược DR thuộc lòng; FIS experiment template mẫu |
| 7 | Vận hành, tự động hoá | [5.1](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md), [5.2](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md), [5.3](D5-van-hanh-tu-dong-hoa/5.3-observability.md), [5.4](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) | 12 | Hoàn thành Domain 5; pipeline đa account vẽ ra giấy |
| 8 | Tổng hợp và mô phỏng | [X6](X-tong-hop/X6-diem-moi-c03.md), [X8](X-tong-hop/X8-chien-luoc-lam-bai.md) (đọc lại), X1–X5, X7; 2 đề mô phỏng 75 câu/180 phút | 12 | Đạt ≥ 75% trên đề mô phỏng; danh sách "lỗi lặp lại" ≤ 10 mục |

Cuối mỗi tuần, ghi lại **ba loại lỗi**: (a) thiếu kiến thức, (b) hiểu sai qualifier, (c) bị bẫy phương án nhiễu. Loại (b), (c) sửa bằng cách luyện đọc theo [X8](X-tong-hop/X8-chien-luoc-lam-bai.md); loại (a) quay lại file task.

## 6.1 Chi tiết từng tuần

**Tuần 1 — Mạng và hybrid.** Mạng xuất hiện xuyên suốt mọi domain; học trước để các tuần sau không bị vấp. Trọng tâm: Transit Gateway vs peering vs PrivateLink vs Cloud WAN; Direct Connect với VPN dự phòng; Route 53 Resolver endpoints; Network Firewall/GWLB; IPv6 dual-stack. Đọc [X8 §1–3](X-tong-hop/X8-chien-luoc-lam-bai.md) ngay tuần này để quen cách đọc câu dài khi làm câu luyện.

**Tuần 2 — Cloud-native và AI.** Messaging (idempotency, thứ tự, giao hàng), Step Functions và durable Lambda, ECS/EKS, VPC Lattice/Service Connect, ingress, multi-tenant; rồi Bedrock, Knowledge Bases (RAG), AgentCore, SageMaker AI inference. Đây là tuần "khối lượng mới" lớn nhất; nên làm lab nhỏ (Bedrock console + Knowledge Base với S3).

**Tuần 3 — Dữ liệu.** Chọn DB theo access pattern, Aurora Global Database, DynamoDB global tables, caching; lakehouse, Glue Data Catalog, Lake Formation, Clean Rooms; storage S3/EBS/EFS/FSx.

**Tuần 4 — Identity, mã hoá, governance.** Đây là chỗ nhiều người mất điểm vì chi tiết chính sách: điều kiện `aws:PrincipalOrgID`, external ID, permission boundary, SCP vs RCP, key policy vs grant, multi-Region key. Làm tay các chính sách mẫu trong file.

**Tuần 5 — Tuân thủ, AI an toàn, chi phí.** Data residency, Artifact, threat modeling; Guardrails, AgentCore Identity, phê duyệt của con người; mô hình giá, chi phí truyền dữ liệu (NAT, inter-AZ, cross-Region), tagging và chargeback, tiering. Chi phí là domain nhỏ (15%) nhưng qualifier "MOST cost-effective" xuất hiện ở **mọi** domain.

**Tuần 6 — Resilience và migration.** RTO/RPO, 4 chiến lược DR, Elastic Disaster Recovery, Route 53 ARC, backup đa account, Vault Lock/Object Lock, FIS; 7R, Transform MGN, DMS/SCT, mainframe.

**Tuần 7 — Vận hành.** CloudFormation Hooks/StackSets/CDK, secrets trong IaC; CodePipeline đa account, scan và ký artifact; CloudWatch/X-Ray/ADOT, Container Insights, Synthetics/RUM, SLO; remediation có rào chắn, scaling, runbook.

**Tuần 8 — Tổng hợp.** Hai đề mô phỏng nguyên bản (75 câu, 180 phút, không tra cứu), mỗi đề xong dành 3 giờ phân tích kỹ từng câu sai. Đọc lại bảng "bẫy thường gặp" và "từ khoá → đáp án" của các file task yếu. Nghỉ nhẹ 1–2 ngày cuối.

---

# 7. Lộ trình rút gọn 4 tuần

Dành cho người đã có SAA/SAP-C02 hoặc 3+ năm làm kiến trúc AWS. Giả định **~20 giờ/tuần** (tổng ~80 giờ). Nguyên tắc: **đọc lướt phần đã quen, đọc kỹ phần có đánh dấu "Mới ở C03"**, và làm câu hỏi sớm để phát hiện lỗ hổng.

| Tuần | Nội dung | Giờ | Cột mốc |
|---|---|---|---|
| 1 | Domain 1 trọn vẹn: đọc kỹ [1.2](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md), [1.5](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md) §1/§2/§7, [1.1](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md) các mục "Có"; lướt [1.3](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md), [1.4](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md). Đọc [X6](X-tong-hop/X6-diem-moi-c03.md) và [X8](X-tong-hop/X8-chien-luoc-lam-bai.md) | 20 | Làm hết câu tự luyện D1; lab Bedrock Knowledge Base |
| 2 | Domain 2 + Domain 3: kỹ phần mới (2.1.2, 2.1.5, 2.2.4, 2.4.4–6, 2.5 toàn bộ, 3.1.4, 3.2.5, 3.4.5), lướt phần quen (SCP, KMS cơ bản) nhưng vẫn làm hết câu luyện | 20 | Nói được SCP vs RCP, data perimeter bằng 3 loại policy; đề mini 40 câu D1–D3 |
| 3 | Domain 4 + Domain 5: D5 là mới hoàn toàn nên đọc kỹ cả 4 task; D4 chỉ đọc kỹ 4.2.6, tóm tắt phần còn lại | 20 | Hoàn thành các file task; đề mini 35 câu D4–D5 |
| 4 | Mô phỏng và vá lỗ hổng: 2 đề 75 câu đủ 180 phút, một đề đầu tuần, một đề cuối tuần; ở giữa, ôn theo danh sách lỗi; đọc lại X1–X5 | 20 | Đạt ≥ 75% hai đề liên tiếp thì đặt lịch thi |

**Khi nào KHÔNG nên dùng 4 tuần:** nếu bạn chưa từng thiết kế đa account, chưa dùng Bedrock, hoặc chưa có kiến thức container, hãy chọn 8 tuần.

---

# 8. Dùng bộ tài liệu này cùng ngân hàng câu hỏi đã có

Bạn đang có **616 câu NxSkillUp** (Tutorials Dojo, Maarek, AWS Official), cho **SAP-C02**, có đáp án và giải thích. Bộ tài liệu này **không chép** các câu đó; thay vào đó dùng chúng như bộ luyện bên ngoài, theo cách sau.

## 8.1 Những điều cần nhớ khi dùng câu C02 cho đề C03

1. **Đề C02 theo "loại tình huống"**, C03 theo "trụ cột Well-Architected". Domain C02 không tương đương domain C03 cùng số.
2. **C02 không có** AI/GenAI (Bedrock, AgentCore, RAG, Guardrails), nhiều chủ đề D5 mới (SLO, Container Insights, Synthetics/RUM), PQC, data residency, threat modeling… Các chủ đề này phải luyện bằng câu tự luyện trong bộ này và nguồn khác (ví dụ Official Practice Question Set trên AWS Skill Builder, cần đăng nhập).
3. **Một số câu C02 dùng dịch vụ đã bị bỏ** (IoT, WorkSpaces, Rekognition/Textract, Service Catalog, Batch, App Runner…). Nếu một câu mà đáp án đúng phụ thuộc vào dịch vụ đó, đánh dấu "chỉ C02" và đừng tốn thời gian.
4. **Một số giả định có thể đã đổi** (ví dụ giới hạn Lambda, tên dịch vụ, tính năng mới). Xem [X6 §6](X-tong-hop/X6-diem-moi-c03.md#6-thay-đổi-dịch-vụ-aws-sau-khi-exam-guide-c03-được-viết).

## 8.2 Gắn nhãn (tag-map) câu C02 sang domain C03

Khi duyệt từng câu, đặt hai nhãn: **domain C03** và **task C03**. Bảng ánh xạ dưới đây (rút từ phần "Recategorizations" của exam guide) giúp gắn nhãn nhanh:

| Chủ đề trong câu C02 | Task C02 điển hình | Gắn sang C03 |
|---|---|---|
| Direct Connect, VPN, TGW, hybrid DNS | 1.1 | 1.3, 1.4 |
| VPC, subnet, IPAM, kiểm tra lưu lượng | 1.1, 1.2 | 1.4 |
| IAM federation, cross-account, data perimeter | 1.2 | 2.1 |
| KMS, CloudHSM | 1.2, 2.3 | 2.2 |
| Organizations, SCP, Control Tower, logging tập trung | 1.4 | 2.3, 5.3 |
| Compliance tự động, audit, chủ quyền dữ liệu | 3.2 | 2.3, 2.4 |
| Tag, chargeback, budgets | 1.5, 3.5 | 3.3 |
| Pricing, Spot, RI, Savings Plans, rightsizing | 2.5, 2.6, 3.5 | 3.1 |
| CloudFront, data transfer | 2.6, 3.3 | 3.2, 1.1.11 |
| S3 tiering, EBS, DynamoDB capacity | 2.6, 3.5 | 3.4 |
| Backup, DR, multi-Region failover | 1.3, 2.2, 3.1 | 4.2, 4.3 |
| Migration (rehost, replatform, DMS) | 4.1–4.4 | 4.1 (một phần 1.3) |
| CloudFormation, StackSets, CI/CD | 1.4, 2.1 | 5.1, 5.2 |
| Monitoring, logging, SLO | 3.1, 3.3 | 5.3 |
| Auto Scaling, health check, vận hành | 2.4, 3.1, 3.4 | 5.4, 1.1.9 |
| Messaging, serverless, container, microservices | 2.4, 4.4 | 1.1 |
| Database HA, scale, caching, tuning hiệu năng | 2.4, 2.5, 3.3 | 1.5 |

Cách làm gợi ý:

- Chạy một lượt, mỗi câu chỉ ghi `D<n>.<m>` và "đúng/sai". Sau 616 câu bạn có bản đồ điểm yếu **theo domain C03**, không phụ thuộc cách đánh số C02.
- Với câu sai, mở file task tương ứng, tìm mục "Bẫy thường gặp" và "Từ khoá đề → đáp án" rồi ghi lại bẫy đã mắc.
- Không học thuộc đáp án. Dùng chiến lược trong [X8](X-tong-hop/X8-chien-luoc-lam-bai.md): đọc lại và diễn giải bằng lời của mình tại sao các phương án khác sai.

## 8.3 Phối hợp theo giai đoạn

| Giai đoạn | Dùng bộ tài liệu này | Dùng câu C02 |
|---|---|---|
| Tuần 1–5 (8 tuần) | Đọc Phần I, làm câu tự luyện cuối file | Chỉ làm câu **đúng chủ đề tuần đó** (lọc theo bảng 8.2), 15–25 câu/tuần |
| Tuần 6–7 | Đọc Phần II các task yếu | 30–40 câu/tuần, trộn ngẫu nhiên các domain |
| Tuần 8 | Đọc lại X6, X8 | Dựng 2 đề 75 câu từ ngân hàng, loại câu "chỉ C02" và câu dịch vụ bị bỏ |

> Ứng dụng trainer riêng cho SAP (nạp 616 câu và gắn nhãn domain C03) nằm trong kế hoạch tương lai của PLAN, chưa có trong đợt này.

---

# 9. Checklist ngày thi

## 9.1 Một tuần trước

- [ ] Đặt lịch thi (Pearson VUE: tại trung tâm hoặc online proctored). Khung giờ nên là lúc bạn tỉnh táo nhất.
- [ ] Kiểm tra giấy tờ tên hợp lệ khớp với tên đăng ký; đọc quy định thi của Pearson VUE.
- [ ] Nếu thi online: chạy system test, kiểm tra camera, mic, mạng ổn định; dọn bàn làm việc theo quy định.
- [ ] Hai đề mô phỏng xong; danh sách lỗi lặp ≤ 10 mục.
- [ ] Chuẩn bị nhu cầu đặc biệt (kéo dài thời gian nếu đủ điều kiện) từ sớm, vì phải được duyệt trước.

## 9.2 Đêm trước

- [ ] Không học kiến thức mới. Chỉ đọc lại X4 (bẫy), X2 (từ khoá) hoặc bảng so sánh yếu nhất.
- [ ] Ngủ đủ. Thức khuya học thêm thường mất nhiều hơn được với đề 180 phút.
- [ ] Chuẩn bị đường đi, giấy tờ; hoặc kiểm tra lại phòng thi online.

## 9.3 Sáng ngày thi

- [ ] Ăn nhẹ có đạm, uống nước vừa phải. Đọc trước quy định nghỉ giữa giờ của nhà tổ chức thi (đồng hồ thường vẫn chạy khi bạn nghỉ).
- [ ] Đến sớm 30 phút (trung tâm) hoặc check-in online sớm.
- [ ] Không ôn kiến thức phút chót; chỉ nhìn lại ba bước đọc câu (xem [X8](X-tong-hop/X8-chien-luoc-lam-bai.md)).

## 9.4 Trong lúc thi

- [ ] Đồng hồ: lượt 1 ≤ 150 phút, còn ≥ 30 phút cho lượt 2 (chi tiết ở [X8 §6](X-tong-hop/X8-chien-luoc-lam-bai.md#6-phân-bổ-thời-gian-cho-180-phút-75-câu)).
- [ ] Đọc qualifier ở câu cuối trước, rồi mới đọc tình huống.
- [ ] Gặp câu quá dài/quá khó: chọn đáp án tốt nhất hiện có, **đánh dấu (flag)**, đi tiếp.
- [ ] Câu multiple response: đếm số đáp án cần chọn trước khi đọc phương án.
- [ ] Không để trống câu nào; không có phạt khi đoán.
- [ ] Mỗi ~45 phút: đứng dậy/duỗi người, hít thở, uống nước (nếu quy định cho phép).

## 9.5 Sau khi thi

- Kết quả đạt/không đạt xuất hiện ngay hoặc trong thời gian ngắn qua tài khoản chứng chỉ AWS; bảng điểm theo section chỉ để tham khảo.
- Nếu chưa đạt, dùng bảng phân loại theo section để nhận ra domain yếu, nhưng thận trọng như exam guide khuyến cáo (dữ liệu section chỉ mang tính tổng quát).

---

# 10. Bản đồ file toàn bộ bộ tài liệu

```
aws-sap-co3/
├── 00-tong-quan-sap-c03.md         ← bạn đang ở đây
├── D1-thiet-ke-kien-truc/          (1.1–1.5 + 00-tong-quan-domain)   25%
├── D2-bao-mat-governance/          (2.1–2.5 + 00-tong-quan-domain)   25%
├── D3-toi-uu-chi-phi/              (3.1–3.4 + 00-tong-quan-domain)   15%
├── D4-resilience-migration/        (4.1–4.3 + 00-tong-quan-domain)   15%
├── D5-van-hanh-tu-dong-hoa/        (5.1–5.4 + 00-tong-quan-domain)   20%
└── X-tong-hop/
    ├── X1-cay-quyet-dinh.md        cây quyết định liên domain
    ├── X2-tu-khoa-de-thi.md        từ khoá đề → đáp án
    ├── X3-so-sanh-dich-vu.md       so sánh dịch vụ gần giống
    ├── X4-bay-thuong-gap.md        bẫy thường gặp
    ├── X5-so-lieu-gioi-han.md      số liệu, giới hạn
    ├── X6-diem-moi-c03.md          điểm mới C03 so với C02
    ├── X7-thuat-ngu.md             thuật ngữ
    └── X8-chien-luoc-lam-bai.md    chiến lược làm bài SAP
```

Liên kết trực tiếp:

- [X1 — Cây quyết định](X-tong-hop/X1-cay-quyet-dinh.md) · [X2 — Từ khoá đề](X-tong-hop/X2-tu-khoa-de-thi.md) · [X3 — So sánh dịch vụ](X-tong-hop/X3-so-sanh-dich-vu.md) · [X4 — Bẫy thường gặp](X-tong-hop/X4-bay-thuong-gap.md)
- [X5 — Số liệu, giới hạn](X-tong-hop/X5-so-lieu-gioi-han.md) · [X6 — Điểm mới C03](X-tong-hop/X6-diem-moi-c03.md) · [X7 — Thuật ngữ](X-tong-hop/X7-thuat-ngu.md) · [X8 — Chiến lược làm bài](X-tong-hop/X8-chien-luoc-lam-bai.md)

---

## 🔗 Tham khảo

- Exam guide SAP-C03: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
- So sánh SAP-C02 và SAP-C03 (AWS): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.html
- Trang chứng chỉ (số câu, thời lượng, lệ phí): https://aws.amazon.com/certification/certified-solutions-architect-professional/
- Bản tổng hợp cục bộ: `raw/exam-guide/sap-c03-exam-guide.md`, `sap-c03-structure.json`, `c02-vs-c03.md`
- AWS Well-Architected Framework: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
