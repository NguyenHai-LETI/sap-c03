---
pack: mock-01
title: Đề thi thử 01
exam: SAP-C03
origin: imported
source: practice-exams/mock-01-exam.md
---

# Đề thi thử 01

> Sinh bởi `npm run import` từ `practice-exams/mock-01-*` — sửa ở file nguồn rồi chạy lại, đừng sửa file này.

## Q mock01-q01
- domain: design
- task: 1.1
- topic: integration
- services: SQS, DynamoDB
- tags: sqs-fifo
- difficulty: medium
- time: 144
- skills: 1.1.s1
- concept: event-driven, idempotency, ordering, delivery guarantee
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại
- source: practice-exams/mock-01-exam.md#Q1

A payments company runs a mobile wallet backend on AWS. The mobile gateway publishes a `TransferRequested` message for every transfer, and a fleet of workers debits and credits accounts. Transfers for the same wallet must be applied in the order in which they were submitted, but transfers for different wallets must be processed in parallel at roughly 8,000 messages per second. Mobile clients retry a request with the same client-generated idempotency key when they do not receive an acknowledgement, and retries have been observed up to 20 minutes after the original request. Duplicate debits are unacceptable. Which design meets these requirements?

- A. Send messages to an Amazon SQS standard queue with content-based deduplication turned on so that the queue discards retried requests. Run the workers in an Auto Scaling group that scales on the backlog per instance.
- B. Send messages to an Amazon SQS FIFO queue in high throughput mode that uses a single fixed message group ID. Use the idempotency key as the deduplication ID so that FIFO deduplication discards all retried requests.
- C. Send messages to an Amazon SQS FIFO queue in high throughput mode with the wallet ID as the message group ID. Have each worker apply the balance updates and a conditional write of the idempotency key in one Amazon DynamoDB transaction.
- D. Publish messages to an Amazon Kinesis data stream with a random partition key that spreads the load evenly across shards. Have the consumers record the sequence number of each processed record in Amazon DynamoDB and skip any number that they have already seen.

**Answer:** C

**Explanation:** Đáp án C — FIFO with wallet-ID message groups gives per-wallet ordering and parallelism, and a conditional write of the key in the same DynamoDB transaction as the balance updates covers retries that arrive after the 5-minute FIFO deduplication window.

**Domain 1 · Task 1.1 · skill 1.1.1** (event-driven, idempotency, ordering, delivery guarantee)

**Vì sao đúng:** Hai yêu cầu "thứ tự theo ví" và "song song giữa các ví" khớp đúng với `MessageGroupId` của SQS FIFO: thứ tự chỉ được đảm bảo trong từng message group, các group khác nhau chạy song song, nên dùng wallet ID (rất nhiều giá trị khác nhau) làm group ID. 8.000 msg/s vượt mức mặc định của FIFO (300 TPS/API/partition, 3.000 msg/s khi batch), vì vậy cần **high throughput mode**. Điểm bẫy là **cửa sổ dedup của FIFO chỉ 5 phút**, trong khi client retry tới 20 phút, nên consumer vẫn phải idempotent: ghi có điều kiện idempotency key (`attribute_not_exists`) **trong cùng một transaction DynamoDB** với việc cập nhật số dư. Nếu ghi key riêng rồi mới áp dụng giao dịch, worker chết giữa hai bước sẽ khiến lần xử lý lại bị coi là trùng và giao dịch bị mất.

**Vì sao các phương án khác sai:**
- A: standard queue chỉ at-least-once và best-effort ordering; content-based dedup không tồn tại ở standard queue, nên vừa mất thứ tự vừa có thể trùng.
- B: một group ID cố định biến queue thành một "làn" duy nhất, mất khả năng song song hoá (không đạt 8.000 msg/s); thêm nữa dedup 5 phút không phủ retry 20 phút.
- D: partition key ngẫu nhiên làm các giao dịch cùng một ví rải ra nhiều shard, mất thứ tự theo ví; `sequence number` do Kinesis cấp cho mỗi record, nên bản retry có sequence number khác và không dùng để dedup được.

**Tài liệu:** [Task 1.1 §1.2 SQS FIFO](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) · [§1.6 Idempotency](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại)

---

## Q mock01-q02
- domain: design
- task: 1.1
- topic: integration
- services: Data Firehose, Kinesis, Glue, S3, Kinesis Data Streams, Athena
- tags: etl, columnar-formats
- difficulty: medium
- time: 144
- skills: 1.1.s3
- concept: pipeline xử lý dữ liệu serverless
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#33-bẫy-thiết-kế-pipeline
- source: practice-exams/mock-01-exam.md#Q2

A gaming company ingests about 40,000 JSON telemetry events per second from game servers through Amazon Kinesis Data Streams. Analysts run ad hoc SQL queries over the last 90 days of data with Amazon Athena. The queries are slow and expensive because each query scans entire days of raw JSON. The data engineering team is small and wants to avoid managing clusters or writing and operating custom ETL code. Analysts can tolerate a few minutes of latency. Which solution will reduce Athena cost and latency with the LEAST operational overhead?

- A. Add an Amazon Data Firehose stream that reads from the Kinesis data stream, converts the records to Apache Parquet by using an AWS Glue Data Catalog table, applies dynamic partitioning on event date and game title, and writes to Amazon S3.
- B. Create an AWS Lambda function with an event source mapping on the stream that batches events and writes each batch as a gzip-compressed JSON file under a date prefix in Amazon S3. Run an AWS Glue crawler every five minutes to keep the table up to date.
- C. Launch an Amazon EMR cluster that runs a Spark Structured Streaming job, which reads from the stream and writes Parquet files that are partitioned by event date and game title to Amazon S3. Use EMR managed scaling to follow the load.
- D. Configure Amazon Data Firehose to deliver the raw JSON to Amazon S3 under a date prefix with a one-minute buffer. Schedule an AWS Glue Spark job every hour that rewrites the previous 90 days of data as Parquet into a second prefix.

**Answer:** A

**Explanation:** Đáp án A — Firehose converts to Parquet and partitions without code or clusters, so Athena scans far less data.

**Domain 1 · Task 1.1 · skill 1.1.3** (pipeline xử lý dữ liệu serverless)

**Vì sao đúng:** Athena tính tiền theo dữ liệu quét, nên giải pháp là chuyển sang định dạng cột (Parquet) và phân vùng. Amazon Data Firehose làm đúng việc này **không cần code và không có cụm**: đọc trực tiếp từ Kinesis Data Streams, chuyển định dạng Parquet dựa trên bảng Glue Data Catalog, **dynamic partitioning** theo ngày/tựa game, ghi vào S3. Hai tính năng này dùng chung được trên một Firehose stream; lưu ý dynamic partitioning phải bật ngay khi tạo stream. Độ trễ vài phút (buffer) chấp nhận được theo đề.

**Vì sao các phương án khác sai:**
- B: gzip JSON vẫn là định dạng hàng, Athena phải đọc cả bản ghi; batch nhỏ liên tục sinh nhiều file nhỏ (small files problem) và crawler chạy mỗi 5 phút vừa tốn vừa chậm. Lại phải viết và vận hành code Lambda.
- C: EMR chạy Spark streaming đúng kỹ thuật nhưng là cụm phải quản lý (patch, scaling, giám sát), trái yêu cầu "tránh quản lý cụm".
- D: vẫn lưu JSON thô nên truy vấn mới vẫn quét JSON cho tới khi job chạy; job giờ viết lại cả 90 ngày mỗi lần là lãng phí lớn và thêm một job phải vận hành.

**Tài liệu:** [Task 1.1 §3 Pipeline serverless](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless) · [§3.3 Bẫy thiết kế pipeline](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#33-bẫy-thiết-kế-pipeline)

---

## Q mock01-q03
- domain: design
- task: 1.1
- topic: integration
- services: IAM, Data Firehose, Lambda
- tags: event-driven, iam-policies, iam-roles
- difficulty: hard
- time: 144
- skills: 1.1.s5
- concept: định tuyến sự kiện cross-account và cross-Region
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#5-định-tuyến-sự-kiện-cross-account-và-cross-region, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#52-quy-tắc-và-bẫy-quan-trọng
- source: practice-exams/mock-01-exam.md#Q3

A company has 70 AWS accounts in one organization. Each account runs workloads in us-east-1 and eu-west-1. The security team wants every account to forward its custom application security events to a single central event bus in a dedicated Security account in us-east-1, where rules deliver the events to an Amazon Data Firehose stream and to an incident-response Lambda function. New accounts are created every week, and the team does not want to maintain a list of account IDs. Events produced in eu-west-1 must reach the same central bus. Which combination of steps will meet these requirements? (Choose TWO.)

- A. In each workload account, create a rule on the default bus that targets a custom bus in the same account. Add a second rule on that custom bus that targets the central bus, so that events flow through a chain of buses.
- B. Attach a resource-based policy to the central event bus that allows `events:PutEvents` for principals whose `aws:PrincipalOrgID` condition matches the organization ID.
- C. Create an interface VPC endpoint for Amazon EventBridge in every account, and route all `PutEvents` calls through a Transit Gateway to the Security account.
- D. In the Security account, create a Lambda function that runs every minute, assumes a role in each workload account, and pulls new events from the default bus of that account.
- E. In every workload account and in each of the two Regions, create a rule that matches the security events and uses the ARN of the central bus as its target, together with an IAM role that allows `events:PutEvents` on that bus.

**Answer:** B, E

**Explanation:** Đáp án B, E — A bus policy on aws:PrincipalOrgID plus a direct rule per account and Region targeting the central bus (hub-and-spoke) avoids account lists and multi-hop forwarding.

**Domain 1 · Task 1.1 · skill 1.1.5** (định tuyến sự kiện cross-account và cross-Region)

**Vì sao đúng:**
- **B**: account nhận (Security) sửa **resource-based policy của event bus** để cho phép cả organization bằng điều kiện `aws:PrincipalOrgID`; không cần liệt kê account, account mới tự được phép.
- **E**: mỗi account gửi tạo **rule có target là bus trung tâm** (kèm IAM role cho `events:PutEvents`), ở cả hai Region; đây là mô hình **hub-and-spoke**, mọi account gửi thẳng vào hub. Cross-Region được hỗ trợ bằng rule với target bus ở Region khác.

**Vì sao các phương án khác sai:**
- A: EventBridge **không hỗ trợ chuỗi bus nhiều chặng**: theo docs, sự kiện nhận từ account khác không được chuyển tiếp sang account thứ ba, và chuỗi ba bus trong cùng một account cũng không chuyển được tới bus thứ ba. (Docs có liệt kê mã lỗi DLQ `THIRD_ACCOUNT_HOP_DETECTED` nhưng không giải thích chi tiết, và không nói riêng về chuỗi hai bus cùng account rồi sang account khác như ở đây.) Cách chắc chắn là gửi thẳng vào hub.
- C: EventBridge là dịch vụ gửi sự kiện (push) theo rule và resource policy; interface endpoint/TGW không phải cơ chế chia sẻ sự kiện giữa account, thêm hạ tầng vô ích.
- D: EventBridge không có cơ chế "kéo" sự kiện từ default bus của account khác; tự viết Lambda polling là phi chuẩn, tốn vận hành và mất tính thời gian thực.

**Tài liệu:** [Task 1.1 §5 Cross-account và cross-Region](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#5-định-tuyến-sự-kiện-cross-account-và-cross-region) · [§5.2 Quy tắc và bẫy](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#52-quy-tắc-và-bẫy-quan-trọng)

---

## Q mock01-q04
- domain: design
- task: 1.1
- topic: integration
- services: VPC Lattice, RAM, VPC, IAM, ECS, Fargate, Lambda, EKS
- tags: offline-transfer, tls-termination, iam-roles
- difficulty: medium
- time: 144
- skills: 1.1.s7
- concept: service mesh, application networking
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào
- source: practice-exams/mock-01-exam.md#Q4

A company is breaking a monolith into services owned by three product teams, each with its own AWS account. Team A runs services on Amazon ECS with AWS Fargate, Team B runs AWS Lambda functions, and Team C runs pods on Amazon EKS. The accounts were created independently, and two of the VPCs use the same 10.0.0.0/16 CIDR block, so no network connectivity exists between them. The services must call each other by name over HTTPS. The security team requires that each service accepts calls only from specific caller IAM roles, and it wants request-level logs and metrics. The solution must not require re-addressing the VPCs or managing proxy sidecars. Which solution should the solutions architect recommend?

- A. Attach the three VPCs to a Transit Gateway that is shared through AWS RAM, and register every service in an Amazon ECS Service Connect namespace that the accounts share. Use security group rules to limit which callers can reach each service.
- B. Migrate the services to AWS App Mesh in a mesh that is shared across the three accounts. Represent the Lambda functions, ECS tasks, and EKS pods as virtual nodes, and verify callers with mutual TLS between the Envoy proxies.
- C. Put each service behind a Network Load Balancer, publish it as an AWS PrivateLink endpoint service, and create interface endpoints in the consumer VPCs. Implement the caller checks and the request logging in the code of each service.
- D. Create an Amazon VPC Lattice service network, share it through AWS RAM, and associate each VPC with it. Register each service as a Lattice service, and apply IAM auth policies to the service network and to each service.

**Answer:** D

**Explanation:** Đáp án D — VPC Lattice works across compute types and accounts with overlapping CIDRs, shares through RAM, and adds IAM auth policies without sidecars.

**Domain 1 · Task 1.1 · skill 1.1.7** (service mesh, application networking)

**Vì sao đúng:** Yêu cầu then chốt: **đa compute** (Fargate, Lambda, EKS), **đa account**, **CIDR chồng lấn**, **auth theo IAM role**, **không sidecar**. Chỉ **Amazon VPC Lattice** thoả đồng thời: lớp application networking managed ở mặt phẳng mạng, hỗ trợ CIDR chồng lấn, chia sẻ service network qua **RAM**, auth policy IAM (SigV4) ở service network và từng service, log/metric tập trung.

**Vì sao các phương án khác sai:**
- A: TGW không dùng được khi CIDR trùng (không có đường định tuyến), và ECS Service Connect chỉ dành cho dịch vụ ECS, không phủ Lambda/EKS.
- B: App Mesh đã **kết thúc hỗ trợ ngày 30/09/2026**, không dùng cho thiết kế mới; ngoài ra phải tự quản sidecar Envoy.
- C: PrivateLink là kết nối L4 một chiều, mỗi dịch vụ cần NLB + endpoint service, không có auth policy theo caller hay định tuyến L7; để mã kiểm tra caller trong từng service làm tăng vận hành và dễ sai.

**Tài liệu:** [Task 1.1 §7 Service mesh](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) · [§7.3 Chọn công cụ nào](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào)

---

## Q mock01-q05
- domain: design
- task: 1.1
- topic: integration
- services: SQS, Lambda, Aurora
- tags: sqs-dlq
- difficulty: medium
- time: 144
- skills: 1.1.s9
- concept: auto scaling cho serverless
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn
- source: practice-exams/mock-01-exam.md#Q5

An e-commerce company processes order-confirmation tasks with an AWS Lambda function that is invoked from an Amazon SQS standard queue. Each invocation writes to an Amazon Aurora PostgreSQL cluster. During flash sales the backlog grows to several million messages, Lambda scales out quickly, and Aurora CPU saturates, which causes write timeouts. Load tests show that the database stays healthy at about 40 concurrent writers. Messages must not be lost or moved to the dead-letter queue (DLQ) merely because the database is busy, and the team wants the lowest operational overhead. Which solution meets these requirements?

- A. Set the reserved concurrency of the function to 40 and keep a DLQ with `maxReceiveCount` set to 5 on the queue.
- B. Set the maximum concurrency of the function's SQS event source mapping to 40, and leave the queue settings unchanged.
- C. Buy provisioned concurrency of 40 for the function alias and keep the default event source mapping settings.
- D. Increase the visibility timeout of the queue to 12 hours so that messages stay hidden until the database has recovered.

**Answer:** B

**Explanation:** Đáp án B — Maximum concurrency on the SQS event source mapping caps parallel invocations while the extra messages stay in the queue.

**Domain 1 · Task 1.1 · skill 1.1.9** (auto scaling cho serverless)

**Vì sao đúng:** **`MaximumConcurrency` trên event source mapping của SQS** (từ 2 đến 1.000) giới hạn số invocation đồng thời của riêng queue đó; message vượt giới hạn **ở lại trong queue** chứ không bị throttle rồi quay vòng. Đặt 40 là đúng con số database chịu được, không mất message, không cần thêm thành phần.

**Vì sao các phương án khác sai:**
- A: reserved concurrency thấp hơn số poller của ESM khiến Lambda nhận message rồi bị throttle, message hiện lại, tăng `receiveCount` và bị đẩy vào DLQ sau 5 lần: đúng điều đề cấm.
- C: provisioned concurrency chỉ giữ sẵn môi trường để chống cold start, **không chặn trần**; Lambda vẫn scale vượt 40.
- D: visibility timeout chỉ quy định bao lâu message ẩn sau khi được nhận; nó không giới hạn số consumer đồng thời và 12 giờ chỉ làm message kẹt khi hàm lỗi.

**Tài liệu:** [Task 1.1 §9.1 Lambda concurrency và ESM](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn)

---

## Q mock01-q06
- domain: design
- task: 1.1
- topic: integration
- services: Lambda, DynamoDB, API Gateway, Cognito
- tags: sharding, federation
- difficulty: hard
- time: 144
- skills: 1.1.s13
- concept: multi-tenant, tenant isolation
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#132-tenant-context-với-amazon-cognito, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth
- source: practice-exams/mock-01-exam.md#Q6

A B2B SaaS provider runs a pooled multi-tenant application. An Amazon API Gateway REST API fronts Lambda functions that store the data of all tenants in a single Amazon DynamoDB table whose partition keys are prefixed with the tenant ID. Users sign in through an Amazon Cognito user pool that is federated with each customer's identity provider. A penetration test showed that a bug in application code could let an authenticated user of one tenant read the items of another tenant. The provider wants a control that keeps working even if the application code filters data incorrectly, without moving to one table per tenant. Which combination of changes will meet these requirements? (Choose TWO.)

- A. Add a pre token generation Lambda trigger to the user pool that writes a `tenant_id` claim from a trusted tenant registry, and have the backend derive the tenant only from the verified token.
- B. Add a custom attribute `custom:tenantId` that the app client may write during sign-up, include it in the ID token, and have the backend read the attribute as the tenant ID for each request.
- C. In the backend, assume a role whose policy limits `dynamodb:LeadingKeys` to the tenant ID that is passed as a session tag, and use the temporary credentials for every DynamoDB call.
- D. Create a global secondary index for each tenant, list the index ARNs in the policy of the Lambda execution role, and have the functions query the index of the tenant that is being served.
- E. Enable DynamoDB point-in-time recovery and CloudTrail data events for the table, and raise a CloudWatch alarm for the security team when an item that belongs to another tenant is read.

**Answer:** A, C

**Explanation:** Đáp án A, C — A trusted tenant claim from a pre token generation trigger plus tenant-scoped temporary credentials (LeadingKeys with session tags) enforce isolation even when code is wrong.

**Domain 1 · Task 1.1 · skill 1.1.13** (multi-tenant, tenant isolation)

**Vì sao đúng:** Đề đòi một lớp cô lập hoạt động **kể cả khi mã ứng dụng lọc sai**. "Xác thực/uỷ quyền không đồng nghĩa với cô lập", nên cần hai mắt xích:
- **A**: tenant context phải đến từ nguồn tin cậy: trigger *pre token generation* đưa claim `tenant_id` vào token từ registry; backend chỉ tin token đã xác minh, không tin tham số client.
- **C**: **IAM động**: sau khi biết tenant, `AssumeRole` với session tag/session policy để credential tạm chỉ được truy cập khoá có tiền tố của tenant (`dynamodb:LeadingKeys`). Dù code lỗi, IAM vẫn chặn truy cập chéo tenant.

**Vì sao các phương án khác sai:**
- B: custom attribute mà app client được ghi lúc đăng ký thì người dùng tự đổi được tenant ID; thuộc tính tenant phải bất biến/chỉ đọc với client.
- D: GSI mỗi tenant không scale (số GSI mỗi bảng có hạn mức) và không cô lập: role vẫn truy cập được bảng gốc.
- E: PITR và CloudTrail là kiểm soát phát hiện/khôi phục, không ngăn việc đọc chéo tenant.

**Tài liệu:** [Task 1.1 §13.2 Tenant context với Cognito](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#132-tenant-context-với-amazon-cognito) · [§13.3 Các lớp cô lập](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth)

---

## Q mock01-q07
- domain: design
- task: 1.2
- topic: ml
- services: Bedrock, IAM
- tags: multi-region, scp, iam-roles
- difficulty: medium
- time: 144
- skills: 1.2.s1
- concept: generative AI, multi-account/Region, Bedrock
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency
- source: practice-exams/mock-01-exam.md#Q7

A German insurer runs a claims-summarization application in eu-central-1 that calls Amazon Bedrock through an EU geographic inference profile for a foundation model. Policy requires that prompts and responses are never processed outside the European Union. The company wants to keep paying on-demand per-token prices and needs the extra throughput that cross-Region inference provides. The governance team applied an SCP to the application OU that denies all actions when `aws:RequestedRegion` is not eu-central-1. Since then, a growing share of `InvokeModel` calls fail with AccessDenied errors, even though the IAM role allows `bedrock:InvokeModel`. The SCP must continue to block API activity in every Region outside the EU. Which solution restores availability while keeping processing inside the EU?

- A. Call `GetInferenceProfile` to list the destination Regions of the profile, and change the SCP to allow those EU Regions while still denying all Regions outside the EU.
- B. Switch the application to a global inference profile so that Bedrock can route each request to any Region with available capacity, and update the SCP to allow the global requests.
- C. Add `bedrock:InvokeModel` to the `NotAction` list of the SCP so that the action is exempt from the Region condition, and keep the EU inference profile in the application.
- D. Purchase Provisioned Throughput for the model in eu-central-1, and call the provisioned model so that no cross-Region routing occurs and the SCP can stay unchanged.

**Answer:** A

**Explanation:** Đáp án A — Geographic profiles need every destination Region allowed by the SCP, so allow all EU destinations and keep denying non-EU Regions.

**Domain 1 · Task 1.2 · skill 1.2.1** (generative AI, multi-account/Region, Bedrock)

**Vì sao đúng:** Với **geographic inference profile** (ví dụ EU), request có thể được xử lý ở bất kỳ Region đích nào trong profile. Nếu **một** Region đích bị SCP chặn thì request thất bại dù các Region khác được phép. Cách đúng: dùng `GetInferenceProfile` để biết các Region đích, rồi cho phép đúng các Region EU đó trong SCP, vẫn chặn Region ngoài EU. Xử lý vẫn nằm trong EU, vẫn trả theo token on-demand. Lưu ý: danh sách Region đích phụ thuộc model và Region nguồn. Với các model đã kiểm tra, gọi từ eu-central-1 chỉ tới các Region thuộc EU, còn gọi từ Zurich (eu-central-2) thì có cả Zurich, không thuộc EU.

**Vì sao các phương án khác sai:**
- B: global profile có thể định tuyến ra ngoài EU, vi phạm yêu cầu residency (và còn đòi SCP cho `aws:RequestedRegion = unspecified`).
- C: đưa `bedrock:InvokeModel` vào `NotAction` làm hành động này thoát khỏi điều kiện Region, tức là mất kiểm soát với Region ngoài EU, trái yêu cầu giữ SCP chặn.
- D: Provisioned Throughput là cam kết theo giờ, trái ý muốn trả on-demand theo token và bỏ lợi ích throughput của cross-Region inference.

**Tài liệu:** [Task 1.2 §1.4 Cross-Region inference](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) · [Task 2.4 §4.4 CRIS và data residency](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency)

---

## Q mock01-q08
- domain: design
- task: 1.2
- topic: ml
- services: SNS, SageMaker
- difficulty: medium
- time: 144
- skills: 1.2.s3
- concept: ML inference trên SageMaker AI
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling
- source: practice-exams/mock-01-exam.md#Q8

A media analytics company hosts a custom computer-vision model on Amazon SageMaker AI. The model needs a GPU. Customers upload video files of up to 600 MB, and the model takes between 5 and 25 minutes to process each file. Uploads arrive in bursts during business hours, and the endpoint is idle most nights and weekends. Results must be returned shortly after each upload, but the application does not need a synchronous response; it must be notified when a result is ready. The company wants to avoid paying for GPU instances while there is no work. Which inference option meets these requirements MOST cost-effectively?

- A. A real-time inference endpoint on GPU instances with target tracking auto scaling and a minimum capacity of one instance.
- B. A Serverless Inference endpoint with 6 GB of memory and provisioned concurrency that is scheduled for business hours.
- C. A batch transform job on GPU instances that an Amazon EventBridge schedule starts once every hour to process the files uploaded to Amazon S3.
- D. An asynchronous inference endpoint that scales to zero instances when its queue is empty, with Amazon SNS completion notifications.

**Answer:** D

**Explanation:** Đáp án D — Asynchronous inference handles large payloads and long runs on GPU instances, scales to zero, and notifies through SNS.

**Domain 1 · Task 1.2 · skill 1.2.3** (ML inference trên SageMaker AI)

**Vì sao đúng:** **Asynchronous Inference** hợp cả bốn dữ kiện: payload lớn (tới 1 GB), thời gian xử lý dài (tới 1 giờ), chạy trên instance có GPU, và có thể **scale về 0** khi không có yêu cầu; kết quả ghi ra S3 và thông báo qua SNS. Trả tiền GPU chỉ khi có việc.

**Vì sao các phương án khác sai:**
- A: real-time endpoint luôn có tối thiểu 1 instance GPU chạy cả ban đêm/cuối tuần, và không hợp payload/thời gian xử lý như vậy.
- B: Serverless Inference **không hỗ trợ GPU** và RAM tối đa 6 GB; không phù hợp mô hình cần GPU.
- C: batch transform chạy theo lô, bắt đầu theo lịch mỗi giờ nên kết quả bị trễ không đáp ứng "trả kết quả ngay sau mỗi lần upload", và không có thông báo theo từng yêu cầu.

**Tài liệu:** [Task 1.2 §3.1 So sánh các tuỳ chọn inference](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) · [§3.2 Autoscaling](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

---

## Q mock01-q09
- domain: design
- task: 1.2
- topic: ml
- services: S3, Bedrock, EventBridge
- difficulty: medium
- time: 144
- skills: 1.2.s1
- concept: Bedrock: chế độ dung lượng và giá
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc
- source: practice-exams/mock-01-exam.md#Q9

A legal-technology company must generate summaries and classification labels for about 3 million archived contracts by using a foundation model on Amazon Bedrock. The input documents are already stored in Amazon S3. The job runs once per quarter, results are needed within 24 hours, and no user waits for individual responses. The model does not need to be customized, and the company wants the lowest possible cost. Which approach is MOST cost-effective?

- A. Purchase Provisioned Throughput for the model with a one-month commitment, and send `InvokeModel` requests from a fleet of AWS Fargate tasks that read the contracts from Amazon S3.
- B. Call the Converse API with the priority service tier from a fleet of AWS Fargate tasks so that the work completes as fast as possible, and write the results to Amazon S3.
- C. Split the prompts into JSONL files in Amazon S3, run them as Amazon Bedrock batch inference jobs that write to Amazon S3, and use EventBridge to track completion.
- D. Use on-demand `InvokeModel` calls with cross-Region inference, and parallelize the requests over the S3 objects with an AWS Step Functions Distributed Map state.

**Answer:** C

**Explanation:** Đáp án C — Bedrock batch inference on S3 is asynchronous and cheaper than on-demand for large non-interactive workloads.

**Domain 1 · Task 1.2 · skill 1.2.1** (Bedrock: chế độ dung lượng và giá)

**Vì sao đúng:** Khối lượng lớn, không cần realtime, hạn chót 24 giờ, chạy mỗi quý, không tuỳ biến model: đúng mẫu **batch inference** (JSONL từ S3, kết quả ra S3, bất đồng bộ, thông báo qua EventBridge). Mỗi job có hạn mức số record (mặc định 100.000, tăng được) nên 3 triệu hợp đồng phải chia thành nhiều job. Theo trang giá, với các model được hỗ trợ batch rẻ hơn on-demand khoảng 50%.

**Vì sao các phương án khác sai:**
- A: Provisioned Throughput tính tiền theo giờ cho model unit đến khi xoá, rất lãng phí cho một job mỗi quý.
- B: service tier `priority` là mức nhanh nhất và **đắt hơn** on-demand; đề không cần tốc độ.
- D: on-demand (kể cả cross-Region inference) trả giá đầy đủ theo token; song song hoá bằng Distributed Map thêm chi phí điều phối mà không giảm giá token.

**Tài liệu:** [Task 1.2 §1.3 Các chế độ dung lượng và giá](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc)

---

## Q mock01-q10
- domain: design
- task: 1.3
- topic: networking
- services: Direct Connect, Transit Gateway, Site-to-Site VPN
- tags: dx-resiliency
- difficulty: medium
- time: 144
- skills: 1.3.s1
- concept: hybrid connectivity có dự phòng
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan
- source: practice-exams/mock-01-exam.md#Q10

A retailer is connecting two on-premises data centers to 35 VPCs in 12 AWS accounts in us-east-1. The VPCs are attached to a Transit Gateway that is owned by the network account. The workloads need a design that survives the loss of an entire AWS Direct Connect location and meets a 99.99% availability objective. The security team also requires that traffic automatically falls back to an encrypted path if all Direct Connect paths fail, without any manual route changes. Which design meets these requirements?

- A. Order a link aggregation group (LAG) of four 10 Gbps dedicated connections at a single Direct Connect location. Attach a private virtual interface directly to the Transit Gateway, and add a BGP-based Site-to-Site VPN to the Transit Gateway as backup.
- B. Order two dedicated connections on separate devices at each of two Direct Connect locations. Use transit virtual interfaces to a Direct Connect gateway that is associated with the Transit Gateway, and add a BGP-based Site-to-Site VPN that advertises the same prefixes.
- C. Order two dedicated connections at each of two Direct Connect locations, create a public virtual interface on each, and build IPsec VPN tunnels over them to the Transit Gateway. Remove all other connectivity so that every path is encrypted.
- D. Order two dedicated connections at the same Direct Connect location on separate devices and create a transit virtual interface on each. Add a Site-to-Site VPN that advertises more specific prefixes than the Direct Connect paths so that failover is immediate.

**Answer:** B

**Explanation:** Đáp án B — Two connections on separate devices at each of two Direct Connect locations with transit VIFs, plus a same-prefix BGP VPN, meet the 99.99% model and fall back automatically.

**Domain 1 · Task 1.3 · skill 1.3.1** (hybrid connectivity có dự phòng)

**Vì sao đúng:** SLA 99,99% và "chịu mất cả location" = mô hình **maximum resiliency** của Direct Connect Resiliency Toolkit: ít nhất **4 kết nối** trên **từ 2 location trở lên**, mỗi location ít nhất 2 kết nối trên thiết bị riêng (1 kết nối mỗi location chỉ là mức high resiliency, SLA 99,9%). Vì có 35 VPC sau Transit Gateway, cần **transit VIF → Direct Connect gateway → TGW**. Đường dự phòng mã hoá: Site-to-Site VPN BGP vào cùng TGW quảng bá **cùng prefix**; TGW ưu tiên route từ DX, khi mọi DX mất thì route VPN tự xuất hiện, không cần thao tác tay.

**Vì sao các phương án khác sai:**
- A: LAG cùng một location không chống được mất location; **private VIF không gắn trực tiếp vào TGW** (phải dùng transit VIF).
- C: public VIF + VPN cho mã hoá, nhưng toàn bộ phụ thuộc DX, không có đường độc lập khi DX hỏng; "remove all other connectivity" loại luôn fallback.
- D: hai kết nối cùng location chỉ là mô hình dev/test (không chống mất location); và quảng bá prefix **cụ thể hơn** qua VPN làm VPN luôn thắng DX theo longest prefix match, tức là bẫy cấu hình.

**Tài liệu:** [Task 1.3 §1.3 Mô hình dự phòng](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit) · [§1.4 DX gateway, TGW và thứ tự ưu tiên route](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan)

---

## Q mock01-q11
- domain: design
- task: 1.3
- topic: networking
- services: Amazon MQ
- tags: multi-az
- difficulty: medium
- time: 144
- skills: 1.3.s3
- concept: hiện đại hoá hệ thống legacy, Amazon MQ
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp
- source: practice-exams/mock-01-exam.md#Q11

A logistics company runs a Java and .NET fleet-tracking platform whose components exchange messages through Apache ActiveMQ in its own data center, using OpenWire and AMQP 1.0 clients. The company is migrating the application servers to AWS over six months, in waves, and cannot modify the client libraries or the message formats during the migration. Components on premises and components on AWS must keep exchanging messages throughout the migration, and the team wants a managed broker with Multi-AZ availability. Which approach meets these requirements with the LEAST application change?

- A. Create an Amazon MQ for ActiveMQ broker in active/standby mode across two Availability Zones, link it to the on-premises broker as a network of brokers, and move clients in waves.
- B. Replace ActiveMQ with Amazon SQS FIFO queues and Amazon SNS FIFO topics, rewrite the clients to use the AWS SDK, and let on-premises components reach the queues through interface VPC endpoints.
- C. Deploy a Multi-AZ Amazon MSK cluster, use MSK Connect with an ActiveMQ source connector to mirror messages to Kafka topics, and have the migrated AWS workloads consume from those topics with Kafka clients.
- D. Create an Amazon EventBridge event bus and an EventBridge Pipe that reads from the on-premises ActiveMQ broker, and use rules on the bus to route the messages to the migrated components on AWS.

**Answer:** A

**Explanation:** Đáp án A — Amazon MQ for ActiveMQ keeps OpenWire/AMQP clients unchanged, and a network of brokers lets both sides exchange messages during migration.

**Domain 1 · Task 1.3 · skill 1.3.3** (hiện đại hoá hệ thống legacy, Amazon MQ)

**Vì sao đúng:** Ràng buộc quyết định là **không đổi client library và định dạng message** với giao thức OpenWire/AMQP. **Amazon MQ for ActiveMQ** là broker managed giữ nguyên các giao thức chuẩn (JMS, AMQP, OpenWire…), có chế độ **active/standby đa AZ**. Trong giai đoạn chuyển tiếp, **network of brokers** nối broker on-prem với broker trên AWS qua DX/VPN để hai phía trao đổi message liên tục, rồi chuyển từng wave producer/consumer.

**Vì sao các phương án khác sai:**
- B: SQS/SNS không nói OpenWire/AMQP; phải viết lại client bằng AWS SDK, trái ràng buộc.
- C: MSK là Kafka; client phải đổi sang giao thức Kafka và connector chỉ mirror một chiều, không giữ được hợp đồng giao thức cũ.
- D: EventBridge Pipes nhận từ các nguồn như SQS, Kinesis, DynamoDB Streams, Amazon MQ (không phải broker tự quản on-prem) và không cung cấp OpenWire/AMQP cho client; đây là dịch vụ định tuyến sự kiện, không thay broker legacy.

**Tài liệu:** [Task 1.3 §3.1 Công cụ và vai trò](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò) · [§3.2 Mẫu kiến trúc hay gặp](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp)

---

## Q mock01-q12
- domain: design
- task: 1.3
- topic: networking
- services: Outposts, EC2, EKS, EBS
- difficulty: medium
- time: 144
- skills: 1.3.s5
- concept: hybrid compute: Outposts, Local Zones, EKS/ECS Anywhere
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#5-mẫu-hybrid-compute-skill-135-mới-ở-c03, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere
- source: practice-exams/mock-01-exam.md#Q12

A semiconductor manufacturer needs to run an inference service that analyzes images from factory-floor cameras and must return a result within 8 ms. A customer contract prohibits storing the images or any block storage volumes outside the factory. The plant has no staff to maintain servers, and the company wants AWS to deliver, install, monitor, and replace the hardware while it keeps using the same EC2 and EKS APIs that it uses in the Region. The plant's WAN link to the Region goes down for several hours a few times per year, and workloads that are already running must continue during those outages. Which solution should the solutions architect choose?

- A. Deploy the workload on Amazon EC2 instances in an AWS Local Zone in the nearest metro area, and connect the plant to the Local Zone with AWS Direct Connect.
- B. Install Amazon EKS Hybrid Nodes on servers that the company buys for the plant, join them to an Amazon EKS cluster in the Region, and keep the images on local disks.
- C. Install an AWS Outposts rack at the plant, run the workload on Amazon EC2 or an Amazon EKS local cluster on the Outpost, and use EBS volumes on the Outpost.
- D. Run Amazon ECS Anywhere on company-owned servers at the plant, register them as external instances with a cluster in the Region, and keep the images on local disks.

**Answer:** C

**Explanation:** Đáp án C — Outposts rack keeps EBS data and compute on site with AWS-operated hardware and keeps running if the service link is lost.

**Domain 1 · Task 1.3 · skill 1.3.5** (hybrid compute: Outposts, Local Zones, EKS/ECS Anywhere)

**Vì sao đúng:** Các từ khoá: **AWS giao/lắp/vận hành phần cứng**, **dữ liệu và volume không được rời nhà máy**, **API EC2/EKS như trong Region**, **vẫn chạy khi mất đường WAN**. Đó là **Outposts rack**: EC2, EKS node, EBS nằm tại site, AWS vận hành phần cứng, control plane ở Region qua **service link**; khi mất service link, EC2 instance và EBS volume đang chạy vẫn chạy, còn lệnh launch/start/stop/terminate chỉ có hiệu lực sau khi kết nối phục hồi. Nếu dùng EKS, chọn **local cluster** (control plane nằm trên Outpost), vì extended cluster có control plane ở Region nên ứng dụng có thể gián đoạn. Outposts vẫn cần kết nối về Region, không dành cho môi trường ngắt kết nối lâu dài.

**Vì sao các phương án khác sai:**
- A: Local Zone là cơ sở của AWS trong metro, dữ liệu **ra khỏi nhà máy** và không đảm bảo độ trễ 8 ms; Local Zones không giải quyết "dữ liệu phải ở trong cơ sở của tôi".
- B: EKS Hybrid Nodes chạy trên phần cứng **do công ty tự mua và vận hành**, và cần đường kết nối ổn định tới control plane trên Region.
- D: ECS Anywhere cũng chạy trên phần cứng của công ty (tự vận hành) và cần liên lạc với ECS/SSM; không có load balancer, không phải giải pháp "AWS lo phần cứng".

**Tài liệu:** [Task 1.3 §5 Hybrid compute](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#5-mẫu-hybrid-compute-skill-135-mới-ở-c03) · [§5.1 Outposts](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) · [§5.3 EKS Anywhere / Hybrid Nodes / ECS Anywhere](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere)

---

## Q mock01-q13
- domain: design
- task: 1.4
- topic: networking
- services: Direct Connect, Transit Gateway, VPC
- tags: dx-resiliency
- difficulty: medium
- time: 144
- skills: 1.4.s1
- concept: multi-VPC, TGW, phân đoạn
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#31-security-group-và-network-acl
- source: practice-exams/mock-01-exam.md#Q13

A company operates 60 VPCs in 25 accounts, all attached to a single Transit Gateway in us-east-1 that uses the default route table. Production VPCs must not be able to reach non-production VPCs. Both environments must reach a shared-services VPC (DNS and package mirrors) and the on-premises network over a Direct Connect gateway attachment. New VPCs are onboarded every week, and the network team wants the segmentation to be enforced centrally with the fewest changes per new VPC. Which solution meets these requirements?

- A. In every production VPC, add security group rules that deny the CIDR ranges of the non-production VPCs. Keep the ranges in a managed prefix list that the rules reference, and have the VPC owners add the same rules to each production VPC that is onboarded.
- B. Keep the default route table for all attachments, and add a blackhole static route for each non-production CIDR range so that traffic to those VPCs is dropped. Add another blackhole route for each non-production VPC that is onboarded later.
- C. Replace the Transit Gateway with VPC peering between each spoke VPC and the shared-services VPC. Associate the Direct Connect gateway with a virtual private gateway in the shared-services VPC, and route on-premises traffic from the spokes through that VPC.
- D. Disable default association and propagation. Associate each spoke with a Prod or NonProd route table, and shared services and Direct Connect with a Shared table. Propagate shared services and Direct Connect into Prod and NonProd, and all spokes into Shared.

**Answer:** D

**Explanation:** Đáp án D — Separate Transit Gateway route tables with controlled association and propagation segment prod from non-prod while sharing services and on-premises.

**Domain 1 · Task 1.4 · skill 1.4.1** (multi-VPC, TGW, phân đoạn)

**Vì sao đúng:** **Route table của TGW là công cụ phân đoạn**: mỗi attachment *associate* với đúng một route table (quyết định nó nhìn thấy đích nào) và *propagate* route vào nhiều route table (quyết định ai học được route của nó). Tắt default association/propagation, tạo RT-Prod, RT-NonProd, RT-Shared. Spoke prod/non-prod chỉ thấy shared và on-prem (do shared và DX gateway propagate vào RT của chúng), không thấy nhau. VPC mới chỉ cần associate với RT môi trường và propagate vào RT-Shared nên ít thay đổi nhất.

**Vì sao các phương án khác sai:**
- A: security group **chỉ có Allow**, không có Deny; muốn chặn theo CIDR phải dùng NACL/route, và cấu hình mỗi VPC không phải "enforce tập trung".
- B: blackhole trong **một** route table áp cho mọi attachment, nên chặn luôn cả traffic hợp lệ non-prod ↔ non-prod; và phải thêm route cho mỗi VPC mới.
- C: VPC peering không bắc cầu: spoke không thể đi qua VPC shared-services để dùng kết nối Direct Connect của VPC đó, nên mất đường tới on-prem; mỗi VPC mới còn cần thêm một peering và route ở cả hai phía.

**Tài liệu:** [Task 1.4 §1.3 Transit Gateway](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) · [§3.1 Security group và NACL](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#31-security-group-và-network-acl)

---

## Q mock01-q14
- domain: design
- task: 1.4
- topic: networking
- services: Network Firewall, Transit Gateway, VPC
- tags: compliance, tls-termination
- difficulty: medium
- time: 144
- skills: 1.4.s3
- concept: kiểm tra và lọc lưu lượng mạng
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb
- source: practice-exams/mock-01-exam.md#Q14

A financial services company has 80 VPCs in 30 accounts that are connected through a Transit Gateway. Compliance requires that all outbound internet traffic and all VPC-to-VPC traffic is inspected by a stateful firewall that can allow only approved domain names (based on TLS SNI) and apply intrusion prevention signatures. A central egress VPC with NAT gateways is already attached to the Transit Gateway. The network team is small. It does not want to build, patch, or scale firewall appliances or maintain a dedicated inspection VPC, and it wants one policy that is managed centrally. Which solution meets these requirements with the LEAST operational overhead?

- A. Deploy third-party firewall appliances in an Auto Scaling group behind a Gateway Load Balancer in an inspection VPC, and route traffic from the Transit Gateway through Gateway Load Balancer endpoints in each Availability Zone.
- B. Create an AWS Network Firewall firewall with a stateful domain-list rule group and AWS managed intrusion prevention rules, attach it to the Transit Gateway as a network function attachment, and route the spoke traffic to it.
- C. Configure Amazon Route 53 Resolver DNS Firewall with a domain allow list, associate the rule group with every VPC through AWS Firewall Manager, and add network ACLs that deny all other outbound traffic from the spokes.
- D. Build an inspection VPC with AWS Network Firewall endpoints in each Availability Zone, attach the VPC to the Transit Gateway without appliance mode enabled, and define the domain and intrusion prevention rules in one firewall policy.

**Answer:** B

**Explanation:** Đáp án B — Network Firewall attached natively to the Transit Gateway provides managed stateful domain filtering and IPS with no inspection VPC or appliances.

**Domain 1 · Task 1.4 · skill 1.4.3** (kiểm tra và lọc lưu lượng mạng)

**Vì sao đúng:** Yêu cầu: firewall **stateful**, lọc theo **domain (TLS SNI)**, **IPS**, **không tự quản appliance hay inspection VPC**, chính sách tập trung. **AWS Network Firewall** có stateful domain-list rule group và managed rule group; từ 2025 có **network function attachment** nối thẳng vào TGW: AWS dựng tài nguyên, **tự bật appliance mode**, không cần VPC inspection. TGW phải được chia sẻ qua RAM nếu firewall ở account khác. Đây là mô hình ít vận hành nhất cho cả egress và east-west. Firewall chỉ kiểm tra lưu lượng; đường ra internet vẫn đi qua NAT gateway ở egress VPC có sẵn. Domain-list rule group phải đặt `HOME_NET` theo CIDR của các spoke VPC.

**Vì sao các phương án khác sai:**
- A: GWLB + appliance bên thứ ba là lựa chọn khi **bắt buộc** dùng thiết bị của vendor; đề cấm tự xây/patch/scale appliance và inspection VPC.
- C: DNS Firewall chỉ lọc truy vấn DNS (không thấy lưu lượng tới IP trực tiếp, không có IPS), NACL stateless chỉ lọc theo CIDR; không thoả "lọc theo SNI + IPS".
- D: vẫn dùng inspection VPC (phải quản lý) và **thiếu appliance mode**, nên phản hồi có thể về AZ khác, firewall stateful bỏ gói (luồng bất đối xứng).

**Tài liệu:** [Task 1.4 §3.2 AWS Network Firewall](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [§3.3 GWLB](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb)

---

## Q mock01-q15
- domain: design
- task: 1.4
- topic: networking
- services: Global Accelerator, ALB
- tags: dr-multi-site
- difficulty: medium
- time: 144
- skills: 1.4.s5
- concept: định tuyến lưu lượng toàn cầu multi-Region
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#54-mẫu-multi-region-và-chọn-công-cụ
- source: practice-exams/mock-01-exam.md#Q15

A SaaS provider exposes a REST API and a WebSocket API to enterprise customers. The APIs run behind Application Load Balancers in us-east-1 and eu-west-1 in an active-active configuration. Several customers restrict outbound traffic with firewall rules that allow only a small, fixed set of destination IP addresses, and they will not accept a list of IP ranges that changes. The availability target requires that traffic fails over to the healthy Region within about one minute, regardless of DNS caching in customers' resolvers. Responses are dynamic and cannot be cached. Which solution meets these requirements?

- A. Create an AWS Global Accelerator standard accelerator with a TCP 443 listener and an endpoint group for the ALB in each Region, and give customers its two static IP addresses.
- B. Create Amazon Route 53 latency-based CNAME records for both ALBs with health checks and a TTL of 10 seconds, and give customers the DNS name to use in their firewall rules.
- C. Create an Amazon CloudFront distribution with caching disabled and an origin group that contains both ALBs, and publish the CloudFront IP address ranges to customers.
- D. Assign Elastic IP addresses to a Network Load Balancer in each Region that forwards to the ALB, and use Route 53 failover records with health checks to select the healthy Region.

**Answer:** A

**Explanation:** Đáp án A — Global Accelerator provides two static anycast IPs and health-based failover that does not depend on DNS caching.

**Domain 1 · Task 1.4 · skill 1.4.5** (định tuyến lưu lượng toàn cầu multi-Region)

**Vì sao đúng:** Ba ràng buộc loại trừ lẫn nhau: **IP tĩnh duy nhất cho allowlist**, **failover ≤ 1 phút không phụ thuộc DNS cache**, **nội dung động (không cache)**, giao thức TCP (REST + WebSocket). **Global Accelerator** cấp 2 địa chỉ anycast tĩnh, health check loại endpoint lỗi mà không qua DNS, đưa traffic vào edge gần nhất rồi đi trên backbone AWS tới ALB khoẻ mạnh; endpoint group theo Region.

**Vì sao các phương án khác sai:**
- B: Route 53 trả IP của ALB (không cố định) và failover phụ thuộc TTL và cache của resolver/client, không đảm bảo trong một phút.
- C: dải IP công bố của CloudFront lớn và thay đổi, không phù hợp allowlist. CloudFront có hỗ trợ WebSocket và có Anycast static IP, nhưng phương án này không dùng Anycast static IP; ngoài ra origin failover chỉ áp dụng cho `GET`/`HEAD`/`OPTIONS`, không cho `POST`/`PUT` của REST API.
- D: EIP trên NLB mỗi Region cho IP cố định nhưng là **hai bộ IP khác nhau** (mỗi Region một bộ) và failover vẫn dựa DNS (TTL/cache).

**Tài liệu:** [Task 1.4 §5.3 Global Accelerator](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) · [§5.4 Chọn công cụ](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#54-mẫu-multi-region-và-chọn-công-cụ)

---

## Q mock01-q16
- domain: design
- task: 1.5
- topic: database
- services: S3, Athena, Redshift
- tags: cdc-replication, data-lake, columnar-formats, snapshots
- difficulty: medium
- time: 144
- skills: 1.5.s1
- concept: data lake và lakehouse, Iceberg
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables
- source: practice-exams/mock-01-exam.md#Q16

A fintech company ingests change data capture (CDC) events from many operational databases into an Amazon S3 data lake. A nightly job rewrites whole Parquet partitions to apply updates and deletes, so the data is stale for most of the day. A new regulation also requires that the records of a customer who asks for erasure are deleted within 72 hours without rewriting the full dataset. Analysts query the data with Amazon Athena and Amazon Redshift. The platform team wants to stop running its own compaction and snapshot-cleanup jobs. Which solution meets these requirements with the LEAST operational overhead?

- A. Keep the Parquet layout in a general purpose bucket, enable S3 Versioning, and tag the objects that contain the records to be erased. Use S3 Lifecycle rules with a tag filter to expire those objects and their noncurrent versions.
- B. Convert the lake to AWS Lake Formation governed tables, use their transaction API to apply the CDC updates and deletes, and rely on the automatic compaction of governed tables to keep the Athena queries efficient.
- C. Load the CDC events into a provisioned Multi-AZ Amazon Redshift cluster, apply the updates and deletes to Redshift tables with `MERGE`, and run a daily `UNLOAD` to Amazon S3 so that the Athena users can query a Parquet copy of the data.
- D. Store the data as Apache Iceberg tables in Amazon S3 Tables, apply the CDC with `MERGE` and `DELETE` through Athena or Spark, and rely on automatic maintenance with snapshot and unreferenced-file retention shortened to meet the deadline.

**Answer:** D

**Explanation:** Đáp án D — Iceberg tables on S3 Tables support row-level MERGE and DELETE with managed compaction and snapshot cleanup, with retention shortened so erased data is physically removed in time.

**Domain 1 · Task 1.5 · skill 1.5.1** (data lake và lakehouse, Iceberg)

**Vì sao đúng:** Cần **upsert/xoá từng dòng** (CDC, quyền được xoá) mà không viết lại toàn bộ dữ liệu và **hết việc tự chạy compaction**. **Apache Iceberg** cho `MERGE/DELETE` ACID, snapshot isolation; **S3 Tables** (table bucket) làm **bảo trì tự động** (compaction, snapshot management, xoá file mồ côi) và tích hợp Glue Data Catalog/Lake Formation, Athena và Redshift đều đọc được.

**Lưu ý:** `DELETE` mới chỉ xoá về mặt logic; dữ liệu cũ còn trong snapshot. S3 Tables mặc định giữ snapshot **120 giờ** (`MaximumSnapshotAge`) rồi giữ object noncurrent thêm **10 ngày** (`NoncurrentDays`), nên muốn đáp ứng hạn 72 giờ phải rút ngắn hai thiết lập này.

**Vì sao các phương án khác sai:**
- A: versioning và lifecycle thao tác ở mức **object**, không xoá được một số dòng bên trong file Parquet.
- B: Lake Formation **governed tables đã ngừng hỗ trợ** (hết hạn 31/12/2024); đáp án hiện đại cho ACID trên data lake là Iceberg.
- C: đưa dữ liệu vào Redshift rồi `UNLOAD` hằng ngày vẫn là bản sao cũ cho Athena và thêm pipeline; trái mục tiêu giảm vận hành và dữ liệu tươi.

**Tài liệu:** [Task 1.5 §1.2 Apache Iceberg và S3 Tables](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables)

---

## Q mock01-q17
- domain: design
- task: 1.5
- topic: database
- services: DynamoDB, Redshift
- tags: streaming-ingestion, dynamodb-capacity, etl
- difficulty: hard
- time: 144
- skills: 1.5.s3
- concept: chọn database theo workload
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing
- source: practice-exams/mock-01-exam.md#Q17

An online ticketing company is building the event catalog and seat-hold service for a new platform. Reads and writes are by known key (event ID and seat ID) and need single-digit millisecond latency. Traffic is idle for days and then jumps by 100 times within minutes when popular events go on sale, and the team does not want to plan capacity or manage servers. Business analysts also need near-real-time SQL reporting with joins across the seat data and other datasets, and this reporting workload must not affect the performance of the operational store. Which combination of services meets these requirements? (Choose TWO.)

- A. Amazon DynamoDB in on-demand capacity mode as the operational store for the catalog and seat holds.
- B. Amazon Aurora PostgreSQL with Aurora Auto Scaling read replicas as the operational store.
- C. Amazon ElastiCache for Valkey as the primary data store, with daily snapshots to Amazon S3.
- D. A zero-ETL integration from DynamoDB to Amazon Redshift for the analytics workload.
- E. Amazon QuickSight direct queries that run `Scan` operations against the DynamoDB table during business hours.

**Answer:** A, D

**Explanation:** Đáp án A, D — DynamoDB on-demand serves key-based access with no capacity planning, and zero-ETL to Redshift isolates analytics from the operational table.

**Domain 1 · Task 1.5 · skill 1.5.3** (chọn database theo workload)

**Vì sao đúng:**
- **A**: truy cập theo khoá đã biết, độ trễ một chữ số ms, tải đột biến 100 lần, không muốn lập kế hoạch dung lượng → **DynamoDB on-demand** (serverless, tự co giãn). Lưu ý thực tế: on-demand đáp ứng tức thì tới **gấp đôi đỉnh trước đó**; vượt quá trong vòng 30 phút vẫn có thể bị throttle, nên trước đợt mở bán lớn có thể pre-warm bằng **warm throughput**.
- **D**: phân tích có join, gần real-time, không ảnh hưởng store vận hành → **zero-ETL từ DynamoDB sang Redshift**: không tự dựng pipeline, đọc trên bản sao ở Redshift nên cô lập tải.

**Vì sao các phương án khác sai:**
- B: Aurora chỉ có một writer và co giãn replica không xử lý nổi cú tăng 100 lần ghi trong vài phút; phải quản lý dung lượng/kết nối.
- C: ElastiCache là cache với replica bất đồng bộ, snapshot định kỳ; dùng làm store chính có thể mất ghi (nếu cần bền thì mới là MemoryDB), và không phục vụ báo cáo SQL có join.
- E: `Scan` toàn bảng từ BI tiêu tốn RCU và làm ảnh hưởng chính bảng vận hành, ngược yêu cầu cô lập.

**Tài liệu:** [Task 1.5 §3.2 Bảng chọn database](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) · [§3.4 DynamoDB](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) · [§1.4 Zero-ETL](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing)

---

## Q mock01-q18
- domain: design
- task: 1.5
- topic: database
- services: FSx, S3, EC2
- tags: fsx-lustre
- difficulty: medium
- time: 144
- skills: 1.5.s5
- concept: kiến trúc lưu trữ theo mẫu truy cập
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ
- source: practice-exams/mock-01-exam.md#Q18

A visual-effects studio renders frames on a cluster of 400 Amazon EC2 compute-optimized Linux instances. The source assets (about 300 TB) are stored in Amazon S3. Each render job reads many large files with high parallel throughput and needs sub-millisecond latency, and it writes the finished frames back to S3. The studio needs the shared file system only for the duration of a project, which lasts several weeks, and wants to minimize storage cost. S3 remains the source of truth, so the file system does not need to provide extra data durability. Which storage design is MOST cost-effective?

- A. Amazon EFS with Elastic throughput and the Standard storage class, mounted on all instances and filled from S3 by AWS DataSync before each job.
- B. An Amazon FSx for NetApp ONTAP Multi-AZ file system with capacity pool tiering, mounted over NFS and filled from S3 by AWS DataSync at the start of the project.
- C. An Amazon FSx for Lustre scratch file system linked to the S3 bucket by a data repository association that lazy-loads files and exports frames to S3.
- D. Amazon EBS io2 Block Express volumes with Multi-Attach enabled across the 400 instances, filled from S3 at the start of the project.

**Answer:** C

**Explanation:** Đáp án C — FSx for Lustre scratch linked to S3 delivers sub-millisecond parallel throughput at the lowest cost for temporary data.

**Domain 1 · Task 1.5 · skill 1.5.5** (kiến trúc lưu trữ theo mẫu truy cập)

**Vì sao đúng:** HPC/render, nhiều trăm node đọc song song thông lượng rất cao, độ trễ dưới ms, dữ liệu gốc ở S3, dùng tạm vài tuần → **FSx for Lustre**. Chế độ **scratch** (không nhân bản, rẻ nhất) là hợp lý vì S3 là nguồn sự thật; liên kết S3 (data repository association) tải file khi cần (lazy) và xuất kết quả về S3.

**Vì sao các phương án khác sai:**
- A: EFS có độ trễ đọc khoảng 1 ms và ghi khoảng 2,7 ms (theo docs), không đạt yêu cầu dưới ms; phải đồng bộ DataSync trước mỗi job, thêm chi phí và thời gian.
- B: FSx for ONTAP Multi-AZ trả tiền cho độ bền/HA và tính năng đa giao thức mà workload không cần; đắt hơn.
- D: EBS Multi-Attach chỉ trong cùng AZ, tối đa 16 instance gắn đồng thời (đề cần 400), chỉ dùng cho io1/io2 với ứng dụng nhận biết cluster, không phải file system chia sẻ.

**Tài liệu:** [Task 1.5 §5.5 FSx: bốn biến thể](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) · [§5.1 Chọn loại lưu trữ](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ)

---

## Q mock01-q19
- domain: design
- task: 1.5
- topic: database
- services: S3, Lake Formation, RAM, IAM, Glue, Athena
- tags: data-lake
- difficulty: hard
- time: 144
- skills: 1.5.s7
- concept: data catalog và chia sẻ dữ liệu xuyên account
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh
- source: practice-exams/mock-01-exam.md#Q19

The central data platform account of a retail group owns an Amazon S3 data lake that is cataloged in the AWS Glue Data Catalog. Fourteen business-unit accounts in the same AWS Organization must query curated tables with Amazon Athena. The tables contain PII columns that only analysts with an approved role in each business unit may see, and the PII columns differ from table to table. The platform team wants to grant access by data classification rather than table by table, does not want to copy data, and wants each business unit to decide which of its own users get access. Which combination of actions meets these requirements? (Choose TWO.)

- A. Create an S3 bucket policy that allows each business-unit account to read the curated prefixes, and use Athena workgroups in each account to hide the PII columns from users without an approved role.
- B. Use scheduled AWS Glue ETL jobs to write a copy of each table with the PII columns masked to an S3 bucket in each business-unit account, and catalog the copies there for Athena.
- C. Register the S3 locations with AWS Lake Formation, assign LF-Tags such as `classification=pii` to databases, tables, and columns, and grant LF-tag expressions to the business-unit accounts or OU through AWS RAM.
- D. Share the Glue Data Catalog with a catalog resource policy that grants `glue:GetTable` to the organization, and filter the PII columns with IAM policies in each business-unit account.
- E. In each business-unit account, create resource links to the shared databases, and have the data lake administrator of that account grant permissions on them to its own IAM principals.

**Answer:** C, E

**Explanation:** Đáp án C, E — LF-Tag grants shared through RAM give column-level access by classification without copies, and local resource links let each business unit re-grant to its own principals.

**Domain 1 · Task 1.5 · skill 1.5.7** (data catalog và chia sẻ dữ liệu xuyên account)

**Vì sao đúng:**
- **C**: **Lake Formation + LF-Tags (LF-TBAC)**: đăng ký S3 location, gắn thẻ `classification` lên database/bảng/cột (cột kế thừa từ bảng, ghi đè được), cấp quyền theo biểu thức thẻ cho account hoặc OU qua **RAM**. Quyền theo phân loại thay vì từng bảng, ẩn cột PII khác nhau mỗi bảng, **không copy dữ liệu**.
- **E**: engine tích hợp (Athena) cần **resource link** trong catalog của account nhận; **data lake admin của account nhận** cấp lại quyền cho principal nội bộ, nên mỗi business unit tự quyết định ai được dùng.

**Vì sao các phương án khác sai:**
- A: bucket policy chỉ ở mức object/prefix, không có quyền cột; workgroup không phải cơ chế phân quyền dữ liệu.
- B: tạo bản sao đã che cho 14 account là copy dữ liệu và thêm ETL vận hành, trái yêu cầu.
- D: Glue catalog resource policy dùng IAM thuần, không có quyền cột/hàng; lọc PII bằng IAM policy từng account không làm được.

**Tài liệu:** [Task 1.5 §7.2 Mô hình quyền Lake Formation](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền) · [§7.3 Chia sẻ xuyên account](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation) · [§7.4 So sánh cách chia sẻ](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh)

---

## Q mock01-q20
- domain: secure
- task: 2.1
- topic: security
- services: IAM Identity Center
- tags: federation
- difficulty: medium
- time: 144
- skills: 2.1.s1
- concept: federation, IAM Identity Center, SCIM
- refs: D2-bao-mat-governance/2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài
- source: practice-exams/mock-01-exam.md#Q20

A company with 140 AWS accounts uses AWS IAM Identity Center with Okta as the external identity provider. Okta provisions users and groups to Identity Center by using SCIM. Exactly one year after the integration was configured, the security team notices that new hires do not appear in Identity Center and that group membership changes made in Okta over the past two weeks are not reflected. Users who already exist can still sign in through the AWS access portal. No changes were made to the SAML application or to any permission set. What is the MOST likely cause, and what should the team do?

- A. The SAML signing certificate in the Okta application has expired. Upload the new metadata file to Identity Center.
- B. The SCIM access token has expired. Generate a new token in Identity Center and update the provisioning configuration in Okta.
- C. Permission sets must be re-provisioned after group changes. Re-provision every permission set to the 140 accounts.
- D. The Identity Center directory is out of sync with AWS Organizations. Run a directory sync from the Organizations console of the management account.

**Answer:** B

**Explanation:** Đáp án B — SCIM access tokens expire after one year, which stops provisioning while existing sign-in keeps working.

**Domain 2 · Task 2.1 · skill 2.1.1** (federation, IAM Identity Center, SCIM)

**Vì sao đúng:** Triệu chứng: user cũ vẫn đăng nhập được (SAML còn hoạt động) nhưng user/group mới và thay đổi **không được đồng bộ**, và sự cố xảy ra đúng **một năm** sau khi cấu hình. **Access token SCIM của Identity Center có hiệu lực 1 năm**; hết hạn thì provisioning dừng (AWS có nhắc từ 90 ngày trước). Cách xử lý: tạo token mới ở Identity Center và cập nhật trong cấu hình provisioning của Okta.

**Vì sao các phương án khác sai:**
- A: chứng chỉ SAML hết hạn sẽ làm **đăng nhập** thất bại cho mọi người, trái với dữ kiện user cũ vẫn vào được.
- C: re-provision permission set chỉ cần khi **đổi permission set**; thay đổi user/group đến từ IdP qua SCIM, không liên quan.
- D: Identity Center với external IdP không có thao tác "directory sync từ Organizations"; nguồn sự thật là IdP qua SCIM.

**Tài liệu:** [Task 2.1 §1.3 SCIM và nguồn danh tính ngoài](D2-bao-mat-governance/2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài)

---

## Q mock01-q21
- domain: secure
- task: 2.1
- topic: security
- services: IAM, Lambda, ECS, S3, DynamoDB, Organizations
- tags: iam-roles, permission-boundaries
- difficulty: medium
- time: 144
- skills: 2.1.s3
- concept: least privilege, permissions boundary
- refs: D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn, D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu
- source: practice-exams/mock-01-exam.md#Q21

A software company wants application teams to create the IAM roles for their own Lambda functions and Amazon ECS tasks without raising a ticket. The security team insists that no role created this way can ever have more permissions than a defined baseline (access only to the team's own S3 prefixes and DynamoDB tables, and no IAM or Organizations actions), even if a developer attaches the `AdministratorAccess` managed policy to the role. Developers must not be able to remove or edit the baseline mechanism. Which solution meets these requirements?

- A. Attach an SCP to the OU of the application accounts that allows only Amazon S3 and Amazon DynamoDB actions in place of the default `FullAWSAccess` policy, and let developers create roles and attach any managed policy to them.
- B. Give developers `iam:CreateRole` and `iam:AttachRolePolicy`, keep the role definitions in a Git repository, and use IAM Access Analyzer policy validation in the CI/CD pipeline to reject changes that contain over-permissive policies.
- C. Create a permissions boundary policy for the baseline. Let developers create roles and attach or put role policies only when `iam:PermissionsBoundary` equals its ARN, and explicitly deny removing the boundary or editing the policy.
- D. Require developers to pass a session policy that restricts the session to the baseline permissions every time Lambda or Amazon ECS assumes one of the new roles, and review the role sessions in AWS CloudTrail for exceptions.

**Answer:** C

**Explanation:** Đáp án C — A permissions boundary enforced through an iam:PermissionsBoundary condition (and protected from removal) caps every role developers create.

**Domain 2 · Task 2.1 · skill 2.1.3** (least privilege, permissions boundary)

**Vì sao đúng:** **Permissions boundary** là trần quyền của một role: quyền hiệu lực là giao của identity policy và boundary, nên dù gắn `AdministratorAccess` role vẫn không vượt baseline. Mẫu uỷ quyền an toàn: cho dev `iam:CreateRole`, `AttachRolePolicy`, `PutRolePolicy` **chỉ khi** điều kiện `iam:PermissionsBoundary` bằng ARN boundary đã duyệt, cộng **Deny** xoá boundary khỏi role và sửa chính boundary policy.

**Vì sao các phương án khác sai:**
- A: SCP là trần cho **cả account**, và allow-list chỉ S3/DynamoDB sẽ chặn luôn `iam:CreateRole` của chính developer; không giải quyết bài toán "mỗi role không vượt baseline".
- B: Access Analyzer validation trong CI/CD là kiểm soát phát hiện/đi trước deploy, có thể bị bỏ qua (tạo role trực tiếp bằng console/CLI), không phải trần cưỡng chế.
- D: session policy do bên gọi truyền khi assume; dịch vụ như Lambda/ECS assume role không kèm session policy của bạn, nên không thể ép.

**Tài liệu:** [Task 2.1 §3.4 Permissions boundary](D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) · [§3.1 Công thức đánh giá policy](D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu)

---

## Q mock01-q22
- domain: secure
- task: 2.1
- topic: security
- services: IAM, S3, CloudTrail, Systems Manager
- tags: key-rotation, iam-roles
- difficulty: hard
- time: 144
- skills: 2.1.s5
- concept: workload identity hybrid, IAM Roles Anywhere
- refs: D2-bao-mat-governance/2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere, D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws
- source: practice-exams/mock-01-exam.md#Q22

A manufacturer runs 300 on-premises servers that upload production data to Amazon S3 by using IAM user access keys stored in configuration files. The keys have not been rotated in years. The company operates an internal public key infrastructure (a Microsoft enterprise CA) that already issues an X.509 certificate to every server. The security team requires short-lived credentials, per-server attribution in AWS CloudTrail, and no long-term secrets on the servers. The solution must not depend on an AWS Systems Manager hybrid activation. Which combination of steps will meet these requirements? (Choose TWO.)

- A. Rotate the IAM user access keys every 30 days with an AWS Lambda function, store the new keys in AWS Secrets Manager, and have each server copy its key to the configuration file.
- B. Create an IAM Roles Anywhere trust anchor for the internal CA certificate and a profile for an IAM role that trusts `rolesanywhere.amazonaws.com` with conditions on the certificate subject.
- C. Create an Amazon Cognito identity pool that accepts the server certificates as an authentication provider, and have each server exchange its certificate for temporary credentials.
- D. Configure the AWS SDK profile on each server with a `credential_process` that calls `aws_signing_helper` with the certificate and private key of the server.
- E. Register the servers as Systems Manager managed instances through a hybrid activation, and use the temporary credentials of the SSM Agent in the upload scripts.

**Answer:** B, D

**Explanation:** Đáp án B, D — A Roles Anywhere trust anchor and profile with aws_signing_helper as credential_process turn existing certificates into short-lived credentials.

**Domain 2 · Task 2.1 · skill 2.1.5** (workload identity hybrid, IAM Roles Anywhere)

**Vì sao đúng:** Server on-prem đã có chứng chỉ X.509 từ CA nội bộ, nên dùng **IAM Roles Anywhere**:
- **B**: **trust anchor** tham chiếu chứng chỉ CA nội bộ; **profile** chọn role (kèm session policy nếu cần); trust policy của role tin `rolesanywhere.amazonaws.com` và nên thêm điều kiện theo thuộc tính chứng chỉ (CN/SAN thành principal tag).
- **D**: trên server, `aws_signing_helper` làm `credential_process` cho SDK: ký request bằng private key, nhận credential tạm; source identity lấy từ CN nên CloudTrail biết từng server.

**Vì sao các phương án khác sai:**
- A: xoay khoá 30 ngày vẫn là **credential dài hạn** nằm trên server.
- C: Cognito identity pool không nhận chứng chỉ X.509 làm provider cho workload máy chủ (đó là việc của Roles Anywhere); Cognito cũng ngoài ý đồ workload identity này.
- E: đề loại trừ hybrid activation; credential SSM Agent cũng không dành cho ứng dụng gọi S3, và không dùng PKI sẵn có.

**Tài liệu:** [Task 2.1 §5 IAM Roles Anywhere](D2-bao-mat-governance/2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere) · [§5.2 Chọn giải pháp cho workload ngoài AWS](D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

---

## Q mock01-q23
- domain: secure
- task: 2.1
- topic: security
- services: IAM Identity Center
- tags: federation
- difficulty: medium
- time: 144
- skills: 2.1.s3
- concept: ABAC, session tag
- refs: D2-bao-mat-governance/2.1-identity-federation.md#36-abac-với-session-tag, D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm
- source: practice-exams/mock-01-exam.md#Q23

A company runs 30 project teams in a single AWS account. The company uses IAM Identity Center with an external identity provider that supplies a `Project` attribute for each user. Today the security team maintains 30 nearly identical permission sets, one per project, with resource ARNs hard-coded to that project's resources. Every resource carries a `Project` tag. The company wants one permission set that lets engineers manage only the resources that are tagged with their own project, and it must prevent engineers from gaining access to other projects by changing tags. Which solution meets these requirements?

- A. Enable attributes for access control and map `Project` to a session tag. In one permission set, allow actions when `aws:ResourceTag/Project` equals `${aws:PrincipalTag/Project}`, and deny changes to the `Project` tag key.
- B. Generate the 30 permission sets from an infrastructure as code template that takes the project name as a parameter, and have a pipeline re-provision all of them whenever a project is added or changes.
- C. Create one permission set, and have the access portal pass a session policy at sign-in that is built from the `Project` attribute and restricts the session to the resources of the engineer's project.
- D. Create one permission set that allows all actions on resources that have a `Project` tag, and use an AWS Config rule with an Amazon SNS topic to alert the security team to cross-project access after the fact.

**Answer:** A

**Explanation:** Đáp án A — ABAC through Identity Center attributes and a ResourceTag/PrincipalTag condition needs one permission set, and denying tag changes prevents self-escalation.

**Domain 2 · Task 2.1 · skill 2.1.3** (ABAC, session tag)

**Vì sao đúng:** **ABAC**: Identity Center có **attributes for access control**, chuyển thuộc tính `Project` từ IdP thành session tag (`aws:PrincipalTag/Project`). Một permission set duy nhất dùng điều kiện `aws:ResourceTag/Project = ${aws:PrincipalTag/Project}`. Vì ABAC chỉ an toàn nếu chỉ người được phép mới đổi tag, thêm **Deny** hành động sửa tag `Project` (đặc biệt `TagResource`/`CreateTags`) để chặn tự leo thang.

**Vì sao các phương án khác sai:**
- B: vẫn là 30 permission set cần re-provision mỗi lần đổi; chỉ tự động hoá việc tạo, không giải quyết gốc vấn đề.
- C: access portal không truyền session policy tuỳ ý khi đăng nhập; cơ chế đúng là attribute-based/session tag.
- D: cho phép mọi action trên mọi resource có tag `Project` thì mọi project đều thấy nhau; Config rule chỉ phát hiện sau khi sự cố đã xảy ra.

**Tài liệu:** [Task 2.1 §3.6 ABAC với session tag](D2-bao-mat-governance/2.1-identity-federation.md#36-abac-với-session-tag) · [§1.2 IAM Identity Center](D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm)

---

## Q mock01-q24
- domain: secure
- task: 2.2
- topic: security
- services: Glue, IAM, S3, KMS
- tags: iam-policies, sse-kms
- difficulty: medium
- time: 144
- skills: 2.2.s1
- concept: mã hoá at rest với customer managed key, cross-account
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá
- source: practice-exams/mock-01-exam.md#Q24

A data engineering account (Account B) runs an AWS Glue job that reads objects from an Amazon S3 bucket in the data producer account (Account A). The bucket policy in Account A already allows the Glue job role in Account B to read the objects. The job fails with an AWS KMS access denied error when it reads objects that are encrypted with SSE-KMS by using a customer managed key in Account A. The security team does not want to grant use of the key to more principals than necessary. What should a solutions architect do?

- A. Re-encrypt the objects with the AWS managed key `aws/s3` in Account A, edit the key policy to share that key with Account B, and allow `kms:Decrypt` in the IAM policy of the Glue job role.
- B. Add a statement to the bucket policy in Account A that allows `kms:Decrypt` and `kms:DescribeKey` for the Glue job role, and keep the key policy and the IAM policy of the role unchanged.
- C. Add an IAM policy to the Glue job role in Account B that allows `kms:Decrypt` on the key, and make no change in Account A because the bucket policy already trusts the role.
- D. In Account A, allow the Glue job role to call `kms:Decrypt` and `kms:DescribeKey` in the key policy. In Account B, allow the role `kms:Decrypt` on the full key ARN in an IAM policy.

**Answer:** D

**Explanation:** Đáp án D — Cross-account KMS use needs both the key policy in the key account and an IAM policy on the full key ARN in the calling account.

**Domain 2 · Task 2.2 · skill 2.2.1** (mã hoá at rest với customer managed key, cross-account)

**Vì sao đúng:** Dùng CMK ở account khác cần **cả hai phía**: (1) **key policy** ở Account A cho phép principal/Account B; (2) **IAM policy** ở Account B cho phép action KMS trên **ARN đầy đủ** của key. Cấp cho đúng **role Glue** thay vì cả account root là cách giữ least privilege. Bucket policy chỉ lo quyền S3, không cấp quyền KMS.

**Vì sao các phương án khác sai:**
- A: **AWS managed key không chia sẻ cross-account** được (không sửa key policy); phải dùng CMK.
- B: bucket policy không phải nơi cấp quyền cho KMS key.
- C: thiếu key policy ở Account A cho phép; IAM policy bên B một mình không đủ vì key policy là cửa chính bắt buộc.

**Tài liệu:** [Task 2.2 §1.5 KMS xuyên account](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account) · [§1.4 Key policy, IAM policy, grants](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá)

---

## Q mock01-q25
- domain: secure
- task: 2.2
- topic: security
- services: CloudHSM
- difficulty: medium
- time: 144
- skills: 2.2.s3
- concept: HSM chuyên dụng, CloudHSM
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store
- source: practice-exams/mock-01-exam.md#Q25

A payments processor must generate and store its card-issuing master keys in single-tenant hardware security modules (HSMs) that are validated at FIPS 140-2 Level 3 or FIPS 140-3 Level 3, where only the company's own staff can manage the keys and the HSM users. The application is a Java service that uses the Java Cryptography Extension (JCE) provider interface, and the HSM service must remain available if an Availability Zone fails. The keys do not need to be used by other AWS services. Which solution meets these requirements?

- A. AWS KMS customer managed keys with key policies that restrict administration to the company's staff, and multi-Region keys for availability.
- B. An AWS CloudHSM cluster with at least two HSMs in different Availability Zones, accessed through the JCE provider, with HSM users managed by the company.
- C. An AWS CloudHSM cluster with a single HSM, accessed through the JCE provider, using automatic cluster backups to recover from an Availability Zone failure.
- D. An AWS KMS external key store that is backed by an HSM in the company's data center and accessed through a highly available XKS proxy.

**Answer:** B

**Explanation:** Đáp án B — CloudHSM is single-tenant FIPS-validated and supports JCE, and two or more HSMs in different AZs remove the single point of failure.

**Domain 2 · Task 2.2 · skill 2.2.3** (HSM chuyên dụng, CloudHSM)

**Vì sao đúng:** "**Single-tenant**, FIPS 140-2/3 Level 3, **chỉ nhân sự công ty quản lý khoá và user HSM**, JCE" → **AWS CloudHSM** (hỗ trợ PKCS#11, JCE, OpenSSL, CNG; user HSM nằm ngoài IAM, AWS không nhìn thấy khoá). Chịu lỗi AZ → cluster có **từ 2 HSM trở lên ở các AZ khác nhau** (khoá tự đồng bộ giữa các HSM). AWS khuyến nghị ít nhất 3 HSM ở các AZ khác nhau nếu cần độ bền cho khoá mới tạo.

**Vì sao các phương án khác sai:**
- A: KMS là multi-tenant do AWS quản lý, không đáp ứng "HSM dành riêng, công ty quản lý user"; multi-Region key chỉ là sao chép khoá giữa Region.
- C: một HSM là **điểm lỗi đơn**; backup giúp khôi phục nhưng không giữ dịch vụ sẵn sàng khi mất AZ.
- D: XKS dùng khi đề yêu cầu khoá **nằm ngoài AWS**; đề không yêu cầu vậy, và thêm phụ thuộc độ trễ/độ sẵn sàng của hệ thống ngoài; KMS API cũng không phải JCE provider cho HSM.

**Tài liệu:** [Task 2.2 §3 CloudHSM](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) · [§1.7 Custom key store và XKS](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store)

---

## Q mock01-q26
- domain: secure
- task: 2.2
- topic: security
- services: KMS, DynamoDB
- tags: dynamodb-global-tables, multi-region
- difficulty: medium
- time: 144
- skills: 2.2.s1
- concept: customer managed key, multi-Region keys
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk, D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws
- source: practice-exams/mock-01-exam.md#Q26

A healthcare SaaS company encrypts sensitive fields on the client side by using the AWS Encryption SDK with an AWS KMS key before it writes the data to Amazon DynamoDB. The table is replicated between us-east-1 and us-west-2 with global tables for disaster recovery. During DR tests, the company found that fields written in us-east-1 cannot be decrypted in us-west-2 without a call to AWS KMS in us-east-1, which would be unavailable during a real Regional event. The company can use a new KMS key for data that it writes from now on, and a separate project will migrate the existing items. For newly written data, the application in either Region must be able to decrypt it without any cross-Region call and without re-encrypting it after replication. What should the solutions architect do?

- A. Enable automatic rotation on the existing single-Region key, copy the key ARN to the application configuration in us-west-2, and allow the us-west-2 role in the key policy.
- B. Create a separate customer managed key in us-west-2, and run a Lambda function that decrypts new items as they replicate and re-encrypts them under the us-west-2 key.
- C. Create a multi-Region primary key in us-east-1 and replicate it to us-west-2. Encrypt new data with this key, and have the application decrypt with the key in its own Region.
- D. Remove the client-side encryption and rely on DynamoDB server-side encryption with AWS owned keys, which are automatically available in both Regions.

**Answer:** C

**Explanation:** Đáp án C — A multi-Region key shares key ID and material across Regions, so a replica key decrypts newly written ciphertext locally.

**Domain 2 · Task 2.2 · skill 2.2.1** (customer managed key, multi-Region keys)

**Vì sao đúng:** **Multi-Region key** là tập primary + replica có **cùng key ID (`mrk-`) và cùng key material**, dùng thay thế nhau: mã hoá ở Region A, giải mã ở Region B **mà không gọi KMS xuyên Region và không mã hoá lại**. Đây là đúng trường hợp phát huy của MRK: **client-side encryption** (AWS Encryption SDK, DynamoDB Encryption Client) và DR.

Lưu ý: **không thể chuyển một single-Region key đang có thành multi-Region key**. Dữ liệu cũ muốn giải mã được ở us-west-2 phải được mã hoá lại dưới MRK (đề đã tách việc này thành dự án di chuyển riêng).

**Vì sao các phương án khác sai:**
- A: rotation không đổi key ID, không tạo bản sao ở Region khác; us-west-2 vẫn phải gọi key ở us-east-1.
- B: key riêng ở us-west-2 có material khác, nên phải giải mã rồi mã hoá lại (đúng điều đề cấm) và vẫn cần gọi key us-east-1 khi giải mã.
- D: bỏ client-side encryption làm mất yêu cầu mã hoá phía client; AWS owned key không cho kiểm soát/audit.

**Tài liệu:** [Task 2.2 §1.3 Multi-Region keys](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk) · [§1.6 Rotation](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws)

---

## Q mock01-q27
- domain: secure
- task: 2.3
- topic: management
- services: Control Tower
- difficulty: medium
- time: 144
- skills: 2.3.s1
- concept: cấu trúc tổ chức, landing zone, Account Factory
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#23-account-factory-account-factory-customization-aft-cfct, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#14-landing-zone-là-gì
- source: practice-exams/mock-01-exam.md#Q27

A company has an existing AWS Organization with 45 accounts that were created manually. The company wants a governed multi-account environment with preventive and detective guardrails and automated account provisioning. The platform team standardizes on Terraform and Git, requires that every new account request goes through a pull request with a reviewable history, and wants account-specific customizations to run automatically after an account is created. The team wants to avoid building the landing zone from scratch. Which solution meets these requirements with the LEAST operational overhead?

- A. Set up AWS Control Tower in the existing organization, enroll the existing accounts, and deploy Account Factory for Terraform (AFT) in a dedicated account, with account requests as Terraform files in Git.
- B. Build a custom landing zone in which AWS CodeBuild jobs apply Terraform files from Git, call the AWS Organizations API to create the accounts, and attach SCPs and AWS Config rules to each OU.
- C. Set up AWS Control Tower, use the built-in Account Factory through the AWS Service Catalog console, and have requesters submit a ticket that the platform team reviews for each new account.
- D. Set up AWS Control Tower and deploy Customizations for AWS Control Tower (CfCT), which creates the accounts from a manifest file in the repository and customizes them by using Terraform modules.

**Answer:** A

**Explanation:** Đáp án A — Control Tower with enrolled accounts provides the guardrails, and AFT turns account requests into Terraform files in Git.

**Domain 2 · Task 2.3 · skill 2.3.1** (cấu trúc tổ chức, landing zone, Account Factory)

**Vì sao đúng:** "Có sẵn organization 45 account", "guardrail + tự động hoá cấp account", "ít vận hành nhất", "không xây từ đầu" → **AWS Control Tower** (đăng ký OU và enroll account hiện có). "Yêu cầu **Terraform + Git + PR**, tuỳ biến sau khi tạo" → **Account Factory for Terraform (AFT)**: account request là file Terraform, `git push` kích hoạt tạo/tuỳ biến; AFT cần một AFT management account riêng.

**Vì sao các phương án khác sai:**
- B: tự dựng landing zone là tối đa công vận hành, ngược "không xây từ đầu".
- C: Account Factory dựng trên Service Catalog là mô hình ticket/console, không có GitOps Terraform; chỉ tuỳ biến vừa phải.
- D: **CfCT** triển khai CloudFormation StackSets và SCP tuỳ biến qua CodePipeline; nó không tạo account từ manifest và không dùng Terraform.

**Tài liệu:** [Task 2.3 §2.3 Account Factory, AFC, AFT, CfCT](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#23-account-factory-account-factory-customization-aft-cfct) · [§1.4 Landing zone là gì](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#14-landing-zone-là-gì)

---

## Q mock01-q28
- domain: secure
- task: 2.3
- topic: management
- services: Organizations, RAM, Transit Gateway
- difficulty: hard
- time: 144
- skills: 2.3.s3
- concept: chia sẻ tài nguyên xuyên account, RAM, Transit Gateway
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#42-tài-nguyên-hay-ra-đề
- source: practice-exams/mock-01-exam.md#Q28

A network account in an AWS Organization owns a Transit Gateway. More than 120 member accounts, organized in OUs, must be able to attach their VPCs to it. The security team does not want account owners to accept invitations, and accounts that join those OUs later must receive access automatically. Trusted access for AWS RAM was enabled by using the Organizations console, but when the network team creates a resource share, the RAM console does not offer the organization or its OUs as principals. Which combination of actions resolves the problem? (Choose TWO.)

- A. Send a resource share invitation from AWS RAM to every member account, and ask the account owners to accept it in the RAM console.
- B. Attach a resource-based policy to the Transit Gateway that allows access when `aws:PrincipalOrgID` matches the organization ID.
- C. From the management account, enable sharing with AWS Organizations in AWS RAM (`enable-sharing-with-aws-organization`).
- D. Recreate the resource share in the network account, and list the account IDs of all 120 member accounts as the principals.
- E. In the network account, create a resource share for the Transit Gateway with the ARNs of the OUs (or of the organization) as principals.

**Answer:** C, E

**Explanation:** Đáp án C, E — Sharing with Organizations must be enabled from the management account, and the share must target the OU or organization ARNs to avoid invitations.

**Domain 2 · Task 2.3 · skill 2.3.3** (chia sẻ tài nguyên xuyên account, RAM, Transit Gateway)

**Vì sao đúng:**
- **C**: chỉ bật trusted access trong Organizations (`enable-aws-service-access`) là **chưa đủ**: management account phải chạy **`ram enable-sharing-with-aws-organization`** (tạo SLR `AWSServiceRoleForResourceAccessManager`). Chưa làm bước này thì RAM không cho chọn organization/OU làm principal.
- **E**: sau đó, tạo resource share ở network account với principal là **ARN của OU hoặc organization** và tài nguyên là TGW. Trong cùng organization **không có invitation**, account mới vào OU tự có quyền.

**Vì sao các phương án khác sai:**
- A: lời mời chỉ dùng khi chia sẻ **ngoài** organization; đề không muốn account owner phải chấp nhận.
- B: Transit Gateway được chia sẻ qua RAM chứ không có resource-based policy kiểu `PrincipalOrgID` như S3/KMS.
- D: liệt kê 120 account ID không tự phủ account tương lai, và không giải quyết gốc vấn đề (chưa bật sharing với Organizations).

**Tài liệu:** [Task 2.3 §4.1 RAM: cách hoạt động](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động) · [§4.2 Tài nguyên hay ra đề](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#42-tài-nguyên-hay-ra-đề)

---

## Q mock01-q29
- domain: secure
- task: 2.3
- topic: management
- services: AWS Config, S3, Systems Manager
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.3.s5
- concept: giám sát tuân thủ tự động: Config, conformance pack
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung
- source: practice-exams/mock-01-exam.md#Q29

A company with 90 accounts in an AWS Organization must continuously verify that Amazon S3 buckets are encrypted and not publicly accessible, and it must automatically remediate non-compliant buckets. The security team needs to see the compliance results in one place. The company wants to avoid using the management account for day-to-day operations, and new accounts must be covered automatically. AWS Config is already enabled in all accounts and Regions in use. Which solution meets these requirements with the LEAST operational overhead?

- A. Create an organization-wide AWS Config aggregator in the management account, deploy the S3 managed rules to the member accounts from the aggregator, and start the automatic remediation of non-compliant buckets from the aggregated view.
- B. Deploy an AWS CloudFormation StackSet from the management account that creates the Config rules and a remediation Lambda function in each account, and trigger it for new accounts with a custom EventBridge rule.
- C. Use AWS CloudTrail Lake queries across the organization to detect bucket policy changes, run a scheduled Lambda function in each account to remediate the buckets, and send the results to a central dashboard.
- D. Make a Security account the delegated administrator for AWS Config, deploy an organization conformance pack with the S3 rules and Systems Manager Automation remediation, and view compliance in an organization aggregator there.

**Answer:** D

**Explanation:** Đáp án D — A delegated administrator can deploy organization conformance packs with remediation, and an organization aggregator gives a read-only central view.

**Domain 2 · Task 2.3 · skill 2.3.5** (giám sát tuân thủ tự động: Config, conformance pack)

**Vì sao đúng:** **Phân biệt aggregator (xem) và organization conformance pack/rule (triển khai).** Ủy quyền Config cho account Security (delegated administrator) để tránh dùng management account; `PutOrganizationConformancePack` triển khai rule S3 (mã hoá, public access) kèm **remediation qua SSM Automation** cho mọi account (account mới vào tổ chức tự nhận), và **organization aggregator** cho góc nhìn tập trung. Ít vận hành nhất vì là cơ chế native.

**Vì sao các phương án khác sai:**
- A: aggregator **chỉ đọc**, không triển khai rule hay remediation.
- B: tự dựng StackSet + Lambda + EventBridge là làm lại thứ organization conformance pack đã có, nhiều vận hành.
- C: CloudTrail Lake không còn nhận khách hàng mới từ 31/05/2026, và tự viết Lambda mỗi account là tăng vận hành; nó cũng chỉ phát hiện thay đổi policy chứ không đánh giá cấu hình liên tục.

**Tài liệu:** [Task 2.3 §6.1 AWS Config rules](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) · [§3.3 Config aggregator](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung)

---

## Q mock01-q30
- domain: secure
- task: 2.3
- topic: management
- services: CloudFormation, EBS, AWS Config, Control Tower
- tags: db-encryption
- difficulty: hard
- time: 144
- skills: 2.3.s1
- concept: guardrails của Control Tower: preventive, detective, proactive
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails
- source: practice-exams/mock-01-exam.md#Q30

A company uses AWS Control Tower with OUs named Production and Sandbox. Developers deploy infrastructure to Production through AWS CloudFormation. The security team wants to (1) reject any CloudFormation deployment that would create an unencrypted Amazon EBS volume, by evaluating the template before any resource is provisioned, and (2) find the unencrypted EBS volumes that already exist in the Production OU and show them on the Control Tower dashboard. Which combination of controls should the team enable on the Production OU? (Choose TWO.)

- A. A detective control that blocks the creation of non-compliant resources when it detects them while a stack is being deployed.
- B. A proactive control that evaluates the CloudFormation template for EBS encryption by using CloudFormation Hooks.
- C. A proactive control that scans the existing EBS volumes in the OU and reports non-compliance on the Control Tower dashboard.
- D. A detective control, implemented as an AWS Config rule, that evaluates the EBS volumes that exist in the OU.
- E. An elective guidance control that applies to every OU automatically, so no control has to be enabled.

**Answer:** B, D

**Explanation:** Đáp án B, D — A proactive control (CloudFormation Hooks) blocks bad templates before provisioning, and a detective Config rule finds existing volumes.

**Domain 2 · Task 2.3 · skill 2.3.1** (guardrails của Control Tower: preventive, detective, proactive)

**Vì sao đúng:** Ba kiểu control theo **thời điểm tác động**:
- **B**: **proactive control** (dựa trên **CloudFormation Hooks**) kiểm template **trước khi** tạo tài nguyên; vi phạm thì không provision: đúng yêu cầu (1).
- **D**: **detective control** (AWS Config rule) đánh giá tài nguyên **đã tồn tại** và hiện kết quả non-compliant trên dashboard: đúng yêu cầu (2).

**Vì sao các phương án khác sai:**
- A: detective control **không chặn**, chỉ phát hiện sau khi tạo; muốn chặn phải dùng preventive (SCP) hoặc proactive.
- C: proactive control **không quét tài nguyên đã tồn tại**; đó là việc của detective.
- E: *elective* là mức khuyến nghị (guidance), không phải cơ chế; control phải được bật trên OU, không có control tự áp mọi OU (chỉ mandatory mới luôn bật).

**Tài liệu:** [Task 2.3 §2.2 Controls (guardrails)](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails)

---

## Q mock01-q31
- domain: secure
- task: 2.3
- topic: management
- services: Security Hub, Organizations, AWS Config
- tags: multi-region
- difficulty: medium
- time: 144
- skills: 2.3.s5
- concept: Security Hub CSPM, quản trị tập trung
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#62-security-hub-cspm-quản-trị-tập-trung, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi
- source: practice-exams/mock-01-exam.md#Q31

A company with 200 accounts in AWS Organizations wants to enable AWS Security Hub CSPM with the CIS AWS Foundations Benchmark in all accounts and in the three Regions it uses. The security team wants a central view of findings and security scores in one Region, automatic enablement for accounts that are created in the future, and one consistent configuration that is managed centrally. AWS Config recording is already enabled in all accounts and Regions. Which approach is recommended with the LEAST operational overhead?

- A. Enable Security Hub CSPM and the CIS standard manually in each account and Region, invite each account as a member of the Security account, and repeat the steps for every new account.
- B. Designate a delegated administrator for Security Hub CSPM, enable cross-Region aggregation to a home Region, and attach a Security Hub CSPM policy that enables the CIS standard to the organization root.
- C. Deploy AWS Config conformance packs for the CIS benchmark in every account and Region, and send the evaluation results to an S3 bucket in the Security account for reporting with Amazon Athena.
- D. Enable Security Hub CSPM and the CIS standard in the management account only, turn on cross-Region aggregation, and rely on the organization trail to collect the findings of the member accounts.

**Answer:** B

**Explanation:** Đáp án B — A delegated administrator, cross-Region aggregation, and a Security Hub CSPM policy in Organizations give centralized, automatic configuration.

**Domain 2 · Task 2.3 · skill 2.3.5** (Security Hub CSPM, quản trị tập trung)

**Vì sao đúng:** Chuẩn hiện hành: **delegated administrator** cho Security Hub CSPM, **cross-Region aggregation** gom finding/điểm bảo mật về home Region, và dùng **Security Hub CSPM policy (declarative policy) của Organizations** để bật dịch vụ, tiêu chuẩn (CIS), control cho cả tổ chức, kể cả account tạo sau. Config recording đã bật (CSPM cần Config vì phần lớn control chạy trên Config service-linked rule). Ít vận hành nhất.

**Vì sao các phương án khác sai:**
- A: bật tay và mời từng account (200 account × 3 Region) không bền vững, không tự động cho account mới.
- C: conformance pack CIS trong Config cho kiểm tra, nhưng không có điểm bảo mật, finding gộp và cross-Region aggregation như Security Hub CSPM; và triển khai từng account là nhiều việc.
- D: bật ở management account (nơi không nên chạy công cụ hằng ngày) không tự bật cho member account; org trail là log API, không thu finding CSPM.

**Tài liệu:** [Task 2.3 §6.2 Security Hub CSPM: quản trị tập trung](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#62-security-hub-cspm-quản-trị-tập-trung) · [§6.3 CSPM và Security Hub mới](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi)

---

## Q mock01-q32
- domain: secure
- task: 2.4
- topic: security
- services: KMS, S3, CloudTrail
- tags: compliance, iam-policies, sse-kms
- difficulty: hard
- time: 144
- skills: 2.4.s1
- concept: bảo vệ dữ liệu: mã hoá, kiểm soát truy cập, audit log
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#11-khung-ba-chân-của-data-protection, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên
- source: practice-exams/mock-01-exam.md#Q32

A healthcare company stores protected health information (PHI) in an Amazon S3 bucket in a workload account of its AWS Organization. Compliance requires that: the security team can see every use of the encryption key and can disable the key instantly; no principal outside the organization can access the data even if a developer misconfigures a bucket policy; and every read of a PHI object is recorded for audits. Which combination of steps will meet these requirements? (Choose THREE.)

- A. Encrypt the objects with SSE-KMS by using a customer managed key whose key policy separates the key administrators from the key users.
- B. Rely on the default SSE-S3 encryption, and enable S3 server access logging on the bucket with a separate log bucket as the target.
- C. Attach a resource control policy (RCP) that denies S3 actions when `aws:PrincipalOrgID` is not the organization ID, excluding AWS service principals.
- D. Attach an SCP to the workload OU that denies `s3:PutBucketPolicy` and `s3:PutBucketAcl` to every principal except the security role.
- E. Enable AWS CloudTrail data events for the bucket and deliver the logs to a bucket in the Log Archive account.

**Answer:** A, C, E

**Explanation:** Đáp án A, C, E — A customer managed key gives per-use audit and disable, an RCP enforces the organization identity perimeter, and data events record each read.

**Domain 2 · Task 2.4 · skill 2.4.1** (bảo vệ dữ liệu: mã hoá, kiểm soát truy cập, audit log)

**Vì sao đúng:** Ba yêu cầu ứng với "ba chân" của data protection:
- **A (encryption)**: **SSE-KMS với customer managed key** cho phép thấy từng lần dùng khoá trong CloudTrail và disable key ngay; key policy tách key administrator và key user.
- **C (access control)**: **RCP** là trần quyền cho **tài nguyên**, áp cho mọi principal kể cả ngoài organization; mẫu Deny với `aws:PrincipalOrgID` (loại trừ service principal bằng `aws:PrincipalIsAWSService`) giữ vững ngay cả khi developer cấu hình sai bucket policy.
- **E (audit)**: **CloudTrail data events** cho S3 ghi từng `GetObject`; đẩy về bucket Log Archive để bất biến.

**Vì sao các phương án khác sai:**
- B: SSE-S3 (AWS-owned) không cho audit từng lần dùng khoá hay thu hồi quyền dùng; server access log không phải audit trail chuẩn cho kiểm toán (best-effort).
- D: **SCP không áp lên principal ngoài organization** (đó là việc của RCP), và chặn `PutBucketPolicy` không ngăn principal ngoài đọc dữ liệu nếu policy đã cho phép.

**Tài liệu:** [Task 2.4 §1.1 Khung ba chân](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#11-khung-ba-chân-của-data-protection) · [§1.2 Mẫu thiết kế dữ liệu nhạy cảm trong S3](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci) · [Task 2.3 §5.3 RCP](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

---

## Q mock01-q33
- domain: secure
- task: 2.4
- topic: security
- services: KMS, S3, Bedrock, IAM
- tags: s3-replication, s3-object-lock
- difficulty: medium
- time: 144
- skills: 2.4.s3
- concept: audit trail cho workload chịu quy định, kể cả AI
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai, D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi
- source: practice-exams/mock-01-exam.md#Q33

A bank uses Amazon Bedrock in 12 workload accounts, all in eu-west-1. Regulators require that the full prompts and responses of every model invocation are retained for 7 years in an immutable store that belongs to a central Log Archive account in the same Region, and that the logs show which IAM principal made each call. The bank wants a design that needs the least custom code. What should the solutions architect recommend?

- A. Enable CloudTrail management events in each account. CloudTrail records the full prompts and responses, so deliver them with an organization trail to a Log Archive bucket that has S3 Object Lock enabled.
- B. Enable model invocation logging in each workload account, set the destination to an S3 bucket in the Log Archive account that has S3 Object Lock enabled, and allow Amazon Bedrock in the bucket policy.
- C. Enable model invocation logging in each workload account with a KMS-encrypted S3 destination in the same account. Use same-Region replication to a Log Archive bucket that has S3 Object Lock enabled.
- D. Enable model invocation logging to Amazon CloudWatch Logs in each account, and write a Lambda function that exports the log events every hour to an S3 bucket in the Log Archive account.

**Answer:** C

**Explanation:** Đáp án C — Invocation logs cannot target another account, so log locally and use same-Region replication to an Object Lock bucket in Log Archive.

**Domain 2 · Task 2.4 · skill 2.4.3** (audit trail cho workload chịu quy định, kể cả AI)

**Vì sao đúng:** **Model invocation logging** là nguồn duy nhất chứa **prompt/response** và `identity.arn`, nhưng đích (S3 và/hoặc CloudWatch Logs) phải **cùng account và cùng Region** với cấu hình log. Mẫu chuẩn: bật log ở từng account/Region với đích S3 cùng account (SSE-KMS), rồi **S3 replication cùng Region** về bucket Log Archive có **Object Lock** (bất biến), lifecycle theo retention 7 năm. Gần như không cần code.

**Vì sao các phương án khác sai:**
- A: CloudTrail ghi **ai/khi nào/từ đâu**, **không chứa nội dung prompt/response**.
- B: đích log cross-account **không được hỗ trợ**.
- D: dùng CloudWatch Logs rồi tự viết Lambda xuất hằng giờ là nhiều code, thiếu Object Lock/bất biến ngay từ đầu; đề yêu cầu ít code nhất.

**Tài liệu:** [Task 2.4 §3.2 Audit trail cho dịch vụ AI](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai) · [Task 2.3 §3.5 Log của mô hình AI](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi)

---

## Q mock01-q34
- domain: secure
- task: 2.4
- topic: security
- services: AWS Artifact, Security Hub, Organizations, Audit Manager
- tags: compliance
- difficulty: hard
- time: 144
- skills: 2.4.s5
- concept: thu thập bằng chứng tuân thủ và báo cáo
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#53-phía-khách-hàng-thu-thập-tự-động-hoá-và-báo-cáo, D2-bao-mat-governance/2.4-tuan-thu-compliance.md#51-hai-nửa-của-bằng-chứng
- source: practice-exams/mock-01-exam.md#Q34

A healthcare technology company is preparing for an external HIPAA and SOC 2 audit. The company has 80 accounts in AWS Organizations and will store PHI in AWS services in all of them. The auditor requests (1) the SOC 2 report of AWS, (2) evidence that the company has a business associate agreement (BAA) with AWS that covers every current and future account, and (3) continuous evidence that the company's own resource configurations meet HIPAA-aligned controls. The company has not used AWS Audit Manager before. Which combination of steps meets these requirements? (Choose TWO.)

- A. From the management account, use AWS Artifact to accept the BAA on behalf of the organization and to download the SOC 2 report.
- B. Use AWS Artifact in each of the 80 accounts to accept the BAA individually, and download the SOC 2 report from each account for the auditor.
- C. Deploy an organization conformance pack from a HIPAA best-practices template, and enable AWS Security Hub CSPM standards for configuration evidence.
- D. Register the Security account as the delegated administrator for AWS Artifact, and use it to accept the BAA and download the SOC 2 report.
- E. Create an AWS Audit Manager assessment from the HIPAA framework in each account, and export the assessment reports for the auditor.

**Answer:** A, C

**Explanation:** Đáp án A, C — Artifact agreements and reports are accepted at the organization level from the management account, and conformance packs with Security Hub CSPM show own-side compliance.

**Domain 2 · Task 2.4 · skill 2.4.5** (thu thập bằng chứng tuân thủ và báo cáo)

**Vì sao đúng:** Bằng chứng có **hai nửa**:
- **Phía AWS** (security *of* the cloud): **AWS Artifact**: tải báo cáo SOC 2; **BAA** được chấp nhận **cho cả organization từ management account**, phủ mọi account hiện tại và tương lai → **A**.
- **Phía khách hàng** (security *in* the cloud): **organization conformance pack** dựa trên mẫu HIPAA + **Security Hub CSPM standards** cho bằng chứng cấu hình liên tục → **C**.

**Vì sao các phương án khác sai:**
- B: chấp nhận BAA riêng 80 account không tự phủ account tương lai và tốn công; đề yêu cầu phủ cả "current and future".
- D: **Artifact hỗ trợ trusted access với Organizations nhưng không có delegated administrator**; chỉ management account chấp nhận organization agreement.
- E: **Audit Manager không nhận khách hàng mới từ 30/04/2026** (đề nói công ty chưa dùng Audit Manager); AWS hướng tới Config conformance pack.

**Tài liệu:** [Task 2.4 §5.2 AWS Artifact](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact) · [§5.3 Phía khách hàng](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#53-phía-khách-hàng-thu-thập-tự-động-hoá-và-báo-cáo) · [§5.1 Hai nửa của bằng chứng](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#51-hai-nửa-của-bằng-chứng)

---

## Q mock01-q35
- domain: secure
- task: 2.4
- topic: security
- services: S3, KMS, VPC Endpoint
- tags: compliance, s3-object-lock, sse-kms, iam-policies
- difficulty: medium
- time: 144
- skills: 2.4.s1
- concept: bảo vệ dữ liệu: bất biến, mã hoá, kiểm soát truy cập
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci, D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy
- source: practice-exams/mock-01-exam.md#Q35

A broker-dealer must store trade confirmations in Amazon S3 so that nobody, including the root user of the account, can alter or delete them for 7 years. The objects must be encrypted with a customer managed AWS KMS key to support audits, and the data may be accessed only from the company's VPCs through a gateway endpoint. Which configuration meets these requirements?

- A. Turn on S3 Object Lock in compliance mode with a 7-year default retention. Use SSE-KMS with a customer managed key, and add a bucket policy that denies requests from outside the gateway VPC endpoint.
- B. Turn on S3 Object Lock in governance mode with a 7-year default retention, and grant `s3:BypassGovernanceRetention` only to the security role. Use SSE-KMS with a customer managed key and a bucket policy for the gateway VPC endpoint.
- C. Turn on S3 Versioning with MFA Delete, and add a lifecycle rule that moves the objects to S3 Glacier Deep Archive after one day. Use SSE-KMS with a customer managed key and a bucket policy for the gateway VPC endpoint.
- D. Store the data in an S3 Glacier vault that has a Vault Lock policy, which denies archive deletion for 7 years. Encrypt the archives with SSE-S3, and restrict access with a vault access policy.

**Answer:** A

**Explanation:** Đáp án A — Object Lock compliance mode blocks deletion even by root, and SSE-KMS with a customer managed key plus a VPC endpoint condition covers the remaining requirements.

**Domain 2 · Task 2.4 · skill 2.4.1** (bảo vệ dữ liệu: bất biến, mã hoá, kiểm soát truy cập)

**Vì sao đúng:** "Không ai, **kể cả root**, được sửa/xoá trong 7 năm" = **S3 Object Lock chế độ compliance** (cần versioning), không ai xoá được tới hết retention. "Customer managed key để audit" = **SSE-KMS với CMK**. "Chỉ truy cập từ VPC qua gateway endpoint" = bucket policy **Deny** khi request không đi qua endpoint (`aws:SourceVpce`/`aws:SourceVpc`) kết hợp endpoint policy; cần cẩn thận để không tự khoá mình.

**Vì sao các phương án khác sai:**
- B: **governance mode** cho phép principal có `s3:BypassGovernanceRetention` (hoặc root) vượt retention; không đạt "không ai".
- C: MFA Delete và lifecycle chuyển lớp không làm đối tượng bất biến; chủ account có MFA vẫn xoá được.
- D: S3 Glacier Vault Lock áp cho **vault Glacier** (API cũ), không phải object trong S3; thêm nữa SSE-S3 không đáp ứng yêu cầu CMK để audit.

**Tài liệu:** [Task 2.4 §1.2 Mẫu thiết kế dữ liệu nhạy cảm trong S3](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci) · [Task 2.1 §4.3 VPC endpoint policy](D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

---

## Q mock01-q36
- domain: secure
- task: 2.5
- topic: security
- services: Bedrock, Organizations
- difficulty: medium
- time: 144
- skills: 2.5.s1
- concept: kiểm soát nội dung và tuân thủ cho GenAI, Bedrock Guardrails
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng
- source: practice-exams/mock-01-exam.md#Q36

A global bank has 60 AWS accounts that call Amazon Bedrock in us-east-1 and eu-central-1. A central AI governance team created a guardrail with content filters, denied topics, and sensitive information filters. The bank requires that this guardrail is applied to every `InvokeModel` and `Converse` call in all 60 accounts, without any change to the developers' application code, and that member accounts cannot weaken it. The governance team wants the LEAST operational overhead. Which solution meets these requirements?

- A. Create an SCP that denies `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream` unless the `bedrock:GuardrailIdentifier` condition key matches the guardrail ARN. Attach it to the organization root, and ask the developers to pass the guardrail ID in their calls.
- B. Run a script that calls `PutEnforcedGuardrailConfiguration` in each of the 60 accounts and in both Regions to turn on account-level enforcement of the guardrail. Schedule the script to run every week so that configuration drift is corrected.
- C. Share the DRAFT version of the guardrail with the organization through a resource-based policy, and set it as the default guardrail of every Bedrock agent. Use an SCP to stop member accounts from changing the configuration of the agents.
- D. In the management account, publish a numbered guardrail version in both Regions, and let the organization's roles call `bedrock:ApplyGuardrail` on it. Enable Bedrock policies in AWS Organizations, and attach one to the root that references the version for each Region.

**Answer:** D

**Explanation:** Đáp án D — A Bedrock policy in Organizations enforces a numbered guardrail version across accounts that members cannot weaken, with no application change.

**Domain 2 · Task 2.5 · skill 2.5.1** (kiểm soát nội dung và tuân thủ cho GenAI, Bedrock Guardrails)

**Vì sao đúng:** Yêu cầu "mọi lời gọi ở 60 account, **không đổi code**, member **không được làm yếu**, ít vận hành nhất" → **organization-level enforcement bằng Amazon Bedrock policy** của AWS Organizations. Quy trình: tạo guardrail ở **mọi Region cần ép** (không dùng Automated Reasoning), tạo **version số** bất biến, gắn **resource-based policy** cho `bedrock:ApplyGuardrail`, cấp IAM cho role gọi model, bật policy type Bedrock, rồi gắn vào root/OU một policy khai báo **ARN:version của guardrail cho từng Region**. Kiểm tra bằng `DescribeEffectivePolicy`.

**Vì sao các phương án khác sai:**
- A: điều kiện `bedrock:GuardrailIdentifier` chỉ **từ chối** lời gọi không nêu guardrail, buộc developer phải sửa code truyền guardrail, trái yêu cầu.
- B: account-level enforcement (`PutEnforcedGuardrailConfiguration`) phải chạy ở mỗi account × mỗi Region (120 lần, có drift) và admin từng account có thể thay đổi; không phải kiểm soát tập trung.
- C: DRAFT không bất biến và không dùng cho enforcement; cấu hình agent không phủ `InvokeModel`/`Converse` trực tiếp.

**Tài liệu:** [Task 2.5 §1.7 Organization-level enforcement](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý) · [§1.6 Ép buộc guardrail: ba tầng](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng)

---

## Q mock01-q37
- domain: secure
- task: 2.5
- topic: security
- services: Step Functions, Cognito, Lambda
- tags: compliance, orchestration, federation
- difficulty: hard
- time: 144
- skills: 2.5.s3
- concept: giám sát của con người, quy trình phê duyệt
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken, D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế
- source: practice-exams/mock-01-exam.md#Q37

A bank is building an AI agent that proposes wire transfers above $50,000 based on customer requests. Each proposed transfer must be approved by a duty manager before it is executed, and managers may take up to three days to respond. The bank needs a durable pause that does not consume compute while it waits, an audit trail of approvals, a safe default (no transfer) when nobody responds within 72 hours, and an approval link that works only for authenticated managers. Which combination of design choices meets these requirements? (Choose TWO.)

- A. Put the task token in an unauthenticated public API Gateway URL in the notification email so that a manager can approve with one click, and have the API call `SendTaskSuccess` with the token.
- B. Use an AWS Step Functions Standard workflow that sends the task token in a notification with `.waitForTaskToken`. Set a 72-hour timeout, and `Catch` `States.Timeout` to reject the transfer.
- C. Use an AWS Step Functions Express workflow with `.waitForTaskToken` so that the workflow is billed only for the duration of the requests, and log the executions to CloudWatch Logs for the audit trail.
- D. Use a Lambda function that polls an Amazon DynamoDB table every minute for the manager's decision, loops until a decision exists or 72 hours have passed, and then records the outcome in the table.
- E. Serve the approval page behind Amazon Cognito or the corporate identity provider. Have it call a Lambda function in the state machine's account that runs `SendTaskSuccess` or `SendTaskFailure`.

**Answer:** B, E

**Explanation:** Đáp án B, E — Standard workflows with waitForTaskToken and a timeout catch pause durably and fail closed, and an authenticated approval API sends the task token result.

**Domain 2 · Task 2.5 · skill 2.5.3** (giám sát của con người, quy trình phê duyệt)

**Vì sao đúng:**
- **B**: **Step Functions Standard + `.waitForTaskToken`** tạm dừng bền vững tới 1 năm, không tốn compute lúc chờ; **HeartbeatSeconds/TimeoutSeconds** và `Catch States.Timeout` để *fail-closed* (từ chối chuyển tiền sau 72 giờ); lịch sử execution làm audit trail.
- **E**: link phê duyệt phải **xác thực người duyệt** (IdP/Cognito) rồi gọi API/Lambda **trong cùng account với state machine** (task token chỉ gửi được từ cùng account) để `SendTaskSuccess/Failure`.

**Vì sao các phương án khác sai:**
- A: token trong URL công khai không xác thực cho phép bất kỳ ai duyệt; vi phạm yêu cầu "chỉ manager đã xác thực".
- C: **Express không hỗ trợ `.waitForTaskToken`** (chỉ Request-Response) và giới hạn 5 phút.
- D: Lambda polling bị giới hạn thời gian chạy mỗi lần và tốn compute liên tục; không phải pause bền vững.

**Tài liệu:** [Task 2.5 §3.2 Step Functions callback pattern](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) · [§3.4 Chọn cơ chế](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

---

## Q mock01-q38
- domain: secure
- task: 2.5
- topic: security
- services: CloudWatch, KMS, Bedrock
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.5.s1
- concept: Guardrails: PII mask và những chỗ không được che
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#14-pii-block-hay-mask-và-những-chỗ-không-được-che, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#16-mạng-và-logging
- source: practice-exams/mock-01-exam.md#Q38

A contact-center company uses Amazon Bedrock to summarize customer calls. The application invokes the models with a guardrail whose sensitive information filter anonymizes email addresses and phone numbers, and the summaries shown to agents contain tags such as `{EMAIL}`. During an audit, the compliance team finds raw email addresses and phone numbers in the Amazon CloudWatch Logs group that receives the Bedrock model invocation logs. The company must keep invocation logging enabled for audit purposes. What explains the finding, and what should the company do?

- A. The guardrail masks only model responses. Extend the sensitive information filter to the input as well, publish a new guardrail version, and use that version in the application so that the logged prompts are masked.
- B. The guardrail version was never published, and the working draft does not mask logs. Create a numbered version, and reference that version in the application's model calls so that masking also applies to the model invocation logs.
- C. Invocation logs keep the original model input even when the guardrail intervenes. Protect the log group with a CloudWatch Logs data protection policy, a customer managed KMS key, strict access, and a set retention period.
- D. The logs are written before the guardrail runs for streaming calls. Switch the application from `ConverseStream` to `Converse` so that the guardrail finishes first and the masked content is logged.

**Answer:** C

**Explanation:** Đáp án C — Model invocation logs keep the original unmasked input, so the log group itself needs data protection, KMS, access control, and retention.

**Domain 2 · Task 2.5 · skill 2.5.1** (Guardrails: PII mask và những chỗ không được che)

**Vì sao đúng:** Mask/anonymize của Guardrails chỉ áp cho nội dung **gửi tới model và trả về từ model**. Trong **model invocation log**, trường `input` **luôn chứa request gốc chưa che**, bất kể guardrail có can thiệp. Vì phải giữ logging cho audit, hãy bảo vệ chính nơi lưu log: **CloudWatch Logs data protection policy** (phát hiện/che dữ liệu nhạy cảm), mã hoá bằng **customer managed KMS key**, kiểm soát truy cập chặt, và retention hợp lý.

**Vì sao các phương án khác sai:**
- A: filter có thể đặt riêng cho input/output, nhưng dù che ở input, log gọi vẫn là bản gốc; vấn đề không nằm ở cấu hình filter.
- B: guardrail chạy được với version/draft như thiết kế; không có cơ chế "version làm log được che". Triệu chứng không liên quan.
- D: lỗi không đặc thù cho streaming; log luôn ghi input gốc ở cả hai kiểu gọi.

**Tài liệu:** [Task 2.5 §1.4 PII: block hay mask](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#14-pii-block-hay-mask-và-những-chỗ-không-được-che) · [Task 1.2 §1.6 Mạng và logging](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#16-mạng-và-logging)

---

## Q mock01-q39
- domain: cost
- task: 3.1
- topic: cost
- services: EC2, Fargate
- tags: savings-plans
- difficulty: medium
- time: 144
- skills: 3.1.s1
- concept: (chọn purchase option theo mẫu sử dụng: Savings Plans, RI, ODCR).
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws, D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#16-chọn-mô-hình-theo-mẫu-sử-dụng--ví-dụ-tính-tay
- source: practice-exams/mock-01-exam.md#Q39

A media company runs a steady fleet of Amazon EC2 m5 instances that process video around the clock in two Regions. Over the next 12 months the company will move part of the fleet to Graviton-based instances and shift its transcoding tasks from EC2 to AWS Fargate. Usage never falls below 300 vCPUs in any hour but reaches 700 vCPUs for about six hours on weekdays. The company's organization has 40 accounts under consolidated billing, and finance wants one central team to buy all commitments. Which approach provides the LARGEST discount while keeping the commitment usable during the planned changes?

- A. Purchase 3-year EC2 Instance Savings Plans for the m5 family in each Region, sized to the 700 vCPU peak, and purchase additional plans for the new instance families as the migration proceeds.
- B. Purchase 1-year Convertible Reserved Instances for the m5 instances and exchange them for Graviton-based Convertible Reserved Instances as workloads move, while the Fargate tasks run On-Demand.
- C. Purchase a 3-year Compute Savings Plan in the management account with an hourly commitment equal to the lowest sustained hourly spend, and keep the default discount sharing across all accounts.
- D. Purchase a 3-year Compute Savings Plan in the management account with an hourly commitment equal to the average hourly spend of the last 60 days, and add zonal capacity reservations to receive a discount on the peak hours.

**Answer:** C

**Explanation:** Đáp án C — A Compute Savings Plan covers EC2, Fargate and Graviton changes, and sizing it to the lowest sustained hourly spend avoids paying for unused commitment; an EC2 Instance SP is locked to a family and Region.

**Domain 3 · Task 3.1 · skill 3.1.1** ((chọn purchase option theo mẫu sử dụng: Savings Plans, RI, ODCR).)

**Vì sao đúng:** Kế hoạch có ba biến động: đổi family (m5 → Graviton), đổi dịch vụ (EC2 → Fargate) và nhiều account. **Compute Savings Plan** áp cho EC2 (mọi family, size, Region), Fargate và Lambda nên cam kết vẫn dùng được sau khi chuyển đổi. Cam kết phải bằng mức **sàn dùng liên tục thấp nhất** (300 vCPU), không phải trung bình hay đỉnh, vì commitment của một giờ không chuyển sang giờ khác. Mua ở management account với *open sharing* mặc định để toàn org hưởng.

**Vì sao sai:**
- A: EC2 Instance SP gắn với **một family trong một Region**; khi chuyển sang Graviton hoặc Fargate thì cam kết bị bỏ không, không sửa được sau khi mua. Cam kết theo đỉnh 700 vCPU còn lãng phí 18 giờ mỗi ngày.
- B: Convertible RI chỉ đổi giữa các cấu hình EC2 (và đổi phải bằng hoặc hơn giá trị), **không phủ Fargate**; phần Fargate vẫn On-Demand và phải quản lý đổi RI thủ công.
- D: Cam kết theo mức **trung bình** (khoảng 400 vCPU) lớn hơn sàn 300, nên có nhiều giờ trả tiền cho commitment không dùng; ODCR **không có chiết khấu** (chỉ đảm bảo công suất), nên không giảm giá giờ cao điểm.

**Tài liệu:** [3.1 §1.2 Các loại Savings Plans](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws), [§1.6 Chọn mô hình theo mẫu sử dụng](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#16-chọn-mô-hình-theo-mẫu-sử-dụng--ví-dụ-tính-tay)

---

## Q mock01-q40
- domain: cost
- task: 3.1
- topic: cost
- services: EC2 Auto Scaling, ALB, ECS, Fargate, S3
- tags: scaling-policies, spot-instances
- difficulty: hard
- time: 144
- skills: 3.1.s3
- concept: (rightsizing và scaling theo số liệu: scheduled scaling, target tracking, Fargate Spot).
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#32-scaling-policies-và-tắt-ngoài-giờ, D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt
- source: practice-exams/mock-01-exam.md#Q40

An e-commerce company runs its order API on an Amazon EC2 Auto Scaling group behind an Application Load Balancer, with a target tracking policy on average CPU utilization. Every weekday between 08:00 and 10:00 traffic triples, and new instances need about eight minutes to warm up, so customers see elevated latency during the ramp. Unplanned marketing campaigns occasionally cause additional spikes. Separately, a nightly image-rendering service runs as Amazon ECS tasks on AWS Fargate; the tasks are idempotent, checkpoint progress to Amazon S3, and can tolerate being restarted. The company wants to reduce cost without degrading the customer-facing experience. Which actions should a solutions architect take? (Choose TWO.)

- A. Replace the target tracking policy with scheduled actions only, which hold the group at the weekday peak size from early morning until the end of the business day.
- B. Add scheduled actions that raise the minimum capacity shortly before 08:00 on weekdays and lower it after the peak, and keep target tracking for unplanned spikes.
- C. Move the order API Auto Scaling group to a mixed instances policy that runs entirely on Spot Instances from several instance types and Availability Zones.
- D. Run the rendering service with a capacity provider strategy that keeps a small base on FARGATE and places the remaining tasks on FARGATE_SPOT.
- E. Buy 3-year zonal Standard Reserved Instances in each Availability Zone for the number of order API instances that run at the weekday peak.

**Answer:** B, D

**Explanation:** Đáp án B, D — Scheduled actions raise the minimum before the predictable ramp while target tracking handles surprises, and interruption-tolerant Fargate tasks can use FARGATE_SPOT.

**Domain 3 · Task 3.1 · skill 3.1.3** ((rightsizing và scaling theo số liệu: scheduled scaling, target tracking, Fargate Spot).)

**Vì sao đúng:**
- B: Đỉnh **lặp lại và biết trước** (08:00–10:00) nhưng instance cần 8 phút warm-up, nên **scheduled action** nâng `min` trước đỉnh để có sẵn công suất; giữ **target tracking** để xử lý các đợt chiến dịch bất thường và scale-in sau đó.
- D: Dịch vụ render **idempotent, có checkpoint, chịu khởi động lại** nên hợp **Fargate Spot** (giảm tới ~70%). Capacity provider strategy với `base` trên FARGATE giữ tối thiểu số task ổn định, phần còn lại (`weight`) chạy FARGATE_SPOT.

**Vì sao sai:**
- A: Chỉ dùng scheduled, cỡ theo đỉnh: không thích nghi với đợt tăng bất thường (thiếu công suất) và tốn tiền ngoài đỉnh.
- C: API phục vụ khách hàng bị Spot thu hồi (cảnh báo 2 phút) sẽ làm giảm trải nghiệm; Spot chỉ hợp tải chịu ngắt.
- E: Zonal RI cỡ theo đỉnh = trả tiền 24/7 cho công suất chỉ dùng 2–6 giờ/ngày; đỉnh ngắn không đáng cam kết.

**Tài liệu:** [3.1 §3.2 Scaling policies và tắt ngoài giờ](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#32-scaling-policies-và-tắt-ngoài-giờ), [§1.5 Spot](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt)

---

## Q mock01-q41
- domain: cost
- task: 3.2
- topic: cost
- services: Shield, CloudFront, ALB, EC2
- difficulty: medium
- time: 144
- skills: 3.2.s1
- concept: (CloudFront, Origin Shield, chiến lược cache).
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#13-origin-shield, D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#12-tối-đa-hoá-cache-hit-ratio-đòn-bẩy-chi-phí-số-1
- source: practice-exams/mock-01-exam.md#Q41

A software vendor distributes installers of 1–4 GB through Amazon CloudFront. The origin is an Application Load Balancer in front of Amazon EC2 instances in us-east-1, and customers are spread across Europe, Asia, and South America. Metrics show a good cache hit ratio at the edge, but the origin still receives many duplicate requests for newly released installers because each regional edge cache fetches the object separately. Origin compute and data-transfer costs are rising. The vendor wants to reduce origin load and cost without changing the application. Which solution is the MOST cost-effective?

- A. Enable Origin Shield in the AWS Region with the lowest latency to the origin, and remove unneeded query strings and headers from the cache key.
- B. Enable Origin Shield on the distribution and choose the AWS Region that is closest to the largest group of customers so that downloads start sooner.
- C. Create a separate CloudFront distribution for each continent and point each one at a regional copy of the origin to keep every cache small.
- D. Change the price class of the distribution to PriceClass_100 so that fewer edge locations request newly released installers from the origin.

**Answer:** A

**Explanation:** Đáp án A — Origin Shield collapses regional-cache misses into one origin request and should sit in the Region with the lowest latency to the origin; a tighter cache key also raises the hit ratio.

**Domain 3 · Task 3.2 · skill 3.2.1** ((CloudFront, Origin Shield, chiến lược cache).)

**Vì sao đúng:** Mỗi regional edge cache khi miss đều gọi origin riêng. **Origin Shield** là lớp cache trung tâm gộp (request collapsing) mọi miss thành **một** request tới origin cho mỗi object, giảm tải và chi phí origin. Phải chọn Region Origin Shield có **độ trễ thấp nhất tới origin** (không phải gần người dùng). Chuẩn hoá cache key (bỏ query string/header thừa) tăng cache hit ratio, không cần đổi ứng dụng.

**Vì sao sai:**
- B: Đặt Origin Shield gần người dùng làm tăng độ trễ tới origin; vị trí đúng là gần origin.
- C: Tách distribution theo châu lục nhân bản origin và **chia nhỏ cache**, làm tăng cache miss và chi phí vận hành.
- D: Price class chỉ giới hạn edge location phục vụ (giảm giá data transfer cho người dùng, tăng độ trễ cho Á/Nam Mỹ), không gộp request về origin.

**Tài liệu:** [3.2 §1.3 Origin Shield](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#13-origin-shield), [§1.2 Tối đa hoá cache hit ratio](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#12-tối-đa-hoá-cache-hit-ratio-đòn-bẩy-chi-phí-số-1)

---

## Q mock01-q42
- domain: cost
- task: 3.2
- topic: cost
- services: S3, S3 Glacier
- tags: compliance, s3-versioning, s3-replication, s3-glacier-tiers, s3-storage-classes
- difficulty: hard
- time: 144
- skills: 3.2.s3
- concept: (nhân bản đa Region có ý thức chi phí: S3 CRR).
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#31-s3-cross-region-replication-crr
- source: practice-exams/mock-01-exam.md#Q42

A genomics company keeps 400 TB in an Amazon S3 bucket in us-east-1. Compliance requires a copy of the curated results in eu-west-1. The curated results sit under the curated/ prefix and total 30 TB, and they already exist in the bucket, which has versioning enabled. A recovery point objective of several hours is acceptable, and the copy is rarely read. The company wants to minimize replication cost. Which steps should the solutions architect take? (Choose TWO.)

- A. After the replication rule is created, run a one-time S3 Batch Replication job for the existing curated objects.
- B. Configure a replication rule for the whole bucket and add a lifecycle rule in the destination bucket that expires the non-curated objects after one day.
- C. Enable S3 Replication Time Control on the rule so that replication metrics and the 15-minute SLA are available for the audit.
- D. Configure a Cross-Region Replication rule filtered to the curated/ prefix, with S3 Glacier Instant Retrieval as the destination storage class.
- E. Configure Same-Region Replication into a bucket in a second account and rely on the separate blast radius to satisfy the Region requirement.

**Answer:** A, D

**Explanation:** Đáp án A, D — Replicate only curated/ to a cheap destination storage class, and use S3 Batch Replication because Cross-Region Replication does not copy objects that already exist.

**Domain 3 · Task 3.2 · skill 3.2.3** ((nhân bản đa Region có ý thức chi phí: S3 CRR).)

**Vì sao đúng:**
- D: Rule CRR có **filter theo prefix** chỉ nhân bản 30 TB cần thiết (không trả transfer/PUT cho 370 TB còn lại) và chọn **storage class rẻ ở đích** (Glacier Instant Retrieval hợp dữ liệu hiếm đọc).
- A: CRR **chỉ sao chép object mới** sau khi rule có hiệu lực; 30 TB đã tồn tại phải dùng **S3 Batch Replication** một lần.

**Vì sao sai:**
- B: Nhân bản cả bucket rồi xoá ở đích vẫn trả transfer liên Region + request + lưu trữ tạm cho dữ liệu không cần.
- C: RTC là phụ phí (transfer theo GB + metrics) cho SLA 15 phút; RPO nhiều giờ thì không cần.
- E: SRR chỉ nhân bản trong **cùng Region**, không đáp ứng yêu cầu có bản sao ở eu-west-1.

**Tài liệu:** [3.2 §3.1 S3 Cross-Region Replication](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#31-s3-cross-region-replication-crr)

---

## Q mock01-q43
- domain: cost
- task: 3.2
- topic: cost
- services: IAM, Bedrock
- tags: compliance, multi-region, iam-policies, scp
- difficulty: medium
- time: 144
- skills: 3.2.s5
- concept: (chi phí truyền dữ liệu cho AI/ML: cross-Region inference).
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs
- source: practice-exams/mock-01-exam.md#Q43

A European insurer built a claims-summarization application on Amazon Bedrock that invokes a foundation model in eu-central-1. During peak hours the application is throttled. GDPR requires that prompts and responses are processed only in EU Regions. The team wants more on-demand throughput without managing a second deployment, and it wants to avoid additional routing charges. Which solution meets these requirements?

- A. Invoke a global cross-Region inference profile for the model, because it is priced lower than the geographic profile and adds no routing charge.
- B. Deploy the application in eu-west-1 as well and, when requests are throttled, call the Bedrock endpoint in the other Region from the primary Region over an internet gateway.
- C. Purchase Provisioned Throughput for the model and associate it with a geographic cross-Region inference profile to absorb the peak traffic.
- D. Invoke the EU geographic cross-Region inference profile, and allow model invocation in all of its destination Regions in the IAM policies and SCPs.

**Answer:** D

**Explanation:** Đáp án D — The EU geographic inference profile keeps processing in the EU with no routing surcharge, provided IAM and SCPs allow every destination Region.

**Domain 3 · Task 3.2 · skill 3.2.5** ((chi phí truyền dữ liệu cho AI/ML: cross-Region inference).)

**Vì sao đúng:** **Geographic cross-Region inference profile** (ví dụ EU) định tuyến request giữa các Region trong cùng địa lý, tăng throughput on-demand mà không phải quản lý triển khai thứ hai, **giá chuẩn và không phụ phí định tuyến**, giữ dữ liệu trong địa lý (với các model đã kiểm tra, gọi từ eu-central-1 chỉ tới các Region thuộc EU). SCP/IAM phải cho phép gọi model ở **mọi Region đích** của profile.

**Vì sao sai:**
- A: Global profile rẻ hơn (~10%) nhưng có thể định tuyến ra **ngoài EU**, vi phạm yêu cầu cư trú dữ liệu.
- B: Tự gọi endpoint Region khác phát sinh **data transfer liên Region**, thêm độ trễ và phải quản lý hai triển khai.
- C: Provisioned Throughput hiện **không dùng được với inference profile**.

**Tài liệu:** [3.2 §5.1 Cross-Region inference của Bedrock](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs)

---

## Q mock01-q44
- domain: cost
- task: 3.3
- topic: cost
- services: Organizations, Transit Gateway
- difficulty: medium
- time: 144
- skills: 3.3.s1
- concept: (chiến lược phân bổ chi phí; tag không phủ hết).
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories, D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#11-các-loại-nhãn-có-thể-dùng-để-phân-bổ
- source: practice-exams/mock-01-exam.md#Q44

A company has 120 AWS accounts in AWS Organizations. Each business unit owns several accounts. Shared platform costs for AWS Transit Gateway, NAT gateways, and AWS Support are incurred in a central networking account, where they cannot be tagged. Engineering teams use inconsistent tag keys such as costcenter and CostCenter. Finance wants a monthly showback report by business unit that accounts for 100% of the bill, including credits and the shared platform costs, with the LEAST operational effort. Which solution meets these requirements?

- A. Use an SCP to require a BusinessUnit tag when resources are created, activate the tag as a cost allocation tag, and group the monthly Cost Explorer report by that tag.
- B. Create an AWS Cost Category that maps linked accounts to business units, with a split charge rule that distributes the networking account's costs proportionally.
- C. Activate the AWS-generated aws:createdBy cost allocation tag in the management account, and group the monthly report by the IAM principal that created each resource.
- D. Attach a tag policy that standardizes the CostCenter key and its allowed values, and use the tag policy compliance report to allocate the bill.

**Answer:** B

**Explanation:** Đáp án B — A Cost Category with account-based rules and a split charge rule allocates 100% of cost, including untaggable shared costs and credits, with no tagging work.

**Domain 3 · Task 3.3 · skill 3.3.1** ((chiến lược phân bổ chi phí; tag không phủ hết).)

**Vì sao đúng:** Business unit ánh xạ theo **account**, nên **Cost Category** với rule theo `LINKED_ACCOUNT` gán được 100% chi phí (gồm credit, refund) mà không cần gắn tag. Chi phí chung (TGW, NAT, Support) không gắn tag được: dùng **split charge rule** chia theo tỉ lệ. Ít công sức vận hành nhất.

**Vì sao sai:**
- A: Bắt buộc tag trên mọi tài nguyên tốn công, và chi phí không gắn tag được (Support, credit, một số phí chung) vẫn thành "untagged".
- C: `aws:createdBy` cho biết ai tạo tài nguyên, không phải BU; không giải quyết chi phí chung.
- D: Tag policy chỉ chuẩn hoá khoá/giá trị và báo cáo tuân thủ, **không phân bổ chi phí** và không bắt tag phải tồn tại.

**Tài liệu:** [3.3 §4.1 Cost Categories](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories), [§1.1 Các loại nhãn](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#11-các-loại-nhãn-có-thể-dùng-để-phân-bổ)

---

## Q mock01-q45
- domain: cost
- task: 3.3
- topic: cost
- services: Organizations, EC2, EBS
- tags: tagging, scp
- difficulty: hard
- time: 144
- skills: 3.3.s3
- concept: (thực thi tagging bằng policy: SCP, tag policy, Config).
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát
- source: practice-exams/mock-01-exam.md#Q45

A company uses AWS Organizations and wants to enforce a cost-allocation tagging standard. Requirements: (1) EC2 instances and EBS volumes must not be created unless the request includes a CostCenter tag, and (2) the only accepted CostCenter values come from an approved list, with the key spelled exactly as CostCenter. Existing untagged resources will be handled separately. Which combination of actions meets the requirements? (Choose TWO.)

- A. Deploy an AWS Config required-tags rule with an automatic remediation that adds CostCenter=Unassigned to resources that lack the tag.
- B. Define a tag policy for CostCenter and rely on its compliance report to block the creation of resources that have no tag.
- C. Attach an SCP that denies ec2:RunInstances and ec2:CreateVolume when the aws:RequestTag/CostCenter condition key is null.
- D. Create an IAM permissions boundary for each team that allows any tag value, and review the tag values weekly with Resource Groups.
- E. Attach a tag policy that defines the CostCenter key with the approved values and enable enforcement for the ec2:instance and ec2:volume resource types.

**Answer:** C, E

**Explanation:** Đáp án C, E — An SCP with a Null condition on aws:RequestTag blocks creation without the tag, and an enforced tag policy restricts key casing and allowed values.

**Domain 3 · Task 3.3 · skill 3.3.3** ((thực thi tagging bằng policy: SCP, tag policy, Config).)

**Vì sao đúng:**
- C: **SCP** là kiểm soát **phòng ngừa**: `Deny` `RunInstances`/`CreateVolume` khi điều kiện `Null` trên `aws:RequestTag/CostCenter` là true thì không tạo được tài nguyên thiếu tag.
- E: **Tag policy** quy định chữ hoa/thường của khoá và **giá trị cho phép**; bật `enforced_for` cho `ec2:instance`, `ec2:volume` để chặn thao tác gắn tag sai.

**Vì sao sai:**
- A: Config là **phát hiện sau khi tạo** (detective), không ngăn tạo tài nguyên; tự gắn "Unassigned" còn phá mục tiêu giá trị hợp lệ.
- B: Tag policy **không bắt buộc tag phải tồn tại**; tài nguyên không có tag không bị đánh giá và báo cáo compliance không chặn gì.
- D: Permission boundary cho phép mọi giá trị tag, rà soát hằng tuần là thủ công, không enforce.

**Tài liệu:** [3.3 §3.1 Bốn lớp kiểm soát](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát)

---

## Q mock01-q46
- domain: cost
- task: 3.3
- topic: cost
- services: Cost Anomaly Detection, SNS, EC2
- tags: tagging, threat-detection
- difficulty: medium
- time: 144
- skills: 3.3.s5
- concept: (Budgets và Cost Anomaly Detection).
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets, D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#52-aws-cost-anomaly-detection
- source: practice-exams/mock-01-exam.md#Q46

A SaaS company has development, staging, and production workloads in separate AWS accounts of one organization. Finance wants to (1) be alerted within a day when spend on any team's resources, identified by a cost allocation tag named Team, deviates from its normal pattern, together with the contributing service and account, and (2) automatically stop non-production EC2 instances when the forecasted monthly spend of the development account is expected to reach 90% of its budget. Which solution meets both requirements?

- A. Create AWS Budgets cost budgets with fixed monthly thresholds for each service and each value of the Team tag, and send the notifications to an Amazon SNS topic that publishes to the team's chat channel.
- B. Create a CloudWatch billing alarm on the EstimatedCharges metric in each account, and invoke an AWS Lambda function that stops the non-production instances when the alarm enters the ALARM state.
- C. Create a Cost Anomaly Detection monitor on the Team cost allocation tag with an Amazon SNS alert subscription, and a forecasted-cost budget in the development account with a budget action that stops the instances.
- D. Create a Cost Anomaly Detection monitor on the Team cost allocation tag and a forecasted-cost budget in the management account, and configure the budget action there to stop the EC2 instances in the development account.

**Answer:** C

**Explanation:** Đáp án C — Cost Anomaly Detection finds unexpected spikes by tag with root cause, and a budget action that stops EC2 must be created in the account that owns the instances.

**Domain 3 · Task 3.3 · skill 3.3.5** ((Budgets và Cost Anomaly Detection).)

**Vì sao đúng:** Yêu cầu (1) là bất thường **chưa biết trước** theo tag, kèm nguyên nhân (service, account): **Cost Anomaly Detection** (monitor theo cost allocation tag, subscription SNS; loại monitor này chỉ tạo được ở management account). Yêu cầu (2) là cảnh báo **dự báo** + hành động tự động: **Budgets** loại cost với ngưỡng forecasted 90% và **budget action** dừng EC2. Budget action dừng EC2/RDS phải được tạo **trong chính account chứa instance**.

**Vì sao sai:**
- A: Budgets ngưỡng cố định không phát hiện lệch mẫu chi tiêu bất thường, không có root cause, và không tự dừng instance.
- B: Billing alarm `EstimatedCharges` là tổng theo account, không phân tích theo tag/service, không dự báo.
- D: Từ management account có thể áp SCP/IAM cho account khác nhưng **không thể nhắm EC2/RDS ở account khác** bằng budget action.

**Tài liệu:** [3.3 §5.1 AWS Budgets](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets), [§5.2 Cost Anomaly Detection](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#52-aws-cost-anomaly-detection)

---

## Q mock01-q47
- domain: cost
- task: 3.4
- topic: cost
- services: S3
- tags: s3-storage-classes, s3-lifecycle, s3-intelligent-tiering
- difficulty: medium
- time: 144
- skills: 3.4.s1
- concept: (tiering thông minh, lifecycle).
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#12-s3-intelligent-tiering-int, D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#15-chọn-nhanh
- source: practice-exams/mock-01-exam.md#Q47

A research institute stores 2 PB of genomic files, each between 100 MB and 5 GB, in Amazon S3 Standard. Some datasets are read daily for several weeks and then are untouched for months; others are suddenly re-analyzed years later. Analysts must be able to read any file within milliseconds at any time. The institute wants to avoid per-GB retrieval fees and does not want to manage lifecycle rules for each dataset. Which storage design is the MOST cost-effective?

- A. Create a lifecycle rule that moves objects to S3 Standard-IA after 30 days and to S3 Glacier Instant Retrieval after 120 days.
- B. Move the objects to S3 Intelligent-Tiering and use only the automatic tiers: Frequent Access, Infrequent Access, and Archive Instant Access.
- C. Move the objects to S3 Intelligent-Tiering and enable the optional Archive Access and Deep Archive Access tiers to maximize the savings.
- D. Use S3 Storage Lens to find cold prefixes each quarter, and transition those prefixes to S3 Glacier Flexible Retrieval with a lifecycle rule.

**Answer:** B

**Explanation:** Đáp án B — Intelligent-Tiering with only the automatic tiers has no retrieval fees, no minimum duration, and millisecond access to every tier.

**Domain 3 · Task 3.4 · skill 3.4.1** ((tiering thông minh, lifecycle).)

**Vì sao đúng:** Mẫu truy cập **không đoán được**, object lớn (≫128 KB), cần ms mọi lúc, không muốn phí truy xuất: **S3 Intelligent-Tiering** (không phí truy xuất, không thời gian tối thiểu). Chỉ dùng ba tier tự động (Frequent, Infrequent, **Archive Instant Access**) đều trả về trong mili giây.

**Vì sao sai:**
- A: Standard-IA/GIR có **phí truy xuất theo GB** và thời gian lưu tối thiểu (30/90 ngày); dữ liệu bất ngờ được phân tích lại sẽ phát sinh phí lớn.
- C: Tier **Archive Access / Deep Archive Access** (tuỳ chọn) phải **restore** trước khi đọc, vi phạm yêu cầu ms.
- D: Glacier Flexible Retrieval cần giờ để truy xuất, phí retrieval, và quản lý thủ công theo quý.

**Tài liệu:** [3.4 §1.2 S3 Intelligent-Tiering](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#12-s3-intelligent-tiering-int), [§1.5 Chọn nhanh](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#15-chọn-nhanh)

---

## Q mock01-q48
- domain: cost
- task: 3.4
- topic: cost
- services: Aurora
- tags: aurora-serverless
- difficulty: medium
- time: 144
- skills: 3.4.s3
- concept: (capacity mode, Aurora I/O-Optimized, Serverless v2).
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora
- source: practice-exams/mock-01-exam.md#Q48

A company runs a production Aurora PostgreSQL cluster with one writer and two readers that are busy around the clock. I/O charges make up about 38% of the monthly Aurora bill. A second Aurora MySQL cluster is used only for testing during business hours and sits idle at nights and weekends, when all connections are closed. The company wants the largest cost reduction with minimal application changes and without a long-term commitment to an engine or instance class. Which solution meets these requirements?

- A. Switch the production cluster to Aurora I/O-Optimized, and convert the test cluster to Aurora Serverless v2 with a minimum capacity of 0 ACUs and an auto-pause delay.
- B. Buy 3-year reserved DB instances for the writer and readers of the production cluster, and stop the test cluster manually each evening.
- C. Convert the production cluster to Aurora Serverless v2 with a minimum of 8 ACUs, because Serverless v2 is billed per ACU-second and eliminates I/O charges.
- D. Keep the production cluster on Aurora Standard, add more Aurora Replicas to spread the reads and reduce I/O per instance, and keep the test cluster on provisioned instances.

**Answer:** A

**Explanation:** Đáp án A — I/O-Optimized removes I/O charges when they exceed about 25% of cost, and Serverless v2 with 0 ACUs pauses the idle test cluster without any commitment.

**Domain 3 · Task 3.4 · skill 3.4.3** ((capacity mode, Aurora I/O-Optimized, Serverless v2).)

**Vì sao đúng:** Chi phí I/O chiếm 38% (> ngưỡng ~25% khuyến nghị) và tải chạy 24/7: **Aurora I/O-Optimized** bỏ phí I/O (đổi lấy giá instance/storage cao hơn), không cần đổi ứng dụng, không cam kết. Cluster test chỉ dùng giờ hành chính, đóng hết kết nối ban đêm: **Serverless v2 min 0 ACU** với auto-pause nên không tính phí instance khi tạm dừng (vẫn tính storage).

**Vì sao sai:**
- B: RI là cam kết 3 năm (trái yêu cầu không khoá), chỉ giảm phí instance (không giảm I/O) và dừng tay mỗi tối tốn vận hành.
- C: Serverless v2 tính theo ACU nhưng **I/O vẫn tính** nếu là Aurora Standard; tải 24/7 ổn định cũng không hợp Serverless.
- D: Thêm replica tăng chi phí instance; tổng I/O không giảm đáng kể.

**Tài liệu:** [3.4 §3.2 RDS và Aurora](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora)

---

## Q mock01-q49
- domain: cost
- task: 3.4
- topic: cost
- services: EKS, CloudWatch
- tags: centralized-logging, s3-storage-classes
- difficulty: medium
- time: 144
- skills: 3.4.s5
- concept: (observability tiết kiệm: log class, retention).
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#52-log-class-standard-vs-infrequent-access-nay-là-essentials, D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention
- source: practice-exams/mock-01-exam.md#Q49

A company runs 200 microservices on Amazon EKS and ships container logs to Amazon CloudWatch Logs, about 15 TB each month. Application ERROR logs feed metric filters that drive operational alarms. Verbose DEBUG and access logs, which make up 80% of the volume, are queried only a few times per quarter with CloudWatch Logs Insights during investigations. CloudWatch Logs ingestion is the largest line item on the bill. The company wants to cut cost while keeping the alarms working. Which solution is the MOST cost-effective?

- A. Change the log class of the existing verbose log groups from Standard to Infrequent Access (Essentials), and keep their current names, agent settings, and retention.
- B. Create new log groups in the Infrequent Access (Essentials) class for all container logs, and recreate the ERROR metric filters and alarms on them.
- C. Keep every log group in the Standard class, reduce the retention to one day, and use a subscription filter to archive everything to Amazon S3.
- D. Create new log groups in the Infrequent Access (Essentials) class for the verbose logs, and keep the alarm-driving logs in Standard class log groups.

**Answer:** D

**Explanation:** Đáp án D — Essentials has cheaper ingestion but lacks metric filters, and a log group class cannot be changed after creation, so verbose logs need new Essentials log groups.

**Domain 3 · Task 3.4 · skill 3.4.5** ((observability tiết kiệm: log class, retention).)

**Vì sao đúng:** Ingestion là khoản lớn nhất. Log DEBUG/access ít truy vấn → lớp **Essentials** (ingestion rẻ hơn, vẫn dùng được Logs Insights). Lớp log group **không đổi được sau khi tạo**, nên phải tạo log group mới. Không lọc bỏ DEBUG vì đội vẫn cần truy vấn chúng khi điều tra. Log nuôi alarm phải ở **Standard** vì Essentials không hỗ trợ metric filter/subscription filter.

**Vì sao sai:**
- A: Không thể đổi class của log group đang tồn tại.
- B: Essentials **không hỗ trợ metric filter** nên alarm sẽ hỏng.
- C: Vẫn ingest toàn bộ ở giá Standard; giảm retention/archive S3 không giảm phí ingestion, vốn là khoản lớn nhất.

**Tài liệu:** [3.4 §5.2 Log class Standard vs Essentials](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#52-log-class-standard-vs-infrequent-access-nay-là-essentials), [§5.3 Giảm ingestion và retention](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention)

---

## Q mock01-q50
- domain: resilient
- task: 4.1
- topic: migration
- services: Application Discovery Service, Migration Hub
- difficulty: medium
- time: 144
- skills: 4.1.s1
- concept: (discovery và portfolio assessment: map dependency, dựng wave).
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#14-ads-agent-agentless-collector-import-file, D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment
- source: practice-exams/mock-01-exam.md#Q50

A manufacturer plans to migrate about 900 VMware virtual machines, managed by two vCenter servers, and 40 bare-metal Linux servers to AWS. The migration team needs server inventory, utilization, and the network connections between servers so that it can group applications into migration waves. The security team prohibits installing any new software inside the VMware virtual machines but allows software on the bare-metal servers. The company is an existing user of AWS Application Discovery Service and AWS Migration Hub. Which approach meets these requirements?

- A. Install the AWS Application Discovery Agent on every VMware virtual machine and bare-metal server, and group the servers into applications in AWS Migration Hub.
- B. Deploy the Agentless Collector for each vCenter server, install the Discovery Agent on the bare-metal servers, and group the data in the Migration Hub home Region.
- C. Deploy only the Agentless Collector for both vCenter servers, because it also discovers physical servers on the same network by scanning the subnets.
- D. Run the AWS Migration Evaluator collector in the data center to capture the TCP connection data between servers, and import the output into AWS Migration Hub to plan the waves.

**Answer:** B

**Explanation:** Đáp án B — The Agentless Collector gathers inventory, utilization and TCP connections from VMware VMs without installing anything in them, while physical servers need the Discovery Agent; Migration Evaluator builds business cases, not dependency maps.

**Domain 4 · Task 4.1 · skill 4.1.1** ((discovery và portfolio assessment: map dependency, dựng wave).)

**Vì sao đúng:** **Agentless Collector** (OVA cài trên vCenter) thu cấu hình, mức sử dụng và **kết nối mạng TCP** của VM VMware mà **không cài gì trong VM**, hợp ràng buộc của bộ phận bảo mật. Collector chỉ thấy **VM VMware**, nên 40 server vật lý cần **Discovery Agent**. Dữ liệu nằm ở **home Region** của Migration Hub, nơi nhóm thành ứng dụng và dựng wave.

**Vì sao sai:**
- A: Cài agent vào 900 VM vi phạm yêu cầu của security.
- C: Collector chỉ phát hiện VM trên vCenter, **không quét server vật lý**.
- D: **Migration Evaluator** dùng để dựng business case/TCO (ghép server với EC2, giấy phép), không phải công cụ map dependency của ứng dụng.

Lưu ý thời điểm: theo tài liệu, ADS đã đóng cho khách hàng mới từ 07/11/2025 và ngừng hoạt động 31/03/2027, vì vậy đề nêu rõ công ty đã là khách hàng đang dùng; AWS Transform là hướng khuyến nghị cho dự án mới. Khái niệm agent so với agentless vẫn là điểm đề thi cần nhớ.

**Tài liệu:** [4.1 §1.4 ADS: agent, agentless collector, import file](D4-resilience-migration/4.1-chien-luoc-migration.md#14-ads-agent-agentless-collector-import-file), [§1.3 Các công cụ discovery](D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment)

---

## Q mock01-q51
- domain: resilient
- task: 4.1
- topic: migration
- services: DMS, SCT, Aurora, Direct Connect
- tags: cdc-replication
- difficulty: hard
- time: 144
- skills: 4.1.s3
- concept: (migration database heterogeneous bằng DMS).
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#32-homogeneous-và-heterogeneous, D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc, D4-resilience-migration/4.1-chien-luoc-migration.md#33-schema-conversion-dms-schema-conversion-và-sct
- source: practice-exams/mock-01-exam.md#Q51

A retailer must migrate a 6 TB Oracle database in its data center to Amazon Aurora PostgreSQL. The application uses many PL/SQL packages and triggers. A 1 Gbps AWS Direct Connect connection is available, and the production cutover window must not exceed two hours. Which steps should the solutions architect take? (Choose TWO.)

- A. Run an AWS DMS full-load-only task over Direct Connect during the cutover window, and rely on DMS to convert the PL/SQL packages and triggers automatically.
- B. Use AWS DMS Schema Conversion or AWS SCT to convert the schema and code objects, and manually fix the items that the assessment report flags.
- C. Export the database with Oracle Data Pump, copy the dump file to Amazon S3 over Direct Connect, and import it into Aurora PostgreSQL with the pg_restore utility.
- D. Enable supplemental logging on the source, run a DMS full load and change data capture (CDC) task, and cut over when the CDC latency is near zero.
- E. Create an Aurora PostgreSQL read replica of the Oracle database over Direct Connect, and promote it when the cutover window starts.

**Answer:** B, D

**Explanation:** Đáp án B, D — A heterogeneous Oracle-to-PostgreSQL move needs schema/code conversion first, then DMS full load plus CDC with supplemental logging so the cutover only waits for near-zero lag.

**Domain 4 · Task 4.1 · skill 4.1.3** ((migration database heterogeneous bằng DMS).)

**Vì sao đúng:**
- B: Oracle → Aurora PostgreSQL là **heterogeneous**: phải chuyển schema và code (PL/SQL, trigger) bằng **DMS Schema Conversion hoặc SCT**; công cụ không chuyển 100%, assessment report chỉ ra phần phải sửa tay.
- D: **Full load + CDC** là mô hình downtime tối thiểu; nguồn Oracle cần bật **supplemental logging** (ARCHIVELOG). Cutover khi độ trễ CDC gần 0 nên vừa trong 2 giờ.

**Vì sao sai:**
- A: DMS không tự chuyển PL/SQL/trigger/index phức tạp, và full-load-only buộc ngừng ghi suốt thời gian nạp 6 TB.
- C: Data Pump tạo dump Oracle, `pg_restore` đọc dump PostgreSQL: không tương thích; cũng là downtime dài.
- E: Không có read replica Aurora PostgreSQL từ nguồn Oracle (replica cùng engine mới có).

**Tài liệu:** [4.1 §3.2 Homogeneous và heterogeneous](D4-resilience-migration/4.1-chien-luoc-migration.md#32-homogeneous-và-heterogeneous), [§3.1 DMS: kiến trúc](D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc), [§3.3 Schema Conversion](D4-resilience-migration/4.1-chien-luoc-migration.md#33-schema-conversion-dms-schema-conversion-và-sct)

---

## Q mock01-q52
- domain: resilient
- task: 4.1
- topic: migration
- services: ALB, Lambda, EC2, OpenSearch
- tags: elb-features
- difficulty: medium
- time: 144
- skills: 4.1.s5
- concept: (refactor, strangler fig, hiện đại hoá dần).
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#52-strangler-fig-pattern
- source: practice-exams/mock-01-exam.md#Q52

A logistics company runs a monolithic Java application on Amazon EC2 instances behind an Application Load Balancer. The company cannot freeze releases and wants to modernize incrementally: the search feature moves first to a new AWS Lambda and Amazon OpenSearch Service implementation, followed by other features over the next year. The team must be able to roll back any step quickly and must expose a single hostname to customers throughout the migration. Which approach carries the LEAST risk?

- A. Keep the ALB as a facade, and add path-based listener rules that forward each migrated feature to its new target group, starting with /search/* on Lambda; revert a rule to roll back.
- B. Build the complete new serverless application in parallel and use Amazon Route 53 weighted records to shift all traffic gradually from the monolith to the new application over several weeks.
- C. Containerize the monolith on Amazon ECS with AWS Fargate behind the same ALB first, and rewrite all features as separate services in a single release once the containers are stable.
- D. Use AWS DMS to replicate the monolith's database continuously into a new Amazon DynamoDB table, and change the monolith's search code to query the new table directly.

**Answer:** A

**Explanation:** Đáp án A — An ALB facade with path-based rules is the strangler fig pattern: features move one path at a time and any step is rolled back by reverting a rule.

**Domain 4 · Task 4.1 · skill 4.1.5** ((refactor, strangler fig, hiện đại hoá dần).)

**Vì sao đúng:** **Strangler fig**: đặt **facade** trước monolith (ở đây ALB giữ nguyên hostname), định tuyến từng chức năng (`/search/*`) sang dịch vụ mới bằng rule theo đường dẫn; rollback chỉ là đổi lại rule. Rủi ro thấp, không đóng băng phát hành, monolith teo dần.

**Vì sao sai:**
- B: Big-bang: phải xây xong **toàn bộ** ứng dụng mới trước; Route 53 weighted chuyển theo **cả endpoint**, không theo từng đường dẫn/chức năng.
- C: Container hoá rồi viết lại trong **một lần phát hành** là big-bang, mâu thuẫn "tăng dần".
- D: DMS chỉ đồng bộ dữ liệu; không tạo lớp định tuyến và để ứng dụng truy vấn trực tiếp bảng mới làm thay đổi monolith, khó rollback.

**Tài liệu:** [4.1 §5.2 Strangler fig pattern](D4-resilience-migration/4.1-chien-luoc-migration.md#52-strangler-fig-pattern)

---

## Q mock01-q53
- domain: resilient
- task: 4.1
- topic: migration
- services: DataSync, Direct Connect, VPC Endpoint, S3
- difficulty: medium
- time: 144
- skills: 4.1.s3
- concept: (di chuyển dữ liệu file bằng DataSync).
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject, D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền
- source: practice-exams/mock-01-exam.md#Q53

A research institute must copy 150 TB of NFS-hosted archive data from its data center to Amazon S3 within eight weeks. A 1 Gbps AWS Direct Connect connection with a private virtual interface is available, but production traffic needs at least 60% of the bandwidth at all times. Files continue to change on the source during the migration, and the institute needs verification that every file arrived intact. Which solution meets these requirements?

- A. Deploy an Amazon S3 File Gateway on premises, mount its file share over NFS on a copy server, and copy the archive onto the share with rsync.
- B. Create an AWS Transfer Family SFTP endpoint backed by Amazon S3, create a user for each research group, and have the groups upload their data over SFTP.
- C. Run aws s3 sync from several servers over the internet connection with maximum parallelism so that the transfer finishes within three weeks.
- D. Deploy an AWS DataSync agent on premises, limit the task to about 400 Mbps over Direct Connect to a DataSync VPC endpoint, and rerun the task until the cutover.

**Answer:** D

**Explanation:** Đáp án D — DataSync provides bandwidth throttling, incremental runs and integrity verification over Direct Connect, and 400 Mbps finishes 150 TB in about six weeks.

**Domain 4 · Task 4.1 · skill 4.1.3** ((di chuyển dữ liệu file bằng DataSync).)

**Vì sao đúng:** **DataSync** chuyển NFS → S3 với **giới hạn băng thông** (400 Mbps là phần còn lại sau khi nhường 60% cho production), **chạy lặp incremental** để bắt file thay đổi, **kiểm tra toàn vẹn** (checksum), đi qua **Direct Connect + VPC endpoint** không qua Internet. Tính nhẩm: 150 TB × 8 ÷ (0,4 Gbps × 0,8) ≈ 43 ngày ≈ 6 tuần, nằm trong 8 tuần.

**Vì sao sai:**
- A: File Gateway dành cho truy cập liên tục kiểu file share có cache, không phải công cụ di cư hàng loạt. Gateway có thể giới hạn băng thông upload nhưng **mặc định không giới hạn** và phương án này không cấu hình; `rsync` chỉ kiểm tra tới file share của gateway, không xác minh object đã tới S3.
- B: Transfer Family dành cho đối tác gửi file qua SFTP, không phải công cụ di cư hàng loạt có throttling.
- C: Chạy qua Internet với song song tối đa bỏ qua Direct Connect, không giới hạn băng thông, và không có bước xác minh toàn bộ dữ liệu giữa nguồn và đích như DataSync (`sync` có chép lại file thay đổi, nhưng chỉ so kích thước và thời gian sửa).

**Tài liệu:** [4.1 §3.5 DataSync](D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject), [§3.6 Bảng thời gian truyền](D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền)

---

## Q mock01-q54
- domain: resilient
- task: 4.2
- topic: resilience
- services: Aurora, EC2 Auto Scaling, ALB, EC2
- tags: dr-pilot-light, ami, aurora-global-database
- difficulty: medium
- time: 144
- skills: 4.2.s1
- concept: (thiết kế DR theo RTO/RPO/chi phí).
- refs: D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr, D4-resilience-migration/4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu
- source: practice-exams/mock-01-exam.md#Q54

An insurer runs a claims portal in us-east-1 with an Application Load Balancer, an Auto Scaling group of Amazon EC2 instances, and an Amazon Aurora MySQL cluster. The business requires a recovery time objective of 15 minutes and a recovery point objective of one minute if the Region fails. A test of a pilot light approach that already used a pre-baked AMI showed that launching the application tier from zero and getting it ready to serve still takes about 25 minutes. A short disruption is acceptable, and the company does not need zero downtime. Which disaster recovery design meets the requirements at the LOWEST cost?

- A. Create a pilot light in us-west-2 with an Aurora Global Database secondary cluster and a pre-baked AMI, and raise the Auto Scaling group from zero when a disaster is declared.
- B. Run the full application at production capacity in both Regions behind Amazon Route 53 weighted records, and use an Aurora Global Database with write forwarding.
- C. Run a scaled-down copy of the full stack in us-west-2 with an Aurora Global Database secondary cluster, and scale out the Auto Scaling group when a disaster is declared.
- D. Copy Aurora snapshots and AMIs to us-west-2 on an hourly schedule by using AWS Backup, and restore the database and the application tier when a disaster is declared.

**Answer:** C

**Explanation:** Đáp án C — Warm standby keeps a running scaled-down stack that meets the 15-minute RTO, while pilot light needs about 25 minutes and active/active costs more than required.

**Domain 4 · Task 4.2 · skill 4.2.1** ((thiết kế DR theo RTO/RPO/chi phí).)

**Vì sao đúng:** RPO 1 phút → sao chép liên tục tầng dữ liệu (**Aurora Global Database**, lag thường dưới 1 giây). RTO 15 phút nhưng dựng tầng ứng dụng từ 0 mất 25 phút: cần tầng ứng dụng **đã chạy sẵn ở quy mô nhỏ** = **warm standby**, scale lên khi sự cố. Rẻ hơn active/active mà vẫn đạt RTO.

**Vì sao sai:**
- A: Pilot light có DB nhưng app capacity 0: thực nghiệm (đã dùng AMI pre-baked) vẫn mất 25 phút > RTO 15 phút.
- B: Active/active (cả hai Region full capacity) vượt yêu cầu "không cần zero downtime" và đắt nhất.
- D: Backup & restore có RTO nhiều giờ, RPO theo chu kỳ sao lưu, không đạt 1 phút.

**Tài liệu:** [4.2 §1.2 Bốn chiến lược DR](D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr), [§1.3 Pilot light và warm standby](D4-resilience-migration/4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu)

---

## Q mock01-q55
- domain: resilient
- task: 4.2
- topic: resilience
- services: Systems Manager, CloudFormation
- tags: rto-rpo, multi-region
- difficulty: hard
- time: 144
- skills: 4.2.s3
- concept: (đánh giá DR và runbook phục hồi: Resilience Hub, Systems Manager).
- refs: D4-resilience-migration/4.2-disaster-recovery.md#31-aws-resilience-hub, D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác
- source: practice-exams/mock-01-exam.md#Q55

A financial services company runs a three-tier application whose resources are defined in an AWS CloudFormation stack. The business wants (1) an assessment of whether the current architecture can meet an RTO of 30 minutes and an RPO of 5 minutes for an Availability Zone failure and for a Region failure, with recommendations for closing the gaps, and (2) a documented, executable recovery procedure for promoting the database in the secondary Region that pauses for human approval before the promotion. Which combination of actions meets these requirements? (Choose TWO.)

- A. Import the stack into AWS Resilience Hub, define a resiliency policy with the RTO and RPO targets for each disruption type, and run an assessment.
- B. Run AWS Backup restore testing against the recovery points of the database and use the measured restore duration as the estimate of the application RTO.
- C. Deploy an AWS Config conformance pack for reliability best practices in both Regions, and treat a compliant status as proof that the RTO and RPO targets are met.
- D. Author an AWS Systems Manager Automation runbook with an aws:approve step before the promotion step, and run it with an assumed role during a failover.
- E. Configure AWS Elastic Disaster Recovery to replicate the database and application servers continuously, and launch recovery instances in the secondary Region.

**Answer:** A, D

**Explanation:** Đáp án A, D — Resilience Hub assesses a policy of RTO and RPO per disruption type and gives recommendations, and a Systems Manager Automation runbook supports an approval step before promotion.

**Domain 4 · Task 4.2 · skill 4.2.3** ((đánh giá DR và runbook phục hồi: Resilience Hub, Systems Manager).)

**Vì sao đúng:**
- A: **Resilience Hub** nhập ứng dụng từ CloudFormation stack, dùng **resiliency policy** (RTO/RPO cho Application, Infrastructure, AZ, Region), đánh giá và đưa khuyến nghị (cấu hình, alarm, SOP, thử nghiệm FIS).
- D: **Systems Manager Automation runbook** có thể chứa bước **`aws:approve`** để chờ con người trước khi hành động nguy hiểm (promote DB), chạy được qua `AutomationAssumeRole`.

**Vì sao sai:**
- B: Restore testing chỉ chứng minh backup phục hồi được và đo thời gian restore, không đánh giá RTO/RPO của cả kiến trúc theo sự cố AZ/Region.
- C: Config conformance pack kiểm tra cấu hình tuân thủ, không ước lượng RTO/RPO.
- E: DRS thực hiện sao chép/phục hồi, không đánh giá mục tiêu, không phải runbook có phê duyệt (và DB managed nên dùng cơ chế sao chép riêng).

**Tài liệu:** [4.2 §3.1 AWS Resilience Hub](D4-resilience-migration/4.2-disaster-recovery.md#31-aws-resilience-hub), [§3.2 Runbook phục hồi với Systems Manager](D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác)

---

## Q mock01-q56
- domain: resilient
- task: 4.2
- topic: resilience
- services: Elastic Disaster Recovery
- tags: compliance, rto-rpo, pitr, snapshots, subnets
- difficulty: medium
- time: 144
- skills: 4.2.s5
- concept: (kiểm thử và xác thực DR bằng drill).
- refs: D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425, D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi
- source: practice-exams/mock-01-exam.md#Q56

A healthcare company protects 200 on-premises servers with AWS Elastic Disaster Recovery. Auditors require a quarterly test that proves the applications start in AWS within the 30-minute RTO. The test must not interrupt replication or affect production, must use a recent point-in-time state, and must not leave long-running costs behind. Which approach meets these requirements?

- A. Pause replication on the source servers, launch recovery instances in the production subnets, record the time until the applications start, and resume replication after the audit.
- B. Launch drill instances from a recent point-in-time snapshot into an isolated test subnet, validate the application, record the elapsed time, and terminate the instances.
- C. Run an AWS Resilience Hub assessment of the application each quarter against a 30-minute RTO policy, and submit the estimated RTO from the report as the evidence.
- D. Restore the most recent AWS Backup recovery points of the servers into an isolated test subnet, measure the restore time, and terminate the restored instances.

**Answer:** B

**Explanation:** Đáp án B — A DRS drill launches test instances from point-in-time snapshots without interrupting replication or production, and the drill instances are terminated afterwards.

**Domain 4 · Task 4.2 · skill 4.2.5** ((kiểm thử và xác thực DR bằng drill).)

**Vì sao đúng:** **DRS drill** khởi chạy instance thử từ snapshot point-in-time **không gián đoạn replication**, không đụng production; đặt trong subnet cô lập, xác nhận ứng dụng và ghi thời gian thực tế (RTO), rồi **xoá instance drill** để không tốn chi phí kéo dài.

**Vì sao sai:**
- A: Tạm dừng replication phá vỡ RPO; recovery instance trong subnet production là kịch bản phục hồi thật, không phải diễn tập.
- C: Resilience Hub cho **ước lượng**, không phải bằng chứng đã khởi động thật trong 30 phút.
- D: Máy được bảo vệ bằng DRS (không phải AWS Backup); restore từ Backup không kiểm chứng đúng quy trình DR đang dùng.

**Tài liệu:** [4.2 §5 Kiểm thử và xác thực DR](D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425), [§2.3 Chỉ số và đặc tính DRS](D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi)

---

## Q mock01-q57
- domain: resilient
- task: 4.2
- topic: resilience
- services: CloudFormation
- tags: rto-rpo, dr-warm-standby, dr-backup-restore, multi-region
- difficulty: medium
- time: 144
- skills: 4.2.s1
- concept: (phân tầng workload và chọn chiến lược DR theo chi phí).
- refs: D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo, D4-resilience-migration/4.2-disaster-recovery.md#16-chi-phí-dr-các-điểm-tối-ưu
- source: practice-exams/mock-01-exam.md#Q57

A company runs three workloads in us-east-1. Payments requires an RTO of 5 minutes and an RPO of seconds. Reporting requires an RTO of 8 hours and an RPO of 4 hours; restore tests of its database complete in under three hours. Internal tools require an RTO of 3 days and an RPO of 1 day, and all of their infrastructure is defined in AWS CloudFormation templates. The company wants to choose Region-failure disaster recovery strategies that meet each workload's objectives at the LOWEST total cost. Which assignment should a solutions architect recommend?

- A. Payments: pilot light with replicated data and no running compute. Reporting: warm standby at reduced capacity. Internal tools: backup and restore from daily cross-Region copies.
- B. Payments: multi-site active/active at full capacity in both Regions. Reporting: pilot light with a replicated database. Internal tools: warm standby at minimum capacity.
- C. Payments: warm standby. Reporting: pilot light with a continuously replicated database. Internal tools: pilot light, with compute deployed from the CloudFormation templates.
- D. Payments: warm standby. Reporting: backup and restore with cross-Region copies every two hours. Internal tools: backup and restore from daily copies with CloudFormation.

**Answer:** D

**Explanation:** Đáp án D — Each workload gets the cheapest strategy that meets its objectives: warm standby for 5-minute RTO, scheduled backup copies for 8-hour RTO, and IaC redeploy for 3-day RTO.

**Domain 4 · Task 4.2 · skill 4.2.1** ((phân tầng workload và chọn chiến lược DR theo chi phí).)

**Vì sao đúng:** Chọn chiến lược **rẻ nhất vẫn đạt mục tiêu**: Payments RTO 5 phút/RPO giây → **warm standby** (không cần active/active vì không đòi RTO = 0). Reporting RTO 8 giờ, RPO 4 giờ, restore test dưới 3 giờ → **backup and restore** với bản sao cross-Region mỗi 2 giờ (RPO ≤ 4 giờ). Internal tools RTO 3 ngày, RPO 1 ngày, hạ tầng đã là IaC → **backup and restore** + dựng lại bằng CloudFormation, không trả tiền tài nguyên chờ.

**Vì sao sai:**
- A: Payments pilot light không đạt RTO 5 phút; Reporting warm standby là đắt vượt nhu cầu.
- B: Active/active cho Payments và warm standby cho tools đều quá mức cần thiết.
- C: Pilot light cho Reporting và tools trả tiền DB chạy sẵn không cần thiết khi RTO tính bằng giờ/ngày.

**Tài liệu:** [4.2 §1.4 Quy tắc chọn theo RTO/RPO](D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo), [§1.6 Chi phí DR](D4-resilience-migration/4.2-disaster-recovery.md#16-chi-phí-dr-các-điểm-tối-ưu)

---

## Q mock01-q58
- domain: resilient
- task: 4.3
- topic: resilience
- services: AWS Backup, IAM, RAM, Organizations
- tags: threat-detection, cross-account-access, iam-roles
- difficulty: hard
- time: 144
- skills: 4.3.s1
- concept: (quản trị backup tập trung, cross-account; bảo vệ trước ransomware).
- refs: D4-resilience-migration/4.3-business-continuity.md#12-quản-trị-tập-trung-trong-aws-organizations, D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic
- source: practice-exams/mock-01-exam.md#Q58

A company has 150 AWS accounts in AWS Organizations. The security team, which owns a separate account, wants every account that has resources tagged Backup=daily to receive the same backup plan, including accounts created later, managed centrally. It also wants copies stored in a central backup account in a way that credentials stolen from a workload account cannot delete them, and that allows restoring directly from the central account if a workload account is compromised. Which combination of steps meets these requirements? (Choose TWO.)

- A. In each workload account, deploy a CloudFormation stack through a self-managed StackSet that creates a local backup plan for the Backup=daily tag, and review the compliance of each plan quarterly.
- B. Enable cross-account management in AWS Backup, and attach a backup policy that selects resources by the Backup=daily tag to the root or an OU, with a matching vault and IAM role in each account.
- C. Add a copy action to the policy that copies recovery points to a logically air-gapped vault in the central backup account, and share the vault through AWS RAM for restores.
- D. Add a copy action that sends recovery points to an Amazon S3 bucket with S3 Object Lock in the central account by using a custom AWS Lambda function in every account.
- E. Create a backup plan in the management account that lists the resource ARNs of every workload account, and let AWS Backup protect those resources directly in one central vault.

**Answer:** B, C

**Explanation:** Đáp án B, C — An Organizations backup policy with tag selection applies centrally to current and new accounts, and a copy action to a logically air-gapped vault shared by RAM allows restore from the central account.

**Domain 4 · Task 4.3 · skill 4.3.1** ((quản trị backup tập trung, cross-account; bảo vệ trước ransomware).)

**Vì sao đúng:**
- B: **Backup policy của Organizations** (cần bật cross-account management) gắn vào root/OU, chọn tài nguyên theo **tag**, tự áp cho account hiện có và account mới. Mỗi account phải có vault trùng tên và IAM role mà plan dùng.
- C: **Copy action** sang **logically air-gapped vault** ở account backup trung tâm: vault luôn bật Vault Lock compliance, tách khỏi credential của account workload, và có thể **chia sẻ qua RAM để restore trực tiếp** khi account nguồn bị xâm phạm.

**Vì sao sai:**
- A: StackSet self-managed không có auto-deployment cho account mới, plan cục bộ do admin account đó sửa/xoá được, không phải quản trị tập trung.
- D: Lambda tự viết tốn vận hành, bỏ qua recovery point và công cụ restore của AWS Backup.
- E: Plan ở management account không bảo vệ trực tiếp tài nguyên account khác; chọn theo ARN cũng không dùng được với backup policy của Organizations (chỉ theo loại/tag).

**Tài liệu:** [4.3 §1.2 Quản trị tập trung trong Organizations](D4-resilience-migration/4.3-business-continuity.md#12-quản-trị-tập-trung-trong-aws-organizations), [§1.4 Logically air-gapped vault](D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic)

---

## Q mock01-q59
- domain: resilient
- task: 4.3
- topic: resilience
- services: NAT Gateway, ECS, Fargate, ALB, Aurora
- tags: subnets
- difficulty: medium
- time: 144
- skills: 4.3.s3
- concept: (kiến trúc chịu lỗi: dư thừa, static stability, tránh điểm lỗi chung).
- refs: D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi, D4-resilience-migration/4.3-business-continuity.md#34-failure-domain-và-blast-radius
- source: practice-exams/mock-01-exam.md#Q59

A payments company runs its API on Amazon ECS on AWS Fargate across three Availability Zones behind an Application Load Balancer, with an Amazon Aurora cluster that has a reader in each Availability Zone. All private subnets send outbound traffic through a single NAT gateway in one Availability Zone. A game-day test that simulated the loss of an Availability Zone caused several minutes of errors: the remaining zones were saturated while ECS launched replacement tasks, and when the NAT gateway's zone failed, tasks in the other zones could not reach the external payment processors. The company wants the service to ride through the loss of one Availability Zone without waiting on scaling or control-plane actions. Which change should a solutions architect make?

- A. Run enough tasks for any two Availability Zones to carry the peak load, and deploy a NAT gateway in each zone with route tables that keep each subnet's traffic in its own zone.
- B. Lower the target value of the ECS target tracking policy, shorten the scale-out cooldown, and raise the maximum task count so that replacement tasks start sooner after the loss of a zone.
- C. Add a deep health check on the ALB that also calls the payment processors and the analytics service, so that unhealthy tasks are removed from rotation faster.
- D. Deploy the same stack in a second Region with an Aurora Global Database, and use Amazon Route 53 weighted records for both Regions, keeping a single NAT gateway in each Region.

**Answer:** A

**Explanation:** Đáp án A — Static stability means pre-provisioned capacity for the loss of one AZ plus one NAT gateway per AZ, so no scaling or control-plane action is needed.

**Domain 4 · Task 4.3 · skill 4.3.3** ((kiến trúc chịu lỗi: dư thừa, static stability, tránh điểm lỗi chung).)

**Vì sao đúng:** **Static stability**: dư công suất sẵn để mất một AZ mà không cần chờ scale hay gọi control plane (chạy đủ task để hai AZ còn lại gánh đỉnh). **NAT gateway mỗi AZ** + route table theo AZ loại bỏ NAT là điểm lỗi chung.

**Vì sao sai:**
- B: Scaling phản ứng vẫn cần thời gian khởi chạy task sau khi lỗi xảy ra; không loại điểm lỗi NAT.
- C: Health check sâu gọi dependency phụ (analytics, processor bên ngoài) có thể kéo hàng loạt task ra khỏi rotation khi dependency đó chậm (lỗi dây chuyền); health check nên kiểm tra dependency thiết yếu có kiểm soát.
- D: Thêm Region làm tăng chi phí và phức tạp, không sửa NAT đơn lẻ trong mỗi Region; vấn đề là failure domain AZ.

**Tài liệu:** [4.3 §3.3 Mẫu thiết kế chịu lỗi](D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi), [§3.4 Failure domain và blast radius](D4-resilience-migration/4.3-business-continuity.md#34-failure-domain-và-blast-radius)

---

## Q mock01-q60
- domain: resilient
- task: 4.3
- topic: resilience
- services: Fault Injection Service, EC2 Auto Scaling, Aurora
- difficulty: medium
- time: 144
- skills: 4.3.s5
- concept: (chaos engineering với AWS Fault Injection Service).
- refs: D4-resilience-migration/4.3-business-continuity.md#52-fis-thành-phần, D4-resilience-migration/4.3-business-continuity.md#51-nguyên-tắc-chaos-engineering
- source: practice-exams/mock-01-exam.md#Q60

A retailer wants to prove that its checkout service, which runs on Amazon EC2 Auto Scaling groups in three Availability Zones with an Aurora cluster, keeps its error rate below 1% and its p99 latency below 800 ms when one Availability Zone becomes unavailable. The test must start in a pre-production environment that mirrors production, limit the blast radius, stop automatically if the checkout error rate rises above the threshold, and be repeatable from a CI/CD pipeline. Which solution meets these requirements?

- A. Write a script that the pipeline runs to terminate every instance tagged with the target Availability Zone, and ask an engineer to watch a dashboard and cancel the script if errors increase.
- B. Run an AWS Resilience Hub assessment on the application from the pipeline, and treat the estimated RTO and RPO for a zone disruption as evidence that the zone loss is tolerated.
- C. Create an AWS Fault Injection Service experiment template that targets tagged instances in one Availability Zone, with a checkout error-rate alarm as a stop condition, and run it from the pipeline.
- D. Configure Amazon Route 53 health checks to fail artificially for the load balancer nodes of one Availability Zone from a pipeline step, and measure how quickly traffic moves to the other two zones.

**Answer:** C

**Explanation:** Đáp án C — A FIS experiment template with tag-based targets, a CloudWatch stop condition and a steady-state hypothesis gives a controlled, automated, repeatable AZ-loss experiment.

**Domain 4 · Task 4.3 · skill 4.3.5** ((chaos engineering với AWS Fault Injection Service).)

**Vì sao đúng:** **FIS experiment template** gồm action, **target giới hạn theo tag/AZ (blast radius nhỏ)** và **stop condition = CloudWatch alarm** tỉ lệ lỗi checkout: tự dừng khi vượt ngưỡng. Có **giả thuyết trạng thái ổn định** (error < 1%, p99 < 800 ms), chạy được từ pipeline CI/CD và lặp lại.

**Vì sao sai:**
- A: Script tự viết, không có stop condition tự động (phụ thuộc người nhìn dashboard), khó lặp lại và kiểm toán.
- B: Resilience Hub là đánh giá tĩnh/ước lượng, không gây lỗi thật để quan sát hành vi.
- D: Giả lập health check Route 53 hỏng chỉ kiểm tra DNS failover, không mô phỏng mất AZ của tầng tính toán/CSDL.

**Tài liệu:** [4.3 §5.2 FIS: thành phần](D4-resilience-migration/4.3-business-continuity.md#52-fis-thành-phần), [§5.1 Nguyên tắc chaos engineering](D4-resilience-migration/4.3-business-continuity.md#51-nguyên-tắc-chaos-engineering)

---

## Q mock01-q61
- domain: operations
- task: 5.1
- topic: devtools
- services: CloudFormation, VPC, RDS
- tags: subnets, security-groups, infrastructure-as-code
- difficulty: medium
- time: 144
- skills: 5.1.s1
- concept: (IaC khai báo bằng CloudFormation; đưa hạ tầng có sẵn vào IaC).
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional
- source: practice-exams/mock-01-exam.md#Q61

A company created a production VPC, several subnets, three Amazon RDS for PostgreSQL instances, and the related security groups manually in the console over several years. Management wants all of these resources managed with AWS CloudFormation, but the databases hold production data and must not be recreated or experience downtime. The DevOps team wants the LEAST effort to obtain templates. Which approach meets these requirements?

- A. Write a template that declares the same resources with identical names and run create-stack so that CloudFormation adopts the existing resources that have matching physical IDs.
- B. Take snapshots of the three databases, delete the manually created resources in a maintenance window, and deploy new templates that restore the databases from the snapshots.
- C. Create an empty stack and run drift detection on it so that CloudFormation reports the unmanaged resources in the account as drift, and copy the reported properties into the template.
- D. Use the CloudFormation IaC generator to create a template from the existing resources, set a DeletionPolicy on the databases, and import the resources into a new stack.

**Answer:** D

**Explanation:** Đáp án D — The IaC generator scans existing resources and produces a template, and resource import brings them under a stack without recreation, with a DeletionPolicy protecting the databases.

**Domain 5 · Task 5.1 · skill 5.1.1** ((IaC khai báo bằng CloudFormation; đưa hạ tầng có sẵn vào IaC).)

**Vì sao đúng:** **IaC generator** quét account/Region (qua Cloud Control API), **sinh template** cho tài nguyên tạo thủ công, rồi **resource import** đưa vào stack mà **không tạo lại tài nguyên**. Cần đặt `DeletionPolicy` (ví dụ `Retain`/`Snapshot`) cho database để bảo vệ dữ liệu. Ít công sức nhất, không downtime.

**Vì sao sai:**
- A: CloudFormation không "nhận nuôi" tài nguyên trùng tên khi `create-stack`; việc tạo sẽ lỗi vì tài nguyên đã tồn tại (phải dùng import).
- B: Xoá và tái tạo database production gây downtime và rủi ro mất dữ liệu: trái yêu cầu.
- C: Drift detection chỉ áp dụng cho tài nguyên **đã thuộc stack**; stack rỗng không phát hiện được tài nguyên ngoài stack.

**Tài liệu:** [5.1 §1.2 Giải phẫu CloudFormation (mục "Đưa hạ tầng có sẵn vào IaC")](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional)

---

## Q mock01-q62
- domain: operations
- task: 5.1
- topic: devtools
- services: Secrets Manager, KMS, CDK, RDS
- tags: key-rotation, iam-policies
- difficulty: medium
- time: 144
- skills: 5.1.s3
- concept: (quản lý secret trong mã hạ tầng).
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn, D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#34-đa-account-đa-region-với-secret
- source: practice-exams/mock-01-exam.md#Q62

A company deploys a customer portal with an AWS CDK pipeline into three accounts. Each deployment creates an Amazon RDS for PostgreSQL database. Requirements: no password may appear in templates, source control, or pipeline variables; the database credentials must rotate automatically every 30 days; and an analytics application in a separate account must be able to read the secret. Which solution meets these requirements with the LEAST operational overhead?

- A. Create an AWS Secrets Manager secret with GenerateSecretString encrypted with the default aws/secretsmanager key, add a rotation schedule that uses a hosted rotation function, and add a resource policy that allows the analytics account to read the secret.
- B. Create a Secrets Manager secret with GenerateSecretString and a customer managed KMS key whose key policy allows the analytics account, add a rotation schedule with a hosted rotation function, and add a resource policy for the analytics role.
- C. Store the password as an AWS Systems Manager Parameter Store SecureString, rotate it with an Amazon EventBridge rule and a custom Lambda function, and share the parameter with the analytics account through AWS RAM.
- D. Pass the password to the stack as a NoEcho parameter that the pipeline reads from an encrypted AWS CodeBuild environment variable, and rotate it by rerunning the pipeline every 30 days.

**Answer:** B

**Explanation:** Đáp án B — A Secrets Manager secret with GenerateSecretString and hosted rotation needs a customer managed KMS key to be readable cross-account, because the AWS managed key cannot be shared.

**Domain 5 · Task 5.1 · skill 5.1.3** ((quản lý secret trong mã hạ tầng).)

**Vì sao đúng:** `AWS::SecretsManager::Secret` với **`GenerateSecretString`** tạo mật khẩu ngẫu nhiên nên không ai thấy hoặc đưa vào template/pipeline; database dùng dynamic reference. **RotationSchedule + HostedRotationLambda** cho rotation 30 ngày không cần tự viết Lambda. Chia sẻ cross-account cần **customer managed key** (key policy cho account phân tích) **và** resource policy trên secret.

**Vì sao sai:**
- A: Khoá **`aws/secretsmanager` (AWS managed) không chia sẻ được** giữa account, nên account phân tích không giải mã được dù resource policy cho phép.
- C: Parameter Store **không có rotation tích hợp**; phải tự dựng EventBridge + Lambda (nhiều vận hành hơn) và Standard parameter không chia sẻ được.
- D: `NoEcho` chỉ che hiển thị, không mã hoá; mật khẩu vẫn đi qua biến pipeline (vi phạm yêu cầu) và "rotate bằng chạy lại pipeline" không xoay mật khẩu thực của DB.

**Tài liệu:** [5.1 §3.2 Đưa secret vào CloudFormation an toàn](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn), [§3.4 Đa account, đa Region với secret](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#34-đa-account-đa-region-với-secret)

---

## Q mock01-q63
- domain: operations
- task: 5.1
- topic: devtools
- services: Organizations, IAM, CloudWatch
- tags: iam-roles
- difficulty: hard
- time: 144
- skills: 5.1.s4
- concept: (triển khai đa account, đa Region với StackSets).
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#42-hai-mô-hình-quyền, D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#44-operation-preferences-kiểm-soát-độ-an-toàn-khi-triển-khai-quy-mô-lớn, D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#45-những-lỗi-stackset-hay-gặp-đề-ra
- source: practice-exams/mock-01-exam.md#Q63

A company has 250 accounts organized in OUs of AWS Organizations, and new accounts are added every week. A security baseline made of IAM roles and a set of CloudWatch alarms must be deployed to every member account in four Regions, including accounts created later. The team wants to roll out changes safely: a low-risk pilot Region must be updated first, and the rollout of a Region must stop quickly if stack instances fail. Which combination of actions meets these requirements? (Choose TWO.)

- A. Create a service-managed StackSet with trusted access for AWS Organizations enabled, target the OUs, and turn on automatic deployment.
- B. Create a self-managed StackSet, pre-create the execution role in every account, and turn on automatic deployment so that new accounts receive the stack.
- C. Set operation preferences with sequential Region concurrency, put the pilot Region first in the Region order, and use a low failure tolerance count.
- D. Set the maximum concurrent percentage to 100 with parallel Region concurrency so that the update finishes sooner, and run drift detection afterwards to find failed instances.
- E. Hard-code the IAM role names in the template so that audit tooling can find them, and deploy the template unchanged to all four Regions.

**Answer:** A, C

**Explanation:** Đáp án A, C — A service-managed StackSet with auto-deployment covers new accounts in the OUs, and sequential Regions with a pilot first and low failure tolerance make the rollout safe.

**Domain 5 · Task 5.1 · skill 5.1.4** ((triển khai đa account, đa Region với StackSets).)

**Vì sao đúng:**
- A: **Service-managed permissions** (bật trusted access với Organizations) nhắm vào **OU** và hỗ trợ **auto-deployment**: account mới vào OU tự nhận stack.
- C: **Operation preferences**: `RegionConcurrencyType = SEQUENTIAL`, `RegionOrder` đặt Region pilot đầu tiên, `FailureToleranceCount` thấp để dừng sớm khi stack instance lỗi.

**Vì sao sai:**
- B: Auto-deployment **chỉ có với service-managed**; self-managed không tự phủ account mới.
- D: Concurrency 100% và Region song song làm lỗi lan nhanh ra mọi Region trước khi kịp dừng; drift detection không thay thế failure tolerance.
- E: Role IAM đặt tên cố định bị trùng giữa các Region trong cùng account (IAM là toàn cầu) và cần `CAPABILITY_NAMED_IAM`; stack instance sẽ lỗi.

**Tài liệu:** [5.1 §4.2 Hai mô hình quyền](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#42-hai-mô-hình-quyền), [§4.4 Operation preferences](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#44-operation-preferences-kiểm-soát-độ-an-toàn-khi-triển-khai-quy-mô-lớn), [§4.5 Những lỗi StackSet hay gặp](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#45-những-lỗi-stackset-hay-gặp-đề-ra)

---

## Q mock01-q64
- domain: operations
- task: 5.2
- topic: devtools
- services: CodePipeline, CodeBuild, VPC, ECS
- tags: subnets
- difficulty: medium
- time: 144
- skills: 5.2.s1
- concept: (thiết kế CI/CD: CodePipeline, CodeBuild, CodeConnections).
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline, D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#14-aws-codebuild
- source: practice-exams/mock-01-exam.md#Q64

A company hosts its source code in GitHub Enterprise Cloud. The platform team wants an AWS-native CI/CD pipeline for a containerized service on Amazon ECS. Requirements: the pipeline starts only for pushes to release/* branches that change files under service/; the build runs in private subnets and downloads dependencies from an internal artifact repository; a release manager approves before the production stage; and if the production stage fails, the pipeline automatically redeploys the last successful revision. Which solution meets these requirements with the LEAST custom code?

- A. Create a V1 CodePipeline pipeline with a GitHub source action that uses a personal access token, filter branches with an Amazon EventBridge rule, and add an AWS Lambda action that redeploys the previous revision when a stage fails.
- B. Create a V2 CodePipeline pipeline with an AWS CodeConnections source and push filters on branch and file path, a CodeBuild project in the VPC, a manual approval before production, and a production stage failure condition that rolls back.
- C. Create a CodeBuild project with a GitHub webhook filter that builds and deploys with the AWS CLI from the buildspec, and sends an Amazon SNS email that asks the release manager to rerun the project manually.
- D. Create a V2 pipeline with an Amazon S3 source that a GitHub Actions workflow updates, run CodeBuild without a VPC so that it reaches the artifact repository through its public endpoint, and implement rollback with a CloudFormation stack policy.

**Answer:** B

**Explanation:** Đáp án B — CodePipeline V2 supports Git trigger filters on branch and file path, stage failure conditions with automatic rollback, and approvals, while CodeConnections avoids long-lived credentials.

**Domain 5 · Task 5.2 · skill 5.2.1** ((thiết kế CI/CD: CodePipeline, CodeBuild, CodeConnections).)

**Vì sao đúng:** **CodePipeline V2** có trigger **lọc theo branch và đường dẫn file** cho Git, **stage condition** (on failure → `ROLLBACK`) để tự triển khai lại revision thành công gần nhất, **Manual approval** action, và Source qua **CodeConnections** (không cần credential dài hạn). **CodeBuild chạy trong VPC** để truy cập kho artifact nội bộ. Gần như không cần code tuỳ biến.

**Vì sao sai:**
- A: V1 không có trigger filter/stage rollback; PAT là credential dài hạn; Lambda rollback là code tuỳ biến.
- C: CodeBuild đơn lẻ không có stage, cổng phê duyệt, rollback tự động; "chạy lại thủ công" không đáp ứng yêu cầu.
- D: CodeBuild ngoài VPC không tới kho nội bộ một cách an toàn; **stack policy chỉ chặn update tài nguyên**, không rollback pipeline.

**Tài liệu:** [5.2 §1.3 AWS CodePipeline](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline), [§1.4 AWS CodeBuild](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#14-aws-codebuild)

---

## Q mock01-q65
- domain: operations
- task: 5.2
- topic: devtools
- services: KMS, IAM, CloudFormation, S3
- tags: least-privilege, iam-policies, iam-roles
- difficulty: hard
- time: 144
- skills: 5.2.s3
- concept: (pipeline đa account: role delegation, KMS cho artifact).
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#42-những-gì-phải-cấu-hình-đề-hay-hỏi-chọn-các-bước, D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#41-mô-hình-account
- source: practice-exams/mock-01-exam.md#Q65

A pipeline in a tooling account deploys AWS CloudFormation stacks to a production account. The pipeline uses the default S3 artifact bucket encryption, and the deploy action fails in the production account with an error that the artifact cannot be decrypted. Which steps should a solutions architect take to fix the problem while following least privilege? (Choose TWO.)

- A. Edit the key policy of the AWS managed key aws/s3 in the tooling account to allow the production account's root principal to use it, and grant that account read access in the artifact bucket policy.
- B. Configure the artifact store to use, by ARN, a customer managed KMS key in the pipeline's Region that allows the pipeline and production roles, and grant the production account access in the bucket policy.
- C. Create an IAM user in the production account with long-term access keys, store them in AWS Secrets Manager in the tooling account, and have a CodeBuild action use them to run the deployment.
- D. Copy the artifacts with an AWS Lambda function in the pipeline into an S3 bucket in the production account that uses the default aws/s3 key, and point the deploy action at that bucket.
- E. Create an IAM role in the production account that trusts the pipeline's service role and allows the deployment, artifact reads, and key decryption, and set it as the roleArn of the deploy action.

**Answer:** B, E

**Explanation:** Đáp án B, E — Cross-account artifacts need a customer managed KMS key and an artifact bucket policy that both admit the target account, plus a cross-account role that the deploy action assumes; AWS managed keys cannot be shared.

**Domain 5 · Task 5.2 · skill 5.2.3** ((pipeline đa account: role delegation, KMS cho artifact).)

**Vì sao đúng:**
- B: Khoá mặc định `aws/s3` **không dùng được cross-account**. Cần **CMK** ở cùng Region với pipeline, key policy cho phép pipeline role và role triển khai ở account đích; cấu hình artifact store dùng key đó (cross-account chỉ dùng key ID/ARN, không dùng alias). Đồng thời **bucket policy của artifact bucket** phải cấp quyền cho account đích: cross-account cần quyền ở cả hai phía.
- E: Ở account đích tạo **role cross-account** tin cậy **service role của pipeline** (role delegation), có quyền triển khai + đọc artifact bucket + `kms:Decrypt`, rồi khai `roleArn` ở action.

**Vì sao sai:**
- A: Không sửa được key policy của khoá AWS managed.
- C: IAM user với access key dài hạn vi phạm nguyên tắc tối thiểu quyền/credential tạm thời; pipeline nên assume role.
- D: Lambda sao chép artifact vào bucket dùng `aws/s3` ở account đích bỏ qua cơ chế artifact của pipeline, thêm thành phần tự viết, và vẫn không giải quyết quyền giải mã của action ở account đích.

**Tài liệu:** [5.2 §4.2 Những gì phải cấu hình](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#42-những-gì-phải-cấu-hình-đề-hay-hỏi-chọn-các-bước), [§4.1 Mô hình account](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#41-mô-hình-account)

---

## Q mock01-q66
- domain: operations
- task: 5.2
- topic: devtools
- services: CodeDeploy, EC2 Auto Scaling, EC2, ALB, CloudWatch
- tags: deployment-strategies
- difficulty: medium
- time: 144
- skills: 5.2.s5
- concept: (chiến lược triển khai có rollback: blue/green).
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook, D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược
- source: practice-exams/mock-01-exam.md#Q66

A company runs 40 Amazon EC2 instances in an Auto Scaling group behind an Application Load Balancer. Its current in-place rolling deployment lowers serving capacity during each release, and when a release fails, rollback means redeploying the previous version across the fleet, which takes about 30 minutes. The company wants no loss of capacity during releases, validation tests before customers receive traffic, automatic rollback when a CloudWatch alarm fires, and the ability to return to the old version within minutes for one hour after a release. Which solution meets these requirements?

- A. Use an AWS CodeDeploy in-place deployment with the HalfAtATime configuration, and rely on automatic rollback when the CloudWatch alarm fires to redeploy the last good revision.
- B. Use an AWS CloudFormation UpdatePolicy with AutoScalingRollingUpdate and a MinInstancesInService value equal to the current fleet size, and add the alarm as a stack rollback trigger.
- C. Use an AWS Elastic Beanstalk rolling deployment policy with a batch size of 25 percent and a load balancer health check, and redeploy the previous application version if the alarm fires.
- D. Use a CodeDeploy blue/green deployment for the Auto Scaling group with a BeforeAllowTraffic test hook, rollback on alarm, and a 60-minute termination wait time for the original instances.

**Answer:** D

**Explanation:** Đáp án D — CodeDeploy blue/green for an Auto Scaling group keeps full capacity, supports validation hooks and alarm rollback, and keeps the original instances for the termination wait time.

**Domain 5 · Task 5.2 · skill 5.2.5** ((chiến lược triển khai có rollback: blue/green).)

**Vì sao đúng:** **CodeDeploy blue/green cho EC2 Auto Scaling group** dựng nhóm mới song song (không mất dung lượng), có hook **`BeforeAllowTraffic`** để kiểm thử trước khi nhận traffic, **rollback tự động khi alarm** và rollback = chuyển traffic về môi trường cũ (nhanh). `terminationWaitTimeInMinutes` = 60 giữ instance cũ để chuyển traffic quay lại trong 1 giờ. Docs xác nhận chuyển lại được khi instance cũ chưa bị terminate, nhưng không nói rõ rollback tự động theo alarm có còn hoạt động trong thời gian chờ này hay không.

**Vì sao sai:**
- A: In-place giảm dung lượng theo lô; rollback = **triển khai lại** bản cũ (chậm); không có giai đoạn kiểm thử trước khi nhận traffic.
- B: Rolling update của CloudFormation giữ dung lượng nhưng vẫn thay từng lô tại chỗ, rollback chậm, không có bước kiểm thử trước traffic.
- C: Beanstalk rolling thay theo lô, rollback phải triển khai lại; không giữ môi trường cũ để chuyển ngược nhanh.

**Tài liệu:** [5.2 §5.2 CodeDeploy: cấu hình triển khai và hook](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook), [§5.1 Bảng so sánh các chiến lược](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược)

---

## Q mock01-q67
- domain: operations
- task: 5.2
- topic: devtools
- services: CloudWatch, API Gateway, Lambda, SAM
- difficulty: medium
- time: 144
- skills: 5.2.s5
- concept: (canary cho Lambda với rollback tự động).
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook
- source: practice-exams/mock-01-exam.md#Q67

A fintech company serves a payments API through Amazon API Gateway and AWS Lambda functions invoked through the alias live. Each release must send 10% of traffic to the new version for 10 minutes, run an automated smoke test before any traffic shifts, and roll back automatically if the function's Errors alarm goes into ALARM during the shift. The company defines the application with AWS SAM and does not want to build custom traffic-shifting code. Which solution meets these requirements?

- A. Configure DeploymentPreference on the function with the Canary10Percent10Minutes type, a PreTraffic hook function for the smoke test, and the CloudWatch alarms for automatic rollback.
- B. Publish a new version for each release and run a script that updates the weighted routing configuration of the alias to 10 percent, and shifts the remaining traffic manually when the engineer sees no errors.
- C. Configure a CodeDeploy EC2/on-premises deployment group with the OneAtATime configuration that deploys the function package to the Lambda execution environment.
- D. Create a second Lambda function for the new version and use Amazon Route 53 weighted records to send 10 percent of the API calls to the new function for 10 minutes.

**Answer:** A

**Explanation:** Đáp án A — SAM DeploymentPreference creates a CodeDeploy Lambda canary with a pre-traffic hook and alarm-based rollback without custom shifting code.

**Domain 5 · Task 5.2 · skill 5.2.5** ((canary cho Lambda với rollback tự động).)

**Vì sao đúng:** SAM `DeploymentPreference` tạo **CodeDeploy deployment cho Lambda** dịch chuyển traffic giữa các **version qua alias**: loại `Canary10Percent10Minutes` (10% trước, 90% sau 10 phút), hook **`PreTraffic`** chạy smoke test trước khi dịch chuyển, **alarm CloudWatch** kích hoạt rollback tự động. Không cần code tự viết.

**Vì sao sai:**
- B: Script tự cập nhật routing config của alias và chuyển phần còn lại thủ công: đòi code tuỳ biến, không có rollback tự động theo alarm.
- C: Deployment group EC2/on-premises không áp dụng cho Lambda (Lambda dùng nền tảng Lambda, blue/green qua alias).
- D: Route 53 weighted không dịch chuyển giữa version Lambda có hook/alarm rollback, và phải duy trì hai hàm tách biệt.

**Tài liệu:** [5.2 §5.2 CodeDeploy: cấu hình triển khai và hook (bảng Lambda)](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook)

---

## Q mock01-q68
- domain: operations
- task: 5.3
- topic: management
- services: Distro for OpenTelemetry, X-Ray, CloudWatch, EKS, ECS, Fargate, Lambda
- difficulty: medium
- time: 144
- skills: 5.3.s1
- concept: (instrumentation chuẩn hoá: OpenTelemetry, ADOT, X-Ray).
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry, D5-van-hanh-tu-dong-hoa/5.3-observability.md#14-adot-và-các-lựa-chọn-collector
- source: practice-exams/mock-01-exam.md#Q68

A company operates polyglot microservices on Amazon EKS, Amazon ECS on AWS Fargate, and AWS Lambda across several accounts. The services currently use the AWS X-Ray SDKs and the X-Ray daemon. The company wants vendor-neutral instrumentation so that it can keep sending traces to AWS X-Ray today, add metrics and logs from the same instrumentation, and later add a third-party observability backend by changing configuration rather than application code. Which solution meets these requirements?

- A. Keep the X-Ray SDKs, run the X-Ray daemon as a sidecar or DaemonSet, and call the X-Ray APIs from a custom exporter to forward the traces to the third-party backend later.
- B. Emit all telemetry as embedded metric format log lines to CloudWatch Logs, and reconstruct the traces with CloudWatch Logs Insights queries that correlate entries on request IDs.
- C. Instrument the services with OpenTelemetry, and run the AWS Distro for OpenTelemetry collector with exporters to X-Ray and CloudWatch now and to the third-party backend later.
- D. Deploy a self-managed Jaeger collector on Amazon EC2 and send all traces there with the Jaeger client libraries, forwarding a copy to X-Ray by using an AWS Lambda function.

**Answer:** C

**Explanation:** Đáp án C — OpenTelemetry instrumentation with the ADOT collector is vendor-neutral and lets new exporters be added by configuration, while the X-Ray SDK and daemon are in maintenance mode.

**Domain 5 · Task 5.3 · skill 5.3.1** ((instrumentation chuẩn hoá: OpenTelemetry, ADOT, X-Ray).)

**Vì sao đúng:** **OpenTelemetry** là chuẩn mở: một lớp instrumentation phát traces/metrics/logs; **ADOT Collector** (sidecar trên ECS/EKS, DaemonSet, Lambda layer) nhận OTLP và xuất ra X-Ray, CloudWatch; thêm backend bên thứ ba chỉ là **thêm exporter vào cấu hình collector**, không đổi code ứng dụng.

**Vì sao sai:**
- A: X-Ray SDK và daemon đã ở **maintenance mode** từ 25/02/2026 (chỉ còn vá bảo mật), chỉ có trace, riêng của AWS; exporter tuỳ chỉnh là tự gánh.
- B: EMF phát metric, không phải trace; ghép trace bằng Logs Insights thiếu service map/trace context.
- D: Jaeger tự quản trên EC2 tăng vận hành, mất tích hợp native, và vẫn gắn chặt client Jaeger.

**Tài liệu:** [5.3 §1.3 Distributed tracing: X-Ray và OpenTelemetry](D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry), [§1.4 ADOT và các lựa chọn collector](D5-van-hanh-tu-dong-hoa/5.3-observability.md#14-adot-và-các-lựa-chọn-collector)

---

## Q mock01-q69
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch, Data Firehose, S3, S3 Glacier, Organizations
- tags: streaming-ingestion, compliance, centralized-logging, s3-object-lock, s3-lifecycle, s3-glacier-tiers
- difficulty: hard
- time: 144
- skills: 5.3.s3
- concept: (log aggregation đa account, kho lưu trữ tập trung).
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#33-log-centralization-rules-sao-chép-log-theo-organizations, D5-van-hanh-tu-dong-hoa/5.3-observability.md#35-log-class-và-vòng-đời-lưu-trữ-s3-archival-tiers, D5-van-hanh-tu-dong-hoa/5.3-observability.md#34-subscription-filter-cross-account-cách-kinh-điển
- source: practice-exams/mock-01-exam.md#Q69

A company has 300 accounts in AWS Organizations and runs workloads in four Regions. The security team requires that all application log groups whose names start with /app/ be copied in near real time into a dedicated log-archive account, and new accounts must be included automatically. The logs must be kept immutably for seven years at the lowest storage cost, and they are searched only during rare audits. Which combination of steps meets these requirements? (Choose TWO.)

- A. Create a CloudWatch cross-account observability sink in the log-archive account in each Region, link all member accounts, and use the linked log groups as the archive.
- B. Schedule a daily CreateExportTask in every account and Region to export each /app/ log group to an Amazon S3 bucket with Object Lock in the log-archive account.
- C. Create an organization-level CloudWatch Logs centralization rule that copies the /app/* log groups from all accounts and Regions into the log-archive account.
- D. Deliver the centralized logs through a subscription filter and Amazon Data Firehose to an S3 bucket with Object Lock in compliance mode and a lifecycle rule to S3 Glacier Deep Archive.
- E. Keep the centralized log groups in the Standard class with a customer managed KMS key and a seven-year retention setting, and run Logs Insights queries for audits.

**Answer:** C, D

**Explanation:** Đáp án C, D — A centralization rule copies logs organization-wide in near real time and a subscription filter to Firehose and S3 with Object Lock and Deep Archive gives cheap immutable retention.

**Domain 5 · Task 5.3 · skill 5.3.3** ((log aggregation đa account, kho lưu trữ tập trung).)

**Vì sao đúng:**
- C: **Log centralization rule** do management account/delegated admin tạo theo org/OU, lọc log group (`/app/*`), **copy gần real-time** vào log-archive account; account mới tự áp dụng (chỉ log mới, không backfill).
- D: Ở log-archive, **subscription filter → Firehose → S3** với **Object Lock (compliance)** và **lifecycle → Glacier Deep Archive** cho lưu bất biến 7 năm rẻ nhất; tìm kiếm thỉnh thoảng dùng Athena.

**Vì sao sai:**
- A: **OAM chỉ cho xem**, không sao chép dữ liệu; log vẫn nằm ở account nguồn nên không thoả "bản sao tại log-archive" hay lưu bất biến.
- B: Export task là **batch** (trễ tới nhiều giờ), phải cấu hình từng log group/account, không "near real time" và không tự phủ account mới.
- E: Giữ 7 năm trên CloudWatch Logs Standard đắt hơn nhiều S3 Glacier Deep Archive và không bất biến.

**Tài liệu:** [5.3 §3.3 Log centralization rules](D5-van-hanh-tu-dong-hoa/5.3-observability.md#33-log-centralization-rules-sao-chép-log-theo-organizations), [§3.5 Log class và vòng đời lưu trữ](D5-van-hanh-tu-dong-hoa/5.3-observability.md#35-log-class-và-vòng-đời-lưu-trữ-s3-archival-tiers), [§3.4 Subscription filter cross-account](D5-van-hanh-tu-dong-hoa/5.3-observability.md#34-subscription-filter-cross-account-cách-kinh-điển)

---

## Q mock01-q70
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch, S3, KMS, Athena, Bedrock
- tags: streaming-ingestion, compliance
- difficulty: medium
- time: 144
- skills: 5.3.s5
- concept: (giám sát workload AI/ML: Bedrock).
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#51-amazon-bedrock, D5-van-hanh-tu-dong-hoa/5.3-observability.md#54-bảng-tổng-chọn-công-cụ-theo-câu-hỏi
- source: practice-exams/mock-01-exam.md#Q70

A support assistant is built on Amazon Bedrock and uses the streaming Converse API. During peak hours some requests fail with throttling errors, and users report slow first responses. Operations wants proactive alarms for throttling and for time to first token. Compliance requires prompts and responses to be retained for 90 days in the same account, encrypted, and searchable at low cost during occasional reviews. Which solution meets these requirements?

- A. Create CloudWatch alarms on the InvocationThrottles and TimeToFirstToken metrics, enable model invocation logging to an Amazon S3 bucket encrypted with AWS KMS, and query the logs with Amazon Athena.
- B. Create an AWS CloudTrail trail that records the Amazon Bedrock runtime API calls in an encrypted Amazon S3 bucket, and use the event records for prompts, responses, and first-token latency.
- C. Rely on the default settings, because Amazon Bedrock stores prompts and responses in CloudWatch Logs automatically, and add an alarm on the Invocations metric to detect throttling.
- D. Create an alarm on the p99 of InvocationLatency to detect slow first tokens and an alarm on a drop in Invocations to detect throttling, and enable invocation logging to a CloudWatch Logs group in another Region.

**Answer:** A

**Explanation:** Đáp án A — Bedrock publishes throttle and time-to-first-token metrics, but prompts and responses are logged only when model invocation logging is enabled, and S3 with Athena is the cheapest searchable store.

**Domain 5 · Task 5.3 · skill 5.3.5** ((giám sát workload AI/ML: Bedrock).)

**Vì sao đúng:** Bedrock phát metric trong namespace **`AWS/Bedrock`**: **`InvocationThrottles`** (số lần bị throttle) và **`TimeToFirstToken`** (chỉ API streaming) để làm alarm chủ động (lưu ý: request bị từ chối vì **vượt service quota** được tính vào `InvocationClientErrors`, không tính là throttle, nên thực tế nên theo dõi thêm metric này). Prompt/response chỉ được ghi khi bật **model invocation logging** (tắt mặc định); đích **S3** (mã hoá KMS, cùng account/Region) rẻ nhất cho lưu 90 ngày và tra cứu thỉnh thoảng qua Athena.

**Vì sao sai:**
- B: CloudTrail ghi lời gọi API (ai gọi, khi nào) nhưng **không chứa prompt/response** hay độ trễ token đầu.
- C: Invocation logging **tắt theo mặc định**; request bị throttle **không tính vào `Invocations`**.
- D: `InvocationLatency` đo tới token cuối, không phải token đầu; request throttle không nằm trong `Invocations` nên "giảm Invocations" không phát hiện throttle; log phải cùng Region với cấu hình logging.

**Tài liệu:** [5.3 §5.1 Amazon Bedrock](D5-van-hanh-tu-dong-hoa/5.3-observability.md#51-amazon-bedrock), [§5.4 Bảng tổng: chọn công cụ theo câu hỏi](D5-van-hanh-tu-dong-hoa/5.3-observability.md#54-bảng-tổng-chọn-công-cụ-theo-câu-hỏi)

---

## Q mock01-q71
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch
- difficulty: medium
- time: 144
- skills: 5.3.s7
- concept: (SLO có chỉ báo đo được và cảnh báo burn rate).
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#73-burn-rate-alarm-công-thức-cần-thuộc, D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals
- source: practice-exams/mock-01-exam.md#Q71

A checkout service reports its availability through Amazon CloudWatch Application Signals. Traffic varies enormously: it is heavy during the day, but only a handful of requests arrive overnight. The team defines a 99.9% availability SLO over a rolling 30-day interval (720 hours) in which every customer request must weigh the same in the error budget, whatever the time of day. The team wants an alarm that pages the on-call engineer when the error rate over the last hour is so high that, if it were sustained, the entire 30-day error budget would be exhausted in 50 hours. Which configuration meets the requirements?

- A. Create a period-based SLO with one-minute periods, and create a burn rate alarm with a 60-minute look-back window and a threshold of 14.4.
- B. Create a request-based SLO, and create a burn rate alarm with a 60-minute look-back window and a threshold of 14.4.
- C. Create a request-based SLO, and create a burn rate alarm with a 60-minute look-back window and a threshold of 36.
- D. Create a request-based SLO, and create a CloudWatch alarm that enters ALARM when the hourly availability metric is below 99.9%.

**Answer:** B

**Explanation:** Đáp án B — A request-based SLO weighs every request equally, and the burn rate that exhausts a 720-hour budget in 50 hours is 720 / 50 = 14.4 (2% of the budget per hour).

**Domain 5 · Task 5.3 · skill 5.3.7** ((SLO có chỉ báo đo được và cảnh báo burn rate).)

**Vì sao đúng:** Đề yêu cầu **mỗi request có trọng số như nhau** trong error budget, nên dùng **request-based SLO** (tính theo tỉ lệ request xấu/tổng request); period-based tính theo số chu kỳ xấu nên một chu kỳ ban đêm vài request nặng bằng một chu kỳ ban ngày đông khách. Ngưỡng burn rate = độ dài interval ÷ số giờ đến khi cạn budget = **720 ÷ 50 = 14,4**, tương đương công thức X% × interval ÷ look-back = 2% × 720 ÷ 1 (với request-based, con số 2% là ước lượng theo lưu lượng trung bình). Lưu ý: ban đêm ít request, burn rate 1 giờ vẫn có thể vọt cao vì vài lỗi.

**Vì sao sai:**
- A: Period-based tính cả chu kỳ 1 phút là xấu nếu có lỗi: ban đêm với vài request, một lỗi làm cả phút "xấu", gây nhiễu.
- C: 36 là ngưỡng tương ứng **5%** ngân sách trong 1 giờ (5% × 720 ÷ 1), không phải 2%.
- D: Alarm theo metric availability ngưỡng cố định không gắn với **ngân sách lỗi/burn rate**, dễ báo giả và không phản ánh tốc độ tiêu ngân sách.

**Tài liệu:** [5.3 §7.3 Burn rate alarm](D5-van-hanh-tu-dong-hoa/5.3-observability.md#73-burn-rate-alarm-công-thức-cần-thuộc), [§7.2 SLO trong Application Signals](D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals)

---

## Q mock01-q72
- domain: operations
- task: 5.3
- topic: management
- services: CloudFormation, Organizations, X-Ray
- tags: centralized-logging
- difficulty: medium
- time: 144
- skills: 5.3.s3
- concept: (quan sát xuyên account với CloudWatch cross-account observability/OAM).
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam, D5-van-hanh-tu-dong-hoa/5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533
- source: practice-exams/mock-01-exam.md#Q72

A company has 120 accounts in AWS Organizations and runs workloads in three Regions. The SRE team wants a single monitoring account from which it can view metrics, run Logs Insights queries, and see X-Ray traces and the service map for all accounts, without duplicating log data. New accounts must be included automatically. Which solution meets these requirements?

- A. Create an organization-level log centralization rule that copies all application log groups into the monitoring account, and build the dashboards on the copied logs.
- B. Create one observability sink in a single Region of the monitoring account, and link every account in all three Regions to that sink by deploying link resources with AWS CloudFormation.
- C. Create an observability sink in the monitoring account in each of the three Regions, and link all accounts for metrics, logs, and traces through organization-wide AWS CloudFormation StackSets.
- D. Create subscription filters in every account that stream the logs to an Amazon Kinesis data stream in the monitoring account, and load the data into Amazon OpenSearch Service for searches and dashboards.

**Answer:** C

**Explanation:** Đáp án C — Cross-account observability links metrics, logs and traces without copying data, requires one sink per Region, and can be onboarded across the organization.

**Domain 5 · Task 5.3 · skill 5.3.3** ((quan sát xuyên account với CloudWatch cross-account observability/OAM).)

**Vì sao đúng:** **OAM** cho monitoring account **xem** metrics, log groups, X-Ray traces (và Application Signals) của account nguồn mà **không sao chép dữ liệu**. **Mỗi Region cần một sink**, nên dựng sink ở cả ba Region; onboard cả organization/OU bằng template CloudFormation để account mới tự trở thành source.

**Vì sao sai:**
- A: Centralization rule **sao chép** log (tốn phí bản sao) và chỉ cho log, không cho metrics/traces.
- B: Phạm vi OAM là **trong một Region**; một sink không phục vụ account ở Region khác.
- D: Subscription filter + Kinesis + OpenSearch tự dựng tốn vận hành, nhân đôi dữ liệu, không có trace/service map.

**Tài liệu:** [5.3 §3.2 CloudWatch cross-account observability (OAM)](D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam), [§3 tổng quan hai bài toán xem và sao chép](D5-van-hanh-tu-dong-hoa/5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533)

---

## Q mock01-q73
- domain: operations
- task: 5.4
- topic: management
- services: EventBridge, CloudWatch, SNS, EC2 Auto Scaling, Systems Manager, Health Dashboard, EC2
- difficulty: hard
- time: 144
- skills: 5.4.s1
- concept: (health monitoring, capacity planning, Service Quotas, EventBridge).
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health, D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực, D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#13-amazon-eventbridge-làm-hệ-thần-kinh-vận-hành
- source: practice-exams/mock-01-exam.md#Q73

A company operates workloads in 40 accounts that all use the AWS Basic Support plan. Operations wants (1) a notification when the usage of the On-Demand vCPU quota in any account reaches 80%, so that increases can be requested before Auto Scaling fails, and (2) an automatic run of an AWS Systems Manager Automation runbook when AWS Health announces a scheduled retirement for an Amazon EC2 instance. Which combination of actions meets these requirements? (Choose TWO.)

- A. Create an AWS Budgets usage budget for EC2 running hours in each account with an 80% alert threshold, and send the alerts to an Amazon SNS topic.
- B. Poll the AWS Health API every five minutes with an AWS Lambda function in each account and start the runbook when a retirement event is returned.
- C. Create an Amazon EventBridge rule that matches scheduled-change events from the aws.health source, and use the Automation runbook as the target.
- D. Request the maximum On-Demand vCPU quota in every account in advance through Service Quotas, so that Auto Scaling has headroom and no alarm is needed.
- E. Create a CloudWatch alarm that uses the SERVICE_QUOTA function on the AWS/Usage vCPU metric, with an 80% threshold and an Amazon SNS action.

**Answer:** C, E

**Explanation:** Đáp án C, E — An EventBridge rule on aws.health works on Basic Support, and a SERVICE_QUOTA alarm on AWS/Usage metrics gives an 80% quota notification, whereas the Health API needs a paid support plan.

**Domain 5 · Task 5.4 · skill 5.4.1** ((health monitoring, capacity planning, Service Quotas, EventBridge).)

**Vì sao đúng:**
- C: Sự kiện **AWS Health** đi vào **EventBridge** với nguồn `aws.health`; rule khớp sự kiện thay đổi theo lịch và đích là **SSM Automation**. Việc nhận sự kiện này qua EventBridge **không yêu cầu gói Support trả phí**.
- E: Alarm CloudWatch với hàm metric math **`SERVICE_QUOTA`** trên metric `AWS/Usage` báo khi mức dùng vượt 80% hạn mức vCPU, gửi SNS để xin tăng trước khi Auto Scaling thất bại.

**Vì sao sai:**
- A: Budgets usage theo **giờ chạy**, không phải mức dùng so với **quota vCPU**.
- B: **Health API** yêu cầu Business Support+ (Basic nhận `SubscriptionRequiredException`); polling cũng kém hơn cách event-driven.
- D: Tăng quota "tối đa" không đảm bảo được duyệt, quota khác nhau theo account/Region, và không thay cho giám sát mức dùng.

**Tài liệu:** [5.4 §1.2 AWS Health](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health), [§1.4 Service Quotas và lập kế hoạch năng lực](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực), [§1.3 EventBridge](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#13-amazon-eventbridge-làm-hệ-thần-kinh-vận-hành)

---

## Q mock01-q74
- domain: operations
- task: 5.4
- topic: management
- services: EC2 Auto Scaling, ALB
- tags: scaling-policies
- difficulty: medium
- time: 144
- skills: 5.4.s3
- concept: (auto scaling theo metric, predictive scaling).
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#34-predictive-scaling-đã-kiểm-tra-docs, D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg
- source: practice-exams/mock-01-exam.md#Q74

A company runs a Java web application on an Auto Scaling group behind an Application Load Balancer. New instances take about twelve minutes to become ready. Every weekday morning the load ramps up between 07:30 and 09:00, and a target tracking policy on average CPU utilization adds instances only after latency has already increased. The pattern has been stable for months, and occasional promotions cause unplanned spikes. The team does not want to maintain cron-based schedules. Which solution improves the morning experience at reasonable cost?

- A. Replace the target tracking policy with a predictive scaling policy, because predictive scaling also scales the group in after the peak.
- B. Lower the target value of the target tracking policy from 60% to 20% CPU utilization so that instances are added earlier.
- C. Add a step scaling policy with a lower alarm threshold and a short cooldown period to add instances more aggressively during the morning.
- D. Add a forecast-and-scale predictive scaling policy with a scheduling buffer time, and keep the target tracking policy for unplanned spikes.

**Answer:** D

**Explanation:** Đáp án D — Predictive scaling in forecast-and-scale mode launches capacity before the recurring ramp, and target tracking is kept for unplanned spikes and scale-in.

**Domain 5 · Task 5.4 · skill 5.4.3** ((auto scaling theo metric, predictive scaling).)

**Vì sao đúng:** Tải lặp theo chu kỳ ổn định + instance khởi động lâu (12 phút) = tình huống của **predictive scaling**: dự báo từ lịch sử (cần ≥ 24 giờ, dùng tới 14 ngày) và **scale out trước đỉnh** (chế độ *forecast and scale*, `SchedulingBufferTime` để khởi chạy sớm hơn), không phải duy trì lịch cron. Giữ **target tracking** để xử lý đợt khuyến mãi bất ngờ và để **scale in** (predictive chỉ scale out).

**Vì sao sai:**
- A: Predictive scaling **không scale in**; bỏ target tracking sẽ không giảm được dung lượng và mất phản ứng với tăng đột biến.
- B: Hạ target xuống 20% CPU làm over-provision thường trực (tốn kém) mà vẫn phản ứng sau khi tải đã tăng.
- C: Step scaling vẫn **phản ứng sau** khi alarm kích hoạt; với 12 phút khởi động, độ trễ vẫn xảy ra.

**Tài liệu:** [5.4 §3.4 Predictive scaling](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#34-predictive-scaling-đã-kiểm-tra-docs), [§3.1 Bảng các loại scaling của ASG](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg)

---

## Q mock01-q75
- domain: operations
- task: 5.4
- topic: management
- services: Systems Manager, CloudFormation, EC2
- tags: compliance
- difficulty: medium
- time: 144
- skills: 5.4.s5
- concept: (runbook và vận hành tự động: vá lỗi có kiểm soát).
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#53-mẫu-tự-động-hoá-vận-hành, D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#52-các-năng-lực-systems-manager-hay-đi-cùng, D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs
- source: practice-exams/mock-01-exam.md#Q75

A company runs 3,000 Amazon EC2 instances (Windows and Linux) in 40 accounts and three Regions. Patching must happen monthly on Sunday between 02:00 and 06:00 local time. No more than 10% of the instances of an application may be patched at once, the rollout must stop if more than 5% of the patch operations fail, and the company needs a compliance report of patch status. The team wants the LEAST operational overhead. Which solution meets these requirements?

- A. Deploy Patch Manager baselines and maintenance windows per application and time zone with CloudFormation StackSets, patch with 10% MaxConcurrency and 5% MaxErrors, and collect compliance with a resource data sync.
- B. Enable Amazon Inspector across the organization from a delegated administrator account, use its findings to apply the missing patches automatically, and export the findings as the monthly compliance report.
- C. Use Amazon EventBridge Scheduler to invoke an AWS Lambda function in each account that runs AWS-RunPatchBaseline through Run Command on all tagged instances at the same time in the Sunday window.
- D. Configure unattended upgrades and Windows automatic updates through user data so that each instance patches itself during the Sunday window, and send the update logs to Amazon CloudWatch Logs.

**Answer:** A

**Explanation:** Đáp án A — Patch Manager baselines with maintenance windows deployed by StackSets provide local scheduling, rate control, an error threshold and compliance reporting with the least overhead.

**Domain 5 · Task 5.4 · skill 5.4.5** ((runbook và vận hành tự động: vá lỗi có kiểm soát).)

**Vì sao đúng:** **Patch Manager** với baseline theo hệ điều hành; baseline và **Maintenance Windows** (theo tag ứng dụng, khai báo múi giờ địa phương) được triển khai tới mọi account/Region bằng **CloudFormation StackSets**; compliance được gom bằng **resource data sync**. (Quick Setup **patch policy** là cách khác, chạy bằng State Manager association chứ không qua maintenance window.) **rate control** `MaxConcurrency` 10% và `MaxErrors` 5% giới hạn số lượng vá đồng thời và dừng khi lỗi nhiều; có báo cáo **compliance**. Quản lý được, ít vận hành nhất.

**Vì sao sai:**
- B: **Inspector chỉ phát hiện lỗ hổng**, không tự vá.
- C: Run Command trên mọi instance cùng lúc không có giới hạn đồng thời/ngưỡng lỗi; lại phải tự viết Lambda mỗi account.
- D: Tự cập nhật trong user data không điều phối theo nhóm 10%, không dừng khi lỗi, không có báo cáo tuân thủ tập trung.

**Tài liệu:** [5.4 §5.3 Mẫu tự động hoá vận hành (Mẫu A — vá lỗi)](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#53-mẫu-tự-động-hoá-vận-hành), [§5.2 Các năng lực Systems Manager](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#52-các-năng-lực-systems-manager-hay-đi-cùng), [§5.1 Systems Manager Automation](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs)
