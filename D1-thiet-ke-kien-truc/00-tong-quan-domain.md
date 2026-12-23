# 🏗️ Domain 1 — Tổng quan: Architecture Design and Implementation Built for the Cloud
> Trọng số **25%** (khoảng **16 trên 65** câu tính điểm) · 5 task, 36 skill · Đọc file này trước, rồi đi vào từng task file. Điểm đỗ SAP-C03 là 750; đề 75 câu (65 tính điểm, 10 không tính), 180 phút.

## 🎯 Domain 1 kiểm tra điều gì

Domain 1 là domain "xây mới": cho một bài toán kinh doanh có nhiều ràng buộc (độ trễ, thứ tự, RPO/RTO, chi phí, vận hành, tuân thủ, đa tài khoản, đa Region), bạn phải **chọn đúng khối xây dựng** và **ghép chúng lại** mà không vi phạm một giới hạn nào của dịch vụ. Khác với Domain 2 (bảo mật, governance) hay Domain 4 (resilience, migration), ở đây câu hỏi thường bắt đầu bằng "A company is designing / building a new..." và đáp án đúng là kiến trúc ít vận hành nhất đáp ứng đủ ràng buộc.

Ba điểm khác biệt so với SAA:
- **Chiều sâu về giới hạn và tương tác**: không đủ để biết "Direct Connect nối on-prem với VPC"; phải biết private VIF khác transit VIF, DX gateway không định tuyến giữa các association, longest prefix thắng mọi thứ trong BGP.
- **Nội dung mới ở C03**: 17 trên 36 skill là mới (toàn bộ 1.2 về GenAI/AI agent/RAG/ML inference, hybrid compute, IPv6, lakehouse/Iceberg, data sharing, service mesh, durable execution, multi-tenant...). Đề C03 sẽ ưu tiên chúng hơn so với bộ đề cũ C02.
- **Đa tài khoản là mặc định**: hầu hết kiến trúc phải chạy trong AWS Organizations với nhiều account và nhiều Region (event bus xuyên account, TGW chia sẻ bằng RAM, Lake Formation xuyên account, Bedrock trong account riêng).

## 📋 Bản đồ task, file và skill

| Task | File | Số skill (mới ở C03) | Chủ đề lõi | Dịch vụ trọng tâm |
|---|---|---|---|---|
| 1.1 | [1.1-kien-truc-cloud-native.md](1.1-kien-truc-cloud-native.md) | 13 (7) | Event-driven, stateless, serverless pipeline, workflow, container, service mesh, ingress, edge, WebSocket, multi-tenant | EventBridge, SQS, SNS, Kinesis, Lambda, Step Functions, ECS/EKS/Fargate, ECR, VPC Lattice, ALB/NLB, API Gateway, CloudFront, Cognito |
| 1.2 | [1.2-tich-hop-ai-ml.md](1.2-tich-hop-ai-ml.md) | 4 (4) | GenAI, AI agent, ML inference, RAG | Bedrock (Guardrails, inference profile), AgentCore, Knowledge Bases, SageMaker AI, OpenSearch, S3 Vectors |
| 1.3 | [1.3-hybrid-cloud.md](1.3-hybrid-cloud.md) | 5 (1) | Kết nối hybrid, đồng bộ dữ liệu, modernize legacy, DNS hybrid, hybrid compute | Direct Connect, Site-to-Site VPN, DataSync, Storage Gateway, Transfer Family, Amazon MQ, Route 53 Resolver, Outposts, Local Zones, EKS Hybrid Nodes |
| 1.4 | [1.4-kien-truc-mang.md](1.4-kien-truc-mang.md) | 5 (1) | Multi-VPC, VPC/IPAM, bảo mật mạng, IPv6, định tuyến toàn cầu | Transit Gateway, PrivateLink, peering, Cloud WAN, IPAM, Network Firewall, GWLB, WAF, Route 53, Global Accelerator |
| 1.5 | [1.5-du-lieu-luu-tru-database.md](1.5-du-lieu-luu-tru-database.md) | 7 (3) | Lakehouse, pipeline phân tích, chọn database, HA/multi-Region, lưu trữ, cache, data sharing | S3, Iceberg/S3 Tables, Lake Formation, Glue, Redshift, Athena, MSK, RDS, Aurora, DynamoDB, EBS/EFS/FSx, ElastiCache, DAX, Clean Rooms |

Phân công sở hữu nội dung (tránh học lặp): Transit Gateway, PrivateLink, peering, Cloud WAN, Route 53 routing và Global Accelerator nằm ở **1.4**; Direct Connect, VPN và Route 53 Resolver nằm ở **1.3**; CloudFront và Step Functions ở **1.1**; Bedrock, AgentCore, RAG ở **1.2**; Lake Formation, Glue Data Catalog, Clean Rooms, DynamoDB global tables, Aurora Global Database ở **1.5**. Application Recovery Controller (ARC) thuộc Task 4.2.

### Skill mới ở C03 cần học kỹ

| Skill | Nội dung | Vào mục |
|---|---|---|
| 1.1.3, 1.1.4 | Pipeline serverless; durable execution (Step Functions, durable Lambda functions) | [1.1 mục 3](1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless), [1.1 mục 4](1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) |
| 1.1.7, 1.1.8 | Service mesh (VPC Lattice, Service Connect); ECR scan/lifecycle | [1.1 mục 7](1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking), [1.1 mục 8](1.1-kien-truc-cloud-native.md#8-quản-lý-container-image-với-ecr) |
| 1.1.10, 1.1.12, 1.1.13 | Ingress ALB/NLB/API Gateway; WebSocket/pub-sub; multi-tenant | [1.1 mục 10](1.1-kien-truc-cloud-native.md#10-ingress-pattern-alb-nlb-lb-controller-api-gateway), [mục 12](1.1-kien-truc-cloud-native.md#12-real-time-websocket-và-publish-subscribe), [mục 13](1.1-kien-truc-cloud-native.md#13-kiến-trúc-multi-tenant-và-tenant-isolation) |
| 1.2.1 đến 1.2.4 | Toàn bộ GenAI, agent, SageMaker AI inference, RAG | [1.2 mục 1](1.2-tich-hop-ai-ml.md#1-tích-hợp-generative-ai-với-amazon-bedrock-skill-121) đến [mục 4](1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124) |
| 1.3.5 | Hybrid compute (Outposts, Local Zones, EKS Anywhere/Hybrid Nodes, ECS Anywhere) | [1.3 mục 5](1.3-hybrid-cloud.md#5-mẫu-hybrid-compute-skill-135-mới-ở-c03) |
| 1.4.4 | IPv6 và dual-stack | [1.4 mục 4](1.4-kien-truc-mang.md#4-chiến-lược-áp-dụng-ipv6-và-migrate-dual-stack-skill-144-mới-ở-c03) |
| 1.5.1, 1.5.2, 1.5.7 | Lakehouse/Iceberg; pipeline batch và real-time; catalog và data sharing | [1.5 mục 1](1.5-du-lieu-luu-tru-database.md#1-data-lake-và-lakehouse-s3-iceberg-lake-formation-redshift-spectrum), [mục 2](1.5-du-lieu-luu-tru-database.md#2-pipeline-phân-tích-batch-và-real-time), [mục 7](1.5-du-lieu-luu-tru-database.md#7-data-catalog-và-chia-sẻ-dữ-liệu-xuyên-tài-khoản-glue-lake-formation-clean-rooms) |

## 🗺️ Bản đồ các vùng quyết định hay ra đề

```mermaid
flowchart TD
  D1["Domain 1: xây kiến trúc cho cloud"]
  D1 --> A["Ứng dụng và tích hợp"]
  D1 --> B["Mạng và kết nối"]
  D1 --> C["Dữ liệu"]
  D1 --> E["AI/ML"]
  A --> A1["Messaging: SQS FIFO, SNS, EventBridge, Kinesis"]
  A --> A2["Workflow: Step Functions Standard hay Express"]
  A --> A3["Compute: Lambda, Fargate, EKS, concurrency"]
  A --> A4["Ingress và edge: ALB, NLB, API Gateway, CloudFront"]
  B --> B1["On-prem: Direct Connect, VPN, DXGW, TGW"]
  B --> B2["Giữa VPC: peering, TGW, PrivateLink, Cloud WAN"]
  B --> B3["Bảo vệ: SG, NACL, Network Firewall, GWLB, WAF"]
  B --> B4["Toàn cầu: Route 53, Global Accelerator"]
  C --> C1["Chọn database: RDS, Aurora, DynamoDB, Redshift"]
  C --> C2["Multi-Region: Aurora Global, global tables"]
  C --> C3["Lake: S3, Iceberg, Lake Formation, Clean Rooms"]
  C --> C4["Lưu trữ và cache: EBS, EFS, FSx, ElastiCache, DAX"]
  E --> E1["Bedrock: model, guardrail, inference profile"]
  E --> E2["Agent: AgentCore, Knowledge Bases"]
  E --> E3["SageMaker AI endpoint, RAG"]
```

Mười vùng quyết định xuất hiện nhiều nhất, kèm câu hỏi nên tự đặt:

| # | Vùng quyết định | Câu hỏi tự đặt | Đọc |
|---|---|---|---|
| 1 | Hàng đợi hay bus hay stream | Cần thứ tự, replay, fan-out, lọc theo nội dung hay chỉ tách rời? | [1.1 §1.1](1.1-kien-truc-cloud-native.md#11-ba-câu-hỏi-cần-trả-lời-khi-thiết-kế-messaging) |
| 2 | Workflow | Có thao tác không idempotent, human approval, chạy lâu hơn 5 phút không? | [1.1 mục 4](1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) |
| 3 | Service-to-service | Chỉ ECS cùng Region (Service Connect) hay trộn Lambda/EC2/EKS, nhiều VPC (VPC Lattice)? | [1.1 mục 7](1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) |
| 4 | DX hay VPN, mức dự phòng | Mất một thiết bị, một location hay cả Region còn chịu được không? | [1.3 §1.3](1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit) |
| 5 | Kết nối giữa VPC | Bao nhiêu VPC, có chồng CIDR không, cần route table riêng cho từng nhóm không? | [1.4 §1.1](1.4-kien-truc-mang.md#11-chọn-công-cụ-kết-nối-bảng-tổng) |
| 6 | Kiểm tra lưu lượng | Inspection tập trung (TGW + Network Firewall hay GWLB) hay phân tán từng VPC? | [1.4 mục 3](1.4-kien-truc-mang.md#3-kiến-trúc-bảo-mật-mạng-kiểm-tra-lọc-bảo-vệ-lớp-ứng-dụng-skill-143) |
| 7 | Định tuyến toàn cầu | Failover phải nhanh hơn TTL không? Có ràng buộc pháp lý theo vị trí không? | [1.4 mục 5](1.4-kien-truc-mang.md#5-chiến-lược-định-tuyến-lưu-lượng-toàn-cầu-cho-ứng-dụng-multi-region-skill-145) |
| 8 | Database | Access pattern, tính nhất quán, RPO/RTO, có cần ghi ở nhiều Region không? | [1.5 mục 3](1.5-du-lieu-luu-tru-database.md#3-chọn-database-theo-workload), [mục 4](1.5-du-lieu-luu-tru-database.md#4-scale-database-và-high-availability-multi-az-read-replica-multi-region) |
| 9 | Chia sẻ dữ liệu | Trong tổ chức (Lake Formation) hay với đối tác không tin nhau (Clean Rooms)? | [1.5 mục 7](1.5-du-lieu-luu-tru-database.md#7-data-catalog-và-chia-sẻ-dữ-liệu-xuyên-tài-khoản-glue-lake-formation-clean-rooms) |
| 10 | GenAI | Dùng model có sẵn, RAG hay agent? Dữ liệu được rời Region/biên giới không? | [1.2 mục 1](1.2-tich-hop-ai-ml.md#1-tích-hợp-generative-ai-với-amazon-bedrock-skill-121), [mục 4](1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124) |

## 💡 Mẹo chung của domain

1. **Đọc ràng buộc trước, dịch vụ sau.** Gạch chân mọi con số và từ khoá: "ordering", "exactly once", "RPO of zero", "sub-second failover", "no changes to application code", "LEAST operational overhead", "data must not leave the country". Mỗi từ loại bỏ một nửa phương án.
2. **Managed và serverless thắng tự dựng.** Khi đề nói "least operational overhead", ưu tiên dịch vụ managed (EventBridge Pipes, Step Functions, Fargate, Aurora Serverless, Athena, Lake Formation, DataSync) hơn việc tự chạy EC2.
3. **Tìm giới hạn cứng làm loại phương án.** Những con số bạn nên nhớ vì chúng thường là "chốt chặn": FIFO dedup 5 phút, Express workflow 5 phút, API Gateway REST 29 giây mặc định và payload 10 MB, WebSocket idle 10 phút/tối đa 2 giờ, MRSC đúng 3 Region, Lambda tối đa 30 phút mỗi lần gọi.
4. **Phân biệt "cùng account/Region" với "xuyên account/Region".** Nhiều dịch vụ có hạn chế xuyên ranh giới: EventBridge không forward bước thứ ba, Service Connect chỉ trong một Region, vector store Aurora phải cùng account với Knowledge Base, log Bedrock phải cùng account và Region.
5. **Định tuyến mạng: nhớ thứ tự quyết định.** Longest prefix match, rồi static/propagated route theo luật của từng loại gateway, rồi local preference BGP, rồi AS_PATH, rồi MED. Phân tích "gói đi đường nào" trước khi chọn đáp án.
6. **Nhất quán và RPO là cặp đánh đổi.** RPO 0 xuyên Region chỉ có ở DynamoDB MRSC (hoặc switchover có kế hoạch của Aurora Global Database); mọi thứ bất đồng bộ có RPO tính bằng giây.
7. **Chú ý "mới" và "legacy".** Đề C03 dùng tên mới (Amazon SageMaker AI, AWS Security Hub CSPM, VPC Lattice, AgentCore). Dịch vụ đã đóng cho khách mới hoặc hết hỗ trợ (App Mesh sau 30/09/2026, Bedrock Agents Classic, Timestream for LiveAnalytics, FSx File Gateway) hiếm khi là đáp án đúng.
8. **Cô lập không phải là xác thực.** Cognito group hay IAM role đơn thuần chưa phải tenant isolation; cần cơ chế thực thi (IAM động, row-level security, khoá KMS riêng).
9. **Với phương án chọn hai (Choose TWO):** hai đáp án phải bổ sung nhau (ví dụ: một cái cho kết nối, một cái cho dự phòng), không phải hai cách làm cùng một việc.
10. **Kiểm tra từng phương án nhiễu theo một lỗi duy nhất:** sai giới hạn, sai phạm vi (account/Region), sai giao thức (TCP/UDP, IPv4/IPv6), sai tên dịch vụ, hay thừa vận hành.

## ⚠️ 15 bẫy lớn nhất của Domain 1

Mỗi bẫy dẫn tới mục giải thích đầy đủ. Mỗi task file còn có danh sách bẫy riêng ở cuối: [1.1](1.1-kien-truc-cloud-native.md#bẫy-thường-gặp), [1.2](1.2-tich-hop-ai-ml.md#bẫy-thường-gặp), [1.3](1.3-hybrid-cloud.md#bẫy-thường-gặp), [1.4](1.4-kien-truc-mang.md#bẫy-thường-gặp), [1.5](1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp).

| # | Bẫy ("nghe đúng nhưng sai vì...") | Học ở |
|---|---|---|
| 1 | SQS FIFO bảo đảm thứ tự **toàn queue**. Sai: chỉ trong từng message group; dedup chỉ trong 5 phút nên consumer vẫn phải idempotent. | [1.1 §1.2](1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| 2 | Reserved concurrency làm hết cold start hoặc giới hạn Lambda đọc SQS. Sai: cold start là việc của provisioned concurrency; giới hạn từ SQS dùng `MaximumConcurrency` ở event source mapping. | [1.1 mục 9](1.1-kien-truc-cloud-native.md#9-auto-scaling-cho-serverless-và-container) |
| 3 | Chuyển tiếp sự kiện qua bus trung gian đến account thứ ba. Sai: EventBridge chặn bước thứ ba (`THIRD_ACCOUNT_HOP_DETECTED`); thiết kế hub-and-spoke. | [1.1 mục 5](1.1-kien-truc-cloud-native.md#5-định-tuyến-sự-kiện-cross-account-và-cross-region) |
| 4 | Express workflow cho thanh toán vì rẻ. Sai: Express là at-least-once, tối đa 5 phút, không có `.sync`/callback; thao tác không idempotent cần Standard. | [1.1 mục 4](1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) |
| 5 | Dùng App Mesh cho ECS mới, hoặc Service Connect để nối mọi thứ. Sai: App Mesh hết hỗ trợ 30/09/2026; Service Connect chỉ ECS cùng namespace/Region, trộn Lambda/EC2/EKS và nhiều VPC thì dùng VPC Lattice. | [1.1 mục 7](1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) |
| 6 | Gắn private VIF vào Transit Gateway, hoặc hai VPC cùng một DX gateway thì nói chuyện được. Sai: TGW cần transit VIF; DXGW không định tuyến giữa các association. | [1.3 §1.4](1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan) |
| 7 | LAG đủ để chịu mất location; MACsec mã hoá end-to-end. Sai: LAG chỉ chống đứt link trong một location; MACsec chỉ lớp 2 trên cross-connect. | [1.3 §1.3](1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit), [§1.6](1.3-hybrid-cloud.md#16-mã-hoá-lưu-lượng-trên-direct-connect) |
| 8 | Prefix hẹp hơn qua VPN vẫn nhường DX nhờ BGP community. Sai: longest prefix thắng trước local preference/AS_PATH. | [1.3 §1.7](1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover) |
| 9 | Route 53 PHZ cùng tên public zone sẽ rơi về public khi thiếu bản ghi; on-prem hỏi thẳng VPC+2. Sai: PHZ che khuất (NXDOMAIN); on-prem phải qua inbound endpoint. | [1.3 mục 4](1.3-hybrid-cloud.md#4-dns-cho-môi-trường-hybrid-skill-134) |
| 10 | Peering bắc cầu (A-B, B-C nên A-C thông), cho phép CIDR chồng lấn, hoặc PrivateLink cho provider gọi ngược. Sai cả ba. | [1.4 §1.2](1.4-kien-truc-mang.md#12-vpc-peering), [§1.4](1.4-kien-truc-mang.md#14-aws-privatelink) |
| 11 | Quên appliance mode ở inspection VPC trên TGW; một NAT gateway cho ba AZ; SG chặn IP; NACL stateful. Sai: kết nối đứt ngẫu nhiên, NAT là zonal, SG chỉ allow, NACL stateless. | [1.4 §1.3](1.4-kien-truc-mang.md#13-transit-gateway-tgw), [mục 3](1.4-kien-truc-mang.md#3-kiến-trúc-bảo-mật-mạng-kiểm-tra-lọc-bảo-vệ-lớp-ứng-dụng-skill-143) |
| 12 | Route 53 failover là tức thì; geolocation không cần default record. Sai: phụ thuộc TTL và cache (cần nhanh hơn thì Global Accelerator); không khớp thì không có đáp án. | [1.4 mục 5](1.4-kien-truc-mang.md#5-chiến-lược-định-tuyến-lưu-lượng-toàn-cầu-cho-ứng-dụng-multi-region-skill-145) |
| 13 | Aurora Global Database cho RPO 0; nhầm switchover với failover; global tables luôn có strong read. Sai: bất đồng bộ nên RPO tính bằng giây; mặc định là MREC, strong chỉ với MRSC (đúng 3 Region, không TTL/LSI/transactions). | [1.5 §4.2](1.5-du-lieu-luu-tru-database.md#42-aurora-global-database), [§4.3](1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| 14 | Chia sẻ bằng bucket policy khi cần quyền cột/hàng; cấp quyền bảng từng cái; quên resource link; Clean Rooms thay cho chia sẻ nội bộ. Sai: dùng Lake Formation với LF-Tags, nhớ resource link; Clean Rooms dành cho bên không tin nhau. | [1.5 mục 7](1.5-du-lieu-luu-tru-database.md#7-data-catalog-và-chia-sẻ-dữ-liệu-xuyên-tài-khoản-glue-lake-formation-clean-rooms) |
| 15 | Bật Bedrock Agents Classic cho dự án mới; SCP chỉ chặn vài Region nhưng vẫn dùng cross-Region inference; Global inference profile khi có data residency. Sai: dùng AgentCore; request lỗi nếu một Region đích bị chặn; Global có thể xử lý ở bất kỳ Region thương mại. | [1.2 §2.2](1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore), [§1.4](1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) |

## 🧩 10 tình huống tổng hợp xuyên task

Mỗi tình huống ghép nhiều task; thử tự giải trước khi đọc phần phân tích.

### TH1. Pipeline đơn hàng đa tài khoản (1.1)
**Bối cảnh.** Một sàn thương mại điện tử có 30 account dịch vụ. Đơn của cùng một khách phải được xử lý đúng thứ tự, thanh toán không được trừ tiền hai lần, và đội kiểm toán muốn nhận mọi sự kiện đơn hàng ở một account trung tâm với ít vận hành nhất.
**Phân tích.** Thứ tự theo khách: SQS FIFO với `MessageGroupId` là mã khách (hoặc Kinesis với partition key). Thanh toán không idempotent: Step Functions **Standard** với idempotency token, không phải Express. Kiểm toán: mỗi account đẩy sự kiện lên bus trung tâm bằng EventBridge cross-account (hub-and-spoke, không chuyển tiếp qua bus thứ ba), rule lọc theo trường `account`.
**Đáp án.** FIFO + Step Functions Standard + EventBridge bus trung tâm. Dedup FIFO chỉ 5 phút nên vẫn cần consumer idempotent. Học: [1.1 mục 1](1.1-kien-truc-cloud-native.md#1-event-driven-và-messaging), [mục 4](1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution), [mục 5](1.1-kien-truc-cloud-native.md#5-định-tuyến-sự-kiện-cross-account-và-cross-region).

### TH2. Trung tâm dữ liệu nối AWS với yêu cầu chịu mất location (1.3 + 1.4)
**Bối cảnh.** Ngân hàng cần kết nối 10 Gbps tới 12 VPC trong nhiều account, chịu được mất một Direct Connect location, có đường backup rẻ, và máy on-prem phải phân giải được tên trong private hosted zone.
**Phân tích.** Dự phòng location: hai DX location độc lập (mô hình maximum resiliency), không phải một LAG. Nhiều VPC nhiều account: DX gateway + **transit VIF** + Transit Gateway chia sẻ bằng RAM. Backup rẻ: Site-to-Site VPN qua BGP vào cùng TGW (đừng quảng bá prefix cụ thể hơn qua VPN vì longest prefix thắng). DNS: Route 53 Resolver **inbound endpoint** (on-prem hỏi AWS) và outbound endpoint (AWS hỏi on-prem), đặt tập trung ở shared services VPC và chia sẻ rule.
**Đáp án.** 2 DX location + DXGW + TGW + VPN backup (BGP) + Resolver endpoints tập trung. Học: [1.3 mục 1](1.3-hybrid-cloud.md#1-kết-nối-hybrid-có-dự-phòng-và-failover-skill-131), [mục 4](1.3-hybrid-cloud.md#4-dns-cho-môi-trường-hybrid-skill-134), [1.4 §1.3](1.4-kien-truc-mang.md#13-transit-gateway-tgw).

### TH3. Sáp nhập công ty trùng dải CIDR (1.4)
**Bối cảnh.** Sau sáp nhập, hai VPC của hai công ty cùng dùng 10.0.0.0/16. Ứng dụng của công ty A chỉ cần gọi đúng một dịch vụ nội bộ của công ty B qua TCP. Yêu cầu: không đánh số lại, ít thay đổi nhất.
**Phân tích.** Peering và TGW đều không dùng được khi CIDR chồng lấn. Chỉ cần một dịch vụ, một chiều, TCP: **PrivateLink** (endpoint service đặt sau NLB ở bên B, interface endpoint ở bên A). Về dài hạn, dùng IPAM để tránh lặp lại (nhớ rằng quản lý IPv4 private nhiều account cần IPAM Advanced).
**Đáp án.** PrivateLink; IPAM + SCP ngăn trùng CIDR cho tương lai (AWS Config chỉ phát hiện sau). Học: [1.4 §1.6](1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập), [§2.3](1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam).

### TH4. Egress và inspection tập trung (1.4)
**Bối cảnh.** Tổ chức 80 account cần mọi lưu lượng ra Internet đi qua firewall có kiểm tra sâu và lọc theo tên miền, với ít thiết bị phải vận hành, và không được làm đứt kết nối khi chạy nhiều AZ.
**Phân tích.** Mô hình Transit Gateway hub: inspection VPC có AWS Network Firewall (managed, domain filtering) hoặc GWLB nếu bắt buộc dùng appliance của bên thứ ba. Bật **appliance mode** trên attachment của inspection VPC để lưu lượng đi và về cùng AZ (nếu không firewall stateful thấy luồng bất đối xứng và kết nối đứt ngẫu nhiên). Tách route table để cô lập các nhóm. Mỗi AZ có NAT gateway riêng.
**Đáp án.** TGW + inspection VPC với Network Firewall, appliance mode bật. Học: [1.4 §1.3](1.4-kien-truc-mang.md#13-transit-gateway-tgw), [§3.2](1.4-kien-truc-mang.md#32-aws-network-firewall), [§3.3](1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb).

### TH5. Ứng dụng web active-active toàn cầu, failover dưới một phút (1.4 + 1.5 + 1.1)
**Bối cảnh.** Ứng dụng chạy ở hai Region, người dùng toàn cầu, failover phải nhanh hơn thời gian TTL của DNS, dữ liệu phiên và giỏ hàng cần ghi được ở cả hai Region, nội dung tĩnh cần độ trễ thấp.
**Phân tích.** Failover không phụ thuộc TTL và IP cố định cho client: **Global Accelerator** trước hai ALB (Route 53 failover bị cache chi phối). Ghi ở hai Region: DynamoDB **global tables** (MREC; last-writer-wins, chấp nhận được với giỏ hàng). Nếu đề đòi RPO 0 và đọc mạnh xuyên Region thì phải MRSC (đúng 3 Region), còn Aurora Global Database chỉ một writer. Nội dung tĩnh: CloudFront.
**Đáp án.** Global Accelerator + ALB mỗi Region + DynamoDB global tables + CloudFront. Học: [1.4 §5.3](1.4-kien-truc-mang.md#53-aws-global-accelerator-ga), [1.5 §4.3](1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables), [1.1 mục 11](1.1-kien-truc-cloud-native.md#11-kiến-trúc-edge-cloudfront-functions-và-lambdaedge).

### TH6. Data lake nhiều tài khoản, quyền theo cột, có đối tác (1.5)
**Bối cảnh.** Một tập đoàn có 40 account nghiệp vụ muốn một data lake trên S3; phân tích viên chỉ được xem cột không nhạy cảm; cần giao dịch ACID cho bảng đang được cập nhật; ngoài ra phải so khớp khách hàng chung với một đối tác mà hai bên không được lộ dữ liệu thô cho nhau.
**Phân tích.** ACID trên S3: bảng **Apache Iceberg** (Governed tables đã ngừng). Catalog và phân quyền: Glue Data Catalog + **Lake Formation** với LF-Tags (hàng trăm bảng nên không cấp từng bảng), chia sẻ xuyên account qua RAM, account nhận tạo **resource link** để Athena truy vấn được. Đối tác không tin nhau: **Clean Rooms**.
**Đáp án.** S3 + Iceberg + Glue + Lake Formation (LF-Tags, RAM, resource link) cho nội bộ; Clean Rooms cho đối tác. Học: [1.5 mục 1](1.5-du-lieu-luu-tru-database.md#1-data-lake-và-lakehouse-s3-iceberg-lake-formation-redshift-spectrum), [§7.3](1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation), [§7.5](1.5-du-lieu-luu-tru-database.md#75-aws-clean-rooms).

### TH7. Chatbot RAG đa tài khoản có kiểm soát (1.2)
**Bối cảnh.** Công ty châu Âu xây trợ lý hỏi đáp trên tài liệu nội bộ. Dữ liệu không được xử lý ngoài biên giới EU, phải che PII, đội nền tảng muốn ép mọi team dùng cùng guardrail và chặn model chưa được duyệt.
**Phân tích.** RAG: Bedrock Knowledge Base (S3 làm nguồn, vector store phù hợp; chú ý vector store customer-managed phải cùng account với KB). Data residency: inference profile **geographic** của EU (không phải Global). Chặn model: SCP/IAM deny `bedrock:InvokeModel*` trên model chưa duyệt (deny `aws-marketplace:Subscribe` không đủ). Ép guardrail: điều kiện `bedrock:GuardrailIdentifier` cho InvokeModel/Converse (không dùng cho RetrieveAndGenerate/InvokeAgent). Lưu ý invocation log vẫn chứa bản gốc chưa che.
**Đáp án.** KB + geographic inference profile + SCP + điều kiện guardrail. Học: [1.2 mục 1](1.2-tich-hop-ai-ml.md#1-tích-hợp-generative-ai-với-amazon-bedrock-skill-121), [mục 4](1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124).

### TH8. SaaS multi-tenant có tầng tiêu chuẩn và tầng quản lý chặt (1.1 + 1.5)
**Bối cảnh.** Nền tảng SaaS có hàng nghìn tenant nhỏ và vài khách hàng tài chính yêu cầu khoá mã hoá riêng và không chia sẻ hạ tầng. Chi phí tenant nhỏ phải thấp; một tenant không được đọc dữ liệu tenant khác.
**Phân tích.** Mô hình lai: **pooled** cho tenant nhỏ (một bảng DynamoDB, `tenantId` làm partition key, IAM động với điều kiện `dynamodb:LeadingKeys` từ ngữ cảnh tenant trong token Cognito) và **siloed** (account/bảng/khoá KMS riêng) cho khách tài chính. Nhớ rằng nhóm Cognito chỉ là danh tính, không phải cô lập. Noisy neighbor xử lý bằng usage plan ở API Gateway.
**Đáp án.** Pooled + IAM/RLS động cho tầng tiêu chuẩn, siloed + KMS riêng cho tầng chặt. Học: [1.1 mục 13](1.1-kien-truc-cloud-native.md#13-kiến-trúc-multi-tenant-và-tenant-isolation), [1.5 §3.4](1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập).

### TH9. Phân tích clickstream thời gian thực và batch (1.1 + 1.5)
**Bối cảnh.** Cửa hàng trực tuyến muốn dashboard gần thời gian thực và báo cáo hằng ngày. Đội đã có ứng dụng producer dùng Kafka API. Họ muốn ít quản lý máy chủ nhất.
**Phân tích.** Producer Kafka sẵn có và muốn giữ API: **Amazon MSK** (MSK Serverless nếu chấp nhận chỉ IAM auth, không ACL). Nếu không ràng buộc Kafka: Kinesis Data Streams (on-demand) rồi Data Firehose ghi vào S3 dạng Iceberg, Athena cho truy vấn ad hoc, Redshift khi BI đồng thời cao. Nguồn OLTP vào Redshift bằng zero-ETL thay cho ETL tự dựng. Chú ý hot partition key làm một shard quá tải dù bật on-demand.
**Đáp án.** MSK (do Kafka API) hoặc Kinesis + Firehose + S3/Iceberg + Athena/Redshift. Học: [1.5 mục 2](1.5-du-lieu-luu-tru-database.md#2-pipeline-phân-tích-batch-và-real-time), [1.1 mục 3](1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless).

### TH10. Modernize hệ thống legacy và workload cần độ trễ thấp tại nhà máy (1.3)
**Bối cảnh.** Nhà máy chạy hệ thống điều khiển dùng ActiveMQ/JMS và cần độ trễ một chữ số mili giây tới ứng dụng cloud; dữ liệu phải ở lại site theo quy định, nhưng công ty muốn quản lý bằng API AWS. Một hệ thống đối tác chỉ nhận REST.
**Phân tích.** Dữ liệu tại site + độ trễ thấp + API AWS: **Outposts** (Local Zone nằm trong metro của AWS, không phải datacenter của bạn). Legacy dùng JMS/ActiveMQ: **Amazon MQ** (giữ giao thức, gần như không sửa code). Biến đổi dữ liệu để đưa ra REST: API Gateway + Lambda trước hàng đợi. Nhớ: mất service link thì workload đang chạy vẫn tiếp tục nhưng mất điều khiển từ Region.
**Đáp án.** Outposts + Amazon MQ + API Gateway/Lambda cho biến đổi. Học: [1.3 mục 3](1.3-hybrid-cloud.md#3-mẫu-tích-hợp-để-hiện-đại-hoá-hệ-thống-legacy-bằng-biến-đổi-dữ-liệu-skill-133), [§5.1](1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2).

## 🔢 Số liệu đáng nhớ (đã đối chiếu docs, 12/2026)

| Dịch vụ | Số liệu | Hay dùng để loại phương án nào |
|---|---|---|
| SQS FIFO | Dedup trong cửa sổ 5 phút; thứ tự theo message group | "Exactly-once vĩnh viễn", "thứ tự toàn queue" |
| Step Functions | Standard: 25.000 event lịch sử mỗi execution; Express: tối đa 5 phút, at-least-once (async) | Thanh toán bằng Express; vòng lặp vô hạn |
| Lambda | Tối đa 30 phút mỗi lần gọi (trước đây 15 phút) | Phương án "chia nhỏ job vì Lambda chỉ chạy 15 phút" |
| API Gateway REST | Integration timeout mặc định 29 giây (API Regional/private xin nâng được), payload 10 MB | Upload lớn hoặc tác vụ lâu qua API Gateway |
| ALB | Idle timeout mặc định 60 giây (1 đến 4.000 giây) | Kết nối dài bị ngắt |
| API Gateway WebSocket | Idle 10 phút, tối đa 2 giờ, frame 32 KB | "Kết nối vô hạn" |
| VPC | Mặc định 5 CIDR IPv4 mỗi VPC (tăng tới 50); peering đang hoạt động mặc định 50 (tăng tới 125) | Mở rộng CIDR; hàng trăm VPC cần TGW |
| Public IPv4 | $0,005 mỗi giờ, kể cả idle | Giảm chi phí bằng IPv6 hoặc gom egress |
| Site-to-Site VPN | 1,25 Gbps mỗi tunnel (chuẩn); gộp băng thông bằng ECMP trên TGW | "VPN đạt 10 Gbps trên một tunnel" |
| DynamoDB MRSC | Đúng 3 Region; không TTL, LSI, transactions | Strong read đa Region với 2 hoặc 5 Region |
| Aurora Global Database | Replication bất đồng bộ (RPO tính bằng giây); chỉ switchover có kế hoạch mới RPO 0 | "RPO bằng 0 khi mất Region" |
| S3 | Ít nhất 3.500 ghi và 11.000 đọc mỗi giây mỗi partitioned prefix | "Phải random prefix" (đã lỗi thời) |

> Con số thay đổi theo thời gian; khi thi hãy tin vào logic ràng buộc hơn một con số đơn lẻ, và kiểm tra Service Quotas khi thiết kế thật.

## 🔑 Từ khoá đề → hướng nghĩ (xuyên task)

| Cụm trong đề | Nghĩ ngay tới | Học ở |
|---|---|---|
| "ordering per customer", "no duplicate processing" | SQS FIFO + message group, consumer idempotent | [1.1 mục 1](1.1-kien-truc-cloud-native.md#1-event-driven-và-messaging) |
| "orchestrate", "human approval", "retry with backoff" | Step Functions Standard (hoặc durable Lambda) | [1.1 mục 4](1.1-kien-truc-cloud-native.md#4-workflow-nhiều-bước-và-durable-execution) |
| "services in different VPCs/accounts/compute types" | VPC Lattice | [1.1 mục 7](1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) |
| "sub-second failover", "static anycast IP" | Global Accelerator | [1.4 §5.3](1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) |
| "thousands of VPCs", "transitive routing" | Transit Gateway, Cloud WAN | [1.4 §1.3](1.4-kien-truc-mang.md#13-transit-gateway-tgw), [§1.5](1.4-kien-truc-mang.md#15-aws-cloud-wan) |
| "overlapping CIDR", "expose one service" | PrivateLink | [1.4 §1.6](1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập) |
| "inspect all traffic", "third-party appliance" | Network Firewall, GWLB | [1.4 mục 3](1.4-kien-truc-mang.md#3-kiến-trúc-bảo-mật-mạng-kiểm-tra-lọc-bảo-vệ-lớp-ứng-dụng-skill-143) |
| "dedicated, consistent bandwidth", "private connectivity" | Direct Connect (VPN chỉ làm backup) | [1.3 mục 1](1.3-hybrid-cloud.md#1-kết-nối-hybrid-có-dự-phòng-và-failover-skill-131) |
| "on-premises resolves AWS private names" | Route 53 Resolver inbound endpoint | [1.3 mục 4](1.3-hybrid-cloud.md#4-dns-cho-môi-trường-hybrid-skill-134) |
| "low latency at the factory floor", "data stays on-site" | Outposts | [1.3 §5.1](1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) |
| "RPO of zero across Regions" | DynamoDB MRSC | [1.5 §4.3](1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| "column-level access across accounts" | Lake Formation + LF-Tags | [1.5 mục 7](1.5-du-lieu-luu-tru-database.md#7-data-catalog-và-chia-sẻ-dữ-liệu-xuyên-tài-khoản-glue-lake-formation-clean-rooms) |
| "partners must not see raw data" | AWS Clean Rooms | [1.5 §7.5](1.5-du-lieu-luu-tru-database.md#75-aws-clean-rooms) |
| "answers from company documents" | RAG với Bedrock Knowledge Bases | [1.2 mục 4](1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124) |
| "data must stay in the EU" | Geographic cross-Region inference profile | [1.2 §1.4](1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) |

## 🧭 Cây quyết định nhanh toàn domain

```mermaid
flowchart TD
  Q["Đề nói về điều gì?"] --> M{"Giao tiếp giữa các thành phần"}
  Q --> N{"Kết nối mạng"}
  Q --> Dt{"Dữ liệu"}
  M -->|"cần thứ tự, replay"| K["SQS FIFO hoặc Kinesis"]
  M -->|"lọc theo nội dung, xuyên account"| EB["EventBridge"]
  M -->|"nhiều bước, không idempotent"| SF["Step Functions Standard"]
  N -->|"on-prem ổn định"| DX["Direct Connect + VPN backup"]
  N -->|"nhiều VPC"| TG["Transit Gateway"]
  N -->|"một dịch vụ, CIDR trùng"| PL["PrivateLink"]
  N -->|"failover toàn cầu nhanh"| GA["Global Accelerator"]
  Dt -->|"quan hệ, một writer, đa Region"| AG["Aurora Global Database"]
  Dt -->|"key-value, ghi nhiều Region"| GT["DynamoDB global tables"]
  Dt -->|"phân tích ad hoc"| AT["Athena trên S3 + Iceberg"]
  Dt -->|"chia sẻ có kiểm soát"| LF["Lake Formation hoặc Clean Rooms"]
```

## 📚 Thứ tự học đề xuất

1. **1.1 Cloud-native (mục 1 đến 5)**: messaging, state, pipeline, workflow, event bus. Đây là ngôn ngữ chung của mọi kiến trúc phía sau.
2. **1.4 Mạng (mục 1 đến 3)**, rồi **1.3 mục 1 và 4**: mạng là chủ đề nhiều bẫy nhất; học theo thứ tự kết nối VPC, bảo vệ, rồi hybrid và DNS.
3. **1.5 Dữ liệu (mục 3 đến 6)**: chọn database, HA/multi-Region, lưu trữ, cache; sau đó mục 1, 2, 7 (lakehouse, pipeline, data sharing, đều là skill mới).
4. **1.1 mục 6 đến 13**: container, service mesh, ECR, auto scaling, ingress, edge, WebSocket, multi-tenant.
5. **1.2 AI/ML**: toàn bộ là skill mới; học sau khi đã vững nền, vì RAG dựa vào vector store (1.5) và đa tài khoản (SCP, RAM).
6. **1.3 mục 2, 3, 5** và **1.4 mục 4, 5**: đồng bộ dữ liệu, modernize, hybrid compute, IPv6, định tuyến toàn cầu.
7. Cuối cùng làm lại phần **Bẫy thường gặp** và **Câu hỏi tự luyện** của cả 5 file, rồi các tình huống tổng hợp ở trên.

Gợi ý phân bổ thời gian: khoảng 30% cho mạng và hybrid (1.3, 1.4), 30% cho dữ liệu (1.5), 25% cho cloud-native (1.1), 15% cho AI/ML (1.2), điều chỉnh theo điểm yếu của bạn.

## ✅ Checklist cho cả domain

- [ ] Giải thích được khi nào chọn SQS standard, SQS FIFO, SNS, EventBridge, Kinesis (thứ tự, replay, fan-out, lọc)
- [ ] Nhớ giới hạn của Step Functions Standard/Express, Lambda, API Gateway, WebSocket, FIFO
- [ ] Vẽ được mô hình EventBridge hub-and-spoke xuyên account và Region
- [ ] Phân biệt Service Connect, VPC Lattice, App Mesh (đã hết hỗ trợ), PrivateLink
- [ ] Nêu được 3 mức dự phòng Direct Connect và vì sao LAG không chống mất location
- [ ] Phân biệt private/transit/public VIF; vai trò DX gateway; quy tắc longest prefix
- [ ] Thiết kế hybrid DNS tập trung với inbound/outbound endpoint và chia sẻ rule
- [ ] Chọn đúng: peering, TGW, PrivateLink, Cloud WAN; xử lý CIDR chồng lấn
- [ ] Giải thích appliance mode, NAT64/DNS64, egress-only IGW, IPAM Free và Advanced
- [ ] Chọn Route 53 routing policy hoặc Global Accelerator theo yêu cầu failover
- [ ] Chọn database theo access pattern; nhớ MRSC và MREC; switchover và failover của Aurora Global Database
- [ ] Chọn EBS/EFS/FSx/S3 theo giao thức và hiệu năng; chọn ElastiCache, MemoryDB, DAX
- [ ] Thiết kế lakehouse với Iceberg; phân quyền xuyên account bằng Lake Formation và LF-Tags; biết khi nào dùng Clean Rooms
- [ ] Chọn Bedrock, AgentCore, Knowledge Bases, SageMaker AI endpoint theo ràng buộc; kiểm soát bằng SCP, guardrail, inference profile
- [ ] Chọn Outposts, Local Zones, Wavelength, EKS Hybrid Nodes, ECS Anywhere cho đúng tình huống
- [ ] Làm hết câu hỏi tự luyện của 5 file và giải thích được từng phương án nhiễu

## 🔗 Tham khảo

- Exam guide SAP-C03 (AWS): https://aws.amazon.com/certification/certified-solutions-architect-professional/
- Các nguồn tài liệu AWS chi tiết được liệt kê ở mục Tham khảo của từng task file: [1.1](1.1-kien-truc-cloud-native.md#-tham-khảo), [1.2](1.2-tich-hop-ai-ml.md#-tham-khảo), [1.3](1.3-hybrid-cloud.md#-tham-khảo), [1.4](1.4-kien-truc-mang.md#-tham-khảo), [1.5](1.5-du-lieu-luu-tru-database.md#-tham-khảo).
- Các tình huống ở trên do tác giả tự viết dựa trên tài liệu AWS, không sao chép từ ngân hàng câu hỏi nào.

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
