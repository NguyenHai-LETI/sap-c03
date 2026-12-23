# 📝 Giải thích — SAP-C03 Mock Exam 02

Đề: [mock-02-exam.md](mock-02-exam.md). Mỗi câu ghi domain · task · skill được kiểm tra, vì sao đúng, vì sao từng phương án nhiễu sai, và link tới mục học tương ứng.

---

### Câu 1 — Đáp án A, C
**Domain 1 · Task 1.1 · Skill 1.1.2** (ứng dụng stateless, externalized state)

- **Vì sao đúng:** A đưa session ra ElastiCache (Valkey) có Multi-AZ failover và TTL, nên instance nào bị scale-in hay Spot thu hồi cũng không làm mất giỏ hàng. C cho trình duyệt upload thẳng lên S3 bằng presigned URL, tệp không bao giờ nằm trên đĩa instance; DB chỉ giữ object key.
- **B sai:** kéo dài sticky và deregistration delay chỉ trì hoãn mất dữ liệu; Spot interruption vẫn có cảnh báo chỉ 2 phút, và sticky chính là điều ứng dụng stateless phải bỏ.
- **D sai:** EBS Multi-Attach chỉ gắn được vào các instance **trong cùng một AZ** và cần file system cluster-aware; không phải nơi lưu session hay upload cho ASG nhiều AZ.
- **E sai:** instance store mất khi instance dừng; cron mỗi phút vẫn để lộ khoảng trống mất dữ liệu.
- Xem: [Task 1.1 §2 — Ứng dụng stateless và externalized state](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#2-ứng-dụng-stateless-và-externalized-state)

### Câu 2 — Đáp án B
**Domain 1 · Task 1.1 · Skill 1.1.4** (workflow nhiều bước, durable execution)

- **Vì sao đúng:** vòng lặp Wait 60 giây trong 30 ngày tạo hàng chục nghìn event, vượt trần **25.000 event** lịch sử của execution Standard. Callback `.waitForTaskToken` dừng workflow mà không sinh event trong lúc chờ; Lambda kích hoạt bởi S3 event gọi `SendTaskSuccess` ngay khi file tới, đạt yêu cầu "trong 2 phút" và vẫn là Standard (exactly-once, hợp bước thanh toán không idempotent).
- **A sai:** Express tối đa **5 phút**, ngữ nghĩa at-least-once (async) và không có callback; không hợp bước không idempotent.
- **C sai:** Wait 30 phút giảm số event nhưng vi phạm yêu cầu xử lý trong 2 phút sau khi file tới.
- **D sai:** trần 25.000 event là hạn mức cứng, không nâng được qua Support.
- Xem: [Task 1.1 §4.2 — AWS Step Functions](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) và [Task 2.5 §3.2 — AWS Step Functions — callback pattern (`.waitForTaskToken`)](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken)

### Câu 3 — Đáp án C
**Domain 1 · Task 1.1 · Skill 1.1.6** (điều phối container bằng dịch vụ managed)

- **Vì sao đúng:** **EKS Auto Mode** để AWS quản cả data plane (compute theo Karpenter, node AMI bất biến, vòng đời node), vẫn giữ nguyên Kubernetes API, Helm chart, CRD và DaemonSet chạy trên node.
- **A sai:** pod trên Fargate **không chạy được DaemonSet** (và không có node để agent log chạy theo kiểu DaemonSet).
- **B sai:** phải viết lại toàn bộ manifest, mất Kubernetes API/CRD, trái yêu cầu "dùng lại manifest".
- **D sai:** managed node group vẫn do đội quản lý (patch, nâng AMI, cấu hình Cluster Autoscaler), tức là chưa loại bỏ việc vận hành node.
- Xem: [Task 1.1 §6.1 — Bản đồ lựa chọn](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) và [Task 1.1 §6.4 — ECS hay EKS?](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks)

### Câu 4 — Đáp án B, D
**Domain 1 · Task 1.1 · Skill 1.1.8** (quản lý image ECR: quét, lifecycle)

- **Vì sao đúng:** B: **enhanced scanning** (tích hợp Inspector) quét cả gói OS lẫn gói ngôn ngữ và **quét liên tục**, tự quét lại khi có CVE mới. D: replication private cross-Region đưa image tới eu-west-1, còn **lifecycle policy không được sao chép**, nên phải đặt trong **repository creation template** để repo tạo tự động ở đích có sẵn rule xoá untagged sau 7 ngày.
- **A sai:** basic scanning chỉ phủ gói OS, không phủ gói ngôn ngữ; quét thủ công/theo lịch không phải quét liên tục theo CVE mới.
- **C sai:** lifecycle policy (và repository policy) không được replicate.
- **E sai:** mỗi account tự build/push tạo nhiều bản sao thiếu kiểm soát, tăng vận hành và không có quét/lifecycle tập trung.
- Xem: [Task 1.1 §8.1 — Quét lỗ hổng](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#81-quét-lỗ-hổng), [Task 1.1 §8.2 — Lifecycle policy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy) và [Task 1.1 §8.3 — Replication, pull-through cache, tag immutability](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability)

### Câu 5 — Đáp án A, D
**Domain 1 · Task 1.1 · Skill 1.1.10** (ingress: ALB, AWS Load Balancer Controller)

- **Vì sao đúng:** A: **IngressGroup** (cùng annotation group name) cho controller gộp nhiều Ingress vào **một ALB**, giảm 14 ALB xuống một. D: **pod readiness gate** chỉ coi pod là Ready sau khi ALB báo healthy, nên rolling update không còn chuyển traffic tới pod chưa sẵn sàng hay gỡ pod cũ quá sớm.
- **B sai:** mỗi Service thành một NLB càng tăng số load balancer và mất định tuyến L7.
- **C sai:** idle timeout liên quan kết nối nhàn rỗi, không giải quyết lỗi 502 do deregistration/health sai thời điểm.
- **E sai:** pod trên Fargate bắt buộc dùng target type **ip**; `instance` (NodePort) không dùng được.
- Xem: [Task 1.1 §10.3 — AWS Load Balancer Controller (EKS)](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#103-aws-load-balancer-controller-eks)

### Câu 6 — Đáp án D
**Domain 1 · Task 1.1 · Skill 1.1.12** (WebSocket, publish-subscribe thời gian thực)

- **Vì sao đúng:** nhu cầu chủ yếu là broadcast tới hàng trăm nghìn subscriber theo kênh. **AppSync Events** có channel namespace, publish qua HTTP/WebSocket, subscribe bằng WebSocket tới hàng triệu subscriber, hỗ trợ Cognito và nhận sự kiện từ EventBridge qua **API destination** (target AppSync trực tiếp của rule chỉ gọi được GraphQL API); AWS lo kết nối và scale, bỏ được bảng connection ID và vòng lặp `@connections`.
- **A sai:** vẫn là mô hình fan-out từng kết nối; chỉ giảm nhẹ chứ không loại bỏ độ trễ và vận hành connection.
- **B sai:** trình duyệt không thể là HTTPS endpoint nhận SNS; SNS là fan-out phía server.
- **C sai:** pub/sub của ElastiCache **không bền** (subscriber offline mất tin) và phải tự quản connection, server, scale.
- Xem: [Task 1.1 §12.2 — AWS AppSync Events (pub/sub WebSocket managed)](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#122-aws-appsync-events-pubsub-websocket-managed) và [Task 1.1 §12.3 — Các mẫu pub/sub khác](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#123-các-mẫu-pubsub-khác)

### Câu 7 — Đáp án A
**Domain 1 · Task 1.2 · Skill 1.2.2** (kiến trúc AI agent tích hợp công cụ)

- **Vì sao đúng:** **AgentCore Runtime** chạy agent LangGraph (mỗi session một microVM cô lập); **Gateway** biến API OpenAPI thành công cụ MCP và có **semantic tool search** nên prompt không phải liệt kê hàng trăm tool; **Policy (Cedar)** chặn tool call tại Gateway một cách deterministic, nằm ngoài code agent nên prompt injection không vượt qua được.
- **B sai:** Bedrock Agents (Classic) ở chế độ maintenance, không nhận đăng ký mới; luật hoàn tiền ghi trong instruction là chỉ dẫn mềm, có thể bị thao túng.
- **C sai:** nhét 40 schema vào system prompt không scale; denied topic của guardrail không phải kiểm soát tham số tool call.
- **D sai:** quy tắc trong system prompt không phải kiểm soát cứng; MCP server tự quản trên EC2 thêm vận hành.
- Xem: [Task 1.2 §2.3 — Các thành phần AgentCore (mỗi cái dùng độc lập được)](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) và [Task 2.5 §2.3 — Gateway, Policy và kiểm soát tool](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#23-gateway-policy-và-kiểm-soát-tool)

### Câu 8 — Đáp án B, E
**Domain 1 · Task 1.2 · Skill 1.2.4** (kiến trúc RAG: ingestion và retrieval)

- **Vì sao đúng:** B: truy vấn mã linh kiện chính xác cần **hybrid search** (vector + từ khoá), có ở OpenSearch Serverless/Aurora/MongoDB. E: **hierarchical chunking** so khớp bằng chunk con nhỏ rồi đưa chunk cha lớn cho model, giải quyết thiếu các bước liền kề.
- **A sai:** S3 Vectors chỉ dùng semantic search, không có hybrid search (và không khuyến nghị hierarchical chunking).
- **C sai:** chunk 50 token làm mất ngữ cảnh thêm, ngược với vấn đề thứ hai.
- **D sai:** tăng `numberOfResults` không sửa được việc semantic search trượt token hiếm và chỉ làm nhiễu prompt.
- Xem: [Task 1.2 §4.2 — Ingestion](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#42-ingestion), [Task 1.2 §4.3 — Chọn vector store (customer-managed)](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) và [Task 1.2 §4.5 — Các quyết định thiết kế hay ra đề](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#45-các-quyết-định-thiết-kế-hay-ra-đề)

### Câu 9 — Đáp án D
**Domain 1 · Task 1.2 · Skill 1.2.3** (ML inference với SageMaker AI endpoint)

- **Vì sao đúng:** **Asynchronous inference** nhận payload lớn (tới 1 GB), xử lý lâu (tới 1 giờ), vào/ra qua S3, thông báo bằng SNS, chạy được GPU và **có thể scale về 0** khi hàng đợi trống, đúng với tải ngắt quãng ban ngày và không có tải ban đêm.
- **A sai:** real-time endpoint giữ tối thiểu 1 instance GPU kể cả lúc nhàn rỗi, và không hợp payload/thời gian xử lý như vậy.
- **B sai:** Serverless Inference không hỗ trợ GPU và bị giới hạn bộ nhớ 1-6 GB.
- **C sai:** batch transform mỗi giờ có thể mất hơn 45 phút kể từ lúc upload (chờ lô + xử lý), không đáp ứng kỳ vọng.
- Xem: [Task 1.2 §3.1 — So sánh các tuỳ chọn inference](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) và [Task 1.2 §3.2 — Autoscaling](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

### Câu 10 — Đáp án B
**Domain 1 · Task 1.3 · Skill 1.3.2** (đồng bộ dữ liệu hybrid: Storage Gateway)

- **Vì sao đúng:** **Volume Gateway chế độ stored** giữ **toàn bộ dữ liệu tại chỗ** (đọc không bao giờ phải ra WAN) qua iSCSI, và snapshot bất đồng bộ lên AWS dưới dạng EBS snapshot để khôi phục thành EBS volume trong VPC DR.
- **A sai:** S3 File Gateway là NFS/SMB cho file, không phải block iSCSI cho database.
- **C sai:** chế độ cached chỉ giữ vùng hot tại chỗ, cache miss kéo dữ liệu từ AWS qua WAN, trái yêu cầu.
- **D sai:** Tape Gateway là thư viện băng ảo cho backup, không phải volume sống cho database.
- Xem: [Task 1.3 §2.3 — Storage Gateway: chọn đúng loại](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#23-storage-gateway-chọn-đúng-loại)

### Câu 11 — Đáp án C
**Domain 1 · Task 1.3 · Skill 1.3.4** (DNS hybrid, split-horizon, private hosted zone)

- **Vì sao đúng:** PHZ `example.com` che toàn bộ miền với VPC (mặc định, tên không có trong PHZ không rơi về public zone; chỉ khác khi PHZ dùng ADVANCED tier và bật public DNS fallback, điều các phương án không nêu), nên www và status bị lỗi. Resolver chọn zone **khớp cụ thể nhất**: PHZ tên `shop.example.com` chỉ áp cho tên đó, các tên còn lại tiếp tục phân giải công khai; không cần duy trì bản ghi trùng.
- **A sai:** hoạt động nhưng phải cập nhật hai zone mỗi khi bản ghi đổi, trái "ít vận hành nhất".
- **B sai:** /etc/hosts trên từng instance là vận hành thủ công, dễ lệch và không phải giải pháp DNS.
- **D sai:** outbound endpoint với rule trỏ về chính resolver VPC không sửa việc PHZ che public zone (và có nguy cơ vòng lặp), lại tốn thêm ENI.
- Xem: [Task 1.3 §4.4 — Split-horizon DNS](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#44-split-horizon-dns)

### Câu 12 — Đáp án A
**Domain 1 · Task 1.3 · Skill 1.3.5** (hybrid compute: EKS Hybrid Nodes)

- **Vì sao đúng:** **EKS Hybrid Nodes** cho server on-prem hiện có làm worker node của cluster EKS có control plane do AWS quản trên Region; cần kết nối ổn định (đã có 2 DX), không mua phần cứng mới.
- **B sai:** EKS Anywhere do chính công ty vận hành control plane trên hạ tầng của mình.
- **C sai:** Outposts rack là phần cứng mới do AWS lắp đặt, trái yêu cầu không mua thêm.
- **D sai:** ECS Anywhere chạy ECS task, không phải Kubernetes/EKS.
- Xem: [Task 1.3 §5.3 — Container ở hybrid: EKS Anywhere, EKS Hybrid Nodes, ECS Anywhere](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere) và [Task 1.3 §5.4 — Chọn giải pháp hybrid compute (tóm tắt)](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#54-chọn-giải-pháp-hybrid-compute-tóm-tắt)

### Câu 13 — Đáp án D
**Domain 1 · Task 1.4 · Skill 1.4.2** (thiết kế VPC: IPAM, quản lý IP)

- **Vì sao đúng:** IPAM **advanced tier** quản lý IPv4 private nhiều account/Region, tích hợp Organizations (delegated admin), phân cấp pool theo Region/môi trường, chia sẻ pool qua RAM; SCP bắt buộc chỉ định IPAM pool khi tạo VPC nên không ai tự chọn CIDR. IPAM cũng cho kiểm kê và phát hiện CIDR chồng lấn.
- **A sai:** bảng tính và Service Catalog không ngăn được tạo VPC trực tiếp bằng API.
- **B sai:** free tier không quản IPv4 private và **không chia sẻ pool qua RAM**; cũng không có gì chặn chọn CIDR thủ công.
- **C sai:** Config rule chỉ phát hiện sau khi sự cố đã xảy ra và xoá VPC tự động rất nguy hiểm.
- Xem: [Task 1.4 §2.3 — Amazon VPC IP Address Manager (IPAM)](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam)

### Câu 14 — Đáp án B, D
**Domain 1 · Task 1.4 · Skill 1.4.4** (IPv6, dual-stack, IPv6-only, NAT64/DNS64)

- **Vì sao đúng:** instance IPv6-only gọi API chỉ có bản ghi A cần **DNS64** (bật theo subnet, tổng hợp AAAA với tiền tố `64:ff9b::/96`) và route `64:ff9b::/96` tới **NAT gateway** (đặt ở public subnet có IPv4) để dịch NAT64.
- **A sai:** egress-only internet gateway chỉ dành cho IPv6, không có route `0.0.0.0/0` tới nó.
- **C sai:** subnet IPv6-only không có địa chỉ IPv4 nên không gắn được Elastic IP, và đi ngược mục tiêu bỏ IPv4 public.
- **E sai:** IPv6-only subnet không có CIDR IPv4; thêm IPv4 làm nó thành dual-stack, trái thiết kế.
- Xem: [Task 1.4 §4.2 — Các chế độ mạng](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#42-các-chế-độ-mạng) và [Task 1.4 §4.3 — Thành phần kỹ thuật](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật)

### Câu 15 — Đáp án C
**Domain 1 · Task 1.4 · Skill 1.4.2** (thiết kế subnet và quản lý IP, EKS VPC CNI)

- **Vì sao đúng:** VPC CNI cấp IP VPC cho từng pod nên /24 cạn nhanh. Thêm **CIDR phụ** từ 100.64.0.0/10 vào VPC, tạo subnet mới mỗi AZ và bật **custom networking (ENIConfig)** để pod lấy IP từ dải mới; ra ngoài VPC pod dùng SNAT qua IP của node, nên không cần định tuyến dải 100.64.
- **A sai:** CIDR của subnet đã tạo **không thể sửa**.
- **B sai:** cluster IPv6-only phải tạo mới (đề không cho) và hệ thống on-prem chỉ có IPv4.
- **D sai:** instance lớn hơn cho thêm ENI/IP mỗi node nhưng subnet vẫn hết địa chỉ.
- Xem: [Task 1.1 §6.3 — EKS: các khái niệm thường ra thi](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#63-eks-các-khái-niệm-thường-ra-thi) và [Task 1.4 §2.1 — Nguyên tắc subnet và CIDR](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr)

### Câu 16 — Đáp án B
**Domain 1 · Task 1.5 · Skill 1.5.2** (pipeline streaming: MSK)

- **Vì sao đúng:** **MSK Serverless** giữ nguyên giao thức Kafka (client, Kafka Connect qua MSK Connect), tự co giãn theo thông lượng, không phải chọn broker hay cân bằng partition; xác thực IAM đúng điều kiện đề cho phép.
- **A sai:** Kinesis Data Streams không nói giao thức Kafka, phải viết lại ứng dụng.
- **C sai:** MSK Provisioned vẫn phải chọn kích cỡ broker; storage auto scaling không co giãn compute, và ACL không phải yêu cầu.
- **D sai:** Firehose là dịch vụ giao nhận về đích, không phải bus Kafka cho 30 producer/consumer.
- Xem: [Task 1.5 §2.2 — Ingest và streaming](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming)

### Câu 17 — Đáp án A
**Domain 1 · Task 1.5 · Skill 1.5.4** (Aurora Global Database, scale/HA)

- **Vì sao đúng:** **Switchover** đồng bộ secondary với primary trước nên **RPO = 0**, giữ nguyên số cluster/Region và dùng được global writer endpoint; chạy thêm một switchover để quay lại.
- **B sai:** managed failover không chờ đồng bộ, có thể mất dữ liệu; dành cho sự cố Region.
- **C sai:** gỡ cluster khỏi global database phá topology và replication, trái yêu cầu giữ nguyên số cluster/Region.
- **D sai:** read replica cross-Region là cơ chế khác (promote thủ công, bất đồng bộ), không phải thao tác của global database.
- Xem: [Task 1.5 §4.2 — Aurora Global Database](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database)

### Câu 18 — Đáp án C
**Domain 1 · Task 1.5 · Skill 1.5.6** (chiến lược caching: DAX)

- **Vì sao đúng:** **DAX** tương thích API DynamoDB, chỉ cần đổi client, cho độ trễ micro giây với đọc eventually consistent; **strongly consistent read đi thẳng DynamoDB** (không dùng cache), nên đọc tồn kho vẫn đúng.
- **A sai:** ElastiCache buộc tự viết logic cache-aside và vô hiệu hoá, trái yêu cầu chỉ đổi client.
- **B sai:** MemoryDB là database bền vững chứ không phải lớp cache trong suốt cho DynamoDB; ghi kép từ ứng dụng thêm logic.
- **D sai:** DAX không cache kết quả strongly consistent; đặt `ConsistentRead=true` cho mọi lần đọc làm mất lợi ích cache.
- Xem: [Task 1.5 §6.4 — DAX (DynamoDB Accelerator)](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#64-dax-dynamodb-accelerator) và [Task 1.5 §6.5 — ElastiCache hay MemoryDB hay DAX?](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax)

### Câu 19 — Đáp án D
**Domain 1 · Task 1.5 · Skill 1.5.5** (kiến trúc lưu trữ theo mẫu truy cập: FSx for Lustre)

- **Vì sao đúng:** **FSx for Lustre scratch** liên kết S3 (data repository): song song, thông lượng tổng rất cao cho 500 node, rẻ nhất cho dữ liệu tạm, nạp lười từ S3 và xuất kết quả về S3 rồi xoá file system sau mỗi lần chạy.
- **A sai:** EFS là NFS đa dụng, không tối ưu thông lượng song song HPC và phải copy 400 TB trước mỗi lần.
- **B sai:** FSx for OpenZFS Multi-AZ (NFS) đắt hơn và không cho thông lượng song song như Lustre.
- **C sai:** Lustre persistent chạy suốt giữa các lần chạy trả tiền cho thời gian nhàn rỗi, trái "chi phí thấp nhất".
- Xem: [Task 1.5 §5.5 — FSx — bốn biến thể](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) và [Task 1.5 §5.6 — Mẫu kiến trúc lưu trữ](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#56-mẫu-kiến-trúc-lưu-trữ)

### Câu 20 — Đáp án C, E
**Domain 2 · Task 2.1 · Skill 2.1.2** (xác thực và phân quyền ứng dụng: Cognito, OAuth 2.0)

- **Vì sao đúng:** C: **identity pool** đổi token của user pool lấy credentials tạm thời từ STS; policy dùng biến `${cognito-identity.amazonaws.com:sub}` giới hạn từng kỹ thuật viên vào prefix riêng. E: máy-máy (không có người dùng) dùng **client credentials** với resource server và custom scope, API Gateway dùng Cognito authorizer kiểm tra scope.
- **A sai:** IAM user + access key dài hạn cho đối tác là thực hành kém, khó thu hồi và xoay.
- **B sai:** implicit grant không được khuyến nghị (token lộ qua URL) và token Cognito không phải credentials AWS để gọi S3.
- **D sai:** truy cập khách (guest) không có danh tính người dùng, không thể giới hạn theo từng kỹ thuật viên.
- Xem: [Task 2.1 §2.1 — Cognito user pool vs identity pool (cặp hay bị nhầm nhất)](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) và [Task 2.1 §2.2 — OAuth 2.0 / OIDC: chọn luồng (grant) nào?](../D2-bao-mat-governance/2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào)

### Câu 21 — Đáp án A, E
**Domain 2 · Task 2.1 · Skill 2.1.4** (data perimeter, kiểm chứng truy cập bên ngoài)

- **Vì sao đúng:** A: **external access analyzer** có zone of trust là organization (tạo từ management/delegated admin) và hoạt động **theo từng Region**, nên phải tạo ở mọi Region dùng; finding đẩy EventBridge để thông báo. E: **custom policy checks** (ví dụ `CheckNoNewAccess`) đưa vào pipeline CI/CD chặn policy mở thêm truy cập trước khi triển khai.
- **B sai:** analyzer là tài nguyên theo Region, một analyzer ở us-east-1 không bao phủ Region khác.
- **C sai:** unused access analyzer tìm quyền không dùng, không phải truy cập từ bên ngoài.
- **D sai:** SCP chặn mọi thay đổi resource policy sẽ chặn cả thay đổi hợp lệ và không thông báo gì về truy cập ngoài đã tồn tại.
- Xem: [Task 2.1 §4.4 — IAM Access Analyzer — kiểm chứng truy cập bên ngoài/nội bộ/không dùng](../D2-bao-mat-governance/2.1-identity-federation.md#44-iam-access-analyzer--kiểm-chứng-truy-cập-bên-ngoàinội-bộkhông-dùng) và [Task 2.1 §3.6b — Vòng đời least privilege](../D2-bao-mat-governance/2.1-identity-federation.md#36b-vòng-đời-least-privilege)

### Câu 22 — Đáp án A
**Domain 2 · Task 2.1 · Skill 2.1.5** (workload identity hybrid: IAM Roles Anywhere)

- **Vì sao đúng:** **Roles Anywhere** cho server on-prem đổi chứng chỉ X.509 (CA nội bộ làm trust anchor) lấy credentials tạm thời; profile/role giới hạn `s3:PutObject`; `aws_signing_helper` làm `credential_process`; thu hồi bằng **CRL** (import CRL hoặc đọc CRL distribution point) khiến `CreateSession` bị từ chối với chứng chỉ đã thu hồi.
- **B sai:** Roles Anywhere **chỉ hỗ trợ CRL**, không có OCSP.
- **C sai:** credentials SSM hybrid activation dành cho SSM Agent, không phải cơ chế cấp credentials cho ứng dụng gọi S3.
- **D sai:** vẫn là access key dài hạn, chỉ xoay nhanh hơn và tăng vận hành.
- Xem: [Task 2.1 §5.1 — Vấn đề và giải pháp](../D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp) và [Task 2.1 §5.2 — Chọn giải pháp cho workload ngoài AWS](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

### Câu 23 — Đáp án B
**Domain 2 · Task 2.1 · Skill 2.1.3** (least privilege, cross-account, thông tin đăng nhập tạm thời)

- **Vì sao đúng:** dùng credentials của hub role để assume migration role là **role chaining**, phiên tối đa **1 giờ** dù max session duration của migration role là 6 giờ, nên `DurationSeconds=14400` thất bại. Cách xử lý là giữ phiên 1 giờ và để **assume-role credential provider** của AWS SDK tự gọi lại `AssumeRole` để làm mới credentials trước khi hết hạn, đủ cho công việc 4 giờ mà không cần khoá dài hạn.
- **A sai:** nâng max session của hub role không gỡ trần 1 giờ của phiên chaining.
- **C sai:** `GetSessionToken` chỉ dành cho IAM user hoặc root, không gọi được bằng credentials của role.
- **D sai:** session policy chỉ **thu hẹp** quyền, không kéo dài thời lượng.
- Xem: [Task 2.1 §3.2 — Cross-account: assume role hay resource-based policy?](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy)

### Câu 24 — Đáp án C
**Domain 2 · Task 2.2 · Skill 2.2.2** (mã hoá in transit, quản lý chứng chỉ, Private CA)

- **Vì sao đúng:** **Private CA short-lived certificate mode** cấp chứng chỉ tối đa 7 ngày (ở đây 3 ngày), không cần CRL/OCSP và rẻ hơn nhiều so với general-purpose (50 USD so với 400 USD mỗi CA mỗi tháng theo trang giá). Tính cả phí cấp (0,058 USD mỗi chứng chỉ short-lived), khoảng 30.000 chứng chỉ/tháng tốn chừng 1.790 USD so với 4.320 USD ở general-purpose. Nếu vượt khoảng 74.000 chứng chỉ/tháng thì general-purpose lại rẻ hơn, nên hãy để ý số lượng trong đề.
- **A sai:** ACM exportable public certificate hiệu lực khoảng 198 ngày, vượt giới hạn 3 ngày, và là chứng chỉ công cộng cho tên miền công cộng.
- **B sai:** general-purpose mode đắt hơn, và phương án này còn dựng CRL trên S3, đúng loại hạ tầng thu hồi mà đề muốn tránh.
- **D sai:** chứng chỉ import không tự gia hạn, thời hạn do CA thương mại quy định, không hợp vòng đời 3 ngày.
- Xem: [Task 2.2 §2.1 — AWS Certificate Manager (ACM)](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) và [Task 2.2 §2.2 — AWS Private CA](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca)

### Câu 25 — Đáp án C, D
**Domain 2 · Task 2.2 · Skill 2.2.4** (mật mã hậu lượng tử)

- **Vì sao đúng:** C: chữ ký firmware sống 15 năm cần thuật toán ký hậu lượng tử, KMS hỗ trợ khoá **ML-DSA** cho Sign/Verify. D: chống harvest-now-decrypt-later cho đường truyền cần **hybrid ML-KEM trên TLS 1.3**, dùng security policy ALB có hậu tố PQ; client chỉ TLS 1.2 tự rơi về trao đổi khoá cổ điển nên vẫn kết nối được.
- **A sai:** AES-256-GCM được coi là kháng lượng tử, không cần xoay/mã hoá lại vì lý do này.
- **B sai:** khoá bất đối xứng (kể cả ML-KEM) không dùng được cho mã hoá at rest của dịch vụ tích hợp như S3 SSE-KMS (dịch vụ chỉ dùng khoá đối xứng).
- **E sai:** policy chỉ TLS 1.2 loại bỏ chính trao đổi khoá hybrid (chỉ chạy trên TLS 1.3).
- Xem: [Task 2.2 §4.2 — Những gì AWS xác nhận (theo docs)](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) và [Task 2.2 §4.3 — Chọn thành phần PQ theo bài toán](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán)

### Câu 26 — Đáp án D
**Domain 2 · Task 2.2 · Skill 2.2.3** (HSM chuyên dụng: CloudHSM)

- **Vì sao đúng:** **CloudHSM** là HSM single-tenant, khoá do công ty kiểm soát; cluster **≥ 2 HSM ở các AZ khác nhau** chịu được mất AZ; đăng ký làm **KMS custom key store** để S3 SSE-KMS và EBS dùng khoá này theo API KMS và CloudTrail ghi lại việc dùng khoá.
- **A sai:** khoá import vẫn nằm trong HSM multi-tenant do AWS quản lý.
- **B sai:** một HSM là điểm lỗi đơn và mã hoá ở ứng dụng không dùng được cho tích hợp dịch vụ AWS.
- **C sai:** XKS đặt khoá ngoài AWS qua proxy, thêm độ trễ và rủi ro sẵn sàng; đề không yêu cầu khoá nằm ngoài AWS.
- Xem: [Task 2.2 §3 — HSM chuyên dụng: AWS CloudHSM](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) và [Task 2.2 §1.7 — Key material import, custom key store, external key store](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store)

### Câu 27 — Đáp án A
**Domain 2 · Task 2.3 · Skill 2.3.2** (logging tập trung, organization trail)

- **Vì sao đúng:** **organization trail** tạo từ management account hoặc delegated admin; member không sửa/xoá/tắt được. Gửi về bucket S3 ở Log Archive account với SSE-KMS, **log file integrity validation** (phát hiện sửa log) và **Object Lock** (bất biến), thêm data event selector cho 12 bucket, truy vấn bằng Athena.
- **B sai:** trail tự tạo trong từng member account có thể bị quản trị account dừng hoặc xoá.
- **C sai:** Event history chỉ giữ 90 ngày, chỉ có management event và không phải kho lưu trữ 7 năm.
- **D sai:** Config ghi lịch sử cấu hình, không phải bản ghi mọi lời gọi API.
- Xem: [Task 2.3 §3.1 — Nguyên tắc thiết kế](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#31-nguyên-tắc-thiết-kế) và [Task 2.3 §3.2 — CloudTrail: organization trail và CloudTrail Lake](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake)

### Câu 28 — Đáp án B
**Domain 2 · Task 2.3 · Skill 2.3.4** (SCP: deny list và allow list)

- **Vì sao đúng:** SCP đánh giá theo từng cấp: ở **mỗi cấp** cần có ít nhất một Allow, và nhiều SCP Allow cùng cấp được **gộp (hợp)**. `FullAWSAccess` còn gắn ở Sandbox OU nên cho phép mọi thứ, allow-list vô hiệu. Gỡ `FullAWSAccess` khỏi riêng OU đó (giữ ở root và OU khác) thì chỉ còn allow-list áp cho Sandbox.
- **A sai:** gỡ ở root làm mọi OU không còn Allow ở cấp root, nên mọi hành động bị từ chối trên toàn tổ chức.
- **C sai:** đặt allow-list ở root tác động tất cả OU, trái yêu cầu "không ảnh hưởng OU khác".
- **D sai:** permissions boundary gắn từng role, không phải guardrail cấp tổ chức; admin account có thể gỡ.
- Xem: [Task 2.3 §5.2 — SCP: cách đánh giá](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá)

### Câu 29 — Đáp án D
**Domain 2 · Task 2.3 · Skill 2.3.4** (RCP)

- **Vì sao đúng:** **RCP** là trần quyền cho **tài nguyên**, áp lên mọi principal truy cập tài nguyên trong member account, kể cả principal ngoài organization; S3 và SQS là dịch vụ được RCP hỗ trợ. Team không tự gỡ được RCP.
- **A sai:** SCP chỉ áp cho principal do member account trong org quản lý, không áp lên principal của đối tác ngoài org.
- **B sai:** Config rule là kiểm tra phát hiện (và remediation sau), không ngăn request không TLS.
- **C sai:** bucket policy do StackSets triển khai có thể bị team sửa, không phủ SQS và không có tính guardrail.
- Xem: [Task 2.3 §5.3 — RCP: trần quyền cho tài nguyên](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

### Câu 30 — Đáp án C
**Domain 2 · Task 2.3 · Skill 2.3.6** (quét lỗ hổng và quản lý bản vá: Patch Manager)

- **Vì sao đúng:** Host Management của Quick Setup chỉ **quét** (không cài). **Patch policy** trong Quick Setup cho một cấu hình duy nhất áp cho cả organization/OU/Region, baseline tuỳ chỉnh, lịch scan và lịch install riêng.
- **A sai:** maintenance window chỉ áp cho một cặp account-Region, phải lặp ở mọi cặp.
- **B sai:** Host Management không có tuỳ chọn cài đặt bản vá.
- **D sai:** Inspector chỉ phát hiện lỗ hổng và báo, không cài bản vá.
- Xem: [Task 2.3 §7.2 — Systems Manager Patch Manager](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#72-systems-manager-patch-manager) và [Task 2.3 §7.3 — Inspector vs Patch Manager vs GuardDuty vs Config](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config)

### Câu 31 — Đáp án A
**Domain 2 · Task 2.3 · Skill 2.3.5** (giám sát tuân thủ tự động: AWS Config)

- **Vì sao đúng:** aggregator chỉ **đọc**. Muốn đẩy rule xuống, dùng **organization conformance pack** triển khai từ delegated admin (kèm remediation qua SSM Automation); account mới vào tổ chức tự nhận rule; cần bật Config recorder ở các account/Region.
- **B sai:** aggregator không triển khai rule hay đánh giá thay member account.
- **C sai:** StackSets quyền self-managed cần danh sách account tự duy trì và vai trò từng account, nhiều vận hành hơn và không tự nhận account mới.
- **D sai:** Security Hub CSPM cross-Region aggregation chỉ gom finding; không triển khai Config rule tuỳ biến hay remediation theo yêu cầu.
- Xem: [Task 2.3 §6.1 — AWS Config rules](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) và [Task 2.3 §3.3 — AWS Config: aggregator và cấu hình tập trung](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung)

### Câu 32 — Đáp án B
**Domain 2 · Task 2.4 · Skill 2.4.2** (chủ quyền dữ liệu)

- **Vì sao đúng:** yêu cầu vượt quá data residency: vận hành độc lập, nhân sự cư trú tại EU, pháp lý EU, tách biệt với Region khác. **AWS European Sovereign Cloud** là partition riêng, độc lập, mọi thành phần ở EU, đáp ứng đúng loại yêu cầu "chủ quyền". (Cần kiểm tra danh mục dịch vụ khả dụng trước khi thiết kế.)
- **A sai:** Region cố định, residency control và XKS chỉ đảm bảo vị trí dữ liệu và quyền kiểm soát khoá, không đảm bảo độc lập vận hành/pháp lý.
- **C sai:** Outposts vẫn được quản lý qua control plane của Region thương mại.
- **D sai:** GovCloud (US) là partition của Mỹ, không phải EU.
- Xem: [Task 2.4 §2.1 — Phân biệt các khái niệm](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#21-phân-biệt-các-khái-niệm), [Task 2.4 §2.2 — Bộ công cụ AWS và khi nào dùng](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng) và [Task 2.4 §2.3 — Ba quyết định thiết kế hay gặp](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#23-ba-quyết-định-thiết-kế-hay-gặp)

### Câu 33 — Đáp án C
**Domain 2 · Task 2.4 · Skill 2.4.4** (data residency, Region deny, cross-Region inference)

- **Vì sao đúng:** inference profile **địa lý (EU)** giữ xử lý trong EU nhưng định tuyến tới nhiều Region EU; SCP `aws:RequestedRegion` phải cho phép **mọi Region đích** của profile, nên cập nhật SCP thành danh sách Region EU mà profile dùng, vẫn đạt "không rời EU".
- **A sai:** global profile có thể xử lý ở Region ngoài EU, vi phạm residency (và cần "unspecified").
- **B sai:** SCP vẫn được áp cho lời gọi CRIS; gỡ SCP làm mất guardrail cho cả Region cấm.
- **D sai:** đề nêu model chỉ truy cập được qua inference profile trong account này.
- Xem: [Task 2.4 §4.1 — Region deny bằng SCP và Control Tower](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#41-region-deny-bằng-scp-và-control-tower) và [Task 2.4 §4.4 — Bedrock cross-Region inference và data residency](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency)

### Câu 34 — Đáp án B, E
**Domain 2 · Task 2.4 · Skill 2.4.6** (đánh giá rủi ro, threat modeling, STRIDE)

- **Vì sao đúng:** **Tampering**: S3 Versioning + Object Lock (compliance mode) chống ghi đè/xoá, chữ ký KMS trên digest phát hiện sửa. **Repudiation**: org trail với integrity validation, đẩy về Log Archive có Object Lock, ghi mỗi hành động duyệt gắn với role liên kết của người duyệt, nên không chối được.
- **A sai:** Shield/WAF giảm **DoS**, không liên quan tampering hay repudiation.
- **C sai:** MFA giảm **spoofing**, không bảo vệ tính toàn vẹn tệp sau khi đã lọt vào.
- **D sai:** GuardDuty phát hiện hành vi bất thường, không ngăn sửa tệp cũng không cung cấp bằng chứng chống chối bỏ.
- Xem: [Task 2.4 §6.3 — STRIDE và ánh xạ sang control AWS](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws) và [Task 2.4 §3.1 — Yêu cầu của một audit trail đạt chuẩn](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#31-yêu-cầu-của-một-audit-trail-đạt-chuẩn)

### Câu 35 — Đáp án D
**Domain 2 · Task 2.4 · Skill 2.4.3** (audit trail cho workload chịu quy định, kể cả AI)

- **Vì sao đúng:** nội dung prompt/response chỉ có trong **model invocation logging** (mặc định tắt), đích **cùng account và cùng Region**; vì vậy ghi vào S3 tại chỗ rồi **replication cùng Region** về Log Archive có Object Lock (bất biến 7 năm). CloudTrail (org trail) cho biết principal và, ở Region nguồn, trường `additionalEventData.inferenceRegion` là bằng chứng Region xử lý.
- **A sai:** CloudTrail không chứa nội dung prompt/response.
- **B sai:** đích log không thể ở account khác.
- **C sai:** CloudWatch Logs không bất biến như S3 Object Lock, và CloudTrail vẫn cần cho chứng cứ Region.
- Xem: [Task 2.4 §3.2 — Audit trail cho dịch vụ AI](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai) và [Task 2.3 §3.5 — Log của mô hình AI (model invocation) và phản hồi](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi)

### Câu 36 — Đáp án A
**Domain 2 · Task 2.5 · Skill 2.5.2** (kiểm soát truy cập cho AI sinh tạo và agent: AgentCore Identity)

- **Vì sao đúng:** Runtime dùng **JWT bearer** với discovery URL Okta và audience cho inbound; **AgentCore Identity** làm outbound OAuth 3LO (authorization code, người dùng đồng ý) với Google. Token (kể cả refresh token) nằm trong **token vault** mã hoá bằng KMS, gắn với đúng cặp agent + user; code agent chỉ nhận access token ngắn hạn để gọi API, không phải giữ client secret hay refresh token.
- **B sai:** header user-id với SigV4 **không được xác minh**, chỉ dựa vào IAM giới hạn ai được truyền.
- **C sai:** client credentials (2LO) là máy-máy với tài khoản dùng chung, không có sự đồng ý của từng nhân viên và lộ secret trong biến môi trường.
- **D sai:** tự lưu token ở DynamoDB để code đọc/refresh buộc code agent xử lý refresh token (và client secret khi refresh), và token nằm trong database của ứng dụng, ngược yêu cầu.
- Xem: [Task 2.5 §2.2 — Amazon Bedrock AgentCore Identity](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#22-amazon-bedrock-agentcore-identity)

### Câu 37 — Đáp án B
**Domain 2 · Task 2.5 · Skill 2.5.3** (giám sát của con người: Step Functions)

- **Vì sao đúng:** **Standard** workflow với `.waitForTaskToken` chờ tới 1 năm, có `TimeoutSeconds` và `Catch States.Timeout` để từ chối an toàn (fail-closed) sau 7 ngày; lịch sử execution và CloudTrail phục vụ audit. Task token phải được gửi bởi principal **cùng account** với state machine, nên API + Lambda trong account chứa state machine nhận quyết định rồi gọi `SendTaskSuccess/Failure`.
- **A sai:** Express chỉ hỗ trợ Request-Response, không có callback.
- **C sai:** token gửi từ principal ở account khác sẽ không hoạt động.
- **D sai:** Wait cố định 7 ngày làm mọi yêu cầu chờ đủ 7 ngày kể cả khi đã duyệt, và không có cơ chế dừng khi nhận quyết định. Phương án này còn fail-open: không có quyết định nào thì khoản thanh toán vẫn chạy, trái yêu cầu tự động từ chối sau bảy ngày.
- Xem: [Task 2.5 §3.2 — AWS Step Functions — callback pattern (`.waitForTaskToken`)](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) và [Task 2.5 §3.4 — Chọn cơ chế](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

### Câu 38 — Đáp án A, B
**Domain 2 · Task 2.5 · Skill 2.5.1** (guardrails và ép buộc tuân thủ cho GenAI)

- **Vì sao đúng:** ép guardrail toàn tổ chức bằng **chính sách Amazon Bedrock** của Organizations: A chuẩn bị guardrail ở management account (mọi Region cần ép), tạo **version số** bất biến và resource-based policy cấp `bedrock:ApplyGuardrail` cho organization; B bật policy type Bedrock và gắn policy tham chiếu ARN + version vào root. Docs nêu chính sách áp dụng cho mọi lời gọi model tới Amazon Bedrock, không cần sửa code; docs không nhắc đích danh `RetrieveAndGenerate` hay agent, nên cần kiểm thử hai đường này khi triển khai.
- **C sai:** SCP với `bedrock:GuardrailIdentifier` chỉ hỗ trợ bốn API gọi model và gây AccessDenied với `RetrieveAndGenerate`/`InvokeAgent`; lại buộc code phải truyền guardrail.
- **D sai:** Automated Reasoning không được hỗ trợ trong enforcement (làm effective policy không hợp lệ).
- **E sai:** `PutEnforcedGuardrailConfiguration` chỉ ép cho một account và một Region mỗi lần gọi.
- Xem: [Task 2.5 §1.6 — Ép buộc guardrail (enforcement) — ba tầng](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng) và [Task 2.5 §1.7 — Organization-level enforcement (guardrail do management account quản lý)](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý)

### Câu 39 — Đáp án B

**Domain 3 · Task 3.1 (mô hình giá, kiến trúc tối ưu chi phí, AI/ML) · skill 3.1.2**

**Vì sao đúng:** Standard tính tiền theo state transition (khoảng $0,000025 mỗi transition theo trang pricing, xem doc), còn Express tính theo số request + thời lượng × bộ nhớ. Đoạn 12 bước dài vài giây, idempotent là ứng viên lý tưởng cho Express; đoạn chờ 3 ngày + lịch sử audit phải ở Standard (`.waitForTaskToken` không tốn tiền khi chờ). Mẫu 'Standard làm orchestrator ngoài, gọi Express cho cụm bước ngắn' biến 12 transition thành 1 transition ở workflow ngoài (gọi đồng bộ qua `StartSyncExecution`, ngữ nghĩa at-most-once nên cần idempotent, đề đã cho điều đó).

**Vì sao các phương án còn lại sai:**
- **A** — Express chỉ chạy tối đa 5 phút nên không thể giữ pause tới 3 ngày; lịch sử thực thi Express cũng chỉ qua CloudWatch Logs, không đáp ứng yêu cầu audit từng bước như Standard.
- **C** — Lambda polling trả tiền cho từng ms chờ và bị giới hạn thời gian chạy (tối đa 30 phút theo doc hiện hành), không thể chờ 3 ngày; đây cũng là anti-pattern 'chờ trong Lambda' thay vì callback.
- **D** — Savings Plans (Compute) áp cho EC2, Fargate và Lambda, không áp cho phí state transition của Step Functions.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 2.2 Step Functions: Standard vs Express (giá và ngữ nghĩa)](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa)

### Câu 40 — Đáp án C

**Domain 3 · Task 3.1 (mô hình giá, kiến trúc tối ưu chi phí, AI/ML) · skill 3.1.4**

**Vì sao đúng:** Async inference đặt request vào hàng đợi, nhận payload lớn (S3, tới cỡ GB) và thời gian xử lý tới cỡ giờ, có thể **scale về 0 instance** khi không có backlog nên hết trả tiền GPU lúc rảnh; thông báo kết quả qua SNS. Lần yêu cầu đầu sau khi scale từ 0 có độ trễ khởi động vài phút, vẫn nằm trong ngưỡng 10 phút của đề.

**Vì sao các phương án còn lại sai:**
- **A** — Compute Savings Plan chỉ giảm đơn giá giờ, vẫn trả 24/7 cho các instance GPU nên tiền lúc rảnh còn nguyên; kém hơn việc đưa số instance về 0.
- **B** — Serverless Inference giới hạn payload khoảng 4 MB và timeout 60 giây và không có GPU, không hợp tài liệu 80–300 MB xử lý nhiều phút.
- **D** — Batch Transform chạy theo job (không giữ endpoint) nhưng chờ gom theo giờ khiến một số kết quả trễ hơn 60 phút, vi phạm yêu cầu 10 phút.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 4.3 SageMaker AI](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai)

### Câu 41 — Đáp án A

**Domain 3 · Task 3.2 (chi phí truyền dữ liệu và mạng) · skill 3.2.2**

**Vì sao đúng:** Chi phí inter-AZ ($0,01/GB mỗi chiều) chủ yếu đến từ consumer đọc từ leader ở AZ khác và pod gọi pod ở AZ khác. Follower fetching (KIP-392, `client.rack` + `RackAwareReplicaSelector`) cho consumer đọc từ replica cùng AZ; topology-aware routing/`PreferClose` ưu tiên endpoint cùng AZ. Cả hai giữ nguyên triển khai đa AZ (vẫn chịu mất một AZ) và ngữ nghĩa ordering theo partition.

**Vì sao các phương án còn lại sai:**
- **B** — Dồn compute vào một AZ phá yêu cầu chịu mất một AZ, và consumer vẫn đọc từ leader nằm ở AZ khác nên không hết phí inter-AZ.
- **C** — Interface endpoint của PrivateLink không miễn phí: có phí giờ theo từng AZ và phí xử lý dữ liệu theo GB (khoảng $0,01/GB). Từ 04/2022 AWS bỏ phí inter-AZ cho lưu lượng qua interface endpoint, nhưng hai loại phí trên vẫn còn, và cách này không giảm traffic giữa các microservice.
- **D** — Replication factor 1 làm mất độ bền và khả năng chịu mất AZ (yêu cầu bắt buộc); đồng thời consumer vẫn có thể đọc chéo AZ.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 2.5 AZ-aware architecture (giảm inter-AZ)](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#25-az-aware-architecture-giảm-inter-az)

### Câu 42 — Đáp án A và D

**Domain 3 · Task 3.2 (chi phí truyền dữ liệu và mạng) · skill 3.2.2**

**Vì sao đúng:** (A) 40 VPC × 3 NAT = 120 NAT gateway phải trả phí giờ dù ít traffic; gom về VPC egress qua TGW còn 3 NAT, chỉ thêm $0,02/GB TGW trên lượng nhỏ, vẫn đa AZ và có chỗ đặt inspection. (D) Gateway endpoint cho S3/DynamoDB miễn phí, đưa 80 TB/tháng ra khỏi phí xử lý NAT ($0,045/GB trong ví dụ của doc, khoảng $3.600/tháng) mà không tốn TGW.

**Vì sao các phương án còn lại sai:**
- **B** — VPC peering không hỗ trợ edge-to-edge routing: spoke không thể dùng NAT gateway nằm trong VPC được peer, nên thiết kế không hoạt động.
- **C** — Đưa 80 TB qua TGW và NAT trung tâm cộng dồn $0,02/GB TGW với $0,045/GB NAT, đắt hơn cả hiện trạng; đây chính là lưu lượng nên bỏ qua bằng gateway endpoint.
- **E** — NAT instance một AZ phá yêu cầu HA ba AZ, tăng vận hành, và lưu lượng lớn vẫn bị NAT xử lý trong khi gateway endpoint miễn phí hơn.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 4.3 PrivateLink và tập trung endpoint](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#43-privatelink-và-tập-trung-endpoint)

### Câu 43 — Đáp án D

**Domain 3 · Task 3.2 (chi phí truyền dữ liệu và mạng) · skill 3.2.4**

**Vì sao đúng:** PrivateLink không phụ thuộc định tuyến CIDR nên tránh được trùng dải, chỉ mở đúng một dịch vụ (một chiều) và không qua internet. Ước lượng theo giá trong doc: 12 endpoint × 2 AZ × $0,01 × 730 ≈ $175 + $0,01/GB × 1.000 GB ≈ $10, so với 12 attachment TGW × $0,05 × 730 ≈ $438 + $0,02/GB ≈ $20 (kiểm tra lại theo Region). Đủ rẻ hơn và đơn giản hơn.

**Vì sao các phương án còn lại sai:**
- **A** — VPC peering không thể tạo giữa các VPC có CIDR trùng nhau (kể cả route cụ thể hơn cũng không cứu được).
- **B** — Private NAT gateway có thể xử lý trùng CIDR nhưng thêm phí giờ + $/GB cho mỗi NAT và vẫn giữ attachment TGW: đắt và phức tạp hơn PrivateLink.
- **C** — Phơi API ra internet vi phạm yêu cầu, và traffic đi qua NAT gateway của consumer còn phát sinh phí xử lý NAT cùng data transfer.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 4.2 So sánh các cách nối VPC](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#42-so-sánh-các-cách-nối-vpc)

### Câu 44 — Đáp án A

**Domain 3 · Task 3.3 (phân bổ chi phí) · skill 3.3.2**

**Vì sao đúng:** Unblended cost phản ánh tiền ở thời điểm thanh toán nên khoản trả trước dồn vào account mua. Amortized cost phân bổ phí SP/RI theo kỳ hạn và gắn cho account dùng. Trong CUR 2.0, cột tương ứng là `savings_plan_savings_plan_effective_cost` (phần cam kết, gồm trả trước và định kỳ, phân cho từng dòng usage), không có cột nào tên "amortized cost"; CUR 2.0 (Data Exports) từ management account + Athena cho truy vấn SQL theo account và cost category. Dùng cột net (`savings_plan_net_savings_plan_effective_cost`) nếu có giảm giá riêng.

**Vì sao các phương án còn lại sai:**
- **B** — Unblended vẫn dồn phí trả trước vào tháng mua; tự phân bổ bằng bảng tính là thủ công, dễ sai và không truy vấn SQL được.
- **C** — Blended cost tính giá trung bình cho RI/On-Demand giữa các account, không trải đều phí Savings Plans theo kỳ hạn và không phải khuyến nghị cho chargeback.
- **D** — Tắt sharing khiến các BU không được hưởng lợi từ plan mua ở management account (plan chỉ giảm usage của account mua) nên làm tăng chi phí, không giải quyết cách báo cáo.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 2.1 Chọn công cụ](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ)

### Câu 45 — Đáp án C

**Domain 3 · Task 3.3 (phân bổ chi phí) · skill 3.3.4**

**Vì sao đúng:** Instance dùng chung bởi nhiều team nên tag EC2 không chia được. Split cost allocation data cho ECS tính chi phí khấu hao instance cho từng task theo CPU/bộ nhớ tiêu thụ và đưa vào CUR (cần bật ở Cost Management preferences và CUR có split data + resource ID; dữ liệu này **không hiển thị trong Cost Explorer**); tag của service/task (hoặc tag do ECS quản lý) được kích hoạt làm cost allocation tag để gom theo team.

**Vì sao các phương án còn lại sai:**
- **A** — Mỗi instance chạy task của nhiều team nên một tag Team trên instance không phản ánh mức dùng thực; chỉ cho một giá trị mỗi instance.
- **B** — Tách cluster theo team làm mất lợi ích bin-packing (utilization thấp, chi phí tăng) và mâu thuẫn yêu cầu giữ cluster dùng chung.
- **D** — Split charge của Cost Categories chia theo tỉ lệ cố định/đều/theo chi tiêu, không dựa trên CPU và bộ nhớ thực tế của task nên sai mục tiêu showback.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 4.2 Split cost allocation data (theo docs)](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#42-split-cost-allocation-data-theo-docs)

### Câu 46 — Đáp án B và E

**Domain 3 · Task 3.3 (phân bổ chi phí) · skill 3.3.4**

**Vì sao đúng:** (B) Application inference profile gắn tag, kích hoạt làm cost allocation tag → chi phí đô la theo team trong Cost Explorer/CUR. (E) Hoá đơn không có số token theo từng prompt: cần model invocation logs (S3/CloudWatch Logs) kèm `requestMetadata` rồi truy vấn bằng Athena để có token theo feature và tự quy đổi ra tiền.

**Vì sao các phương án còn lại sai:**
- **A** — Không gắn tag cost allocation lên foundation model dùng chung; nó không tách được team (muốn tách phải dùng application inference profile hoặc principal attribution).
- **C** — Cost Categories theo product attribute nhóm theo model/provider, không theo team (cả ba team cùng một model).
- **D** — Metric theo ModelId của model dùng chung gộp cả ba team, không cho phần của từng team và cũng không phải đô la hoá đơn.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 4.3 Chi phí Amazon Bedrock/GenAI (showback theo token)](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#43-chi-phí-amazon-bedrockgenai-showback-theo-token)

### Câu 47 — Đáp án B

**Domain 3 · Task 3.4 (chi phí lưu trữ và database) · skill 3.4.2**

**Vì sao đúng:** Workload tuần tự I/O lớn, không cần IOPS/độ trễ thấp → HDD. st1 có baseline 40 MiB/s mỗi TiB (volume 10 TiB ≈ 400 MiB/s, tối đa 500 MiB/s) đủ cho 300 MiB/s và rẻ hơn gp3 theo GB (khoảng $0,045 so với $0,08/GB-tháng trong số liệu tham khảo). Chỉ dùng cho volume dữ liệu (st1/sc1 không làm boot volume).

**Vì sao các phương án còn lại sai:**
- **A** — sc1 chỉ có baseline khoảng 12 MiB/s mỗi TiB (≈120 MiB/s ở 10 TiB, trần 250 MiB/s) nên không duy trì được 300 MiB/s.
- **C** — io2 Block Express là loại SSD đắt nhất, dành cho độ trễ dưới mili-giây/IOPS cao/độ bền 99,999% — những thứ workload này không cần.
- **D** — Savings Plans không áp dụng cho EBS; không giảm được phí lưu trữ.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 2.1 Các loại volume (theo docs EBS hiện hành)](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành)

### Câu 48 — Đáp án D

**Domain 3 · Task 3.4 (chi phí lưu trữ và database) · skill 3.4.4**

**Vì sao đúng:** Chỉ cần 35 điểm hằng ngày + 13 điểm hằng tháng thay vì ~400 điểm. Rule tháng chuyển cold sau 30 ngày (EBS hỗ trợ cold storage, snapshot archive rẻ hơn tới ~75%) và xoá sau 395 ngày — thoả điều kiện `DeleteAfterDays` ≥ `MoveToColdStorageAfterDays` + 90 (cold tối thiểu 90 ngày).

**Vì sao các phương án còn lại sai:**
- **A** — Xoá sau 60 ngày vi phạm điều kiện 90 ngày tối thiểu trong cold (60 < 7 + 90) và không giữ được điểm tháng trong 13 tháng. Ngoài ra, AWS Backup chỉ chuyển snapshot EBS sang cold khi lịch backup là **hằng tháng hoặc thưa hơn**, nên rule hằng ngày không dùng được.
- **B** — Continuous backup (PITR) không áp dụng cho EBS và tối đa chỉ 35 ngày, không đáp ứng yêu cầu 13 tháng.
- **C** — Rule hằng ngày không đủ điều kiện chuyển snapshot EBS sang cold (chỉ lịch hằng tháng hoặc thưa hơn). Kể cả chuyển được, giữ mọi điểm tới 400 ngày (cold biến snapshot thành full snapshot) vẫn tốn hơn nhiều so với chỉ giữ 13 điểm tháng.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

### Câu 49 — Đáp án A và B

**Domain 3 · Task 3.4 (chi phí lưu trữ và database) · skill 3.4.4**

**Vì sao đúng:** (A) Thay policy chung bằng hai backup policy gắn theo OU để có retention khác nhau: giảm 70 account non-prod từ 365 xuống 14 ngày. (Lưu ý: nếu giữ policy chung và chỉ gắn thêm một plan khác tên vào OU, hai plan được gộp và account chạy cả hai.) (B) Copy action có lifecycle riêng, nên bản sao ở Region 2 chỉ giữ 7 ngày thay vì kế thừa 365 ngày: giảm mạnh dung lượng lưu cross-Region.

**Vì sao các phương án còn lại sai:**
- **C** — RDS và Aurora (cluster) không hỗ trợ cold storage trong AWS Backup (cold chỉ cho EBS, EFS, DynamoDB có tính năng nâng cao, v.v.).
- **D** — Continuous backup giữ tối đa 35 ngày nên không thay được retention dài, và có chi phí riêng; không áp dụng cho EFS/EBS theo cách này.
- **E** — Logically air-gapped vault là tính năng bảo mật/cách ly, không phải cách giảm giá lưu trữ mỗi GB.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

### Câu 50 — Đáp án A

**Domain 4 · Task 4.1 (chiến lược migration) · skill 4.1.2**

**Vì sao đúng:** Yêu cầu gồm nhiều lớp: nhóm ứng dụng/wave, dịch cấu hình NSX sang VPC và rehost sang EC2 bản địa. AWS Transform for VMware (agentic) làm discovery, planning, chuyển đổi network và điều phối rehost dùng MGN (replication, test, cutover). Lưu ý: chỉ có RVTools thì Transform chỉ sinh cấu hình VPC; cần thêm file export của NSX để sinh security group, và Transform không tạo tài nguyên firewall. Đây là cách ít việc thủ công nhất cho 900 VM.

**Vì sao các phương án còn lại sai:**
- **B** — MGN chỉ lo replication/cutover; không lập wave, không dịch NSX sang VPC, nên phải làm tay phần khó nhất và chậm.
- **C** — Amazon EVS giữ nguyên VMware (vSphere/NSX) trong VPC — dùng để relocate khi muốn giữ công cụ VMware, không tạo EC2 bản địa như yêu cầu.
- **D** — VM Import/Export là sao chép image một lần theo từng VM, không có replication liên tục, cutover ngắn, wave hay dịch network.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 2.4 AWS Transform (khả năng agentic)](../D4-resilience-migration/4.1-chien-luoc-migration.md#24-aws-transform-khả-năng-agentic)

### Câu 51 — Đáp án C

**Domain 4 · Task 4.1 (chiến lược migration) · skill 4.1.4**

**Vì sao đúng:** Replatform nhấn mạnh 'giữ code, giảm vận hành'. Amazon MQ for RabbitMQ là broker managed giữ nguyên giao thức AMQP 0-9-1 (client chỉ đổi endpoint), có triển khai cluster đa AZ, AWS lo patch và vận hành; truy cập từ on-premises qua Direct Connect trong giai đoạn chuyển đổi.

**Vì sao các phương án còn lại sai:**
- **A** — SQS/SNS dùng API và ngữ nghĩa khác (không phải AMQP), buộc sửa 35 ứng dụng.
- **B** — Tự chạy RabbitMQ trên EC2 giữ được giao thức nhưng phải tự patch OS, cấu hình cluster, failover — trái yêu cầu không quản trị.
- **D** — Kafka là giao thức và mô hình khác (log phân vùng), phải viết lại producer/consumer.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 4. Replatform với dịch vụ managed (skill 4.1.4)](../D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414)

### Câu 52 — Đáp án B

**Domain 4 · Task 4.1 (chiến lược migration) · skill 4.1.6**

**Vì sao đúng:** Bỏ license Windows đòi hỏi ứng dụng chạy được trên Linux → phải chuyển .NET Framework sang .NET đa nền tảng. AWS Transform for .NET tự động phân tích và chuyển mã từ repo (modernize, không chỉ rehost), sau đó đóng container chạy Fargate (kể cả Graviton). Công sức porting thủ công nhỏ nhất.

**Vì sao các phương án còn lại sai:**
- **A** — Rehost lần nữa vẫn giữ Windows và License Included, tăng chi phí thay vì giảm.
- **C** — Elastic Beanstalk Windows vẫn chạy trên Windows Server (vẫn tốn license) và không đạt mục tiêu Linux container.
- **D** — Viết lại thủ công 120 ứng dụng sang ngôn ngữ khác là refactor lớn, rủi ro và chậm, trong khi có công cụ chuyển đổi tự động.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 6.2 Ứng dụng .NET và Windows](../D4-resilience-migration/4.1-chien-luoc-migration.md#62-ứng-dụng-net-và-windows)

### Câu 53 — Đáp án A và B

**Domain 4 · Task 4.1 (chiến lược migration) · skill 4.1.2**

**Vì sao đúng:** (A) MGN cho phép đặt staging subnet và bật data routing bằng private IP để luồng replication (TCP 1500) đi qua Direct Connect/VPN thay vì internet. (B) Post-launch template/actions (qua Systems Manager) tự cài SSM agent và chạy document sau khi test/cutover instance khởi chạy.

**Vì sao các phương án còn lại sai:**
- **C** — Agentless replication (snapshot qua MGN vCenter Client) sẽ hết hỗ trợ vào 15/12/2027 và không còn dùng cho triển khai mới; cách chuẩn là agent-based.
- **D** — Finalize cutover là bước dừng replication và xoá tài nguyên staging; để nguyên sẽ phát sinh chi phí EC2/EBS liên tục và không phải cơ chế rollback của MGN.
- **E** — VM Import/Export là image một lần, không replication liên tục, không có cutover ngắn, không tự động hoá post-launch; cũng không phải dịch vụ rehost cho Windows/Linux vật lý hàng loạt.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 2.3 Điểm cần nhớ cho đề thi](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi)

### Câu 54 — Đáp án D

**Domain 4 · Task 4.2 (disaster recovery) · skill 4.2.2**

**Vì sao đúng:** Replication liên tục sao chép cả khối đã bị mã hoá, nên trạng thái mới nhất không dùng được. DRS giữ PIT snapshot: mỗi 10 phút trong 60 phút gần nhất, mỗi giờ trong 24 giờ gần nhất (cố định) và theo ngày (mặc định 7 ngày). Lúc 05:00, điểm 01:00 còn nằm trong cửa sổ 24 giờ nên launch recovery instance từ điểm đó.

**Vì sao các phương án còn lại sai:**
- **A** — Trạng thái mới nhất đã chứa dữ liệu mã hoá; dùng AWS Backup khôi phục từng file chậm và làm lỡ RTO, trong khi PIT recovery có sẵn.
- **B** — Hai rule 10 phút và theo giờ là cố định; chỉ rule theo ngày chỉnh được (1–365 ngày), và đổi chính sách không tạo lại snapshot cho khoảng thời gian đã qua.
- **C** — Failback đưa dữ liệu về nguồn; ổ đĩa nguồn ở us-east-1 đã bị mã hoá và Region được coi là không dùng được, nên không phải cách khôi phục dữ liệu sạch.

**Đọc thêm:** [4.2-disaster-recovery.md — 2.2 Kiến trúc](../D4-resilience-migration/4.2-disaster-recovery.md#22-kiến-trúc)

### Câu 55 — Đáp án A

**Domain 4 · Task 4.2 (disaster recovery) · skill 4.2.4**

**Vì sao đúng:** Region switch cho phép thiết kế plan (workflow → step → execution block, tuần tự/song song), kích hoạt thủ công hoặc bằng CloudWatch alarm, đa tài khoản, active/passive cho cả failover lẫn failback, plan chạy qua data plane ở mỗi Region nên không phụ thuộc Region đang lỗi, có dashboard và báo cáo thực thi. Block EKS scale pod và dựa vào node auto-scaler của bạn để thêm node. Alarm kích hoạt nên đặt ở Region khác với Region bị ngừng.

**Vì sao các phương án còn lại sai:**
- **B** — Route 53 chỉ chuyển DNS; không promote Aurora, không scale EKS, không có plan/báo cáo, và phụ thuộc TTL.
- **C** — Global Accelerator chỉ điều hướng traffic (traffic dial); các tác vụ dữ liệu và scale vẫn phải làm tay.
- **D** — State machine đặt ở Region đang lỗi có thể không chạy được đúng lúc cần, và phải tự dựng toàn bộ logic/báo cáo.

**Đọc thêm:** [4.2-disaster-recovery.md — 4.5 ARC Region switch](../D4-resilience-migration/4.2-disaster-recovery.md#45-arc-region-switch)

### Câu 56 — Đáp án C và E

**Domain 4 · Task 4.2 (disaster recovery) · skill 4.2.6**

**Vì sao đúng:** Multi-cluster đòi hỏi đồng bộ những thứ gắn theo cluster/Region: IAM role là toàn cục nhưng association của Pod Identity (hoặc OIDC provider của IRSA) tạo riêng cho từng cluster → AccessDenied khi thiếu; ACM certificate là tài nguyên theo Region nên phải cấp/nhập ở us-west-2 rồi dùng cho ALB ở đó.

**Vì sao các phương án còn lại sai:**
- **A** — Control plane EKS thuộc một Region; node của cluster phải nằm trong VPC/Region của cluster, không có cluster trải hai Region.
- **B** — Certificate ACM không dùng chéo Region cho ALB (chỉ CloudFront dùng cert ở us-east-1); phải có cert ở chính Region của ALB.
- **D** — EBS volume gắn theo AZ và không tự sao chép sang Region khác; nếu có state cần EFS replication, AWS Backup hoặc dịch vụ dữ liệu ngoài (ở đây pod đã stateless).

**Đọc thêm:** [4.2-disaster-recovery.md — 6.3 Các yếu tố cần đồng bộ giữa cluster](../D4-resilience-migration/4.2-disaster-recovery.md#63-các-yếu-tố-cần-đồng-bộ-giữa-cluster)

### Câu 57 — Đáp án C

**Domain 4 · Task 4.2 (disaster recovery) · skill 4.2.4**

**Vì sao đúng:** Health checker công cộng của Route 53 nằm trên internet nên không kiểm tra được IP riêng. Dùng health check loại CloudWatch alarm (theo dõi `UnHealthyHostCount`/`HealthyHostCount` của NLB) gắn vào bản ghi primary: khi alarm ALARM, bản ghi primary unhealthy và Route 53 trả secondary — vẫn dựa vào data plane. (Hiện Route 53 còn có **private endpoint health check** gửi request từ một nguồn đặt trong VPC; đề không đưa phương án này: [docs](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html).)

**Vì sao các phương án còn lại sai:**
- **A** — Mở security group không giúp: health checker không có đường mạng tới địa chỉ IP riêng trong VPC.
- **B** — Weighted record không dựa trên health check nên không tự loại endpoint lỗi, và TTL 0 không phát hiện sự cố.
- **D** — Calculated health check chỉ gộp kết quả; các check thành phần vẫn cùng không tới được IP riêng nên luôn unhealthy.

**Đọc thêm:** [4.2-disaster-recovery.md — 4.2 Route 53: health check và failover](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover)

### Câu 58 — Đáp án B

**Domain 4 · Task 4.3 (business continuity) · skill 4.3.4**

**Vì sao đúng:** EBS snapshot lock chế độ compliance: sau cooling-off (1–72 giờ) không thể mở khoá, đổi mode hay giảm thời gian — chỉ tăng; snapshot vẫn dùng bình thường (tạo volume, copy). Đáp ứng 'không ai kể cả root', áp được lúc tạo bằng pipeline.

**Vì sao các phương án còn lại sai:**
- **A** — Recycle Bin không ngăn thao tác xoá: snapshot vẫn bị xoá khỏi danh sách và chuyển vào bin, không dùng để tạo volume được cho tới khi khôi phục (không ai xoá tay được khỏi bin, nhưng thời hạn giữ tính từ lúc xoá). Khoá rule chỉ chống sửa/xoá rule và vẫn mở khoá được sau unlock delay (7–30 ngày), nên không phải kiểm soát không đảo ngược.
- **C** — SCP có thể bị gỡ bởi quản trị Organizations, không áp cho management account và không phải cơ chế bất biến theo từng snapshot.
- **D** — Governance mode cho phép người có `ec2:UnlockSnapshot` mở khoá; kẻ có quyền admin có thể tự cấp quyền đó nên không đáp ứng yêu cầu.

**Đọc thêm:** [4.3-business-continuity.md — 4.2 Bốn cơ chế "khoá" cần phân biệt tuyệt đối](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối)

### Câu 59 — Đáp án D

**Domain 4 · Task 4.3 (business continuity) · skill 4.3.2**

**Vì sao đúng:** RTO phải đo từ lúc lỗi bắt đầu tới khi chức năng nghiệp vụ phục hồi (giao dịch checkout thành công), không phải lúc DB 'available'. FIS có action failover Aurora và stop condition là CloudWatch alarm; canary của Synthetics chạy giao dịch thật theo lịch cho dấu thời gian khách quan, bao gồm cả độ trễ kết nối lại và DNS cache.

**Vì sao các phương án còn lại sai:**
- **A** — Sự kiện RDS chỉ cho thời điểm ở tầng database, bỏ qua thời gian ứng dụng kết nối lại và DNS cache; thử thủ công cũng không lặp lại và không có stop condition.
- **B** — Resilience Hub cho ước tính dựa trên cấu hình; chỉ đo thật khi chạy test (SOP/FIS), nên không thể coi là số đo thực tế.
- **C** — Trạng thái cluster 'available' không chứng minh API phục vụ được giao dịch; thủ công, không có điều kiện dừng an toàn.

**Đọc thêm:** [4.3-business-continuity.md — 2.1 Nguyên tắc đo](../D4-resilience-migration/4.3-business-continuity.md#21-nguyên-tắc-đo)

### Câu 60 — Đáp án A

**Domain 4 · Task 4.3 (business continuity) · skill 4.3.4**

**Vì sao đúng:** Theo docs AWS Backup: khi đóng account, tài khoản bị tạm ngưng 90 ngày; nếu không mở lại, nội dung vault bị xoá kể cả khi có Vault Lock. Giải pháp là bản sao tự động sang tài khoản backup riêng (vault cách ly logic), tách khỏi quyền root của account production.

**Vì sao các phương án còn lại sai:**
- **B** — Retention dài hơn không cứu được kịch bản đóng account: nội dung vault vẫn bị xoá sau 90 ngày.
- **C** — Bản sao khác Region nhưng cùng account vẫn bị xoá khi đóng account.
- **D** — Audit Manager chỉ báo cáo (phát hiện), không tạo bản sao ngoài account nên không bảo vệ dữ liệu.

**Đọc thêm:** [4.3-business-continuity.md — 4.1 Mô hình mối đe doạ](../D4-resilience-migration/4.3-business-continuity.md#41-mô-hình-mối-đe-doạ)

### Câu 61 — Đáp án C

**Domain 5 · Task 5.1 (infrastructure as code) · skill 5.1.2**

**Vì sao đúng:** Lambda Hook chạy mã tuỳ ý nên gọi được API bên ngoài, và CloudFormation gọi Hook **trước khi** provision, bất kể ai hay công cụ nào triển khai stack. Hook phải được activate theo từng account + Region, nên dùng StackSets để phủ cả tổ chức. Failure mode `WARN` cho giai đoạn đo tác động, sau đó đổi sang `FAIL` để chặn.

**Vì sao các phương án còn lại sai:**
- **A** — Guard Hook đánh giá dữ liệu có cấu trúc (template, cấu hình tài nguyên) theo luật khai báo; DSL của Guard không gọi được HTTPS API để tra bản ghi phê duyệt.
- **B** — Chỉ có tác dụng với team dùng đúng template chuẩn; ai tự viết template khác hoặc bỏ custom resource là lọt, nên không đạt "no matter who deploys".
- **D** — AWS Config rule ở đây là kiểm soát phát hiện (detective): load balancer đã được tạo và mở ra internet rồi mới bị phát hiện, không chặn trước khi provision.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 2.3 CloudFormation Hooks](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#23-cloudformation-hooks)

### Câu 62 — Đáp án B và D

**Domain 5 · Task 5.1 (infrastructure as code) · skill 5.1.4**

**Vì sao đúng:** Với service-managed StackSet, khi account rời OU đích thì mặc định stack bị xoá; thiết lập **retain stacks** giữ lại stack và tài nguyên mà vẫn giữ auto-deployment cho account mới. CloudFormation **không** deploy stack vào management account kể cả khi nó nằm trong tổ chức hay OU đích, nên phải triển khai riêng (stack thường hoặc self-managed StackSet).

**Vì sao các phương án còn lại sai:**
- **A** — Nhắm root vẫn không đưa được stack vào management account. Ngoài ra account trong Suspended OU vẫn bị tính là đích, không đúng phạm vi mong muốn (chỉ Workloads).
- **C** — Self-managed StackSet không có automatic deployment theo OU, nên account mới không tự nhận baseline.
- **E** — Management account không thể bị StackSet service-managed triển khai tới, dù nằm trong OU nào.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 4.3 Auto-deployment](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#43-auto-deployment)

### Câu 63 — Đáp án B

**Domain 5 · Task 5.1 (infrastructure as code) · skill 5.1.1**

**Vì sao đúng:** **Stack refactoring** được thiết kế đúng cho việc tách stack quá lớn: di chuyển tài nguyên (đổi cả logical ID nếu cần) giữa các stack mà không tạo lại, có bước preview trước khi execute. Lưu ý: không hỗ trợ stack có stack policy (đề đã nói không có) và không được đổi cấu hình tài nguyên trong lúc refactor.

**Vì sao các phương án còn lại sai:**
- **A** — Chuyển định nghĩa sang nested stack bằng update thường khiến CloudFormation xoá tài nguyên ở stack cha và tạo mới ở stack con (trùng tên hoặc mất dữ liệu).
- **C** — Làm được và không mất dữ liệu, nhưng nhiều bước thủ công (đặt Retain, gỡ, khai báo định danh, import) và không có một preview duy nhất cho toàn bộ việc di chuyển.
- **D** — Stack mới sẽ cố **tạo** tài nguyên trùng tên đang tồn tại nên thất bại; CloudFormation không tự "nhận" tài nguyên theo tên.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 1.2 Đưa tài nguyên vào IaC và tổ chức lại stack](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional)

### Câu 64 — Đáp án A và D

**Domain 5 · Task 5.2 (CI/CD và DevSecOps) · skill 5.2.2**

**Vì sao đúng:** AWS Signer + **code signing configuration** với policy `Enforce` khiến Lambda từ chối deployment có package không ký, bị sửa, hoặc ký bởi profile không được phép. Code signing chỉ áp cho function đã gắn cấu hình, nên cần **SCP** dùng condition key `lambda:CodeSigningConfigArn` khi tạo function và khoá quyền thay đổi/gỡ cấu hình để developer không lách được.

**Vì sao các phương án còn lại sai:**
- **B** — Inspector quét lỗ hổng và phát hiện sau, không xác thực nguồn gốc package và không chặn deployment.
- **C** — `Warn` vẫn cho deploy package không hợp lệ, chỉ ghi nhận; đề yêu cầu từ chối.
- **E** — Kiểm tra sau khi code đã được cập nhật (detective), và ai có quyền sửa function cũng sửa được tag.

**Đọc thêm:** [5.2-cicd-devsecops.md — 2.4 Ký artifact](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#24-ký-artifact-codeimage-signing)

### Câu 65 — Đáp án D

**Domain 5 · Task 5.2 (CI/CD và DevSecOps) · skill 5.2.4**

**Vì sao đúng:** Bedrock RAG evaluation hỗ trợ **bring your own inference response data**: dataset JSONL chứa prompt, output của ứng dụng, `retrievedPassages` và `referenceResponses`. Lưu ý mỗi loại job có bộ metric riêng: **context coverage** thuộc job **retrieve-only**, còn **faithfulness** và **correctness** thuộc job **retrieve-and-generate**, nên pipeline chạy cả hai loại job. LLM judge chấm điểm và pipeline đọc điểm làm cổng chất lượng, không phải di chuyển retrieval hay model.

**Vì sao các phương án còn lại sai:**
- **A** — Đánh giá một hệ RAG khác (knowledge base + model Bedrock), không phải hệ đang phát hành; vi phạm yêu cầu không chuyển retrieval/model.
- **B** — Programmatic metrics của model evaluation không đo độ bám vào passage đã truy xuất hay độ phủ context.
- **C** — Contextual grounding check đo grounding/relevance của từng câu trả lời nhưng không đo context coverage so với đáp án chuẩn hay correctness, và cần thêm mã tổng hợp.

**Đọc thêm:** [5.2-cicd-devsecops.md — 6.4 Bedrock Evaluations trong pipeline](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai)

### Câu 66 — Đáp án A

**Domain 5 · Task 5.2 (CI/CD và DevSecOps) · skill 5.2.5**

**Vì sao đúng:** **AWS AppConfig feature flags** tách release khỏi deploy: deployment strategy tăng dần theo thời gian, tự rollback khi CloudWatch alarm chuyển sang `ALARM` hoặc `INSUFFICIENT_DATA` trong lúc triển khai, và tắt flag bất kỳ lúc nào mà không đụng task definition. Agent sidecar lo cache/poll nên gần như không phải viết mã.

**Vì sao các phương án còn lại sai:**
- **B** — Đáp ứng được nhưng phải tự xây logic tăng dần và rollback; nhiều mã hơn AppConfig.
- **C** — Đổi biến môi trường cần task definition và deployment mới, trái yêu cầu.
- **D** — Tự viết lịch tăng tỷ lệ, rollback và đọc flag; nhiều mã và nhiều thành phần phải vận hành.

**Đọc thêm:** [5.2-cicd-devsecops.md — 5.7 Tách deploy khỏi release](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#57-tách-deploy-khỏi-release-dữ-liệu)

### Câu 67 — Đáp án C

**Domain 5 · Task 5.2 (CI/CD và DevSecOps) · skill 5.2.3**

**Vì sao đúng:** Cross-Region action yêu cầu pipeline khai báo **artifact store cho mỗi Region** có action, mỗi bucket dùng KMS key cùng Region. CodePipeline tự copy artifact đã build sang bucket eu-west-1, nên đúng một artifact được triển khai ở cả hai nơi.

**Vì sao các phương án còn lại sai:**
- **A** — Build lại ở Region thứ hai tạo ra artifact khác (dependency, thời điểm build), không đạt "exactly the artifact".
- **B** — Thiếu artifact store ở eu-west-1 thì action cross-Region không hợp lệ; artifact cũng không được lưu và mã hoá trong Region đó.
- **D** — Action của CodePipeline lấy input qua artifact của pipeline, không trỏ tới object được replicate; thêm thành phần phải tự đồng bộ thời điểm.

**Đọc thêm:** [5.2-cicd-devsecops.md — 4.4 Pipeline đa Region](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#44-pipeline-đa-region)

### Câu 68 — Đáp án D

**Domain 5 · Task 5.3 (observability và monitoring) · skill 5.3.2**

**Vì sao đúng:** Account setting mặc định `containerInsights=enhanced` (`put-account-setting-default`, áp cho mọi principal chưa có setting riêng) chỉ áp cho **cluster mới**; cluster có sẵn phải cập nhật bằng `update-cluster-settings`. Enhanced observability cho metric tới mức task và container cùng dashboard có sẵn, không cần sửa task definition với Fargate.

**Vì sao các phương án còn lại sai:**
- **A** — Account setting không tự áp ngược cho 40 cluster đã tồn tại.
- **B** — Bản tiêu chuẩn không có mức quan sát container chi tiết như enhanced, và phụ thuộc mọi team dùng đúng template.
- **C** — Buộc sửa task definition của các team, trái yêu cầu và tốn vận hành.

**Đọc thêm:** [5.3-observability.md — 2.2 Các biến thể Container Insights](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#22-ba-biến-thể-bạn-cần-phân-biệt)

### Câu 69 — Đáp án B

**Domain 5 · Task 5.3 (observability và monitoring) · skill 5.3.4**

**Vì sao đúng:** **Composite alarm** gộp nhiều alarm, chỉ gắn action ở mức tổng nên một sự cố chỉ page một lần; **actions suppressor** (một alarm dựa trên metric deployment) tạm chặn action của composite alarm trong lúc deploy; đặt `WaitPeriod`/`ExtensionPeriod` (khuyến nghị 60 giây) để bù độ trễ khi suppressor đổi trạng thái. Các alarm con vẫn đánh giá và hiển thị bình thường.

**Vì sao các phương án còn lại sai:**
- **A** — Không giải quyết nhiều page cho một sự cố; nếu pipeline lỗi giữa chừng, alarm bị tắt action vô thời hạn.
- **C** — AND yêu cầu cả tám alarm cùng ALARM mới page, nên bỏ sót phần lớn sự cố.
- **D** — Làm chậm phát hiện mọi sự cố 15 phút và phải tự viết logic khử trùng lặp; spike deployment vẫn có thể page.

**Đọc thêm:** [5.3-observability.md — 4.1 Các loại alarm](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch)

### Câu 70 — Đáp án B và E

**Domain 5 · Task 5.3 (observability và monitoring) · skill 5.3.6**

**Vì sao đúng:** Canary trong VPC không có đường ra internet phải gửi **metric tới CloudWatch** (interface endpoint `com.amazonaws.<region>.monitoring`) và **artifact tới S3** (gateway endpoint gắn vào route table của subnet). Như vậy không cần IGW hay NAT.

**Vì sao các phương án còn lại sai:**
- **A** — Cần internet gateway và mở ứng dụng nội bộ ra internet, vi phạm policy.
- **C** — Endpoint Synthetics/Lambda phục vụ gọi API quản lý, không phải đường canary đẩy metric và artifact.
- **D** — Không gán được public IP cho ENI của canary để ra internet theo cách này, và virtual private gateway không cung cấp đường tới dịch vụ AWS công cộng.

**Đọc thêm:** [5.3-observability.md — 6.1 Canary](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#61-canary-chi-tiết-cần-nhớ)

### Câu 71 — Đáp án A

**Domain 5 · Task 5.3 (observability và monitoring) · skill 5.3.2**

**Vì sao đúng:** **AMP managed collector** (agentless) tự khám phá và scrape metric trên EKS (cả EC2 và Fargate); workspace lo lưu trữ, đánh giá alerting rule bằng PromQL; Amazon Managed Grafana giữ dashboard.

**Vì sao các phương án còn lại sai:**
- **B** — Phải viết lại dashboard và rule, trái yêu cầu giữ PromQL và Grafana dashboards.
- **C** — Vẫn tự vận hành Prometheus, scraper và lưu trữ.
- **D** — Phải tự vận hành collector, và DaemonSet không chạy trên Fargate.

**Đọc thêm:** [5.3-observability.md — 2.3 Container Insights và các công cụ gần giống](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống)

### Câu 72 — Đáp án C

**Domain 5 · Task 5.3 (observability và monitoring) · skill 5.3.4**

**Vì sao đúng:** **Anomaly detection** học tính mùa vụ (ngày/tuần) và xu hướng nên không phải chỉnh ngưỡng tay; chọn điều kiện 'thấp hơn band'. `TreatMissingData = breaching` để việc ngừng gửi metric cũng kích hoạt alarm.

**Vì sao các phương án còn lại sai:**
- **A** — Ngưỡng tĩnh lấy từ đáy tháng trước không theo mùa vụ: sụt mạnh giờ cao điểm vẫn trên ngưỡng, và phải cập nhật khi doanh số tăng.
- **B** — `notBreaching` coi thiếu dữ liệu là bình thường, nên publisher chết thì không có cảnh báo.
- **D** — Vẫn phải duy trì ngưỡng tay; `ignore` giữ nguyên trạng thái cũ (thường là OK) khi mất dữ liệu.

**Đọc thêm:** [5.3-observability.md — 4.1 Các loại alarm](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch)

### Câu 73 — Đáp án D

**Domain 5 · Task 5.4 (tự động hoá vận hành) · skill 5.4.2**

**Vì sao đúng:** Với reserved concurrency thấp, poller vẫn kéo message và gọi hàm vượt trần, bị throttle, message quay lại queue và tăng receive count cho tới khi vào DLQ. **Maximum concurrency** của event source mapping giới hạn số invocation đồng thời ngay từ phía poller, message còn lại nằm chờ trong queue. Reserved concurrency (nếu giữ) phải không nhỏ hơn giá trị này.

**Vì sao các phương án còn lại sai:**
- **A** — Giảm tần suất nhưng không ngăn poller mở rộng vượt 20; vẫn throttle khi tải lớn, và batch lớn hơn làm mỗi invocation lâu hơn.
- **B** — Provisioned concurrency chỉ làm ấm môi trường, không phải trần đồng thời; hàm có thể scale vượt 20 và phá giới hạn đối tác.
- **C** — Chỉ trì hoãn việc vào DLQ, throttling vẫn diễn ra; đợt đủ lớn vẫn đẩy message hợp lệ vào DLQ.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 2.4 Rate limiting, buffer và load shedding](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding)

### Câu 74 — Đáp án A và C

**Domain 5 · Task 5.4 (tự động hoá vận hành) · skill 5.4.4**

**Vì sao đúng:** `ReportBatchItemFailures` cho Lambda checkpoint tới record lỗi nên các record thành công trước đó không chạy lại. Giới hạn retry + `BisectBatchOnFunctionError` cô lập record độc để shard tiếp tục; **S3 on-failure destination** nhận cả nội dung record (payload).

**Vì sao các phương án còn lại sai:**
- **B** — Chỉ thu hẹp phạm vi bị chặn; record lỗi vẫn bị retry tới khi hết hạn và không được lưu lại.
- **D** — Đích SQS/SNS chỉ nhận **metadata** (shard, khoảng sequence number), muốn lấy nội dung phải đọc lại stream trước khi hết retention.
- **E** — Dead-letter queue của function áp cho invocation bất đồng bộ, không áp cho event source mapping của Kinesis.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 4.5 Lambda retry policies](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#45-lambda-retry-policies-đã-kiểm-tra-docs)

### Câu 75 — Đáp án B

**Domain 5 · Task 5.4 (tự động hoá vận hành) · skill 5.4.4**

**Vì sao đúng:** **Instance maintenance policy** kiểu launch before terminating (min healthy 100%, max >100%) khiến ASG tạo instance mới và đợi sẵn sàng rồi mới kết thúc instance cũ, áp cho cả thay thế do health check lẫn instance refresh. Instance do script đánh dấu unhealthy vẫn đang phục vụ, nên tạo instance thay thế trước giữ được đủ capacity (nếu instance đã hỏng hẳn và bị ALB ngừng gửi request thì capacity giảm ngay từ lúc hỏng, launch before terminating không bù được phần đó). Default instance warmup đảm bảo instance mới chưa sẵn sàng không được tính là healthy; capacity trở lại bình thường sau đó.

**Vì sao các phương án còn lại sai:**
- **A** — Trả tiền cho hai instance dư liên tục, trái ràng buộc chi phí.
- **C** — Grace period chỉ áp cho instance **mới** khởi động (bỏ qua health check ban đầu), không giữ instance hỏng phục vụ lâu hơn.
- **D** — Khi vào trạng thái terminating, instance đã bị deregister khỏi target group nên không còn nhận request; hook chỉ trì hoãn việc tắt máy.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 4.3 ASG health check và chiến lược thay thế](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#43-asg-health-check-và-chiến-lược-thay-thế-đã-kiểm-tra-docs)
