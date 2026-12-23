# 🌳 X1 — Cây quyết định tổng hợp liên domain

> Tổng hợp các cây quyết định mà SAP-C03 hỏi nhiều nhất, gom theo chủ đề thay vì theo task. Mỗi cây rút từ PHẦN II và PHẦN I của file task tương ứng; **chi tiết, giới hạn và ngoại lệ nằm ở file nguồn** (link cuối mỗi cây). Cách dùng: đọc đề, gạch chân ràng buộc (qualifier), đi từ gốc cây, sau đó kiểm tra phương án còn lại bằng bảng [X3](X3-so-sanh-dich-vu.md) và bẫy [X4](X4-bay-thuong-gap.md).
> Tra cụm từ khoá: [X2](X2-tu-khoa-de-thi.md) · Quay về [Tổng quan](../00-tong-quan-sap-c03.md)

## 📋 Mục lục

| Nhóm | Cây |
|---|---|
| A. Compute, container, serverless | [1 Container](#cây-1--chạy-container) · [2 Cửa vào](#cây-2--cửa-vào-ứng-dụng) · [3 Edge function](#cây-3--logic-ở-biên-edge) · [4 Giao tiếp service-to-service](#cây-4--giao-tiếp-giữa-các-service) |
| B. Tích hợp và workflow | [5 Messaging](#cây-5--chọn-kênh-messaging) · [6 Workflow](#cây-6--điều-phối-workflow) · [7 Lambda và hàng đợi](#cây-7--lambda-concurrency-và-bảo-vệ-hệ-thống-phía-sau) |
| C. Mạng và hybrid | [8 Hybrid connectivity](#cây-8--kết-nối-hybrid-direct-connect-và-vpn) · [9 Nối VPC](#cây-9--nối-nhiều-vpc-và-vpc-có-cidr-chồng-lấn) · [10 Kiểm tra và lọc traffic](#cây-10--kiểm-tra-lọc-traffic-và-ipv6) · [11 Định tuyến toàn cầu](#cây-11--định-tuyến-lưu-lượng-toàn-cầu) · [12 Hybrid data, DNS, compute, legacy](#cây-12--hybrid-dữ-liệu-dns-compute-và-legacy) |
| D. Dữ liệu và analytics | [13 Chọn database](#cây-13--chọn-database) · [14 HA/DR database](#cây-14--ha-và-multi-region-cho-database) · [15 Streaming và batch](#cây-15--pipeline-streaming-và-batch) · [16 Lakehouse, truy vấn, chia sẻ](#cây-16--lakehouse-truy-vấn-và-chia-sẻ-dữ-liệu) · [17 Storage và cache](#cây-17--storage-và-cache) |
| E. GenAI | [18 Bedrock](#cây-18--bedrock-chế-độ-dung-lượng-và-giá) · [19 SageMaker và RAG](#cây-19--sagemaker-ai-inference-và-rag) · [20 Guardrails, agent, HITL](#cây-20--guardrails-agent-và-human-in-the-loop) |
| F. Identity và access | [21 Ai truy cập](#cây-21--ai-cần-truy-cập-aws) · [22 Chặn và giới hạn quyền](#cây-22--ràng-buộc-và-data-perimeter) |
| G. Mã hoá | [23 KMS, HSM, chứng chỉ, PQC](#cây-23--mã-hoá-và-chứng-chỉ) |
| H. Governance, compliance | [24 Governance đa account](#cây-24--governance-đa-account) · [25 Compliance và residency](#cây-25--compliance-và-data-residency) |
| I. Chi phí | [26 Mua compute](#cây-26--mô-hình-mua-compute) · [27 Mạng và transfer](#cây-27--chi-phí-mạng-và-truyền-dữ-liệu) · [28 Storage, DB, log](#cây-28--chi-phí-storage-database-và-log) · [29 Phân bổ và cảnh báo](#cây-29--phân-bổ-và-giám-sát-chi-phí) |
| J. Migration | [30 7R và server](#cây-30--chiến-lược-migration-7r) · [31 Database và dữ liệu](#cây-31--di-chuyển-database-và-dữ-liệu) |
| K. DR và continuity | [32 Chiến lược DR](#cây-32--chiến-lược-dr-và-chuyển-lưu-lượng) · [33 Bảo vệ backup](#cây-33--bảo-vệ-dữ-liệu-và-backup) |
| L. Observability, vận hành | [34 Observability](#cây-34--observability) · [35 Scaling và tự phục hồi](#cây-35--scaling-tự-phục-hồi-và-runbook) |
| M. Deployment, IaC | [36 Deployment và CI/CD](#cây-36--chiến-lược-triển-khai-và-bảo-vệ-pipeline) · [37 IaC, secret, đa account](#cây-37--iac-secret-và-triển-khai-đa-account) |

Quy ước: `→` là "chọn"; chữ **in đậm** là đáp án thường gặp nhất; `(×)` đánh dấu phương án hay là nhiễu.

---

# A. Compute, container, serverless

## Cây 1 — Chạy container

```text
Cần Kubernetes API / tooling / đa cloud?
├─ Có → EKS
│    ├─ muốn gần như 0 vận hành node ........... EKS Auto Mode
│    ├─ pod độc lập, không quản node ........... Fargate profile (không DaemonSet, không GPU)
│    └─ linh hoạt instance, tối ưu Spot ........ Karpenter (HPA chỉ thêm pod, không thêm node)
└─ Không → ECS
     ├─ ít vận hành nhất ....................... ECS + Fargate (Fargate Spot nếu chịu gián đoạn)
     ├─ cần GPU/instance đặc biệt, không tự quản máy .. ECS Managed Instances
     └─ cần kiểm soát hoàn toàn host/daemon .... ECS trên EC2
Chạy tại chỗ? Air-gapped → EKS Anywhere · node on-prem nối control plane EKS → EKS Hybrid Nodes · ECS Anywhere (EXTERNAL: không có load balancer)
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây C) · [1.1 §6](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#6-điều-phối-container-cho-microservices) · [1.3 §5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#5-mẫu-hybrid-compute-skill-135-mới-ở-c03) · [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp)

## Cây 2 — Cửa vào ứng dụng

```mermaid
flowchart TD
  S["Client đi vào ứng dụng bằng cách nào?"] --> Q1{"Cần IP tĩnh, TCP/UDP, TLS passthrough hoặc PrivateLink?"}
  Q1 -->|"Có"| NLB["NLB (hoặc Global Accelerator nếu toàn cầu)"]
  Q1 -->|"Không"| Q2{"HTTP có định tuyến path/host, target là Lambda/IP, OIDC tại LB?"}
  Q2 -->|"Có"| ALB["ALB"]
  Q2 -->|"Không"| Q3{"Cần API key, usage plan, throttle theo client, validation?"}
  Q3 -->|"Có"| REST["API Gateway REST"]
  Q3 -->|"API đơn giản, rẻ, JWT"| HTTP["API Gateway HTTP API"]
  Q3 -->|"Hai chiều, giữ kết nối"| WS["WebSocket API / AppSync Events (broadcast)"]
  ALB --> CF["Phục vụ toàn cầu, cache: đặt CloudFront phía trước"]
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây E) · [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) · [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga)

## Cây 3 — Logic ở biên (edge)

```text
Logic chạy ở CloudFront?
├─ Chỉ thêm header bảo mật / CORS ................ Response headers policy (không code)
├─ Nhẹ (rewrite, redirect, header, cache key, JWT đơn giản), mọi request, rẻ nhất → CloudFront Functions
│     (không đọc body; chỉ 1 network call tới origin đã cấu hình)
└─ Cần origin request/response, body, gọi DynamoDB/API ngoài, thư viện nặng → Lambda@Edge
      (tạo ở us-east-1, dùng số version, không dùng $LATEST)
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây F) · [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh)

## Cây 4 — Giao tiếp giữa các service

```text
Chỉ service ECS, cùng namespace và Region? ............... ECS Service Connect
Nhiều VPC/account, trộn Lambda/ECS/EC2/EKS, IAM auth, CIDR chồng lấn? → VPC Lattice
Chỉ lộ MỘT dịch vụ một chiều cho account khác? ............ PrivateLink (Task 1.4)
Kết nối L3 nhiều VPC/hybrid? .............................. Transit Gateway / Cloud WAN
Đang dùng App Mesh? ....................................... chuyển sang Service Connect hoặc Lattice (App Mesh hết hỗ trợ 30/09/2026)
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây D) · [1.1 §7.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào) · [1.4 §1.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#11-chọn-công-cụ-kết-nối-bảng-tổng)

---

# B. Tích hợp và workflow

## Cây 5 — Chọn kênh messaging

```mermaid
flowchart TD
  S["Cần tách producer và consumer?"] --> O{"Cần thứ tự?"}
  O -->|"Không"| F{"Fan-out?"}
  F -->|"Một consumer, buffer đỉnh tải"| SQS["SQS standard"]
  F -->|"Nhiều consumer, lọc đơn giản"| SNS["SNS + SQS cho mỗi consumer"]
  F -->|"Định tuyến theo nội dung, SaaS, cross-account"| EB["EventBridge"]
  O -->|"Có, theo khoá"| R{"Replay lâu hoặc throughput rất lớn?"}
  R -->|"Có"| KDS["Kinesis Data Streams (partition key)"]
  R -->|"Cần không trùng"| FIFO["SQS FIFO (MessageGroupId)"]
  O -->|"Có + fan-out"| SF["SNS FIFO → SQS FIFO"]
  S --> K{"Cần Kafka API?"}
  K -->|"Có"| MSK["Amazon MSK"]
  S --> L{"Cần giữ JMS/AMQP/MQTT, không đổi code?"}
  L -->|"Có"| MQ["Amazon MQ"]
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây A) · [1.1 §1.7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#17-chọn-dịch-vụ-messaging) · [1.3 §3.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#33-chọn-brokerqueue)

## Cây 6 — Điều phối workflow

```text
Workflow nhiều bước?
├─ Logic chủ yếu trong Lambda, đội muốn viết bằng code (Python/TS...), state chi tiết → Lambda durable functions
├─ Gọi nhiều dịch vụ AWS, cần sơ đồ trực quan, không runtime phải quản
│    ├─ dài (tới 1 năm), cần audit, thao tác KHÔNG idempotent (thanh toán) → Step Functions Standard
│    └─ ngắn (< 5 phút), tần suất rất cao, idempotent → Step Functions Express
├─ Chờ con người / hệ thống ngoài → Standard + .waitForTaskToken (Express không hỗ trợ)
├─ Hàng triệu object S3 song song → Distributed Map (Standard cha)
└─ Vòng lặp vô hạn trong một execution (×) → chạm 25.000 event; chia execution mới
```

Nguồn: [1.1 Cây](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#cây-quyết-định) (cây B) · [1.1 §4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) · [3.1 §2.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa) · [2.5 §3](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#3-giám-sát-của-con-người-và-quy-trình-phê-duyệt-skill-253)

## Cây 7 — Lambda concurrency và bảo vệ hệ thống phía sau

```text
Mục tiêu?
├─ Hết cold start, latency ổn định ........................ Provisioned concurrency (có phí)
├─ Giới hạn Lambda đọc SQS để bảo vệ DB ................... ESM MaximumConcurrency (message ở lại queue)
│     (Reserved concurrency (×): throttle, message hiện lại rồi vào DLQ)
├─ Cô lập một hàm khỏi hàm khác (bulkhead), dành hạn mức .. Reserved concurrency (miễn phí, là trần và sàn)
├─ Quá nhiều kết nối DB từ Lambda ........................ RDS Proxy
├─ Message lỗi chặn cả batch/shard ........................ partial batch response, DLQ, BisectBatchOnFunctionError
└─ Tenant ồn làm chậm tenant khác trong queue chung ....... SQS fair queues (MessageGroupId = tenant)
```

Nguồn: [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) · [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) · [5.4 §2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#2-remediation-có-kiểm-soát-và-ràng-buộc-an-toàn-skill-542) · [1.5 §4.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#41-bậc-thang-hascale-cho-database-quan-hệ)

---

# C. Mạng và hybrid

## Cây 8 — Kết nối hybrid: Direct Connect và VPN

```mermaid
flowchart TD
  A["Yêu cầu kết nối on-prem ↔ AWS"] --> B{"SLA / thời gian"}
  B -->|"Cần ngay hoặc tạm thời"| V["Site-to-Site VPN (Accelerated VPN nếu Internet kém)"]
  B -->|"SLA 99,99%"| D4["Hai DX ở hai location, thiết bị riêng (Maximum resiliency)"]
  B -->|"SLA 99,9% hoặc cân chi phí"| D3["DX + VPN dự phòng, hoặc 2 DX 2 location"]
  A --> C{"Quy mô"}
  C -->|"Nhiều VPC / nhiều Region"| TV["Transit VIF + DX gateway + TGW"]
  C -->|"Ít VPC"| PV["Private VIF + DX gateway + VGW"]
  C -->|"Site-to-site không đi qua Region"| SL["DX SiteLink"]
  A --> E{"Mã hoá trên DX?"}
  E -->|"Hosted connection"| IP["IPsec VPN trên DX"]
  E -->|"Dedicated 10/100/400G, L2 line-rate"| MS["MACsec"]
  A --> F{"VPN trên 1,25 Gbps?"}
  F -->|"Có"| EC["ECMP nhiều tunnel trên TGW, hoặc large bandwidth tunnel 5 Gbps"]
```

Mẹo: LAG và hai DX cùng location **không** chịu được mất location; failover VPN/DX cần BGP; longest prefix thắng trước mọi thứ.

Nguồn: [1.3 Cây](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#cây-quyết-định) · [1.3 §1.8](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#18-so-sánh-các-lựa-chọn-kết-nối) · [1.3 §1.7](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover) · [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp)

## Cây 9 — Nối nhiều VPC và VPC có CIDR chồng lấn

```text
Nối VPC?
├─ 2–5 VPC, CIDR khác nhau, băng thông cao, rẻ ............ VPC peering (không bắc cầu, cấm CIDR chồng)
├─ Nhiều VPC, hub-and-spoke, phân đoạn, hybrid ........... Transit Gateway + nhiều route table
├─ Nhiều Region + policy toàn cầu, tự gán attachment theo tag, service insertion → Cloud WAN
├─ Chỉ lộ MỘT dịch vụ (provider → nhiều consumer), CIDR chồng OK, một chiều → PrivateLink (NLB/GWLB)
├─ Microservice nhiều account/compute, auth IAM theo service ............ VPC Lattice
└─ CIDR chồng, hai chiều, nhiều host, không re-IP ......... Private NAT gateway + TGW (hoặc 1:1 NAT)
Ngăn trùng CIDR từ đầu? ................................... IPAM + RAM + SCP (Config rule chỉ phát hiện sau)
Subnet chia cho nhiều account? ........................... VPC sharing (RAM)
```

Nguồn: [1.4 Cây](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#cây-quyết-định) · [1.4 §1.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#11-chọn-công-cụ-kết-nối-bảng-tổng) · [1.4 §1.6](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập) · [1.4 §2.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam)

## Cây 10 — Kiểm tra, lọc traffic và IPv6

```mermaid
flowchart TD
  A["Cần kiểm soát traffic mạng?"] --> B{"Mục đích"}
  B -->|"Chặn một IP cụ thể"| NACL["NACL (stateless) hoặc WAF/Network Firewall; SG không có Deny"]
  B -->|"Lọc theo tên miền SNI, IPS, rule stateful của AWS"| NFW["AWS Network Firewall (native TGW attachment)"]
  B -->|"Appliance của vendor, scale trong suốt"| GWLB["Gateway Load Balancer + GWLB endpoint"]
  B -->|"SQL injection, XSS, rate limit"| WAF["AWS WAF (ALB, CloudFront, API GW REST, AppSync...; không gắn NLB)"]
  B -->|"Inspection tập trung qua TGW"| AM["TGW + appliance mode (giữ đối xứng theo AZ)"]
  A --> C{"IPv6?"}
  C -->|"Chỉ outbound"| EO["Egress-only IGW"]
  C -->|"IPv6-only gọi IPv4"| N64["DNS64 + NAT64 (nhớ route 64:ff9b::/96 → NAT gateway)"]
```

Nguồn: [1.4 Cây](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#cây-quyết-định) · [1.4 §3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#3-kiến-trúc-bảo-mật-mạng-kiểm-tra-lọc-bảo-vệ-lớp-ứng-dụng-skill-143) · [1.4 §4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#4-chiến-lược-áp-dụng-ipv6-và-migrate-dual-stack-skill-144-mới-ở-c03) · [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp)

## Cây 11 — Định tuyến lưu lượng toàn cầu

```text
Người dùng toàn cầu?
├─ Nội dung HTTP cacheable ................................ CloudFront (+ origin failover)
├─ Không cache được; cần IP tĩnh / TCP-UDP / failover nhanh không phụ thuộc DNS cache → Global Accelerator
└─ Chỉ cần DNS:
     ├─ ràng buộc pháp lý theo quốc gia ................... Route 53 geolocation (+ default record)
     ├─ độ trễ thấp nhất ................................... Route 53 latency
     ├─ chuyển một phần traffic sang Region mới ............ Weighted / geoproximity bias / GA traffic dial
     ├─ DR active-passive ................................... Route 53 failover + health check
     └─ health check tài nguyên private ..................... health check theo CloudWatch alarm (hoặc private endpoint health check từ VPC)
Trong thảm hoạ không dựa vào control plane (sửa bản ghi tay) → ARC routing control (Cây 32)
```

Nguồn: [1.4 §5.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#54-mẫu-multi-region-và-chọn-công-cụ) · [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) · [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) · [4.2 §4.2](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover)

## Cây 12 — Hybrid: dữ liệu, DNS, compute và legacy

```mermaid
flowchart TD
  H["Bài toán hybrid"] --> D{"Dữ liệu?"}
  D -->|"Migrate / đồng bộ định kỳ, có verify, throttle"| DS["DataSync"]
  D -->|"Truy cập NFS/SMB/iSCSI tại chỗ + cache"| SG["Storage Gateway (S3 File Gateway; FSx File Gateway đóng cho khách mới)"]
  D -->|"SFTP/FTPS/AS2 đối tác, cần IP cố định"| TF["Transfer Family VPC endpoint + Elastic IP"]
  H --> N{"DNS?"}
  N -->|"On-prem phân giải tên private AWS"| IN["Resolver inbound endpoint"]
  N -->|"VPC phân giải tên on-prem"| OUT["Resolver outbound + forwarding rule"]
  N -->|"Chia sẻ cho 100 account"| RAM["RAM / Route 53 Profiles"]
  H --> C{"Compute?"}
  C -->|"API AWS, dữ liệu ở lại site"| OP["Outposts"]
  C -->|"Độ trễ một chữ số ms tới thành phố"| LZ["Local Zone"]
  C -->|"Kubernetes air-gapped"| EA["EKS Anywhere"]
  C -->|"Node on-prem vào EKS"| HN["EKS Hybrid Nodes"]
  H --> L{"Legacy?"}
  L -->|"JMS/AMQP/MQTT"| MQ["Amazon MQ"]
  L -->|"XML ↔ JSON không code"| MT["API Gateway mapping template"]
  L -->|"EDI/AS2"| B2B["B2B Data Interchange / Transfer Family AS2"]
```

Nguồn: [1.3 Cây](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#cây-quyết-định) · [1.3 §2.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án) · [1.3 §4.6](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#46-so-sánh-các-cách-làm-hybrid-dns) · [1.3 §5.4](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#54-chọn-giải-pháp-hybrid-compute-tóm-tắt)

---

# D. Dữ liệu và analytics

## Cây 13 — Chọn database

```mermaid
flowchart TD
  S["Mẫu truy cập chính?"] --> A{"Quan hệ, join, ACID?"}
  A -->|"Có"| B{"Ghi active-active đa Region?"}
  B -->|"Có"| DSQL["Aurora DSQL (SQL, ứng dụng mới) hoặc DynamoDB nếu key-value"]
  B -->|"Không"| C{"Engine thương mại, lift-and-shift?"}
  C -->|"Có"| RDS["RDS Oracle/SQL Server + Multi-AZ"]
  C -->|"Không"| AUR["Aurora (+ Global Database nếu DR/đọc toàn cầu)"]
  A -->|"Không"| D{"Key-value, quy mô cực lớn?"}
  D -->|"Có"| DDB["DynamoDB (+ DAX, global tables)"]
  D -->|"Không"| E{"Loại dữ liệu"}
  E -->|"Tài liệu MongoDB"| DOC["DocumentDB"]
  E -->|"Đồ thị"| NEP["Neptune"]
  E -->|"Chuỗi thời gian"| TS["Timestream / InfluxDB"]
  E -->|"Cassandra"| KS["Keyspaces"]
  E -->|"Tìm kiếm, log, vector"| OS["OpenSearch"]
  E -->|"Phân tích cột"| RS["Redshift / Athena + S3"]
  E -->|"In-memory"| M{"Cần bền vững?"}
  M -->|"Có"| MDB["MemoryDB"]
  M -->|"Không"| EC["ElastiCache"]
```

Nguồn: [1.5 Cây](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#cây-quyết-định) (Chọn database) · [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn)

## Cây 14 — HA và multi-Region cho database

```text
Mục tiêu?
├─ Chịu lỗi AZ ............................................. RDS Multi-AZ / Aurora replica
├─ Chịu lỗi AZ + đọc từ standby ............................ RDS Multi-AZ DB cluster / Aurora
├─ Scale đọc trong Region .................................. Read replica / Aurora reader endpoint
├─ Quá nhiều kết nối (Lambda) .............................. RDS Proxy
├─ Đọc gần người dùng nhiều Region + DR ................... Aurora Global Database (RPO giây, RTO phút)
│      ├─ xoay Region có kế hoạch, mất 0 dữ liệu ........... SWITCHOVER
│      └─ sự cố Region ..................................... FAILOVER (có thể mất vài giây dữ liệu)
├─ Ghi đa Region
│      ├─ key-value, eventual OK (last-writer-wins) ........ DynamoDB global tables MREC
│      ├─ key-value, RPO 0 + strong read ................... DynamoDB MRSC (3 Region hoặc 2 + witness)
│      └─ SQL active-active .................................. Aurora DSQL
└─ RPO giờ, tiết kiệm ........................................ snapshot/backup cross-Region (Task 4.2)
```

Nguồn: [1.5 Cây](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#cây-quyết-định) (Chọn mức HA/DR) · [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) · [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) · [4.2 §1.5](../D4-resilience-migration/4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo)

## Cây 15 — Pipeline streaming và batch

```text
Streaming?
├─ Cần Kafka API ........................................... MSK (Serverless nếu thất thường)
├─ Không cần Kafka ......................................... Kinesis Data Streams (on-demand nếu thất thường)
│      ├─ chỉ giao nhận vào S3/Iceberg/Redshift/OpenSearch . Amazon Data Firehose
│      └─ cửa sổ, stateful, join luồng ..................... Managed Service for Apache Flink
Batch?
├─ Spark serverless, ít vận hành ........................... Glue ETL / EMR Serverless
├─ Framework đặc thù, Spot, cluster dài hạn ............... EMR on EC2 (EMR on EKS nếu có K8s)
├─ SQL ad hoc trên S3 ...................................... Athena
└─ BI đồng thời cao ........................................ Redshift (Serverless nếu thất thường)
OLTP → analytics gần real-time, không tự xây ETL ........... Zero-ETL (Aurora/RDS/DynamoDB → Redshift)
SaaS → AWS, không code ..................................... AppFlow
```

Nguồn: [1.5 Cây](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#cây-quyết-định) (Chọn pipeline/analytics) · [1.5 §2.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#21-bản-đồ-lựa-chọn) · [1.5 §2.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#25-mẫu-đầy-đủ)

## Cây 16 — Lakehouse, truy vấn và chia sẻ dữ liệu

```mermaid
flowchart TD
  S["Dữ liệu trên S3"] --> T{"Cần ACID, row-level delete, schema evolution, time travel?"}
  T -->|"Có"| ICE["Apache Iceberg; S3 Tables nếu muốn compaction tự động"]
  S --> Q{"Truy vấn bằng gì?"}
  Q -->|"Ad hoc, thưa, serverless, trả theo TB quét"| ATH["Athena"]
  Q -->|"Join dữ liệu nóng Redshift với dữ liệu lạnh S3"| SPEC["Redshift Spectrum"]
  Q -->|"BI đồng thời cao, SLA hiệu năng"| RSH["Redshift"]
  Q -->|"Spark/Hadoop, Spot, framework đặc thù"| EMR["EMR (Serverless nếu không muốn quản cluster)"]
  S --> G{"Chia sẻ dữ liệu?"}
  G -->|"Trong tổ chức, quyền cột/hàng/ô, nhiều bảng"| LF["Lake Formation + RAM + LF-Tags (cần resource link ở account nhận)"]
  G -->|"Chỉ file/prefix, không cần catalog"| S3AP["Bucket policy / Access Points / Access Grants"]
  G -->|"Giữa cluster Redshift, không copy"| RSD["Redshift data sharing"]
  G -->|"Đối tác không tin nhau, không lộ dữ liệu thô"| CR["Clean Rooms"]
```

Nguồn: [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) · [1.5 §7.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh) · [1.5 Cây](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#cây-quyết-định) · [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án)

## Cây 17 — Storage và cache

```text
Loại lưu trữ?
├─ Object, data lake, backup ............................... S3
├─ Block cho một EC2 ....................................... EBS (gp3 mặc định; io2 khi sub-ms, > 80.000 IOPS, Multi-Attach, 99,999%)
├─ File Linux/NFS nhiều AZ, co giãn ........................ EFS (Elastic throughput)
├─ File Windows SMB + AD ................................... FSx for Windows File Server
├─ HPC, throughput cao, nối S3 ............................. FSx for Lustre
├─ NFS + SMB + iSCSI, hệ NetApp ............................ FSx for NetApp ONTAP
└─ Một chữ số ms, cùng AZ với compute ..................... S3 Express One Zone
Cache?
├─ Giảm tải DB, session, rate limit ........................ ElastiCache (Valkey/Redis; Memcached không HA/persistence)
├─ DB chính in-memory, bền, Valkey/Redis API ............... MemoryDB
└─ Tăng tốc đọc DynamoDB, đổi ít code ...................... DAX (chỉ eventually consistent; ghi global tables bỏ qua DAX)
```

Nguồn: [1.5 §5.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ) · [1.5 §6.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax) · [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) · [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án)

---

# E. GenAI

## Cây 18 — Bedrock: chế độ dung lượng và giá

```text
Model có trên Bedrock?
├─ Tải khó đoán ..................................... On-demand (+ cross-Region inference nếu throttle)
├─ Latency quan trọng, trả thêm được ................. Priority tier
├─ Giữ chỗ dung lượng, tràn sang Standard ............ Reserved tier (qua account team)
├─ Chịu chậm, muốn rẻ ................................ Flex tier
├─ Hàng loạt offline, không cần real-time ............ Batch inference (≈ −50% với model được chọn)
├─ Model đã customize / throughput cố định, tải đều .. Provisioned Throughput
└─ Prompt dài lặp lại ................................ Prompt caching (chỉ on-demand, không dùng cho batch)
Ràng buộc residency? → geographic inference profile + SCP đúng mọi Region đích (global (×))
Không ràng buộc, muốn rẻ nhất? → global inference profile (~10% rẻ hơn)
```

Nguồn: [1.2 Cây](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#cây-quyết-định) · [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) · [1.2 §1.4](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) · [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock)

## Cây 19 — SageMaker AI inference và RAG

```text
SageMaker AI inference (model tự train/mang)?
├─ Luôn bật, low latency ............................... Real-time endpoint
├─ Tải ngắt quãng, chịu cold start, CPU ................ Serverless Inference (không GPU/MME/VPC config)
├─ Payload tới 1 GB, tới 1 giờ, scale về 0 ............. Asynchronous Inference
├─ Offline theo lô trên S3 ............................. Batch transform (mỗi file một instance)
├─ Hàng nghìn model nhỏ cùng framework ................. Multi-model endpoint
└─ Nhiều model, scale riêng từng model / về 0 .......... Inference components
RAG?
├─ Ít vận hành, nhiều connector, ACL ................... Knowledge Bases (managed)
├─ Vector store: hybrid + filter metadata tốt .......... OpenSearch Serverless (faiss) / Aurora pgvector (cùng account với KB)
├─ Lưu trữ vector rẻ, truy vấn thưa .................... S3 Vectors (không khuyến nghị hierarchical chunking)
└─ Quan hệ đồ thị (GraphRAG) ........................... Neptune Analytics
```

Nguồn: [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) · [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) · [1.2 Cây](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#cây-quyết-định) · [1.2 §4.5](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#45-các-quyết-định-thiết-kế-hay-ra-đề)

## Cây 20 — Guardrails, agent và human-in-the-loop

```mermaid
flowchart TD
  A["Bảo vệ ứng dụng GenAI"] --> B{"Mối nguy"}
  B -->|"Chủ đề cấm"| DT["Denied topics"]
  B -->|"Từ/cụm cấm"| WF["Word filters"]
  B -->|"PII: vẫn phục vụ"| MASK["Sensitive info: mask (block sẽ từ chối cả yêu cầu)"]
  B -->|"Prompt injection / độc hại"| CF["Content filters (Prompt Attack)"]
  B -->|"Bịa trong RAG"| CG["Contextual grounding"]
  B -->|"Chứng minh theo quy tắc logic"| AR["Automated Reasoning (detect mode)"]
  B -->|"Model ngoài Bedrock"| AG["ApplyGuardrail"]
  A --> E{"Ép buộc?"}
  E -->|"Toàn tổ chức/OU"| ORG["Bedrock policy Organizations + guardrail version + resource policy"]
  E -->|"Một account/Region"| ACC["PutEnforcedGuardrailConfiguration"]
  E -->|"Theo principal"| IAM["IAM/SCP bedrock:GuardrailIdentifier"]
  A --> H{"Agent"}
  H -->|"Gọi dịch vụ ngoài thay người dùng"| ID["AgentCore Identity 3LO + token vault"]
  H -->|"Giới hạn tool, kể cả khi bị prompt injection"| GW["AgentCore Gateway + Policy (Cedar)"]
  H -->|"Hành động rủi ro, duyệt vài ngày"| SFN["Step Functions Standard waitForTaskToken + Heartbeat"]
```

Nguồn: [2.5 Cây](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#cây-quyết-định) · [2.5 §1.9](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#19-so-sánh-nhanh-để-chọn-đúng-công-cụ) · [2.5 §1.6](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng) · [2.5 §3.4](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

---

# F. Identity và access

## Cây 21 — Ai cần truy cập AWS?

```text
Ai?
├─ Nhân viên (workforce), nhiều account
│    ├─ có IdP (Okta/Entra) ........................ IAM Identity Center + SAML + SCIM
│    ├─ có AD on-prem, không replicate user ........ Identity Center + AD Connector (hoặc Managed AD + trust)
│    └─ 1 account, vài role ........................ IAM SAML IdP
├─ Khách hàng của ứng dụng
│    ├─ đăng nhập/MFA/social/SAML .................. Cognito user pool (trả JWT)
│    ├─ gọi thẳng S3/DynamoDB ...................... + Cognito identity pool (đổi token lấy STS credentials)
│    ├─ máy gọi máy (M2M) .......................... user pool + resource server + client credentials
│    └─ phân quyền theo đối tượng nghiệp vụ ........ Verified Permissions (Cedar)
├─ Workload
│    ├─ EC2/ECS/Lambda ............................. role gắn compute
│    ├─ EKS (EC2 node, nhiều cluster) .............. EKS Pod Identity; Fargate/ngoài EKS → IRSA
│    ├─ on-prem có PKI ............................. IAM Roles Anywhere
│    └─ CI/CD (GitHub...) .......................... OIDC → role (giới hạn điều kiện sub)
├─ Bên thứ ba SaaS ................................. role cross-account + sts:ExternalId
└─ Ứng dụng nội bộ không VPN, kiểm tra device posture .. AWS Verified Access
```

Nguồn: [2.1 Cây](../D2-bao-mat-governance/2.1-identity-federation.md#cây-quyết-định) · [2.1 §1.6](../D2-bao-mat-governance/2.1-identity-federation.md#16-so-sánh-nhanh-ai-dùng-cái-nào) · [2.1 §2.1](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) · [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) · [2.1 §5.2](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

## Cây 22 — Ràng buộc và data perimeter

```text
Cần chặn/giới hạn?
├─ Uỷ quyền cho dev tạo role nhưng không vượt trần X .... permissions boundary (chỉ là trần, không cấp quyền)
├─ Phiên hẹp hơn role .................................... session policy
├─ Một permission set cho nhiều team ..................... ABAC: aws:PrincipalTag = aws:ResourceTag
├─ Chỉ principal trong org truy cập bucket ............... aws:PrincipalOrgID (nhớ ngoại lệ dịch vụ AWS: aws:PrincipalIsAWSService / aws:SourceOrgID)
├─ Danh tính chỉ chạm tài nguyên của org ................. aws:ResourceOrgID trong SCP / VPCE policy
├─ Chỉ từ VPC endpoint của công ty ....................... aws:SourceVpce + VPCE policy (endpoint policy chỉ lọc, không cấp quyền)
├─ Chặn người NGOÀI org vào tài nguyên, kể cả khi resource policy sai → RCP (SCP không áp principal ngoài org)
└─ Phát hiện chia sẻ ngoài / quyền không dùng / chặn policy xấu trong CI → IAM Access Analyzer (chỉ phát hiện, không ngăn)
Cross-account: assume role (đổi danh tính) hay resource-based policy (giữ danh tính)? → Task 2.1 §3.2
```

Nguồn: [2.1 Cây](../D2-bao-mat-governance/2.1-identity-federation.md#cây-quyết-định) · [2.1 §3.4](../D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) · [2.1 §4](../D2-bao-mat-governance/2.1-identity-federation.md#4-data-perimeter-và-kiểm-chứng-truy-cập-bên-ngoài) · [2.3 §5.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

---

# G. Mã hoá

## Cây 23 — Mã hoá và chứng chỉ

```text
Mã hoá at rest?
├─ Tự kiểm soát, audit, cross-account, rotation ........... CMK symmetric
│     ├─ dùng cùng key nhiều Region (client-side/DR) ..... Multi-Region key (các key riêng, policy/alias riêng từng Region)
│     ├─ tự mang key material (BYOK) ..................... imported key material (EXTERNAL; chỉ on-demand rotation)
│     ├─ cần HSM riêng nhưng giữ API KMS ................. CloudHSM custom key store
│     └─ key phải nằm NGOÀI AWS (HYOK) ................... XKS
├─ Chữ ký / MAC ........................................... asymmetric RSA/ECC · HMAC · ML-DSA (hậu lượng tử)
└─ Không có yêu cầu đặc biệt ............................. AWS owned/managed key
HSM single-tenant, FIPS 140-2/3 L3, PKCS#11/JCE/CNG? ... CloudHSM (≥ 2 HSM, ≥ 2 AZ)
Chứng chỉ TLS?
├─ Domain công cộng trên ELB/CloudFront/API GW ........... ACM public (DNS validation, tự gia hạn; CloudFront cần us-east-1)
├─ Cert công cộng trên EC2/on-prem ........................ ACM exportable
├─ Cert nội bộ, mTLS, số lượng lớn ........................ AWS Private CA (short-lived ≤ 7 ngày nếu cần)
└─ Cert mua ngoài ........................................ import (không tự gia hạn)
Harvest-now-decrypt-later? ............................... TLS 1.3 + hybrid ML-KEM; ký dài hạn → ML-DSA
```

Nguồn: [2.2 Cây](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#cây-quyết-định) · [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store) · [2.2 §3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) · [2.2 §4.3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán)

---

# H. Governance và compliance

## Cây 24 — Governance đa account

```mermaid
flowchart TD
  Q["Đề nói về governance đa account"] --> S{"Cần gì?"}
  S -->|"Dựng môi trường chuẩn, nhanh, ít vận hành"| CT["Control Tower (landing zone)"]
  S -->|"Tạo account tự động"| AF{"Dùng Terraform?"}
  AF -->|"Có"| AFT["Account Factory for Terraform"]
  AF -->|"Không"| AFC["Account Factory / Customization / CfCT"]
  S -->|"CHẶN hành vi principal trong member"| SCP["SCP (deny list + condition; không áp management account)"]
  S -->|"CHẶN truy cập vào tài nguyên, kể cả principal ngoài org"| RCP["RCP (S3, KMS, STS, SQS...)"]
  S -->|"Ép cấu hình dịch vụ, cả API mới"| DECL["Declarative policy"]
  S -->|"Phát hiện sai cấu hình"| CFG["Config rule / conformance pack / Security Hub CSPM"]
  S -->|"Log tập trung bất biến"| LOG["Org trail → Log Archive S3 + Object Lock"]
  S -->|"Gom finding, điểm chuẩn"| SH["Security Hub CSPM"]
  S -->|"Data lake bảo mật OCSF, subscriber"| SLK["Security Lake"]
  S -->|"Chia sẻ subnet/TGW/rule DNS"| RAM["RAM (enable-sharing-with-aws-organization)"]
  S -->|"CVE, phơi nhiễm"| INS["Inspector (chỉ báo)"]
  S -->|"Vá hàng loạt đa account/Region"| PM["Patch Manager + Quick Setup patch policy"]
```

Nguồn: [2.3 Cây](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#cây-quyết-định) · [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) · [2.3 §6.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#64-config-vs-security-hub-cspm-vs-control-tower-detective-controls) · [2.3 §7.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config)

## Cây 25 — Compliance và data residency

```text
Yêu cầu trong đề?
├─ Dữ liệu phải ở một khu vực ............ Region cố định + SCP/Control Tower Region deny
│       + chặn replication/copy + MRK + aggregation Region; Bedrock → geographic CRIS
├─ AWS không được giữ khoá ............... KMS XKS
├─ HSM single-tenant ..................... CloudHSM
├─ Độc lập vận hành/pháp lý EU ........... AWS European Sovereign Cloud
├─ Bằng chứng về AWS (SOC/ISO/PCI/BAA) ... AWS Artifact
├─ Bằng chứng về cấu hình CỦA TÔI ........ Config conformance pack + Security Hub CSPM + CloudTrail
├─ Log bất biến, nhiều năm ............... Org trail → Log Archive S3 + Object Lock + integrity validation
├─ Audit prompt/response AI .............. Model invocation logging (cùng account/Region) + replication + CloudTrail
├─ Tìm rủi ro ở khâu thiết kế ............ Threat modeling (STRIDE, Threat Composer)
└─ Chặn người ngoài tổ chức vào dữ liệu .. RCP
```

Nguồn: [2.4 Cây](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#cây-quyết-định) · [2.4 §4.3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#43-rò-rỉ-residency-danh-sách-kiểm-tra-theo-tính-năng) · [2.4 §5.2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact)

---

# I. Chi phí

## Cây 26 — Mô hình mua compute

```mermaid
flowchart TD
  S["Bài toán chi phí compute"] --> Q1{"Chịu ngắt, retry được?"}
  Q1 -->|"Có"| SPOT["Spot (ASG mixed, Batch, EMR task, Fargate Spot, Flex/Batch cho LLM)"]
  Q1 -->|"Không"| Q2{"Nền ổn định cả năm?"}
  Q2 -->|"Không"| OD["On-Demand + scaling + scheduler"]
  Q2 -->|"Có"| Q3{"Sẽ đổi family/Region/dịch vụ compute?"}
  Q3 -->|"Có"| CSP["Compute Savings Plans"]
  Q3 -->|"Không"| Q4{"EC2?"}
  Q4 -->|"Có"| EIS["EC2 Instance SP / Standard RI"]
  Q4 -->|"Không (RDS, ElastiCache...)"| DB["Reserved nodes / Database Savings Plans"]
  S --> Q5{"Cần công suất đảm bảo?"}
  Q5 -->|"GPU ngắn hạn"| CB["Capacity Blocks for ML"]
  Q5 -->|"Theo AZ, lâu dài"| ODCR["ODCR + SP/regional RI"]
```

Thứ tự đúng: rightsizing (Compute Optimizer) → cam kết bằng mức nền tối thiểu. Savings Plans **không** giữ chỗ công suất.

Nguồn: [3.1 Cây](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#cây-quyết-định) · [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) · [3.1 §1.4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#14-capacity-based-odcr-capacity-blocks-và-provisioned-capacity) · [3.1 §3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#31-aws-compute-optimizer)

## Cây 27 — Chi phí mạng và truyền dữ liệu

```text
Traffic tốn tiền đến từ đâu?
├─ Private subnet → S3/DynamoDB qua NAT ................... Gateway endpoint (miễn phí; không dùng được từ on-prem/qua TGW)
├─ Private subnet → dịch vụ AWS khác, lưu lượng lớn ........ Interface endpoint (so điểm hoà vốn)
├─ NAT chéo AZ ............................................. NAT mỗi AZ + route cùng AZ
├─ Nội dung công khai ra internet .......................... CloudFront (+ Origin Shield nếu miss nhiều; Price Class)
├─ Hai VPC, traffic rất lớn ................................ VPC peering (không $/GB xử lý như TGW)
├─ Nhiều VPC, traffic vừa ................................. TGW
├─ On-prem, lưu lượng lớn ổn định .......................... Direct Connect
├─ Replicate đa Region ..................................... RPO ~0 → global tables/CRR/Aurora Global (chỉ tier-1); RPO giờ → backup copy
└─ LLM đa Region ........................................... có ràng buộc dữ liệu → geographic CRIS; không → global CRIS (~10% rẻ hơn)
```

Nguồn: [3.2 Cây](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#cây-quyết-định) · [3.2 §2.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#21-bảng-quy-tắc-con-số-us-east-1-theo-trang-pricing-kiểm-tra-lại-cho-region-của-bạn) · [3.2 §4.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#42-so-sánh-các-cách-nối-vpc) · [3.2 §5.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs)

## Cây 28 — Chi phí storage, database và log

```text
Loại?
├─ S3: mẫu truy cập không rõ → Intelligent-Tiering · biết trước → Lifecycle (Standard → IA/GIR → Deep Archive) + dọn multipart/noncurrent
├─ EBS: đa số gp3 · sub-ms/> giới hạn gp3/Multi-Attach/99,999% → io2 · HDD throughput/lạnh → st1/sc1
├─ DynamoDB: khó đoán/thấp → on-demand · ổn định → provisioned + auto scaling + reserved · bảng lớn ít truy cập → Standard-IA
├─ RDS/Aurora: ổn định → Reserved · có thể đổi engine → Database Savings Plans · biến động/dev-test → Aurora Serverless v2 (min 0 ACU) · I/O ≥ ~25% hoá đơn → I/O-Optimized
├─ Backup: warm → cold (≥ 90 ngày) → xoá; DLM cho EBS (chỉ quản snapshot do chính nó tạo)
└─ Log/metric: lọc tại nguồn + retention + log class Essentials (mất subscription/metric filter) + giảm cardinality
```

Nguồn: [3.4 Cây](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#cây-quyết-định) · [3.4 §1.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#11-các-storage-class-của-s3-thời-gian-lưu-tối-thiểu-và-phí-truy-xuất-theo-trang-storage-classes) · [3.4 §3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#3-chi-phí-cơ-sở-dữ-liệu-capacity-mode-và-reserved-capacity) · [3.4 §5](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#5-observability-tiết-kiệm-lọc-log-gộp-metric-và-retention)

## Cây 29 — Phân bổ và giám sát chi phí

```text
Mục tiêu?
├─ Biết ai tiêu bao nhiêu
│    ├─ gắn tag được ............ activate cost allocation tag ở management account (backfill tới 12 tháng)
│    └─ chi phí dùng chung ...... Cost Categories split charge / split cost allocation data (ECS/EKS)
├─ Ép tuân thủ tag
│    ├─ chặn lúc tạo ........... SCP aws:RequestTag + IaC hooks
│    ├─ chuẩn hoá giá trị ...... tag policy (không bắt buộc có tag)
│    └─ phát hiện + sửa ........ Config required-tags + SSM remediation
├─ Phân tích: nhanh → Cost Explorer · line item/resource ID/SQL → Data Exports CUR 2.0 + Athena · multi-cloud → FOCUS
├─ Cảnh báo: ngân sách biết trước + hành động → Budgets (actions) · bất thường chưa biết → Cost Anomaly Detection
└─ Chargeback Bedrock theo team ... application inference profile / IAM principal attribution (CloudWatch token metric ≠ hoá đơn)
```

Nguồn: [3.3 Cây](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#cây-quyết-định) · [3.3 §3.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát) · [3.3 §4](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#4-chargeback-và-showback-cost-categories-split-cost-allocation-và-chi-phí-bedrock) · [3.3 §5.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#53-budgets-vs-anomaly-detection-vs-các-công-cụ-khác)

---

# J. Migration

## Cây 30 — Chiến lược migration (7R)

```mermaid
flowchart TD
  Q["Workload cần di chuyển?"] --> A{"Còn giá trị?"}
  A -->|"Không"| RET["Retire"]
  A -->|"Có"| B{"Phải ở lại tại chỗ?"}
  B -->|"Có"| RTN["Retain (Outposts/hybrid)"]
  B -->|"Không"| C{"Loại workload"}
  C -->|"Server/VM"| D{"Mục tiêu"}
  D -->|"Nhanh, không đổi"| RH["Rehost: AWS Transform MGN"]
  D -->|"Giữ VMware"| RL["Relocate: Amazon EVS"]
  D -->|"Giảm vận hành"| RP["Replatform: RDS, ECS, Beanstalk"]
  D -->|"Cloud-native"| RF["Refactor: microservices, strangler fig"]
  C -->|"SaaS thay thế"| RPU["Repurchase"]
  C -->|"Mainframe"| G{"Giữ code hay thoát?"}
  G -->|"Thoát COBOL"| M1["AWS Transform for mainframe (refactor sang Java)"]
  G -->|"Giữ code"| M2["Replatform (Mainframe Modernization, khách hiện hữu)"]
  C -->|".NET Framework"| NET["AWS Transform for .NET (sang Linux)"]
```

Đánh giá trước: business case/TCO → Migration Evaluator; dependency/tiến trình → Discovery Agent; VM VMware không agent → Agentless Collector (không thấy tiến trình, chỉ VM VMware); lập wave → AWS Transform (Migration Hub/ADS đóng khách mới, dừng 31/03/2027).

Nguồn: [4.1 Cây](../D4-resilience-migration/4.1-chien-luoc-migration.md#cây-quyết-định) · [4.1 §1.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#12-bảy-chiến-lược-7r) · [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) · [4.1 §6.5](../D4-resilience-migration/4.1-chien-luoc-migration.md#65-bảng-tổng-hợp-chọn-chiến-lược-theo-ràng-buộc)

## Cây 31 — Di chuyển database và dữ liệu

```text
Database?
├─ Cùng engine → native tool / DMS homogeneous data migrations / read replica + promote
├─ Khác engine → Schema Conversion (SCT/DMS SC) chuyển schema + DMS full load + CDC (cutover khi lag ≈ 0)
│       (CDC cần supplemental logging / binlog ROW / wal_level=logical)
├─ SQL Server → mã nguồn mở, giữ T-SQL ......... Babelfish for Aurora PostgreSQL
└─ Cần truy cập OS trên DB managed ............. RDS Custom
File/object?
├─ Băng thông đủ → DataSync (incremental, throttle, checksum)
├─ Băng thông không đủ (hàng trăm TB) → tính thời gian truyền; truyền vật lý / Data Transfer Terminal / nâng DX (Snow Family ngoài phạm vi C03)
└─ SFTP đối tác → Transfer Family
Chuyển dần monolith, không big-bang → Strangler fig (ALB/API Gateway/CloudFront định tuyến theo path; Route 53 weighted không theo path)
```

Nguồn: [4.1 §3.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#32-homogeneous-và-heterogeneous) · [4.1 §3.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền) · [4.1 §5.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#52-strangler-fig-pattern) · [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án)

---

# K. DR và continuity

## Cây 32 — Chiến lược DR và chuyển lưu lượng

```mermaid
flowchart TD
  S["Yêu cầu DR"] --> R{"RTO / RPO?"}
  R -->|"Giờ-ngày, tiết kiệm"| BR["Backup and restore"]
  R -->|"RPO phút, RTO 10-60 phút"| PL["Pilot light"]
  R -->|"RTO phút, RPO giây"| WS["Warm standby"]
  R -->|"RTO/RPO ≈ 0"| AA["Multi-site active/active"]
  S --> T{"Workload?"}
  T -->|"Server on-prem/EC2, RPO giây, ít compute chạy sẵn"| DRS["Elastic Disaster Recovery"]
  T -->|"DB managed"| DB["Aurora Global / cross-Region replica / DynamoDB global tables"]
  T -->|"Object"| S3["S3 CRR (+RTC 15 phút), Multi-Region Access Point"]
  S --> F{"Chuyển lưu lượng?"}
  F -->|"DNS, rẻ, chấp nhận TTL"| R53["Route 53 failover + health check"]
  F -->|"IP tĩnh, không phụ thuộc cache"| GA["Global Accelerator"]
  F -->|"Thủ công an toàn, data plane"| ARC["ARC routing control + safety rules"]
  F -->|"Điều phối nhiều dịch vụ/tài khoản"| RS["ARC Region switch"]
  F -->|"Một AZ suy giảm"| ZS["ARC zonal shift / autoshift"]
  S --> V{"Cần xác minh RTO/RPO?"}
  V -->|"Đánh giá + khuyến nghị"| RH["Resilience Hub (không failover)"]
  V -->|"Diễn tập không gián đoạn"| DRILL["DRS drill / FIS"]
```

Nguồn: [4.2 Cây](../D4-resilience-migration/4.2-disaster-recovery.md#cây-quyết-định) · [4.2 §1.4](../D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo) · [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) · [4.2 §4.6](../D4-resilience-migration/4.2-disaster-recovery.md#46-mẫu-failover-theo-chiến-lược)

## Cây 33 — Bảo vệ dữ liệu và backup

```text
Mục tiêu?
├─ Chính sách backup đồng nhất nhiều account ............ AWS Backup + Organizations backup policy (chọn theo loại/tag) + delegated admin
├─ Chống xoá bởi admin/root
│     ├─ object S3 ........................................ S3 Object Lock compliance + versioning (retention tới sự kiện → variable retention/event hold)
│     ├─ backup nhiều dịch vụ ............................. Backup Vault Lock compliance (sau grace time không ai gỡ được)
│     └─ snapshot EBS ..................................... EBS snapshot lock
├─ Khôi phục sau xoá nhầm ............................... Recycle Bin / versioning / PITR (Recycle Bin chỉ cho khôi phục, không ngăn xoá)
├─ Khôi phục dù account nguồn bị chiếm .................. cross-account copy (CMK, không aws/backup) + logically air-gapped vault (RAM) + multi-party approval
├─ Chứng minh restore chạy .............................. Restore testing + Backup Audit Manager (tính năng của AWS Backup; không nhầm với dịch vụ AWS Audit Manager đã đóng khách mới 30/4/2026)
├─ Kiểm thử chịu lỗi ..................................... FIS template + stop condition (CloudWatch alarm)
└─ Replication KHÔNG phải backup (nhân bản cả xoá nhầm/mã hoá độc hại)
```

Nguồn: [4.3 Cây](../D4-resilience-migration/4.3-business-continuity.md#cây-quyết-định) · [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) · [4.3 §1.6](../D4-resilience-migration/4.3-business-continuity.md#16-bảng-quyết-định-aws-backup) · [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp)

---

# L. Observability và vận hành

## Cây 34 — Observability

```mermaid
flowchart TD
  S["Đề nói về quan sát/giám sát"] --> Q1{"Cần XEM xuyên account hay cần BẢN SAO log?"}
  Q1 -->|"Chỉ xem, không copy"| OAM["CloudWatch cross-account observability (OAM): sink + link, onboard cả org"]
  Q1 -->|"Bản sao: kiểm toán, SIEM, lưu lâu"| Q2{"Đích?"}
  Q2 -->|"Log group CloudWatch ở account trung tâm, cả org, tự động account mới"| CEN["Log centralization rules (chỉ log mới)"]
  Q2 -->|"S3, OpenSearch, SIEM, stream"| SUB["Subscription filter + Destination → Kinesis/Firehose → S3"]
  Q2 -->|"Một lần, không gấp"| EXP["Export task (batch, tới ~12 giờ)"]
  S --> Q3{"Tín hiệu"}
  Q3 -->|"Trace"| TR["OpenTelemetry + ADOT/CloudWatch agent → X-Ray (SDK X-Ray maintenance)"]
  Q3 -->|"Container"| CI["Container Insights (enhanced) + Application Signals"]
  Q3 -->|"AI/ML"| AI["Bedrock metrics + invocation logging, AgentCore Observability, SageMaker drift"]
  Q3 -->|"Trải nghiệm: ít/không traffic"| CAN["Synthetics canary"]
  Q3 -->|"Trải nghiệm: người dùng thật"| RUM["CloudWatch RUM"]
  Q3 -->|"Mục tiêu độ tin cậy"| SLO["Application Signals SLO + burn rate alarm"]
```

Nguồn: [5.3 Cây](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#cây-quyết-định) · [5.3 §3.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#31-mô-hình-tổng-quát) · [5.3 §4.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch) · [5.3 §5.4](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#54-bảng-tổng-chọn-công-cụ-theo-câu-hỏi)

## Cây 35 — Scaling, tự phục hồi và runbook

```text
Vấn đề?
├─ Tải ngẫu nhiên theo utilization ...................... Target tracking
├─ Biết trước giờ ....................................... Scheduled scaling
├─ Chu kỳ + khởi động chậm .............................. Predictive (+ target tracking; chỉ scale out, cần ≥ 24 giờ dữ liệu) ; warm pool nếu boot rất lâu
├─ Theo hàng đợi ........................................ target tracking với metric backlog per instance (custom)
├─ Một instance lỗi phần cứng, giữ ID/IP ................ EC2 auto recovery (ASG thay bằng instance MỚI)
├─ Ứng dụng treo trong ASG .............................. ASG health check loại ELB + grace period
├─ Deployment container hỏng ........................... ECS deployment circuit breaker + rollback (chỉ controller ECS rolling)
├─ Dependency quá tải ................................... backoff + jitter, circuit breaker, SQS buffer, throttle
├─ Tác vụ hàng loạt
│     ├─ một lần ........................................ Run Command (rate control)
│     ├─ nhiều bước, phê duyệt, đa account ............. SSM Automation runbook + approval
│     ├─ duy trì trạng thái theo lịch ................... State Manager
│     └─ vá ............................................ Patch Manager + Maintenance Window (hoặc AMI mới + instance refresh)
├─ Sự kiện AWS ảnh hưởng account ........................ AWS Health (organizational view) → EventBridge
└─ Sắp cạn hạn mức ...................................... Service Quotas + alarm SERVICE_QUOTA
```

Nguồn: [5.4 Cây](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#cây-quyết-định) · [5.4 §3.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg) · [5.4 §4.6](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#46-bảng-lỗi-nào--cơ-chế-nào) · [5.4 §2.6](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#26-so-sánh-nhanh-dùng-gì-cho-vấn-đề-gì)

---

# M. Deployment và IaC

## Cây 36 — Chiến lược triển khai và bảo vệ pipeline

```text
Chiến lược triển khai?
├─ Không downtime + rollback tức thì .................... Blue/green
├─ Thử một phần nhỏ traffic trước ....................... Canary / Linear (CodeDeploy, ECS, Lambda alias)
├─ Beanstalk, không mất dung lượng ...................... Rolling with additional batch / Immutable (rollback nhanh)
├─ Beanstalk, thử bằng một phần traffic ................ Traffic splitting (cần ALB)
├─ Thử với người dùng cụ thể, không redeploy ........... Feature flag (AppConfig)
└─ Tự rollback ......................................... CloudWatch alarm (+ circuit breaker, stage rollback)
Pipeline an toàn?
├─ Quét image liên tục ................................. ECR enhanced scanning (Inspector); basic chỉ OS, on-push
├─ Cổng quét trong build ............................... Inspector SBOM Generator + Scan API
├─ Chống đánh tráo Lambda zip .......................... AWS Signer + Lambda code signing (Enforce)
├─ Chống đánh tráo container image ..................... Notation + AWS Signer / ECR managed signing + Kyverno/Ratify (ký digest, không ký tag)
└─ Pipeline đa account ................................. roleArn cross-account + KMS CMK cho artifact bucket (không aws/s3)
Đánh giá AI?
├─ Chấm hàng loạt, rẻ ................................. LLM-as-a-judge · chỉ số cơ học → programmatic · chủ quan, quyết định cuối → human
└─ Knowledge Base trả lời sai ......................... RAG evaluation (retrieve-only để tách lỗi truy xuất)
```

Nguồn: [5.2 Cây](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#cây-quyết-định) · [5.2 §5.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược) · [5.2 §5.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#53-elastic-beanstalk-chính-sách-triển-khai-và-bluegreen) · [5.2 §6.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#62-chọn-loại-đánh-giá)

## Cây 37 — IaC, secret và triển khai đa account

```text
IaC?
├─ Dev muốn ngôn ngữ lập trình, loop, unit test ........ CDK
├─ Template thuần, audit, StackSets .................... CloudFormation
├─ Serverless gọn, canary cho Lambda ................... SAM + DeploymentPreference
└─ Hạ tầng tạo bằng tay ................................ IaC generator + resource import
Ép chính sách?
├─ Chặn trước khi CloudFormation tạo ................... CloudFormation Hooks (WARN → FAIL) — không thấy tạo tay
├─ Phản hồi sớm cho dev CDK ............................ cdk-nag / Aspects (chỉ khi cdk synth)
├─ Chặn tạo ngoài CloudFormation, chặn Region/dịch vụ .. SCP/RCP, aws:CalledVia
├─ Phát hiện + tự sửa sau khi tạo ...................... Config rule + SSM Automation
└─ Bị sửa tay .......................................... drift detection → drift-aware change set (REVERT_DRIFT) / import
Secret trong template?
├─ rotation tự động / chia sẻ đa Region ................ Secrets Manager (dynamic reference)
├─ cấu hình, secret ít đổi, rẻ nhất ................... Parameter Store SecureString (không rotate)
├─ DB master password ít vận hành nhất ................ ManageMasterUserPassword
└─ không muốn mật khẩu ................................. IAM auth / role
Đa account/Region?
├─ baseline đồng nhất, account mới tự nhận ............ StackSets service-managed + auto-deployment (delegated admin; không vào management account)
├─ account ngoài Organizations / cả management account . StackSets self-managed
├─ ứng dụng cần test/approve từng môi trường .......... pipeline đa account (Task 5.2)
└─ người dùng cuối tự phục vụ .......................... Service Catalog
```

Nguồn: [5.1 Cây](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#cây-quyết-định) · [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store) · [5.1 §4.2](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#42-hai-mô-hình-quyền) · [5.1 §1.5](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#15-so-sánh-nhanh-khi-nào-chọn-gì)

---

## ✅ Cách dùng cây khi làm bài

1. Gạch ra mọi **qualifier** trong đề (xem [X2 — qualifier](X2-tu-khoa-de-thi.md#15-qualifier-ràng-buộc-quyết-định-đáp-án)): chúng chọn nhánh.
2. Đi cây từ gốc, loại phương án sai nhánh; còn 2 phương án thì so bằng [X3](X3-so-sanh-dich-vu.md).
3. Kiểm tra bẫy của chủ đề ở [X4](X4-bay-thuong-gap.md) trước khi chốt (đặc biệt: dịch vụ đã đóng khách mới/hết hỗ trợ, ngoại lệ SCP, giới hạn Region).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
