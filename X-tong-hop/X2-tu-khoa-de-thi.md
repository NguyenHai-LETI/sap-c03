# 🔑 X2 — Từ khoá đề thi → đáp án (liên domain)

> Bảng tra nhanh "cụm từ trong đề → nghĩ ngay tới → vì sao → nguồn". Tổng hợp từ mục "Từ khoá đề → đáp án" và PHẦN I của 21 file task, gom theo chủ đề để quét nhanh trước giờ thi. Từ khoá chỉ là **gợi ý nhánh**: luôn đối chiếu với toàn bộ ràng buộc trong đề, rồi kiểm tra bẫy ở [X4](X4-bay-thuong-gap.md). Cây quyết định: [X1](X1-cay-quyet-dinh.md); so sánh dịch vụ: [X3](X3-so-sanh-dich-vu.md).
> Quay về [Tổng quan](../00-tong-quan-sap-c03.md)

## 📋 Mục lục

1. [Compute, container, serverless, edge](#1-compute-container-serverless-edge)
2. [Tích hợp, messaging, workflow](#2-tích-hợp-messaging-workflow)
3. [Mạng và hybrid](#3-mạng-và-hybrid)
4. [Dữ liệu, storage, analytics](#4-dữ-liệu-storage-analytics)
5. [GenAI: Bedrock, SageMaker AI, RAG, agent](#5-genai-bedrock-sagemaker-ai-rag-agent)
6. [Identity và access](#6-identity-và-access)
7. [Mã hoá, chứng chỉ, PQC](#7-mã-hoá-chứng-chỉ-pqc)
8. [Governance, bảo mật, compliance](#8-governance-bảo-mật-compliance)
9. [Chi phí](#9-chi-phí)
10. [Migration](#10-migration)
11. [DR và business continuity](#11-dr-và-business-continuity)
12. [Observability](#12-observability)
13. [Vận hành tự động hoá và scaling](#13-vận-hành-tự-động-hoá-và-scaling)
14. [IaC và CI/CD](#14-iac-và-cicd)
15. [Qualifier: ràng buộc quyết định đáp án](#15-qualifier-ràng-buộc-quyết-định-đáp-án)

---

# 1. Compute, container, serverless, edge

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "least operational overhead" + container | **ECS + Fargate** (EKS Auto Mode nếu bắt buộc Kubernetes) | AWS lo hạ tầng/node | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "pods Pending, nodes slow to scale, diverse instances, Spot savings" | **Karpenter** (hoặc EKS Auto Mode) | Provision node trực tiếp, consolidation; HPA chỉ thêm pod | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "GPU/specialized instances but don't want to manage hosts" (ECS) | **ECS Managed Instances** | EC2 do AWS quản lý | [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) |
| "already uses Kubernetes on-premises, same tooling" | **EKS** | API và hệ sinh thái K8s | [1.1 §6.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks) |
| "air-gapped / disconnected Kubernetes" | **EKS Anywhere** | Control plane tự quản; Hybrid Nodes cần kết nối ổn định tới Region | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "extend EKS control plane to on-premises servers" | **EKS Hybrid Nodes** | Node on-prem vào cluster EKS | [1.3 §5.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere) |
| "ECS tasks on on-premises servers" | **ECS Anywhere** (EXTERNAL launch type) | Không hỗ trợ load balancer | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| "services across VPCs/accounts, overlapping CIDR, IAM auth between services" | **VPC Lattice** | L7, không cần peering/TGW | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "ECS services call each other by short name, retries, metrics, no sidecar management" | **ECS Service Connect** | Proxy do ECS quản | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "App Mesh" | Phương án nhiễu / ngữ cảnh migrate | Hết hỗ trợ 30/09/2026 | [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) |
| "eliminate cold starts", "predictable latency" | **Provisioned concurrency** | Môi trường khởi tạo sẵn, có phí; reserved concurrency không làm việc này | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "protect database from Lambda scale-out via SQS" | ESM **`MaximumConcurrency`** | Message ở lại queue, không throttle/DLQ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "isolate one function's capacity, guarantee concurrency" | **Reserved concurrency** | Trần và sàn, miễn phí (bulkhead) | [5.4 §2.3](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#23-bulkhead-vách-ngăn) |
| "Lambda exhausts database connections" | **RDS Proxy** | Gộp kết nối | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "scale workers on queue depth" | **Backlog per task/instance** (custom metric, KEDA) | CPU không phản ánh backlog | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "continuous scanning of container images, incl. app libraries" | ECR **enhanced scanning** (Inspector) | Basic chỉ OS, on-push/thủ công | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "Docker Hub rate limit", "approve upstream images" | ECR **pull-through cache** | Cache trong registry riêng | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "delete old images, keep last N" | ECR **lifecycle policy** | Preview trước, hiệu lực trong 24 giờ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "Kubernetes Ingress creates AWS ALB" | **AWS Load Balancer Controller** | Ingress → ALB, Service LB → NLB | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "static IP", "TCP/UDP", "expose via PrivateLink" | **NLB** | L4, EIP mỗi AZ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "path-based routing", "Lambda target", "OIDC auth at load balancer" | **ALB** | L7 | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "API keys, usage plans, per-client throttling" | **API Gateway REST** | HTTP API không có usage plan | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "URL rewrite/redirect/header at viewer request, cheapest, millions rps" | **CloudFront Functions** | Sub-ms, rẻ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "modify origin request/response", "request body", "call DynamoDB at edge" | **Lambda@Edge** | Origin events, mạng, body | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "only add security/CORS headers" | **Response headers policy** | Không cần code | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| "bidirectional, server push, 2-hour limit" | **API Gateway WebSocket** | Idle 10 phút, tối đa 2 giờ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "broadcast to millions of subscribers, no connection management" | **AppSync Events** | Pub/sub WebSocket managed | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "tenant must never read another tenant's rows even if app bug" | IAM động (session policy/`LeadingKeys`) hoặc RLS | Cô lập ở tầng dữ liệu/IAM, không chỉ ở ứng dụng | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "per-tenant encryption, crypto-shredding" | **KMS key mỗi tenant** | Huỷ khoá = huỷ dữ liệu | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "noisy neighbor in shared queue" | **SQS fair queues** | `MessageGroupId` = tenant trên standard queue | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "tenant claim in JWT" | Cognito + pre token generation trigger | Mang tenant context | [1.1 §13.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#132-tenant-context-với-amazon-cognito) |

# 2. Tích hợp, messaging, workflow

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "process in order per customer/account/device" | **SQS FIFO** `MessageGroupId` = khoá (hoặc Kinesis partition key) | Thứ tự theo group/shard | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "no duplicate processing", "exactly once" | SQS FIFO (dedup 5 phút) + consumer idempotent; Step Functions Standard | Hầu hết dịch vụ chỉ at-least-once | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "one poison message blocks the queue/shard" | DLQ, `BisectBatchOnFunctionError`, partial batch response | Không chặn luồng | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "fan-out to many consumers, filter by attribute" | **SNS (filter policy) + SQS** | Mỗi consumer một queue | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "route events from many accounts to a central account" | **EventBridge hub-and-spoke**, bus policy `aws:PrincipalOrgID` | Không nối chuỗi 2 chặng | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "event bus survives Region failure" | EventBridge **global endpoints** | Route 53 health check, RTO/RPO ~360 giây | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "replay events", "reprocess last 7 days" | EventBridge archive/replay; Kinesis (retention tới 365 ngày) | Lưu và phát lại | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "complex routing by content, SaaS partner events" | **EventBridge** | Rule theo nội dung, schema registry | [1.1 §1.7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#17-chọn-dịch-vụ-messaging) |
| "Kafka API, existing Kafka apps, no code change" | **MSK** (Serverless nếu thất thường) | Giữ API Kafka; MSK Serverless chỉ IAM auth | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "preserve JMS/AMQP/MQTT, minimal code change" | **Amazon MQ** | Giữ giao thức | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "XML to JSON without code" | **API Gateway mapping template** | VTL mapping | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "EDI / AS2 with partners" | **B2B Data Interchange / Transfer Family AS2** | Giao thức B2B managed | [1.3 §3.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò) |
| "workflow lasting days/months", "human approval" | **Step Functions Standard** + callback; durable functions với wait | Tới 1 năm, không tốn tiền chờ | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "write workflow as code in Python/TypeScript inside Lambda" | **Lambda durable functions** | Checkpoint/replay trong Lambda | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "visual workflow, call 200+ AWS services without code" | **Step Functions** | Tích hợp SDK trực tiếp | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "millions of S3 objects processed in parallel" | Step Functions **Distributed Map** | Tới 10.000 child song song | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) |
| "high-volume, short (< 5 min), idempotent" | **Step Functions Express** | Tính theo request+duration, rẻ | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "payment / non-idempotent operation in workflow" | **Standard**, không Express | Express at-least-once (async) | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| "approval may take several days" | Standard **`.waitForTaskToken`** (+ Heartbeat/Timeout) | Chờ tới 1 năm, Express không hỗ trợ | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "unpredictable streaming throughput, no capacity planning" | **Kinesis on-demand** | Chịu ~2× đỉnh 30 ngày | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "deliver streaming data to S3/Redshift/OpenSearch with no consumer code" | **Amazon Data Firehose** | Giao nhận managed | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "stateful stream processing, windowed aggregations" | **Managed Service for Apache Flink** | Flink serverless | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |

# 3. Mạng và hybrid

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "hundreds of VPCs", "hub-and-spoke", "transitive routing" | **Transit Gateway** | Peering không bắc cầu | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "isolate production from development" trên TGW | TGW **nhiều route table** (association/propagation) | Phân đoạn bằng route table | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "centralized inspection VPC, flows break randomly" | TGW **appliance mode** | Giữ luồng đối xứng theo AZ | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "without managing an inspection VPC" | Network Firewall **native TGW attachment** | Network function attachment | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "third-party firewall appliances, scale, transparent" | **Gateway Load Balancer** + GWLB endpoint | GENEVE, bump-in-the-wire | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "overlapping CIDR", "expose a single service" | **PrivateLink** | Một chiều, không định tuyến giữa hai mạng | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "overlapping CIDR, both sides initiate, no re-IP" | **Private NAT gateway + TGW** / 1:1 NAT | Ẩn dải trùng | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "service provider shares with thousands of customers" | **PrivateLink** (endpoint service + NLB) | Mở rộng, một chiều | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "multiple Regions, segmentation, policy-based, tag-based attachment" | **Cloud WAN** | Core network policy, segment, service insertion | [1.4 §1.5](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#15-aws-cloud-wan) |
| "prevent overlapping CIDRs across accounts" | **IPAM + RAM + SCP** | Ngăn từ đầu (Config chỉ phát hiện sau) | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "shared subnets", "centralized network team" | **VPC sharing (RAM)** | Owner quản mạng, participant quản workload | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "block a specific IP address" | **NACL** (hoặc WAF/Network Firewall) | SG không có Deny | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "allow only specific domains outbound" | **Network Firewall** (domain list SNI) | Lọc theo tên miền | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "SQL injection / XSS / rate limiting" | **AWS WAF** | L7; không gắn NLB | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "IPv6 outbound only" | **Egress-only internet gateway** | Stateful, chặn inbound | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "IPv6-only workload calls IPv4 service" | **DNS64 + NAT64** | Dịch địa chỉ; cần route 64:ff9b::/96 | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "static IP addresses, fast regional failover, UDP/TCP" | **Global Accelerator** | Anycast, không phụ thuộc DNS cache | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "serve EU users only from EU" | Route 53 **geolocation** + default | Data residency | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "shift 20% of traffic to new Region" | Weighted / geoproximity bias / GA **traffic dial** | Điều chỉnh tỉ lệ | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "lowest latency to users" | Route 53 **latency** | Dựa độ trễ mạng | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "health check on private resource" | Health check theo **CloudWatch alarm** (hoặc private endpoint health check) | Health checker công cộng ở ngoài VPC | [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| "tolerate the loss of an entire Direct Connect location" | **2 DX ở 2 location** | LAG/2 DX cùng location không chống mất location | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "99.99% availability", "maximum resiliency" | 4 connection / 2 location, thiết bị riêng | DX Resiliency Toolkit | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "dozens of VPCs / multiple Regions over one DX" | **Transit VIF + DXGW + TGW** | DXGW toàn cầu | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "connect until Direct Connect is provisioned" | **Site-to-Site VPN** tạm thời | DX mất vài tuần | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "encrypt traffic over DX, hosted connection" | **IPsec VPN trên DX** | MACsec không có trên hosted | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "line-rate encryption on 100 Gbps connection" | **MACsec** | Mã hoá L2 phần cứng; không end-to-end | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "branches communicate over AWS backbone, not through a Region" | **DX SiteLink** | Nối hai DX location | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "improve VPN performance over the Internet" | **Accelerated VPN** (TGW) | Vào backbone AWS sớm qua Global Accelerator | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "more than 1.25 Gbps over VPN" | **ECMP** nhiều tunnel trên TGW / large bandwidth tunnel | Trần 1,25 Gbps mỗi tunnel | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "SFTP partners, static IP allowlist" | **Transfer Family VPC endpoint + Elastic IP** | Public endpoint không cố định IP | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "cache frequently accessed files on-premises" | **S3 File Gateway** | Cache cục bộ, dữ liệu ở S3 | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "on-premises resolves AWS private zone" | Resolver **inbound** endpoint | On-prem hỏi vào AWS | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "VPCs resolve on-premises domain" | Resolver **outbound** + forwarding rule | VPC hỏi ra ngoài | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "share DNS config across 100 accounts" | **RAM rule share / Route 53 Profiles** | Quản tập trung | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "run AWS infrastructure on premises, same APIs" | **Outposts** | Hạ tầng AWS tại site | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "single-digit ms to city users, no own datacenter" | **Local Zone** | Phần mở rộng Region | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| "NFS/SMB to S3, schedule, bandwidth limit, verify" | **DataSync** | Incremental, throttle, checksum | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "Veeam/NetBackup tape backup" | **Tape Gateway** | Giao diện VTL | [1.3 §2.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án) |

# 4. Dữ liệu, storage, analytics

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "ACID on a data lake, row-level deletes, schema evolution, time travel" | **Apache Iceberg** (S3 Tables) | Định dạng bảng mở, nhiều engine | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "small files problem, automatic compaction, least overhead tables on S3" | **S3 Tables** | Compaction/snapshot tự động | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "ACID on data lake" + "governed tables" | Iceberg (Governed tables đã ngừng) | Đáp án hiện đại | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| "query S3 without loading into Redshift" | **Redshift Spectrum** (hoặc Athena nếu không có Redshift) | External tables | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "ad hoc, infrequent queries on S3, pay per TB scanned" | **Athena** | Serverless | [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) |
| "high-concurrency BI, SLA hiệu năng" | **Redshift** | Cluster/Serverless, bảng nội bộ | [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) |
| "near real-time analytics on transactional data, no ETL pipeline" | **Zero-ETL integration** | Replicate tự động | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "share live data between Redshift clusters/accounts without copying" | **Redshift data sharing** | Chia sẻ dữ liệu sống, cô lập tải | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "column/row-level permissions on the data lake" | **Lake Formation** | Quyền cột/hàng/ô | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "many tables, grant by data classification" | **LF-Tags (LF-TBAC)** | P+R thay P×R grant | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "share catalog with the organization without copying" | **Lake Formation + RAM** (+ resource link ở account nhận) | Không copy dữ liệu | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "adopt Lake Formation without breaking existing IAM users" | **Hybrid access mode** | Opt-in từng principal | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "partners analyze combined data without exposing raw data" | **AWS Clean Rooms** | Analysis rules, differential privacy | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "ingest from Salesforce/SAP/ServiceNow, no code" | **AppFlow** | Kết nối SaaS | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "Spark/Hadoop, custom frameworks, Spot savings" | **EMR on EC2**; "no cluster management" → **EMR Serverless** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "planned Region rotation, zero data loss" (Aurora Global) | **Switchover** | Đồng bộ trước khi đổi vai | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "Region outage, Aurora global database" | **Managed failover** (RPO > 0) | Không chờ đồng bộ | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "writes from secondary Region, minimal app change" | **Aurora write forwarding** | Chuyển tiếp ghi về primary | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "RPO zero across Regions, strong reads, DynamoDB" | **Global tables MRSC** | 3 Region hoặc 2 + witness | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "write in multiple Regions with low latency, conflicts tolerated" | **Global tables MREC** | Last-writer-wins | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "SQL, active-active multi-Region, strong consistency, new app" | **Aurora DSQL** | Optimistic concurrency (retry khi xung đột) | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| "HA and readable standbys, lower write latency than Multi-AZ instance" | **RDS Multi-AZ DB cluster** | 2 reader, bán đồng bộ | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "read replica for high availability" | Sai: dùng **Multi-AZ** | Read replica bất đồng bộ, promote thủ công | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| "microsecond reads on DynamoDB with minimal code change" | **DAX** | Cache tương thích API | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "in-memory primary database, durable, Valkey/Redis API" | **MemoryDB** | Transaction log Multi-AZ | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "cache with replication/failover/persistence" | **ElastiCache Valkey/Redis** (không Memcached) | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "Windows file shares, Active Directory, SMB" | **FSx for Windows File Server** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "HPC, high-throughput, integrated with S3" | **FSx for Lustre** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "NFS + SMB + iSCSI, migrate NetApp" | **FSx for NetApp ONTAP** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "shared Linux file system, many AZs, elastic" | **EFS** (Elastic throughput) | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "consistent high IOPS, I/O-intensive database on EC2" | **io2 / io2 Block Express** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "single-digit ms object storage in the same AZ as compute" | **S3 Express One Zone** | | [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "unpredictable access patterns, no retrieval fees" | **S3 Intelligent-Tiering** | Tự chuyển tier | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "accessed once a quarter, millisecond retrieval" | **Glacier Instant Retrieval** | Rẻ, ms, tối thiểu 90 ngày | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "rarely accessed, 7+ years, hours acceptable" | **Glacier Deep Archive** | Rẻ nhất, tối thiểu 180 ngày | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "delete incomplete multipart uploads" | Lifecycle **AbortIncompleteMultipartUpload** | Phần dở vẫn tính tiền | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "gp2 to gp3 without downtime" | **Elastic Volumes** | Không dừng instance | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "Glue crawler hourly on PB of data" | Khai báo bảng tường minh / partition projection | Crawler tốn kém, chậm | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |

# 5. GenAI: Bedrock, SageMaker AI, RAG, agent

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "process millions of documents overnight, no real-time, MOST cost-effective" | **Bedrock batch inference** (hoặc Flex tier) | ≈ −50%, bất đồng bộ qua S3 | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "data must remain within the EU", "cross-Region inference" | **Geographic** inference profile (EU) + SCP cho mọi Region đích | Global có thể xử lý ngoài EU | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "global inference profile" + residency | Sai/loại | Global định tuyến toàn cầu | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "throttling during peak, without managing capacity" | **Cross-Region inference profile** | Phân phối nhiều Region, không phí định tuyến | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "guaranteed throughput, fine-tuned/custom model" | **Provisioned Throughput** | Model customize bắt buộc PT | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "long repeated system prompt, reduce latency and input cost" | **Prompt caching** | Cache tiền tố; chỉ on-demand | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "mix of simple and complex prompts, cost" | **Intelligent Prompt Routing** | Chọn model rẻ khi đủ chất lượng (hai model cùng family) | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "smaller model with similar quality for narrow task" | **Model distillation** | Teacher → student | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "reserve capacity but overflow to standard" | **Reserved tier** | Giữ chỗ TPM, tràn sang Standard | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |
| "latency-sensitive, pay premium" | **Priority tier** | Nhanh hơn, giá cao hơn | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |
| "hundreds of per-customer models, infrequent" | SageMaker **Multi-model endpoint** | Chia sẻ instance | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "payload up to 1 GB, up to 1 hour, scale to zero" | SageMaker **Asynchronous Inference** | Hàng đợi + S3 | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "intermittent traffic, tolerate cold starts, no instance management" | SageMaker **Serverless Inference** | Scale về 0; không GPU/VPC | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "scale individual models independently, scale to zero" | SageMaker **inference components** | Scale từng model | [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) |
| "exact product codes plus semantic" | **Hybrid search** | Vector + từ khoá (Aurora, OpenSearch Serverless, MongoDB) | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "retrieve precisely but give model broader context" | **Hierarchical chunking** | Child match → parent context | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "rarely queried, huge vector collection, lowest storage cost" | **S3 Vectors** | Lưu vector chi phí thấp | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "relationships between entities improve retrieval" | **GraphRAG / Neptune Analytics** | RAG theo đồ thị | [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) |
| "expose existing APIs/Lambda to agents", "MCP" | **AgentCore Gateway** | API → tool MCP + auth | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "agent sessions isolated per user" | **AgentCore Runtime** | microVM mỗi session | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "new agent project" | **AgentCore** (không Agents Classic) | Classic maintenance, không nhận đăng ký mới | [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) |
| "block until a service is enabled for the org" | SCP deny **`bedrock:InvokeModel*`** | Chặn Marketplace subscribe là chưa đủ | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "share third-party model subscription across accounts" | **Bedrock managed entitlements** (License Manager) | Subscribe một lần | [1.2 Từ khoá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#từ-khoá-đề--đáp-án) |
| "all accounts in the org must use the approved guardrail" | **Bedrock policy (Organizations)** + guardrail version + resource policy | Ép ở cấp tổ chức | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "developers might forget to attach a guardrail" | Enforcement org/account hoặc IAM `bedrock:GuardrailIdentifier` | Kiểm soát phòng ngừa | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "redact PII but keep the conversation" | Sensitive info filter **mask** | Block sẽ từ chối cả yêu cầu | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "responses based only on retrieved documents" | **Contextual grounding check** | Grounding + relevance | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "mathematically verifiable", "policy rules" | **Automated Reasoning checks** | Suy luận hình thức; detect mode | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "third-party / self-hosted model output" | **`ApplyGuardrail`** | Không cần gọi model qua Bedrock | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "agent acts on behalf of the user in a SaaS app" | **AgentCore Identity 3LO** + token vault | Người dùng đồng ý | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "agent must not call tools beyond allowed list even if manipulated" | **AgentCore Gateway + Policy** | Cưỡng chế ngoài code agent | [2.5 Từ khoá](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#từ-khoá-đề--đáp-án) |
| "evaluate responses at scale without hiring reviewers" | **LLM-as-a-judge** | Judge model + giải thích | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "domain experts must rate answers" | **Human evaluation** | Chủ quan | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "RAG hallucinates, measure whether answers are grounded" | **RAG evaluation** (faithfulness) | Đo bám nguồn | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "prompts and responses must be logged for audit" | **Model invocation logging** | CloudTrail không chứa nội dung; đích cùng account/Region | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "agent step-level traces, token usage" | **AgentCore Observability** | Telemetry OTEL | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "input data drift versus training baseline" | **Model Monitor**: baseline + Data Capture | Data quality drift | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "GPU instances for 2 weeks starting next month" | **Capacity Blocks for ML** | Đặt trước tới 8 tuần | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "per-team Bedrock cost in dollars" | **IAM principal attribution / application inference profile** | Hoá đơn theo tag | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |

# 6. Identity và access

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "workforce, hundreds of accounts, SSO, Okta/Entra" | **IAM Identity Center + SAML + SCIM** | Quản trị tập trung, provision tự động | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "automatically create/disable users from corporate directory" | **SCIM** | Đồng bộ vòng đời user (token hết hạn sau 1 năm) | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "on-premises AD, don't replicate users" | **AD Connector** (hoặc trust với Managed AD) | Proxy xác thực | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "mobile app users sign in with Google/Facebook" | **Cognito user pool** (federation) | Social IdP → JWT | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "temporary AWS credentials for app users to upload to S3" | **Cognito identity pool** | Đổi token lấy STS credentials | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "service-to-service, no user, OAuth" | **Client credentials + resource server** (Cognito) | M2M | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "legacy app needs authentication, least code change" | **ALB `authenticate-cognito` / `authenticate-oidc`** | Xác thực tại LB | [2.1 §2.2](../D2-bao-mat-governance/2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào) |
| "fine-grained authorization on business objects inside the app" | **Verified Permissions** (Cedar) | Phân quyền ứng dụng | [2.1 §2.3](../D2-bao-mat-governance/2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions) |
| "pods in many clusters reuse the same role, no OIDC provider" | **EKS Pod Identity** | Principal `pods.eks.amazonaws.com` | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "pods on Fargate need IAM permissions" | **IRSA** | Pod Identity không hỗ trợ Fargate | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "SaaS vendor assumes role in our account" | Cross-account role + **ExternalId** | Chặn confused deputy | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "developers may create roles but never exceed X" | **Permissions boundary** | Trần quyền | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "one policy, access based on team tag" | **ABAC** (`aws:PrincipalTag` = `aws:ResourceTag`) | Giảm số policy | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "only principals in our organization can access bucket" | **`aws:PrincipalOrgID`** | Không liệt kê account | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "identities may only reach our organization's resources" | **`aws:ResourceOrgID`** trong SCP / VPCE policy | Resource perimeter | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "access only from corporate VPC endpoint" | **`aws:SourceVpce`** + VPCE policy | Network perimeter | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "identify resources shared outside the organization" | **IAM Access Analyzer** external access | Zone of trust | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "remove unused permissions/roles" | Access Analyzer **unused access** + policy generation | Least privilege | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "block a policy that grants new access in CI/CD" | Access Analyzer **custom policy checks** | Chặn trước deploy | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "no VPN, device posture, internal web app" | **AWS Verified Access** | Zero trust theo request | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "on-prem servers need AWS access, internal CA, no long-term keys" | **IAM Roles Anywhere** | X.509 → STS | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "GitHub Actions deploys to AWS" | **OIDC IdP + role** (giới hạn `sub`) | Token ngắn hạn | [2.1 §5.2](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws) |
| "per-user audit through Athena/Lake Formation" | Identity Center **trusted identity propagation** | Identity context | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| "multiple actions assumed role from role (chaining)" | Phiên tối đa 1 giờ | Giới hạn role chaining | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |

# 7. Mã hoá, chứng chỉ, PQC

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "customer manages key, audit key usage, rotate annually" | **CMK + automatic rotation** | AWS managed key không cấu hình được | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "rotate every 90 days" | Auto rotation với `RotationPeriodInDays` tuỳ chỉnh | Rotation period tuỳ chỉnh | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "rotate immediately after incident, imported material" | **On-demand rotation** | Hỗ trợ cả `EXTERNAL` | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "asymmetric / HMAC key must be rotated" | **Manual rotation** (key mới + alias) | Không có auto | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "decrypt in another Region without cross-Region call" | **Multi-Region key** | Cùng key ID + material | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "share encrypted snapshot with another account" | **CMK** + chia sẻ key (không AWS managed key) | AWS managed key không chia sẻ được | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "cross-account use of KMS key" | **Key policy + IAM policy** (cả hai, dùng key ARN) | Key policy bắt buộc | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "bring your own key" | **Import key material** | Origin `EXTERNAL` | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "keys must never be stored in AWS" | **XKS** | HYOK | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "dedicated, single-tenant HSM, FIPS 140-2 level 3" | **CloudHSM** | Bạn kiểm soát | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "KMS API but dedicated HSM" | **CloudHSM custom key store** | Giữ API KMS | [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store) |
| "reduce KMS request cost for S3 SSE-KMS" | **S3 Bucket Keys** | Giảm lệnh gọi KMS | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "no-downtime renewals, public cert on ALB" | **ACM + DNS validation** | Tự gia hạn | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "public certificate needed on EC2/on-prem" | **ACM exportable public cert** | Có thể export | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "cert issued by corporate CA, still use ALB" | **Import** cert vào ACM | Không tự gia hạn | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "thousands of short-lived certs for containers" | **Private CA short-lived mode** | ≤ 7 ngày, rẻ hơn | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "CloudFront custom certificate" | ACM ở **us-east-1** | Ràng buộc Region | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) |
| "enforce TLS 1.3 only" | Security policy TLS 1.3-only | ELB/CloudFront | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "harvest now, decrypt later" | **Hybrid ML-KEM TLS** (TLS 1.3) | PQ key exchange | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "quantum-resistant digital signatures" | **ML-DSA** KMS key | FIPS 204 | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "quantum-safe shared secret / key encapsulation" | **ML-KEM** KMS key | FIPS 203 | [2.2 Từ khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#từ-khoá-đề--đáp-án) |
| "rotate DB credentials automatically" | **Secrets Manager** | Parameter Store không rotate | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |

# 8. Governance, bảo mật, compliance

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "multi-account environment quickly, best practices, least operational overhead" | **Control Tower** | Landing zone + controls + Account Factory | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "provision accounts automatically with Terraform" | **AFT** | GitOps, account request file | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "prevent member accounts from …, even administrators" | **SCP** (Deny) | Trần quyền, áp cả root user của member | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "no access by principals outside the org even if resource policy is wrong" | **RCP** | SCP không áp principal ngoài org | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "regardless of new APIs", "enforce IMDSv2 / block public AMI org-wide" | **Declarative policy** | Ép ở control plane | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "restrict to approved Regions" | SCP `aws:RequestedRegion` + `NotAction` (hoặc Control Tower Region deny) | Dịch vụ global phải được miễn | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "SCP doesn't apply to …" | Management account, service-linked role | Giới hạn nền tảng | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "cannot be modified by member accounts, log all accounts and Regions" | **Organization trail** | Member chỉ xem | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "view configuration compliance across accounts and Regions" | **Config aggregator** | Read-only, không deploy rule | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "deploy the same Config rules to all accounts" | **Organization conformance pack** | Aggregator không triển khai | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "normalize logs to OCSF, third-party subscribers" | **Security Lake** | Chuẩn hoá và subscriber | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "aggregate findings, CIS/PCI score" | **Security Hub CSPM** | Chuẩn + điểm | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "share VPC subnets across accounts in an OU" | **RAM** | VPC sharing | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "scan ECR images and Lambda for CVEs continuously" | **Inspector** | Enhanced scanning (chỉ báo, không vá) | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "patch all accounts and Regions on a schedule" | **Patch Manager + Quick Setup patch policy** | Cả org, một policy | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "delegate administration, avoid the management account" | **Delegated administrator** | Theo từng dịch vụ | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| "threat detection across accounts, new accounts auto-enabled" | **GuardDuty** delegated admin + auto-enable, mọi Region | Kẻ tấn công dùng Region lạ | [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| "data must not leave the EU", "data residency" | Region deny + chặn replication; **geographic** CRIS | Cần cả chọn Region lẫn chặn di chuyển | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "independent operation under EU control" | **AWS European Sovereign Cloud** | Partition độc lập trong EU | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "provide auditors SOC 2 / ISO 27001 reports from AWS" | **AWS Artifact** | Báo cáo của AWS | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "sign a BAA for all accounts" | Artifact **organization agreement** (management account) | Phủ cả account tương lai | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "evidence that our configuration meets PCI DSS" | Config conformance pack + Security Hub CSPM standard | Phía khách hàng | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "tamper-evident, immutable logs" | Org trail + integrity validation + **Object Lock** | Toàn vẹn + bất biến | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "which Region processed the request" | CloudTrail **`inferenceRegion`** | Ở Region nguồn | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "identify threats during design, mitigation strategies" | **Threat modeling** (STRIDE, Threat Composer) | Chủ động ở khâu thiết kế | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "must be encrypted, with audit of every key use" | **SSE-KMS CMK + CloudTrail** | Mỗi lần dùng key có trong CloudTrail | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| "Macie / Audit Manager / CloudTrail Lake" cho dự án mới | Cẩn trọng: Macie ngoài phạm vi C03; AWS Audit Manager và CloudTrail Lake không nhận khách mới | Ưu tiên Config + Security Hub CSPM, S3 + Athena/Security Lake | [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |

# 9. Chi phí

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "may change instance families/Regions/move to Fargate" + commitment | **Compute Savings Plans** | Linh hoạt nhất, phủ EC2+Fargate+Lambda | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "same family in one Region, deepest discount" | **EC2 Instance SP** / Standard RI | Giảm sâu nhất, kém linh hoạt | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "must guarantee capacity in AZ" | **ODCR** / zonal RI | SP không đặt trước công suất | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "interruption-tolerant, batch, checkpoint" | **Spot** | Rẻ nhất, báo trước 2 phút | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "RDS/Aurora/DynamoDB, may switch engines" | **Database Savings Plans** | Linh hoạt engine, 1 năm no upfront | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "price-performance, arm64" | **Graviton** | Rẻ hơn tới ~20% | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "over-provisioned, recommendations, idle" | **Compute Optimizer** | Phân tích CloudWatch 14/93 ngày | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "known weekly peaks" | **Scheduled scaling** | Chủ động theo thời gian | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "dev/test only during business hours" | **Instance Scheduler** / scheduled actions | Giảm ~70% giờ chạy | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) |
| "NAT gateway charges high, S3/DynamoDB from private subnets" | **Gateway VPC endpoint** | Miễn phí, bỏ qua NAT | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "reduce inter-AZ data transfer" | Same-AZ routing, NAT mỗi AZ, topology-aware routing | Cùng AZ qua private IP miễn phí | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "static content, global users, reduce egress cost" | **CloudFront** (+ price class) | Egress rẻ hơn, S3 → CF miễn phí | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "origin under heavy load from many edge locations" | **Origin Shield** | Gộp cache miss | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "users only in North America and Europe" | **Price Class 100** | Bỏ location đắt | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "predictable monthly CloudFront cost, no overage" | **Flat-rate pricing plan** | Gói cố định | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "two VPCs exchange very high volume" | **VPC peering** | Không $/GB xử lý như TGW | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "consistent, high-volume transfer to on-premises" | **Direct Connect** | DTO thấp | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "replicate only critical data cross-Region" | **CRR với filter** + class rẻ ở đích | Giảm transfer + storage | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "lowest cost, no residency limits" (Bedrock) | **Global inference profile** | ~10% rẻ hơn | [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) |
| "tags applied but don't appear in Cost Explorer" | **Activate cost allocation tag** ở management account | Tag phải kích hoạt, tới 24 giờ | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "apply tag activation to previous months" | **Backfill** (tới 12 tháng) | Chỉ đổi trạng thái active | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "require every resource to have CostCenter" | **SCP `aws:RequestTag`** (+ Config/IaC hook) | Tag policy không bắt buộc tồn tại | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "standardize tag values / capitalization" | **Tag policy** | Chuẩn hoá khoá/giá trị | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "each business unit views its own costs with Athena" | **Export riêng ở member account** (CUR/Data Exports) | Export theo phạm vi account | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "consistent schema, select columns with SQL" | **CUR 2.0 (Data Exports)** | Schema cố định | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "multi-cloud cost data in standard format" | **FOCUS export** | Chuẩn FinOps | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "allocate shared cluster cost to teams" | **Split cost allocation data** (ECS/EKS) | Chia theo CPU/mem | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "allocate shared services cost proportionally" | **Cost Categories split charge** | Chia theo tỉ lệ | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "department-specific pricing/markup, pro forma" | **AWS Billing Conductor** | Không đổi hoá đơn thật | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "forecasted spend exceeds budget → stop instances" | **Budgets action** | Ngưỡng forecast + action | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "detect unusual spend, root cause" | **Cost Anomaly Detection** | ML + root cause | [3.3 Từ khoá](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#từ-khoá-đề--đáp-án) |
| "S3 object access pattern unknown" | **Intelligent-Tiering** | Không phí truy xuất | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "unpredictable DynamoDB traffic, new table" | **On-demand** | Không quy hoạch | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "steady, predictable DynamoDB" | **Provisioned + reserved capacity** | Rẻ hơn khi dùng cao | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "DynamoDB storage is most of the cost" | **Standard-IA table class** | Lưu rẻ, throughput đắt hơn | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "I/O charges ~40% of Aurora bill" | **Aurora I/O-Optimized** | Bỏ phí I/O | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "infrequently used dev databases, tolerate seconds of wake-up" | **Aurora Serverless v2 min 0 ACU** | Pause không tính instance | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "retain backups 7 years cost-effectively" | **AWS Backup lifecycle → cold storage** (≥ 90 ngày) | Giảm giá lưu | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "automate EBS snapshot creation/deletion, no extra cost" | **Data Lifecycle Manager** | Miễn phí | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "reduce CloudWatch Logs cost, logs rarely queried" | Log class **Essentials (IA)** + retention | Ingestion rẻ hơn | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| "custom metrics cost exploded" | Giảm dimension cardinality, aggregate | Mỗi tổ hợp = một metric | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |

# 10. Migration

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "minimal downtime", server vật lý/VM, hàng trăm server | **AWS Transform MGN** | Replication block liên tục, cutover vài phút | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "map dependencies, running processes, physical servers" | **Discovery Agent** | Agentless không thấy tiến trình | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "no agents, VMware vCenter" | **Agentless Collector** | OVA trên vCenter, chỉ VM VMware | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "business case, TCO, right-sizing, licensing savings" | **Migration Evaluator** | Mô hình chi phí | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "plan migration waves, group applications" | **AWS Transform (planning)** | Wave theo dependency (Migration Hub/ADS đóng khách mới) | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "Oracle to Aurora PostgreSQL" | **Schema Conversion/SCT + DMS** | Heterogeneous | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "continuous replication, ongoing changes, minimize cutover" | **DMS full load + CDC** | Cutover khi lag ≈ 0 | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "same engine, native" | **Native tools / DMS homogeneous** | Không cần chuyển schema | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "SQL Server to open source, minimal app change" | **Babelfish for Aurora PostgreSQL** | Giữ T-SQL/TDS | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "SFTP partners" | **Transfer Family** | Giao thức cũ | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "limited bandwidth, hundreds of TB" | Truyền vật lý / Data Transfer Terminal | Tính thời gian truyền (100 TB / 1 Gbps ≈ 11–12 ngày) | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "gradually replace monolith, no big-bang" | **Strangler fig** | Facade + chuyển dần | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "COBOL, CICS, reduce dependency on mainframe skills" | **AWS Transform for mainframe** | Refactor sang Java | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "preserve existing COBOL code" | Replatform (runtime) | Biên dịch lại | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| ".NET Framework to Linux" | **AWS Transform for .NET** | Bỏ Windows license | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "need OS access on managed DB" | **RDS Custom** | RDS thường không SSH | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "keep VMware tooling, exit data center" | **Amazon EVS** | Relocate | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| "reduce operational overhead", không đổi code | **Replatform** (RDS, Fargate) | Managed | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |

# 11. DR và business continuity

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "RPO of seconds, on-premises servers, minimal compute cost" | **Elastic Disaster Recovery** | Replication block liên tục, staging nhỏ | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "core components always running, scale up on failure" | **Pilot light** | DB chạy, app tắt | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "scaled-down fully functional copy" | **Warm standby** | Có thể nhận lưu lượng | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "both Regions serve traffic" | **Active/active** | | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "restore from backups, lowest cost, RTO of hours" | **Backup and restore** | | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "clients cache DNS, static IP, failover in seconds" | **Global Accelerator** | Anycast, không phụ thuộc TTL | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "do not rely on control plane during failover" | **ARC routing controls** | Data plane 5 Region | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "prevent accidentally turning off both Regions" | **ARC safety rules (assertion)** | | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "orchestrate failover of many services across accounts" | **ARC Region switch** | Plan, execution blocks | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "shift traffic away from an impaired AZ automatically" | **Zonal autoshift** | Cần dư capacity ở AZ còn lại | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "verify application meets RTO/RPO, recommendations" | **Resilience Hub** | Đánh giá + khuyến nghị, không failover | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "RPO zero across Regions for a key-value workload" | **DynamoDB global tables MRSC** | Strong consistency | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "recover Aurora in another Region in minutes" | **Aurora Global Database** | Storage-level replication | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "S3 replicate within 15 minutes with SLA" | **S3 Replication Time Control** | | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "non-disruptive recovery test" | **DRS drill** | Không gián đoạn replication | [4.2 Từ khoá](../D4-resilience-migration/4.2-disaster-recovery.md#từ-khoá-đề--đáp-án) |
| "apply backup plan to all accounts in the organization" | **Organizations backup policy** | Kế thừa theo OU | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "delegate backup administration" | **AWS Backup delegated administrator** | Giảm truy cập management account | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "no one, including root, can delete backups" | **Vault Lock compliance mode** | WORM sau grace time | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "can be changed by authorized admins" | **Governance mode** | Gỡ được bằng quyền IAM | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "WORM, SEC 17a-4, object-level" | **S3 Object Lock compliance** | Cohasset đánh giá | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "retention until a business event" | **Object Lock variable retention (event hold)** | Chưa biết ngày hết hạn lúc ghi | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "protect EBS snapshot from deletion" | **EBS snapshot lock** | Cấp snapshot | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "recover deleted snapshot/AMI within N days" | **Recycle Bin** | Retention rule | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "restore even if source account compromised" | **Logically air-gapped vault** (RAM) | Chia sẻ để restore ở tài khoản khác | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "require two approvals to access air-gapped vault" | **Multi-party approval** | Phê duyệt nhiều bên | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "prove that backups can be restored" | **Restore testing** (+ Backup Audit Manager) | Tự động, đo thời gian | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "chaos engineering, inject faults" | **AWS FIS** | Thí nghiệm có stop condition | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "simulate loss of an Availability Zone" | **FIS AZ Availability: Power Interruption** | Scenario dựng sẵn | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "automatically stop experiment if errors rise" | **FIS stop condition** (CloudWatch alarm) | Guardrail | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| "single EC2 should recover from host failure with same IP" | **EC2 auto recovery** | Giữ ID/IP/EBS | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |

# 12. Observability

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "monitoring account, view without copying, hundreds of accounts" | **CloudWatch cross-account observability (OAM)** | Sink + link, không nhân bản | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "centralize logs from all accounts/Regions, new accounts automatically, least overhead" | **Log centralization rules** | Một rule ở management/delegated admin (chỉ log mới) | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "stream logs near real time to S3/OpenSearch/SIEM in another account" | **Subscription filter + Destination + Kinesis/Firehose** | Đích ngoài CloudWatch | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "memory utilization, disk space" của EC2 | **CloudWatch agent** (custom metrics) | Không có metric mặc định | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "EKS per-pod metrics, least effort" | **EKS add-on `amazon-cloudwatch-observability`** | Cài agent + operator tự động | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "distributed tracing, avoid vendor lock-in" | **OpenTelemetry + ADOT** | Chuẩn mở; X-Ray SDK maintenance | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "detect failure before customers do, no traffic at night" | **Synthetics canary** | Chủ động, theo lịch | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "real users, page load by browser/country, Core Web Vitals" | **CloudWatch RUM** | Đo từ client thật | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "error budget, burn rate, 99.9% over 30 days" | **Application Signals SLO + burn rate alarm** | Đúng thuật ngữ | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "reduce alarm noise, notify only when both conditions" | **Composite alarm** | AND/OR trên trạng thái alarm (không có action EC2/ASG) | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "seasonal metric, no fixed threshold" | **Anomaly detection alarm** | Dải kỳ vọng ML | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "logs rarely queried, reduce ingestion cost" | Log class **Essentials (IA)** | Rẻ hơn khi ingest; mất subscription/metric filter | [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| "Lambda metrics deeper" | **Lambda Insights** | Container Insights không dành cho Lambda | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| "incident management for a new solution" | OpsCenter + Automation (+ on-call đối tác) | Incident Manager đóng khách mới từ 07/11/2025 | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |

# 13. Vận hành tự động hoá và scaling

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "keep average CPU at 50%, scale proportionally" | **Target tracking** | ASG tự quản alarm | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "known date/time, every Monday 8 AM" | **Scheduled scaling** | Dự đoán được | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "cyclical traffic, long initialization, scale before load arrives" | **Predictive scaling** (+ target tracking) | Dự báo 48 giờ, cần ≥ 24 giờ dữ liệu | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "application takes minutes to boot, pre-initialized instances" | **Warm pool + lifecycle hook** | Chỉ trả phí volume khi Stopped | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "run script before instance is in service / before termination" | **Lifecycle hook** | `Pending:Wait` / `Terminating:Wait` | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "queue depth, SQS, scale workers" | **Backlog per instance** (custom metric) | `ApproximateNumberOfMessagesVisible` không dùng trực tiếp | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "instance fails system status check, same private IP and ID" | **EC2 automatic recovery** | Giữ ID, IP, EBS | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "ASG not replacing hung application, ELB health checks" | **Health check type ELB** | Mặc định chỉ EC2 status | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "roll back failed container deployment automatically" | **ECS deployment circuit breaker** | Rolling update controller | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "thundering herd, retry storm, throttled by dependency" | **Exponential backoff + jitter** | Làm lệch pha client | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "one tenant/function exhausting resources" | **Bulkhead**: reserved concurrency, hàng đợi/ASG riêng | Cô lập blast radius | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "limit requests per customer/API key" | **API Gateway usage plan + throttling** | Token bucket, 429 | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "patch 2,000 instances without outage, stop if too many errors" | Automation/Run Command **rate control** | Gián đoạn hàng loạt an toàn | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "require approval before running" | **`aws:approve`** trong runbook, change calendar | Con người trong vòng lặp | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "scheduled EC2 retirement across all accounts" | **AWS Health organizational view + EventBridge** | Một nơi cho cả org | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "approaching service quota" | **Service Quotas**, alarm `SERVICE_QUOTA` | Cảnh báo sớm | [5.4 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#từ-khoá-đề--đáp-án) |
| "complex routing by content, replay, cross-account bus" | **EventBridge** (không SNS) | Mặc định thử 24 giờ/185 lần rồi bỏ nếu không có DLQ | [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |

# 14. IaC và CI/CD

| Cụm từ trong đề | Nghĩ ngay tới | Vì sao | Nguồn |
|---|---|---|---|
| "preview changes, avoid accidentally replacing the database" | **Change set** (+ stack policy) | Xem Replacement trước execute | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "prevent data loss when the stack is deleted" | `DeletionPolicy: Retain/Snapshot` (+ `UpdateReplacePolicy`) | Giữ/chụp snapshot | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "block non-compliant resources before they are created" | **CloudFormation Hooks** | Proactive, FAIL mode | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "developers use CDK, fail the build on insecure constructs" | **cdk-nag / Aspects** | Kiểm tra lúc synth | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "resources created manually must be prevented" | **SCP** (`aws:CalledVia`) / service role | Hooks không thấy tạo tay | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "detect configuration changes made outside CloudFormation" | **Drift detection** | Detective | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "bring drifted resources back to the template" | **Drift-aware change set (`REVERT_DRIFT`)** | So 3 bên | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "existing manually created VPC, LEAST effort to manage with IaC" | **IaC generator + resource import** | Không tạo lại | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "no plaintext secrets in the template" | **Dynamic reference** `{{resolve:...}}` | Template chỉ chứa tham chiếu | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "new accounts automatically receive the baseline" | **StackSets service-managed + auto-deployment** | Trigger khi account vào OU | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "deploy to all accounts in an OU from a member account" | **Delegated administrator** cho StackSets | Không dùng management account | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "stack instances not created, IAM role has custom name" | `CAPABILITY_NAMED_IAM` | Thiếu capability | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "stop deployment if too many accounts fail" | **FailureTolerance + ConcurrencyMode** | Operation preferences | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "unit test the infrastructure, loops and classes" | **CDK** | Imperative authoring | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "self-service catalog of approved products" | **Service Catalog** | Portfolio + launch constraint | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) |
| "pipeline in central account deploys to workload accounts" | **Role cross-account (`roleArn`) + KMS CMK** artifact bucket | Role delegation | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "AccessDenied decrypting artifacts in target account" | Bucket dùng `aws/s3` → chuyển sang **CMK** + key policy | AWS managed key không chia sẻ | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "build once, promote the same artifact" | Artifact bất biến, tham chiếu **digest** | Cái được test = cái được chạy | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "fail the build if critical CVEs" | **Inspector SBOM Generator + Scan API** | Cổng trong pipeline | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "only signed container images may run on EKS" | **Notation + AWS Signer** + Kyverno/Ratify | Xác minh chữ ký ở admission | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "only approved Lambda code may be deployed" | **Lambda code signing (Enforce)** | Chữ ký từ signing profile | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "automatically sign images when pushed to ECR" | **ECR managed signing** | Rule theo tên repository | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "shift 10% of traffic, then the rest after 5 minutes" | **Canary** | `LambdaCanary10Percent5Minutes` / ECS canary | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "increase traffic evenly every few minutes" | **Linear** | Tăng bậc cố định | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "instant rollback, switch back traffic" | **Blue/green** | Giữ môi trường cũ | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "no capacity loss during Beanstalk deploy, easy rollback" | **Immutable** (hoặc rolling with additional batch) | ASG mới tách biệt | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "test new version with part of traffic on Beanstalk" | **Traffic splitting** | Cần ALB | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "roll back automatically when error rate rises" | **CloudWatch alarm** gắn CodeDeploy/ECS/AppConfig | Rollback theo alarm | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| "feature enabled gradually without redeploying" | **AppConfig feature flags** | Tách release khỏi deploy | [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |

# 15. Qualifier: ràng buộc quyết định đáp án

Qualifier thường là nơi hai phương án "đều chạy được" bị tách ra. Bảng dưới là **thiên hướng** (không phải luật): kiểm tra thêm điều kiện đi kèm trong đề.

| Qualifier trong đề | Thiên hướng đáp án | Ví dụ điển hình | Cảnh giác | Nguồn |
|---|---|---|---|---|
| **LEAST operational overhead** | Dịch vụ managed/serverless, cấu hình một lần ở cấp tổ chức | Fargate · EKS Auto Mode · Control Tower · Identity Center · S3 Tables · Lake Formation LF-Tags · Aurora Serverless · log centralization rules · StackSets auto-deployment · Pod Identity | Tự dựng trên EC2, script Lambda "keo dán", cấu hình từng account | [1.1 Từ khoá](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#từ-khoá-đề--đáp-án) · [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) · [5.3 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#từ-khoá-đề--đáp-án) |
| **MOST cost-effective** | Đổi độ trễ/linh hoạt lấy giá; dùng đúng loại cam kết; bỏ truyền dữ liệu thừa | Batch/Flex (LLM) · Spot · gateway endpoint · Intelligent-Tiering · Express (idempotent, ngắn) · CRR có filter · Compute SP | Global tables cho DR RPO giờ; mua SP trước khi rightsizing; Interface endpoint cho S3 trong VPC | [3.1 Từ khoá](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#từ-khoá-đề--đáp-án) · [3.2 Từ khoá](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#từ-khoá-đề--đáp-án) · [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| **minimal downtime / near-zero downtime** | Replication liên tục + cutover; blue/green; failover tự động | DMS full load + CDC · MGN · blue/green · Aurora switchover (có kế hoạch) | Export/import một lần; Route 53 đổi tay | [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) · [5.2 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#từ-khoá-đề--đáp-án) |
| **no code changes / minimal changes** | Giữ giao thức/API cũ | Amazon MQ · DAX · ALB OIDC auth · Service Connect · rehost MGN · Babelfish · Aurora write forwarding | Refactor, đổi SDK | [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) · [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) · [4.1 Từ khoá](../D4-resilience-migration/4.1-chien-luoc-migration.md#từ-khoá-đề--đáp-án) |
| **near-real-time** | Streaming/replication, không batch | Kinesis/Firehose · zero-ETL · subscription filter · log centralization | Export task (batch, tới ~12 giờ); Glue crawler theo giờ | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) · [1.5 Từ khoá](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#từ-khoá-đề--đáp-án) |
| **highly available / fault tolerant** | Nhiều AZ, bỏ single point of failure | Multi-AZ · NAT mỗi AZ · ≥ 2 CGW · ≥ 2 HSM ≥ 2 AZ · DX hai location | LAG cùng location; một NAT cho 3 AZ; EBS (mặc định một AZ) | [4.3 §3](../D4-resilience-migration/4.3-business-continuity.md#3-kiến-trúc-chịu-lỗi-kỹ-thuật-dư-thừa-fault-tolerance-self-healing-skill-433) · [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| **RTO/RPO bằng giây hoặc 0** | Active/active hoặc replication đồng bộ | DynamoDB MRSC · Aurora DSQL · DRS (RPO giây) · warm standby | Aurora Global "RPO = 0" (sai: RPO giây; chỉ switchover có kế hoạch = 0) | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) · [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) |
| **cheapest DR, RTO hours** | Backup and restore / pilot light | AWS Backup cross-Region, IaC | Active/active | [4.2 §1.4](../D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo) |
| **data residency / must stay in Region** | Region deny + chặn replication; geographic CRIS; XKS nếu AWS không được giữ khoá | SCP · Control Tower Region deny · geographic inference profile | Global inference profile; MRK; Security Hub cross-Region aggregation (copy finding) | [2.4 Từ khoá](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#từ-khoá-đề--đáp-án) |
| **immutable / tamper-proof / WORM / "even root"** | **Compliance mode** | Object Lock compliance · Vault Lock compliance · snapshot lock | Governance mode; Recycle Bin (chỉ khôi phục) | [4.3 Từ khoá](../D4-resilience-migration/4.3-business-continuity.md#từ-khoá-đề--đáp-án) |
| **least privilege** | Quyền hẹp, điều kiện, ABAC, unused-access analysis | Permissions boundary · session policy · Access Analyzer | Wildcard trên `root` trust; boundary "cấp quyền" | [2.1 Từ khoá](../D2-bao-mat-governance/2.1-identity-federation.md#từ-khoá-đề--đáp-án) |
| **prevent (chặn) vs detect (phát hiện)** | Preventive: SCP/RCP/Hooks/declarative. Detective: Config/Security Hub/Access Analyzer | "ensure no resource…" → SCP/RCP; "identify/report…" → Config | Config rule không chặn; cdk-nag không bảo vệ toàn tổ chức | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| **centrally / across all accounts** | Delegated administrator, org-level policy/rule | Org trail · org conformance pack · backup policy · patch policy | Aggregator (chỉ đọc); từng account tự làm | [2.3 Từ khoá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#từ-khoá-đề--đáp-án) |
| **automatically for new accounts** | Service-managed + auto-enable | StackSets auto-deployment · GuardDuty auto-enable · Control Tower | Self-managed StackSets | [5.1 Từ khoá](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#từ-khoá-đề--đáp-án) · [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| **do not traverse the Internet / private** | PrivateLink · VPC endpoint · DX · private connectivity cho MGN/DRS | Interface endpoint · transit VIF · data routing private IP | Gateway endpoint từ on-prem (không được) | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) · [4.1 §2.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi) |
| **static IP / allowlist** | NLB (EIP) · Global Accelerator · Transfer Family VPC endpoint + EIP | | CloudFront (dải IP lớn thay đổi) | [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) · [1.3 Từ khoá](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#từ-khoá-đề--đáp-án) |
| **hundreds/thousands of accounts/VPCs** | Cấu hình theo thuộc tính/policy, không từng cái | LF-Tags · TGW · Cloud WAN · Route 53 Profiles | Named-resource grant, peering mesh | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) · [1.4 Từ khoá](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#từ-khoá-đề--đáp-án) |
| **overlapping CIDR** | PrivateLink / Lattice / private NAT | | Peering, TGW thuần | [1.4 §1.6](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập) |
| **unpredictable / spiky workload** | On-demand · serverless · Kinesis on-demand · MSK Serverless | DynamoDB on-demand · Aurora Serverless v2 | Provisioned Throughput; Reserved/SP cho tải thưa | [3.4 Từ khoá](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#từ-khoá-đề--đáp-án) · [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| **steady-state, predictable, 1–3 năm** | Cam kết: SP/RI/reserved capacity/PT | Compute SP · Database SP · DynamoDB reserved | On-demand; ODCR để trống (vẫn tính tiền) | [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) |
| **interruption-tolerant / fault-tolerant batch** | Spot | Spot Fleet/ASG mixed, EMR task nodes | Spot cho DB chính, job không checkpoint | [3.1 §1.5](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt) |
| **guarantee capacity** | ODCR / zonal RI / Capacity Blocks (GPU) | | Savings Plans (không giữ chỗ) | [3.1 §1.4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#14-capacity-based-odcr-capacity-blocks-và-provisioned-capacity) |
| **audit / compliance evidence** | CloudTrail · Config · Artifact (phần AWS) · Security Hub CSPM | Invocation logging (nội dung AI) | CloudTrail không có prompt/response | [2.4 §5](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#5-thu-thập-bằng-chứng-tuân-thủ-và-báo-cáo) |
| **temporary credentials / no long-term keys** | STS: Roles Anywhere · OIDC · Pod Identity · Cognito identity pool | | IAM user + access key | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| **vendor-neutral / avoid lock-in** | OpenTelemetry/ADOT · EKS/Kubernetes · Iceberg · MSK | | X-Ray SDK (maintenance) | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) · [1.1 §6.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks) |
| **human approval / human in the loop** | Step Functions Standard `.waitForTaskToken` | AgentCore Policy cho hành động có cấu trúc | Express; system prompt "cấm" | [2.5 §3.4](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế) |
| **real users vs synthetic** | RUM (người dùng thật) vs canary (chủ động) | | RUM khi không có traffic | [5.3 §6](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536) |
| **root cause / "why was it denied"** | Evaluation logic IAM: Deny rõ > Allow; SCP/RCP/boundary là trần | | "SCP cấp quyền" | [2.1 §3.1](../D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu) |

---

## ✅ Mẹo quét đề trong 20 giây

1. Tìm **chủ ngữ** (ai/cái gì cần bảo vệ, di chuyển, tối ưu) và **một ràng buộc quyết định** (qualifier ở mục 15).
2. Tra bảng mục chủ đề tương ứng; nếu hai đáp án cùng khớp, dùng qualifier hoặc bảng so sánh ở [X3](X3-so-sanh-dich-vu.md).
3. Gạch phương án chứa **dịch vụ đã đóng khách mới / hết hỗ trợ / ngoài phạm vi C03** (App Mesh, Migration Hub/ADS, Incident Manager, AWS Audit Manager (dịch vụ riêng, khác Backup Audit Manager), CloudTrail Lake, Snow Family, Macie...) trừ khi đề nêu rõ ngữ cảnh khách hàng hiện hữu. Danh sách bẫy: [X4](X4-bay-thuong-gap.md).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
