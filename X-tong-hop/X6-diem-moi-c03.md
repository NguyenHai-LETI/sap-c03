# 🆕 X6 — Điểm mới của SAP-C03 so với SAP-C02

> Tài liệu tổng hợp liên domain: mọi thứ mới hoặc đổi chỗ ở C03, giải thích cho người học. Khung: `raw/exam-guide/c02-vs-c03.md` và trang so sánh chính thức của AWS. Chi tiết kỹ thuật từng skill nằm ở file task; ở đây chỉ nói "học gì" và trỏ link.
> Quay về [Tổng quan](../00-tong-quan-sap-c03.md) · Chiến lược làm bài: [X8](X8-chien-luoc-lam-bai.md)

## 📋 Mục lục

1. [Tái cấu trúc domain: 4 thành 5](#1-tái-cấu-trúc-domain-4-thành-5)
2. [37 skill mới, nhóm theo chủ đề](#2-37-skill-mới-nhóm-theo-chủ-đề)
3. [Nội dung bị bỏ hoặc gộp](#3-nội-dung-bị-bỏ-hoặc-gộp)
4. [Thay đổi danh sách dịch vụ trong phạm vi](#4-thay-đổi-danh-sách-dịch-vụ-trong-phạm-vi)
5. [Học thế nào khi đã quen C02](#5-học-thế-nào-khi-đã-quen-c02)
6. [Thay đổi dịch vụ AWS sau khi exam guide C03 được viết](#6-thay-đổi-dịch-vụ-aws-sau-khi-exam-guide-c03-được-viết)
7. [Cách suy luận khi đề và tài liệu mới có thể khác nhau](#7-cách-suy-luận-khi-đề-và-tài-liệu-mới-có-thể-khác-nhau)
8. [🔗 Tham khảo](#-tham-khảo)

---

# 1. Tái cấu trúc domain: 4 thành 5

## 1.1 Hình dạng đề

| | C02 (dùng đến 2026-11-16) | C03 (dùng từ 2026-11-17) |
|---|---|---|
| Số domain | 4 | **5** |
| Số task | 20 | 21 |
| Mức chi tiết | Task → "Knowledge of" (93) + "Skills in" (94) không đánh số | Task → **115 skill đánh số** (x.y.z), không còn danh sách Knowledge |
| Danh sách "Technologies and Concepts" | Có (12 mục chung chung) | Bỏ |
| Danh sách dịch vụ | 150 mục theo tên | 105 mục, chỉ dịch vụ cha |
| Chủ đề AI có trách nhiệm | "Emerging topics" không tính điểm (pretest) | **Task 2.5 tính điểm** |
| Format (số câu, thời gian, điểm đỗ) | 65 + 10 câu, 180 phút, đỗ 750 | **Không đổi** |

Các domain được cắt lại từ "loại tình huống" (phức tạp tổ chức / giải pháp mới / cải tiến / migration) sang **trụ cột kiểu Well-Architected** (xây dựng, bảo mật, chi phí, resilience, vận hành).

| Domain C02 | % | Domain C03 | % |
|---|---|---|---|
| D1 Design Solutions for Organizational Complexity | 26 | D1 Architecture Design and Implementation Built for the Cloud | 25 |
| D2 Design for New Solutions | 29 | D2 Security, Compliance, and Governance | 25 |
| D3 Continuous Improvement for Existing Solutions | 25 | D3 Cost-Optimized Architecture Design | 15 |
| D4 Accelerate Workload Migration and Modernization | 20 | D4 Resilience, Migration, and Business Continuity | 15 |
| (không có) | – | **D5 Operational Excellence and Automation (mới)** | 20 |

**Đừng so sánh theo số thứ tự.** "D2" của C02 (giải pháp mới, 29%) không liên quan gì đến "D2" của C03 (bảo mật, 25%).

Hệ quả cho người ôn:

- Bảo mật/governance giờ có domain riêng 25%, bằng domain kiến trúc.
- Chi phí giảm từ rải rác khắp C02 xuống còn 15%, nhưng qualifier "MOST cost-effective" vẫn có mặt ở mọi domain.
- Vận hành là domain mới 20%: IaC, CI/CD, observability, tự động hoá.
- Migration từ 20% còn là một task (4.1) trong domain 15%.
- Chủ đề **hiệu năng** (C02 2.5 và 3.3) không còn task riêng; còn lại qua 1.5 (database/storage/caching), 1.1 (edge, ingress), 5.3 (SLO).

## 1.2 Bản đồ: nội dung C02 đã đi đâu

Rút từ mục "Recategorizations" của exam guide C03. Mục đánh dấu (*) là suy luận của tài liệu này vì AWS không nêu rõ.

| Task C02 | Nội dung chính | Nay nằm ở C03 |
|---|---|---|
| 1.1 Architect network connectivity | VPC, subnet, IPAM; DX, VPN, DNS hybrid | [1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md), [1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md) |
| 1.2 Prescribe security controls | Federation, least privilege, data perimeter; CloudHSM; kiểm tra lưu lượng | [2.1](../D2-bao-mat-governance/2.1-identity-federation.md), [2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md), [1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) |
| 1.3 Design reliable and resilient architectures | Backup/DR với retention tối ưu chi phí | [3.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md); phần còn lại rải vào [4.2](../D4-resilience-migration/4.2-disaster-recovery.md), [4.3](../D4-resilience-migration/4.3-business-continuity.md) (*) |
| 1.4 Design a multi-account environment | Event routing; guardrail/landing zone; logging; SCP/RCP; backup governance; StackSets; log aggregation | [1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [4.3](../D4-resilience-migration/4.3-business-continuity.md), [5.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md), [5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) |
| 1.5 Cost optimization and visibility | Tagging enforcement | [3.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md) |
| 2.1 Deployment strategy | IaC, CI/CD | [5.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md), [5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md) |
| 2.2 Business continuity | DR đa Region, kiểm thử DR | [4.2](../D4-resilience-migration/4.2-disaster-recovery.md) |
| 2.3 Security controls for new solutions | (AWS không liệt kê riêng) | Rải trong D2 (*) |
| 2.4 Reliability requirements | Stateless, auto scaling, database HA | [1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md), [5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) |
| 2.5 Performance objectives | Rightsizing, scaling | [3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md); phần còn lại rải vào 1.5 (*) |
| 2.6 Cost optimization for new solutions | Graviton, Step Functions, data transfer, replication, DB cost, tiering | [3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md), [3.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md), [3.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md) |
| 3.1 Operational excellence | DR assessment, failover test, chaos, observability, health, capacity | [4.2](../D4-resilience-migration/4.2-disaster-recovery.md), [4.3](../D4-resilience-migration/4.3-business-continuity.md), [5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md), [5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) |
| 3.2 Improve security | Compliance tự động, chủ quyền dữ liệu, audit, ransomware, policy as code, secrets | [2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [2.4](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md), [4.3](../D4-resilience-migration/4.3-business-continuity.md), [5.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md) |
| 3.3 Improve performance | Edge, caching CDN, SLO | [1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [3.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md), [5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) |
| 3.4 Improve reliability | (AWS không liệt kê riêng) | Rải vào D4, D5 (*) |
| 3.5 Cost optimization opportunities | Chargeback, budgets, anomaly, block storage | [3.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md), [3.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md) |
| 4.1 Select workloads for migration | Discovery, đánh giá | [4.1](../D4-resilience-migration/4.1-chien-luoc-migration.md) (skill 4.1.1) (*) |
| 4.2 Optimal migration approach | Đồng bộ dữ liệu hybrid; rehost | [1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md), [4.1](../D4-resilience-migration/4.1-chien-luoc-migration.md) |
| 4.3 New architecture for existing workloads | (AWS không liệt kê riêng) | Rải trong D1, D4 (*) |
| 4.4 Modernization | Event-driven, container, tích hợp hệ thống cũ, refactor, mainframe | [1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md), [4.1](../D4-resilience-migration/4.1-chien-luoc-migration.md) |

Chiều ngược lại: C03 **1.2 (AI/ML)** và **2.5 (AI có trách nhiệm)** không nhận gì từ C02; chúng hoàn toàn mới.

---

# 2. 37 skill mới, nhóm theo chủ đề

Toàn bộ 37 skill mới nằm trong 115 skill của C03 (khoảng 1/3 đề). Bảng đếm theo nhóm:

| Nhóm | Số skill | Task chứa chúng |
|---|---|---|
| A. GenAI và AI agent | 11 | 1.2, 2.5, 3.1, 3.2, 5.2, 5.3 |
| B. Dữ liệu và lakehouse | 4 | 1.1, 1.5 |
| C. Ứng dụng cloud-native: container, service mesh, ingress, multi-tenant | 7 | 1.1, 4.2 |
| D. Hybrid và mạng | 2 | 1.3, 1.4 |
| E. Bảo mật: identity, PQC, data residency, tuân thủ | 6 | 2.1, 2.2, 2.4 |
| F. DevSecOps | 2 | 5.2 |
| G. Observability và chi phí quan sát | 3 | 3.4, 5.3 |
| H. Resilience và vận hành an toàn | 2 | 5.4 |
| **Tổng** | **37** | |

## A. GenAI và AI agent (11 skill)

Hai task mới hoàn toàn (1.2, 2.5) cộng bốn skill AI nằm rải ở domain khác. Nhớ giới hạn phạm vi: đề hỏi **tích hợp và vận hành** AI, không hỏi huấn luyện hay fine-tune mô hình.

| Skill | Học gì | Link |
|---|---|---|
| 1.2.1 Generative AI integrations, kể cả multi-account | Gọi Bedrock từ ứng dụng; mô hình tài khoản trung tâm cấp quyền model cho nhiều account, quản lý quyền gọi model theo role; inference profile | [1.2 §1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#1-tích-hợp-generative-ai-với-amazon-bedrock-skill-121) |
| 1.2.2 AI agent tích hợp công cụ | Agent là vòng lặp "suy luận, gọi tool, quan sát"; Bedrock AgentCore (runtime, gateway, memory, identity, observability) để chạy agent an toàn; tool qua API/Lambda | [1.2 §2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#2-kiến-trúc-ai-agent-và-tích-hợp-công-cụ-skill-122) |
| 1.2.3 ML inference | Chọn endpoint SageMaker AI: real-time, serverless, asynchronous, batch; mô hình tự host so với Bedrock | [1.2 §3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#3-kiến-trúc-ml-inference-với-amazon-sagemaker-ai-skill-123) |
| 1.2.4 RAG | Pipeline nạp (chunking, embedding, vector store) và truy xuất; Bedrock Knowledge Bases; khi nào dùng RAG thay vì fine-tune | [1.2 §4](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124) |
| 2.5.1 Content filtering | Bedrock Guardrails: lọc nội dung, chủ đề bị cấm, che PII, kiểm tra grounding | [2.5 §1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#1-guardrails-lọc-nội-dung-và-tuân-thủ-cho-genai-skill-251) |
| 2.5.2 Access control cho GenAI/agent | Ai được gọi model, agent được gọi tool nào, thay mặt ai (AgentCore Identity, IAM, tách bạch danh tính người dùng và agent) | [2.5 §2](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#2-kiểm-soát-truy-cập-cho-ai-sinh-tạo-và-agent-skill-252) |
| 2.5.3 Human oversight | Phê duyệt của con người trước hành động rủi ro: Step Functions (chờ callback/task token), SNS thông báo người duyệt | [2.5 §3](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#3-giám-sát-của-con-người-và-quy-trình-phê-duyệt-skill-253) |
| 3.1.4 Chi phí AI/ML | Chọn tier dịch vụ (on-demand, batch, provisioned throughput), batching, caching (prompt caching, cache kết quả) | [3.1 §4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#4-tối-ưu-chi-phí-aiml-bedrock-và-sagemaker-ai) |
| 3.2.5 Truyền dữ liệu cho AI | Cross-Region inference: tăng khả năng chịu tải/độ sẵn sàng nhưng dữ liệu có thể rời Region; liên hệ ràng buộc data residency | [3.2 §5](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#5-tối-ưu-chi-phí-truyền-dữ-liệu-cho-aiml-cross-region-inference) |
| 5.2.4 Đánh giá ứng dụng AI | Bedrock Evaluations: đo chất lượng, độ đúng, độ an toàn đầu ra trước khi triển khai; đưa vào pipeline CI/CD | [5.2 §6](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#6-đánh-giá-ứng-dụng-aiml-và-kiểm-chứng-đầu-ra-amazon-bedrock-evaluations) |
| 5.3.5 Giám sát AI/ML | Độ trễ inference, hiệu năng model/agent, token, drift (SageMaker Model Monitor); invocation logging của Bedrock | [5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) §5 |

Thêm: audit **lời gọi model và phản hồi** (skill 2.3.2, 2.4.3: không đánh dấu "mới" riêng nhưng có nội dung AI) và token usage cho chargeback (3.3.4). Xem [2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [2.4](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md), [3.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md).

## B. Dữ liệu và lakehouse (4 skill)

| Skill | Học gì | Link |
|---|---|---|
| 1.1.3 Pipeline dữ liệu serverless | Kinesis Data Streams đến Lambda/Glue, định dạng cột (Parquet), phân vùng, Athena truy vấn S3; chọn Lambda hay Glue theo quy mô và độ trễ | [1.1 §3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless) |
| 1.5.1 Data lake và lakehouse | S3 làm lớp lưu trữ; định dạng bảng mở Apache Iceberg (ACID, schema evolution, time travel); Redshift Spectrum truy vấn dữ liệu trên S3; Lake Formation cấp quyền | [1.5 §1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#1-data-lake-và-lakehouse-s3-iceberg-lake-formation-redshift-spectrum) |
| 1.5.2 Phân tích real-time và batch | EMR, Redshift, MSK, AppFlow; khi nào Kinesis, khi nào MSK; Lambda architecture vs kappa | [1.5 §2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#2-pipeline-phân-tích-batch-và-real-time) |
| 1.5.7 Catalog và chia sẻ dữ liệu đa account | Glue Data Catalog, Lake Formation chia sẻ xuyên account, Clean Rooms cộng tác mà không lộ dữ liệu thô | [1.5 §7](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#7-data-catalog-và-chia-sẻ-dữ-liệu-xuyên-tài-khoản-glue-lake-formation-clean-rooms) |

Mẹo: đề thường cho tình huống "nhiều account sản xuất dữ liệu, một account phân tích, cần quyền theo cột/hàng, ít vận hành nhất". Câu trả lời xoay quanh Lake Formation + Glue Data Catalog, không phải bucket policy từng bucket.

## C. Ứng dụng cloud-native: container, service mesh, ingress, multi-tenant (7 skill)

| Skill | Học gì | Link |
|---|---|---|
| 1.1.4 Durable workflow | Step Functions (Standard vs Express) và Lambda durable functions: checkpoint/replay, chờ lâu mà không giữ compute, retry và bù trừ (saga) | [1.1 §4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) |
| 1.1.7 Service mesh | VPC Lattice (kết nối giữa nhiều VPC/account, auth policy) và ECS Service Connect (trong cụm ECS); **App Mesh đã hết hỗ trợ ngày 2026-09-30**, nên chỉ là bối cảnh | [1.1 §7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) |
| 1.1.8 Quản lý image | ECR: quét khi push/liên tục (Inspector), lifecycle policy, replication đa Region/account | [1.1 §8](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#8-quản-lý-container-image-với-ecr) |
| 1.1.10 Ingress | ALB vs NLB vs API Gateway; AWS Load Balancer Controller cho EKS; chọn theo giao thức, nguồn IP, tính phí | [1.1 §10](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#10-ingress-pattern-alb-nlb-lb-controller-api-gateway) |
| 1.1.12 WebSocket và pub/sub | API Gateway WebSocket API (quản lý connection, `@connections`), pub/sub bằng SNS/EventBridge, so sánh với polling | [1.1 §12](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-real-time-websocket-và-publish-subscribe) |
| 1.1.13 Multi-tenant | Silo vs pool (và bridge); tenant context trong Cognito; row-level security; khoá mã hoá riêng cho từng tenant; chống "noisy neighbor" | [1.1 §13](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#13-kiến-trúc-multi-tenant-và-tenant-isolation) |
| 4.2.6 Multi-cluster container | EKS/ECS nhiều cluster, nhiều Region cho HA và DR; định tuyến lưu lượng, đồng bộ cấu hình và image | [4.2 §6](../D4-resilience-migration/4.2-disaster-recovery.md) |

## D. Hybrid và mạng (2 skill)

| Skill | Học gì | Link |
|---|---|---|
| 1.3.5 Hybrid compute | Outposts, Local Zones, EKS Anywhere, ECS Anywhere: khi nào cần chạy gần on-premises (độ trễ, dữ liệu phải ở tại chỗ) | [1.3 §5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md) |
| 1.4.4 IPv6 và dual-stack | Dual-stack VPC, subnet IPv6-only, NAT64/DNS64, egress-only internet gateway; địa chỉ IPv4 công cộng có phí, nên IPv6 còn là bài toán chi phí | [1.4 §4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) |

## E. Bảo mật: identity, PQC, data residency, tuân thủ (6 skill)

| Skill | Học gì | Link |
|---|---|---|
| 2.1.2 Authn/authz cho ứng dụng | Cognito user pool (đăng nhập, token) vs identity pool (cấp credential AWS); OAuth 2.0 flows; Verified Permissions; EKS Pod Identity so với IRSA | [2.1 §2](../D2-bao-mat-governance/2.1-identity-federation.md#2-xác-thực--phân-quyền-cho-ứng-dụng-cognito-oauth-20-verified-permissions-eks-pod-identity) |
| 2.1.5 Workload identity hybrid/multi-cloud | IAM Roles Anywhere: máy ngoài AWS dùng chứng chỉ X.509 (trust anchor từ Private CA hoặc CA ngoài) để lấy credential tạm; thay cho access key dài hạn | [2.1 §5](../D2-bao-mat-governance/2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere) |
| 2.2.4 Post-quantum cryptography | Mối đe doạ "thu thập bây giờ, giải mã sau"; ML-KEM (trao đổi khoá) và ML-DSA (chữ ký) với KMS; TLS lai (hybrid) | [2.2 §4](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#4-mật-mã-hậu-lượng-tử-post-quantum-cryptography) |
| 2.4.4 Data residency | Region-specific deployment; chặn Region bằng SCP (`aws:RequestedRegion`) hay Control Tower Region deny; hạn chế sao chép dữ liệu xuyên Region; ngoại lệ cho dịch vụ toàn cầu | [2.4 §4](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#4-data-residency-và-region-deny) |
| 2.4.5 Bằng chứng tuân thủ | AWS Artifact (báo cáo, thoả thuận), Config/Security Hub làm bằng chứng liên tục | [2.4 §5](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#5-thu-thập-bằng-chứng-tuân-thủ-và-báo-cáo) |
| 2.4.6 Threat modeling | Mô hình hoá mối đe doạ (ví dụ STRIDE), ánh xạ rủi ro sang biện pháp giảm thiểu | [2.4 §6](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#6-đánh-giá-rủi-ro-và-threat-modeling) |

## F. DevSecOps (2 skill)

| Skill | Học gì | Link |
|---|---|---|
| 5.2.2 Quét bảo mật và ký artifact | Inspector, ECR scanning trong pipeline; chặn pipeline khi có lỗ hổng nghiêm trọng; ký image/code để chỉ chạy artifact đã ký | [5.2 §2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#2-quét-bảo-mật-và-ký-artifact-trong-pipeline), [§3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#3-bảo-vệ-chính-pipeline-và-chuỗi-cung-ứng-phần-mềm) |
| 5.2.3 Pipeline đa account/Region | CodePipeline triển khai cross-account với role delegation; promote artifact từ dev sang prod; artifact store và khoá KMS dùng chung | [5.2 §4](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion) |

## G. Observability và chi phí quan sát (3 skill)

| Skill | Học gì | Link |
|---|---|---|
| 3.4.5 Observability tiết kiệm | Lọc log trước khi lưu, gộp metric, đặt retention, chuyển log sang lớp rẻ hơn hoặc S3 | [3.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md) |
| 5.3.2 Giám sát container | Container Insights cho ECS/EKS: metric, log, cảnh báo ở mức cluster/service/pod | [5.3 §2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) |
| 5.3.6 Trải nghiệm người dùng | CloudWatch Synthetics (canary tổng hợp) và RUM (người dùng thật); khi nào cái nào | [5.3 §6](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) |

## H. Resilience và vận hành an toàn (2 skill)

| Skill | Học gì | Link |
|---|---|---|
| 5.4.2 Controlled remediation | Tự sửa lỗi nhưng có rào chắn: circuit breaker, rate limit, bulkhead, retry với exponential backoff (+ jitter); tránh "bão retry" làm sập dịch vụ phụ thuộc | [5.4 §2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) |
| 5.4.5 Runbook và incident response tự động | Systems Manager Automation, EventBridge kích hoạt; vá lỗi, sửa, scale tự động; phê duyệt khi rủi ro cao | [5.4 §5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) |

Chaos engineering ([4.3 §5](../D4-resilience-migration/4.3-business-continuity.md)) không nằm trong 37 skill mới (nó chỉ được đưa về task 4.3), nhưng là phần mới về mặt dịch vụ (FIS thêm vào phạm vi), nên học cùng nhóm H.

---

# 3. Nội dung bị bỏ hoặc gộp

AWS chỉ nêu ba mục bị **bỏ** rõ ràng:

- C02 D2 Task 1: "Application upgrade path" (lộ trình nâng cấp ứng dụng lên dịch vụ/tính năng mới).
- C02 D2 Task 1: "Delegating to AWS" (giao việc phát triển/triển khai phức tạp cho AWS).
- C02 D4 Task 2: "Migration-tool security" (bảo mật công cụ migration).

AWS nhắc: các ý này "có thể vẫn ngầm có trong skill khác". Thực tế, ý tưởng "ưu tiên dịch vụ managed" vẫn là tinh thần chung của đề; xem [X8](X8-chien-luoc-lam-bai.md).

Quan sát (không phải phát biểu của AWS, theo người tổng hợp): C02 từng nêu tên Trusted Advisor, Pricing Calculator, S3 Storage Lens, Migration Hub, Application Discovery Service, Snow Family, "chọn Region/AZ", "troubleshoot lưu lượng mạng" và "database chuyên dụng" như một chủ đề riêng; C03 không nêu tên chúng trong skill nào. Đừng kết luận đề sẽ không hỏi; chỉ nên giảm ưu tiên.

Ngoài ra, phần lớn skill C02 chỉ được **gộp** thành task rộng hơn, "không giảm mức nhấn mạnh" (lời AWS). Việc đổi chỗ chủ yếu là đổi cách đếm.

---

# 4. Thay đổi danh sách dịch vụ trong phạm vi

## 4.1 20 dịch vụ được thêm (chưa có ở C02)

| Nhóm | Dịch vụ thêm |
|---|---|
| AI/ML | Amazon Bedrock |
| Compute và scaling | AWS Application Auto Scaling, AWS Local Zones, Reserved Instances (mục riêng trong nhóm CFM) |
| Database | Amazon MemoryDB |
| Developer Tools | AWS CDK, AWS CodeCommit, AWS Distro for OpenTelemetry |
| Network | Amazon VPC Lattice, AWS Cloud WAN |
| Security | Amazon Security Lake, Amazon Verified Permissions, AWS Verified Access |
| Analytics | AWS Clean Rooms (xếp nhóm Analytics) |
| Quản lý chi phí | AWS Cost Categories |
| Migration | AWS Data Transfer Terminal, AWS Transform |
| Storage | Amazon Data Lifecycle Manager |
| Resilience | AWS Resilience Hub, AWS Fault Injection Service (nhóm mới "Testing and Resilience") |

Đổi tên và chuyển nhóm (không tính là mới): AWS Application Migration Service nay là **AWS Transform MGN (trước đây là Application Migration Service)**; Redshift và AppFlow chuyển nhóm sang Analytics; AWS Application Auto Scaling thay cho các mục "AWS Auto Scaling" và "Amazon EC2 Auto Scaling" của C02. Trong C03, tên **AWS Security Hub CSPM** được dùng ở skill 2.3.5.

## 4.2 Dịch vụ bị bỏ khỏi danh sách (AWS nêu rõ)

| Loại | Chi tiết |
|---|---|
| Cả nhóm | Toàn bộ AWS IoT; End User Computing (AppStream 2.0, WorkSpaces); Media Services (Elastic Transcoder, Kinesis Video Streams) |
| AI/ML đơn lẻ (thay bằng Bedrock và SageMaker AI) | Comprehend, Fraud Detector, Kendra, Lex, Personalize, Polly, Rekognition, Textract, Transcribe, Translate |
| Dịch vụ riêng lẻ | CodeGuru, Lightsail, Managed Blockchain, Pinpoint, SES, Amplify, App Runner, Batch, CodeArtifact, Data Exchange, Device Farm, Health Dashboard, License Manager, Proton, Service Catalog, Wavelength |

## 4.3 Nhóm "vắng tên nhưng AWS không nói bỏ"

Phép so sánh cơ học hai danh sách cho thấy nhiều mục C02 không còn tên trong danh sách C03 mà AWS không giải thích. Có hai cách hiểu:

- **Tính năng con của dịch vụ cha** còn lại (CloudWatch Logs thuộc CloudWatch, STS thuộc IAM, Aurora Serverless thuộc Aurora, ECS/EKS Anywhere thuộc ECS/EKS, S3 Glacier thuộc S3, EC2 Auto Scaling thuộc EC2/Application Auto Scaling).
- **Dịch vụ độc lập có thể đã rời danh sách:** AppSync, Data Firehose, Managed Service for Apache Flink, Managed Grafana, Managed Service for Prometheus, Application Discovery Service, Migration Hub, Snow Family, Trusted Advisor, Well-Architected Tool, Artifact, Audit Manager, Firewall Manager, Detective, Macie, IAM Identity Center.

Nhưng vài mục trong nhóm thứ hai **vẫn xuất hiện trong ví dụ của skill C03**: IAM Identity Center (2.1.1), AWS Artifact (2.4.5), Private CA (2.2.2), Cost Anomaly Detection (3.3.5), Application Recovery Controller (4.2.4), AgentCore/Guardrails/Knowledge Bases/Evaluations, ECS Service Connect, EKS Pod Identity, CloudFormation Hooks, Synthetics/RUM/Application Signals, Load Balancer Controller, Redshift Spectrum. **Quy tắc: tên nào có trong skill thì coi là trong phạm vi.**

## 4.4 Ý nghĩa thực tế

| Tình huống | Cách xử lý |
|---|---|
| Dịch vụ bị bỏ xuất hiện trong **phương án** | Rất có thể là **distractor** hoặc phương án "đúng nhưng nặng nề"; đừng loại chỉ vì lạ, nhưng nghi ngờ nó |
| Đáp án đúng **cần** dịch vụ đã bị bỏ (ví dụ Service Catalog, Macie, Detective) | Khả năng thấp ở đề C03 nhưng không bằng 0; chỉ cần biết dịch vụ làm gì ở mức nhận diện |
| Câu C02 trong ngân hàng luyện dùng dịch vụ đã bỏ | Đánh dấu "chỉ C02", học khái niệm chứ không học sâu dịch vụ |
| Danh sách out-of-scope (Braket, GameLift, DeepRacer, Ground Station…) | Chỉ làm nhiễu rõ ràng; gặp trong phương án thì loại |
| Dịch vụ mới được thêm | Đây là chỗ đề có thể hỏi đáp án đúng; học kỹ |
| Dịch vụ được liệt kê nhưng bị đổi tên | Đề dùng tên mới; tên cũ có thể vẫn xuất hiện trong tài liệu, ví dụ "Application Migration Service" |

AWS cũng ghi danh sách là "không đầy đủ và có thể thay đổi", nên coi danh sách là **hướng dẫn xác suất**, không phải ranh giới tuyệt đối.

---

# 5. Học thế nào khi đã quen C02

Ưu tiên theo "tỉ lệ mới":

| Ưu tiên | Nội dung | Lý do |
|---|---|---|
| 1 | Task 1.2, 2.5 (AI) | Mới 100%, nên không có kiến thức nền từ C02 |
| 2 | Toàn bộ Domain 5 | Domain mới; 8/21 skill mới, và các skill còn lại bị gom từ nhiều task C02 |
| 3 | 1.5 (lakehouse, analytics, catalog) và 1.1 (7 skill mới) | Nhiều dịch vụ/kỹ thuật mới (Iceberg, VPC Lattice, durable Lambda, multi-tenant) |
| 4 | 2.1.2, 2.1.5, 2.2.4, 2.4.4–2.4.6 | Skill bảo mật mới, ít xuất hiện trong ngân hàng câu cũ |
| 5 | Phần còn lại | Nhiều nội dung quen nhưng đã được viết lại mức độ chi tiết; vẫn đọc kỹ bảng skill |

Với ngân hàng câu C02: xem hướng dẫn tag-map ở [tổng quan §8](../00-tong-quan-sap-c03.md#8-dùng-bộ-tài-liệu-này-cùng-ngân-hàng-câu-hỏi-đã-có).

---

# 6. Thay đổi dịch vụ AWS sau khi exam guide C03 được viết

Exam guide C03 và bộ câu hỏi được viết trước 2026-11 (ngày bắt đầu áp dụng 2026-11-17). AWS tiếp tục ra tính năng mới hàng tuần; một số thay đổi **làm sai các giả định "kinh điển"**. Phần này ghi lại những thay đổi đã kiểm chứng trên trang AWS và cách xử lý.

> Quy ước: **[Đã đọc]** là trang thông báo chính thức đã được mở đọc khi viết tài liệu này; **[Thấy trong kết quả tìm kiếm]** là tiêu đề/tóm tắt trên `aws.amazon.com` hiện ra khi tìm kiếm, chưa đọc từng trang chi tiết. Hãy mở lại trang gốc nếu cần chắc chắn trước khi dựa vào chi tiết.

## 6.1 Lambda: timeout tối đa của hàm theo yêu cầu nâng từ 15 lên 30 phút (tháng 11/2026)

**[Đã đọc]** AWS thông báo ngày 2026-11-19: Lambda cho phép timeout **30 phút** (trước đây 15 phút) cho **on-demand Event Functions**, áp dụng cho cả gọi đồng bộ, bất đồng bộ và event source mapping, ở mọi Region thương mại. Chạy được với Lambda durable functions và khi gọi từ Step Functions Standard. Giá Lambda giữ nguyên. Nguồn: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/

Liên quan: **Lambda Managed Instances**. Với loại này, gọi đồng bộ cũng lên 30 phút; gọi bất đồng bộ và event source mapping đã được nâng lên **90 phút** từ 2026-09. Theo tài liệu Lambda, Amazon MQ và Amazon DocumentDB event source mapping vẫn giữ mức 15 phút trên Managed Instances. Nguồn: https://aws.amazon.com/about-aws/whats-new/2026/09/aws-lambda-90-minute-function/ và https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html

Điều thông báo **không** nói: tương tác với giới hạn khác (ví dụ giới hạn thời gian tích hợp của API Gateway, visibility timeout của SQS). Khi thiết kế, vẫn phải kiểm tra riêng từng dịch vụ đứng trước hoặc sau Lambda.

Ý nghĩa với việc ôn thi:

- Nhiều câu cũ (kể cả ngân hàng C02) dựa vào "Lambda tối đa 15 phút", nên đáp án thường là **ECS/Fargate, Step Functions (chia nhỏ công việc) hoặc EC2** cho tác vụ dài (AWS Batch cũng hay xuất hiện trong câu C02 nhưng đã bị bỏ khỏi phạm vi C03). Câu viết trước 2026-11 vẫn có thể giả định 15 phút.
- Đề thật có thể tiếp tục dựa trên 15 phút, vì câu hỏi cần thời gian kiểm duyệt trước khi lên đề; mặt khác, các câu mới có thể đã tính tới 30 phút.
- Tác vụ dài hơn 30 phút (hoặc 15 phút trên bản cũ) vẫn không thể đơn giản chạy trong một hàm; kiến trúc quen thuộc (chia nhỏ bằng Step Functions, Fargate task) vẫn còn đúng.

## 6.2 Các thay đổi khác đã thấy sau tháng 11/2026

| Ngày | Thay đổi | Liên quan skill | Trạng thái kiểm chứng | Ghi chú cho người học |
|---|---|---|---|---|
| 2026-12-16 | IAM Identity Center kết nối **tối đa 3 external IdP** trên một instance (trước đó chỉ 1). Miễn phí khi dùng external IdP với SCIM, ở 17 Region bật sẵn | 2.1.1 | **[Đã đọc]** | Câu cũ "một IdP duy nhất cho mỗi instance" có thể đã lỗi thời; đáp án "gộp hai công ty vào một instance cần nhiều IdP" nay khả thi. Nguồn: https://aws.amazon.com/about-aws/whats-new/2026/12/iam-identity-center-multiple-idps/ |
| 2026-12-01 | IAM hỗ trợ **danh tính cho AI agent và workload (preview)**: mỗi agent/workload có identity riêng (chuẩn SPIFFE, credential ngắn hạn) dựa trên IAM role, dùng được trong policy và CloudTrail; hoạt động với EKS và AgentCore Runtime/Gateway | 2.5.2, 2.1.5 | **[Đã đọc]**, đang preview | Trang không nói quan hệ với AgentCore Identity. Preview thường chưa vào đề; chỉ nhận biết. Nguồn: https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/ |
| 2026-09-30 | **AWS App Mesh hết hỗ trợ**: console và tài nguyên không còn truy cập; AWS hướng dẫn chuyển sang ECS Service Connect hoặc VPC Lattice | 1.1.7 | **[Thấy trong kết quả tìm kiếm]** (tài liệu và blog containers của AWS) | Giải thích vì sao skill 1.1.7 chỉ nêu Lattice và Service Connect. Nếu phương án có App Mesh, nghi ngờ |
| 2026-11/12 | AWS Network Firewall: chính sách NGFW (2026-11-10), explicit proxy gắn NAT Gateway (2026-11-19), indicator cho agentic offensive framework (2026-12-14), internet firewall tự động (preview); AWS WAF cập nhật IP reputation list tương tự | 1.4.3 | **[Thấy trong kết quả tìm kiếm]** | Tính năng nhỏ; đề có thể không đụng tới. Nền tảng vẫn là Network Firewall + GWLB + WAF |
| 2025-12 | Security Hub mới (hợp nhất tín hiệu từ GuardDuty, Inspector, CSPM…) ra mắt; bản gốc đổi tên **Security Hub CSPM** | 2.3.2, 2.3.5 | **[Thấy trong kết quả tìm kiếm]** | Giải thích vì sao C03 viết "AWS Security Hub" (2.3.2) và "Security Hub CSPM" (2.3.5) |
| 2026-11 và sau | Nhiều thông báo AgentCore (ví dụ Runtime V2, Policy; riêng **Evaluations đã GA từ 03/2026**, xem [5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md)) từ tổng kết re:Invent 2026 | 1.2.2, 2.5.2, 5.2.4 | **Chưa kiểm chứng** (trừ Evaluations): chỉ thấy trong bài tổng hợp của bên thứ ba | Không đưa vào nội dung học. Khi thi, hãy dựa vào các khái niệm đã có trong exam guide (runtime, gateway, memory, identity, observability) |

Còn nhiều thông báo khác trong tháng 12/2026 (SES, Quick, Credential Daemon, WorkSpaces Applications…) nhưng không thuộc phạm vi thi nên không ghi.

## 6.3 Vì sao điều này xảy ra

- AWS cập nhật cấu hình/giới hạn theo từng tuần; câu thi được viết, thẩm định và thử nghiệm (10 câu không tính điểm) **vài tháng đến vài quý** trước khi lên đề.
- Exam guide ghi rõ danh sách dịch vụ "không đầy đủ và có thể thay đổi".
- Bộ câu hỏi bên ngoài (kể cả bộ C02 bạn có) thường **cũ hơn** tài liệu AWS hiện hành.

---

# 7. Cách suy luận khi đề và tài liệu mới có thể khác nhau

1. **Đề tự xác lập ràng buộc.** Nếu đề nói "tác vụ chạy 25 phút, phải serverless, ít thay đổi nhất", bạn đang bị buộc chọn theo ràng buộc đã nêu. Đừng tự thêm giả định về giới hạn mà đề không nhắc.
2. **Tìm đáp án đúng ở cả hai thế giới.** Với câu có liên quan đến giới hạn đã đổi, hỏi: "phương án nào đúng dù giới hạn là 15 hay 30 phút?" Thường có phương án an toàn trong cả hai (ví dụ Step Functions chia nhỏ, Fargate), và phương án còn lại sai vì lý do khác.
3. **Nếu đáp án duy nhất khác biệt chỉ nằm ở giới hạn**, đây là rủi ro thật. Ưu tiên phương án **khớp với phát biểu của đề**: nếu đề không nói con số mới, chọn theo kiến thức đã được dạy; nếu tuyên bố "gần đây" hay "mới nhất", chọn theo tài liệu hiện hành.
4. **Đừng loại phương án chỉ vì nó "trái với những gì bạn học".** Câu sai thường chứa lỗi kỹ thuật rõ ràng (sai dịch vụ, sai phạm vi, sai tầng). Một giới hạn lỗi thời hiếm khi là điểm duy nhất phân biệt.
5. **Thiên về nguyên tắc ổn định hơn số liệu.** Nguyên tắc: managed hơn tự quản, đa AZ cho HA, least privilege, thiết kế chịu lỗi, cách ly bằng account. Con số (giới hạn, giá, timeout) thay đổi nhanh.
6. **Khi học, ghi chú con số kèm ngày kiểm tra.** Ví dụ "Lambda timeout: 15 phút (trước 2026-11-19) / 30 phút (từ 2026-11-19, on-demand event functions)". Làm lại bảng này trước ngày thi cho vài con số đáng ngờ trong [X5](X5-so-lieu-gioi-han.md).
7. **Kiểm tra lại nguồn gốc trước ngày thi.** Đọc [What's New](https://aws.amazon.com/new/) tháng gần nhất, tập trung vào các dịch vụ trong phạm vi; đừng đọc mọi thứ.
8. **Trong kỳ thi, đừng tranh luận với đề.** Chọn đáp án tốt nhất theo nội dung đề đưa ra, đánh dấu câu nếu còn nghi ngờ, rồi đi tiếp. Xem [X8 §7](X8-chien-luoc-lam-bai.md#7-khi-giả-định-c02-và-tính-năng-mới-xung-đột).

---

## 🔗 Tham khảo

- So sánh SAP-C02 và SAP-C03 (AWS): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/sap-03-comparison.html
- Exam guide SAP-C03: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
- Lambda 30 phút (on-demand Event Functions): https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/
- Lambda Managed Instances 90 phút: https://aws.amazon.com/about-aws/whats-new/2026/09/aws-lambda-90-minute-function/
- Cấu hình timeout Lambda: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
- IAM Identity Center nhiều IdP: https://aws.amazon.com/about-aws/whats-new/2026/12/iam-identity-center-multiple-idps/
- IAM agent và workload identity (preview): https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/
- AWS App Mesh (kết thúc hỗ trợ): https://docs.aws.amazon.com/app-mesh/latest/userguide/what-is-app-mesh.html
- Network Firewall (các thông báo 2026): https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks/
- File cục bộ: `raw/exam-guide/c02-vs-c03.md`, `raw/exam-guide/sap-c03-structure.json`

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
