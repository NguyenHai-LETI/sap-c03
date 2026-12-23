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

- **Vì sao đúng:** nhu cầu chủ yếu là broadcast tới hàng trăm nghìn subscriber theo kênh. **AppSync Events** có channel namespace, publish qua HTTP/WebSocket, subscribe bằng WebSocket tới hàng triệu subscriber, hỗ trợ Cognito và nhận sự kiện từ EventBridge; AWS lo kết nối và scale, bỏ được bảng connection ID và vòng lặp `@connections`.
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

- **Vì sao đúng:** PHZ `example.com` che toàn bộ miền với VPC (tên không có trong PHZ không rơi về public zone), nên www và status bị lỗi. Resolver chọn zone **khớp cụ thể nhất**: PHZ tên `shop.example.com` chỉ áp cho tên đó, các tên còn lại tiếp tục phân giải công khai; không cần duy trì bản ghi trùng.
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

- **Vì sao đúng:** phiên **role chaining** bị giới hạn tối đa **1 giờ**, nên `DurationSeconds=14400` thất bại. Cho role instance assume **trực tiếp** từng migration role (sửa trust policy) thì phiên tối đa bằng max session duration của role (6 giờ), đủ cho 4 giờ.
- **A sai:** nâng max session của hub role không gỡ trần 1 giờ của chaining.
- **C sai:** `GetSessionToken` chỉ dành cho IAM user hoặc root, không gọi được bằng credentials của role.
- **D sai:** session policy chỉ **thu hẹp** quyền, không kéo dài thời lượng.
- Xem: [Task 2.1 §3.2 — Cross-account: assume role hay resource-based policy?](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy)

### Câu 24 — Đáp án C
**Domain 2 · Task 2.2 · Skill 2.2.2** (mã hoá in transit, quản lý chứng chỉ, Private CA)

- **Vì sao đúng:** **Private CA short-lived certificate mode** cấp chứng chỉ tối đa 7 ngày (ở đây 3 ngày), không cần CRL/OCSP và rẻ hơn nhiều so với general-purpose (khoảng 50 USD so với 400 USD mỗi CA mỗi tháng theo trang giá).
- **A sai:** ACM exportable public certificate hiệu lực khoảng 198 ngày, vượt giới hạn 3 ngày, và là chứng chỉ công cộng cho tên miền công cộng.
- **B sai:** general-purpose mode đắt hơn và cần hạ tầng thu hồi (CRL), chính điều đề muốn tránh.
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

- **Vì sao đúng:** Runtime dùng **JWT bearer** với discovery URL Okta và audience cho inbound; **AgentCore Identity** làm outbound OAuth 3LO (authorization code, người dùng đồng ý) với Google, token nằm trong **token vault** mã hoá bằng KMS và chỉ trả cho đúng cặp agent + user, nên code agent không thấy token.
- **B sai:** header user-id với SigV4 **không được xác minh**, chỉ dựa vào IAM giới hạn ai được truyền.
- **C sai:** client credentials (2LO) là máy-máy với tài khoản dùng chung, không có sự đồng ý của từng nhân viên và lộ secret trong biến môi trường.
- **D sai:** tự lưu token ở DynamoDB để code đọc/refresh làm code agent thấy token, ngược yêu cầu.
- Xem: [Task 2.5 §2.2 — Amazon Bedrock AgentCore Identity](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#22-amazon-bedrock-agentcore-identity)

### Câu 37 — Đáp án B
**Domain 2 · Task 2.5 · Skill 2.5.3** (giám sát của con người: Step Functions)

- **Vì sao đúng:** **Standard** workflow với `.waitForTaskToken` chờ tới 1 năm, có `TimeoutSeconds` và `Catch States.Timeout` để từ chối an toàn (fail-closed) sau 7 ngày; lịch sử execution và CloudTrail phục vụ audit. Task token phải được gửi bởi principal **cùng account** với state machine, nên API + Lambda trong account chứa state machine nhận quyết định rồi gọi `SendTaskSuccess/Failure`.
- **A sai:** Express chỉ hỗ trợ Request-Response, không có callback.
- **C sai:** token gửi từ principal ở account khác sẽ không hoạt động.
- **D sai:** Wait cố định 7 ngày làm mọi yêu cầu chờ đủ 7 ngày kể cả khi đã duyệt, và không có cơ chế dừng khi nhận quyết định.
- Xem: [Task 2.5 §3.2 — AWS Step Functions — callback pattern (`.waitForTaskToken`)](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) và [Task 2.5 §3.4 — Chọn cơ chế](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

### Câu 38 — Đáp án A, B
**Domain 2 · Task 2.5 · Skill 2.5.1** (guardrails và ép buộc tuân thủ cho GenAI)

- **Vì sao đúng:** ép guardrail toàn tổ chức bằng **chính sách Amazon Bedrock** của Organizations: A chuẩn bị guardrail ở management account (mọi Region cần ép), tạo **version số** bất biến và resource-based policy cấp `bedrock:ApplyGuardrail` cho organization; B bật policy type Bedrock và gắn policy tham chiếu ARN + version vào root. Áp dụng cho mọi lời gọi model, không cần sửa code.
- **C sai:** SCP với `bedrock:GuardrailIdentifier` chỉ hỗ trợ bốn API gọi model và gây AccessDenied với `RetrieveAndGenerate`/`InvokeAgent`; lại buộc code phải truyền guardrail.
- **D sai:** Automated Reasoning không được hỗ trợ trong enforcement (làm effective policy không hợp lệ).
- **E sai:** `PutEnforcedGuardrailConfiguration` chỉ ép cho một account và một Region mỗi lần gọi.
- Xem: [Task 2.5 §1.6 — Ép buộc guardrail (enforcement) — ba tầng](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng) và [Task 2.5 §1.7 — Organization-level enforcement (guardrail do management account quản lý)](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý)
