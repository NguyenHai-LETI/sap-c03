# ⚖️ X3 — So sánh dịch vụ hay bị nhầm

> Bảng so sánh song song cho các cặp/nhóm dịch vụ mà đề SAP-C03 hay đặt cạnh nhau làm phương án. Số liệu rút từ PHẦN I của file task (đã đối chiếu docs AWS khi viết file nguồn, tháng 12/2026); khi cần con số chính xác để tính toán, mở link nguồn. Cây quyết định: [X1](X1-cay-quyet-dinh.md) · Từ khoá: [X2](X2-tu-khoa-de-thi.md) · Bẫy: [X4](X4-bay-thuong-gap.md).
> Quay về [Tổng quan](../00-tong-quan-sap-c03.md)

## 📋 Mục lục

| Nhóm | Bảng |
|---|---|
| Mạng, hybrid, edge | [1 Nối VPC](#1-nối-vpc-peering-tgw-privatelink-vpc-lattice-cloud-wan) · [2 Service mesh](#2-service-connect-vpc-lattice-app-mesh) · [3 DX và VPN](#3-direct-connect-và-vpn) · [4 Route 53, GA, CloudFront](#4-route-53-global-accelerator-cloudfront) · [5 Kiểm soát traffic](#5-security-group-nacl-waf-network-firewall-gwlb) · [6 Cửa vào](#6-alb-nlb-gwlb-api-gateway-cloudfront) · [7 Edge functions](#7-cloudfront-functions-và-lambdaedge) · [8 Công cụ chuyển dữ liệu hybrid](#8-datasync-storage-gateway-transfer-family) |
| Compute, tích hợp | [9 Container](#9-ecs-fargate-eks-và-biến-thể) · [10 Messaging](#10-sqs-sns-eventbridge-kinesis-msk-mq) · [11 Workflow](#11-step-functions-standard-express-và-lambda-durable-functions) |
| Dữ liệu | [12 Database toàn cầu](#12-aurora-global-dynamodb-global-tables-aurora-dsql) · [13 HA relational](#13-rds-multi-az-read-replica-aurora) · [14 Truy vấn lake](#14-athena-redshift-spectrum-redshift-emr) · [15 Streaming](#15-kinesis-msk-firehose-flink) · [16 Cache](#16-elasticache-memorydb-dax) · [17 Chia sẻ dữ liệu](#17-các-cách-chia-sẻ-dữ-liệu) · [18 Storage](#18-s3-ebs-efs-fsx) · [19 S3 classes](#19-các-s3-storage-class) |
| Identity, mã hoá, governance | [20 Identity](#20-identity-center-iam-saml-cognito-roles-anywhere-oidc) · [21 Pod Identity và IRSA](#21-eks-pod-identity-và-irsa) · [22 Các lớp policy](#22-scp-rcp-declarative-boundary-session-vpce-policy) · [23 KMS, HSM, XKS](#23-kms-cloudhsm-xks) · [24 Chứng chỉ](#24-acm-private-ca-import) · [25 Secrets](#25-secrets-manager-và-parameter-store) · [26 Dịch vụ bảo mật](#26-config-security-hub-cspm-inspector-guardduty-security-lake) |
| Chi phí | [27 Cam kết mua](#27-savings-plans-ri-odcr-capacity-blocks) · [28 Công cụ chi phí](#28-tag-policy-scp-config-budgets-anomaly-detection) |
| Resilience, migration | [29 Chiến lược DR](#29-bốn-chiến-lược-dr) · [30 Chuyển lưu lượng](#30-route-53-global-accelerator-arc) · [31 Các cơ chế khoá](#31-object-lock-vault-lock-snapshot-lock-recycle-bin) · [32 Công cụ migration](#32-transform-mgn-dms-datasync-drs-và-công-cụ-discovery) |
| DevOps, observability | [33 IaC](#33-cloudformation-cdk-sam-stacksets-service-catalog) · [34 Chiến lược deploy](#34-chiến-lược-triển-khai) · [35 Quan sát](#35-cloudwatch-x-ray-adot-application-signals-container-insights) · [36 Gom log](#36-gom-log-và-quan-sát-đa-account) · [37 Scaling và phục hồi](#37-các-loại-scaling-và-cơ-chế-phục-hồi) |
| GenAI | [38 Bedrock](#38-bedrock-chế-độ-dung-lượng-profile-và-agent) · [39 SageMaker AI](#39-sagemaker-ai-inference) · [40 Vector store](#40-vector-store-cho-knowledge-bases) · [41 Guardrails và Evaluations](#41-guardrails-và-evaluations) |

---

# Mạng, hybrid, edge

## 1. Nối VPC: peering, TGW, PrivateLink, VPC Lattice, Cloud WAN

| Tiêu chí | VPC peering | Transit Gateway | PrivateLink | VPC Lattice | Cloud WAN |
|---|---|---|---|---|---|
| Mô hình | Điểm–điểm | Hub-and-spoke trong **một Region** (peering nối Region) | Consumer → **một** endpoint service | Mạng dịch vụ L7 | Mạng toàn cầu theo policy |
| Bắc cầu | **Không** | Có (route table) | Không | Theo service network | Có (segment) |
| CIDR chồng lấn | **Không được** | Không (trừ 1:1/private NAT) | **Được** | **Được** | Không |
| Hướng khởi tạo | Hai chiều | Hai chiều | **Một chiều** | Client → service | Hai chiều |
| Quy mô | Nhỏ (mesh bùng nổ) | Hàng nghìn VPC | Nhiều consumer | Lớn | Lớn, toàn cầu |
| Chi phí | Không phí tạo; tính data khác AZ/Region | Attachment-giờ + GB xử lý | Endpoint-giờ + GB | Service + request + GB | Attachment + GB + edge |
| Chọn khi | Vài VPC, băng thông cao, rẻ | Nhiều VPC, phân đoạn, hybrid, inspection | SaaS/dịch vụ riêng cho nhiều consumer, CIDR chồng | Microservice nhiều account, auth tập trung | Nhiều Region/on-prem, segmentation toàn cầu |

TGW vs Cloud WAN: TGW khi một vài Region, route table thủ công chấp nhận được hoặc cần tính năng TGW (multicast, Connect, 1:1 NAT); Cloud WAN khi nhiều Region, muốn policy toàn cầu, gán attachment theo tag, service insertion tự động. Nguồn: [1.4 §1.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#11-chọn-công-cụ-kết-nối-bảng-tổng) · [1.4 §1.5](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#15-aws-cloud-wan) · [3.2 §4.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#42-so-sánh-các-cách-nối-vpc) (chi phí).

## 2. Service Connect, VPC Lattice, App Mesh

| | ECS Service Connect | VPC Lattice | App Mesh |
|---|---|---|---|
| Phạm vi | Dịch vụ **ECS**, cùng namespace và Region (namespace chia sẻ qua RAM) | **Mọi compute** (EC2, ECS, EKS, Fargate, Lambda, ALB), nhiều VPC/account | ECS, EKS, EC2 (Envoy) |
| Cơ chế | Proxy sidecar do ECS quản | Lớp mạng ứng dụng, **không sidecar**; service network | Sidecar Envoy bạn cấu hình |
| Điểm nổi bật | Tên ngắn, retry, metrics, TLS | **Auth policy IAM (SigV4)**, CIDR chồng lấn, định tuyến path/header/weight | Routing trọng số, mTLS |
| Tình trạng | Khuyến nghị cho ECS | Khuyến nghị cho đa compute/đa account | **Hết hỗ trợ 30/09/2026** |

Nguồn: [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) · [1.1 §7.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào)

## 3. Direct Connect và VPN

| Tiêu chí | Site-to-Site VPN | Direct Connect | DX + VPN dự phòng | 2 DX 2 location (+ VPN tuỳ chọn) |
|---|---|---|---|---|
| Triển khai | Phút | Tuần | Tuần | Tuần |
| Băng thông | 1,25 Gbps/tunnel (large bandwidth tunnel 5 Gbps) | 1/10/100/400 Gbps | Như DX | Như DX |
| Ổn định | Phụ thuộc Internet | Cao | Cao khi DX sống | Cao nhất (99,99% với Maximum resiliency) |
| Mã hoá | Có (IPsec) | Không mặc định | VPN có; DX tuỳ chọn | Tuỳ chọn |
| Chi phí | Thấp | Port-hour + data transfer | Trung bình | Cao |

| Mã hoá trên DX | MACsec | IPsec VPN trên DX |
|---|---|---|
| Lớp | L2, hardware line-rate, cross-connect | L3, end-to-end hơn |
| Điều kiện | Dedicated 10/100/400G (static CAK, khoá 256-bit) | Dùng được với hosted connection (public VIF hoặc private IP VPN) |
| Lưu ý | Không end-to-end; mode `should_encrypt` có thể rơi về không mã hoá | Tunnel IPsec có trần băng thông (VPN thường 1,25 Gbps/tunnel) |

Lưu ý VIF: transit VIF → TGW (qua DX gateway); private VIF → VGW; hosted connection chỉ 1 VIF. Nguồn: [1.3 §1.8](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#18-so-sánh-các-lựa-chọn-kết-nối) · [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) · [1.3 §1.6](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#16-mã-hoá-lưu-lượng-trên-direct-connect) · [1.3 §1.4](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan)

## 4. Route 53, Global Accelerator, CloudFront

| Tiêu chí | Route 53 (latency/failover/geo…) | CloudFront | Global Accelerator |
|---|---|---|---|
| Lớp | DNS | HTTP/HTTPS CDN có cache | TCP/UDP (L4) anycast |
| Địa chỉ cố định | Không | Không | **2 IP tĩnh** |
| Failover | Phụ thuộc TTL/cache | Origin failover | **Nhanh**, không cache DNS |
| Cache | Không | **Có** | Không |
| Giao thức phi HTTP | Chọn Region thôi | Không | **Có** |
| Allowlist IP phía khách | Không phù hợp | Dải IP lớn, đổi | **Phù hợp** |
| Chi phí | Thấp | Request/GB | Phí giờ + DT-Premium |

Route 53 policy nhanh: weighted (canary/migrate), latency (hiệu năng, không phải pháp lý), failover (active-passive), **geolocation** (pháp lý, cần default record), geoproximity (bias dịch traffic), multivalue (tới 8 bản ghi healthy, không thay LB). Nguồn: [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) · [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga)

## 5. Security group, NACL, WAF, Network Firewall, GWLB

| | Security group | NACL | AWS WAF | Network Firewall | Gateway Load Balancer |
|---|---|---|---|---|---|
| Trạng thái/phạm vi | Stateful, gắn ENI | **Stateless**, cấp subnet | L7 trên ALB/CloudFront/API GW REST/AppSync/Cognito/App Runner/Verified Access (không NLB) | Stateful/stateless, domain list SNI, IPS; native TGW attachment | Chèn appliance bên thứ ba (GENEVE) |
| Deny | **Không có Deny** | **Có** (chặn IP cụ thể) | Có (rule) | Có | Do appliance |
| Dùng khi | Allow theo SG/port | Chặn IP, tầng phụ | SQLi/XSS/rate limit | Lọc tên miền outbound, inspection tập trung | Firewall vendor, scale trong suốt |

Inspection VPC qua TGW cần **appliance mode**. Nguồn: [1.4 §3.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#31-security-group-và-network-acl) · [1.4 §3.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [1.4 §3.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb) · [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng)

## 6. ALB, NLB, GWLB, API Gateway, CloudFront

| | ALB | NLB | GWLB | API GW REST | API GW HTTP | CloudFront |
|---|---|---|---|---|---|---|
| Lớp | L7 | L4 | L3 | L7 API | L7 tối giản | Biên |
| Điểm mạnh | Path/host routing, target Lambda/IP, OIDC/Cognito auth, mTLS, weighted TG, WAF | IP tĩnh/EIP mỗi AZ, PrivateLink, TCP/UDP/TLS, bảo toàn client IP | Appliance bảo mật | Usage plan, API key, throttle theo client, validation, cache, WAF | Rẻ, nhanh, JWT authorizer | Cache, TLS gần người dùng, edge functions |
| Lưu ý | IP không cố định; cross-zone mặc định bật | Cross-zone mặc định tắt (bật có phí inter-AZ) | | Timeout tích hợp 29 giây (Regional/private có thể xin nâng); payload 10 MB | Không usage plan/cache/WAF trực tiếp | Lớp ngoài cùng |

Nguồn: [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng)

## 7. CloudFront Functions và Lambda@Edge

| Tiêu chí | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Sự kiện | Viewer request/response | Viewer + **origin** request/response |
| Body request | **Không** | Có (Include Body) |
| Mạng | Mặc định không; tối đa 1 call tới origin cấu hình sẵn | **Có** (S3, DynamoDB, API ngoài) |
| Giới hạn | 10 KB mã, 2 MB bộ nhớ, sub-ms | Gói 50 MB; origin events tới 30 giây |
| Quy mô/chi phí | Hàng triệu rps, rẻ nhất | Theo quota Lambda mỗi Region |
| Phù hợp | Rewrite, redirect, header, cache key, JWT đơn giản, A/B theo cookie | Xác thực gọi dịch vụ ngoài, chọn origin động, body, resize ảnh |
| Triển khai | KeyValueStore để đổi cấu hình không deploy lại | Tạo ở **us-east-1**, dùng số version |

Nguồn: [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh)

## 8. DataSync, Storage Gateway, Transfer Family

| | DataSync | Storage Gateway | Transfer Family |
|---|---|---|---|
| Vai trò | Sao chép **có lịch, có kiểm tra toàn vẹn**, một lần/định kỳ | **Cầu nối hybrid liên tục**, cache cục bộ | Máy chủ giao thức managed (SFTP/FTPS/FTP/AS2) |
| Đầu vào | NFS, SMB, HDFS, object storage, cloud khác | NFS/SMB (File), iSCSI (Volume, Tape) | Client của đối tác |
| Đích | S3, EFS, FSx | S3, EBS snapshot, Glacier | S3, EFS |
| Chọn khi | Migrate chục TB–PB, đồng bộ định kỳ, throttle | Ứng dụng tại chỗ vẫn dùng NFS/SMB/iSCSI, cần cache | Thay SFTP server; IP cố định qua VPC endpoint + EIP |

Chuyển database liên tục → DMS ([bảng 32](#32-transform-mgn-dms-datasync-drs-và-công-cụ-discovery)). Nguồn: [1.3 §2.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#21-bốn-công-cụ-bốn-vai-trò) · [1.3 §2.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án)

---

# Compute, tích hợp

## 9. ECS, Fargate, EKS và biến thể

| Dịch vụ | Bản chất | Chọn khi |
|---|---|---|
| ECS + Fargate | Mỗi task một micro-VM, không quản node | Mặc định microservice, ít vận hành nhất |
| ECS trên EC2 | Bạn quản instance (ASG + capacity provider) | GPU, daemon trên host, tối ưu chi phí ổn định |
| ECS Managed Instances | EC2 do AWS quản | Linh hoạt instance/GPU, không tự quản máy |
| EKS | Kubernetes managed control plane | Cần API/hệ sinh thái K8s, đa cloud/hybrid |
| EKS Auto Mode | AWS quản cả data plane (Karpenter, networking, storage) | EKS nhưng giảm vận hành node |
| EKS trên Fargate | Pod trên Fargate profile | Pod độc lập; không DaemonSet, không GPU |

Task role (quyền của ứng dụng) khác task execution role (kéo image ECR, ghi log, lấy secret). Nguồn: [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) · [1.1 §6.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks)

## 10. SQS, SNS, EventBridge, Kinesis, MSK, MQ

| Nhu cầu | Chọn | Không chọn khi |
|---|---|---|
| Buffer đỉnh tải, tách producer/consumer | SQS standard (at-least-once, thứ tự best-effort) | Cần thứ tự nghiêm ngặt |
| Thứ tự theo khoá + không trùng | SQS FIFO (message group, dedup 5 phút, 300 TPS/API/partition; high throughput mode cao hơn) | Throughput cực lớn một khoá |
| Một sự kiện tới nhiều consumer, lọc đơn giản | SNS (+ SQS) | Định tuyến theo nội dung phức tạp, SaaS |
| Định tuyến theo nội dung, SaaS/AWS, cross-account, archive/replay | EventBridge | Cần thứ tự (bus default/Classic không bảo đảm; Custom Event Bus mới có subscriber FIFO) hoặc throughput rất cao một luồng |
| Luồng liên tục, nhiều consumer đọc lại, thứ tự theo shard | Kinesis Data Streams | Chỉ cần queue đơn giản |
| Kafka API/ecosystem | MSK | Muốn serverless đơn giản (Kinesis) |
| JMS/AMQP/MQTT giữ nguyên code | Amazon MQ | Dự án mới không ràng buộc giao thức |

SQS: visibility timeout mặc định 30 giây (tối đa 12 giờ), retention mặc định 4 ngày (tối đa 14), message 1 MiB. Nguồn: [1.1 §1.7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#17-chọn-dịch-vụ-messaging) · [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) · [1.3 §3.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#33-chọn-brokerqueue)

## 11. Step Functions Standard, Express và Lambda durable functions

| Tiêu chí | SF Standard | SF Express | Lambda durable functions |
|---|---|---|---|
| Thời gian tối đa | **1 năm** | **5 phút** | Tới 1 năm (`ExecutionTimeout` tối đa 366 ngày) |
| Ngữ nghĩa | Exactly-once | At-least-once (async) / at-most-once (sync) | Checkpoint + replay (code deterministic ngoài step) |
| Lịch sử/quota | 25.000 event/execution | Phải bật CloudWatch Logs | 30.000 durable operation, 100 MB checkpoint/execution |
| Tính phí | Theo state transition (chờ không tốn) | Request + duration × bộ nhớ | Lambda; không tính compute lúc wait |
| `.sync`, callback, Distributed Map | Có | Không | Wait/callback bằng SDK |
| Mô hình | Đồ thị ASL, trực quan, 220+ dịch vụ SDK | Như Standard (ngắn) | Code (Python, TS, Java, ...) trong Lambda |
| Chọn khi | Dài, audit, **không idempotent** (thanh toán), human approval | Cao tần, ngắn, idempotent | Logic gắn chặt code Lambda, workflow AI, đội muốn code thay ASL |
| Lưu ý | Chia execution khi gần 25.000 event | Không dùng cho thanh toán | Không gọi cross-account; không thay SF cho điều phối đa dịch vụ |

Chi phí ví dụ (1M execution × 10 state × 2 giây): Standard ≈ $250, Express ≈ $3 — nhưng Express có thể đắt hơn với thực thi dài, bộ nhớ lớn. Nguồn: [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) · [1.1 §4.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#43-lambda-durable-functions-mới) · [3.1 §2.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa)

---

# Dữ liệu

## 12. Aurora Global, DynamoDB global tables, Aurora DSQL

| | Aurora Global Database | DynamoDB MREC | DynamoDB MRSC | Aurora DSQL |
|---|---|---|---|---|
| Mô hình | SQL, 1 primary + tới 10 secondary Region (docs hiện hành) | Key-value, đa Region ghi | Key-value, đa Region ghi | SQL (PostgreSQL-compatible), serverless, active-active |
| Replication | Tầng storage, bất đồng bộ (thường < 1 giây) | Bất đồng bộ, **last-writer-wins** | **Đồng bộ** trước khi trả thành công | Đồng bộ đa Region (+ witness) |
| RPO | **Giây** (không phải 0); switchover có kế hoạch = 0 | Giây | **0** | Nhất quán mạnh |
| Đọc | Reader secondary cục bộ | Strong chỉ ở Region ghi | **Strong ở mọi replica** | Nhất quán mạnh |
| Ghi | Một primary (write forwarding từ secondary) | Mọi replica | Mọi replica (độ trễ cao hơn) | Mọi Region |
| Giới hạn đáng nhớ | Không Backtrack | Transactions chỉ đảm bảo trong Region ghi | Đúng 3 Region (hoặc 2 + witness); không TTL/LSI/transactions | Optimistic concurrency (retry); không đủ mọi tính năng PostgreSQL |
| Chọn khi | DR/đọc toàn cầu, RPO giây RTO phút | Latency ghi thấp, chấp nhận xung đột | RPO 0 + strong read | Ứng dụng SQL mới, active-active mạnh |

| | Switchover | Failover (managed) |
|---|---|---|
| Khi dùng | Xoay Region có kế hoạch, mọi thứ khoẻ | Sự cố Region |
| Dữ liệu | Đồng bộ trước → RPO = 0 | Không chờ → RPO > 0 |

Nguồn: [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) · [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) · [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn)

## 13. RDS Multi-AZ, read replica, Aurora

| Cơ chế | Mục đích | Replication | Đọc từ standby? | Failover |
|---|---|---|---|---|
| RDS Multi-AZ (instance) | HA trong Region | Đồng bộ | **Không** | Tự động |
| RDS Multi-AZ DB cluster | HA + đọc, độ trễ ghi thấp hơn | Bán đồng bộ, 2 reader | **Có** | Tự động |
| RDS read replica | Scale đọc, báo cáo | Bất đồng bộ | Có (là replica) | **Promote thủ công** |
| Aurora (replica + storage chung) | HA + scale đọc | Storage 6 bản/3 AZ | Có (reader endpoint) | Tự động, nhanh |
| RDS Proxy | Gộp kết nối (Lambda), rút ngắn failover | n/a | n/a | n/a |

Nguồn: [1.5 §4.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#41-bậc-thang-hascale-cho-database-quan-hệ)

## 14. Athena, Redshift Spectrum, Redshift, EMR

| Tiêu chí | Athena | Redshift Spectrum | Redshift (bảng nội bộ) | EMR |
|---|---|---|---|---|
| Hạ tầng | Serverless | Cần cluster/workgroup Redshift | Cluster hoặc Serverless | Cluster (EC2/EKS) hoặc **EMR Serverless** |
| Dữ liệu | S3 (+ federated) | S3 external + bảng Redshift | Managed storage (RA3) | S3/HDFS |
| Giá | Theo TB quét | Theo TB quét + chi phí Redshift | RPU/node | Theo instance (Spot được) |
| Phù hợp | Ad hoc, thưa, log | Join nóng (Redshift) với lạnh (S3) | BI đồng thời cao, SLA hiệu năng | Spark/Hadoop, framework đặc thù |
| Ghi dòng | Iceberg MERGE | Chủ yếu đọc | Có | Tuỳ engine |

Nguồn: [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) · [1.5 §2.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#23-batch-và-xử-lý-lớn)

## 15. Kinesis, MSK, Firehose, Flink

| | Kinesis Data Streams | MSK | Data Firehose | Managed Service for Apache Flink |
|---|---|---|---|---|
| Vai trò | Luồng có thứ tự theo shard, replay (tới 365 ngày) | Kafka API | Giao nhận managed vào S3/Iceberg/Redshift/OpenSearch | Xử lý stateful, cửa sổ, join luồng |
| Co giãn | On-demand (≈ 2× đỉnh 30 ngày) | MSK Serverless (chỉ IAM auth, không ACL) | Tự động | Serverless Flink |
| Chọn khi | Không cần Kafka | Giữ ứng dụng Kafka, không đổi code | Không cần code consumer | Aggregation theo cửa sổ |

Nguồn: [1.5 §2.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#21-bản-đồ-lựa-chọn) · [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming)

## 16. ElastiCache, MemoryDB, DAX

| | ElastiCache | MemoryDB | DAX |
|---|---|---|---|
| Vai trò | **Cache** phía trước DB khác | **Database chính** bền | Cache **chỉ DynamoDB** |
| Độ bền | Replica bất đồng bộ, có thể mất ghi gần nhất | Transaction log Multi-AZ | Nguồn ở DynamoDB |
| Đổi code | Tự cài logic cache | Dùng như Valkey/Redis DB | Chỉ đổi client |
| Lưu ý | Memcached: không replication; chỉ bản Serverless có snapshot | | Chỉ eventually consistent read; ghi qua global tables bỏ qua DAX |

Nguồn: [1.5 §6.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax)

## 17. Các cách chia sẻ dữ liệu

| Cách | Copy? | Quyền mịn | Dùng khi |
|---|---|---|---|
| Lake Formation + RAM (LF-Tags) | Không | Cột/hàng/ô | Data mesh nhiều account trong tổ chức |
| Bucket policy / Access Points / Access Grants | Không | Object/prefix | File thô, không cần catalog |
| Glue Catalog resource policy | Không | Catalog/bảng (IAM) | Đơn giản, không cần quyền cột |
| Redshift data sharing | Không | Schema/bảng/view | Giữa cluster/workgroup Redshift |
| AWS Data Exchange | Có | Theo gói | Mua/bán dữ liệu thương mại |
| S3 replication / DataSync | Có | — | Cần bản sao vật lý (DR, chủ quyền) |
| Clean Rooms | **Không (đọc tại chỗ)** | Analysis rule, differential privacy | Đối tác không tin nhau |

Nguồn: [1.5 §7.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh)

## 18. S3, EBS, EFS, FSx

| Nhu cầu | Chọn | Lý do |
|---|---|---|
| Object, data lake, backup | S3 | Bền, co giãn vô hạn |
| Block cho một EC2 | EBS (mặc định một AZ; gp3/io2 có Multi-AZ volume) | Độ trễ thấp |
| File POSIX/NFS nhiều instance, nhiều AZ | EFS | Co giãn tự động |
| SMB + AD | FSx for Windows File Server | Kerberos/AD, DFS |
| HPC/ML throughput cao | FSx for Lustre | Song song, nối S3 |
| NFS+SMB+iSCSI, NetApp | FSx for NetApp ONTAP | ONTAP đầy đủ |
| NFS độ trễ thấp, clone/snapshot nhanh | FSx for OpenZFS | Clone tức thời |
| Độ trễ cực thấp tạm thời | Instance store | NVMe cục bộ, mất khi dừng |

| EBS | gp3 | gp2 | io2 Block Express | st1/sc1 |
|---|---|---|---|---|
| IOPS tối đa | 80.000 | 16.000 | 256.000 | 500/250 |
| Nền | 3.000 IOPS + 125 MiB/s miễn phí | 3 IOPS/GiB | Cấp phát riêng | Theo dung lượng |
| Đặc biệt | Đổi từ gp2 không dừng (Elastic Volumes) | Cũ | 99,999% độ bền, **Multi-Attach** | HDD, không boot |

Nguồn: [1.5 §5.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ) · [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành)

## 19. Các S3 storage class

| Class | Thời gian tối thiểu | Phí truy xuất | Độ trễ byte đầu | Khi dùng |
|---|---|---|---|---|
| Standard | Không | Không | ms | Dữ liệu nóng |
| Intelligent-Tiering | Không | Không | ms (3 tier đầu) | Mẫu truy cập không rõ; object < 128 KB không tự chuyển tier |
| Express One Zone | 1 giờ | Theo GB | một chữ số ms | Request nhiều, cùng AZ với compute |
| Standard-IA | 30 ngày | Theo GB | ms | Ít truy cập, cần ms, đa AZ |
| One Zone-IA | 30 ngày | Theo GB | ms | Tái tạo được, một AZ |
| Glacier Instant Retrieval | 90 ngày | Theo GB | ms | ~1 lần/quý, cần ms |
| Glacier Flexible Retrieval | 90 ngày | Theo GB | Phút–giờ | Archive truy xuất không gấp |
| Glacier Deep Archive | 180 ngày | Theo GB | Giờ | Archive dài hạn, rẻ nhất |

Càng lạnh: lưu rẻ hơn, truy xuất đắt hơn, thời gian tối thiểu dài hơn. Nguồn: [3.4 §1.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#11-các-storage-class-của-s3-thời-gian-lưu-tối-thiểu-và-phí-truy-xuất-theo-trang-storage-classes) · [3.4 §1.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#12-s3-intelligent-tiering-int)

---

# Identity, mã hoá, governance

## 20. Identity Center, IAM SAML, Cognito, Roles Anywhere, OIDC

| Tình huống | Chọn | Ghi chú |
|---|---|---|
| Nhân viên, nhiều account, SSO | **IAM Identity Center** (SAML + SCIM) | Audit theo người; SCIM token hết hạn 1 năm |
| Một account, IdP SAML cũ | IAM SAML IdP | Không SCIM, không access portal |
| AD on-prem, không replicate | Identity Center + AD Connector (hoặc Managed AD + trust) | |
| Khách hàng của app | **Cognito user pool** | Trả JWT (không trả credentials AWS) |
| App gọi thẳng S3/DynamoDB | + **Cognito identity pool** | Đổi token lấy STS credentials; không xác thực |
| Máy gọi máy | User pool + client credentials | resource server + scope |
| Workload on-prem có PKI | **IAM Roles Anywhere** | X.509 → STS; chỉ CRL |
| CI/CD (GitHub...) | OIDC IdP + role | Giới hạn `sub` |
| Máy on-prem quản bằng SSM | SSM hybrid activation | Không thay Roles Anywhere cho API khác |
| Nội bộ, không VPN, device posture | Verified Access | Zero trust theo request |

Nguồn: [2.1 §1.1](../D2-bao-mat-governance/2.1-identity-federation.md#11-ba-cách-đưa-nhân-viên-vào-aws--chọn-thế-nào) · [2.1 §1.6](../D2-bao-mat-governance/2.1-identity-federation.md#16-so-sánh-nhanh-ai-dùng-cái-nào) · [2.1 §2.1](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) · [2.1 §5.2](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

## 21. EKS Pod Identity và IRSA

| Thuộc tính | Pod Identity | IRSA |
|---|---|---|
| Cơ chế | Agent DaemonSet + association; EKS Auth assume role | OIDC provider mỗi cluster, `AssumeRoleWithWebIdentity` |
| Trust policy | Một principal `pods.eks.amazonaws.com` cho mọi cluster | Thêm OIDC issuer từng cluster |
| Giới hạn | Không dính trần 100 OIDC provider | Mặc định 100 OIDC provider/account |
| Session tag (ABAC) | **Có** (cluster, namespace, service account) | Không |
| Môi trường | Chỉ EKS, node Linux EC2 | EKS, **Fargate**, EKS Anywhere, Outposts, K8s tự quản |
| Cross-account | Role cùng account cluster; `targetRoleArn` (role chaining) | Qua trust/OIDC provider ở account kia |

Nguồn: [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa)

## 22. SCP, RCP, declarative, boundary, session, VPCE policy

| Cơ chế | Giới hạn ai/cái gì | Cấp quyền? | Ảnh hưởng management account? | Dùng khi |
|---|---|---|---|---|
| **SCP** | Trần quyền **IAM principal** trong member account (kể cả root của member) | Không | **Không** | Chặn hành vi principal (Region, dịch vụ) |
| **RCP** | Trần quyền **tài nguyên** trong member account, mọi principal kể cả ngoài org | Không | **Không** | Data perimeter, chặn truy cập ngoài org |
| **Declarative policy** | Ép cấu hình dịch vụ ở control plane (EC2/VPC/EBS, Bedrock policy...) | n/a | Có | Ép cấu hình cả khi có API mới |
| **Permissions boundary** | Trần của một user/role | Không | n/a | Uỷ quyền tạo role an toàn |
| **Session policy** | Hạ quyền một phiên | Không | n/a | Phiên hẹp hơn role |
| **VPC endpoint policy** | Lọc truy cập qua endpoint | Không (mặc định cho tất cả, cần thu hẹp) | n/a | Network perimeter |
| **Tag policy** | Chuẩn hoá key/giá trị tag | Không | Có | Không bắt buộc "phải có tag" |
| **Resource-based policy** | Gắn trên tài nguyên | Có | n/a | Cross-account giữ danh tính |

Hạn mức: SCP ≤ 10 policy gắn trực tiếp, mỗi policy ≤ 10.240 ký tự; RCP ≤ 5 policy, ≤ 5.120 ký tự. Nguồn: [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) · [2.1 §3.4](../D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) · [2.1 §4.3](../D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

## 23. KMS, CloudHSM, XKS

| Tiêu chí | AWS KMS | CloudHSM | XKS |
|---|---|---|---|
| Mô hình | Multi-tenant managed | Single-tenant, bạn quản user/khoá | Khoá ngoài AWS |
| Tích hợp dịch vụ AWS | Rất rộng | Trực tiếp SDK; qua custom key store | Qua KMS (chỉ symmetric 256-bit AES) |
| Vận hành | Gần như không | Cluster ≥ 2 HSM ≥ 2 AZ, quản user (ngoài IAM) | Proxy + HSM ngoài, bạn chịu SLA (RTT ≤ 35 ms khuyến nghị) |
| Chọn khi | Mặc định | Dedicated HSM, FIPS 140-2/3 L3, PKCS#11/JCE/CNG | "Khoá không bao giờ ở AWS" |

| Loại khoá | Ai quản | Rotation | Cross-account |
|---|---|---|---|
| AWS owned | AWS | AWS quyết | Không |
| AWS managed (`aws/s3`...) | KMS trong account | Tự động ~1 năm, không tắt | **Không** |
| Customer managed key | Bạn | Tự động / on-demand / thủ công (asymmetric, HMAC: thủ công) | Có (key policy + IAM, dùng key ARN) |
| Imported (`EXTERNAL`) | Bạn | On-demand (không tự động) | Như CMK |
| Multi-Region key | Bạn | Như CMK | Các key riêng từng Region (policy/alias riêng) |

Nguồn: [2.2 §3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) · [2.2 §1.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#11-các-loại-khoá-và-nơi-sinh-key-material) · [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store)

## 24. ACM, Private CA, import

| | ACM public | ACM exportable public | Private CA | Cert import |
|---|---|---|---|---|
| Dùng cho | ELB, CloudFront, API GW | EC2/on-prem | Cert nội bộ, mTLS, số lượng lớn | Cert mua ngoài/CA công ty |
| Gia hạn | **Tự động** (DNS validation) | — (xem nguồn) | Short-lived ≤ 7 ngày (mode cố định lúc tạo) | **Không tự gia hạn** |
| Lưu ý | CloudFront cần **us-east-1**; cert thường không gắn EC2 | Export được | Cert `IssueCertificate` không tự gia hạn qua ACM | Tự thay trước hạn |

Nguồn: [2.2 §2.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) · [2.2 §2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca)

## 25. Secrets Manager và Parameter Store

| Tiêu chí | Secrets Manager | Parameter Store |
|---|---|---|
| Rotation tự động | **Có** (Lambda; mẫu RDS/Aurora...) | **Không** |
| Chi phí | Theo secret + API | Standard miễn phí |
| Đa Region | Replicate secret | Không tích hợp |
| Cross-account | Resource policy + CMK | Advanced qua RAM |
| Dùng cho | Credential DB, token cần rotate | Cấu hình, AMI ID, secret ít đổi |

Nguồn: [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store)

## 26. Config, Security Hub CSPM, Inspector, GuardDuty, Security Lake

| | Làm gì | Sửa/ngăn? | Triển khai đa account |
|---|---|---|---|
| **Config** | Cấu hình tài nguyên đúng rule không; lịch sử | Phát hiện + remediation SSM; proactive mode chỉ đánh giá | Org rule/conformance pack; aggregator chỉ đọc |
| **Security Hub CSPM** | Gom finding (ASFF), chuẩn CIS/PCI/FSBP, điểm | Phát hiện (cần Config) | Delegated admin, cross-Region aggregation (copy finding) |
| **Inspector** | CVE, phơi nhiễm, risk score (EC2, ECR, Lambda) | **Chỉ báo** | Delegated admin |
| **GuardDuty** | Phát hiện đe doạ (CloudTrail, flow logs, DNS, protection plans) | Chỉ báo | Delegated admin + auto-enable, mọi Region |
| **Patch Manager** | Quét và **cài** bản vá | Cài | Quick Setup patch policy |
| **Security Lake** | Data lake bảo mật OCSF/Parquet, subscriber | n/a | Delegated admin, rollup Region |
| **Control Tower detective control** | Chính là Config rule do CT quản | Phát hiện | Bật theo OU |

Nguồn: [2.3 §6.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#64-config-vs-security-hub-cspm-vs-control-tower-detective-controls) · [2.3 §7.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config) · [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake)

---

# Chi phí

## 27. Savings Plans, RI, ODCR, Capacity Blocks

| Cơ chế | Phạm vi | Linh hoạt | Giữ chỗ công suất? | Ghi chú |
|---|---|---|---|---|
| **Compute SP** | EC2 mọi family/Region, Fargate, Lambda | Cao nhất | **Không** | Khi sắp đổi family/Region/Graviton/Fargate |
| **EC2 Instance SP** | Một family trong một Region | Trung bình | Không | Giảm sâu nhất cho EC2 |
| **SageMaker AI SP** | Mọi instance SageMaker AI | Cao | Không | Tới 64% |
| **Database SP** (12/2025) | Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, ... | Rất cao | Không | Chỉ 1 năm no upfront, tới 35%; không cộng dồn RI cho cùng workload |
| **Standard RI** | Instance cụ thể, regional hoặc zonal | Modify | **Chỉ zonal RI** | Không tự gia hạn; zonal khớp theo AZ ID |
| **Convertible RI** | Như trên, nông hơn | Exchange | Như Standard (chỉ khi zonal) | |
| **ODCR** | Một AZ, instance type + platform | Tạo/huỷ bất cứ lúc | **Có** | Tính On-Demand dù không dùng; kết hợp SP/regional RI để có giá thấp |
| **Capacity Blocks for ML** | GPU/accelerator, tới 8 tuần trước, ≤ 64 instance/block | Không huỷ | Có (ngày bắt đầu tương lai) | Trả trước; SP/RI không áp dụng |
| **Spot** | EC2 dư | Bị thu hồi (báo 2 phút) | Không | Cần checkpoint, chịu ngắt |

Thứ tự áp dụng: RI → EC2 Instance SP → Compute SP; commitment giờ nào dùng hết giờ đó. Nguồn: [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) · [3.1 §1.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#13-reserved-instances--những-điểm-còn-ra-đề) · [3.1 §1.4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#14-capacity-based-odcr-capacity-blocks-và-provisioned-capacity) · [3.1 §1.5](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt)

## 28. Tag policy, SCP, Config, Budgets, Anomaly Detection

| Mục tiêu | Công cụ | Lưu ý |
|---|---|---|
| Chuẩn hoá giá trị tag | Tag policy | **Không** bắt buộc có tag |
| **Bắt buộc** tag lúc tạo | SCP `aws:RequestTag`/`Null` + IaC hooks | Chỉ với API hỗ trợ tag-on-create |
| Phát hiện + sửa | Config required-tags + SSM | Detective |
| Báo cáo theo tag | Activate cost allocation tag (management account) | Tới 24 giờ; backfill 12 tháng |
| Phân tích nhanh | Cost Explorer | Làm mới ≥ 24 giờ |
| Line item/SQL | Data Exports CUR 2.0 + Athena | Schema cố định |
| Ngân sách biết trước + hành động | AWS Budgets (actions) | Action chỉ trong account đặt budget |
| Bất thường chưa biết | Cost Anomaly Detection | ML + root cause, có thể trễ tới 24 giờ |
| Chi phí dùng chung | Cost Categories split charge / split cost allocation data | Cost Categories áp từ đầu tháng hiện tại |

Nguồn: [3.3 §3.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát) · [3.3 §5.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#53-budgets-vs-anomaly-detection-vs-các-công-cụ-khác) · [3.3 §4.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories)

---

# Resilience và migration

## 29. Bốn chiến lược DR

| Chiến lược | RPO | RTO | Chi phí | Ở Region DR khi bình thường |
|---|---|---|---|---|
| Backup and restore | Giờ | Giờ đến > 24 giờ | $ | Chỉ bản sao dữ liệu |
| Pilot light | Phút | 10 phút–vài giờ | $$ | DB replica chạy; app tắt (ASG capacity 0) |
| Warm standby | Giây–phút | Phút | $$$ | Stack thu nhỏ, nhận được traffic sau scale up |
| Multi-site active/active | ≈ 0 | ≈ 0 | $$$$ | Stack đủ capacity, cả hai phục vụ |

Số liệu là khoảng định hướng, không phải cam kết. Quy tắc: "có thể phục vụ ngay" = warm standby; "cần bật tầng ứng dụng" = pilot light. Elastic Disaster Recovery: server (không dành cho RDS/Aurora), RPO giây, RTO phút, drill không gián đoạn, failback. Nguồn: [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) · [4.2 §1.4](../D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo) · [4.2 §2.4](../D4-resilience-migration/4.2-disaster-recovery.md#24-so-sánh-drs-với-các-lựa-chọn-gần-giống)

## 30. Route 53, Global Accelerator, ARC

| | Route 53 failover | Global Accelerator | ARC routing control | ARC Region switch | ARC zonal shift/autoshift |
|---|---|---|---|---|---|
| Cơ chế | DNS + health check | Anycast IP + health check | Công tắc on/off qua cluster 5 Region, nối health check Route 53 | Plan (workflow → step → execution block), thủ công hoặc theo alarm | Dời traffic khỏi một AZ |
| Phụ thuộc DNS cache | **Có** | **Không** | Có (qua Route 53) | Tuỳ bước | Không |
| Dựa control plane khi thảm hoạ? | Sửa bản ghi tay = control plane | Không | **Data plane** | Data plane mỗi Region | n/a |
| Dùng khi | Rẻ, chấp nhận TTL | IP tĩnh, TCP/UDP, failover nhanh | Kiểm soát thủ công an toàn + safety rules | Điều phối nhiều dịch vụ/account | Một AZ suy giảm (ALB, NLB, ASG, EKS) |

Readiness check đóng khách mới từ 30/04/2026 (thay bằng Region switch). Nguồn: [4.2 §4.2](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover) · [4.2 §4.3](../D4-resilience-migration/4.2-disaster-recovery.md#43-aws-global-accelerator) · [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) · [4.2 §4.5](../D4-resilience-migration/4.2-disaster-recovery.md#45-arc-region-switch)

## 31. Object Lock, Vault Lock, snapshot lock, Recycle Bin

| | S3 Object Lock | AWS Backup Vault Lock | EBS snapshot lock | Recycle Bin |
|---|---|---|---|---|
| Bảo vệ | Từng phiên bản object | Cả vault | Từng snapshot | Cho **khôi phục** sau xoá (không ngăn xoá) |
| Chế độ | Governance, Compliance, + legal hold, variable retention | Governance, Compliance (grace time) | Governance, Compliance (cooling-off) | Retention rule (có thể khoá rule) |
| Compliance mode | Không ai kể cả root (chỉ đóng account) | Sau grace: không ai kể cả AWS | Sau cooling-off: không mở khoá | n/a |
| Điều kiện | Bucket **bật versioning** | Recovery point do AWS Backup quản | Snapshot không ở Recycle Bin | Theo Region/tag |
| Khi dùng | Dữ liệu object tuân thủ (SEC 17a-4, FINRA) | Backup bất biến mọi dịch vụ | Snapshot ngoài AWS Backup | Xoá nhầm |

Replication (CRR, global tables, Aurora Global) **không phải backup**. Nguồn: [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) · [4.3 §1.4](../D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic)

## 32. Transform MGN, DMS, DataSync, DRS và công cụ discovery

| Công cụ | Dùng cho | Không dùng cho |
|---|---|---|
| **AWS Transform MGN** | Rehost server/VM (replication block liên tục, cutover phút); di cư một lần | Đổi engine DB; giảm vận hành |
| **DMS (+ SCT/Schema Conversion)** | Database: full load + CDC; heterogeneous cần Schema Conversion (DMS không chuyển stored procedure/trigger) | Server nguyên khối |
| **DataSync** | File/object có lịch, verify, throttle | Truy cập liên tục (Storage Gateway) |
| **Transfer Family** | SFTP/FTPS/AS2 đối tác | Migration lớn |
| **Elastic Disaster Recovery** | DR liên tục server (RPO giây) | Di cư một lần; DB managed |
| **Amazon EVS** | Relocate VMware giữ vSphere/NSX | Rehost sang EC2 bản địa |

| Discovery/assessment | Trả lời | Lưu ý |
|---|---|---|
| Migration Evaluator | Business case/TCO | Collector là một Windows VM, không agent trên nguồn |
| Discovery Agent (ADS) | Dependency, tiến trình, server vật lý | ADS đóng khách mới 07/11/2025, dừng 31/03/2027 |
| Agentless Collector | VM VMware qua vCenter | Không thấy tiến trình |
| AWS Transform | Discovery + wave planning (khuyến nghị dự án mới) | |
| DMS Fleet Advisor | Kiểm kê DB | Đã ngừng hỗ trợ (20/05/2026) |

Nguồn: [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) · [4.1 §2.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi) · [4.1 §3.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#32-homogeneous-và-heterogeneous) · [4.2 §2.4](../D4-resilience-migration/4.2-disaster-recovery.md#24-so-sánh-drs-với-các-lựa-chọn-gần-giống)

---

# DevOps và observability

## 33. CloudFormation, CDK, SAM, StackSets, Service Catalog

| Nhu cầu | Chọn | Vì sao |
|---|---|---|
| Template thuần, audit, StackSets | CloudFormation YAML | Mọi công cụ governance hiểu |
| Hạ tầng phức tạp, loop, unit test | CDK | Ngôn ngữ lập trình, L2/L3 |
| Serverless gọn, canary Lambda | SAM | `DeploymentPreference` |
| Tự phục vụ sản phẩm đã duyệt | Service Catalog | Portfolio, launch constraint |
| Hạ tầng tạo tay | IaC generator + import | Không tạo lại |

| StackSets | Self-managed | Service-managed |
|---|---|---|
| Role | Tự tạo admin + execution role từng account | Trusted access với Organizations, không cần role thủ công |
| Đích | Danh sách account ID | OU/toàn org |
| Auto-deployment | **Không** | **Có** |
| Account ngoài Organizations | Có | Không |
| Management account làm đích | Có (nếu tạo role) | **Không** |
| Delegated admin | n/a | Có (`CallAs=DELEGATED_ADMIN`) |

| Ép chính sách | Thời điểm | Phạm vi |
|---|---|---|
| CloudFormation Hooks | **Trước** khi tạo | Thao tác CloudFormation/Cloud Control API (không thấy tạo tay) |
| cdk-nag/Aspects | Lúc `cdk synth` | Chỉ app CDK có gắn Aspect |
| SCP/RCP | Gọi API | Toàn org (kể cả tạo tay) |
| Config rule | Sau khi tạo (proactive mode chỉ đánh giá cho CloudFormation) | Detective |

Nguồn: [5.1 §1.5](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#15-so-sánh-nhanh-khi-nào-chọn-gì) · [5.1 §4.2](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#42-hai-mô-hình-quyền) · [5.1 §2.3](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#23-cloudformation-hooks)

## 34. Chiến lược triển khai

| Chiến lược | Downtime | Rollback | Chi phí | Ghi chú |
|---|---|---|---|---|
| All-at-once | Có | Chậm (redeploy) | Thấp | Dev/test |
| Rolling | Giảm dung lượng | Chậm | Thấp | Hai phiên bản cùng chạy |
| Rolling with additional batch | Không | Chậm | Cao hơn chút | Beanstalk |
| Immutable | Không | **Nhanh** (huỷ nhóm mới) | Gấp đôi tạm thời | Beanstalk |
| Blue/green | Không | **Rất nhanh** (đổi traffic về) | Gấp đôi trong lúc chuyển | Dữ liệu/schema là phần khó (expand/contract) |
| Canary | Không | Nhanh | Gấp đôi một phần | Cần alarm quyết định |
| Linear | Không | Nhanh | Gấp đôi một phần | Tăng bậc cố định |
| Feature flag (AppConfig) | Không | Tức thì | Thấp | Tách release khỏi deploy |

Beanstalk blue/green = **swap CNAME** (không phải policy); tách RDS ra khỏi môi trường trước. CodeDeploy in-place "rollback" là **triển khai lại** bản cũ; chỉ blue/green đổi traffic về ngay. ECS blue/green tích hợp sẵn (07/2025, không cần CodeDeploy). Nguồn: [5.2 §5.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược) · [5.2 §5.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#53-elastic-beanstalk-chính-sách-triển-khai-và-bluegreen) · [5.2 §5.4](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#54-amazon-ecs-rolling-bluegreen-nội-bộ-canary-linear)

## 35. CloudWatch, X-Ray, ADOT, Application Signals, Container Insights

| Nhu cầu | Chọn | Vì sao |
|---|---|---|
| Metric, log, alarm | CloudWatch Metrics/Logs/Alarms | Nền tảng |
| Trace phân tán, tránh lock-in | **OpenTelemetry + ADOT** → X-Ray | X-Ray SDK/daemon maintenance |
| Service map + SLO + burn rate | **Application Signals** (+ ADOT) | Container Insights không phải APM |
| CPU/memory theo pod/task | **Container Insights** (enhanced) | Dashboard sẵn; không dành cho Lambda |
| Lambda | Lambda Insights | |
| Prometheus/Grafana | Amazon Managed Prometheus + Grafana | PromQL |
| Từ ngoài vào: người dùng thật / chủ động | RUM / Synthetics canary | RUM cần traffic thật |

| Alarm | Theo dõi | Hành động |
|---|---|---|
| Metric alarm | Metric/math | SNS, EC2 action, Auto Scaling, OpsItem |
| Anomaly detection alarm | Dải ML | Như metric |
| **Composite alarm** | AND/OR trên alarm khác | SNS, investigation, OpsItem, incident (**không** EC2/ASG action; không xuyên account) |

Nguồn: [5.3 §1.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#11-ba-tín-hiệu-và-công-cụ-chính) · [5.3 §2.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống) · [5.3 §4.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch)

## 36. Gom log và quan sát đa account

| Cơ chế | Sao chép dữ liệu? | Dùng khi | Lưu ý |
|---|---|---|---|
| **OAM** (cross-account observability) | **Không** (sink + link) | Chỉ cần xem xuyên account | Không phục vụ lưu trữ kiểm toán |
| **Log centralization rules** | Có (log group đích) | Cả org, account mới tự động, ít vận hành | Chỉ log **mới** sau khi tạo rule |
| **Subscription filter + Destination** | Có (stream) | Đích S3/OpenSearch/SIEM, near real-time | Log group và destination cùng Region; không hỗ trợ log class IA |
| **Export task** | Có (batch) | Một lần, không gấp | Có thể tới ~12 giờ |

Log class Essentials/IA: ingestion rẻ hơn nhưng mất subscription filter và metric filter; không đổi class sau khi tạo. Nguồn: [5.3 §3.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#31-mô-hình-tổng-quát) · [5.3 §3.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam) · [5.3 §3.4](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#34-subscription-filter-cross-account-cách-kinh-điển) · [3.4 §5.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#52-log-class-standard-vs-infrequent-access-nay-là-essentials)

## 37. Các loại scaling và cơ chế phục hồi

| Loại | Cơ chế | Khi dùng | Lưu ý |
|---|---|---|---|
| Target tracking | Giữ metric ở mục tiêu, ASG tự quản alarm | Mặc định | |
| Step scaling | Alarm bạn tạo + bậc | Kiểm soát theo mức lệch | |
| Simple scaling | Một điều chỉnh/alarm, cooldown | Cũ, nên tránh | |
| Scheduled | min/max/desired theo lịch | Tải biết trước | |
| Predictive | Dự báo từ lịch sử (≥ 24 giờ) | Chu kỳ + khởi động chậm | Chỉ scale **out** |

| Lỗi | Cơ chế đúng | Không phải |
|---|---|---|
| Host hỏng, giữ ID/IP | EC2 automatic recovery | ASG (tạo instance mới) |
| App treo, EC2 status check vẫn pass | ASG health check loại ELB | Mặc định EC2 health check |
| Task ECS crash sau deploy | Deployment circuit breaker + rollback | Sửa tay |
| Async fail nhiều lần | Lambda on-failure destination/DLQ | Retry vô hạn |
| Spot bị thu hồi | Capacity Rebalancing + mixed instances | Một loại Spot |

Reserved concurrency (trần/sàn, miễn phí) khác provisioned concurrency (ấm, có phí). Nguồn: [5.4 §3.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg) · [5.4 §4.6](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#46-bảng-lỗi-nào--cơ-chế-nào) · [5.4 §2.6](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#26-so-sánh-nhanh-dùng-gì-cho-vấn-đề-gì)

---

# GenAI

## 38. Bedrock: chế độ dung lượng, profile và agent

| Chế độ | Cơ chế | Dùng khi | Lưu ý |
|---|---|---|---|
| On-demand | Trả theo token | Tải khó đoán | Throttle → retry/CRIS |
| Priority tier | Nhanh hơn, giá cao | Latency quan trọng | Quota chung với default/flex |
| Flex tier | Chậm hơn, rẻ (−50% trang giá) | Không gấp | |
| Reserved tier | Giữ chỗ TPM 1/3 tháng, tràn sang Standard | Dung lượng đảm bảo | Qua account team |
| Provisioned Throughput | Model units theo giờ | Tải đều, **model customize bắt buộc** | Không dùng cho batch; inference profile không hỗ trợ PT |
| Batch inference | JSONL ↔ S3, bất đồng bộ (≈ −50%) | Offline | Không PT, không prompt caching |
| Prompt caching | Cache tiền tố (TTL 5 phút, một số model 1 giờ) | Prompt dài lặp | Chỉ on-demand |

| | Geographic inference profile | Global inference profile |
|---|---|---|
| Xử lý ở | Trong phạm vi địa lý (US, EU, APAC...) | Bất kỳ Region thương mại |
| Residency | **Phù hợp** (xác minh bằng `GetInferenceProfile`) | Không phù hợp |
| Giá | Giá theo Region gọi | ~10% rẻ hơn |
| SCP | Allow mọi Region đích | Allow `aws:RequestedRegion` = `unspecified` |

| | Bedrock Agents (Classic) | AgentCore |
|---|---|---|
| Trạng thái | Maintenance, không nhận đăng ký mới | Nền tảng agent mới |
| Định nghĩa | Cấu hình trên dịch vụ (action group, KB) | Code-defined, mọi framework/model |
| Công cụ | Action group, return of control | MCP qua Gateway, code interpreter, browser |

Nguồn: [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) · [1.2 §1.4](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) · [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) · [3.2 §5.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs)

## 39. SageMaker AI inference

| Tuỳ chọn | Đặc điểm | Dùng khi | Giới hạn |
|---|---|---|---|
| Real-time | Luôn bật, autoscaling | Latency thấp | Trả instance cả lúc rảnh |
| Serverless | Scale về 0, pay-per-use | Ngắt quãng, chịu cold start | RAM 1–6 GB; không GPU/MME/VPC config |
| Asynchronous | Hàng đợi, payload S3 | **Tới 1 GB, tới 1 giờ**, scale về 0 | Chỉ nhận lời gọi async |
| Batch transform | Job lô trên S3 | Offline | Mỗi file một instance |
| Multi-model endpoint | Nhiều model cùng framework chung instance | Hàng nghìn model nhỏ | Cold start model ít dùng |
| Multi-container | Nhiều container / serial pipeline | Tiền xử lý → model → hậu xử lý | |
| Inference components | Mỗi model một đối tượng, scale riêng | Scale từng model / về 0 | Về 0: `MinInstanceCount=0`, step scaling + alarm `NoCapacityInvocationFailures`, cold start vài phút |

Nguồn: [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference)

## 40. Vector store cho Knowledge Bases

| Vector store | Điểm mạnh | Lưu ý |
|---|---|---|
| OpenSearch Serverless | Mặc định, hybrid search, filter metadata tốt nhất | Engine **faiss**; tính phí OCU |
| OpenSearch Managed | Kiểm soát capacity | KB chỉ hỗ trợ domain public access |
| Aurora PostgreSQL (pgvector) | Đã có Aurora, ACID, hybrid search | Cluster **cùng account** với KB; HNSW + GIN |
| S3 Vectors | Lưu rẻ, truy vấn thưa, dữ liệu lớn | Chỉ float32; không `startsWith`; **không khuyến nghị hierarchical chunking** |
| Neptune Analytics | GraphRAG | Index vector chỉ tạo lúc tạo graph |
| Pinecone/Redis Enterprise/MongoDB Atlas | Đã dùng sẵn | Credential ở Secrets Manager |

Hybrid search chỉ với Aurora, OpenSearch Serverless, MongoDB. Nguồn: [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed)

## 41. Guardrails và Evaluations

| Yêu cầu | Dùng | Không dùng |
|---|---|---|
| Chặn chủ đề | Denied topics | Word filter |
| Chặn từ cụ thể | Word filters | Denied topics |
| Che PII nhưng vẫn phục vụ | Sensitive info — **mask** | Block (từ chối cả yêu cầu) |
| Bịa trong RAG | Contextual grounding | Content filter |
| Chứng minh theo chính sách logic | Automated Reasoning (detect mode) | Contextual grounding (xác suất) |
| Prompt injection | Content filter — Prompt Attack | Automated Reasoning |
| Model ngoài Bedrock | `ApplyGuardrail` | Tích hợp Invoke |
| Ép toàn tổ chức | Bedrock policy (Organizations) | Dựa vào dev gắn guardrail |

| Loại evaluation | Chấm bằng | Dùng khi |
|---|---|---|
| Programmatic (automatic) | Chỉ số tính toán trên dataset | Nhanh, rẻ, lặp lại |
| LLM-as-a-judge | LLM khác chấm + giải thích | Quy mô lớn, chất lượng diễn đạt |
| Human | Nhân viên/chuyên gia | Tiêu chí chủ quan, cổng cuối |
| RAG evaluation | Retrieve-only hoặc retrieve-and-generate | KB trả lời sai; faithfulness |

Evaluations đo chất lượng **trước/trong khi phát hành**; Guardrails chặn **lúc chạy**. Nguồn: [2.5 §1.9](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#19-so-sánh-nhanh-để-chọn-đúng-công-cụ) · [5.2 §6.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#61-các-loại-đánh-giá) · [5.2 §6.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#62-chọn-loại-đánh-giá)

---

## ✅ Cách dùng X3

Khi còn 2 phương án: tìm bảng chứa cả hai, đọc **hàng khác biệt** (thường là giới hạn, hướng khởi tạo, bắt buộc/không bắt buộc, phát hiện/ngăn chặn), đối chiếu với từng ràng buộc trong đề.

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
