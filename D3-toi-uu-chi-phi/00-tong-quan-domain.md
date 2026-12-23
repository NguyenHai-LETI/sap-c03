# 💰 Domain 3 — Tổng quan: Cost-Optimized Architecture Design
> Trọng số **15%** (khoảng **10 trên 65** câu tính điểm) · 4 task, 19 skill (3 skill mới ở C03: 3.1.4, 3.2.5, 3.4.5) · Đọc file này trước, rồi đi vào từng task file. Điểm đỗ SAP-C03 là 750; đề 75 câu (65 tính điểm, 10 không tính), 180 phút.

## 🎯 Domain 3 kiểm tra điều gì

Domain 3 không hỏi "dịch vụ nào rẻ nhất" một cách trần trụi. Đề cho một **mẫu sử dụng** (nền ổn định cộng đỉnh ngắn, batch chịu ngắt, truy cập dữ liệu không đoán được, token LLM lặp lại, traffic đi qua nhiều ranh giới mạng) kèm vài ràng buộc cứng (HA, residency, không đổi mã, đa tài khoản, RPO/RTO), rồi yêu cầu bạn chọn phương án **rẻ nhất mà vẫn thoả mọi ràng buộc**. Phần lớn điểm nằm ở việc nhận ra **khoản phí nằm ở đâu** và **đòn bẩy nào chạm vào khoản phí đó**.

Bốn nhóm kỹ năng:

1. **Chọn mô hình mua** (3.1): commitment (Savings Plans, RI), capacity (ODCR, Capacity Blocks), Spot, rightsizing, và chi phí AI/ML (Bedrock tier, caching, batch, SageMaker AI).
2. **Đường đi của dữ liệu** (3.2): cái gì miễn phí, cái gì tính tiền theo GB hoặc theo giờ (NAT, endpoint, TGW, inter-AZ, inter-Region, CloudFront, replication).
3. **Nhìn thấy và chia chi phí** (3.3): tag, cost allocation, Cost Categories, split cost allocation, CUR 2.0, Budgets, Anomaly Detection, chargeback GenAI.
4. **Lưu trữ, database, backup, observability** (3.4): tiering S3/EFS, EBS, capacity mode DynamoDB, Aurora I/O-Optimized, Database Savings Plans, retention, chi phí log và metric.

Khác với SAA: SAA hỏi "dịch vụ nào" còn SAP hỏi "**tổ hợp nào theo thứ tự nào**" (ví dụ rightsizing trước rồi mới cam kết; gateway endpoint thay NAT cho S3 nhưng interface endpoint chỉ đáng khi vượt điểm hoà vốn; tag policy không bắt buộc tag nhưng SCP thì có).

## 📋 Bản đồ task, file, skill, dịch vụ

| Task | File | Skill (mới C03) | Chủ đề lõi | Dịch vụ trọng tâm |
|---|---|---|---|---|
| 3.1 | [3.1-mo-hinh-gia.md](3.1-mo-hinh-gia.md) | 4 (1: 3.1.4) | Purchase options, Graviton/Step Functions/Lambda, rightsizing và scaling, chi phí AI/ML | Savings Plans (Compute, EC2 Instance, SageMaker AI, Database), RI, Spot, ODCR, Capacity Blocks for ML, Compute Optimizer, Fargate Spot, Bedrock tier/batch/caching/routing, SageMaker AI |
| 3.2 | [3.2-chi-phi-truyen-du-lieu-mang.md](3.2-chi-phi-truyen-du-lieu-mang.md) | 5 (1: 3.2.5) | CloudFront và Origin Shield, quy tắc tính phí transfer, replication đa Region, TGW/PrivateLink, cross-Region inference | CloudFront, VPC endpoint, NAT gateway, Transit Gateway, PrivateLink, peering, Direct Connect, S3 CRR, DynamoDB global tables, Bedrock CRIS |
| 3.3 | [3.3-phan-bo-chi-phi.md](3.3-phan-bo-chi-phi.md) | 5 (0) | Tagging, báo cáo, enforcement, chargeback/showback, giám sát | Cost allocation tags, Cost Explorer, Data Exports (CUR 2.0, FOCUS), tag policy, SCP, Config, Cost Categories, split cost allocation data, Billing Conductor, Budgets, Cost Anomaly Detection |
| 3.4 | [3.4-chi-phi-luu-tru-database.md](3.4-chi-phi-luu-tru-database.md) | 5 (1: 3.4.5) | Tiering, EBS, capacity mode DB, backup retention, observability | S3 (Intelligent-Tiering, Lifecycle, Glacier), EFS lifecycle, EBS gp3/io2/gp3a, DynamoDB, RDS/Aurora, AWS Backup, DLM, CloudWatch Logs/metrics |

Tổng: 19 skill, trong đó **3 skill mới** (3.1.4 chi phí AI/ML, 3.2.5 cross-Region inference, 3.4.5 observability). Đây là chỗ đề C03 sẽ ưu tiên hơn bộ đề C02 cũ.

Phân công sở hữu nội dung (theo [PLAN](../PLAN.md)): CloudFront (kiến trúc, edge) ở [Task 1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md); TGW, PrivateLink, peering, Cloud WAN ở [Task 1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md); Direct Connect/VPN ở [Task 1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md); Bedrock, AgentCore, RAG ở [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md); AWS Backup governance và Vault Lock ở [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md); gom log và CloudWatch ở [Task 5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md); SCP và Organizations ở [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md). Domain 3 chỉ viết **góc chi phí** (cách tính phí, đòn bẩy, điểm hoà vốn).

### Skill theo từng task

| Mã | Nội dung rút gọn | Vào mục |
|---|---|---|
| 3.1.1 | Chọn purchase option theo usage pattern | [3.1 mục 1](3.1-mo-hinh-gia.md#1-mô-hình-mua-commitment-capacity-và-spot) |
| 3.1.2 | Graviton, Step Functions Standard vs Express, Lambda | [3.1 mục 2](3.1-mo-hinh-gia.md#2-kiến-trúc-tối-ưu-chi-phí-graviton-step-functions-lambda-và-container) |
| 3.1.3 | Rightsizing, scaling, Fargate Spot | [3.1 mục 3](3.1-mo-hinh-gia.md#3-rightsizing-và-scaling-theo-số-liệu-đo) |
| 3.1.4 (mới) | Chi phí AI/ML: tier, batching, caching | [3.1 mục 4](3.1-mo-hinh-gia.md#4-tối-ưu-chi-phí-aiml-bedrock-và-sagemaker-ai) |
| 3.2.1 | CloudFront, Origin Shield, cache, failover | [3.2 mục 1](3.2-chi-phi-truyen-du-lieu-mang.md#1-content-delivery-cloudfront-origin-shield-và-chi-phí) |
| 3.2.2 | Private connectivity, VPC endpoint, NAT, AZ-aware | [3.2 mục 2](3.2-chi-phi-truyen-du-lieu-mang.md#2-quy-tắc-tính-phí-truyền-dữ-liệu-vpc-endpoint-nat-và-az-aware) |
| 3.2.3 | Replication đa Region có ý thức chi phí | [3.2 mục 3](3.2-chi-phi-truyen-du-lieu-mang.md#3-nhân-bản-đa-region-có-ý-thức-về-chi-phí) |
| 3.2.4 | TGW processing, PrivateLink pricing | [3.2 mục 4](3.2-chi-phi-truyen-du-lieu-mang.md#4-kiến-trúc-mạng-tiết-kiệm-transit-gateway-privatelink-và-peering) |
| 3.2.5 (mới) | Cross-Region inference cho AI/ML | [3.2 mục 5](3.2-chi-phi-truyen-du-lieu-mang.md#5-tối-ưu-chi-phí-truyền-dữ-liệu-cho-aiml-cross-region-inference) |
| 3.3.1 | Chiến lược tagging | [3.3 mục 1](3.3-phan-bo-chi-phi.md#1-chiến-lược-tagging-cho-phân-bổ-chi-phí) |
| 3.3.2 | Cost Explorer, CUR/Data Exports | [3.3 mục 2](3.3-phan-bo-chi-phi.md#2-báo-cáo-và-phân-tích-chi-phí-cost-explorer-data-exports-cur-20) |
| 3.3.3 | Enforcement tag bằng policy | [3.3 mục 3](3.3-phan-bo-chi-phi.md#3-thực-thi-tagging-bằng-policy) |
| 3.3.4 | Chargeback/showback, split cost allocation, token Bedrock | [3.3 mục 4](3.3-phan-bo-chi-phi.md#4-chargeback-và-showback-cost-categories-split-cost-allocation-và-chi-phí-bedrock) |
| 3.3.5 | Budgets, Cost Anomaly Detection | [3.3 mục 5](3.3-phan-bo-chi-phi.md#5-giám-sát-và-cảnh-báo-chi-phí-budgets-và-cost-anomaly-detection) |
| 3.4.1 | S3 Intelligent-Tiering, Lifecycle, Glacier, EFS lifecycle | [3.4 mục 1](3.4-chi-phi-luu-tru-database.md#1-tiering-thông-minh-và-lifecycle-s3-glacier-efs) |
| 3.4.2 | EBS gp3/gp2/io2, IOPS | [3.4 mục 2](3.4-chi-phi-luu-tru-database.md#2-chi-phí-block-storage-ebs-gp3-gp2-và-provisioned-iops) |
| 3.4.3 | Capacity mode DB, reserved capacity, Aurora I/O-Optimized, Database SP | [3.4 mục 3](3.4-chi-phi-luu-tru-database.md#3-chi-phí-cơ-sở-dữ-liệu-capacity-mode-và-reserved-capacity) |
| 3.4.4 | Backup/DR với retention tối ưu | [3.4 mục 4](3.4-chi-phi-luu-tru-database.md#4-backup-và-dr-với-retention-tối-ưu-chi-phí) |
| 3.4.5 (mới) | Observability: lọc log, gộp metric, retention | [3.4 mục 5](3.4-chi-phi-luu-tru-database.md#5-observability-tiết-kiệm-lọc-log-gộp-metric-và-retention) |

## 🗺️ Bốn vùng quyết định hay ra đề

### Vùng A — Chọn mô hình giá (3.1)

```mermaid
flowchart TD
  U["Mẫu sử dụng"] --> A{"Chịu ngắt?"}
  A -- "Có" --> SPOT["Spot / Fargate Spot / Batch / Flex"]
  A -- "Không" --> B{"Nền ổn định 1-3 năm?"}
  B -- "Không" --> OD["On-Demand + scaling"]
  B -- "Có" --> C{"Sẽ đổi family / dịch vụ / engine?"}
  C -- "Compute: có" --> CSP["Compute Savings Plans"]
  C -- "Database: có" --> DSP["Database Savings Plans (1 năm)"]
  C -- "Không" --> RI["EC2 Instance SP / Standard RI / RDS RI"]
  OD --> G{"Cần công suất đảm bảo?"}
  CSP --> G
  RI --> G
  G -- "GPU ngắn hạn" --> CB["Capacity Blocks"]
  G -- "Theo AZ" --> ODCR["ODCR + SP"]
```

Câu hay hỏi: SP không giữ chỗ (ODCR/zonal RI mới giữ); cam kết bằng **nền tối thiểu**; rightsizing **trước** cam kết; Compute SP linh hoạt nhất (cả Fargate và Lambda), EC2 Instance SP sâu nhất; Database SP chỉ 1 năm no upfront và không cộng dồn với RI/reserved capacity cho cùng workload; Step Functions Express (ngắn, cao tần, idempotent) rẻ hơn Standard (dài, exactly-once, theo transition).

### Vùng B — Đường đi dữ liệu (3.2)

Xem sơ đồ "cost paths" bên dưới. Ba câu hỏi kinh điển: (1) NAT gateway đắt vì traffic S3/DynamoDB → **gateway endpoint miễn phí**; (2) hai VPC trao đổi khối lượng cực lớn qua TGW → **peering cho cặp nặng**; (3) nhiều VPC × nhiều interface endpoint → **tập trung endpoint** hoặc để traffic qua NAT nếu lưu lượng thấp (tính điểm hoà vốn).

### Vùng C — Tag, chargeback, cảnh báo (3.3)

Chuỗi logic: gắn nhãn → **kích hoạt** cost allocation tag ở management account → Cost Explorer / Data Exports (CUR 2.0) → Cost Categories + split charge / split cost allocation → chargeback → Budgets (ngưỡng biết trước, có action) và Cost Anomaly Detection (bất thường chưa biết). Enforcement: **SCP** bắt buộc lúc tạo, **tag policy** chuẩn hoá giá trị (không bắt buộc tồn tại), **Config** phát hiện và sửa.

### Vùng D — Tiering và retention (3.4)

Dữ liệu càng lạnh thì giá lưu trữ càng thấp nhưng **thời gian tối thiểu, phí truy xuất, phí transition** càng cao. Mẫu truy cập chưa biết → Intelligent-Tiering; biết trước → Lifecycle (Standard → IA/GIR → Deep Archive, đúng thứ tự và đúng số ngày tối thiểu). Cộng thêm các khoản "dung lượng ẩn": multipart dở, noncurrent version, snapshot mồ côi, log group không retention.

## 🌐 Sơ đồ nhanh: traffic nào miễn phí, traffic nào tính tiền

```mermaid
flowchart LR
  classDef free fill:#d9f2d9,stroke:#2e7d32,color:#000
  classDef paid fill:#fde2e2,stroke:#c62828,color:#000
  classDef cond fill:#fff3cd,stroke:#b58900,color:#000

  NET["Internet"] -->|"vào AWS: miễn phí"| AWS["AWS"]
  AWS -->|"ra internet: 100 GB/tháng đầu miễn phí, sau đó $/GB"| NET
  S3["S3 trong cùng Region"] -->|"tới EC2 cùng Region: miễn phí"| EC2A["EC2/SageMaker"]
  S3 -->|"tới CloudFront: miễn phí"| CF["CloudFront"]
  CF -->|"ra internet: free tier 1 TB, rồi giá bậc thang rẻ hơn egress trực tiếp"| NET
  EC2A -->|"cùng AZ + private IP: miễn phí"| EC2B["EC2 cùng AZ"]
  EC2A -->|"khác AZ: $0.01/GB mỗi chiều"| EC2C["EC2 AZ khác"]
  EC2A -->|"cùng AZ nhưng qua public/Elastic IP: tính tiền"| EC2B
  EC2A -->|"gateway endpoint: miễn phí"| S3
  EC2A -->|"NAT: phí giờ + $/GB xử lý + transfer"| NET
  EC2A -->|"interface endpoint: phí giờ theo AZ + $/GB"| SVC["AWS service / PrivateLink"]
  EC2A -->|"TGW: phí attachment-giờ + $0.02/GB phía gửi"| VPC2["VPC khác"]
  EC2A -->|"inter-Region: $/GB phía gửi"| REG["Region khác"]
  EC2A -->|"DX: DTO thấp hơn internet, in miễn phí"| ONP["On-premises"]
  class NET,S3,CF free
  class EC2C,REG,VPC2,SVC paid
  class EC2B cond
```

Bảng ghi nhớ (US East, theo trang pricing; **luôn kiểm lại Region của bạn**):

| Luồng | Tính tiền? | Con số hay gặp |
|---|---|---|
| Internet → AWS | Không | |
| AWS → internet | Có (100 GB/tháng đầu miễn phí, gộp mọi dịch vụ) | ~$0,09/GB bậc đầu |
| Cùng AZ, private IP | Không | |
| Cùng AZ, public/Elastic IP | **Có** | ~$0,01/GB mỗi chiều |
| Khác AZ cùng Region (cả peering) | Có | $0,01/GB mỗi chiều |
| Khác Region | Có | ví dụ $0,02/GB, tuỳ cặp Region |
| S3 → EC2 cùng Region | Không | |
| S3 → CloudFront | Không | |
| Gateway endpoint (S3, DynamoDB) | Không | không phí giờ, không phí xử lý |
| Interface endpoint | Có | phí giờ theo AZ + $0,01/GB |
| NAT gateway | Có | $0,045/giờ + $0,045/GB (ví dụ) |
| Transit Gateway | Có | phí attachment-giờ + $0,02/GB phía gửi |
| Public IPv4 (in-use và idle) | Có | $0,005/giờ mỗi địa chỉ |
| Direct Connect | Có (port-giờ + DTO) | DTO thấp hơn internet, in $0 |
| ALB cross-zone: LB → target liên AZ | Không | NLB/GWLB bật cross-zone thì **có** |

## 💡 Mẹo chung của domain

**1. So sánh nhanh bằng đơn vị chung.** Quy mọi phương án về **$/đơn vị công việc** (đơn vị-giờ, GB, triệu request, triệu token). Với tùy chọn "trả cố định" so với "trả theo dùng", tính **điểm hoà vốn theo mức sử dụng**: DynamoDB provisioned dùng hết công suất rẻ hơn on-demand khoảng 3,5 lần nên hoà vốn quanh 29% utilization; interface endpoint hoà vốn quanh vài trăm GB/tháng mỗi endpoint khi so với NAT; Aurora I/O-Optimized hoà vốn khi I/O chiếm từ khoảng 25% hoá đơn Aurora.

**2. Xếp lớp, đừng chọn một.** Nền ổn định → commitment; phần biến động → On-Demand + scaling; chịu ngắt → Spot; cần công suất đảm bảo → ODCR/Capacity Blocks. Cam kết **sau** rightsizing và đo trên baseline thấp nhất.

**3. Tìm ranh giới trước.** Với câu về network, hỏi "traffic đi qua ranh giới nào?" (AZ, Region, internet, NAT, TGW, endpoint). Mỗi ranh giới có một công thức giá khác nhau; đáp án thường là **bỏ ranh giới** (cùng AZ, gateway endpoint, peering) hoặc **đưa ra biên** (CloudFront).

**4. Phí phụ là bẫy.** Mỗi lần đề nhắc "lưu trữ lạnh", hãy nghĩ ngay tới **thời gian lưu tối thiểu, phí truy xuất, phí transition, object nhỏ (< 128 KB)**; "log", nghĩ tới **ingestion** chứ không phải lưu trữ; "metric tuỳ chỉnh", nghĩ tới **cardinality của dimension**.

**5. Đo trước, tối ưu sau.** Compute Optimizer (14 ngày, 93 ngày với enhanced metrics, cần CloudWatch agent cho memory), Storage Lens/Class Analysis, Cost Explorer + CUR 2.0 + Athena, VPC Flow Logs, `cacheReadInputTokens` của Bedrock. Đáp án "thu thập số liệu" thường đứng trước "mua cam kết".

**6. Khi chi phí xung đột với ràng buộc khác.** Quy tắc thứ bậc: *ràng buộc cứng (tuân thủ, residency, HA/RTO, bảo mật) thắng chi phí*. Ví dụ:
- Residency EU: dùng **geographic** inference profile dù global rẻ hơn khoảng 10%.
- Cần HA đa AZ: **một NAT mỗi AZ**, không gom một NAT để tiết kiệm.
- Có SLA 15 phút cho replication: bật **S3 RTC** dù có phụ phí.
- Workload stateful hoặc không checkpoint được: **không** dùng Spot.
- Vault Lock/compliance retention: **không** xoá sớm backup chỉ để giảm chi phí (xem [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md)).
Khi đề nói "MOST cost-effective **while meeting** ..." hãy loại các phương án vi phạm ràng buộc trước, rồi chọn rẻ nhất trong phần còn lại.

**7. Nhận diện dòng "đã hết hạn" trong đề cũ.** Một số con số trong đề C02/tài liệu cũ đã đổi: gp3 hiện tối đa 80.000 IOPS và 2.000 MiB/s (đề cũ: 16.000 và 1.000); Lambda timeout tối đa hiện là 30 phút (đề cũ: 15 phút); log class "Infrequent Access" nay gọi là **Essentials**; Database Savings Plans đã có từ 12/2025. Nhớ **nguyên tắc** (gp3 độc lập IOPS–dung lượng; Lambda không dành cho job nhiều giờ) hơn là nhớ con số.

**8. Nhớ hướng, không nhớ giá.** Đề hiếm hỏi con số tuyệt đối; hay hỏi **thứ tự** và **hướng**: Spot rẻ nhất nhưng bị ngắt; EC2 Instance SP/Standard RI sâu hơn Compute SP; Flex/Batch rẻ hơn Standard, Priority đắt hơn; global CRIS rẻ hơn geographic; Archive tier rẻ hơn Standard nhưng có phí truy xuất.

## ⚠️ 15 bẫy lớn nhất của Domain 3

| # | Bẫy ("nghe có vẻ đúng nhưng sai vì...") | Xem |
|---|---|---|
| 1 | **Savings Plans đặt trước công suất.** SP chỉ giảm giá theo cam kết $/giờ; muốn giữ chỗ cần ODCR/zonal RI (Capacity Blocks cho GPU) | [3.1 bẫy 1](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 2 | **Mua cam kết rồi mới rightsizing**, hoặc cam kết theo mức trung bình thay vì nền tối thiểu | [3.1 bẫy 2-3](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 3 | **EC2 Instance SP / Standard RI cho kế hoạch đổi sang Graviton/Fargate**; Compute SP mới giữ lợi ích | [3.1 bẫy 4](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 4 | **Zonal RI "chia sẻ" cho mọi account**: khớp theo AZ ID, tên AZ ánh xạ khác nhau giữa account | [3.1 bẫy 5](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 5 | **Express Workflow cho quy trình có chờ phê duyệt người** (Express tối đa 5 phút); hoặc chọn Express "vì rẻ" khi thực thi dài, bộ nhớ lớn | [3.1 bẫy 7-8](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 6 | **Dùng đòn bẩy loại trừ nhau cho Bedrock**: prompt caching không dùng với batch; PT không dùng với inference profile; Priority tier **tăng** giá | [3.1 bẫy 9-10](3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 7 | **Interface endpoint cho S3 từ trong VPC**, hoặc nghĩ gateway endpoint dùng được từ on-prem | [3.2 bẫy 2-3](3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 8 | **Một NAT cho cả 3 AZ để tiết kiệm**: mất HA và bị phí inter-AZ; hoặc quên rằng ALB cross-zone không tính phí còn NLB thì có | [3.2 bẫy 1, 5](3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 9 | **TGW luôn rẻ hơn peering**: với cặp VPC traffic cực lớn, peering không có $/GB processing; và cùng AZ qua public IP vẫn bị tính phí | [3.2 bẫy 4, 6](3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 10 | **Nhân bản "cho an toàn"**: cả bucket sang Region khác, bật RTC không cần SLA, global tables cho DR kiểu RPO giờ | [3.2 bẫy 9-11](3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 11 | **Gắn tag là xong**: phải kích hoạt cost allocation tag ở management account (tới 24 giờ, backfill ≤ 12 tháng); **tag policy không bắt buộc tag phải tồn tại**; Config là detective, không chặn lúc tạo | [3.3 bẫy 1-4](3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 12 | **Budgets action từ management account dừng EC2 ở account khác** (không được: chỉ áp SCP; dừng instance phải ở budget trong chính account đó); AI cost budget không chặn Provisioned Throughput/batch đã chạy | [3.3 bẫy 8-9](3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 13 | **Object nhỏ và thời gian tối thiểu**: Lifecycle/INT với object < 128 KB không có lợi; xoá sớm trước 30/90/180 ngày vẫn bị tính; waterfall một chiều | [3.4 bẫy 1-4](3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 14 | **Database**: on-demand DynamoDB cho tải ổn định cao; reserved capacity cho bảng Standard-IA; kết hợp Database SP với RI/reserved capacity cho cùng workload; RDS RI size-flexible cho SQL Server; Aurora I/O-Optimized khi I/O thấp | [3.4 bẫy 10-13](3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 15 | **Observability**: chỉ giảm retention mà quên ingestion; Essentials (Infrequent Access) cho log cần metric filter/subscription; dimension cardinality cao; log group không retention; DLM không dọn snapshot thủ công cũ | [3.4 bẫy 16-19](3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |

## 🔢 Số liệu đáng nhớ (đã đối chiếu docs AWS, 12/2026)

| Chủ đề | Giá trị | Ghi chú |
|---|---|---|
| Spot | "tới 90%" so với On-Demand; cảnh báo ngắt **2 phút** (best effort) | Hibernate: không có cảnh báo 2 phút |
| Savings Plans | Compute tới 66% (Fargate tới 50%, Lambda tới ~17%); EC2 Instance tới 72%; SageMaker AI tới 64%; Database tới 35% (1 năm, no upfront) | Là mức tối đa; DynamoDB on-demand qua Database SP tới 18% |
| Hoàn trả SP | ≤ $100/giờ, trong 7 ngày và cùng tháng dương lịch (UTC) | RI chỉ modify/exchange/bán |
| Graviton | EC2 rẻ hơn tới 20%, ít hơn tới 60% năng lượng (trang Graviton); Lambda arm64 duration thấp hơn 20% | Đề cũ có "40% price-performance": đừng dựa vào |
| Capacity Blocks | Bắt đầu tối đa 8 tuần tới; tối đa 64 instance/block, 256/Organization/ngày; không huỷ | SP/RI không áp |
| Bedrock | Flex −50%, Priority +75%, Batch −50% (model được chọn); Reserved tier 1 hoặc 3 tháng; global CRIS ~−10%; caching chỉ on-demand | PT: không/1/6 tháng |
| Step Functions | Standard $0,000025/transition; Express $1/triệu request + duration (làm tròn 100 ms, khối 64 MB); Standard tối đa 1 năm, Express 5 phút | |
| Lambda | $0,20/triệu request; timeout tối đa 30 phút (event function thường) | Đề cũ: 15 phút |
| Compute Optimizer | 14 ngày mặc định; 93 ngày với enhanced infrastructure metrics | Memory cần CloudWatch agent |
| EBS | gp3: 3.000 IOPS + 125 MiB/s miễn phí, tối đa 80.000 IOPS/2.000 MiB/s; io2 Block Express tối đa 256.000 IOPS; snapshot archive ≥ 90 ngày | Đề cũ: gp3 16.000 IOPS/1.000 MiB/s |
| S3 | IA/One Zone-IA 30 ngày; GIR/GFR 90; Deep Archive 180; object < 128 KB không tự chuyển tier | INT không phí truy xuất |
| DynamoDB | on-demand $0,625/triệu WRU, $0,125/triệu RRU; provisioned $0,00065/WCU-giờ, $0,00013/RCU-giờ (US East) | Hoà vốn ≈ 29% utilization |
| Aurora I/O-Optimized | instance ~+30%, storage ~2,25×, không phí I/O; hợp khi I/O ≥ 25% chi phí Aurora | Standard → I/O-Optimized: 1 lần/30 ngày |
| AWS Backup | Cold storage tối thiểu 90 ngày; PITR tối đa 35 ngày | RDS/Aurora không có cold tier |
| CloudWatch | Logs ingestion Standard $0,50/GB; Essentials (trước: Infrequent Access) chỉ rẻ hơn ở ingestion và không đổi class sau khi tạo | Custom metric $0,30/metric/tháng (bậc đầu) |
| Cost Explorer | 13 tháng lịch sử, dự báo 18 tháng, làm mới ≥ 1 lần/24 giờ, API $0,01/request | |
| Cost Anomaly Detection | Chạy ~3 lần/ngày; có thể trễ tới 24 giờ; monitor theo service/account/tag/cost category | Không theo dõi Marketplace (trừ model bên thứ ba trên Bedrock) |
| Public IPv4 | $0,005/giờ (in-use và idle) | Nhất quán với [Task 1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) |

## 🔑 Từ khoá đề → hướng nghĩ (xuyên task)

| Cụm từ trong đề | Nghĩ ngay tới | Task |
|---|---|---|
| "may change instance families, Regions, or move to Fargate" | Compute Savings Plans | 3.1 |
| "must guarantee capacity" | ODCR / zonal RI / Capacity Blocks (GPU) | 3.1 |
| "interruption-tolerant, checkpoint, batch" | Spot (mixed instances, price-capacity-optimized) | 3.1 |
| "migrating engine, keep a discount" | Database Savings Plans | 3.1, 3.4 |
| "asynchronous, no latency requirement" (LLM) | Bedrock batch inference / Flex tier | 3.1 |
| "long repeated system prompt" | Prompt caching (chỉ on-demand) | 3.1 |
| "NAT gateway data processing is high, traffic to S3" | Gateway VPC endpoint | 3.2 |
| "reduce inter-AZ transfer" | Same-AZ routing, topology-aware, NAT mỗi AZ | 3.2 |
| "two VPCs exchange huge volume" | VPC peering cho cặp nặng | 3.2 |
| "global users, reduce egress, origin on-premises" | CloudFront + Origin Shield + cache key tối giản | 3.2 |
| "residency in EU, scale on-demand throughput" | Geographic cross-Region inference profile | 3.2 |
| "tags applied but not visible in Cost Explorer" | Kích hoạt cost allocation tag (management account) | 3.3 |
| "require tag at creation" | SCP với `aws:RequestTag` (+ IaC hook, Config remediation) | 3.3 |
| "allocate shared cluster/NAT cost" | Split cost allocation data / Cost Categories split charge | 3.3 |
| "department-specific pricing, pro forma" | AWS Billing Conductor | 3.3 |
| "unusual spend, root cause" | Cost Anomaly Detection | 3.3 |
| "unpredictable access, no retrieval fees" | S3 Intelligent-Tiering | 3.4 |
| "gp2 → gp3 without downtime" | Elastic Volumes | 3.4 |
| "I/O charges ≈ 40% of Aurora bill" | Aurora I/O-Optimized | 3.4 |
| "dev databases idle at night" | Aurora Serverless v2 min 0 ACU | 3.4 |
| "retain monthly backups 7 years cheaply" | AWS Backup cold storage (≥ 90 ngày) | 3.4 |
| "CloudWatch Logs cost, rarely queried" | Essentials class + retention + lọc tại nguồn | 3.4 |

## 🧩 10 tình huống tổng hợp xuyên task

**TH1 — Sáp nhập: commitment trong lúc đổi kiến trúc (3.1 + 3.3 + 3.4).**
*Bối cảnh:* Công ty mua lại một đối thủ, hợp nhất 45 account vào một Organization. Nền 900 vCPU EC2 chạy quanh năm, 12–18 tháng tới sẽ chuyển một nửa sang Graviton và một phần sang Fargate; 25 RDS Oracle sẽ chuyển sang Aurora PostgreSQL và vài bảng DynamoDB. BU không được tự mua cam kết.
*Lời giải:* Rightsizing bằng Compute Optimizer trước; **Compute Savings Plans** mua tập trung ở management account (hoặc account tài chính) phủ nền compute; **Database Savings Plans 1 năm** cho nền database vì engine sẽ đổi; theo dõi **SP utilization/coverage** bằng Budgets; dùng amortized cost trong CUR 2.0 để chia lợi ích cam kết cho BU; SCP hạn chế quyền mua.
*Loại:* EC2 Instance SP và Standard RI gắn family; RDS RI gắn engine và bị bỏ phí khi rời Oracle; mua lẻ ở từng BU làm mất chia sẻ.

**TH2 — Hoá đơn mạng tăng gấp ba (3.2 + 3.3).**
*Bối cảnh:* VPC 3 AZ, 1 NAT gateway ở AZ-a phục vụ tất cả private subnet; batch job tải 30 TB/tháng từ S3, phát log lên CloudWatch; phí inter-AZ cao; vừa có sự cố AZ-a. Cần showback chi phí mạng cho từng team.
*Lời giải:* **Gateway endpoint** cho S3 (và DynamoDB); **NAT mỗi AZ** với route cùng AZ (hoặc Regional NAT gateway); đánh giá interface endpoint cho CloudWatch Logs bằng điểm hoà vốn; bật **split cost allocation data cho networking** để chia phí NAT/peering về VPC hoặc account tạo traffic; tag + Cost Category cho showback.
*Loại:* tăng cỡ NAT không giảm phí GB; public subnet phá yêu cầu bảo mật; interface endpoint cho S3 vẫn tính tiền không cần thiết.

**TH3 — Nền tảng video toàn cầu (3.2 + 3.4).**
*Bối cảnh:* Thư viện video; origin on-premises băng thông giới hạn; người xem toàn cầu; cache hit ratio thấp; video mới xem hằng ngày 60 ngày, sau đó thỉnh thoảng (cần ms) 6 tháng, rồi lưu 7 năm; DR cần bản sao ở Region khác nhưng chỉ cho 8% nội dung "premium".
*Lời giải:* CloudFront với cache key tối giản, TTL dài, nén, **Origin Shield** gần origin; chuyển dần tài sản tĩnh lên S3 (origin AWS → fetch miễn phí). Trên S3: Standard 60 ngày → **Glacier Instant Retrieval** → **Deep Archive** (kiểm tra các mốc ngày ≥ thời gian tối thiểu); **CRR có filter prefix/tag** chỉ cho nội dung premium, class đích rẻ, không bật RTC nếu RPO không yêu cầu.
*Loại:* Standard-IA ở giữa (đắt hơn GIR cho truy cập hiếm); Price Class 100 làm người xem ngoài US/EU chậm mà không giảm miss; nhân bản cả bucket.

**TH4 — Nền tảng GenAI nội bộ (3.1 + 3.2 + 3.3).**
*Bối cảnh:* Ba nhóm sản phẩm dùng Bedrock từ một account; trợ lý khách hàng tiếng Anh có system prompt dài lặp lại, 70% câu hỏi đơn giản; báo cáo đêm tóm tắt hàng trăm nghìn phiếu; một nhóm phải xử lý dữ liệu trong EU; CFO cần chi phí theo nhóm và chặn khi chạm trần.
*Lời giải:* Tương tác: **prompt caching** + **intelligent prompt routing** (hai model cùng family) + giới hạn `maxTokens`; đêm: **batch inference** hoặc Flex; nhóm EU: **geographic CRIS**, nhóm khác dùng **global** nếu không ràng buộc; chargeback: **application inference profile** có tag hoặc **IAM principal attribution** (role riêng mỗi nhóm), kích hoạt tag, CUR 2.0 gồm caller identity; **AI cost budget** (cảnh báo theo nhóm, chặn ở cấp account); token theo prompt qua invocation logs + request metadata.
*Loại:* Priority tăng giá; PT trả theo giờ cho tải biến động và không dùng với inference profile; batch không dùng cho chat; CloudWatch token metric không phải đô la hoá đơn.

**TH5 — Cluster EKS dùng chung 8 team (3.1 + 3.3).**
*Bối cảnh:* Một cluster EKS, hoá đơn chỉ thấy EC2 theo node; có GPU node; web tier ổn định, worker batch chịu ngắt; cần showback theo namespace.
*Lời giải:* Karpenter/managed node group: nền On-Demand phủ bằng **Compute SP** (sau rightsizing), phần batch **Spot** đa dạng instance; bật **split cost allocation data cho EKS** + CUR 2.0 có resource ID; tag sinh sẵn `aws:eks:namespace`/`workload-name`; Cost Category theo namespace; Budgets theo cost category.
*Loại:* tag EC2 chỉ chia ở mức node; một cluster mỗi team làm tăng control plane và bin-packing kém; EC2 Instance SP không phủ Fargate nếu sau này đổi.

**TH6 — Hoá đơn observability gấp ba (3.4 + 3.3).**
*Bối cảnh:* Microservice log DEBUG 25 TB/tháng vào CloudWatch Logs Standard, retention vô hạn; metric tuỳ chỉnh có dimension `RequestId`; Flow Logs gửi CloudWatch; yêu cầu chargeback theo team.
*Lời giải:* Lọc tại nguồn, hạ mức log; log chỉ để điều tra → log group **Essentials** (nhớ không có metric filter/subscription/EMF/Live Tail), log cần cảnh báo giữ Standard; **đặt retention** cho mọi log group (IaC + Config rule), lưu dài hạn sang S3 + lifecycle; bỏ dimension cardinality cao, gộp theo ASG; Flow Logs → S3 Parquet, interval 10 phút; tag log group và dùng Cost Categories để showback.
*Loại:* chỉ đổi retention không đụng ingestion; chuyển class tại chỗ (không đổi được sau khi tạo); composite alarm không giảm chi phí metric.

**TH7 — DR theo tầng, chi phí hợp lý (3.2 + 3.4).**
*Bối cảnh:* Tier-1 (thanh toán) cần RPO gần 0 giữa hai Region; tier-2 (báo cáo) RPO 4 giờ; tier-3 chỉ cần tuân thủ lưu 7 năm; ngân sách bị giới hạn.
*Lời giải:* Tier-1: **DynamoDB global tables / Aurora Global Database** (chấp nhận nhân chi phí ghi và storage); tier-2: **snapshot/AWS Backup copy cross-Region theo lịch**, S3 CRR có filter và class đích rẻ, không RTC; tier-3: **AWS Backup cold storage** (≥ 90 ngày) và archive tier, một vault cross-Region; DLM dọn snapshot dev. Phân tầng ứng dụng thay vì "một cỡ cho tất cả".
*Loại:* global tables cho cả ba tầng; RTC khi RPO 4 giờ; cold storage với `DeleteAfterDays` < chuyển cold + 90 ngày. (Chiến lược DR: [Task 4.2](../D4-resilience-migration/4.2-disaster-recovery.md).)

**TH8 — Ép tag ở 200 account (3.3).**
*Bối cảnh:* 35% chi phí không tag; yêu cầu mọi EC2/EBS phải có `CostCenter` thuộc danh sách đóng; BU cần xem chi phí của mình bằng Athena; cần cảnh báo nếu dự báo dev vượt ngân sách và dừng instance dev.
*Lời giải:* **SCP** (`aws:RequestTag` + `Null`) cho tạo mới, **tag policy** chuẩn hoá khoá/giá trị, **Config required-tags + SSM** sửa tồn đọng, **IaC hooks** shift-left; **account tag** `BusinessUnit` cho phần không tag được; **kích hoạt** tag ở management account + **backfill**; export CUR 2.0 riêng ở member account cho BU; **Budgets forecasted + action** tạo *trong từng account dev*, SCP từ management account làm guardrail; **Cost Anomaly Detection** theo cost category.
*Loại:* tag policy một mình không bắt buộc tag; budget ở management account không dừng EC2 account khác; chia sẻ bucket management cho BU vi phạm tách quyền.

**TH9 — Data lake và hạ tầng lưu trữ phình to (3.4 + 3.3).**
*Bối cảnh:* 2 PB S3 hỗn hợp (30% object nhỏ sensor, 70% parquet lớn), versioning, nhiều multipart dở; 800 volume gp2 trong đó 100 volume 2 TiB chỉ để lấy 6.000 IOPS; snapshot thủ công cũ; cần showback storage theo prefix.
*Lời giải:* Object lớn → **Intelligent-Tiering**; object nhỏ giữ Standard hoặc gộp file; `AbortIncompleteMultipartUpload`, expire noncurrent version; **S3 Storage Lens advanced + split cost allocation theo prefix**; **gp2 → gp3 bằng Elastic Volumes**, giảm size 2 TiB và cấp IOPS riêng; DLM cho snapshot mới, dọn snapshot thủ công một lần, snapshot archive cho bản giữ lâu.
*Loại:* lifecycle Standard-IA cho mọi thứ; io2 cho mọi volume; DLM tự xoá snapshot thủ công cũ.

**TH10 — Huấn luyện và phục vụ mô hình (3.1 + 3.2).**
*Bối cảnh:* Fine-tune 32 GPU instance trong 12 ngày bắt đầu sau 5 tuần; phần tiền xử lý chịu ngắt; endpoint inference có tải thưa buổi đêm và đều ban ngày; dữ liệu huấn luyện nằm ở Region khác với compute.
*Lời giải:* **Capacity Blocks for ML** cho GPU đúng lịch; tiền xử lý **Managed Spot Training/Spot** có checkpoint; ban ngày real-time endpoint + auto scaling + **SageMaker AI Savings Plans**, đêm thưa: Serverless hoặc Async (scale về 0); **replicate dữ liệu một lần** sang Region của compute (S3 → compute cùng Region miễn phí) thay vì kéo mỗi lần chạy.
*Loại:* ODCR trả On-Demand ngay từ lúc tạo; SP cam kết 1–3 năm không giữ chỗ; kéo dữ liệu cross-Region mỗi lần chạy.

## 🧭 Cây quyết định nhanh toàn domain

```text
Đề hỏi giảm chi phí cho ...
├─ Compute
│   ├─ chịu ngắt .................................. Spot (đa dạng pool, checkpoint)
│   ├─ nền ổn định + sẽ đổi kiến trúc ............. Compute SP
│   ├─ nền ổn định + cố định EC2 .................. EC2 Instance SP / Standard RI
│   ├─ cần giữ chỗ .............................. ODCR (+SP) / Capacity Blocks (GPU)
│   └─ trước tất cả: rightsizing (Compute Optimizer), scheduled scaling, tắt ngoài giờ
├─ Database
│   ├─ sẽ đổi engine/dịch vụ ...................... Database Savings Plans
│   ├─ engine cố định ............................. RDS RI / reserved capacity
│   ├─ tải biến động / dev-test ................... Aurora Serverless v2 (min 0 ACU), DynamoDB on-demand
│   └─ I/O ≥ 25% hoá đơn Aurora .................. I/O-Optimized
├─ Mạng / transfer
│   ├─ S3, DynamoDB qua NAT ....................... Gateway endpoint
│   ├─ cặp VPC traffic lớn ........................ Peering
│   ├─ nội dung công khai ......................... CloudFront (+ Origin Shield)
│   ├─ on-prem lưu lượng lớn, ổn định ............. Direct Connect
│   └─ inter-AZ ................................... cùng AZ + private IP, NAT mỗi AZ
├─ Lưu trữ
│   ├─ truy cập không rõ .......................... Intelligent-Tiering
│   ├─ biết trước ................................. Lifecycle (đúng số ngày tối thiểu)
│   └─ EBS ........................................ gp3 (io2 chỉ khi cần đặc tính của io2)
├─ Backup / log
│   ├─ retention dài .............................. Backup cold storage (≥ 90 ngày), DLM cho EBS
│   └─ log đắt .................................... lọc nguồn + retention + Essentials + gộp metric
├─ AI/ML
│   ├─ không gấp .................................. Batch / Flex
│   ├─ prefix lặp ................................. Prompt caching
│   ├─ hỗn hợp độ khó ............................. Prompt routing
│   ├─ residency .................................. geographic CRIS (không residency: global)
│   └─ tải đều, lớn ............................... Provisioned Throughput / Reserved tier / SageMaker SP
└─ Chia & cảnh báo chi phí
    ├─ chia theo tag ................................ activate tag + Cost Categories
    ├─ tài nguyên dùng chung ........................ split cost allocation / split charge
    ├─ ép tag ...................................... SCP + tag policy + Config + IaC hook
    └─ báo ngưỡng / bất thường ...................... Budgets / Cost Anomaly Detection
```

## 📚 Thứ tự học đề xuất

1. **[3.1](3.1-mo-hinh-gia.md)** — nền tảng tư duy "xếp lớp commitment"; học kỹ Savings Plans, ODCR/Capacity Blocks, Spot, Step Functions Express, Compute Optimizer. Đọc mục 4 (Bedrock/SageMaker) sau khi đã xem [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md).
2. **[3.4](3.4-chi-phi-luu-tru-database.md)** — nhiều câu "công thức" ổn định (S3 lifecycle, EBS, DynamoDB, Aurora, Backup, log); mục 5 là skill mới nên ưu tiên.
3. **[3.2](3.2-chi-phi-truyen-du-lieu-mang.md)** — học bảng quy tắc tính phí trước, rồi TGW/PrivateLink (xem [Task 1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) nếu cần nhắc lại kiến trúc), cuối cùng CRIS.
4. **[3.3](3.3-phan-bo-chi-phi.md)** — nhiều chi tiết thao tác (activate tag, backfill, Cost Categories, budget action); đọc cùng [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md) về SCP và Organizations.
5. Làm lại **10 tình huống** ở trên, mỗi tình huống tự ghi: ràng buộc cứng, khoản phí chính, đòn bẩy, phương án bị loại.
6. Làm câu hỏi tự luyện ở cuối từng task; với câu sai, quay về mục "Bẫy thường gặp".

## ✅ Checklist cho cả domain

- [ ] Phân biệt rõ: **SP/RI = giảm giá**, **ODCR/zonal RI = công suất**, **Capacity Blocks = GPU đặt trước, trả trước, không huỷ**.
- [ ] Thuộc ba loại Savings Plans cộng Database SP (1 năm, no upfront), thứ tự áp dụng RI → EC2 Instance SP → Compute SP, sharing preference, quy tắc hoàn trả SP.
- [ ] Thiết kế Spot đúng: đa dạng pool, price-capacity-optimized, 2 phút, checkpoint, mixed instances policy, Fargate Spot capacity provider.
- [ ] Tính nhanh Step Functions Standard vs Express và điểm hoà vốn DynamoDB on-demand vs provisioned.
- [ ] Biết 8 đòn bẩy chi phí Bedrock (model, token, caching, tier, batch, routing, distillation, PT/Reserved) và điều kiện loại trừ.
- [ ] Thuộc bảng traffic miễn phí/tính tiền; gateway endpoint vs interface endpoint; NAT mỗi AZ; peering vs TGW; ALB vs NLB cross-zone; public IPv4 $0,005/giờ.
- [ ] CloudFront: free tier, origin fetch từ AWS origin miễn phí, price class, Origin Shield, flat-rate plans.
- [ ] Replication: CRR có filter, class đích rẻ, RTC chỉ khi cần SLA 15 phút; global tables nhân chi phí theo Region.
- [ ] Cost allocation: kích hoạt tag, backfill, account tag, IAM principal tag, Cost Categories (split charge, inherited value, Is absent), split cost allocation (ECS/EKS/networking/S3), Data Exports CUR 2.0/FOCUS, Billing Conductor.
- [ ] Enforcement tag: SCP vs tag policy vs Config vs IaC hook; Budgets actions chỉ dừng EC2/RDS cùng account; Cost Anomaly Detection (ML, ~3 lần/ngày).
- [ ] S3: thời gian tối thiểu 30/90/180, object < 128 KB, waterfall một chiều, rule dọn dẹp; EFS IA/Archive; EBS gp3 vs io2 (nhớ lưu ý số liệu cũ/mới), snapshot archive, DLM vs AWS Backup.
- [ ] Database: capacity mode, table class, RDS RI size-flexible (không SQL Server), Aurora I/O-Optimized, Serverless v2 min 0 ACU và điều kiện chặn pause.
- [ ] Observability: ingestion là khoản lớn nhất; log class Standard vs Essentials; retention; cardinality của metric; Flow Logs → S3.
- [ ] Khi chi phí xung đột ràng buộc cứng (residency, HA, SLA, compliance) thì ràng buộc thắng.

## 🔗 Tham khảo

- Exam guide C03, Domain 3: [Cost-Optimized Architecture Design](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain3.html)
- Tài liệu chi tiết và danh sách nguồn AWS đã dùng nằm ở mục "Tham khảo" của từng file: [3.1](3.1-mo-hinh-gia.md#-tham-khảo), [3.2](3.2-chi-phi-truyen-du-lieu-mang.md#-tham-khảo), [3.3](3.3-phan-bo-chi-phi.md#-tham-khảo), [3.4](3.4-chi-phi-luu-tru-database.md#-tham-khảo).
- Số liệu đối chiếu thêm: [Savings Plans types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html), [Aurora storage configurations](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html), [CloudWatch Logs log classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html), [EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html), [Lambda timeout](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html), [Bedrock cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
