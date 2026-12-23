---
pack: mock-02
title: Đề thi thử 02
exam: SAP-C03
origin: imported
source: practice-exams/mock-02-exam.md
---

# Đề thi thử 02

> Sinh bởi `npm run import` từ `practice-exams/mock-02-*` — sửa ở file nguồn rồi chạy lại, đừng sửa file này.

## Q mock02-q01
- domain: design
- task: 1.1
- topic: integration
- services: ElastiCache, S3, EC2, EC2 Auto Scaling, ALB
- tags: spot-instances, redis-vs-memcached, multi-az, ttl, s3-presigned-url
- difficulty: hard
- time: 144
- skills: 1.1.s2
- concept: ứng dụng stateless, externalized state
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#2-ứng-dụng-stateless-và-externalized-state
- source: practice-exams/mock-02-exam.md#Q1

A retailer runs a legacy Java web application on EC2 instances in an Auto Scaling group that sits behind an ALB. Shopping-cart state is held in each instance's memory with ALB stickiness enabled, and customers' product-return photos are written to the instance's local disk and collected by a nightly batch job. During scale-in events and Spot interruptions, customers lose their carts and photos disappear before the batch job runs. The company wants the application tier to be fully stateless so that any instance can be terminated at any time without data loss, while keeping code changes small. Which combination of changes meets these requirements? (Choose TWO.)

- A. Store sessions in an Amazon ElastiCache (Valkey) replication group with Multi-AZ automatic failover, and set a TTL on each session key.
- B. Increase the ALB stickiness duration to seven days and set the maximum deregistration delay so that instances can finish serving their sessions before termination.
- C. Have the browser upload photos directly to an Amazon S3 bucket by using presigned URLs issued by the application, and store only the object keys in the application database.
- D. Attach a shared Amazon EBS io2 volume with Multi-Attach to all instances in the Auto Scaling group, and write both the session files and the uploaded photos to that volume.
- E. Write uploads to the instance store volume, and run a cron job every minute on each instance that copies new files to an Amazon S3 bucket.

**Answer:** A, C

**Explanation:** Đáp án A, C — Session state moves to ElastiCache with Multi-AZ and uploads go straight to S3 via presigned URLs, making instances stateless; stickiness, Multi-Attach EBS and instance store keep state on or tied to instances.

**Domain 1 · Task 1.1 · skill 1.1.2** (ứng dụng stateless, externalized state)

- **Vì sao đúng:** A đưa session ra ElastiCache (Valkey) có Multi-AZ failover và TTL, nên instance nào bị scale-in hay Spot thu hồi cũng không làm mất giỏ hàng. C cho trình duyệt upload thẳng lên S3 bằng presigned URL, tệp không bao giờ nằm trên đĩa instance; DB chỉ giữ object key.
- **B sai:** kéo dài sticky và deregistration delay chỉ trì hoãn mất dữ liệu; Spot interruption vẫn có cảnh báo chỉ 2 phút, và sticky chính là điều ứng dụng stateless phải bỏ.
- **D sai:** EBS Multi-Attach chỉ gắn được vào các instance **trong cùng một AZ** và cần file system cluster-aware; không phải nơi lưu session hay upload cho ASG nhiều AZ.
- **E sai:** instance store mất khi instance dừng; cron mỗi phút vẫn để lộ khoảng trống mất dữ liệu.
- Xem: [Task 1.1 §2 — Ứng dụng stateless và externalized state](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#2-ứng-dụng-stateless-và-externalized-state)

---

## Q mock02-q02
- domain: design
- task: 1.1
- topic: integration
- services: DynamoDB, S3, Lambda, Step Functions
- tags: orchestration
- difficulty: medium
- time: 144
- skills: 1.1.s4
- concept: workflow nhiều bước, durable execution
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken
- source: practice-exams/mock-02-exam.md#Q2

An insurance company uses an AWS Step Functions Standard workflow to settle claims. After submitting a claim to a partner, the workflow loops through a Wait state (60 seconds), a Lambda status check, and a Choice state until the partner publishes a settlement file to Amazon S3, which can take from a few hours to 30 days. Long-running executions now fail because the execution history exceeds the maximum number of events. The payment step that follows the loop is not idempotent, so the workflow must stay a Standard workflow. Processing must start within two minutes after the file arrives. Which redesign meets these requirements with the LEAST change to the workflow?

- A. Convert the workflow to an Express workflow that writes its execution history to Amazon CloudWatch Logs instead of counting events against a quota, and keep the polling loop.
- B. Replace the loop with a .waitForTaskToken task, store the token in Amazon DynamoDB, and have an S3 event-triggered Lambda function call SendTaskSuccess when the file arrives.
- C. Increase the Wait state from 60 seconds to 30 minutes, and keep the Lambda status check and the Choice state, so that the loop generates fewer history events over 30 days.
- D. Open an AWS Support case to raise the maximum execution history size quota for the account, so that the existing polling loop can run for up to 30 days without failing.

**Answer:** B

**Explanation:** Đáp án B — A .waitForTaskToken callback replaces the 60-second polling loop, avoiding the 25,000-event history cap while reacting to the S3 arrival within minutes; Express has a 5-minute limit and non-idempotent semantics, longer waits miss the 2-minute target, and the history limit cannot be raised.

**Domain 1 · Task 1.1 · skill 1.1.4** (workflow nhiều bước, durable execution)

- **Vì sao đúng:** vòng lặp Wait 60 giây trong 30 ngày tạo hàng chục nghìn event, vượt trần **25.000 event** lịch sử của execution Standard. Callback `.waitForTaskToken` dừng workflow mà không sinh event trong lúc chờ; Lambda kích hoạt bởi S3 event gọi `SendTaskSuccess` ngay khi file tới, đạt yêu cầu "trong 2 phút" và vẫn là Standard (exactly-once, hợp bước thanh toán không idempotent).
- **A sai:** Express tối đa **5 phút**, ngữ nghĩa at-least-once (async) và không có callback; không hợp bước không idempotent.
- **C sai:** Wait 30 phút giảm số event nhưng vi phạm yêu cầu xử lý trong 2 phút sau khi file tới.
- **D sai:** trần 25.000 event là hạn mức cứng, không nâng được qua Support.
- Xem: [Task 1.1 §4.2 — AWS Step Functions](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) và [Task 2.5 §3.2 — AWS Step Functions — callback pattern (`.waitForTaskToken`)](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken)

---

## Q mock02-q03
- domain: design
- task: 1.1
- topic: integration
- services: EKS
- difficulty: medium
- time: 144
- skills: 1.1.s6
- concept: điều phối container bằng dịch vụ managed
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks
- source: practice-exams/mock-02-exam.md#Q3

A media company runs 25 microservices on self-managed Kubernetes. The services are packaged as Helm charts, use custom resource definitions, and rely on a log-collection DaemonSet that must run on every node. The platform team is small and wants to stop patching, scaling, and replacing worker nodes. It must keep the Kubernetes API and reuse the existing manifests without rewriting them. Which solution is the MOST operationally efficient?

- A. Create an Amazon EKS cluster, define AWS Fargate profiles that match every namespace, and deploy the existing Helm charts to Fargate, including the DaemonSet.
- B. Rewrite the services as Amazon ECS services on AWS Fargate, convert each Helm chart to a task definition, and replace the DaemonSet with a sidecar container.
- C. Create an Amazon EKS cluster with EKS Auto Mode enabled, and deploy the existing Helm charts, custom resource definitions, and DaemonSet to it.
- D. Create an Amazon EKS cluster with managed node groups in three Availability Zones, run Cluster Autoscaler, and use AWS Systems Manager Patch Manager to patch the nodes.

**Answer:** C

**Explanation:** Đáp án C — EKS Auto Mode removes node management while keeping the Kubernetes API, Helm charts and DaemonSets; Fargate does not run DaemonSets, ECS needs a rewrite, and managed node groups still require node patching and scaling.

**Domain 1 · Task 1.1 · skill 1.1.6** (điều phối container bằng dịch vụ managed)

- **Vì sao đúng:** **EKS Auto Mode** để AWS quản cả data plane (compute theo Karpenter, node AMI bất biến, vòng đời node), vẫn giữ nguyên Kubernetes API, Helm chart, CRD và DaemonSet chạy trên node.
- **A sai:** pod trên Fargate **không chạy được DaemonSet** (và không có node để agent log chạy theo kiểu DaemonSet).
- **B sai:** phải viết lại toàn bộ manifest, mất Kubernetes API/CRD, trái yêu cầu "dùng lại manifest".
- **D sai:** managed node group vẫn do đội quản lý (patch, nâng AMI, cấu hình Cluster Autoscaler), tức là chưa loại bỏ việc vận hành node.
- Xem: [Task 1.1 §6.1 — Bản đồ lựa chọn](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) và [Task 1.1 §6.4 — ECS hay EKS?](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks)

---

## Q mock02-q04
- domain: design
- task: 1.1
- topic: integration
- services: Inspector, ECR
- tags: multi-region, s3-lifecycle
- difficulty: hard
- time: 144
- skills: 1.1.s8
- concept: quản lý image ECR: quét, lifecycle
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#81-quét-lỗ-hổng, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability
- source: practice-exams/mock-02-exam.md#Q4

A financial services company keeps container images in a central Amazon ECR private registry in us-east-1. Workloads in 40 accounts also run in eu-west-1 and must pull images from a registry in that Region to reduce latency and cross-Region data transfer. Security requires continuous detection of vulnerabilities in both operating system packages and application language packages, including CVEs published after an image was pushed. Storage governance requires deleting untagged images after seven days in every repository, including those created automatically in eu-west-1. The existing repositories in us-east-1 already have this lifecycle rule. Which combination of steps meets these requirements? (Choose TWO.)

- A. Enable basic scanning with scan on push, and run an Amazon EventBridge scheduled rule that calls StartImageScan for every image each night.
- B. Enable enhanced scanning with Amazon Inspector at the registry level and turn on continuous scanning for the repositories.
- C. Configure cross-Region replication to eu-west-1 and rely on the lifecycle policy of each source repository, which ECR replicates to the destination repository automatically.
- D. Configure private image replication to eu-west-1 and define a repository creation template that contains the seven-day lifecycle rule for untagged images.
- E. Ask each workload account to build every image in its own pipeline and push a copy to a private ECR repository that the account owns in eu-west-1.

**Answer:** B, D

**Explanation:** Đáp án B, D — Enhanced scanning (Inspector) covers OS and language packages continuously, and a repository creation template carries the lifecycle policy to replicated repositories because lifecycle policies are not replicated; basic scanning covers only OS packages.

**Domain 1 · Task 1.1 · skill 1.1.8** (quản lý image ECR: quét, lifecycle)

- **Vì sao đúng:** B: **enhanced scanning** (tích hợp Inspector) quét cả gói OS lẫn gói ngôn ngữ và **quét liên tục**, tự quét lại khi có CVE mới. D: replication private cross-Region đưa image tới eu-west-1, còn **lifecycle policy không được sao chép**, nên phải đặt trong **repository creation template** để repo tạo tự động ở đích có sẵn rule xoá untagged sau 7 ngày.
- **A sai:** basic scanning chỉ phủ gói OS, không phủ gói ngôn ngữ; quét thủ công/theo lịch không phải quét liên tục theo CVE mới.
- **C sai:** lifecycle policy (và repository policy) không được replicate.
- **E sai:** mỗi account tự build/push tạo nhiều bản sao thiếu kiểm soát, tăng vận hành và không có quét/lifecycle tập trung.
- Xem: [Task 1.1 §8.1 — Quét lỗ hổng](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#81-quét-lỗ-hổng), [Task 1.1 §8.2 — Lifecycle policy](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy) và [Task 1.1 §8.3 — Replication, pull-through cache, tag immutability](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability)

---

## Q mock02-q05
- domain: design
- task: 1.1
- topic: integration
- services: ALB, EKS, Fargate, ELB
- tags: deployment-strategies
- difficulty: hard
- time: 144
- skills: 1.1.s10
- concept: ingress: ALB, AWS Load Balancer Controller
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#103-aws-load-balancer-controller-eks
- source: practice-exams/mock-02-exam.md#Q5

A company runs 14 microservices on an Amazon EKS cluster that uses AWS Fargate for all pods. Each team's Kubernetes Ingress resource is annotated to create its own Application Load Balancer through the AWS Load Balancer Controller, which has produced 14 ALBs with a high monthly cost. During rolling updates, clients also receive intermittent 502 errors because old pods are deregistered before the new pods are marked healthy in the ALB target groups. The company wants to fix both problems without changing the application code. Which combination of actions should the solutions architect take? (Choose TWO.)

- A. Add the same IngressGroup name annotation to the Ingress resources so that the controller merges them into a single ALB.
- B. Change each Service to type LoadBalancer so that every service gets its own Network Load Balancer, and remove the Ingress resources.
- C. Increase the idle timeout on the ALBs from 60 to 4,000 seconds so that client connections to old pods are not dropped while a rolling update is in progress.
- D. Enable pod readiness gates in the application namespaces so that a new pod is considered ready only after the ALB target group reports it healthy.
- E. Change the target type annotation of the Ingress resources from ip to instance so that traffic reaches the pods through a NodePort and kube-proxy.

**Answer:** A, D

**Explanation:** Đáp án A, D — An IngressGroup merges Ingresses into one ALB and pod readiness gates stop traffic reaching pods before the ALB marks them healthy; per-service NLBs add cost, idle timeout is irrelevant, and Fargate requires target-type ip.

**Domain 1 · Task 1.1 · skill 1.1.10** (ingress: ALB, AWS Load Balancer Controller)

- **Vì sao đúng:** A: **IngressGroup** (cùng annotation group name) cho controller gộp nhiều Ingress vào **một ALB**, giảm 14 ALB xuống một. D: **pod readiness gate** chỉ coi pod là Ready sau khi ALB báo healthy, nên rolling update không còn chuyển traffic tới pod chưa sẵn sàng hay gỡ pod cũ quá sớm.
- **B sai:** mỗi Service thành một NLB càng tăng số load balancer và mất định tuyến L7.
- **C sai:** idle timeout liên quan kết nối nhàn rỗi, không giải quyết lỗi 502 do deregistration/health sai thời điểm.
- **E sai:** pod trên Fargate bắt buộc dùng target type **ip**; `instance` (NodePort) không dùng được.
- Xem: [Task 1.1 §10.3 — AWS Load Balancer Controller (EKS)](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#103-aws-load-balancer-controller-eks)

---

## Q mock02-q06
- domain: design
- task: 1.1
- topic: integration
- services: AppSync, EventBridge, Cognito, API Gateway, Lambda, DynamoDB
- tags: fan-out, event-driven
- difficulty: medium
- time: 144
- skills: 1.1.s12
- concept: WebSocket, publish-subscribe thời gian thực
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#122-aws-appsync-events-pubsub-websocket-managed, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#123-các-mẫu-pubsub-khác
- source: practice-exams/mock-02-exam.md#Q6

A sports-betting company broadcasts live odds to 150,000 concurrent browser clients organized into about 2,000 match channels. Today it uses an Amazon API Gateway WebSocket API: a $connect Lambda function stores connection IDs in DynamoDB, and a fan-out Lambda function reads all connection IDs for a match and calls the @connections API once per client. At peak, a single fan-out takes tens of seconds, and the team spends significant effort on connection housekeeping. Odds updates are produced by services that publish to an Amazon EventBridge event bus. Clients only subscribe, and users sign in with an Amazon Cognito user pool. Which re-architecture reduces fan-out latency and operational overhead the MOST?

- A. Increase the provisioned concurrency of the fan-out Lambda function, partition the DynamoDB connection table by match ID, and call the @connections API in parallel for each partition.
- B. Publish odds to one Amazon SNS topic per match, and have each browser subscribe to its topic as an HTTPS endpoint after the user signs in with the Cognito user pool.
- C. Run WebSocket servers on Amazon ECS behind an Application Load Balancer, deliver odds to them through Amazon ElastiCache (Valkey) pub/sub, and store the client subscriptions in the cache.
- D. Create an AWS AppSync Events API with a channel namespace for matches, send the events to it through an EventBridge API destination, and have browsers subscribe over WebSocket with Cognito user pool authorization.

**Answer:** D

**Explanation:** Đáp án D — AppSync Events gives managed WebSocket pub/sub with channel namespaces and Cognito auth, removing connection tracking and per-client fan-out; SNS cannot push to browsers and ElastiCache pub/sub is non-durable and self-managed.

**Domain 1 · Task 1.1 · skill 1.1.12** (WebSocket, publish-subscribe thời gian thực)

- **Vì sao đúng:** nhu cầu chủ yếu là broadcast tới hàng trăm nghìn subscriber theo kênh. **AppSync Events** có channel namespace, publish qua HTTP/WebSocket, subscribe bằng WebSocket tới hàng triệu subscriber, hỗ trợ Cognito và nhận sự kiện từ EventBridge qua **API destination** (target AppSync trực tiếp của rule chỉ gọi được GraphQL API); AWS lo kết nối và scale, bỏ được bảng connection ID và vòng lặp `@connections`.
- **A sai:** vẫn là mô hình fan-out từng kết nối; chỉ giảm nhẹ chứ không loại bỏ độ trễ và vận hành connection.
- **B sai:** trình duyệt không thể là HTTPS endpoint nhận SNS; SNS là fan-out phía server.
- **C sai:** pub/sub của ElastiCache **không bền** (subscriber offline mất tin) và phải tự quản connection, server, scale.
- Xem: [Task 1.1 §12.2 — AWS AppSync Events (pub/sub WebSocket managed)](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#122-aws-appsync-events-pubsub-websocket-managed) và [Task 1.1 §12.3 — Các mẫu pub/sub khác](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#123-các-mẫu-pubsub-khác)

---

## Q mock02-q07
- domain: design
- task: 1.2
- topic: ml
- difficulty: medium
- time: 144
- skills: 1.2.s2
- concept: kiến trúc AI agent tích hợp công cụ
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#23-gateway-policy-và-kiểm-soát-tool
- source: practice-exams/mock-02-exam.md#Q7

A bank is building a customer-service AI agent with the LangGraph framework. The agent must call 40 internal REST APIs that are already described by OpenAPI specifications and owned by several teams in different AWS accounts. The tool catalog will grow to hundreds of tools, so the agent's prompt must not enumerate every tool. Security requires that a rule such as "refunds above $500 are never executed without approval" is enforced even if the model is manipulated by prompt injection, and each user session must run in its own isolated compute environment. Which architecture meets these requirements?

- A. Host the agent on AgentCore Runtime, register the APIs as OpenAPI targets in AgentCore Gateway with semantic tool search, and enforce the refund rule with AgentCore Policy at the Gateway.
- B. Create an Amazon Bedrock Agents (classic) agent with one action group per API that reuses the existing OpenAPI schemas, and write the refund rule into the agent instructions.
- C. Run the agent on AWS Fargate, place all 40 tool schemas in the system prompt, and add an Amazon Bedrock guardrail with a denied topic for refunds above $500 to each model call.
- D. Host the agent on AgentCore Runtime, expose the APIs as tools through a custom MCP server on Amazon EC2 behind an internal ALB, and enforce the refund rule with an instruction in the system prompt.

**Answer:** A

**Explanation:** Đáp án A — AgentCore Runtime (session microVMs) plus Gateway (OpenAPI targets, semantic tool search) plus Policy (deterministic Cedar outside the agent) meets every constraint; prompt rules and guardrail topics can be bypassed and Agents Classic is in maintenance mode.

**Domain 1 · Task 1.2 · skill 1.2.2** (kiến trúc AI agent tích hợp công cụ)

- **Vì sao đúng:** **AgentCore Runtime** chạy agent LangGraph (mỗi session một microVM cô lập); **Gateway** biến API OpenAPI thành công cụ MCP và có **semantic tool search** nên prompt không phải liệt kê hàng trăm tool; **Policy (Cedar)** chặn tool call tại Gateway một cách deterministic, nằm ngoài code agent nên prompt injection không vượt qua được.
- **B sai:** Bedrock Agents (Classic) ở chế độ maintenance, không nhận đăng ký mới; luật hoàn tiền ghi trong instruction là chỉ dẫn mềm, có thể bị thao túng.
- **C sai:** nhét 40 schema vào system prompt không scale; denied topic của guardrail không phải kiểm soát tham số tool call.
- **D sai:** quy tắc trong system prompt không phải kiểm soát cứng; MCP server tự quản trên EC2 thêm vận hành.
- Xem: [Task 1.2 §2.3 — Các thành phần AgentCore (mỗi cái dùng độc lập được)](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) và [Task 2.5 §2.3 — Gateway, Policy và kiểm soát tool](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#23-gateway-policy-và-kiểm-soát-tool)

---

## Q mock02-q08
- domain: design
- task: 1.2
- topic: ml
- services: OpenSearch, Bedrock, S3
- difficulty: hard
- time: 144
- skills: 1.2.s4
- concept: kiến trúc RAG: ingestion và retrieval
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#42-ingestion, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#45-các-quyết-định-thiết-kế-hay-ra-đề
- source: practice-exams/mock-02-exam.md#Q8

A manufacturer is building an Amazon Bedrock knowledge base with a customer-managed vector store over 60,000 maintenance manuals stored in Amazon S3. Technicians often search for exact part numbers such as "XJ-4471-B", but retrieval frequently misses the manual that contains the code. When the right passage is found, the generated answer lacks the procedure steps that immediately precede and follow the matched text. Which changes address both problems? (Choose TWO.)

- A. Switch the vector store to Amazon S3 Vectors so that hybrid search is available for part-number queries.
- B. Use Amazon OpenSearch Serverless as the vector store and configure the retrieval to use hybrid search.
- C. Reduce the chunk size to a fixed 50 tokens with no overlap so that each matched passage is more precise and centered on the part number.
- D. Increase numberOfResults from 5 to 100 so that more candidate passages reach the model, and keep semantic search as the search type.
- E. Configure hierarchical chunking so that small child chunks are matched and larger parent chunks are passed to the model.

**Answer:** B, E

**Explanation:** Đáp án B, E — Hybrid search on OpenSearch Serverless fixes exact part-number lookups and hierarchical chunking returns larger parent context; S3 Vectors lacks hybrid search, tiny chunks lose context, and more results do not fix keyword misses.

**Domain 1 · Task 1.2 · skill 1.2.4** (kiến trúc RAG: ingestion và retrieval)

- **Vì sao đúng:** B: truy vấn mã linh kiện chính xác cần **hybrid search** (vector + từ khoá), có ở OpenSearch Serverless/Aurora/MongoDB. E: **hierarchical chunking** so khớp bằng chunk con nhỏ rồi đưa chunk cha lớn cho model, giải quyết thiếu các bước liền kề.
- **A sai:** S3 Vectors chỉ dùng semantic search, không có hybrid search (và không khuyến nghị hierarchical chunking).
- **C sai:** chunk 50 token làm mất ngữ cảnh thêm, ngược với vấn đề thứ hai.
- **D sai:** tăng `numberOfResults` không sửa được việc semantic search trượt token hiếm và chỉ làm nhiễu prompt.
- Xem: [Task 1.2 §4.2 — Ingestion](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#42-ingestion), [Task 1.2 §4.3 — Chọn vector store (customer-managed)](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) và [Task 1.2 §4.5 — Các quyết định thiết kế hay ra đề](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#45-các-quyết-định-thiết-kế-hay-ra-đề)

---

## Q mock02-q09
- domain: design
- task: 1.2
- topic: ml
- services: S3, SNS, SageMaker
- difficulty: medium
- time: 144
- skills: 1.2.s3
- concept: ML inference với SageMaker AI endpoint
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling
- source: practice-exams/mock-02-exam.md#Q9

A video-analytics company hosts a computer-vision model that requires a GPU. Customers upload video files of 300 to 800 MB, and the model needs 10 to 25 minutes per file. Requests arrive in unpredictable bursts during working hours, and nothing arrives overnight. Customers accept results within about 45 minutes and want a notification when results are ready. The company wants to avoid paying for idle GPU instances. Which Amazon SageMaker AI design is the MOST cost-effective?

- A. Deploy a real-time endpoint on GPU instances with target tracking auto scaling and a minimum capacity of one instance, and have the calling application publish results to Amazon SNS.
- B. Deploy a Serverless Inference endpoint with the maximum memory configuration, invoke it synchronously from the upload workflow, and publish the result to Amazon SNS.
- C. Schedule an hourly batch transform job on GPU instances that processes all videos uploaded to Amazon S3 during the previous hour, and publish job completion to Amazon SNS.
- D. Deploy an asynchronous inference endpoint on GPU instances that uses Amazon S3 for input and output, notifies through Amazon SNS, and scales to zero when the queue is empty.

**Answer:** D

**Explanation:** Đáp án D — Asynchronous inference supports GPU, large payloads and long processing, S3 and SNS integration, and can scale to zero; serverless endpoints lack GPU, real-time keeps a minimum instance, hourly batch transform misses the 45-minute target.

**Domain 1 · Task 1.2 · skill 1.2.3** (ML inference với SageMaker AI endpoint)

- **Vì sao đúng:** **Asynchronous inference** nhận payload lớn (tới 1 GB), xử lý lâu (tới 1 giờ), vào/ra qua S3, thông báo bằng SNS, chạy được GPU và **có thể scale về 0** khi hàng đợi trống, đúng với tải ngắt quãng ban ngày và không có tải ban đêm.
- **A sai:** real-time endpoint giữ tối thiểu 1 instance GPU kể cả lúc nhàn rỗi, và không hợp payload/thời gian xử lý như vậy.
- **B sai:** Serverless Inference không hỗ trợ GPU và bị giới hạn bộ nhớ 1-6 GB.
- **C sai:** batch transform mỗi giờ có thể mất hơn 45 phút kể từ lúc upload (chờ lô + xử lý), không đáp ứng kỳ vọng.
- Xem: [Task 1.2 §3.1 — So sánh các tuỳ chọn inference](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) và [Task 1.2 §3.2 — Autoscaling](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

---

## Q mock02-q10
- domain: design
- task: 1.3
- topic: networking
- services: Storage Gateway, EBS, VPC
- tags: pitr, sgw-volume-modes, snapshots
- difficulty: medium
- time: 144
- skills: 1.3.s2
- concept: đồng bộ dữ liệu hybrid: Storage Gateway
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#23-storage-gateway-chọn-đúng-loại
- source: practice-exams/mock-02-exam.md#Q10

A manufacturer runs a 15 TB SQL Server database on VMware that stores its data on iSCSI volumes. The plant's production system needs low-latency access to the entire dataset, and the company cannot accept reads that miss a local cache and travel over the WAN link to AWS. The company also wants regular point-in-time copies in AWS that it can restore as Amazon EBS volumes in a recovery VPC, with minimal change to the on-premises environment. Which solution meets these requirements?

- A. Deploy an Amazon S3 File Gateway on the VMware hosts, move the database files to an NFS file share, and enable S3 Versioning on the bucket for point-in-time copies.
- B. Deploy an AWS Storage Gateway Volume Gateway in stored volume mode, present the volumes to the database servers over iSCSI, and schedule snapshots to AWS.
- C. Deploy an AWS Storage Gateway Volume Gateway in cached volume mode with a cache sized to the working set, present the volumes over iSCSI, and schedule snapshots to AWS.
- D. Deploy an AWS Storage Gateway Tape Gateway on the VMware hosts, and have the backup software write nightly full backups of the database to virtual tapes.

**Answer:** B

**Explanation:** Đáp án B — Volume Gateway in stored mode keeps the entire dataset on premises for low latency and asynchronously snapshots it to AWS as EBS snapshots; cached mode can miss the local cache and the other gateways are not block storage for a live database.

**Domain 1 · Task 1.3 · skill 1.3.2** (đồng bộ dữ liệu hybrid: Storage Gateway)

- **Vì sao đúng:** **Volume Gateway chế độ stored** giữ **toàn bộ dữ liệu tại chỗ** (đọc không bao giờ phải ra WAN) qua iSCSI, và snapshot bất đồng bộ lên AWS dưới dạng EBS snapshot để khôi phục thành EBS volume trong VPC DR.
- **A sai:** S3 File Gateway là NFS/SMB cho file, không phải block iSCSI cho database.
- **C sai:** chế độ cached chỉ giữ vùng hot tại chỗ, cache miss kéo dữ liệu từ AWS qua WAN, trái yêu cầu.
- **D sai:** Tape Gateway là thư viện băng ảo cho backup, không phải volume sống cho database.
- Xem: [Task 1.3 §2.3 — Storage Gateway: chọn đúng loại](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#23-storage-gateway-chọn-đúng-loại)

---

## Q mock02-q11
- domain: design
- task: 1.3
- topic: networking
- services: VPC, ELB, Route 53, NLB, EC2
- difficulty: medium
- time: 144
- skills: 1.3.s4
- concept: DNS hybrid, split-horizon, private hosted zone
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#44-split-horizon-dns
- source: practice-exams/mock-02-exam.md#Q11

A company hosts public content in an Amazon Route 53 public hosted zone named example.com, which contains records for www.example.com, shop.example.com, and status.example.com. To make shop.example.com resolve to an internal Network Load Balancer for clients inside a VPC, an engineer created a private hosted zone named example.com, associated it with the VPC, and added only a shop record. Since then, EC2 instances in the VPC cannot resolve www.example.com or status.example.com, although the internet still resolves them correctly. The company wants instances in the VPC to keep resolving shop.example.com to the internal load balancer and to resolve all other names publicly, with the LEAST ongoing operational effort. What should the solutions architect do?

- A. Keep the private hosted zone, copy the www and status records from the public hosted zone into it, and update both zones whenever those records change.
- B. Disassociate the private hosted zone from the VPC and add an /etc/hosts entry for shop.example.com on each instance by using user data.
- C. Replace the private hosted zone with one named shop.example.com, associate it with the VPC, and keep the record for the internal load balancer in it.
- D. Create a Route 53 Resolver outbound endpoint in the VPC with a forwarding rule for example.com that targets the VPC resolver address, and keep the private hosted zone.

**Answer:** C

**Explanation:** Đáp án C — A private hosted zone named shop.example.com is the most specific match only for that name, so other names resolve publicly without duplicated records; copying records creates ongoing drift and the other options break resolution or do nothing.

**Domain 1 · Task 1.3 · skill 1.3.4** (DNS hybrid, split-horizon, private hosted zone)

- **Vì sao đúng:** PHZ `example.com` che toàn bộ miền với VPC (mặc định, tên không có trong PHZ không rơi về public zone; chỉ khác khi PHZ dùng ADVANCED tier và bật public DNS fallback, điều các phương án không nêu), nên www và status bị lỗi. Resolver chọn zone **khớp cụ thể nhất**: PHZ tên `shop.example.com` chỉ áp cho tên đó, các tên còn lại tiếp tục phân giải công khai; không cần duy trì bản ghi trùng.
- **A sai:** hoạt động nhưng phải cập nhật hai zone mỗi khi bản ghi đổi, trái "ít vận hành nhất".
- **B sai:** /etc/hosts trên từng instance là vận hành thủ công, dễ lệch và không phải giải pháp DNS.
- **D sai:** outbound endpoint với rule trỏ về chính resolver VPC không sửa việc PHZ che public zone (và có nguy cơ vòng lặp), lại tốn thêm ENI.
- Xem: [Task 1.3 §4.4 — Split-horizon DNS](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#44-split-horizon-dns)

---

## Q mock02-q12
- domain: design
- task: 1.3
- topic: networking
- services: EKS, Direct Connect
- difficulty: medium
- time: 144
- skills: 1.3.s5
- concept: hybrid compute: EKS Hybrid Nodes
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#54-chọn-giải-pháp-hybrid-compute-tóm-tắt
- source: practice-exams/mock-02-exam.md#Q12

A utilities company operates 300 bare-metal servers in its own data centers that already run Kubernetes workloads. It wants a single Amazon EKS-managed Kubernetes control plane that also manages those on-premises servers as worker nodes, so that platform engineers use the same cluster operations as for cloud clusters. The company does not want to buy new hardware or operate the control plane itself. Two redundant AWS Direct Connect connections provide stable, private connectivity to the Region. Which solution meets these requirements?

- A. Use Amazon EKS Hybrid Nodes to join the on-premises servers as worker nodes to an EKS cluster whose control plane runs in the Region.
- B. Deploy Amazon EKS Anywhere on the existing servers, and have the platform engineers operate the cluster's control plane in the data centers.
- C. Install AWS Outposts racks in the data centers, and run Amazon EKS worker nodes on them that join a cluster whose control plane runs in the Region.
- D. Register the servers with Amazon ECS Anywhere by installing the SSM Agent and the ECS agent, and run the workloads as ECS tasks with the EXTERNAL launch type.

**Answer:** A

**Explanation:** Đáp án A — EKS Hybrid Nodes join existing on-premises servers to an AWS-managed EKS control plane over stable connectivity; EKS Anywhere self-manages the control plane, Outposts needs new hardware, and ECS Anywhere is not Kubernetes.

**Domain 1 · Task 1.3 · skill 1.3.5** (hybrid compute: EKS Hybrid Nodes)

- **Vì sao đúng:** **EKS Hybrid Nodes** cho server on-prem hiện có làm worker node của cluster EKS có control plane do AWS quản trên Region; cần kết nối ổn định (đã có 2 DX), không mua phần cứng mới.
- **B sai:** EKS Anywhere do chính công ty vận hành control plane trên hạ tầng của mình.
- **C sai:** Outposts rack là phần cứng mới do AWS lắp đặt, trái yêu cầu không mua thêm.
- **D sai:** ECS Anywhere chạy ECS task, không phải Kubernetes/EKS.
- Xem: [Task 1.3 §5.3 — Container ở hybrid: EKS Anywhere, EKS Hybrid Nodes, ECS Anywhere](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere) và [Task 1.3 §5.4 — Chọn giải pháp hybrid compute (tóm tắt)](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#54-chọn-giải-pháp-hybrid-compute-tóm-tắt)

---

## Q mock02-q13
- domain: design
- task: 1.4
- topic: networking
- services: RAM, VPC
- tags: compliance, scp
- difficulty: medium
- time: 144
- skills: 1.4.s2
- concept: thiết kế VPC: IPAM, quản lý IP
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam
- source: practice-exams/mock-02-exam.md#Q13

A company with 120 AWS accounts across three Regions has had several outages caused by overlapping VPC CIDR ranges that were chosen manually by application teams. The central network team wants new VPC CIDRs to be allocated automatically without overlaps, wants application teams to be unable to create a VPC with a self-chosen CIDR, and wants an inventory of all CIDR usage and compliance. Which solution meets these requirements?

- A. Maintain a shared spreadsheet of allocated CIDRs and require teams to request a range through a Service Catalog product, which uses a Lambda function to update the spreadsheet.
- B. Use the free tier of Amazon VPC IP Address Manager (IPAM) in the network account, share the top-level pool with the organization by using AWS RAM, and ask teams to select the pool when they create VPCs.
- C. Create an AWS Config organization custom rule that detects VPCs with overlapping CIDRs in all three Regions, and invoke a Lambda function that deletes each offending VPC and notifies its owner.
- D. Use advanced-tier IPAM with a delegated administrator, create regional and environment pools, share them through AWS RAM, and attach an SCP that denies creating a VPC without an IPAM pool.

**Answer:** D

**Explanation:** Đáp án D — IPAM advanced tier with delegated administrator, RAM-shared pools and an SCP that requires an IPAM pool prevents overlaps and manual CIDRs; the free tier cannot share pools, and spreadsheets or Config rules are not preventive.

**Domain 1 · Task 1.4 · skill 1.4.2** (thiết kế VPC: IPAM, quản lý IP)

- **Vì sao đúng:** IPAM **advanced tier** quản lý IPv4 private nhiều account/Region, tích hợp Organizations (delegated admin), phân cấp pool theo Region/môi trường, chia sẻ pool qua RAM; SCP bắt buộc chỉ định IPAM pool khi tạo VPC nên không ai tự chọn CIDR. IPAM cũng cho kiểm kê và phát hiện CIDR chồng lấn.
- **A sai:** bảng tính và Service Catalog không ngăn được tạo VPC trực tiếp bằng API.
- **B sai:** free tier không quản IPv4 private và **không chia sẻ pool qua RAM**; cũng không có gì chặn chọn CIDR thủ công.
- **C sai:** Config rule chỉ phát hiện sau khi sự cố đã xảy ra và xoá VPC tự động rất nguy hiểm.
- Xem: [Task 1.4 §2.3 — Amazon VPC IP Address Manager (IPAM)](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam)

---

## Q mock02-q14
- domain: design
- task: 1.4
- topic: networking
- services: VPC, NAT Gateway, EC2
- tags: ipv6, subnets
- difficulty: hard
- time: 144
- skills: 1.4.s4
- concept: IPv6, dual-stack, IPv6-only, NAT64/DNS64
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#42-các-chế-độ-mạng, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật
- source: practice-exams/mock-02-exam.md#Q14

A company is launching a new fleet of microservices on Nitro-based EC2 instances in IPv6-only private subnets of a dual-stack VPC to eliminate public IPv4 address charges. The services must call a third-party payment API that publishes only IPv4 (A) records. Each Availability Zone has a NAT gateway in a public subnet that has an IPv4 CIDR block. Which combination of steps allows the instances to reach the API? (Choose TWO.)

- A. Create an egress-only internet gateway and add a 0.0.0.0/0 route that targets it in the private subnet route tables.
- B. Enable DNS64 on the IPv6-only subnets so that the VPC resolver synthesizes AAAA records for the API's IPv4-only name.
- C. Assign an Elastic IP address to the primary network interface of each instance so that it can reach the API directly over IPv4.
- D. Add a route for 64:ff9b::/96 that targets the NAT gateway in the same Availability Zone to the private subnet route tables.
- E. Associate a secondary IPv4 CIDR block with the private subnets and add a default IPv4 route to the NAT gateway.

**Answer:** B, D

**Explanation:** Đáp án B, D — DNS64 synthesizes AAAA records for IPv4-only names and the 64:ff9b::/96 route sends them to the NAT gateway for NAT64; egress-only gateways are IPv6-only, and IPv6-only subnets have no IPv4 addresses or routes.

**Domain 1 · Task 1.4 · skill 1.4.4** (IPv6, dual-stack, IPv6-only, NAT64/DNS64)

- **Vì sao đúng:** instance IPv6-only gọi API chỉ có bản ghi A cần **DNS64** (bật theo subnet, tổng hợp AAAA với tiền tố `64:ff9b::/96`) và route `64:ff9b::/96` tới **NAT gateway** (đặt ở public subnet có IPv4) để dịch NAT64.
- **A sai:** egress-only internet gateway chỉ dành cho IPv6, không có route `0.0.0.0/0` tới nó.
- **C sai:** subnet IPv6-only không có địa chỉ IPv4 nên không gắn được Elastic IP, và đi ngược mục tiêu bỏ IPv4 public.
- **E sai:** IPv6-only subnet không có CIDR IPv4; thêm IPv4 làm nó thành dual-stack, trái thiết kế.
- Xem: [Task 1.4 §4.2 — Các chế độ mạng](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#42-các-chế-độ-mạng) và [Task 1.4 §4.3 — Thành phần kỹ thuật](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật)

---

## Q mock02-q15
- domain: design
- task: 1.4
- topic: networking
- services: VPC, EKS
- tags: subnets
- difficulty: medium
- time: 144
- skills: 1.4.s2
- concept: thiết kế subnet và quản lý IP, EKS VPC CNI
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#63-eks-các-khái-niệm-thường-ra-thi, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr
- source: practice-exams/mock-02-exam.md#Q15

An Amazon EKS cluster in a VPC with CIDR 10.20.0.0/16 uses the Amazon VPC CNI and runs out of pod IP addresses because each private subnet is a /24 and cannot be resized. The company's entire 10.0.0.0/8 space is already allocated across accounts and on premises, so no additional RFC 1918 range can be used. Pods only communicate with services inside the VPC and with other networks through source NAT on the node. The cluster cannot be recreated, and the on-premises integrations are IPv4-only. What should the solutions architect do?

- A. Modify the existing private subnets from /24 to /20 CIDR blocks, and enable prefix delegation in the VPC CNI so that each node can allocate more pod IP addresses.
- B. Migrate the workloads to a new IPv6-only EKS cluster, and use DNS64 with NAT64 on a NAT gateway so that pods can reach the IPv4-only on-premises systems.
- C. Associate a secondary CIDR block from 100.64.0.0/10 with the VPC, create a subnet from it in each AZ, and enable VPC CNI custom networking with an ENIConfig for each AZ.
- D. Replace the worker nodes with larger instance types that support more elastic network interfaces and more IP addresses per interface, so that each node can run more pods.

**Answer:** C

**Explanation:** Đáp án C — Adding a 100.64.0.0/10 secondary CIDR with new subnets and VPC CNI custom networking gives pods new IP space without resizing subnets or recreating the cluster; subnets cannot be resized, an IPv6 cluster needs recreation, and larger instances do not add subnet IPs.

**Domain 1 · Task 1.4 · skill 1.4.2** (thiết kế subnet và quản lý IP, EKS VPC CNI)

- **Vì sao đúng:** VPC CNI cấp IP VPC cho từng pod nên /24 cạn nhanh. Thêm **CIDR phụ** từ 100.64.0.0/10 vào VPC, tạo subnet mới mỗi AZ và bật **custom networking (ENIConfig)** để pod lấy IP từ dải mới; ra ngoài VPC pod dùng SNAT qua IP của node, nên không cần định tuyến dải 100.64.
- **A sai:** CIDR của subnet đã tạo **không thể sửa**.
- **B sai:** cluster IPv6-only phải tạo mới (đề không cho) và hệ thống on-prem chỉ có IPv4.
- **D sai:** instance lớn hơn cho thêm ENI/IP mỗi node nhưng subnet vẫn hết địa chỉ.
- Xem: [Task 1.1 §6.3 — EKS: các khái niệm thường ra thi](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#63-eks-các-khái-niệm-thường-ra-thi) và [Task 1.4 §2.1 — Nguyên tắc subnet và CIDR](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr)

---

## Q mock02-q16
- domain: design
- task: 1.5
- topic: database
- services: MSK, IAM
- difficulty: medium
- time: 144
- skills: 1.5.s2
- concept: pipeline streaming: MSK
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming
- source: practice-exams/mock-02-exam.md#Q16

An ad-tech company is migrating an on-premises Apache Kafka deployment used by 30 producer and consumer applications that rely on Kafka client libraries and Kafka Connect. Traffic is highly unpredictable: it can rise 20-fold within minutes during campaigns and is nearly idle at night. The team does not want to size brokers or rebalance partitions. Applications must keep using the Kafka protocol with minimal code changes, and IAM-based authentication is acceptable. Which solution meets these requirements?

- A. Rewrite the applications to use Amazon Kinesis Data Streams in on-demand mode with the Kinesis Client Library.
- B. Use Amazon MSK Serverless, keep the Kafka client libraries, and update the client configuration to authenticate with IAM.
- C. Use Amazon MSK Provisioned with Kafka ACLs, size the brokers for the campaign peak, and enable broker storage auto scaling.
- D. Replace the Kafka cluster with Amazon Data Firehose streams that receive records from the producers and deliver them to Amazon S3 for the consumers.

**Answer:** B

**Explanation:** Đáp án B — MSK Serverless keeps the Kafka protocol, scales automatically and supports IAM authentication; Kinesis needs a rewrite, MSK Provisioned still requires sizing, and Firehose is not a Kafka-compatible bus.

**Domain 1 · Task 1.5 · skill 1.5.2** (pipeline streaming: MSK)

- **Vì sao đúng:** **MSK Serverless** giữ nguyên giao thức Kafka (client, Kafka Connect qua MSK Connect), tự co giãn theo thông lượng, không phải chọn broker hay cân bằng partition; xác thực IAM đúng điều kiện đề cho phép.
- **A sai:** Kinesis Data Streams không nói giao thức Kafka, phải viết lại ứng dụng.
- **C sai:** MSK Provisioned vẫn phải chọn kích cỡ broker; storage auto scaling không co giãn compute, và ACL không phải yêu cầu.
- **D sai:** Firehose là dịch vụ giao nhận về đích, không phải bus Kafka cho 30 producer/consumer.
- Xem: [Task 1.5 §2.2 — Ingest và streaming](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming)

---

## Q mock02-q17
- domain: design
- task: 1.5
- topic: database
- services: Aurora
- tags: aurora-global-database, compliance, aurora-endpoints
- difficulty: medium
- time: 144
- skills: 1.5.s4
- concept: Aurora Global Database, scale/HA
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database
- source: practice-exams/mock-02-exam.md#Q17

A company runs a billing system on Amazon Aurora MySQL Global Database with the primary cluster in us-east-1 and secondary clusters in eu-west-1 and ap-southeast-1. Auditors require a quarterly exercise that moves the writer role to eu-west-1 for several hours and then back to us-east-1, with zero data loss and without changing the number of clusters or Regions in the global database. The application connects through the global writer endpoint. Which approach should the solutions architect use?

- A. Perform a global database switchover to the eu-west-1 cluster, and perform another switchover back to us-east-1 after the exercise.
- B. Perform a managed failover to the eu-west-1 cluster with data loss allowed, and fail back the same way after the exercise.
- C. Remove the eu-west-1 cluster from the global database to promote it to a standalone cluster, and create a new secondary cluster in us-east-1 after the exercise.
- D. Create a cross-Region read replica of the primary in eu-west-1 and promote it, then repoint the application to the new writer.

**Answer:** A

**Explanation:** Đáp án A — A global database switchover synchronizes secondaries first, giving RPO 0, and keeps the topology intact; failover can lose data and detaching or promoting replicas breaks the global cluster.

**Domain 1 · Task 1.5 · skill 1.5.4** (Aurora Global Database, scale/HA)

- **Vì sao đúng:** **Switchover** đồng bộ secondary với primary trước nên **RPO = 0**, giữ nguyên số cluster/Region và dùng được global writer endpoint; chạy thêm một switchover để quay lại.
- **B sai:** managed failover không chờ đồng bộ, có thể mất dữ liệu; dành cho sự cố Region.
- **C sai:** gỡ cluster khỏi global database phá topology và replication, trái yêu cầu giữ nguyên số cluster/Region.
- **D sai:** read replica cross-Region là cơ chế khác (promote thủ công, bất đồng bộ), không phải thao tác của global database.
- Xem: [Task 1.5 §4.2 — Aurora Global Database](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database)

---

## Q mock02-q18
- domain: design
- task: 1.5
- topic: database
- services: DAX, DynamoDB
- difficulty: medium
- time: 144
- skills: 1.5.s6
- concept: chiến lược caching: DAX
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#64-dax-dynamodb-accelerator, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax
- source: practice-exams/mock-02-exam.md#Q18

An e-commerce company stores its product catalog and inventory in a single Amazon DynamoDB table. During flash sales, a few hot catalog items generate most of the reads, and the company needs microsecond read latency for them. Catalog reads can be eventually consistent, but inventory-count reads must be strongly consistent. The team wants to avoid writing cache-management logic and can only change the DynamoDB client used by the application. Which solution meets these requirements?

- A. Place an Amazon ElastiCache (Valkey) cluster in front of the table, implement a cache-aside pattern with TTLs in the application, and read inventory counts from DynamoDB.
- B. Use Amazon MemoryDB as a cache in front of the table, write product data to both MemoryDB and DynamoDB from the application, and read catalog items from MemoryDB.
- C. Deploy a DynamoDB Accelerator (DAX) cluster, use the DAX client for catalog reads, and keep strongly consistent reads for inventory counts, which DAX passes through to DynamoDB.
- D. Deploy a DynamoDB Accelerator (DAX) cluster, use the DAX client for all reads, and set ConsistentRead to true on them so that DAX caches both the catalog and the inventory results.

**Answer:** C

**Explanation:** Đáp án C — DAX needs only a client change, serves microsecond cached eventually consistent reads and passes strongly consistent reads through to DynamoDB; ElastiCache requires cache logic, MemoryDB is a database not a cache, and strongly consistent reads are never cached by DAX.

**Domain 1 · Task 1.5 · skill 1.5.6** (chiến lược caching: DAX)

- **Vì sao đúng:** **DAX** tương thích API DynamoDB, chỉ cần đổi client, cho độ trễ micro giây với đọc eventually consistent; **strongly consistent read đi thẳng DynamoDB** (không dùng cache), nên đọc tồn kho vẫn đúng.
- **A sai:** ElastiCache buộc tự viết logic cache-aside và vô hiệu hoá, trái yêu cầu chỉ đổi client.
- **B sai:** MemoryDB là database bền vững chứ không phải lớp cache trong suốt cho DynamoDB; ghi kép từ ứng dụng thêm logic.
- **D sai:** DAX không cache kết quả strongly consistent; đặt `ConsistentRead=true` cho mọi lần đọc làm mất lợi ích cache.
- Xem: [Task 1.5 §6.4 — DAX (DynamoDB Accelerator)](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#64-dax-dynamodb-accelerator) và [Task 1.5 §6.5 — ElastiCache hay MemoryDB hay DAX?](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax)

---

## Q mock02-q19
- domain: design
- task: 1.5
- topic: database
- services: FSx, S3, EC2
- tags: fsx-lustre
- difficulty: medium
- time: 144
- skills: 1.5.s5
- concept: kiến trúc lưu trữ theo mẫu truy cập: FSx for Lustre
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#56-mẫu-kiến-trúc-lưu-trữ
- source: practice-exams/mock-02-exam.md#Q19

A genomics company stores 400 TB of sequencing data in Amazon S3. Each day a pipeline starts 500 EC2 instances for about six hours. The instances need a POSIX file system that delivers very high aggregate throughput to the shared dataset, and results must return to Amazon S3. The file system is not needed between runs, and the company wants the LOWEST cost for this pattern. Which solution meets these requirements?

- A. Create an Amazon EFS file system in Elastic throughput mode, copy the dataset to it before each run, and copy the results back to Amazon S3 afterward.
- B. Create a Multi-AZ Amazon FSx for OpenZFS file system, copy the dataset to it over NFS before each run, and copy the results back to Amazon S3 afterward.
- C. Create a persistent Amazon FSx for Lustre file system linked to the S3 bucket, export the results to S3, and keep the file system running between runs.
- D. Create a scratch Amazon FSx for Lustre file system linked to the S3 bucket for each run and export the results to S3 before deleting it.

**Answer:** D

**Explanation:** Đáp án D — A scratch FSx for Lustre file system linked to S3 gives parallel high throughput for the daily six-hour run at the lowest cost and exports results back; persistent Lustre running idle, EFS and OpenZFS cost more or deliver less aggregate throughput.

**Domain 1 · Task 1.5 · skill 1.5.5** (kiến trúc lưu trữ theo mẫu truy cập: FSx for Lustre)

- **Vì sao đúng:** **FSx for Lustre scratch** liên kết S3 (data repository): song song, thông lượng tổng rất cao cho 500 node, rẻ nhất cho dữ liệu tạm, nạp lười từ S3 và xuất kết quả về S3 rồi xoá file system sau mỗi lần chạy.
- **A sai:** EFS là NFS đa dụng, không tối ưu thông lượng song song HPC và phải copy 400 TB trước mỗi lần.
- **B sai:** FSx for OpenZFS Multi-AZ (NFS) đắt hơn và không cho thông lượng song song như Lustre.
- **C sai:** Lustre persistent chạy suốt giữa các lần chạy trả tiền cho thời gian nhàn rỗi, trái "chi phí thấp nhất".
- Xem: [Task 1.5 §5.5 — FSx — bốn biến thể](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) và [Task 1.5 §5.6 — Mẫu kiến trúc lưu trữ](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#56-mẫu-kiến-trúc-lưu-trữ)

---

## Q mock02-q20
- domain: secure
- task: 2.1
- topic: security
- services: Cognito, S3, API Gateway
- tags: federation
- difficulty: hard
- time: 144
- skills: 2.1.s2
- concept: xác thực và phân quyền ứng dụng: Cognito, OAuth 2.0
- refs: D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất, D2-bao-mat-governance/2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào
- source: practice-exams/mock-02-exam.md#Q20

A company is building a mobile app for field technicians and an API for partner systems. Technicians sign in through the company's SAML identity provider by using an Amazon Cognito user pool. After sign-in, the app must upload inspection videos directly to Amazon S3 with temporary AWS credentials that restrict each technician to a personal prefix. Separately, back-end systems of partner companies, with no human user present, must call a REST API behind Amazon API Gateway by presenting access tokens that carry scopes such as read:inspections or write:inspections. Which combination of steps meets these requirements? (Choose TWO.)

- A. Create an IAM user for each partner system, issue long-term access keys, and use an API Gateway resource policy that lists the IAM user ARNs allowed to call each method.
- B. Configure the mobile app to use the implicit grant flow of the user pool and send the resulting access token to Amazon S3 in the Authorization header.
- C. Add an Amazon Cognito identity pool that trusts the user pool, and scope the authenticated role's S3 access to a prefix with the ${cognito-identity.amazonaws.com:sub} variable.
- D. Enable unauthenticated guest access in the identity pool, and restrict S3 access with a bucket policy condition that matches each prefix to the technician's device ID.
- E. Define a resource server with custom scopes in the user pool, give each partner an app client that uses the client credentials grant, and check scopes with a Cognito authorizer.

**Answer:** C, E

**Explanation:** Đáp án C, E — An identity pool exchanges the user pool token for scoped temporary credentials with a sub-based prefix, and client credentials with resource-server scopes handle machine-to-machine API access; implicit grant, IAM users and guest access are insecure or wrong.

**Domain 2 · Task 2.1 · skill 2.1.2** (xác thực và phân quyền ứng dụng: Cognito, OAuth 2.0)

- **Vì sao đúng:** C: **identity pool** đổi token của user pool lấy credentials tạm thời từ STS; policy dùng biến `${cognito-identity.amazonaws.com:sub}` giới hạn từng kỹ thuật viên vào prefix riêng. E: máy-máy (không có người dùng) dùng **client credentials** với resource server và custom scope, API Gateway dùng Cognito authorizer kiểm tra scope.
- **A sai:** IAM user + access key dài hạn cho đối tác là thực hành kém, khó thu hồi và xoay.
- **B sai:** implicit grant không được khuyến nghị (token lộ qua URL) và token Cognito không phải credentials AWS để gọi S3.
- **D sai:** truy cập khách (guest) không có danh tính người dùng, không thể giới hạn theo từng kỹ thuật viên.
- Xem: [Task 2.1 §2.1 — Cognito user pool vs identity pool (cặp hay bị nhầm nhất)](D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) và [Task 2.1 §2.2 — OAuth 2.0 / OIDC: chọn luồng (grant) nào?](D2-bao-mat-governance/2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào)

---

## Q mock02-q21
- domain: secure
- task: 2.1
- topic: security
- services: IAM, EventBridge, S3, KMS
- tags: iam-policies, iam-roles
- difficulty: hard
- time: 144
- skills: 2.1.s4
- concept: data perimeter, kiểm chứng truy cập bên ngoài
- refs: D2-bao-mat-governance/2.1-identity-federation.md#44-iam-access-analyzer--kiểm-chứng-truy-cập-bên-ngoàinội-bộkhông-dùng, D2-bao-mat-governance/2.1-identity-federation.md#36b-vòng-đời-least-privilege
- source: practice-exams/mock-02-exam.md#Q21

A company has 90 AWS accounts in an organization and uses six AWS Regions. The security team must (1) be notified whenever any S3 bucket policy, IAM role trust policy, or KMS key policy in the organization grants access to a principal outside the organization, and (2) block infrastructure-as-code changes that would introduce such access before they are deployed through the CI/CD pipeline. Which combination of steps meets these requirements? (Choose TWO.)

- A. From the delegated administrator account, create an IAM Access Analyzer external access analyzer for the organization in every Region in use, and route findings to Amazon EventBridge.
- B. Create a single external access analyzer in us-east-1 with the organization as the zone of trust, because findings are aggregated for all Regions automatically.
- C. From the delegated administrator account, create an IAM Access Analyzer unused access analyzer for the organization, and route its findings to the security team through Amazon EventBridge.
- D. Attach an SCP to the organization root that denies s3:PutBucketPolicy, iam:UpdateAssumeRolePolicy, and kms:PutKeyPolicy in all accounts.
- E. Add a pipeline stage that runs IAM Access Analyzer custom policy checks, such as CheckNoNewAccess, and fails the deployment when a policy grants new access.

**Answer:** A, E

**Explanation:** Đáp án A, E — Analyzers are Regional so one per Region with an organization zone of trust detects external access, and custom policy checks in the pipeline stop new external access before deployment; a single-Region analyzer misses Regions, unused-access findings are unrelated, and the blanket SCP blocks legitimate changes.

**Domain 2 · Task 2.1 · skill 2.1.4** (data perimeter, kiểm chứng truy cập bên ngoài)

- **Vì sao đúng:** A: **external access analyzer** có zone of trust là organization (tạo từ management/delegated admin) và hoạt động **theo từng Region**, nên phải tạo ở mọi Region dùng; finding đẩy EventBridge để thông báo. E: **custom policy checks** (ví dụ `CheckNoNewAccess`) đưa vào pipeline CI/CD chặn policy mở thêm truy cập trước khi triển khai.
- **B sai:** analyzer là tài nguyên theo Region, một analyzer ở us-east-1 không bao phủ Region khác.
- **C sai:** unused access analyzer tìm quyền không dùng, không phải truy cập từ bên ngoài.
- **D sai:** SCP chặn mọi thay đổi resource policy sẽ chặn cả thay đổi hợp lệ và không thông báo gì về truy cập ngoài đã tồn tại.
- Xem: [Task 2.1 §4.4 — IAM Access Analyzer — kiểm chứng truy cập bên ngoài/nội bộ/không dùng](D2-bao-mat-governance/2.1-identity-federation.md#44-iam-access-analyzer--kiểm-chứng-truy-cập-bên-ngoàinội-bộkhông-dùng) và [Task 2.1 §3.6b — Vòng đời least privilege](D2-bao-mat-governance/2.1-identity-federation.md#36b-vòng-đời-least-privilege)

---

## Q mock02-q22
- domain: secure
- task: 2.1
- topic: security
- services: IAM, S3
- tags: threat-detection, iam-roles
- difficulty: medium
- time: 144
- skills: 2.1.s5
- concept: workload identity hybrid: IAM Roles Anywhere
- refs: D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp, D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws
- source: practice-exams/mock-02-exam.md#Q22

A company runs 60 on-premises Linux servers that upload nightly exports to Amazon S3 by using IAM user access keys stored in configuration files. The security team wants to eliminate long-term credentials. The company already operates an internal certificate authority (CA) that issues an X.509 certificate to every server. When a server is decommissioned or compromised, the CA revokes its certificate, and AWS must then stop issuing credentials to that server. Which approach satisfies these requirements while requiring the LEAST ongoing administration?

- A. Create an IAM Roles Anywhere trust anchor for the internal CA and a profile for a role with s3:PutObject permission, use the AWS signing helper on the servers, and import the CA's certificate revocation list.
- B. Create an IAM Roles Anywhere trust anchor for the internal CA, use the AWS signing helper on the servers, and configure the trust anchor to query the CA's OCSP responder so that revoked certificates are rejected.
- C. Register the servers with AWS Systems Manager hybrid activations and have the export applications call Amazon S3 by using the credentials that the SSM Agent obtains for the managed instance.
- D. Store the IAM user access keys in AWS Secrets Manager, rotate them every 24 hours with a Lambda rotation function, and distribute the new keys to the configuration files on the servers over SSH.

**Answer:** A

**Explanation:** Đáp án A — Roles Anywhere with a trust anchor on the internal CA, a scoped profile and role, and a CRL gives temporary credentials and revocation; Roles Anywhere supports CRLs only (no OCSP), SSM credentials are not for application S3 access, and rotated access keys are still long-term keys.

**Domain 2 · Task 2.1 · skill 2.1.5** (workload identity hybrid: IAM Roles Anywhere)

- **Vì sao đúng:** **Roles Anywhere** cho server on-prem đổi chứng chỉ X.509 (CA nội bộ làm trust anchor) lấy credentials tạm thời; profile/role giới hạn `s3:PutObject`; `aws_signing_helper` làm `credential_process`; thu hồi bằng **CRL** (import CRL hoặc đọc CRL distribution point) khiến `CreateSession` bị từ chối với chứng chỉ đã thu hồi.
- **B sai:** Roles Anywhere **chỉ hỗ trợ CRL**, không có OCSP.
- **C sai:** credentials SSM hybrid activation dành cho SSM Agent, không phải cơ chế cấp credentials cho ứng dụng gọi S3.
- **D sai:** vẫn là access key dài hạn, chỉ xoay nhanh hơn và tăng vận hành.
- Xem: [Task 2.1 §5.1 — Vấn đề và giải pháp](D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp) và [Task 2.1 §5.2 — Chọn giải pháp cho workload ngoài AWS](D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

---

## Q mock02-q23
- domain: secure
- task: 2.1
- topic: security
- services: EC2, STS
- tags: iam-roles
- difficulty: medium
- time: 144
- skills: 2.1.s3
- concept: least privilege, cross-account, thông tin đăng nhập tạm thời
- refs: D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy
- source: practice-exams/mock-02-exam.md#Q23

A data-migration job runs on an Amazon EC2 instance in a tooling account and uses the instance profile role. The job calls sts:AssumeRole to assume a hub role in a shared account, and then uses the hub role's credentials to assume a migration role in each of 12 target accounts. Each migration role has a maximum session duration of 6 hours. The job needs about 4 hours per account, but the AssumeRole call for the migration role with DurationSeconds set to 14400 fails. The security team does not allow long-term credentials. What should the solutions architect change?

- A. Increase the maximum session duration of the hub role in the shared account to 12 hours so that the chained AssumeRole call can request a 4-hour migration role session.
- B. Keep the role chain, and have the job use an AWS SDK assume-role credential provider that automatically refreshes one-hour migration role sessions.
- C. Have the job call GetSessionToken with DurationSeconds set to 14400 by using the hub role's credentials, and use the returned credentials in the target accounts.
- D. Pass a session policy in the AssumeRole call for the migration role, together with DurationSeconds, so that the session duration can extend to the required 4 hours.

**Answer:** B

**Explanation:** Đáp án B — Role-chained sessions are capped at one hour, so an SDK assume-role credential provider must refresh the migration role session during the 4-hour job; a longer hub session, GetSessionToken (not callable with role credentials) and session policies (which only restrict) cannot extend the chained session.

**Domain 2 · Task 2.1 · skill 2.1.3** (least privilege, cross-account, thông tin đăng nhập tạm thời)

- **Vì sao đúng:** dùng credentials của hub role để assume migration role là **role chaining**, phiên tối đa **1 giờ** dù max session duration của migration role là 6 giờ, nên `DurationSeconds=14400` thất bại. Cách xử lý là giữ phiên 1 giờ và để **assume-role credential provider** của AWS SDK tự gọi lại `AssumeRole` để làm mới credentials trước khi hết hạn, đủ cho công việc 4 giờ mà không cần khoá dài hạn.
- **A sai:** nâng max session của hub role không gỡ trần 1 giờ của phiên chaining.
- **C sai:** `GetSessionToken` chỉ dành cho IAM user hoặc root, không gọi được bằng credentials của role.
- **D sai:** session policy chỉ **thu hẹp** quyền, không kéo dài thời lượng.
- Xem: [Task 2.1 §3.2 — Cross-account: assume role hay resource-based policy?](D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy)

---

## Q mock02-q24
- domain: secure
- task: 2.2
- topic: security
- services: EKS
- tags: tls-termination
- difficulty: medium
- time: 144
- skills: 2.2.s2
- concept: mã hoá in transit, quản lý chứng chỉ, Private CA
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca
- source: practice-exams/mock-02-exam.md#Q24

A company runs an Amazon EKS platform where pods use mutual TLS for service-to-service traffic. The security policy requires each workload certificate to be valid for no more than three days, and about 1,000 certificates are issued and replaced every day. The certificates are for internal DNS names and are not presented to browsers. The company wants to avoid operating revocation infrastructure and to keep CA costs as low as possible. Which solution meets these requirements?

- A. Request exportable public certificates from AWS Certificate Manager (ACM) for the company's domain, export them with their private keys, and mount them into the pods.
- B. Create an AWS Private CA in general-purpose mode, issue certificates with a three-day validity, and publish a certificate revocation list to Amazon S3.
- C. Create an AWS Private CA subordinate CA in short-lived certificate mode, and issue a certificate with a three-day validity to each workload.
- D. Buy certificates from a commercial CA, import them into AWS Certificate Manager, and mount them into the pods through Kubernetes secrets.

**Answer:** C

**Explanation:** Đáp án C — Private CA short-lived certificate mode issues certificates up to 7 days with no revocation infrastructure at a much lower monthly CA cost; option B uses a costlier general-purpose CA and adds CRL infrastructure, ACM exportable certificates last 198 days, and imported certificates do not auto-renew.

**Domain 2 · Task 2.2 · skill 2.2.2** (mã hoá in transit, quản lý chứng chỉ, Private CA)

- **Vì sao đúng:** **Private CA short-lived certificate mode** cấp chứng chỉ tối đa 7 ngày (ở đây 3 ngày), không cần CRL/OCSP và rẻ hơn nhiều so với general-purpose (50 USD so với 400 USD mỗi CA mỗi tháng theo trang giá). Tính cả phí cấp (0,058 USD mỗi chứng chỉ short-lived), khoảng 30.000 chứng chỉ/tháng tốn chừng 1.790 USD so với 4.320 USD ở general-purpose. Nếu vượt khoảng 74.000 chứng chỉ/tháng thì general-purpose lại rẻ hơn, nên hãy để ý số lượng trong đề.
- **A sai:** ACM exportable public certificate hiệu lực khoảng 198 ngày, vượt giới hạn 3 ngày, và là chứng chỉ công cộng cho tên miền công cộng.
- **B sai:** general-purpose mode đắt hơn, và phương án này còn dựng CRL trên S3, đúng loại hạ tầng thu hồi mà đề muốn tránh.
- **D sai:** chứng chỉ import không tự gia hạn, thời hạn do CA thương mại quy định, không hợp vòng đời 3 ngày.
- Xem: [Task 2.2 §2.1 — AWS Certificate Manager (ACM)](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) và [Task 2.2 §2.2 — AWS Private CA](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca)

---

## Q mock02-q25
- domain: secure
- task: 2.2
- topic: security
- services: KMS, ALB, S3
- tags: tls-termination, encryption-at-rest, sse-kms
- difficulty: hard
- time: 144
- skills: 2.2.s4
- concept: mật mã hậu lượng tử
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán
- source: practice-exams/mock-02-exam.md#Q25

A medical-device manufacturer signs firmware images with keys whose signatures must remain verifiable and unforgeable for 15 years. Its customer-facing API behind an Application Load Balancer carries sensitive patient telemetry that must be protected against harvest-now-decrypt-later attacks, and some older clients support only TLS 1.2. Data at rest is stored in Amazon S3 with SSE-KMS using symmetric keys. Which combination of actions addresses the quantum-computing risk? (Choose TWO.)

- A. Rotate all symmetric KMS keys every 30 days and re-encrypt the S3 objects, because AES-256-GCM is vulnerable to quantum attacks.
- B. Create KMS asymmetric keys with an ML-KEM key spec and configure the S3 buckets to use them for SSE-KMS.
- C. Create an AWS KMS asymmetric key with an ML-DSA key spec, and use it to sign the firmware images.
- D. Select an ALB security policy that supports TLS 1.3 with hybrid post-quantum key exchange for the listeners and still accepts TLS 1.2 clients.
- E. Restrict the ALB listeners to a TLS 1.2-only security policy so that clients cannot downgrade the key exchange.

**Answer:** C, D

**Explanation:** Đáp án C, D — ML-DSA KMS keys give quantum-resistant signatures for long-lived firmware and PQ ALB policies give hybrid ML-KEM key exchange on TLS 1.3 with classical fallback; AES-256 needs no change, asymmetric keys cannot be used for S3 SSE-KMS, and TLS 1.2-only removes PQ protection.

**Domain 2 · Task 2.2 · skill 2.2.4** (mật mã hậu lượng tử)

- **Vì sao đúng:** C: chữ ký firmware sống 15 năm cần thuật toán ký hậu lượng tử, KMS hỗ trợ khoá **ML-DSA** cho Sign/Verify. D: chống harvest-now-decrypt-later cho đường truyền cần **hybrid ML-KEM trên TLS 1.3**, dùng security policy ALB có hậu tố PQ; client chỉ TLS 1.2 tự rơi về trao đổi khoá cổ điển nên vẫn kết nối được.
- **A sai:** AES-256-GCM được coi là kháng lượng tử, không cần xoay/mã hoá lại vì lý do này.
- **B sai:** khoá bất đối xứng (kể cả ML-KEM) không dùng được cho mã hoá at rest của dịch vụ tích hợp như S3 SSE-KMS (dịch vụ chỉ dùng khoá đối xứng).
- **E sai:** policy chỉ TLS 1.2 loại bỏ chính trao đổi khoá hybrid (chỉ chạy trên TLS 1.3).
- Xem: [Task 2.2 §4.2 — Những gì AWS xác nhận (theo docs)](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) và [Task 2.2 §4.3 — Chọn thành phần PQ theo bài toán](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán)

---

## Q mock02-q26
- domain: secure
- task: 2.2
- topic: security
- services: CloudHSM, KMS, S3, EBS, CloudTrail
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.2.s3
- concept: HSM chuyên dụng: CloudHSM
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store
- source: practice-exams/mock-02-exam.md#Q26

A payments company must keep the keys that protect cardholder data in single-tenant, FIPS 140 level 3 hardware security modules (HSMs) that it controls exclusively. The data is stored in Amazon S3 and on Amazon EBS volumes and is accessed through AWS services that integrate with AWS KMS. Auditors also want key-usage events recorded in AWS CloudTrail. The design must survive the loss of an Availability Zone. Which solution meets these requirements?

- A. Create AWS KMS customer managed keys with key material imported from the company's own HSM, limit key administrators in the key policies, and use the keys for S3 and EBS encryption.
- B. Create an AWS CloudHSM cluster with a single HSM, and encrypt the data in the application with the PKCS #11 library before writing it to Amazon S3 and the EBS volumes.
- C. Create an AWS KMS external key store that points to a single on-premises HSM through an external key store proxy, and use its keys for S3 and EBS encryption.
- D. Create an AWS CloudHSM cluster with two HSMs in different Availability Zones, register it as an AWS KMS custom key store, and use KMS keys from it for S3 and EBS encryption.

**Answer:** D

**Explanation:** Đáp án D — A CloudHSM cluster with HSMs in two AZs behind a KMS custom key store gives dedicated HSM key control, S3 and EBS integration, and CloudTrail audit with AZ resilience; imported keys stay in multi-tenant KMS, one HSM is a single point of failure, and XKS puts keys outside AWS without any such requirement.

**Domain 2 · Task 2.2 · skill 2.2.3** (HSM chuyên dụng: CloudHSM)

- **Vì sao đúng:** **CloudHSM** là HSM single-tenant, khoá do công ty kiểm soát; cluster **≥ 2 HSM ở các AZ khác nhau** chịu được mất AZ; đăng ký làm **KMS custom key store** để S3 SSE-KMS và EBS dùng khoá này theo API KMS và CloudTrail ghi lại việc dùng khoá.
- **A sai:** khoá import vẫn nằm trong HSM multi-tenant do AWS quản lý.
- **B sai:** một HSM là điểm lỗi đơn và mã hoá ở ứng dụng không dùng được cho tích hợp dịch vụ AWS.
- **C sai:** XKS đặt khoá ngoài AWS qua proxy, thêm độ trễ và rủi ro sẵn sàng; đề không yêu cầu khoá nằm ngoài AWS.
- Xem: [Task 2.2 §3 — HSM chuyên dụng: AWS CloudHSM](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) và [Task 2.2 §1.7 — Key material import, custom key store, external key store](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store)

---

## Q mock02-q27
- domain: secure
- task: 2.3
- topic: management
- services: S3, KMS, Athena, Organizations
- tags: compliance, multi-region, sse-kms, s3-object-lock
- difficulty: medium
- time: 144
- skills: 2.3.s2
- concept: logging tập trung, organization trail
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#31-nguyên-tắc-thiết-kế, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake
- source: practice-exams/mock-02-exam.md#Q27

A company with 70 accounts in AWS Organizations must retain all management events from every account and Region for seven years, plus S3 data events for 12 regulated buckets. Auditors require that application-account administrators cannot disable or alter the logging, that tampering with log files is detectable, and that investigators can query the logs with SQL. The company prefers a solution that is based on Amazon S3 and Amazon Athena. Which solution meets these requirements?

- A. Create a multi-Region organization trail with S3 data events for the 12 buckets, deliver it to an SSE-KMS encrypted Log Archive bucket with log file integrity validation and S3 Object Lock, and query it with Athena.
- B. Use AWS CloudFormation StackSets to create a multi-Region trail in each member account that delivers to a central S3 bucket, grant application administrators read-only access to the trails, and query the logs with Athena.
- C. Rely on CloudTrail Event history in each account, export it to a central Amazon S3 bucket every 90 days by using a scheduled Lambda function in each Region, and query the exported files with Athena.
- D. Enable AWS Config in every account and Region, deliver its configuration history to a central S3 bucket with S3 Object Lock as the record of API activity, and query the history with Athena.

**Answer:** A

**Explanation:** Đáp án A — An organization trail managed from the management or delegated administrator account cannot be changed by members, and integrity validation, Object Lock in a Log Archive account and Athena meet the immutability and SQL needs; per-account trails can be altered and Event history or Config does not record all API activity.

**Domain 2 · Task 2.3 · skill 2.3.2** (logging tập trung, organization trail)

- **Vì sao đúng:** **organization trail** tạo từ management account hoặc delegated admin; member không sửa/xoá/tắt được. Gửi về bucket S3 ở Log Archive account với SSE-KMS, **log file integrity validation** (phát hiện sửa log) và **Object Lock** (bất biến), thêm data event selector cho 12 bucket, truy vấn bằng Athena.
- **B sai:** trail tự tạo trong từng member account có thể bị quản trị account dừng hoặc xoá.
- **C sai:** Event history chỉ giữ 90 ngày, chỉ có management event và không phải kho lưu trữ 7 năm.
- **D sai:** Config ghi lịch sử cấu hình, không phải bản ghi mọi lời gọi API.
- Xem: [Task 2.3 §3.1 — Nguyên tắc thiết kế](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#31-nguyên-tắc-thiết-kế) và [Task 2.3 §3.2 — CloudTrail: organization trail và CloudTrail Lake](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake)

---

## Q mock02-q28
- domain: secure
- task: 2.3
- topic: management
- services: EC2, S3, IAM, Lambda
- tags: scp
- difficulty: medium
- time: 144
- skills: 2.3.s4
- concept: SCP: deny list và allow list
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá
- source: practice-exams/mock-02-exam.md#Q28

An organization uses the default FullAWSAccess SCP at the root and on every OU. A security engineer attached a new SCP that allows only Amazon EC2, Amazon S3, and IAM actions to the Sandbox OU in order to implement an allow list of approved services. Sandbox users can still create AWS Lambda functions. The engineer must enforce the allow list for the Sandbox accounts without affecting any other OU. What should the engineer do?

- A. Remove the FullAWSAccess SCP from the organization root and keep it on the other OUs, so that the allow-list SCP is the one that grants access to the Sandbox OU.
- B. Detach the FullAWSAccess SCP from the Sandbox OU, leave the allow-list SCP attached there, and keep FullAWSAccess at the root and on the other OUs.
- C. Move the allow-list SCP to the organization root in place of FullAWSAccess, so that every OU and account inherits the same list of approved services.
- D. Attach an IAM permissions boundary that allows only Amazon EC2, Amazon S3, and IAM actions to every IAM role in each of the Sandbox accounts.

**Answer:** B

**Explanation:** Đáp án B — With several SCPs at one level the allows are unioned, so FullAWSAccess on the Sandbox OU defeats the allow list; detaching it there (while keeping it at the root and other OUs) enforces the allow list only for Sandbox.

**Domain 2 · Task 2.3 · skill 2.3.4** (SCP: deny list và allow list)

- **Vì sao đúng:** SCP đánh giá theo từng cấp: ở **mỗi cấp** cần có ít nhất một Allow, và nhiều SCP Allow cùng cấp được **gộp (hợp)**. `FullAWSAccess` còn gắn ở Sandbox OU nên cho phép mọi thứ, allow-list vô hiệu. Gỡ `FullAWSAccess` khỏi riêng OU đó (giữ ở root và OU khác) thì chỉ còn allow-list áp cho Sandbox.
- **A sai:** gỡ ở root làm mọi OU không còn Allow ở cấp root, nên mọi hành động bị từ chối trên toàn tổ chức.
- **C sai:** đặt allow-list ở root tác động tất cả OU, trái yêu cầu "không ảnh hưởng OU khác".
- **D sai:** permissions boundary gắn từng role, không phải guardrail cấp tổ chức; admin account có thể gỡ.
- Xem: [Task 2.3 §5.2 — SCP: cách đánh giá](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá)

---

## Q mock02-q29
- domain: secure
- task: 2.3
- topic: management
- services: S3, SQS
- tags: iam-policies, compliance, tls-termination, scp
- difficulty: medium
- time: 144
- skills: 2.3.s4
- concept: RCP
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên
- source: practice-exams/mock-02-exam.md#Q29

A company shares data with external partners through Amazon S3 buckets and Amazon SQS queues in 50 member accounts. Partner principals in other AWS organizations access these resources through resource-based policies. A new compliance rule requires that all access to these resources, including access by principals outside the organization, use TLS, and that application teams cannot bypass the rule by editing their own resource policies. SCPs are already in use. Which solution enforces the TLS rule?

- A. Attach an SCP to the organization root that denies S3 and SQS actions for every IAM user and role when aws:SecureTransport is false.
- B. Deploy the AWS Config managed rule s3-bucket-ssl-requests-only to every account, with automatic remediation that adds a TLS statement to the bucket policy.
- C. Use CloudFormation StackSets to deploy a bucket policy that denies non-TLS requests to every existing bucket, and run drift detection on the stacks each day.
- D. Attach a resource control policy (RCP) to the organization root that denies S3 and SQS actions for all principals when aws:SecureTransport is false.

**Answer:** D

**Explanation:** Đáp án D — An RCP applies to resources for every principal, including those outside the organization, so it can enforce TLS on S3 and SQS in all accounts; SCPs do not affect external principals, and Config or StackSets are detective or editable by teams.

**Domain 2 · Task 2.3 · skill 2.3.4** (RCP)

- **Vì sao đúng:** **RCP** là trần quyền cho **tài nguyên**, áp lên mọi principal truy cập tài nguyên trong member account, kể cả principal ngoài organization; S3 và SQS là dịch vụ được RCP hỗ trợ. Team không tự gỡ được RCP.
- **A sai:** SCP chỉ áp cho principal do member account trong org quản lý, không áp lên principal của đối tác ngoài org.
- **B sai:** Config rule là kiểm tra phát hiện (và remediation sau), không ngăn request không TLS.
- **C sai:** bucket policy do StackSets triển khai có thể bị team sửa, không phủ SQS và không có tính guardrail.
- Xem: [Task 2.3 §5.3 — RCP: trần quyền cho tài nguyên](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

---

## Q mock02-q30
- domain: secure
- task: 2.3
- topic: management
- services: Systems Manager
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.3.s6
- concept: quét lỗ hổng và quản lý bản vá: Patch Manager
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#72-systems-manager-patch-manager, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config
- source: practice-exams/mock-02-exam.md#Q30

A company with 60 accounts and three Regions enabled the Host Management configuration of AWS Systems Manager Quick Setup for the whole organization, expecting security patches to be installed monthly. Months later, Patch Manager compliance reports show many instances with missing approved patches, and no patches were ever installed. The company wants approved patches installed monthly under a custom patch baseline across all accounts and Regions, with minimal per-account effort and a single schedule. Which solution meets these requirements?

- A. Create a monthly maintenance window with a Run Command task that runs AWS-RunPatchBaseline in Install mode, and repeat the setup in every account and every Region.
- B. Edit the Host Management configuration in Quick Setup so that its patching operation installs missing patches monthly instead of scanning, and select the custom baseline.
- C. Create a Patch Manager patch policy through Quick Setup for the organization and the three Regions that uses the custom baseline and schedules the Scan and install operation.
- D. Enable Amazon Inspector for the organization in all three Regions, and configure it to install the approved patches that remediate the vulnerabilities that it finds.

**Answer:** C

**Explanation:** Đáp án C — Quick Setup Host Management only scans, while a patch policy supports separate scan and install schedules across the organization, OUs and Regions with a custom baseline; maintenance windows target one account-Region pair and Inspector does not patch.

**Domain 2 · Task 2.3 · skill 2.3.6** (quét lỗ hổng và quản lý bản vá: Patch Manager)

- **Vì sao đúng:** Host Management của Quick Setup chỉ **quét** (không cài). **Patch policy** trong Quick Setup cho một cấu hình duy nhất áp cho cả organization/OU/Region, baseline tuỳ chỉnh, lịch scan và lịch install riêng.
- **A sai:** maintenance window chỉ áp cho một cặp account-Region, phải lặp ở mọi cặp.
- **B sai:** Host Management không có tuỳ chọn cài đặt bản vá.
- **D sai:** Inspector chỉ phát hiện lỗ hổng và báo, không cài bản vá.
- Xem: [Task 2.3 §7.2 — Systems Manager Patch Manager](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#72-systems-manager-patch-manager) và [Task 2.3 §7.3 — Inspector vs Patch Manager vs GuardDuty vs Config](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config)

---

## Q mock02-q31
- domain: secure
- task: 2.3
- topic: management
- services: AWS Config, Organizations, S3, Systems Manager
- difficulty: medium
- time: 144
- skills: 2.3.s5
- concept: giám sát tuân thủ tự động: AWS Config
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung
- source: practice-exams/mock-02-exam.md#Q31

A company has 80 accounts in AWS Organizations. The security team already created an organization aggregator for AWS Config in the Security Tooling account and can see configuration data there. It must now enforce a set of CIS-aligned Config rules in every account and in every Region in use, automatically remediate public S3 buckets by running an AWS Systems Manager Automation runbook, include new accounts automatically, and minimize per-account setup. Which solution meets these requirements?

- A. Register Security Tooling as a delegated administrator for AWS Config, deploy an organization conformance pack with the remediation action to each Region, and enable recorders in the member accounts.
- B. Add the Config rules and the remediation action to the organization aggregator in the Security Tooling account, so that it pushes the rule evaluations down to every member account and Region.
- C. Use CloudFormation StackSets with self-managed permissions to deploy the Config rules and the remediation action to each Region for a list of account IDs that the team maintains.
- D. Enable AWS Security Hub CSPM cross-Region aggregation and the CIS standard in Security Tooling, so that it deploys the Config rules and the runbook to all member accounts automatically.

**Answer:** A

**Explanation:** Đáp án A — Aggregators are read-only, so rules and remediation are deployed with an organization conformance pack from the delegated administrator, which also covers new accounts; StackSets with self-managed permissions and Security Hub CSPM do not provide that centrally managed behavior.

**Domain 2 · Task 2.3 · skill 2.3.5** (giám sát tuân thủ tự động: AWS Config)

- **Vì sao đúng:** aggregator chỉ **đọc**. Muốn đẩy rule xuống, dùng **organization conformance pack** triển khai từ delegated admin (kèm remediation qua SSM Automation); account mới vào tổ chức tự nhận rule; cần bật Config recorder ở các account/Region.
- **B sai:** aggregator không triển khai rule hay đánh giá thay member account.
- **C sai:** StackSets quyền self-managed cần danh sách account tự duy trì và vai trò từng account, nhiều vận hành hơn và không tự nhận account mới.
- **D sai:** Security Hub CSPM cross-Region aggregation chỉ gom finding; không triển khai Config rule tuỳ biến hay remediation theo yêu cầu.
- Xem: [Task 2.3 §6.1 — AWS Config rules](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) và [Task 2.3 §3.3 — AWS Config: aggregator và cấu hình tập trung](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung)

---

## Q mock02-q32
- domain: secure
- task: 2.4
- topic: security
- services: IAM, KMS
- tags: scp
- difficulty: medium
- time: 144
- skills: 2.4.s2
- concept: chủ quyền dữ liệu
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#21-phân-biệt-các-khái-niệm, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#23-ba-quyết-định-thiết-kế-hay-gặp
- source: practice-exams/mock-02-exam.md#Q32

A European government agency is moving citizen-services workloads to AWS. Legislation requires that the infrastructure be operated independently, only by EU-resident personnel under EU legal jurisdiction, with all customer data, metadata, and operations kept in the EU and operationally independent from other AWS Regions. The agency already uses customer managed KMS keys in eu-central-1 and an SCP that denies all other Regions. Which action best meets the requirement?

- A. Keep the workloads in eu-central-1, enable the AWS Control Tower data residency controls on the OU, and move the KMS keys to an external key store.
- B. Deploy the workloads in the AWS European Sovereign Cloud, by using new accounts in its separate partition with its own IAM identities.
- C. Install AWS Outposts racks in the agency's EU data centers and run the workloads there, managed through an existing commercial Region.
- D. Deploy the workloads in the AWS GovCloud (US) partition with customer managed KMS keys, and restrict operator access with IAM policies.

**Answer:** B

**Explanation:** Đáp án B — The AWS European Sovereign Cloud provides an independent EU partition with EU-resident operations and legal control; Region deny and residency controls and XKS give only residency or key control, Outposts still uses a commercial Region control plane, and GovCloud is a US partition.

**Domain 2 · Task 2.4 · skill 2.4.2** (chủ quyền dữ liệu)

- **Vì sao đúng:** yêu cầu vượt quá data residency: vận hành độc lập, nhân sự cư trú tại EU, pháp lý EU, tách biệt với Region khác. **AWS European Sovereign Cloud** là partition riêng, độc lập, mọi thành phần ở EU, đáp ứng đúng loại yêu cầu "chủ quyền". (Cần kiểm tra danh mục dịch vụ khả dụng trước khi thiết kế.)
- **A sai:** Region cố định, residency control và XKS chỉ đảm bảo vị trí dữ liệu và quyền kiểm soát khoá, không đảm bảo độc lập vận hành/pháp lý.
- **C sai:** Outposts vẫn được quản lý qua control plane của Region thương mại.
- **D sai:** GovCloud (US) là partition của Mỹ, không phải EU.
- Xem: [Task 2.4 §2.1 — Phân biệt các khái niệm](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#21-phân-biệt-các-khái-niệm), [Task 2.4 §2.2 — Bộ công cụ AWS và khi nào dùng](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng) và [Task 2.4 §2.3 — Ba quyết định thiết kế hay gặp](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#23-ba-quyết-định-thiết-kế-hay-gặp)

---

## Q mock02-q33
- domain: secure
- task: 2.4
- topic: security
- services: Bedrock
- tags: scp
- difficulty: medium
- time: 144
- skills: 2.4.s4
- concept: data residency, Region deny, cross-Region inference
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#41-region-deny-bằng-scp-và-control-tower, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency
- source: practice-exams/mock-02-exam.md#Q33

A company processes personal data of EU residents, and its policy requires that the data never be processed outside the EU. An SCP in the AI account allows only eu-central-1 and eu-west-1 through aws:RequestedRegion. The application calls an Amazon Bedrock foundation model through an EU geographic inference profile, but the calls now fail with AccessDenied errors. The model is available in the account only through that inference profile. Which solution restores access while meeting the residency requirement?

- A. Switch to a global inference profile for the model, and add "unspecified" to the aws:RequestedRegion values that the SCP allows.
- B. Remove the Region-deny SCP from the AI account, because cross-Region inference requests are not evaluated against SCPs.
- C. Keep the EU geographic inference profile, and update the SCP to allow every EU destination Region that the profile can route to.
- D. Call the model directly in eu-central-1 with a foundation model ID instead of the inference profile, and keep the SCP unchanged.

**Answer:** C

**Explanation:** Đáp án C — Geographic cross-Region inference stays within the EU but routes to several EU Regions, so the SCP must allow all of its destination Regions; the global profile breaks the EU rule, SCPs do apply, and the model is only reachable through the profile.

**Domain 2 · Task 2.4 · skill 2.4.4** (data residency, Region deny, cross-Region inference)

- **Vì sao đúng:** inference profile **địa lý (EU)** giữ xử lý trong EU nhưng định tuyến tới nhiều Region EU; SCP `aws:RequestedRegion` phải cho phép **mọi Region đích** của profile, nên cập nhật SCP thành danh sách Region EU mà profile dùng, vẫn đạt "không rời EU".
- **A sai:** global profile có thể xử lý ở Region ngoài EU, vi phạm residency (và cần "unspecified").
- **B sai:** SCP vẫn được áp cho lời gọi CRIS; gỡ SCP làm mất guardrail cho cả Region cấm.
- **D sai:** đề nêu model chỉ truy cập được qua inference profile trong account này.
- Xem: [Task 2.4 §4.1 — Region deny bằng SCP và Control Tower](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#41-region-deny-bằng-scp-và-control-tower) và [Task 2.4 §4.4 — Bedrock cross-Region inference và data residency](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency)

---

## Q mock02-q34
- domain: secure
- task: 2.4
- topic: security
- services: S3, KMS, CloudTrail
- tags: orchestration, threat-detection, s3-versioning, s3-object-lock, compliance, federation
- difficulty: hard
- time: 144
- skills: 2.4.s6
- concept: đánh giá rủi ro, threat modeling, STRIDE
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#31-yêu-cầu-của-một-audit-trail-đạt-chuẩn
- source: practice-exams/mock-02-exam.md#Q34

A threat-modeling workshop for an internal contract-approval workflow produced two findings. First, a compromised operator could modify stored contract PDFs without detection (tampering). Second, an approver could later deny having approved a payment (repudiation). The team must select controls that directly address these two threats with the LEAST additional operational overhead. Which combination of controls should the team choose? (Choose TWO.)

- A. Place AWS Shield Advanced and AWS WAF rate-based rules in front of the approval application, and send the WAF logs to a bucket in a separate Log Archive account.
- B. Enable S3 Versioning and S3 Object Lock in compliance mode on the contracts bucket, and sign each approved contract's digest with an AWS KMS asymmetric key.
- C. Require multi-factor authentication for all operators through AWS IAM Identity Center, and limit the sessions of their permission sets to one hour.
- D. Enable Amazon GuardDuty with S3 Protection in every account, and send its findings to AWS Security Hub in a central security account for the team to triage.
- E. Deliver an organization CloudTrail trail with log file validation to an S3 Object Lock bucket in Log Archive, and record each approval as an API call by the approver's federated role.

**Answer:** B, E

**Explanation:** Đáp án B, E — Object Lock with versioning and KMS signing address tampering, and an organization trail with integrity validation to a locked Log Archive bucket addresses repudiation; Shield and WAF address DoS, MFA addresses spoofing, and GuardDuty only detects.

**Domain 2 · Task 2.4 · skill 2.4.6** (đánh giá rủi ro, threat modeling, STRIDE)

- **Vì sao đúng:** **Tampering**: S3 Versioning + Object Lock (compliance mode) chống ghi đè/xoá, chữ ký KMS trên digest phát hiện sửa. **Repudiation**: org trail với integrity validation, đẩy về Log Archive có Object Lock, ghi mỗi hành động duyệt gắn với role liên kết của người duyệt, nên không chối được.
- **A sai:** Shield/WAF giảm **DoS**, không liên quan tampering hay repudiation.
- **C sai:** MFA giảm **spoofing**, không bảo vệ tính toàn vẹn tệp sau khi đã lọt vào.
- **D sai:** GuardDuty phát hiện hành vi bất thường, không ngăn sửa tệp cũng không cung cấp bằng chứng chống chối bỏ.
- Xem: [Task 2.4 §6.3 — STRIDE và ánh xạ sang control AWS](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws) và [Task 2.4 §3.1 — Yêu cầu của một audit trail đạt chuẩn](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#31-yêu-cầu-của-một-audit-trail-đạt-chuẩn)

---

## Q mock02-q35
- domain: secure
- task: 2.4
- topic: security
- services: S3, Bedrock, IAM
- tags: compliance, s3-object-lock
- difficulty: medium
- time: 144
- skills: 2.4.s3
- concept: audit trail cho workload chịu quy định, kể cả AI
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi
- source: practice-exams/mock-02-exam.md#Q35

A healthcare company in Germany uses Amazon Bedrock from eu-central-1 through an EU geographic inference profile in 12 accounts. Auditors require, for seven years, (1) which IAM principal invoked which model, (2) the full prompt and response text, kept immutable, and (3) evidence of which Region processed each request. Which solution meets these requirements?

- A. Record InvokeModel calls in an organization CloudTrail trail, deliver it to a Log Archive bucket with S3 Object Lock, and use the event records as the source of the prompt and response text and the Region.
- B. Enable model invocation logging in each account with one S3 bucket in the Log Archive account as the direct destination, protect it with S3 Object Lock, and use the organization trail for principal and Region evidence.
- C. Enable model invocation logging to Amazon CloudWatch Logs in each account with a seven-year retention period, restrict log deletion with IAM policies, and use the log groups as the only audit source.
- D. Enable model invocation logging to an S3 bucket in the same account and Region, replicate it within the Region to a Log Archive bucket with S3 Object Lock, and use organization trail events for principal and inference Region.

**Answer:** D

**Explanation:** Đáp án D — Invocation logging must be in the same account and Region as the model calls, then replicated with Object Lock; CloudTrail has no prompt text but records the principal and inferenceRegion in the source Region, whereas a cross-account destination is unsupported and CloudWatch Logs alone is not immutable.

**Domain 2 · Task 2.4 · skill 2.4.3** (audit trail cho workload chịu quy định, kể cả AI)

- **Vì sao đúng:** nội dung prompt/response chỉ có trong **model invocation logging** (mặc định tắt), đích **cùng account và cùng Region**; vì vậy ghi vào S3 tại chỗ rồi **replication cùng Region** về Log Archive có Object Lock (bất biến 7 năm). CloudTrail (org trail) cho biết principal và, ở Region nguồn, trường `additionalEventData.inferenceRegion` là bằng chứng Region xử lý.
- **A sai:** CloudTrail không chứa nội dung prompt/response.
- **B sai:** đích log không thể ở account khác.
- **C sai:** CloudWatch Logs không bất biến như S3 Object Lock, và CloudTrail vẫn cần cho chứng cứ Region.
- Xem: [Task 2.4 §3.2 — Audit trail cho dịch vụ AI](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai) và [Task 2.3 §3.5 — Log của mô hình AI (model invocation) và phản hồi](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi)

---

## Q mock02-q36
- domain: secure
- task: 2.5
- topic: security
- services: Bedrock
- tags: federation
- difficulty: medium
- time: 144
- skills: 2.5.s2
- concept: kiểm soát truy cập cho AI sinh tạo và agent: AgentCore Identity
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#22-amazon-bedrock-agentcore-identity
- source: practice-exams/mock-02-exam.md#Q36

A company hosts an internal assistant on Amazon Bedrock AgentCore Runtime. Employees authenticate with the company's OIDC identity provider (Okta). The agent must read each employee's Google Calendar, acting on behalf of that employee only after the employee consents. Security requires that only callers presenting a valid token from Okta can invoke the agent, and that Google refresh tokens and the OAuth client secret are never handled by the agent's code or stored in the application's own database. Which design meets these requirements?

- A. Configure the Runtime with a JWT authorizer for the Okta discovery URL and audience, and use AgentCore Identity with the authorization code (3LO) flow for Google, which keeps tokens in its token vault.
- B. Keep the Runtime on IAM SigV4 inbound authentication, and have the web front end pass the employee's e-mail address in the user-ID header so that the agent can request Google tokens for that user.
- C. Configure the Runtime with a JWT authorizer for Okta, use an OAuth client credentials (2LO) flow with one shared Google service account, and pass the client secret to the agent code in an environment variable.
- D. Configure the Runtime with a JWT authorizer for Okta, store each employee's Google OAuth tokens in Amazon DynamoDB, encrypted with a KMS key, and let the agent code read and refresh them.

**Answer:** A

**Explanation:** Đáp án A — A Runtime JWT authorizer for Okta plus AgentCore Identity outbound 3LO keeps refresh tokens in the token vault and the client secret out of agent code; the user-ID header is unverified, a shared service account ignores consent, and DynamoDB storage makes agent code and the application handle refresh tokens.

**Domain 2 · Task 2.5 · skill 2.5.2** (kiểm soát truy cập cho AI sinh tạo và agent: AgentCore Identity)

- **Vì sao đúng:** Runtime dùng **JWT bearer** với discovery URL Okta và audience cho inbound; **AgentCore Identity** làm outbound OAuth 3LO (authorization code, người dùng đồng ý) với Google. Token (kể cả refresh token) nằm trong **token vault** mã hoá bằng KMS, gắn với đúng cặp agent + user; code agent chỉ nhận access token ngắn hạn để gọi API, không phải giữ client secret hay refresh token.
- **B sai:** header user-id với SigV4 **không được xác minh**, chỉ dựa vào IAM giới hạn ai được truyền.
- **C sai:** client credentials (2LO) là máy-máy với tài khoản dùng chung, không có sự đồng ý của từng nhân viên và lộ secret trong biến môi trường.
- **D sai:** tự lưu token ở DynamoDB để code đọc/refresh buộc code agent xử lý refresh token (và client secret khi refresh), và token nằm trong database của ứng dụng, ngược yêu cầu.
- Xem: [Task 2.5 §2.2 — Amazon Bedrock AgentCore Identity](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#22-amazon-bedrock-agentcore-identity)

---

## Q mock02-q37
- domain: secure
- task: 2.5
- topic: security
- services: Step Functions, Lambda
- tags: compliance, orchestration
- difficulty: medium
- time: 144
- skills: 2.5.s3
- concept: giám sát của con người: Step Functions
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế
- source: practice-exams/mock-02-exam.md#Q37

A finance company uses an AI agent that proposes supplier payments. Payments above a threshold must be approved by a human in a separate finance account before execution. Approval may take up to five days, and the request must be rejected automatically if no decision arrives within seven days. All decisions must be auditable, and the approved payment action must run only once. The payment step is not idempotent. Which solution meets these requirements?

- A. Use an AWS Step Functions Express workflow with a .waitForTaskToken task that publishes the task token to the approver, and have a Lambda function in the same account call SendTaskSuccess with the decision.
- B. Use a Step Functions Standard workflow with a .waitForTaskToken task that times out to a rejection path after seven days, and have an API and Lambda function in the workflow's account send the decision to the task.
- C. Use a Step Functions Standard workflow with a .waitForTaskToken task that has a seven-day timeout, and have the finance account's approval application call SendTaskSuccess directly with its own credentials.
- D. Use a Step Functions Standard workflow that sends an approval e-mail, waits seven days in a Wait state, and then runs the payment unless an Amazon DynamoDB table contains a rejection.

**Answer:** B

**Explanation:** Đáp án B — A Standard workflow with .waitForTaskToken, a timeout and a Catch for States.Timeout supports multi-day approval and fail-closed rejection, and the task token must be sent from the same account; Express lacks callbacks, cross-account SendTaskSuccess fails, and a fixed Wait delays everything.

**Domain 2 · Task 2.5 · skill 2.5.3** (giám sát của con người: Step Functions)

- **Vì sao đúng:** **Standard** workflow với `.waitForTaskToken` chờ tới 1 năm, có `TimeoutSeconds` và `Catch States.Timeout` để từ chối an toàn (fail-closed) sau 7 ngày; lịch sử execution và CloudTrail phục vụ audit. Task token phải được gửi bởi principal **cùng account** với state machine, nên API + Lambda trong account chứa state machine nhận quyết định rồi gọi `SendTaskSuccess/Failure`.
- **A sai:** Express chỉ hỗ trợ Request-Response, không có callback.
- **C sai:** token gửi từ principal ở account khác sẽ không hoạt động.
- **D sai:** Wait cố định 7 ngày làm mọi yêu cầu chờ đủ 7 ngày kể cả khi đã duyệt, và không có cơ chế dừng khi nhận quyết định. Phương án này còn fail-open: không có quyết định nào thì khoản thanh toán vẫn chạy, trái yêu cầu tự động từ chối sau bảy ngày.
- Xem: [Task 2.5 §3.2 — AWS Step Functions — callback pattern (`.waitForTaskToken`)](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) và [Task 2.5 §3.4 — Chọn cơ chế](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

---

## Q mock02-q38
- domain: secure
- task: 2.5
- topic: security
- services: Bedrock, Organizations
- tags: iam-policies
- difficulty: hard
- time: 144
- skills: 2.5.s1
- concept: guardrails và ép buộc tuân thủ cho GenAI
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý
- source: practice-exams/mock-02-exam.md#Q38

A company uses Amazon Bedrock in 60 accounts of an AWS Organizations organization. Applications call models through InvokeModel and Converse, and also through Knowledge Base RetrieveAndGenerate and agents. The company must ensure that every model invocation in all accounts is evaluated by an approved guardrail that applies content filters and PII masking, without requiring developers to change their code. Guardrail versions must not be modifiable by member accounts. Which combination of steps meets these requirements? (Choose TWO.)

- A. In the management account, create the guardrail in each Region in use, publish a numbered version, and attach a resource-based policy that allows bedrock:ApplyGuardrail for the organization.
- B. Enable the Amazon Bedrock policy type in AWS Organizations and attach a Bedrock policy that references the guardrail ARN and version to the organization root.
- C. Attach an SCP to the organization root that denies InvokeModel and Converse unless the bedrock:GuardrailIdentifier condition key matches the approved guardrail version.
- D. Add Automated Reasoning checks to the approved guardrail in each Region, and publish a numbered version so that the organization policy can verify answers against company rules.
- E. Call PutEnforcedGuardrailConfiguration once in the management account with the approved guardrail version so that it is enforced for InvokeModel and Converse in all member accounts.

**Answer:** A, B

**Explanation:** Đáp án A, B — A numbered guardrail version in the management account with an organization resource policy plus a Bedrock policy attached to the root enforces the guardrail for all Amazon Bedrock model invocations; the SCP condition breaks RetrieveAndGenerate and agent calls, Automated Reasoning is unsupported in enforcement, and PutEnforcedGuardrailConfiguration covers one account.

**Domain 2 · Task 2.5 · skill 2.5.1** (guardrails và ép buộc tuân thủ cho GenAI)

- **Vì sao đúng:** ép guardrail toàn tổ chức bằng **chính sách Amazon Bedrock** của Organizations: A chuẩn bị guardrail ở management account (mọi Region cần ép), tạo **version số** bất biến và resource-based policy cấp `bedrock:ApplyGuardrail` cho organization; B bật policy type Bedrock và gắn policy tham chiếu ARN + version vào root. Docs nêu chính sách áp dụng cho mọi lời gọi model tới Amazon Bedrock, không cần sửa code; docs không nhắc đích danh `RetrieveAndGenerate` hay agent, nên cần kiểm thử hai đường này khi triển khai.
- **C sai:** SCP với `bedrock:GuardrailIdentifier` chỉ hỗ trợ bốn API gọi model và gây AccessDenied với `RetrieveAndGenerate`/`InvokeAgent`; lại buộc code phải truyền guardrail.
- **D sai:** Automated Reasoning không được hỗ trợ trong enforcement (làm effective policy không hợp lệ).
- **E sai:** `PutEnforcedGuardrailConfiguration` chỉ ép cho một account và một Region mỗi lần gọi.
- Xem: [Task 2.5 §1.6 — Ép buộc guardrail (enforcement) — ba tầng](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng) và [Task 2.5 §1.7 — Organization-level enforcement (guardrail do management account quản lý)](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý)

---

## Q mock02-q39
- domain: cost
- task: 3.1
- topic: cost
- services: Step Functions
- tags: orchestration, compliance
- difficulty: medium
- time: 144
- skills: 3.1.s2
- concept: mô hình giá, kiến trúc tối ưu chi phí, AI/ML
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa
- source: practice-exams/mock-02-exam.md#Q39

An insurance company processes 300,000 claims per day with an AWS Step Functions Standard Workflow. Each execution first runs a 12-step validation and enrichment sequence that completes in about 6 seconds in total, then pauses for up to three days until a human adjuster approves or rejects the claim, and finally runs three steps that issue the payment. Every step is idempotent. State-transition charges now dominate the bill. The company must keep the human-approval pause and keep the full execution history of the approval and payment stages for auditors. Which design lowers cost the MOST with the LEAST change?

- A. Convert the entire workflow to an Express Workflow, implement the adjuster approval with a callback task token, and send execution logs to Amazon CloudWatch Logs for the auditors.
- B. Keep the Standard Workflow for the approval pause and payment steps, and move the 12 validation and enrichment steps into an Express Workflow that it invokes synchronously as one task.
- C. Replace the validation and enrichment steps with one AWS Lambda function that runs them in sequence and then polls for the adjuster decision in a loop until the decision arrives.
- D. Keep the Standard Workflow unchanged, and purchase a three-year Compute Savings Plan in the management account with a commitment sized to the current spend on Step Functions state transitions.

**Answer:** B

**Explanation:** Đáp án B — Standard keeps the 3-day callback and audit history while a nested synchronous Express workflow replaces 12 billed transitions with one; Express alone caps at 5 minutes.

**Domain 3 · Task 3.1 · skill 3.1.2** (mô hình giá, kiến trúc tối ưu chi phí, AI/ML)

**Vì sao đúng:** Standard tính tiền theo state transition (khoảng $0,000025 mỗi transition theo trang pricing, xem doc), còn Express tính theo số request + thời lượng × bộ nhớ. Đoạn 12 bước dài vài giây, idempotent là ứng viên lý tưởng cho Express; đoạn chờ 3 ngày + lịch sử audit phải ở Standard (`.waitForTaskToken` không tốn tiền khi chờ). Mẫu 'Standard làm orchestrator ngoài, gọi Express cho cụm bước ngắn' biến 12 transition thành 1 transition ở workflow ngoài (gọi đồng bộ qua `StartSyncExecution`, ngữ nghĩa at-most-once nên cần idempotent, đề đã cho điều đó).

**Vì sao các phương án còn lại sai:**
- **A** — Express chỉ chạy tối đa 5 phút nên không thể giữ pause tới 3 ngày; lịch sử thực thi Express cũng chỉ qua CloudWatch Logs, không đáp ứng yêu cầu audit từng bước như Standard.
- **C** — Lambda polling trả tiền cho từng ms chờ và bị giới hạn thời gian chạy (tối đa 30 phút theo doc hiện hành), không thể chờ 3 ngày; đây cũng là anti-pattern 'chờ trong Lambda' thay vì callback.
- **D** — Savings Plans (Compute) áp cho EC2, Fargate và Lambda, không áp cho phí state transition của Step Functions.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 2.2 Step Functions: Standard vs Express (giá và ngữ nghĩa)](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa)

---

## Q mock02-q40
- domain: cost
- task: 3.1
- topic: cost
- services: SageMaker, SNS, EC2, S3
- difficulty: medium
- time: 144
- skills: 3.1.s4
- concept: mô hình giá, kiến trúc tối ưu chi phí, AI/ML
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai
- source: practice-exams/mock-02-exam.md#Q40

A company hosts a document-extraction model behind a custom HTTP API on a group of Amazon EC2 GPU instances that run 24 hours a day. About 150 scanned document bundles are uploaded per hour during business hours and almost none overnight. Each request references a 80–300 MB payload in Amazon S3 and takes 2 to 5 minutes to process. Users must receive the result within about 10 minutes and are notified by email when it is ready. The instances are idle roughly 16 hours a day and cost must be reduced. Which change reduces cost the MOST while meeting the requirements?

- A. Keep the model on the EC2 GPU instances, and purchase a three-year Compute Savings Plan with a commitment sized to the current number of instance hours.
- B. Move the model to a SageMaker AI Serverless Inference endpoint with the maximum memory configuration, and set a maximum concurrency that covers the business-hours peak.
- C. Deploy the model to a SageMaker AI asynchronous inference endpoint that scales to zero instances when the backlog is empty, and send completion notifications through Amazon SNS.
- D. Replace the instances with a SageMaker AI batch transform job that an Amazon EventBridge Scheduler schedule starts once per hour to process all bundles uploaded in the previous hour.

**Answer:** C

**Explanation:** Đáp án C — Asynchronous inference accepts large payloads with minutes of processing and can scale to zero when idle; serverless has 4 MB/60 s limits and hourly batches miss the 10-minute target.

**Domain 3 · Task 3.1 · skill 3.1.4** (mô hình giá, kiến trúc tối ưu chi phí, AI/ML)

**Vì sao đúng:** Async inference đặt request vào hàng đợi, nhận payload lớn (S3, tới cỡ GB) và thời gian xử lý tới cỡ giờ, có thể **scale về 0 instance** khi không có backlog nên hết trả tiền GPU lúc rảnh; thông báo kết quả qua SNS. Lần yêu cầu đầu sau khi scale từ 0 có độ trễ khởi động vài phút, vẫn nằm trong ngưỡng 10 phút của đề.

**Vì sao các phương án còn lại sai:**
- **A** — Compute Savings Plan chỉ giảm đơn giá giờ, vẫn trả 24/7 cho các instance GPU nên tiền lúc rảnh còn nguyên; kém hơn việc đưa số instance về 0.
- **B** — Serverless Inference giới hạn payload khoảng 4 MB và timeout 60 giây và không có GPU, không hợp tài liệu 80–300 MB xử lý nhiều phút.
- **D** — Batch Transform chạy theo job (không giữ endpoint) nhưng chờ gom theo giờ khiến một số kết quả trễ hơn 60 phút, vi phạm yêu cầu 10 phút.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 4.3 SageMaker AI](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai)

---

## Q mock02-q41
- domain: cost
- task: 3.2
- topic: cost
- services: EKS, MSK, Cost Explorer
- difficulty: medium
- time: 144
- skills: 3.2.s2
- concept: chi phí truyền dữ liệu và mạng
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#25-az-aware-architecture-giảm-inter-az
- source: practice-exams/mock-02-exam.md#Q41

A company runs 90 microservices on Amazon EKS across three Availability Zones in one Region. The services consume events from an Amazon MSK cluster that has brokers in three AZs and a replication factor of 3, and they call each other synchronously through Kubernetes Services. Cost Explorer shows that the DataTransfer-Regional-Bytes usage type is the fastest-growing line item. The platform must continue to tolerate the loss of one AZ, and consumer ordering semantics must not change. Which approach reduces cost with the LEAST impact on availability?

- A. Set client.rack on the consumers and a rack-aware replica selector on the brokers for follower fetching, and enable topology-aware routing on the chattiest Kubernetes Services.
- B. Use node affinity to schedule all consumer pods and the chattiest services into a single Availability Zone, while keeping the MSK brokers and the topic replicas spread across three AZs.
- C. Have consumers connect to the MSK brokers through AWS PrivateLink interface endpoints in each AZ, because endpoints have no hourly charge and no data processing charge.
- D. Reduce the replication factor of the MSK topics from 3 to 1 and set min.insync.replicas to 1, so that data is no longer copied between brokers in different Availability Zones.

**Answer:** A

**Explanation:** Đáp án A — Follower fetching and same-zone routing keep read and service-to-service traffic inside one AZ without giving up multi-AZ placement.

**Domain 3 · Task 3.2 · skill 3.2.2** (chi phí truyền dữ liệu và mạng)

**Vì sao đúng:** Chi phí inter-AZ ($0,01/GB mỗi chiều) chủ yếu đến từ consumer đọc từ leader ở AZ khác và pod gọi pod ở AZ khác. Follower fetching (KIP-392, `client.rack` + `RackAwareReplicaSelector`) cho consumer đọc từ replica cùng AZ; topology-aware routing/`PreferClose` ưu tiên endpoint cùng AZ. Cả hai giữ nguyên triển khai đa AZ (vẫn chịu mất một AZ) và ngữ nghĩa ordering theo partition.

**Vì sao các phương án còn lại sai:**
- **B** — Dồn compute vào một AZ phá yêu cầu chịu mất một AZ, và consumer vẫn đọc từ leader nằm ở AZ khác nên không hết phí inter-AZ.
- **C** — Interface endpoint của PrivateLink không miễn phí: có phí giờ theo từng AZ và phí xử lý dữ liệu theo GB (khoảng $0,01/GB). Từ 04/2022 AWS bỏ phí inter-AZ cho lưu lượng qua interface endpoint, nhưng hai loại phí trên vẫn còn, và cách này không giảm traffic giữa các microservice.
- **D** — Replication factor 1 làm mất độ bền và khả năng chịu mất AZ (yêu cầu bắt buộc); đồng thời consumer vẫn có thể đọc chéo AZ.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 2.5 AZ-aware architecture (giảm inter-AZ)](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#25-az-aware-architecture-giảm-inter-az)

---

## Q mock02-q42
- domain: cost
- task: 3.2
- topic: cost
- services: Transit Gateway, VPC, NAT Gateway, S3, DynamoDB
- tags: subnets, high-availability
- difficulty: hard
- time: 144
- skills: 3.2.s2
- concept: chi phí truyền dữ liệu và mạng
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#43-privatelink-và-tập-trung-endpoint
- source: practice-exams/mock-02-exam.md#Q42

A company operates 45 VPCs in us-east-1. Each VPC has three NAT gateways (one per AZ) serving its private subnets. Forty of the VPCs send less than 100 GB per month to the internet. Five data-processing VPCs pull about 80 TB per month from Amazon S3 and Amazon DynamoDB through their NAT gateways. NAT gateway charges are the largest networking cost. All VPCs are already attached to an AWS Transit Gateway. The company must keep egress highly available across three AZs and wants centralized egress filtering. Which TWO actions reduce cost the MOST? (Choose TWO.)

- A. Route the internet-bound traffic of the 40 low-volume VPCs through the Transit Gateway to a central egress VPC with one NAT gateway per AZ, and delete the NAT gateways in those VPCs.
- B. Create a full mesh of VPC peering connections between every VPC and the egress VPC so that spoke VPCs can use the egress VPC's NAT gateways without Transit Gateway data processing charges.
- C. Send the S3 and DynamoDB traffic of the five data-processing VPCs to the central egress VPC as well, so that a single set of NAT gateways handles all traffic.
- D. Add gateway VPC endpoints for Amazon S3 and Amazon DynamoDB to the five data-processing VPCs, and associate them with the route tables of the private subnets.
- E. Replace the NAT gateways in the five data-processing VPCs with a single large NAT instance in one AZ to avoid the hourly NAT gateway charges.

**Answer:** A, D

**Explanation:** Đáp án A, D — Centralizing low-volume egress removes ~120 NAT gateways' hourly cost, and free gateway endpoints take the 80 TB of S3/DynamoDB traffic off NAT processing charges.

**Domain 3 · Task 3.2 · skill 3.2.2** (chi phí truyền dữ liệu và mạng)

**Vì sao đúng:** (A) 40 VPC × 3 NAT = 120 NAT gateway phải trả phí giờ dù ít traffic; gom về VPC egress qua TGW còn 3 NAT, chỉ thêm $0,02/GB TGW trên lượng nhỏ, vẫn đa AZ và có chỗ đặt inspection. (D) Gateway endpoint cho S3/DynamoDB miễn phí, đưa 80 TB/tháng ra khỏi phí xử lý NAT ($0,045/GB trong ví dụ của doc, khoảng $3.600/tháng) mà không tốn TGW.

**Vì sao các phương án còn lại sai:**
- **B** — VPC peering không hỗ trợ edge-to-edge routing: spoke không thể dùng NAT gateway nằm trong VPC được peer, nên thiết kế không hoạt động.
- **C** — Đưa 80 TB qua TGW và NAT trung tâm cộng dồn $0,02/GB TGW với $0,045/GB NAT, đắt hơn cả hiện trạng; đây chính là lưu lượng nên bỏ qua bằng gateway endpoint.
- **E** — NAT instance một AZ phá yêu cầu HA ba AZ, tăng vận hành, và lưu lượng lớn vẫn bị NAT xử lý trong khi gateway endpoint miễn phí hơn.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 4.3 PrivateLink và tập trung endpoint](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#43-privatelink-và-tập-trung-endpoint)

---

## Q mock02-q43
- domain: cost
- task: 3.2
- topic: cost
- services: NLB, PrivateLink, VPC, Transit Gateway
- difficulty: medium
- time: 144
- skills: 3.2.s4
- concept: chi phí truyền dữ liệu và mạng
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#42-so-sánh-các-cách-nối-vpc
- source: practice-exams/mock-02-exam.md#Q43

A company's shared-services VPC (10.0.0.0/16) hosts an internal REST API behind a Network Load Balancer. Twelve consumer VPCs in 12 AWS accounts in the same Region call only this API, about 1 TB per month in total. Four consumer VPCs use overlapping CIDR ranges, including 10.0.0.0/16, and cannot be renumbered. Today each consumer VPC has its own Transit Gateway attachment that is used only for this API. The company wants the lowest-cost design that works with overlapping CIDRs and does not expose the API to the internet. Which solution should the solutions architect recommend?

- A. Replace the Transit Gateway attachments with VPC peering connections between the shared-services VPC and each consumer VPC, and add more specific routes for the overlapping ranges.
- B. Keep the Transit Gateway and add a private NAT gateway in each overlapping consumer VPC to translate addresses before traffic reaches the shared-services VPC.
- C. Publish the API through an internet-facing Network Load Balancer and restrict access with security groups that allow only the Elastic IP addresses of the consumers' NAT gateways.
- D. Expose the Network Load Balancer as an AWS PrivateLink endpoint service, create an interface endpoint in two AZs of each consumer VPC, and remove the Transit Gateway attachments.

**Answer:** D

**Explanation:** Đáp án D — PrivateLink works with overlapping CIDRs, is one-directional and private, and costs less than 12 TGW attachments plus data processing for 1 TB per month.

**Domain 3 · Task 3.2 · skill 3.2.4** (chi phí truyền dữ liệu và mạng)

**Vì sao đúng:** PrivateLink không phụ thuộc định tuyến CIDR nên tránh được trùng dải, chỉ mở đúng một dịch vụ (một chiều) và không qua internet. Ước lượng theo giá trong doc: 12 endpoint × 2 AZ × $0,01 × 730 ≈ $175 + $0,01/GB × 1.000 GB ≈ $10, so với 12 attachment TGW × $0,05 × 730 ≈ $438 + $0,02/GB ≈ $20 (kiểm tra lại theo Region). Đủ rẻ hơn và đơn giản hơn.

**Vì sao các phương án còn lại sai:**
- **A** — VPC peering không thể tạo giữa các VPC có CIDR trùng nhau (kể cả route cụ thể hơn cũng không cứu được).
- **B** — Private NAT gateway có thể xử lý trùng CIDR nhưng thêm phí giờ + $/GB cho mỗi NAT và vẫn giữ attachment TGW: đắt và phức tạp hơn PrivateLink.
- **C** — Phơi API ra internet vi phạm yêu cầu, và traffic đi qua NAT gateway của consumer còn phát sinh phí xử lý NAT cùng data transfer.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 4.2 So sánh các cách nối VPC](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#42-so-sánh-các-cách-nối-vpc)

---

## Q mock02-q44
- domain: cost
- task: 3.3
- topic: cost
- services: Cost and Usage Report, S3, Athena
- tags: savings-plans
- difficulty: medium
- time: 144
- skills: 3.3.s2
- concept: phân bổ chi phí
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ
- source: practice-exams/mock-02-exam.md#Q44

A company buys a three-year All Upfront Compute Savings Plan in the management account of its AWS Organization, and Savings Plans discount sharing is enabled. Finance charges each business unit (one member account each) monthly for AWS usage. In the month of purchase, the management account's cost shows a spike equal to the full upfront amount, while in later months the business units that benefit from the plan show lower costs with no plan fee attributed to them. Finance needs a monthly report in which each account's cost includes its share of the Savings Plan fee spread over the term, and wants analysts to query it with SQL by account and cost category. What should the solutions architect do?

- A. Create a CUR 2.0 data export to Amazon S3 in the management account, and have analysts use Amazon Athena to query the Savings Plans effective cost columns by account and cost category.
- B. Keep the unblended cost view in AWS Cost Explorer, and have finance manually reallocate the upfront payment to the business units each month by using a spreadsheet of their usage.
- C. Create a CUR 2.0 data export in the management account, and have analysts use Amazon Athena to query the blended cost columns, which average Reserved Instance and On-Demand rates across accounts.
- D. Turn off Savings Plans discount sharing in the billing preferences of the management account, so that each account's cost in the monthly report includes its own plan fees.

**Answer:** A

**Explanation:** Đáp án A — The Savings Plans effective cost in CUR 2.0 allocates upfront and recurring commitment to covered usage and attributes the benefit to the accounts that use it.

**Domain 3 · Task 3.3 · skill 3.3.2** (phân bổ chi phí)

**Vì sao đúng:** Unblended cost phản ánh tiền ở thời điểm thanh toán nên khoản trả trước dồn vào account mua. Amortized cost phân bổ phí SP/RI theo kỳ hạn và gắn cho account dùng. Trong CUR 2.0, cột tương ứng là `savings_plan_savings_plan_effective_cost` (phần cam kết, gồm trả trước và định kỳ, phân cho từng dòng usage), không có cột nào tên "amortized cost"; CUR 2.0 (Data Exports) từ management account + Athena cho truy vấn SQL theo account và cost category. Dùng cột net (`savings_plan_net_savings_plan_effective_cost`) nếu có giảm giá riêng.

**Vì sao các phương án còn lại sai:**
- **B** — Unblended vẫn dồn phí trả trước vào tháng mua; tự phân bổ bằng bảng tính là thủ công, dễ sai và không truy vấn SQL được.
- **C** — Blended cost tính giá trung bình cho RI/On-Demand giữa các account, không trải đều phí Savings Plans theo kỳ hạn và không phải khuyến nghị cho chargeback.
- **D** — Tắt sharing khiến các BU không được hưởng lợi từ plan mua ở management account (plan chỉ giảm usage của account mua) nên làm tăng chi phí, không giải quyết cách báo cáo.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 2.1 Chọn công cụ](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ)

---

## Q mock02-q45
- domain: cost
- task: 3.3
- topic: cost
- services: ECS, Cost and Usage Report, EC2 Auto Scaling, EC2
- tags: tagging
- difficulty: medium
- time: 144
- skills: 3.3.s4
- concept: phân bổ chi phí
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#42-split-cost-allocation-data-theo-docs
- source: practice-exams/mock-02-exam.md#Q45

Six product teams run containerized services on one shared Amazon ECS cluster backed by an Auto Scaling group of EC2 container instances that are bin-packed to keep utilization high. The monthly bill shows only EC2 instance costs, which finance cannot attribute to teams. Each ECS service already carries a Team tag. Finance wants monthly showback of compute cost per team based on the CPU and memory that each team's tasks actually consume, reported in the Cost and Usage Report so that analysts can query it, while keeping the shared cluster. What should the solutions architect do?

- A. Add a Team tag to the EC2 instances through the launch template of the Auto Scaling group, activate it as a cost allocation tag, and query the EC2 cost by tag in a CUR 2.0 export.
- B. Create one ECS cluster and one Auto Scaling group per team, tag the instances of each group with the team name, and query the EC2 cost by tag in a CUR 2.0 export.
- C. Enable split cost allocation data for Amazon ECS, include it in a CUR 2.0 export, and activate the Team tag, propagated from the services to their tasks, as a cost allocation tag.
- D. Create a Cost Category with one value per team, and add a split charge rule that distributes the total EC2 cost of the shared cluster evenly across the six teams.

**Answer:** C

**Explanation:** Đáp án C — Split cost allocation data for ECS divides instance cost per task by consumed CPU and memory so tags on services can drive showback on a shared cluster.

**Domain 3 · Task 3.3 · skill 3.3.4** (phân bổ chi phí)

**Vì sao đúng:** Instance dùng chung bởi nhiều team nên tag EC2 không chia được. Split cost allocation data cho ECS tính chi phí khấu hao instance cho từng task theo CPU/bộ nhớ tiêu thụ và đưa vào CUR (cần bật ở Cost Management preferences và CUR có split data + resource ID; dữ liệu này **không hiển thị trong Cost Explorer**); tag của service/task (hoặc tag do ECS quản lý) được kích hoạt làm cost allocation tag để gom theo team.

**Vì sao các phương án còn lại sai:**
- **A** — Mỗi instance chạy task của nhiều team nên một tag Team trên instance không phản ánh mức dùng thực; chỉ cho một giá trị mỗi instance.
- **B** — Tách cluster theo team làm mất lợi ích bin-packing (utilization thấp, chi phí tăng) và mâu thuẫn yêu cầu giữ cluster dùng chung.
- **D** — Split charge của Cost Categories chia theo tỉ lệ cố định/đều/theo chi tiêu, không dựa trên CPU và bộ nhớ thực tế của task nên sai mục tiêu showback.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 4.2 Split cost allocation data (theo docs)](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#42-split-cost-allocation-data-theo-docs)

---

## Q mock02-q46
- domain: cost
- task: 3.3
- topic: cost
- services: S3, Athena, Bedrock, Cost Explorer
- tags: tagging
- difficulty: hard
- time: 144
- skills: 3.3.s4
- concept: phân bổ chi phí
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#43-chi-phí-amazon-bedrockgenai-showback-theo-token
- source: practice-exams/mock-02-exam.md#Q46

Three product teams call the same Anthropic foundation model on Amazon Bedrock from a single AWS account by using on-demand inference. Finance wants (1) billed dollars per team in AWS Cost Explorer each month, and (2) token consumption per product feature (a feature is a team-defined label such as summarize-ticket) at prompt granularity for showback analysis. Which TWO actions meet both requirements? (Choose TWO.)

- A. Add a Team tag to the foundation model that the three teams share, activate the tag as a cost allocation tag, and group the Amazon Bedrock charges by that tag in AWS Cost Explorer.
- B. Create an application inference profile with a Team tag for each team, activate the tag as a cost allocation tag, and have each team invoke the model through its own profile.
- C. Create a Cost Category rule that groups the Amazon Bedrock charges by the model and provider product attributes, and use the category as a filter in AWS Cost Explorer.
- D. Use the Amazon CloudWatch token metrics in the AWS/Bedrock namespace for the shared ModelId dimension to calculate each team's share of the monthly Bedrock bill.
- E. Enable model invocation logging to Amazon S3, include the feature label in the requestMetadata of every request, and query token counts by metadata with Amazon Athena.

**Answer:** B, E

**Explanation:** Đáp án B, E — Tagged application inference profiles give per-team billed dollars; invocation logs with request metadata give token counts per feature, which the bill does not provide.

**Domain 3 · Task 3.3 · skill 3.3.4** (phân bổ chi phí)

**Vì sao đúng:** (B) Application inference profile gắn tag, kích hoạt làm cost allocation tag → chi phí đô la theo team trong Cost Explorer/CUR. (E) Hoá đơn không có số token theo từng prompt: cần model invocation logs (S3/CloudWatch Logs) kèm `requestMetadata` rồi truy vấn bằng Athena để có token theo feature và tự quy đổi ra tiền.

**Vì sao các phương án còn lại sai:**
- **A** — Không gắn tag cost allocation lên foundation model dùng chung; nó không tách được team (muốn tách phải dùng application inference profile hoặc principal attribution).
- **C** — Cost Categories theo product attribute nhóm theo model/provider, không theo team (cả ba team cùng một model).
- **D** — Metric theo ModelId của model dùng chung gộp cả ba team, không cho phần của từng team và cũng không phải đô la hoá đơn.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 4.3 Chi phí Amazon Bedrock/GenAI (showback theo token)](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#43-chi-phí-amazon-bedrockgenai-showback-theo-token)

---

## Q mock02-q47
- domain: cost
- task: 3.4
- topic: cost
- services: EC2
- tags: ebs-volume-types
- difficulty: medium
- time: 144
- skills: 3.4.s2
- concept: chi phí lưu trữ và database
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành
- source: practice-exams/mock-02-exam.md#Q47

A company runs a log-analytics cluster on 12 Amazon EC2 instances. Each instance has a 10 TiB data volume (gp3 with throughput raised to 500 MiB/s) that serves large sequential reads and writes with 1 MiB I/O size and sustains about 300 MiB/s. Latency is not critical, IOPS demand is minimal, and the root volumes are separate. Storage is the main cost driver. Which change lowers cost the MOST while still meeting the throughput requirement?

- A. Replace the data volumes with 10 TiB sc1 (Cold HDD) volumes at the lowest price per GB.
- B. Replace the data volumes with 10 TiB st1 (Throughput Optimized HDD) volumes.
- C. Replace the data volumes with io2 Block Express volumes and provision only the IOPS needed.
- D. Keep the gp3 volumes and purchase a Compute Savings Plan to discount the EBS charges.

**Answer:** B

**Explanation:** Đáp án B — st1 is the lowest-cost HDD tier whose baseline (40 MiB/s per TiB, 400 MiB/s at 10 TiB) covers 300 MiB/s sequential throughput; sc1 baseline is too low.

**Domain 3 · Task 3.4 · skill 3.4.2** (chi phí lưu trữ và database)

**Vì sao đúng:** Workload tuần tự I/O lớn, không cần IOPS/độ trễ thấp → HDD. st1 có baseline 40 MiB/s mỗi TiB (volume 10 TiB ≈ 400 MiB/s, tối đa 500 MiB/s) đủ cho 300 MiB/s và rẻ hơn gp3 theo GB (khoảng $0,045 so với $0,08/GB-tháng trong số liệu tham khảo). Chỉ dùng cho volume dữ liệu (st1/sc1 không làm boot volume).

**Vì sao các phương án còn lại sai:**
- **A** — sc1 chỉ có baseline khoảng 12 MiB/s mỗi TiB (≈120 MiB/s ở 10 TiB, trần 250 MiB/s) nên không duy trì được 300 MiB/s.
- **C** — io2 Block Express là loại SSD đắt nhất, dành cho độ trễ dưới mili-giây/IOPS cao/độ bền 99,999% — những thứ workload này không cần.
- **D** — Savings Plans không áp dụng cho EBS; không giảm được phí lưu trữ.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 2.1 Các loại volume (theo docs EBS hiện hành)](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành)

---

## Q mock02-q48
- domain: cost
- task: 3.4
- topic: cost
- services: EBS, AWS Backup
- tags: compliance
- difficulty: medium
- time: 144
- skills: 3.4.s4
- concept: chi phí lưu trữ và database
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup
- source: practice-exams/mock-02-exam.md#Q48

A company protects 300 Amazon EBS volumes (about 1 TB each, roughly 4% daily change) with one AWS Backup rule that creates a daily recovery point and keeps every one in warm storage for 400 days. Compliance requires only (a) daily recovery points for the last 35 days and (b) one recovery point per month for 13 months. Backup storage cost is far above forecast. Which backup plan design meets the requirements at the lowest cost?

- A. Use a single daily rule that moves recovery points to cold storage after 7 days and deletes them after 60 days, so that only a few recent points stay in warm storage.
- B. Use a single daily rule that deletes recovery points after 35 days, and turn on continuous backup for the volumes so that point-in-time recovery covers the 13-month requirement.
- C. Keep the single daily rule, but move recovery points to cold storage after 35 days and delete them after 400 days, so that older points are billed at the cold storage price.
- D. Use a daily rule that deletes recovery points after 35 days, and a monthly rule that moves recovery points to cold storage after 30 days and deletes them after 395 days.

**Answer:** D

**Explanation:** Đáp án D — A separate monthly rule keeps only 13 points, cold storage is valid because 395 >= 30 + 90, and daily points expire after 35 days.

**Domain 3 · Task 3.4 · skill 3.4.4** (chi phí lưu trữ và database)

**Vì sao đúng:** Chỉ cần 35 điểm hằng ngày + 13 điểm hằng tháng thay vì ~400 điểm. Rule tháng chuyển cold sau 30 ngày (EBS hỗ trợ cold storage, snapshot archive rẻ hơn tới ~75%) và xoá sau 395 ngày — thoả điều kiện `DeleteAfterDays` ≥ `MoveToColdStorageAfterDays` + 90 (cold tối thiểu 90 ngày).

**Vì sao các phương án còn lại sai:**
- **A** — Xoá sau 60 ngày vi phạm điều kiện 90 ngày tối thiểu trong cold (60 < 7 + 90) và không giữ được điểm tháng trong 13 tháng. Ngoài ra, AWS Backup chỉ chuyển snapshot EBS sang cold khi lịch backup là **hằng tháng hoặc thưa hơn**, nên rule hằng ngày không dùng được.
- **B** — Continuous backup (PITR) không áp dụng cho EBS và tối đa chỉ 35 ngày, không đáp ứng yêu cầu 13 tháng.
- **C** — Rule hằng ngày không đủ điều kiện chuyển snapshot EBS sang cold (chỉ lịch hằng tháng hoặc thưa hơn). Kể cả chuyển được, giữ mọi điểm tới 400 ngày (cold biến snapshot thành full snapshot) vẫn tốn hơn nhiều so với chỉ giữ 13 điểm tháng.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

---

## Q mock02-q49
- domain: cost
- task: 3.4
- topic: cost
- services: AWS Backup, Organizations, EC2, EBS, RDS, Aurora, EFS
- tags: multi-region
- difficulty: hard
- time: 144
- skills: 3.4.s4
- concept: chi phí lưu trữ và database
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup
- source: practice-exams/mock-02-exam.md#Q49

A company uses AWS Backup across 90 accounts in AWS Organizations (20 production accounts in one OU, 70 non-production accounts in another). A single organization backup policy applies to every account: daily backups of EC2/EBS, Amazon RDS, Amazon Aurora and Amazon EFS with 365-day retention, plus a copy action that replicates every recovery point to a vault in a second Region where it inherits the 365-day retention. The disaster recovery plan needs only the most recent 7 days of recovery points in the second Region, and non-production data needs only 14 days of retention. Which TWO changes reduce cost without violating these requirements? (Choose TWO.)

- A. Replace the single policy with one backup policy per OU, with 14-day retention for the non-production accounts and 365-day retention for the production accounts.
- B. Set an explicit lifecycle on the copy action so that recovery points in the second Region are deleted after 7 days instead of inheriting the 365-day retention.
- C. Move the Amazon RDS and Amazon Aurora recovery points to cold storage after 30 days, and delete them after 365 days, to benefit from the lower per-GB price of that tier.
- D. Enable continuous backup for all supported resources and remove the daily rules, because point-in-time recovery can be kept for any retention period.
- E. Convert the destination vaults in the second Region to logically air-gapped vaults, which have a lower per-GB storage price than standard backup vaults.

**Answer:** A, B

**Explanation:** Đáp án A, B — Per-OU policies cut non-production retention to 14 days and the copy action's own lifecycle trims the second Region to 7 days; RDS/Aurora have no cold tier and PITR maxes at 35 days.

**Domain 3 · Task 3.4 · skill 3.4.4** (chi phí lưu trữ và database)

**Vì sao đúng:** (A) Thay policy chung bằng hai backup policy gắn theo OU để có retention khác nhau: giảm 70 account non-prod từ 365 xuống 14 ngày. (Lưu ý: nếu giữ policy chung và chỉ gắn thêm một plan khác tên vào OU, hai plan được gộp và account chạy cả hai.) (B) Copy action có lifecycle riêng, nên bản sao ở Region 2 chỉ giữ 7 ngày thay vì kế thừa 365 ngày: giảm mạnh dung lượng lưu cross-Region.

**Vì sao các phương án còn lại sai:**
- **C** — RDS và Aurora (cluster) không hỗ trợ cold storage trong AWS Backup (cold chỉ cho EBS, EFS, DynamoDB có tính năng nâng cao, v.v.).
- **D** — Continuous backup giữ tối đa 35 ngày nên không thay được retention dài, và có chi phí riêng; không áp dụng cho EFS/EBS theo cách này.
- **E** — Logically air-gapped vault là tính năng bảo mật/cách ly, không phải cách giảm giá lưu trữ mỗi GB.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

---

## Q mock02-q50
- domain: resilient
- task: 4.1
- topic: migration
- services: VPC, Application Migration Service, EC2
- difficulty: medium
- time: 144
- skills: 4.1.s2
- concept: chiến lược migration
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#24-aws-transform-khả-năng-agentic
- source: practice-exams/mock-02-exam.md#Q50

A company must exit two data centers within nine months. It runs about 900 VMware vSphere virtual machines whose connectivity is defined by NSX segments and firewall rules. The team has RVTools inventory exports but no dependency data and no wave plan. The company wants native Amazon EC2 instances rather than a VMware environment on AWS, and wants application grouping, a wave plan, translation of the NSX network configuration into VPC constructs, and replication and cutover with as little manual effort as possible. Which solution should the solutions architect recommend?

- A. Use AWS Transform for VMware to group applications and plan waves, translate an NSX configuration export into VPC constructs, and run the rehost with AWS Transform MGN.
- B. Install the AWS Replication Agent on each virtual machine with AWS Transform MGN alone, and create the VPCs, subnets, and security groups by hand from the NSX configuration.
- C. Deploy Amazon Elastic VMware Service (Amazon EVS) in a VPC, extend the on-premises NSX segments to it with VMware HCX, and move the virtual machines in waves with HCX.
- D. Export each virtual machine as an OVA file to Amazon S3, import it as an AMI by using VM Import/Export, and recreate the subnets and security groups by hand.

**Answer:** A

**Explanation:** Đáp án A — AWS Transform for VMware adds discovery, wave planning and NSX-to-VPC network translation on top of MGN replication, producing native EC2 with minimal manual work.

**Domain 4 · Task 4.1 · skill 4.1.2** (chiến lược migration)

**Vì sao đúng:** Yêu cầu gồm nhiều lớp: nhóm ứng dụng/wave, dịch cấu hình NSX sang VPC và rehost sang EC2 bản địa. AWS Transform for VMware (agentic) làm discovery, planning, chuyển đổi network và điều phối rehost dùng MGN (replication, test, cutover). Lưu ý: chỉ có RVTools thì Transform chỉ sinh cấu hình VPC; cần thêm file export của NSX để sinh security group, và Transform không tạo tài nguyên firewall. Đây là cách ít việc thủ công nhất cho 900 VM.

**Vì sao các phương án còn lại sai:**
- **B** — MGN chỉ lo replication/cutover; không lập wave, không dịch NSX sang VPC, nên phải làm tay phần khó nhất và chậm.
- **C** — Amazon EVS giữ nguyên VMware (vSphere/NSX) trong VPC — dùng để relocate khi muốn giữ công cụ VMware, không tạo EC2 bản địa như yêu cầu.
- **D** — VM Import/Export là sao chép image một lần theo từng VM, không có replication liên tục, cutover ngắn, wave hay dịch network.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 2.4 AWS Transform (khả năng agentic)](D4-resilience-migration/4.1-chien-luoc-migration.md#24-aws-transform-khả-năng-agentic)

---

## Q mock02-q51
- domain: resilient
- task: 4.1
- topic: migration
- services: Amazon MQ, VPC, Direct Connect
- tags: high-availability, multi-az
- difficulty: medium
- time: 144
- skills: 4.1.s4
- concept: chiến lược migration
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414
- source: practice-exams/mock-02-exam.md#Q51

A company runs a RabbitMQ broker on premises that serves 35 internal applications written against AMQP 0-9-1 client libraries. During a phased migration, some applications will move to AWS while others stay on premises for 14 more months, and both groups must keep exchanging messages through the same broker over AWS Direct Connect. The company wants no code changes to the client applications, high availability across Availability Zones, and no operating system patching or broker cluster administration. Which solution meets these requirements?

- A. Replace the broker with Amazon SQS standard queues and Amazon SNS topics reached through interface endpoints over Direct Connect, and update the applications to use the AWS SDK.
- B. Run a RabbitMQ cluster with quorum queues on Amazon EC2 instances in an Auto Scaling group across three Availability Zones, and store the messages on Amazon EBS volumes.
- C. Create an Amazon MQ for RabbitMQ multi-AZ cluster deployment in a VPC that is reachable over Direct Connect, and point the applications to the new broker endpoint.
- D. Create an Amazon MSK cluster across three Availability Zones, and rewrite the applications to produce and consume Apache Kafka topics over Direct Connect.

**Answer:** C

**Explanation:** Đáp án C — Amazon MQ for RabbitMQ keeps the AMQP protocol and is managed (patching, cluster HA), so the clients only change endpoints.

**Domain 4 · Task 4.1 · skill 4.1.4** (chiến lược migration)

**Vì sao đúng:** Replatform nhấn mạnh 'giữ code, giảm vận hành'. Amazon MQ for RabbitMQ là broker managed giữ nguyên giao thức AMQP 0-9-1 (client chỉ đổi endpoint), có triển khai cluster đa AZ, AWS lo patch và vận hành; truy cập từ on-premises qua Direct Connect trong giai đoạn chuyển đổi.

**Vì sao các phương án còn lại sai:**
- **A** — SQS/SNS dùng API và ngữ nghĩa khác (không phải AMQP), buộc sửa 35 ứng dụng.
- **B** — Tự chạy RabbitMQ trên EC2 giữ được giao thức nhưng phải tự patch OS, cấu hình cluster, failover — trái yêu cầu không quản trị.
- **D** — Kafka là giao thức và mô hình khác (log phân vùng), phải viết lại producer/consumer.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 4. Replatform với dịch vụ managed (skill 4.1.4)](D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414)

---

## Q mock02-q52
- domain: resilient
- task: 4.1
- topic: migration
- services: ECS, Fargate, EC2
- difficulty: medium
- time: 144
- skills: 4.1.s6
- concept: chiến lược migration
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#62-ứng-dụng-net-và-windows
- source: practice-exams/mock-02-exam.md#Q52

A company has 120 ASP.NET MVC applications built on .NET Framework 4.8 that run on Windows Server Amazon EC2 instances after an earlier rehost. Windows licensing and patching effort are now the largest costs of these workloads. The source code is in Git repositories. The company wants to run the applications as Linux containers on AWS Fargate (Graviton is acceptable), remove the Windows licenses, and keep manual porting work as small as possible. Which approach should the solutions architect take?

- A. Rehost the instances again by using AWS Transform MGN onto larger Windows Server instance types with License Included, and patch them with Systems Manager Patch Manager.
- B. Use AWS Transform for .NET to port the repositories to cross-platform .NET, build Linux container images, and deploy them to Amazon ECS on AWS Fargate.
- C. Deploy the existing .NET Framework applications to the Windows Server platform of AWS Elastic Beanstalk, and use managed platform updates to reduce the patching effort.
- D. Rewrite each application as AWS Lambda functions in Node.js behind Amazon API Gateway, and retire the Windows servers after each rewrite is complete.

**Answer:** B

**Explanation:** Đáp án B — AWS Transform for .NET ports .NET Framework code to cross-platform .NET that runs on Linux, removing Windows licenses with automated porting.

**Domain 4 · Task 4.1 · skill 4.1.6** (chiến lược migration)

**Vì sao đúng:** Bỏ license Windows đòi hỏi ứng dụng chạy được trên Linux → phải chuyển .NET Framework sang .NET đa nền tảng. AWS Transform for .NET tự động phân tích và chuyển mã từ repo (modernize, không chỉ rehost), sau đó đóng container chạy Fargate (kể cả Graviton). Công sức porting thủ công nhỏ nhất.

**Vì sao các phương án còn lại sai:**
- **A** — Rehost lần nữa vẫn giữ Windows và License Included, tăng chi phí thay vì giảm.
- **C** — Elastic Beanstalk Windows vẫn chạy trên Windows Server (vẫn tốn license) và không đạt mục tiêu Linux container.
- **D** — Viết lại thủ công 120 ứng dụng sang ngôn ngữ khác là refactor lớn, rủi ro và chậm, trong khi có công cụ chuyển đổi tự động.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 6.2 Ứng dụng .NET và Windows](D4-resilience-migration/4.1-chien-luoc-migration.md#62-ứng-dụng-net-và-windows)

---

## Q mock02-q53
- domain: resilient
- task: 4.1
- topic: migration
- services: Direct Connect, Systems Manager, EC2, Application Migration Service, VPC
- tags: subnets
- difficulty: hard
- time: 144
- skills: 4.1.s2
- concept: chiến lược migration
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi
- source: practice-exams/mock-02-exam.md#Q53

A company will rehost 150 Windows and Linux servers from a colocation facility to Amazon EC2 by using AWS Transform MGN. Security policy prohibits replication traffic from crossing the public internet, and the colocation facility is connected to the VPC by AWS Direct Connect with a private virtual interface. After each server launches, the operations team requires that the AWS Systems Manager Agent be installed and a custom Systems Manager document run automatically, with no manual login. Which TWO actions meet these requirements? (Choose TWO.)

- A. In the replication settings template, turn on private IP data routing, and choose a staging area subnet that the source servers can reach over the Direct Connect connection.
- B. In the launch settings, configure post-launch actions that install the SSM Agent and run the custom Systems Manager document after the instances launch.
- C. Deploy the MGN vCenter Client in the colocation facility, and use agentless snapshot-based replication for the servers that run as VMware virtual machines.
- D. After cutover, do not finalize the cutover, so that the staging volumes and replication servers in the staging area subnet keep running as a rollback copy of the migrated servers.
- E. Export each server as an OVA image to Amazon S3 over the private connection, import it by using VM Import/Export, and launch EC2 instances from the resulting AMIs.

**Answer:** A, B

**Explanation:** Đáp án A, B — Private IP data routing keeps replication on Direct Connect, and post-launch actions automate SSM agent installation and documents; agentless is end-of-support and finalize stops billing resources.

**Domain 4 · Task 4.1 · skill 4.1.2** (chiến lược migration)

**Vì sao đúng:** (A) MGN cho phép đặt staging subnet và bật data routing bằng private IP để luồng replication (TCP 1500) đi qua Direct Connect/VPN thay vì internet. (B) Post-launch template/actions (qua Systems Manager) tự cài SSM agent và chạy document sau khi test/cutover instance khởi chạy.

**Vì sao các phương án còn lại sai:**
- **C** — Agentless replication (snapshot qua MGN vCenter Client) sẽ hết hỗ trợ vào 15/12/2027 và không còn dùng cho triển khai mới; cách chuẩn là agent-based.
- **D** — Finalize cutover là bước dừng replication và xoá tài nguyên staging; để nguyên sẽ phát sinh chi phí EC2/EBS liên tục và không phải cơ chế rollback của MGN.
- **E** — VM Import/Export là image một lần, không replication liên tục, không có cutover ngắn, không tự động hoá post-launch; cũng không phải dịch vụ rehost cho Windows/Linux vật lý hàng loạt.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 2.3 Điểm cần nhớ cho đề thi](D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi)

---

## Q mock02-q54
- domain: resilient
- task: 4.2
- topic: resilience
- services: Elastic Disaster Recovery
- tags: pitr, snapshots
- difficulty: medium
- time: 144
- skills: 4.2.s2
- concept: disaster recovery
- refs: D4-resilience-migration/4.2-disaster-recovery.md#22-kiến-trúc
- source: practice-exams/mock-02-exam.md#Q54

A company replicates 30 Windows and Linux application servers from us-east-1 to us-west-2 by using AWS Elastic Disaster Recovery with the default point-in-time (PIT) retention policy. Ransomware began encrypting data on the source servers at about 02:00. The security team detected it at 05:00 and confirmed that the servers were healthy until 01:30. The us-east-1 Region is then declared unusable for the application, and the company must recover in us-west-2 with data from before the encryption. Which recovery action should the company take?

- A. Launch recovery instances from the latest replicated state and then use AWS Backup to restore the files from the previous day.
- B. Edit the PIT policy to keep 10-minute snapshots for seven days, and then launch the recovery instances from the 01:30 snapshot.
- C. Start failback to the original source servers in us-east-1, whose disks still contain the unencrypted data from before 02:00.
- D. Launch recovery instances in us-west-2 from a point-in-time snapshot taken before the encryption began, such as the 01:00 point.

**Answer:** D

**Explanation:** Đáp án D — Elastic Disaster Recovery can launch from an earlier PIT snapshot; the default policy retains hourly points for 24 hours, while the latest state already contains replicated encrypted blocks.

**Domain 4 · Task 4.2 · skill 4.2.2** (disaster recovery)

**Vì sao đúng:** Replication liên tục sao chép cả khối đã bị mã hoá, nên trạng thái mới nhất không dùng được. DRS giữ PIT snapshot: mỗi 10 phút trong 60 phút gần nhất, mỗi giờ trong 24 giờ gần nhất (cố định) và theo ngày (mặc định 7 ngày). Lúc 05:00, điểm 01:00 còn nằm trong cửa sổ 24 giờ nên launch recovery instance từ điểm đó.

**Vì sao các phương án còn lại sai:**
- **A** — Trạng thái mới nhất đã chứa dữ liệu mã hoá; dùng AWS Backup khôi phục từng file chậm và làm lỡ RTO, trong khi PIT recovery có sẵn.
- **B** — Hai rule 10 phút và theo giờ là cố định; chỉ rule theo ngày chỉnh được (1–365 ngày), và đổi chính sách không tạo lại snapshot cho khoảng thời gian đã qua.
- **C** — Failback đưa dữ liệu về nguồn; ổ đĩa nguồn ở us-east-1 đã bị mã hoá và Region được coi là không dùng được, nên không phải cách khôi phục dữ liệu sạch.

**Đọc thêm:** [4.2-disaster-recovery.md — 2.2 Kiến trúc](D4-resilience-migration/4.2-disaster-recovery.md#22-kiến-trúc)

---

## Q mock02-q55
- domain: resilient
- task: 4.2
- topic: resilience
- services: Aurora, EKS, Route 53, CloudWatch, DynamoDB
- tags: aurora-global-database, dynamodb-global-tables, compliance
- difficulty: medium
- time: 144
- skills: 4.2.s4
- concept: disaster recovery
- refs: D4-resilience-migration/4.2-disaster-recovery.md#45-arc-region-switch
- source: practice-exams/mock-02-exam.md#Q55

A company runs an active/passive application in us-east-1 and us-west-2 across three AWS accounts. It uses an Amazon Aurora Global Database, a DynamoDB global table, Amazon EKS clusters whose pods must be scaled up in the standby Region, and Application Load Balancers with Route 53 failover records. Failover today is a 60-step manual runbook that takes 90 minutes. The company wants a tested failover and failback plan made of ordered steps with sequential and parallel blocks, started manually or automatically by a CloudWatch alarm, able to run without depending on the impaired Region, and producing an execution report for auditors. Which solution meets these requirements?

- A. Create an Amazon Application Recovery Controller (ARC) Region switch plan with execution blocks for Aurora, EKS scaling, and Route 53, started manually or by a CloudWatch alarm.
- B. Associate Route 53 health checks with the failover records of the ALBs in both Regions, use a 10-second request interval, and rely on DNS failover to move the application.
- C. Put AWS Global Accelerator in front of the ALBs in both Regions, and set the traffic dial of the us-east-1 endpoint group to zero when the CloudWatch alarm reports a failure.
- D. Build an AWS Step Functions state machine in us-east-1 that runs the 60 steps in sequential and parallel branches and is started by an EventBridge rule on the CloudWatch alarm.

**Answer:** A

**Explanation:** Đáp án A — ARC Region switch orchestrates multi-service, multi-account Region failover and failback with parallel/sequential blocks, alarm triggers and reports, running from data planes in each Region.

**Domain 4 · Task 4.2 · skill 4.2.4** (disaster recovery)

**Vì sao đúng:** Region switch cho phép thiết kế plan (workflow → step → execution block, tuần tự/song song), kích hoạt thủ công hoặc bằng CloudWatch alarm, đa tài khoản, active/passive cho cả failover lẫn failback, plan chạy qua data plane ở mỗi Region nên không phụ thuộc Region đang lỗi, có dashboard và báo cáo thực thi. Block EKS scale pod và dựa vào node auto-scaler của bạn để thêm node. Alarm kích hoạt nên đặt ở Region khác với Region bị ngừng.

**Vì sao các phương án còn lại sai:**
- **B** — Route 53 chỉ chuyển DNS; không promote Aurora, không scale EKS, không có plan/báo cáo, và phụ thuộc TTL.
- **C** — Global Accelerator chỉ điều hướng traffic (traffic dial); các tác vụ dữ liệu và scale vẫn phải làm tay.
- **D** — State machine đặt ở Region đang lỗi có thể không chạy được đúng lúc cần, và phải tự dựng toàn bộ logic/báo cáo.

**Đọc thêm:** [4.2-disaster-recovery.md — 4.5 ARC Region switch](D4-resilience-migration/4.2-disaster-recovery.md#45-arc-region-switch)

---

## Q mock02-q56
- domain: resilient
- task: 4.2
- topic: resilience
- services: EKS, ACM, ALB, IAM, DynamoDB, Secrets Manager, Aurora
- tags: rto-rpo, iam-roles, dynamodb-global-tables, tls-termination, aurora-global-database, federation
- difficulty: hard
- time: 144
- skills: 4.2.s6
- concept: disaster recovery
- refs: D4-resilience-migration/4.2-disaster-recovery.md#63-các-yếu-tố-cần-đồng-bộ-giữa-cluster
- source: practice-exams/mock-02-exam.md#Q56

A company runs an Amazon EKS cluster in us-east-1 and builds a second EKS cluster in us-west-2 for active/passive disaster recovery with a 15-minute RTO. Application pods use IAM roles through EKS Pod Identity to reach Amazon DynamoDB global tables and AWS Secrets Manager, and the application is exposed over HTTPS through Application Load Balancers whose listeners use AWS Certificate Manager certificates. Manifests are deployed to both clusters by GitOps. The pods are stateless, and data is in Aurora Global Database. In a DR test, the pods in us-west-2 start but receive AccessDenied on AWS API calls, and the ALB listener creation fails because the certificate cannot be found. Which TWO actions fix these problems? (Choose TWO.)

- A. Add managed node groups located in us-west-2 to the existing us-east-1 cluster so that one control plane serves both Regions.
- B. Reuse the certificate that was requested in us-east-1 on the us-west-2 ALB by referencing its ARN in the listener.
- C. Create the EKS Pod Identity associations (or the IRSA OIDC provider and role trust) for the service accounts in the us-west-2 cluster as well.
- D. Rely on the EBS volumes behind the persistent volume claims to be replicated automatically to us-west-2.
- E. Request or import an ACM certificate in us-west-2 and reference it in the us-west-2 ALB listeners.

**Answer:** C, E

**Explanation:** Đáp án C, E — Pod Identity associations are per cluster and ACM certificates are Regional, so each cluster needs its own association and certificate.

**Domain 4 · Task 4.2 · skill 4.2.6** (disaster recovery)

**Vì sao đúng:** Multi-cluster đòi hỏi đồng bộ những thứ gắn theo cluster/Region: IAM role là toàn cục nhưng association của Pod Identity (hoặc OIDC provider của IRSA) tạo riêng cho từng cluster → AccessDenied khi thiếu; ACM certificate là tài nguyên theo Region nên phải cấp/nhập ở us-west-2 rồi dùng cho ALB ở đó.

**Vì sao các phương án còn lại sai:**
- **A** — Control plane EKS thuộc một Region; node của cluster phải nằm trong VPC/Region của cluster, không có cluster trải hai Region.
- **B** — Certificate ACM không dùng chéo Region cho ALB (chỉ CloudFront dùng cert ở us-east-1); phải có cert ở chính Region của ALB.
- **D** — EBS volume gắn theo AZ và không tự sao chép sang Region khác; nếu có state cần EFS replication, AWS Backup hoặc dịch vụ dữ liệu ngoài (ở đây pod đã stateless).

**Đọc thêm:** [4.2-disaster-recovery.md — 6.3 Các yếu tố cần đồng bộ giữa cluster](D4-resilience-migration/4.2-disaster-recovery.md#63-các-yếu-tố-cần-đồng-bộ-giữa-cluster)

---

## Q mock02-q57
- domain: resilient
- task: 4.2
- topic: resilience
- services: Route 53, CloudWatch, NLB, Direct Connect, Site-to-Site VPN
- tags: route53-health-checks, multi-region
- difficulty: medium
- time: 144
- skills: 4.2.s4
- concept: disaster recovery
- refs: D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover
- source: practice-exams/mock-02-exam.md#Q57

A company's internal HR portal is reachable only from corporate networks over AWS Direct Connect and VPN. It runs active/passive in two Regions behind internal Network Load Balancers and is resolved through an Amazon Route 53 private hosted zone that has primary and secondary failover records. The Route 53 health check that the team created against the primary NLB's private IP address always reports unhealthy, so the secondary Region receives all traffic. The company wants automatic DNS failover to the secondary Region only when the primary Region's targets actually fail. Which solution meets this requirement?

- A. Allow the published Route 53 health checker IP address ranges in the NLB's security group so that the endpoint health check can reach the NLB.
- B. Replace the failover records with weighted records that have a TTL of 0 and give all the weight to the primary NLB, so that clients always re-resolve the name.
- C. Create a Route 53 health check that monitors a CloudWatch alarm on the primary NLB's unhealthy host count, and associate it with the primary failover record.
- D. Create a calculated health check that combines the existing endpoint health check with a second endpoint health check against the same private IP address.

**Answer:** C

**Explanation:** Đáp án C — Route 53 health checkers sit outside the VPC and cannot probe private IPs; a CloudWatch alarm-based health check reflects internal state and drives failover.

**Domain 4 · Task 4.2 · skill 4.2.4** (disaster recovery)

**Vì sao đúng:** Health checker công cộng của Route 53 nằm trên internet nên không kiểm tra được IP riêng. Dùng health check loại CloudWatch alarm (theo dõi `UnHealthyHostCount`/`HealthyHostCount` của NLB) gắn vào bản ghi primary: khi alarm ALARM, bản ghi primary unhealthy và Route 53 trả secondary — vẫn dựa vào data plane. (Hiện Route 53 còn có **private endpoint health check** gửi request từ một nguồn đặt trong VPC; đề không đưa phương án này: [docs](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html).)

**Vì sao các phương án còn lại sai:**
- **A** — Mở security group không giúp: health checker không có đường mạng tới địa chỉ IP riêng trong VPC.
- **B** — Weighted record không dựa trên health check nên không tự loại endpoint lỗi, và TTL 0 không phát hiện sự cố.
- **D** — Calculated health check chỉ gộp kết quả; các check thành phần vẫn cùng không tới được IP riêng nên luôn unhealthy.

**Đọc thêm:** [4.2-disaster-recovery.md — 4.2 Route 53: health check và failover](D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover)

---

## Q mock02-q58
- domain: resilient
- task: 4.3
- topic: resilience
- services: EBS, AWS Backup
- tags: snapshots, compliance
- difficulty: medium
- time: 144
- skills: 4.3.s4
- concept: business continuity
- refs: D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối
- source: practice-exams/mock-02-exam.md#Q58

A company's CI pipeline creates Amazon EBS snapshots of golden-image build volumes. These snapshots are not managed by AWS Backup. After a security review, the company must ensure that no principal, including an attacker with administrator credentials or the account root user, can delete any of these snapshots for 180 days after creation, while the snapshots remain usable for creating volumes. The pipeline should apply the control at snapshot creation, and the control must become irreversible after a short validation period. Which solution meets these requirements?

- A. Create a Recycle Bin retention rule of 180 days for EBS snapshots and lock the retention rule.
- B. Lock each snapshot in compliance mode for 180 days with a cooling-off period of 24 hours.
- C. Apply a service control policy to the member account that denies ec2:DeleteSnapshot.
- D. Lock each snapshot in governance mode for 180 days and restrict the ec2:UnlockSnapshot permission to the security team.

**Answer:** B

**Explanation:** Đáp án B — Compliance-mode snapshot lock with a cooling-off period becomes irreversible, so not even root can delete or unlock the snapshot until expiry.

**Domain 4 · Task 4.3 · skill 4.3.4** (business continuity)

**Vì sao đúng:** EBS snapshot lock chế độ compliance: sau cooling-off (1–72 giờ) không thể mở khoá, đổi mode hay giảm thời gian — chỉ tăng; snapshot vẫn dùng bình thường (tạo volume, copy). Đáp ứng 'không ai kể cả root', áp được lúc tạo bằng pipeline.

**Vì sao các phương án còn lại sai:**
- **A** — Recycle Bin không ngăn thao tác xoá: snapshot vẫn bị xoá khỏi danh sách và chuyển vào bin, không dùng để tạo volume được cho tới khi khôi phục (không ai xoá tay được khỏi bin, nhưng thời hạn giữ tính từ lúc xoá). Khoá rule chỉ chống sửa/xoá rule và vẫn mở khoá được sau unlock delay (7–30 ngày), nên không phải kiểm soát không đảo ngược.
- **C** — SCP có thể bị gỡ bởi quản trị Organizations, không áp cho management account và không phải cơ chế bất biến theo từng snapshot.
- **D** — Governance mode cho phép người có `ec2:UnlockSnapshot` mở khoá; kẻ có quyền admin có thể tự cấp quyền đó nên không đáp ứng yêu cầu.

**Đọc thêm:** [4.3-business-continuity.md — 4.2 Bốn cơ chế "khoá" cần phân biệt tuyệt đối](D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối)

---

## Q mock02-q59
- domain: resilient
- task: 4.3
- topic: resilience
- services: Fault Injection Service, Aurora, CloudWatch, ECS, ALB
- tags: rto-rpo, deployment-strategies
- difficulty: medium
- time: 144
- skills: 4.3.s2
- concept: business continuity
- refs: D4-resilience-migration/4.3-business-continuity.md#21-nguyên-tắc-đo
- source: practice-exams/mock-02-exam.md#Q59

A company runs a payments API on Amazon ECS behind an Application Load Balancer, with an Amazon Aurora MySQL cluster that has a writer and a reader in different Availability Zones. The resilience objective is an RTO of 5 minutes for a writer failure. In a pre-production environment the team wants a repeatable test that measures the customer-visible recovery time, including application reconnection and DNS caching effects, and that stops automatically if checkout errors exceed a safe level. Which approach should the team use?

- A. Fail over the cluster manually with the AWS CLI, and compute the recovery time from the timestamps of the Amazon RDS events that report failover started and completed.
- B. Import the application into AWS Resilience Hub, run an assessment against its resiliency policy, and treat the estimated RTO for an Availability Zone disruption as the measured value.
- C. Initiate a failover in the Amazon RDS console, and poll the DB cluster status until it returns to available while an engineer watches the checkout error rate.
- D. Run an AWS FIS Aurora failover experiment with a checkout error alarm as the stop condition, and time recovery with a CloudWatch Synthetics canary that runs the checkout transaction.

**Answer:** D

**Explanation:** Đáp án D — FIS gives a repeatable, guarded fault injection and a synthetic business transaction measures recovery as customers experience it.

**Domain 4 · Task 4.3 · skill 4.3.2** (business continuity)

**Vì sao đúng:** RTO phải đo từ lúc lỗi bắt đầu tới khi chức năng nghiệp vụ phục hồi (giao dịch checkout thành công), không phải lúc DB 'available'. FIS có action failover Aurora và stop condition là CloudWatch alarm; canary của Synthetics chạy giao dịch thật theo lịch cho dấu thời gian khách quan, bao gồm cả độ trễ kết nối lại và DNS cache.

**Vì sao các phương án còn lại sai:**
- **A** — Sự kiện RDS chỉ cho thời điểm ở tầng database, bỏ qua thời gian ứng dụng kết nối lại và DNS cache; thử thủ công cũng không lặp lại và không có stop condition.
- **B** — Resilience Hub cho ước tính dựa trên cấu hình; chỉ đo thật khi chạy test (SOP/FIS), nên không thể coi là số đo thực tế.
- **C** — Trạng thái cluster 'available' không chứng minh API phục vụ được giao dịch; thủ công, không có điều kiện dừng an toàn.

**Đọc thêm:** [4.3-business-continuity.md — 2.1 Nguyên tắc đo](D4-resilience-migration/4.3-business-continuity.md#21-nguyên-tắc-đo)

---

## Q mock02-q60
- domain: resilient
- task: 4.3
- topic: resilience
- services: AWS Backup
- tags: s3-object-lock, compliance
- difficulty: medium
- time: 144
- skills: 4.3.s4
- concept: business continuity
- refs: D4-resilience-migration/4.3-business-continuity.md#41-mô-hình-mối-đe-doạ
- source: practice-exams/mock-02-exam.md#Q60

A company keeps AWS Backup recovery points for its production account in a vault in the same account. The vault is protected by AWS Backup Vault Lock in compliance mode with the grace time expired and a minimum retention of one year. A security assessment for a ransomware scenario assumes that an attacker obtains the root user credentials of the production account and closes the account. The assessment asks for a design change so that the backups survive this scenario with minimal ongoing operations. What should the company do?

- A. Add a copy action to the backup plan that copies recovery points to a logically air-gapped vault in a dedicated backup account with restricted access.
- B. Increase the retention period in the backup plan from one year to ten years, and deny backup:DeleteRecoveryPoint for all principals in the vault access policy.
- C. Add a copy action that copies recovery points to a vault in another Region of the same production account, and lock that vault in compliance mode as well.
- D. Enable AWS Backup Audit Manager with a framework that reports on Vault Lock compliance, and send the daily reports to an Amazon S3 bucket for the security team.

**Answer:** A

**Explanation:** Đáp án A — Closing an account deletes the contents of its vaults after 90 days even with Vault Lock, so recovery points must also exist in a different account.

**Domain 4 · Task 4.3 · skill 4.3.4** (business continuity)

**Vì sao đúng:** Theo docs AWS Backup: khi đóng account, tài khoản bị tạm ngưng 90 ngày; nếu không mở lại, nội dung vault bị xoá kể cả khi có Vault Lock. Giải pháp là bản sao tự động sang tài khoản backup riêng (vault cách ly logic), tách khỏi quyền root của account production.

**Vì sao các phương án còn lại sai:**
- **B** — Retention dài hơn không cứu được kịch bản đóng account: nội dung vault vẫn bị xoá sau 90 ngày.
- **C** — Bản sao khác Region nhưng cùng account vẫn bị xoá khi đóng account.
- **D** — Audit Manager chỉ báo cáo (phát hiện), không tạo bản sao ngoài account nên không bảo vệ dữ liệu.

**Đọc thêm:** [4.3-business-continuity.md — 4.1 Mô hình mối đe doạ](D4-resilience-migration/4.3-business-continuity.md#41-mô-hình-mối-đe-doạ)

---

## Q mock02-q61
- domain: operations
- task: 5.1
- topic: devtools
- services: CloudFormation, Lambda, ELB, Organizations, AWS CLI
- tags: tls-termination
- difficulty: medium
- time: 144
- skills: 5.1.s2
- concept: infrastructure as code
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#23-cloudformation-hooks
- source: practice-exams/mock-02-exam.md#Q61

A company has 60 accounts in AWS Organizations, and teams deploy AWS CloudFormation stacks from the console, the AWS CLI, and several different pipelines. A new policy states that an internet-facing load balancer may be created only if the company's change management system, which exposes an HTTPS API, holds an approved record for the application. The check must run before the resource is provisioned, no matter who deploys the stack. For the first month, violations must be reported without blocking deployments, and after that they must be blocked. Which solution meets these requirements?

- A. Write a CloudFormation Guard Hook with rules stored in Amazon S3 that look up the change record for each load balancer, and activate it in every account with the failure mode set to WARN and later FAIL.
- B. Add a Lambda-backed custom resource to the standard load balancer template that calls the change management API, logs a warning during the first month, and returns FAILED afterwards.
- C. Create a CloudFormation Lambda Hook for load balancer resources that calls the API, activate it in all accounts and Regions with StackSets in WARN mode, and later switch it to FAIL.
- D. Create an AWS Config custom rule that calls the change management API for each new load balancer, send findings to Amazon SNS for the first month, and then enable automatic remediation that deletes violators.

**Answer:** C

**Explanation:** Đáp án C — Only a Lambda Hook can call an external API proactively for every CloudFormation operation, and WARN then FAIL gives the staged enforcement.

**Domain 5 · Task 5.1 · skill 5.1.2** (infrastructure as code)

**Vì sao đúng:** Lambda Hook chạy mã tuỳ ý nên gọi được API bên ngoài, và CloudFormation gọi Hook **trước khi** provision, bất kể ai hay công cụ nào triển khai stack. Hook phải được activate theo từng account + Region, nên dùng StackSets để phủ cả tổ chức. Failure mode `WARN` cho giai đoạn đo tác động, sau đó đổi sang `FAIL` để chặn.

**Vì sao các phương án còn lại sai:**
- **A** — Guard Hook đánh giá dữ liệu có cấu trúc (template, cấu hình tài nguyên) theo luật khai báo; DSL của Guard không gọi được HTTPS API để tra bản ghi phê duyệt.
- **B** — Chỉ có tác dụng với team dùng đúng template chuẩn; ai tự viết template khác hoặc bỏ custom resource là lọt, nên không đạt "no matter who deploys".
- **D** — AWS Config rule ở đây là kiểm soát phát hiện (detective): load balancer đã được tạo và mở ra internet rồi mới bị phát hiện, không chặn trước khi provision.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 2.3 CloudFormation Hooks](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#23-cloudformation-hooks)

---

## Q mock02-q62
- domain: operations
- task: 5.1
- topic: devtools
- services: CloudFormation, IAM
- tags: iam-roles, compliance
- difficulty: hard
- time: 144
- skills: 5.1.s4
- concept: infrastructure as code
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#43-auto-deployment
- source: practice-exams/mock-02-exam.md#Q62

A company uses a service-managed AWS CloudFormation StackSet, administered from a delegated administrator account, to deploy a baseline of log buckets and IAM roles to the Workloads OU. Automatic deployment is enabled, and new accounts in the OU must keep receiving the baseline automatically. When an account was recently moved to the Suspended OU, which the StackSet does not target, its baseline resources were deleted, and auditors require that they be preserved in such cases. Auditors also found that the management account has no baseline and require it to be covered. Which combination of actions meets these requirements? (Choose TWO.)

- A. Add the organization root to the StackSet deployment targets so that the management account and accounts in every OU receive and keep a stack instance.
- B. Change the automatic deployment settings of the StackSet so that stacks are retained when an account is removed from a target OU.
- C. Replace the StackSet with a self-managed StackSet that lists every member account ID and the management account ID as its deployment targets.
- D. Deploy the same template to the management account as a separate stack, or with a separate self-managed StackSet that targets that account.
- E. Move the management account into the Workloads OU so that the existing StackSet creates a stack instance in it during the next automatic deployment.

**Answer:** B, D

**Explanation:** Đáp án B, D — Retaining stacks on account removal preserves resources, and the management account needs its own deployment because service-managed StackSets never deploy to it.

**Domain 5 · Task 5.1 · skill 5.1.4** (infrastructure as code)

**Vì sao đúng:** Với service-managed StackSet, khi account rời OU đích thì mặc định stack bị xoá; thiết lập **retain stacks** giữ lại stack và tài nguyên mà vẫn giữ auto-deployment cho account mới. CloudFormation **không** deploy stack vào management account kể cả khi nó nằm trong tổ chức hay OU đích, nên phải triển khai riêng (stack thường hoặc self-managed StackSet).

**Vì sao các phương án còn lại sai:**
- **A** — Nhắm root vẫn không đưa được stack vào management account. Ngoài ra account trong Suspended OU vẫn bị tính là đích, không đúng phạm vi mong muốn (chỉ Workloads).
- **C** — Self-managed StackSet không có automatic deployment theo OU, nên account mới không tự nhận baseline.
- **E** — Management account không thể bị StackSet service-managed triển khai tới, dù nằm trong OU nào.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 4.3 Auto-deployment](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#43-auto-deployment)

---

## Q mock02-q63
- domain: operations
- task: 5.1
- topic: devtools
- services: CloudFormation, DynamoDB, S3
- difficulty: medium
- time: 144
- skills: 5.1.s1
- concept: infrastructure as code
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional
- source: practice-exams/mock-02-exam.md#Q63

A company's order platform is defined in a single AWS CloudFormation stack that is close to the limit on resources per stack. A new data team must take ownership of the Amazon DynamoDB tables and Amazon S3 buckets in a separate stack. The resources hold production data and must not be replaced or interrupted, the stack has no stack policy, and the change advisory board wants to review the effect of the move before it happens. Which approach meets these requirements with the LEAST manual effort?

- A. Move the table and bucket definitions into a new child template, add it to the parent as a nested stack, and review a change set of the parent stack before executing it.
- B. Edit the templates to move the definitions into a new data stack, create a stack refactor, review the generated preview of actions, and then execute the refactor.
- C. Set DeletionPolicy to Retain on the resources, remove them from the stack with an update, and then import each of them into a new stack by supplying its identifier.
- D. Create the new data stack with the same physical resource names, review its change set, execute it, and then delete the old definitions from the original stack.

**Answer:** B

**Explanation:** Đáp án B — Stack refactoring moves existing resources between stacks without recreating them and provides a preview before execution.

**Domain 5 · Task 5.1 · skill 5.1.1** (infrastructure as code)

**Vì sao đúng:** **Stack refactoring** được thiết kế đúng cho việc tách stack quá lớn: di chuyển tài nguyên (đổi cả logical ID nếu cần) giữa các stack mà không tạo lại, có bước preview trước khi execute. Lưu ý: không hỗ trợ stack có stack policy (đề đã nói không có) và không được đổi cấu hình tài nguyên trong lúc refactor.

**Vì sao các phương án còn lại sai:**
- **A** — Chuyển định nghĩa sang nested stack bằng update thường khiến CloudFormation xoá tài nguyên ở stack cha và tạo mới ở stack con (trùng tên hoặc mất dữ liệu).
- **C** — Làm được và không mất dữ liệu, nhưng nhiều bước thủ công (đặt Retain, gỡ, khai báo định danh, import) và không có một preview duy nhất cho toàn bộ việc di chuyển.
- **D** — Stack mới sẽ cố **tạo** tài nguyên trùng tên đang tồn tại nên thất bại; CloudFormation không tự "nhận" tài nguyên theo tên.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 1.2 Đưa tài nguyên vào IaC và tổ chức lại stack](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional)

---

## Q mock02-q64
- domain: operations
- task: 5.2
- topic: devtools
- services: Lambda
- tags: scp
- difficulty: hard
- time: 144
- skills: 5.2.s2
- concept: CI/CD và DevSecOps
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#24-ký-artifact-codeimage-signing
- source: practice-exams/mock-02-exam.md#Q64

A company deploys zip-based AWS Lambda functions from a central pipeline to 20 workload accounts, where developers also have permission to create and update functions for troubleshooting. The security team requires that only packages built and signed by the pipeline can be deployed and that tampered or unsigned packages are rejected at deployment time. Developers must not be able to get around the control by creating a new function or by weakening the settings. Which combination of actions meets these requirements? (Choose TWO.)

- A. Sign each package in the pipeline with an AWS Signer signing profile, and attach to the functions a code signing configuration that allows that profile and uses the Enforce policy.
- B. Enable Amazon Inspector Lambda code scanning in every account so that packages with critical findings or an unknown origin are blocked before the deployment completes.
- C. Attach to the functions a code signing configuration that uses the Warn policy, and create a CloudWatch alarm that notifies the security team about signature validation failures.
- D. Apply an SCP that denies function creation without the approved code signing configuration and denies changing or removing that configuration except by the pipeline roles.
- E. Record a SHA-256 hash of each package as a function tag in the pipeline, and use an Amazon EventBridge rule with a Lambda function to compare hashes after every update.

**Answer:** A, D

**Explanation:** Đáp án A, D — Signer with an Enforce code signing configuration rejects untrusted packages, and an SCP on lambda:CodeSigningConfigArn stops developers from bypassing it.

**Domain 5 · Task 5.2 · skill 5.2.2** (CI/CD và DevSecOps)

**Vì sao đúng:** AWS Signer + **code signing configuration** với policy `Enforce` khiến Lambda từ chối deployment có package không ký, bị sửa, hoặc ký bởi profile không được phép. Code signing chỉ áp cho function đã gắn cấu hình, nên cần **SCP** dùng condition key `lambda:CodeSigningConfigArn` khi tạo function và khoá quyền thay đổi/gỡ cấu hình để developer không lách được.

**Vì sao các phương án còn lại sai:**
- **B** — Inspector quét lỗ hổng và phát hiện sau, không xác thực nguồn gốc package và không chặn deployment.
- **C** — `Warn` vẫn cho deploy package không hợp lệ, chỉ ghi nhận; đề yêu cầu từ chối.
- **E** — Kiểm tra sau khi code đã được cập nhật (detective), và ai có quyền sửa function cũng sửa được tag.

**Đọc thêm:** [5.2-cicd-devsecops.md — 2.4 Ký artifact](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#24-ký-artifact-codeimage-signing)

---

## Q mock02-q65
- domain: operations
- task: 5.2
- topic: devtools
- services: S3, Bedrock, EKS
- difficulty: medium
- time: 144
- skills: 5.2.s4
- concept: CI/CD và DevSecOps
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai
- source: practice-exams/mock-02-exam.md#Q65

A company runs a Retrieval Augmented Generation application on Amazon EKS that uses its own vector database and a large language model hosted outside Amazon Bedrock. Before each release is promoted, the pipeline must measure whether answers are faithful to the retrieved passages, whether the retrieved context covers the expected answer, and whether answers are correct. The company will not move the retrieval layer or the model, and it wants the LEAST custom scoring code. Which solution meets these requirements?

- A. Load the documents into an Amazon Bedrock knowledge base and run a retrieve-and-generate evaluation job against it with a Bedrock model before each promotion.
- B. Have the pipeline collect the application's answers and run an Amazon Bedrock model evaluation job with programmatic accuracy and toxicity metrics as the quality gate.
- C. Call the ApplyGuardrail API with contextual grounding checks on each test answer, and fail the pipeline when the number of blocked answers exceeds a threshold.
- D. Have the pipeline export prompts, outputs, retrieved passages, and reference answers to Amazon S3, and run Bedrock RAG evaluation jobs on this inference data.

**Answer:** D

**Explanation:** Đáp án D — Bedrock RAG evaluation accepts your own inference responses and retrieved passages, so an external RAG stack can be scored without moving it.

**Domain 5 · Task 5.2 · skill 5.2.4** (CI/CD và DevSecOps)

**Vì sao đúng:** Bedrock RAG evaluation hỗ trợ **bring your own inference response data**: dataset JSONL chứa prompt, output của ứng dụng, `retrievedPassages` và `referenceResponses`. Lưu ý mỗi loại job có bộ metric riêng: **context coverage** thuộc job **retrieve-only**, còn **faithfulness** và **correctness** thuộc job **retrieve-and-generate**, nên pipeline chạy cả hai loại job. LLM judge chấm điểm và pipeline đọc điểm làm cổng chất lượng, không phải di chuyển retrieval hay model.

**Vì sao các phương án còn lại sai:**
- **A** — Đánh giá một hệ RAG khác (knowledge base + model Bedrock), không phải hệ đang phát hành; vi phạm yêu cầu không chuyển retrieval/model.
- **B** — Programmatic metrics của model evaluation không đo độ bám vào passage đã truy xuất hay độ phủ context.
- **C** — Contextual grounding check đo grounding/relevance của từng câu trả lời nhưng không đo context coverage so với đáp án chuẩn hay correctness, và cần thêm mã tổng hợp.

**Đọc thêm:** [5.2-cicd-devsecops.md — 6.4 Bedrock Evaluations trong pipeline](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai)

---

## Q mock02-q66
- domain: operations
- task: 5.2
- topic: devtools
- services: ECS
- difficulty: medium
- time: 144
- skills: 5.2.s5
- concept: CI/CD và DevSecOps
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#57-tách-deploy-khỏi-release-dữ-liệu
- source: practice-exams/mock-02-exam.md#Q66

An online store has already deployed a new recommendation algorithm to its Amazon ECS service, but the code path is inactive. The product team wants to enable it for a gradually increasing percentage of the running tasks over two hours without building or deploying a new task definition. If the checkout error alarm fires during the rollout, the change must be reverted automatically, and operators must be able to turn the feature off quickly at any later time. Which solution meets these requirements with the LEAST custom code?

- A. Roll out an AWS AppConfig feature flag with a gradual deployment strategy and a rollback alarm, and read it through the AppConfig Agent sidecar that already runs in the tasks.
- B. Store the rollout percentage in Systems Manager Parameter Store, and use an AWS Step Functions workflow that raises the value in steps and restores it when the alarm fires.
- C. Store the flag in an environment variable of the ECS task definition, and use a blue/green deployment with a canary traffic shift and a CloudWatch alarm for rollback.
- D. Keep the flag in an Amazon DynamoDB table, and use an Amazon EventBridge rule with a Lambda function that sets the percentage on a schedule and resets it on alarm.

**Answer:** A

**Explanation:** Đáp án A — AppConfig feature flags provide gradual rollout, alarm-based rollback and runtime toggling without redeploying.

**Domain 5 · Task 5.2 · skill 5.2.5** (CI/CD và DevSecOps)

**Vì sao đúng:** **AWS AppConfig feature flags** tách release khỏi deploy: deployment strategy tăng dần theo thời gian, tự rollback khi CloudWatch alarm chuyển sang `ALARM` hoặc `INSUFFICIENT_DATA` trong lúc triển khai, và tắt flag bất kỳ lúc nào mà không đụng task definition. Agent sidecar lo cache/poll nên gần như không phải viết mã.

**Vì sao các phương án còn lại sai:**
- **B** — Đáp ứng được nhưng phải tự xây logic tăng dần và rollback; nhiều mã hơn AppConfig.
- **C** — Đổi biến môi trường cần task definition và deployment mới, trái yêu cầu.
- **D** — Tự viết lịch tăng tỷ lệ, rollback và đọc flag; nhiều mã và nhiều thành phần phải vận hành.

**Đọc thêm:** [5.2-cicd-devsecops.md — 5.7 Tách deploy khỏi release](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#57-tách-deploy-khỏi-release-dữ-liệu)

---

## Q mock02-q67
- domain: operations
- task: 5.2
- topic: devtools
- services: S3, KMS, CodePipeline, CloudFormation
- tags: compliance, encryption-at-rest
- difficulty: medium
- time: 144
- skills: 5.2.s3
- concept: CI/CD và DevSecOps
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#44-pipeline-đa-region
- source: practice-exams/mock-02-exam.md#Q67

A company has an AWS CodePipeline pipeline in us-east-1 that builds a release package once and deploys it with AWS CloudFormation in us-east-1. The company now needs a deploy stage for eu-west-1 in the same account. Auditors require that both Regions receive exactly the artifact that was built and tested, and that artifacts at rest are encrypted with customer managed AWS KMS keys in the Region where they are stored. Which solution meets these requirements with the LEAST operational overhead?

- A. Create a second pipeline in eu-west-1 that uses the same source repository and buildspec, and start it from an Amazon EventBridge rule when the first pipeline succeeds.
- B. Set the Region of the new deploy action to eu-west-1, and grant the CloudFormation role access to the existing artifact bucket and KMS key in us-east-1.
- C. Add an artifact store for eu-west-1 with an S3 bucket and a KMS key in that Region to the pipeline, and set the Region of the new deploy action to eu-west-1.
- D. Turn on S3 Cross-Region Replication from the artifact bucket to a bucket in eu-west-1, and set the new action's template location to the replicated objects.

**Answer:** C

**Explanation:** Đáp án C — A cross-Region action needs a per-Region artifact store, and CodePipeline copies the same artifact there.

**Domain 5 · Task 5.2 · skill 5.2.3** (CI/CD và DevSecOps)

**Vì sao đúng:** Cross-Region action yêu cầu pipeline khai báo **artifact store cho mỗi Region** có action, mỗi bucket dùng KMS key cùng Region. CodePipeline tự copy artifact đã build sang bucket eu-west-1, nên đúng một artifact được triển khai ở cả hai nơi.

**Vì sao các phương án còn lại sai:**
- **A** — Build lại ở Region thứ hai tạo ra artifact khác (dependency, thời điểm build), không đạt "exactly the artifact".
- **B** — Thiếu artifact store ở eu-west-1 thì action cross-Region không hợp lệ; artifact cũng không được lưu và mã hoá trong Region đó.
- **D** — Action của CodePipeline lấy input qua artifact của pipeline, không trỏ tới object được replicate; thêm thành phần phải tự đồng bộ thời điểm.

**Đọc thêm:** [5.2-cicd-devsecops.md — 4.4 Pipeline đa Region](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#44-pipeline-đa-region)

---

## Q mock02-q68
- domain: operations
- task: 5.3
- topic: management
- services: ECS, Fargate
- difficulty: medium
- time: 144
- skills: 5.3.s2
- concept: observability và monitoring
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#22-ba-biến-thể-bạn-cần-phân-biệt
- source: practice-exams/mock-02-exam.md#Q68

A company runs 40 Amazon ECS clusters with AWS Fargate tasks in one Region, and new clusters are created often by several teams. Operators need curated dashboards with CPU, memory, and network metrics at the task and container level for all current and future clusters. Application teams must not change their task definitions. Which solution meets these requirements with the LEAST operational overhead?

- A. Set the default containerInsights account setting to enhanced, which turns on the detailed metrics for every current and future cluster in the Region.
- B. Turn on standard Container Insights for each existing cluster, and add a CloudFormation template parameter that enables it on new clusters.
- C. Add the CloudWatch agent as a sidecar container to a shared task definition template and publish container metrics by using embedded metric format.
- D. Set the default containerInsights account setting to enhanced, and update the cluster settings of each existing cluster to use enhanced observability.

**Answer:** D

**Explanation:** Đáp án D — The account setting only affects new clusters, so existing clusters must also be updated to enhanced observability.

**Domain 5 · Task 5.3 · skill 5.3.2** (observability và monitoring)

**Vì sao đúng:** Account setting mặc định `containerInsights=enhanced` (`put-account-setting-default`, áp cho mọi principal chưa có setting riêng) chỉ áp cho **cluster mới**; cluster có sẵn phải cập nhật bằng `update-cluster-settings`. Enhanced observability cho metric tới mức task và container cùng dashboard có sẵn, không cần sửa task definition với Fargate.

**Vì sao các phương án còn lại sai:**
- **A** — Account setting không tự áp ngược cho 40 cluster đã tồn tại.
- **B** — Bản tiêu chuẩn không có mức quan sát container chi tiết như enhanced, và phụ thuộc mọi team dùng đúng template.
- **C** — Buộc sửa task definition của các team, trái yêu cầu và tốn vận hành.

**Đọc thêm:** [5.3-observability.md — 2.2 Các biến thể Container Insights](D5-van-hanh-tu-dong-hoa/5.3-observability.md#22-ba-biến-thể-bạn-cần-phân-biệt)

---

## Q mock02-q69
- domain: operations
- task: 5.3
- topic: management
- services: SNS, CloudWatch
- difficulty: medium
- time: 144
- skills: 5.3.s4
- concept: observability và monitoring
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch
- source: practice-exams/mock-02-exam.md#Q69

A payments service has eight CloudWatch alarms on errors, latency, and saturation, each of which pages the on-call engineer through Amazon SNS. A single incident usually produces several pages, and every 10-minute deployment causes short alarm spikes that also page. The team wants one page per incident and no pages during deployments, while each alarm stays visible on dashboards. The deployment pipeline can publish a custom metric when a deployment starts and ends. Which solution meets these requirements?

- A. Have the pipeline call DisableAlarmActions for the eight alarms before each deployment and EnableAlarmActions after it, and keep the SNS action on every alarm.
- B. Remove the actions from the eight alarms, create a composite alarm that uses OR across them with the SNS action, and add a deployment alarm as its actions suppressor.
- C. Remove the actions from the eight alarms, create a composite alarm that uses AND across them with the SNS action, and add a deployment alarm to the same rule with NOT.
- D. Increase the evaluation periods of all eight alarms to cover 15 minutes, and send the notifications to an SQS queue that a Lambda function deduplicates before paging.

**Answer:** B

**Explanation:** Đáp án B — A composite OR alarm pages once, and an actions suppressor alarm silences it during deployments without disabling the underlying alarms.

**Domain 5 · Task 5.3 · skill 5.3.4** (observability và monitoring)

**Vì sao đúng:** **Composite alarm** gộp nhiều alarm, chỉ gắn action ở mức tổng nên một sự cố chỉ page một lần; **actions suppressor** (một alarm dựa trên metric deployment) tạm chặn action của composite alarm trong lúc deploy; đặt `WaitPeriod`/`ExtensionPeriod` (khuyến nghị 60 giây) để bù độ trễ khi suppressor đổi trạng thái. Các alarm con vẫn đánh giá và hiển thị bình thường.

**Vì sao các phương án còn lại sai:**
- **A** — Không giải quyết nhiều page cho một sự cố; nếu pipeline lỗi giữa chừng, alarm bị tắt action vô thời hạn.
- **C** — AND yêu cầu cả tám alarm cùng ALARM mới page, nên bỏ sót phần lớn sự cố.
- **D** — Làm chậm phát hiện mọi sự cố 15 phút và phải tự viết logic khử trùng lặp; spike deployment vẫn có thể page.

**Đọc thêm:** [5.3-observability.md — 4.1 Các loại alarm](D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch)

---

## Q mock02-q70
- domain: operations
- task: 5.3
- topic: management
- services: PrivateLink, CloudWatch, VPC, VPC Endpoint, S3, ALB, ELB
- tags: deployment-strategies, subnets, security-groups
- difficulty: hard
- time: 144
- skills: 5.3.s6
- concept: observability và monitoring
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#61-canary-chi-tiết-cần-nhớ
- source: practice-exams/mock-02-exam.md#Q70

A company monitors an internal web application behind an internal Application Load Balancer with an Amazon CloudWatch Synthetics canary that runs in private subnets of the application VPC. The VPC has DNS resolution and DNS hostnames enabled, and security policy forbids internet gateways and NAT gateways in it. The canary's security group can reach the load balancer, but the canary runs fail because results cannot be published. Which combination of actions fixes the problem while meeting the policy? (Choose TWO.)

- A. Move the canary to public subnets of a new VPC that has an internet gateway, and expose the application through an internet-facing Application Load Balancer.
- B. Create an interface VPC endpoint for CloudWatch monitoring in the VPC so that the canary can publish its metrics over a private connection.
- C. Create interface VPC endpoints for CloudWatch Synthetics and AWS Lambda so that the canary can report its run status to the control plane privately.
- D. Assign a public IP address to the network interfaces that the canary uses, and add a default route from the private subnets to the virtual private gateway.
- E. Create a gateway VPC endpoint for Amazon S3 and associate it with the route tables of the canary subnets so that the canary can upload its artifacts.

**Answer:** B, E

**Explanation:** Đáp án B, E — A private VPC canary needs a CloudWatch monitoring interface endpoint and an S3 gateway endpoint to publish metrics and artifacts.

**Domain 5 · Task 5.3 · skill 5.3.6** (observability và monitoring)

**Vì sao đúng:** Canary trong VPC không có đường ra internet phải gửi **metric tới CloudWatch** (interface endpoint `com.amazonaws.<region>.monitoring`) và **artifact tới S3** (gateway endpoint gắn vào route table của subnet). Như vậy không cần IGW hay NAT.

**Vì sao các phương án còn lại sai:**
- **A** — Cần internet gateway và mở ứng dụng nội bộ ra internet, vi phạm policy.
- **C** — Endpoint Synthetics/Lambda phục vụ gọi API quản lý, không phải đường canary đẩy metric và artifact.
- **D** — Không gán được public IP cho ENI của canary để ra internet theo cách này, và virtual private gateway không cung cấp đường tới dịch vụ AWS công cộng.

**Đọc thêm:** [5.3-observability.md — 6.1 Canary](D5-van-hanh-tu-dong-hoa/5.3-observability.md#61-canary-chi-tiết-cần-nhớ)

---

## Q mock02-q71
- domain: operations
- task: 5.3
- topic: management
- services: Managed Prometheus, Managed Grafana, EKS, EC2, Fargate
- difficulty: medium
- time: 144
- skills: 5.3.s2
- concept: observability và monitoring
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống
- source: practice-exams/mock-02-exam.md#Q71

A company runs applications on Amazon EKS with both EC2 nodes and Fargate profiles, and the applications expose Prometheus metrics. A self-managed Prometheus server with Grafana often runs out of disk space, and its scrapers need frequent tuning. The team wants to keep its PromQL alerting rules and Grafana dashboards and does not want to operate scrapers or metric storage. Which solution meets these requirements?

- A. Send metrics with an Amazon Managed Service for Prometheus managed collector to a workspace, load the alerting rules into it, and visualize with Amazon Managed Grafana.
- B. Enable Container Insights with enhanced observability on the cluster, rebuild the dashboards in CloudWatch, and convert each alerting rule into a CloudWatch metric alarm.
- C. Keep the Prometheus server, move it to a larger instance with an io2 volume, and add a Thanos sidecar that uploads older metric blocks to Amazon S3 for retention.
- D. Deploy the AWS Distro for OpenTelemetry collector as a DaemonSet that remote-writes to an Amazon Managed Service for Prometheus workspace, with Amazon Managed Grafana.

**Answer:** A

**Explanation:** Đáp án A — The AMP agentless managed collector removes scraper and storage operations while keeping PromQL rules and Grafana dashboards, including for Fargate pods.

**Domain 5 · Task 5.3 · skill 5.3.2** (observability và monitoring)

**Vì sao đúng:** **AMP managed collector** (agentless) tự khám phá và scrape metric trên EKS (cả EC2 và Fargate); workspace lo lưu trữ, đánh giá alerting rule bằng PromQL; Amazon Managed Grafana giữ dashboard.

**Vì sao các phương án còn lại sai:**
- **B** — Phải viết lại dashboard và rule, trái yêu cầu giữ PromQL và Grafana dashboards.
- **C** — Vẫn tự vận hành Prometheus, scraper và lưu trữ.
- **D** — Phải tự vận hành collector, và DaemonSet không chạy trên Fargate.

**Đọc thêm:** [5.3-observability.md — 2.3 Container Insights và các công cụ gần giống](D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống)

---

## Q mock02-q72
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch
- tags: threat-detection
- difficulty: medium
- time: 144
- skills: 5.3.s4
- concept: observability và monitoring
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch
- source: practice-exams/mock-02-exam.md#Q72

A retailer publishes an orders-per-minute custom metric to Amazon CloudWatch. Order volume has strong daily and weekly patterns and grows steadily over the year. The operations team must be alerted when orders fall well below what is normal for that time, including when the publishing service fails and sends no data at all. The team does not want to maintain thresholds manually. Which alarm configuration meets these requirements?

- A. A static-threshold alarm that enters ALARM when the sum of orders is lower than the lowest value seen last month, with missing data treated as breaching.
- B. An anomaly detection alarm that enters ALARM when the metric is below the expected band, with missing data treated as not breaching.
- C. An anomaly detection alarm that enters ALARM when the metric is below the expected band, with missing data treated as breaching.
- D. A composite alarm over separate day and night static-threshold alarms, with missing data ignored so that the current state is kept.

**Answer:** C

**Explanation:** Đáp án C — Anomaly detection follows seasonality and trend, and treating missing data as breaching catches a silent publisher.

**Domain 5 · Task 5.3 · skill 5.3.4** (observability và monitoring)

**Vì sao đúng:** **Anomaly detection** học tính mùa vụ (ngày/tuần) và xu hướng nên không phải chỉnh ngưỡng tay; chọn điều kiện 'thấp hơn band'. `TreatMissingData = breaching` để việc ngừng gửi metric cũng kích hoạt alarm.

**Vì sao các phương án còn lại sai:**
- **A** — Ngưỡng tĩnh lấy từ đáy tháng trước không theo mùa vụ: sụt mạnh giờ cao điểm vẫn trên ngưỡng, và phải cập nhật khi doanh số tăng.
- **B** — `notBreaching` coi thiếu dữ liệu là bình thường, nên publisher chết thì không có cảnh báo.
- **D** — Vẫn phải duy trì ngưỡng tay; `ignore` giữ nguyên trạng thái cũ (thường là OK) khi mất dữ liệu.

**Đọc thêm:** [5.3-observability.md — 4.1 Các loại alarm](D5-van-hanh-tu-dong-hoa/5.3-observability.md#41-các-loại-alarm-trong-cloudwatch)

---

## Q mock02-q73
- domain: operations
- task: 5.4
- topic: management
- services: Lambda, SQS
- tags: lambda-concurrency, sqs-dlq
- difficulty: medium
- time: 144
- skills: 5.4.s2
- concept: tự động hoá vận hành
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding
- source: practice-exams/mock-02-exam.md#Q73

An AWS Lambda function processes messages from an Amazon SQS queue, its only event source, and calls a partner API that accepts at most 20 concurrent requests. To protect the partner, the team set the function's reserved concurrency to 20. After large batch uploads, the function is throttled heavily and many valid messages end up in the dead-letter queue. The team must keep the partner limit, stop the throttling-driven dead-lettering, and avoid code changes. What should a solutions architect do?

- A. Keep the reserved concurrency at 20, and increase the batch size and the batch window of the event source mapping so that the function is invoked less often.
- B. Replace the reserved concurrency with 20 units of provisioned concurrency so that the function has exactly 20 warm execution environments available for the queue.
- C. Keep the reserved concurrency at 20, and raise the queue's visibility timeout and maxReceiveCount so that throttled messages are retried many more times.
- D. Set maximum concurrency to 20 on the event source mapping, and keep the function's reserved concurrency equal to or higher than that value.

**Answer:** D

**Explanation:** Đáp án D — Maximum concurrency on the SQS event source mapping stops pollers from over-invoking, so messages wait in the queue instead of being throttled.

**Domain 5 · Task 5.4 · skill 5.4.2** (tự động hoá vận hành)

**Vì sao đúng:** Với reserved concurrency thấp, poller vẫn kéo message và gọi hàm vượt trần, bị throttle, message quay lại queue và tăng receive count cho tới khi vào DLQ. **Maximum concurrency** của event source mapping giới hạn số invocation đồng thời ngay từ phía poller, message còn lại nằm chờ trong queue. Reserved concurrency (nếu giữ) phải không nhỏ hơn giá trị này.

**Vì sao các phương án còn lại sai:**
- **A** — Giảm tần suất nhưng không ngăn poller mở rộng vượt 20; vẫn throttle khi tải lớn, và batch lớn hơn làm mỗi invocation lâu hơn.
- **B** — Provisioned concurrency chỉ làm ấm môi trường, không phải trần đồng thời; hàm có thể scale vượt 20 và phá giới hạn đối tác.
- **C** — Chỉ trì hoãn việc vào DLQ, throttling vẫn diễn ra; đợt đủ lớn vẫn đẩy message hợp lệ vào DLQ.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 2.4 Rate limiting, buffer và load shedding](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding)

---

## Q mock02-q74
- domain: operations
- task: 5.4
- topic: management
- services: S3, Lambda, Kinesis
- tags: streaming-ingestion, sharding
- difficulty: hard
- time: 144
- skills: 5.4.s4
- concept: tự động hoá vận hành
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#45-lambda-retry-policies-đã-kiểm-tra-docs
- source: practice-exams/mock-02-exam.md#Q74

An AWS Lambda function processes clickstream records from an Amazon Kinesis data stream. Occasionally one malformed record makes the function throw an error, and the affected shard then stops advancing for hours while the same batch is retried. The company requires that processing continue past bad records, that already successful records be retried as little as possible, and that the full content of failed records be kept for later analysis, even after the stream's retention period. Which combination of actions meets these requirements? (Choose TWO.)

- A. Turn on ReportBatchItemFailures for the event source mapping, and change the function to return the sequence number of the record that failed.
- B. Increase the number of shards and set the parallelization factor to 10 so that a bad record delays only a small part of the incoming traffic.
- C. Set a retry limit, turn on BisectBatchOnFunctionError, and configure an Amazon S3 bucket as the on-failure destination of the event source mapping.
- D. Set a retry limit, and configure an Amazon SQS queue as the on-failure destination of the event source mapping to store each discarded record.
- E. Configure an Amazon SQS dead-letter queue on the function itself so that Lambda moves each record that causes an error into that queue.

**Answer:** A, C

**Explanation:** Đáp án A, C — Partial batch responses avoid reprocessing successful records, while bisect, retry limits and an S3 on-failure destination isolate and keep the bad records.

**Domain 5 · Task 5.4 · skill 5.4.4** (tự động hoá vận hành)

**Vì sao đúng:** `ReportBatchItemFailures` cho Lambda checkpoint tới record lỗi nên các record thành công trước đó không chạy lại. Giới hạn retry + `BisectBatchOnFunctionError` cô lập record độc để shard tiếp tục; **S3 on-failure destination** nhận cả nội dung record (payload).

**Vì sao các phương án còn lại sai:**
- **B** — Chỉ thu hẹp phạm vi bị chặn; record lỗi vẫn bị retry tới khi hết hạn và không được lưu lại.
- **D** — Đích SQS/SNS chỉ nhận **metadata** (shard, khoảng sequence number), muốn lấy nội dung phải đọc lại stream trước khi hết retention.
- **E** — Dead-letter queue của function áp cho invocation bất đồng bộ, không áp cho event source mapping của Kinesis.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 4.5 Lambda retry policies](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#45-lambda-retry-policies-đã-kiểm-tra-docs)

---

## Q mock02-q75
- domain: operations
- task: 5.4
- topic: management
- services: EC2 Auto Scaling, ALB
- difficulty: medium
- time: 144
- skills: 5.4.s4
- concept: tự động hoá vận hành
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#43-asg-health-check-và-chiến-lược-thay-thế-đã-kiểm-tra-docs
- source: practice-exams/mock-02-exam.md#Q75

A web application runs on an Auto Scaling group of four instances behind an Application Load Balancer, and each new instance needs eight minutes to become ready. A monitoring script detects a slow memory leak and marks the affected instance unhealthy while it is still serving requests; the group then terminates it first, and latency breaches the objective while the replacement starts. The same happens during the weekly instance refresh. The company wants full serving capacity during these replacements without paying for extra instances the rest of the time. Which solution meets these requirements?

- A. Raise the minimum and desired capacity of the group to six instances so that four healthy instances remain whenever one or two are being replaced.
- B. Add an instance maintenance policy that launches before terminating, with minimum healthy 100% and maximum above 100%, and set the default instance warmup.
- C. Increase the health check grace period to 15 minutes, so that unhealthy instances are kept in service until a replacement instance has had time to start.
- D. Add a termination lifecycle hook with a 10-minute timeout, so that each unhealthy instance keeps serving requests while the group launches its replacement.

**Answer:** B

**Explanation:** Đáp án B — A launch-before-terminate instance maintenance policy adds capacity only during replacements, for both health-check replacement and instance refresh.

**Domain 5 · Task 5.4 · skill 5.4.4** (tự động hoá vận hành)

**Vì sao đúng:** **Instance maintenance policy** kiểu launch before terminating (min healthy 100%, max >100%) khiến ASG tạo instance mới và đợi sẵn sàng rồi mới kết thúc instance cũ, áp cho cả thay thế do health check lẫn instance refresh. Instance do script đánh dấu unhealthy vẫn đang phục vụ, nên tạo instance thay thế trước giữ được đủ capacity (nếu instance đã hỏng hẳn và bị ALB ngừng gửi request thì capacity giảm ngay từ lúc hỏng, launch before terminating không bù được phần đó). Default instance warmup đảm bảo instance mới chưa sẵn sàng không được tính là healthy; capacity trở lại bình thường sau đó.

**Vì sao các phương án còn lại sai:**
- **A** — Trả tiền cho hai instance dư liên tục, trái ràng buộc chi phí.
- **C** — Grace period chỉ áp cho instance **mới** khởi động (bỏ qua health check ban đầu), không giữ instance hỏng phục vụ lâu hơn.
- **D** — Khi vào trạng thái terminating, instance đã bị deregister khỏi target group nên không còn nhận request; hook chỉ trì hoãn việc tắt máy.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 4.3 ASG health check và chiến lược thay thế](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#43-asg-health-check-và-chiến-lược-thay-thế-đã-kiểm-tra-docs)
