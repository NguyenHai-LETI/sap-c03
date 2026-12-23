---
pack: mock-03
title: Đề thi thử 03
exam: SAP-C03
origin: imported
source: practice-exams/mock-03-exam.md
---

# Đề thi thử 03

> Sinh bởi `npm run import` từ `practice-exams/mock-03-*` — sửa ở file nguồn rồi chạy lại, đừng sửa file này.

## Q mock03-q01
- domain: design
- task: 1.1
- topic: integration
- services: DynamoDB, EventBridge, Lambda
- tags: event-driven, dynamodb-streams, sqs-dlq
- difficulty: medium
- time: 144
- skills: 1.1.s1
- concept: ghi database và phát sự kiện nhất quán, transactional outbox
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#14-eventbridge-event-bus-theo-luật-rule
- source: practice-exams/mock-03-exam.md#Q1

An online marketplace has an order service that runs on AWS Lambda. For each new order, the function writes an item to an Amazon DynamoDB table and then calls `PutEvents` on a custom Amazon EventBridge event bus. Four teams consume the events through their own rules, which match on `source` and `detail-type`, and all consumers are already idempotent. During a recent incident, some functions timed out between the two calls, so orders existed that no consumer ever heard about. The company requires that every committed order produces an event within about 5 seconds, that no event is ever published for an order that was not committed, and that the consumer rules stay unchanged. The team wants to write and operate as little code as possible. Which solution meets these requirements?

- A. Reverse the two calls so that the function publishes the event first and writes the order to DynamoDB only after `PutEvents` returns success. Configure an Amazon SQS dead-letter queue on each consumer rule, and turn on an EventBridge archive so that missed events can be replayed.
- B. Keep the order of the two calls and wrap `PutEvents` in a retry loop with exponential backoff and jitter. When all of the retries fail, have the function send the event to an Amazon SQS queue, and have a second function publish the queued events to the bus.
- C. Remove `PutEvents` from the function and enable DynamoDB Streams on the table. Create an EventBridge pipe that filters for inserted items, transforms each record, and sends it to the bus with the current `source` and `detail-type`, and give the pipe a dead-letter queue.
- D. Write the order and an outbox item to two DynamoDB tables in one `TransactWriteItems` call. Run a Lambda function on a 5-minute Amazon EventBridge Scheduler schedule that reads the outbox table, publishes the pending events to the bus, and deletes the outbox items.

**Answer:** C

**Explanation:** Đáp án C — DynamoDB Streams emits only committed writes and an EventBridge pipe forwards them with the same source and detail-type, which removes the dual write without custom publishing code.

**Domain 1 · Task 1.1 · skill 1.1.1** (ghi database và phát sự kiện nhất quán, transactional outbox)

**Vì sao đúng:** Lỗi gốc là **dual write**: hai lệnh ghi vào hai hệ thống không nằm chung một transaction, nên hàm chết ở giữa là lệch dữ liệu. DynamoDB Streams chỉ phát bản ghi cho thay đổi **đã commit**, vì vậy đơn nào có trong bảng cũng có sự kiện, còn đơn không ghi được thì không có. **EventBridge Pipes** đọc stream, lọc `INSERT`, biến đổi và đẩy vào bus với `source`/`detail-type` cũ nên rule của bốn đội không phải sửa. Pipe thử lại khi lỗi (at-least-once), khớp với consumer đã idempotent, và gần như không có code phải vận hành.

**Vì sao các phương án còn lại sai:**
- **A**: đảo thứ tự chỉ đổi chiều của lỗi: sự kiện đã phát nhưng lệnh ghi đơn thất bại thì consumer xử lý một đơn không tồn tại, vi phạm yêu cầu "không phát cho đơn chưa commit".
- **B**: retry và hàng đợi dự phòng đều chạy **trong chính hàm đó**. Khi hàm timeout ngay sau khi ghi DynamoDB thì không đoạn mã nào còn chạy để retry hay gửi vào SQS, nên sự kiện vẫn mất.
- **D**: đây là mẫu outbox đúng về tính nhất quán, nhưng lịch 5 phút không đạt mốc khoảng 5 giây, lại thêm bảng outbox và hàm quét phải tự viết, tự vận hành.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 1.6 Idempotency: làm gì để xử lý trùng không gây hại](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại) · [1.1-kien-truc-cloud-native.md — 1.4 EventBridge: event bus theo luật (rule)](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#14-eventbridge-event-bus-theo-luật-rule)

---

## Q mock03-q02
- domain: design
- task: 1.1
- topic: integration
- services: Managed Apache Flink, DynamoDB, Kinesis Data Streams
- difficulty: medium
- time: 144
- skills: 1.1.s3
- concept: stream processing có trạng thái theo event time
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#32-chọn-engine-xử-lý, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định
- source: practice-exams/mock-03-exam.md#Q2

A mobility company sends trip-request events and driver-location events to two separate Amazon Kinesis data streams that are partitioned by device ID. A pricing service needs, for every city zone and every minute, the ratio of requests to available drivers over the last 10 minutes, which requires joining the two streams. Phones often lose coverage, so events can reach the streams up to 3 minutes late and must still be counted in the window in which they occurred. The final figure for a window must be written to Amazon DynamoDB within 10 seconds after the 3-minute lateness allowance ends. A restart of the processing layer must not lose or double-count events in the aggregates. The team does not want to manage clusters. Which solution meets these requirements?

- A. Run an Amazon Managed Service for Apache Flink application that reads both streams, assigns event-time watermarks, joins the streams in sliding windows keyed by zone, and uses checkpoints for its state. Write the window results to DynamoDB by zone and window.
- B. Attach an AWS Lambda function to each stream with a 10-minute tumbling window on the event source mapping. Aggregate the counts for each zone in the window state that Lambda passes between invocations, and write the totals to DynamoDB when each window closes.
- C. Deliver both streams to Amazon S3 as Apache Parquet by using Amazon Data Firehose with a 60-second buffer. Run a scheduled Amazon Athena query every minute that joins the last 13 minutes of data by event time, and have a Lambda function copy the results to DynamoDB.
- D. Attach an AWS Lambda function to each stream that increments DynamoDB counters for the zone and event minute with atomic `ADD` updates. Schedule another function every minute that sums the last 10 counters of each zone and writes the ratio to a results table.

**Answer:** A

**Explanation:** Đáp án A — Managed Service for Apache Flink provides event-time watermarks, stream joins, sliding windows and checkpointed state without cluster management.

**Domain 1 · Task 1.1 · skill 1.1.3** (stream processing có trạng thái theo event time)

**Vì sao đúng:** Đề gom đủ dấu hiệu của **stream processing có trạng thái**: join hai stream, cửa sổ trượt, sự kiện đến muộn phải tính theo **event time**, trạng thái phục hồi được sau restart. Managed Service for Apache Flink cung cấp watermark cho dữ liệu muộn, cửa sổ trượt theo khoá và **checkpoint** để khôi phục trạng thái, trong khi AWS lo phần hạ tầng. Ghi DynamoDB theo khoá zone + window nên ghi lại cũng chỉ đè đúng item đó.

**Vì sao các phương án còn lại sai:**
- **B**: tumbling window của Lambda xác định biên theo **thời điểm bản ghi vào stream**, không theo event time, nên sự kiện muộn rơi nhầm cửa sổ. Trạng thái cũng tách theo từng shard: stream phân vùng theo device ID nên một zone nằm rải nhiều shard, và hai mapping không join được với nhau.
- **C**: buffer 60 giây của Firehose cộng lịch chạy mỗi phút và thời gian truy vấn không thể đạt mốc 10 giây.
- **D**: Lambda đọc stream theo at-least-once; khi batch bị thử lại, phép `ADD` cộng thêm lần nữa nên đếm trùng, đúng điều đề cấm.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 3.2 Chọn engine xử lý](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#32-chọn-engine-xử-lý) · [1.1-kien-truc-cloud-native.md — 3.1 Các thành phần và quyết định](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định)

---

## Q mock03-q03
- domain: design
- task: 1.1
- topic: integration
- services: ECS, Fargate, EKS
- tags: ami, iam-roles
- difficulty: medium
- time: 144
- skills: 1.1.s6
- concept: chọn compute cho Amazon ECS khi cần GPU
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#62-ecs-các-khái-niệm-thường-ra-thi
- source: practice-exams/mock-03-exam.md#Q3

A media company runs 18 microservices on Amazon ECS with AWS Fargate. A new captioning service must use an NVIDIA GPU, and each captioning task finishes in less than an hour. The platform team has two engineers, no Kubernetes experience, and a set of ECS task definitions and deployment pipelines that it wants to keep using. Security policy requires that container hosts receive operating system patches at least once every 30 days, and the team does not want to build AMIs or replace hosts itself. The company also wants several captioning tasks to share one large instance when possible to reduce cost. Which solution meets these requirements with the LEAST operational overhead?

- A. Add the captioning service to the existing Fargate capacity provider. Declare a GPU resource requirement in the task definition, choose the largest Fargate vCPU and memory combination, and let service auto scaling adjust the number of tasks.
- B. Create an Auto Scaling group of GPU instances that uses the ECS GPU-optimized AMI. Register the group as an ECS capacity provider with managed scaling, and start an instance refresh each month with the most recent AMI.
- C. Create an Amazon EKS cluster with EKS Auto Mode and a node pool that allows GPU instance types. Convert the captioning task definition to a Kubernetes Deployment, and let Auto Mode patch and replace the nodes.
- D. Create an ECS Managed Instances capacity provider with instance requirements that select GPU instance types, along with its infrastructure role and instance profile. Run the captioning service in the same cluster with this capacity provider.

**Answer:** D

**Explanation:** Đáp án D — ECS Managed Instances offers GPU instance types and multi-task placement while AWS provisions, patches and replaces the hosts, and ECS definitions stay in use.

**Domain 1 · Task 1.1 · skill 1.1.6** (chọn compute cho Amazon ECS khi cần GPU)

**Vì sao đúng:** **ECS Managed Instances** cho dùng các loại instance EC2 có GPU nhưng AWS lo provision, vá và thay máy: instance bắt đầu được drain sau 14 ngày, nên thoả chính sách 30 ngày mà đội không động vào AMI. Mặc định nhiều task có thể dùng chung một instance, giúp giảm chi phí. Đội vẫn ở trong ECS, giữ nguyên task definition và pipeline; task dưới một giờ nên không vướng vòng đời của instance.

**Vì sao các phương án còn lại sai:**
- **A**: Fargate **không hỗ trợ GPU**; tham số `gpu` không hợp lệ trong task definition chạy trên Fargate.
- **B**: chạy được, nhưng đội phải tự theo dõi AMI mới, cập nhật launch template và chạy instance refresh hằng tháng, đúng phần việc đề muốn bỏ.
- **C**: Auto Mode cũng tự vá node và có GPU, nhưng buộc đội hai người chưa biết Kubernetes vận hành thêm một nền tảng và viết lại định nghĩa triển khai.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 6.1 Bản đồ lựa chọn](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) · [1.1-kien-truc-cloud-native.md — 6.2 ECS: các khái niệm thường ra thi](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#62-ecs-các-khái-niệm-thường-ra-thi)

---

## Q mock03-q04
- domain: design
- task: 1.1
- topic: integration
- services: EKS, SQS
- tags: spot-instances
- difficulty: hard
- time: 144
- skills: 1.1.s9
- concept: co giãn pod theo hàng đợi và co giãn node
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#92-ecs-service-auto-scaling-và-capacity-provider
- source: practice-exams/mock-03-exam.md#Q4

A company runs document-conversion workers on an Amazon EKS cluster. The workers read jobs from an Amazon SQS queue and spend most of their time waiting for calls to external services. A Horizontal Pod Autoscaler (HPA) that targets 60% CPU keeps the deployment at its minimum of 10 pods even when 200,000 jobs are waiting. When engineers scale the deployment manually, many pods stay `Pending` for a long time because Cluster Autoscaler must choose among 22 managed node groups, each tied to one instance size. No jobs arrive at night, and the company wants to pay for no worker pods or worker nodes during those hours. The workers tolerate interruption, so the company wants to use a wide mix of Spot capacity. A small managed node group that hosts cluster add-ons will remain. Which combination of actions meets these requirements? (Choose TWO.)

- A. Lower the CPU target of the HPA to 20% and raise its minimum to 50 pods so that the deployment reacts earlier when jobs arrive.
- B. Install KEDA with an EKS Pod Identity role that can read the queue attributes. Scale the deployment on queue length, with a minimum of zero replicas.
- C. Install the Vertical Pod Autoscaler in automatic mode so that every worker pod receives more CPU and memory when the queue grows.
- D. Keep Cluster Autoscaler and add low-priority placeholder pods to every node group so that spare nodes are always ready for new workers.
- E. Replace the worker node groups with a Karpenter NodePool that allows many instance types on Spot capacity and consolidates unused nodes.

**Answer:** B, E

**Explanation:** Đáp án B, E — KEDA scales the pods on queue length down to zero, and Karpenter launches and removes diverse Spot nodes directly without per-size node groups.

**Domain 1 · Task 1.1 · skill 1.1.9** (co giãn pod theo hàng đợi và co giãn node)

**Vì sao đúng:** Có hai tầng co giãn phải sửa riêng.
- **B**: worker chờ I/O nên CPU luôn thấp dù hàng đợi đầy; phải co giãn theo **số message**. KEDA đọc độ dài hàng đợi SQS (qua role gắn bằng Pod Identity) và đưa deployment **về 0** khi không có việc.
- **E**: Karpenter tạo node trực tiếp theo yêu cầu của pod `Pending`, không đi qua Auto Scaling group. Một NodePool cho phép nhiều loại instance Spot thay cho 22 node group, và consolidation gỡ node trống ban đêm. Node group nhỏ còn lại là chỗ chạy controller của KEDA và Karpenter.

**Vì sao các phương án còn lại sai:**
- **A**: vẫn dựa vào CPU nên vẫn không phản ánh hàng đợi, và mức tối thiểu 50 pod phải trả tiền suốt đêm.
- **C**: VPA tăng kích thước từng pod, không tăng số pod; worker đang chờ dịch vụ ngoài nên thêm CPU/RAM không giúp xử lý nhanh hơn.
- **D**: pod giữ chỗ khiến node chạy liên tục, trái yêu cầu không trả tiền node ban đêm, và vẫn giữ 22 node group cứng nhắc.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 9.3 EKS: HPA, VPA, Cluster Autoscaler, Karpenter](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter) · [1.1-kien-truc-cloud-native.md — 9.2 ECS: Service Auto Scaling và capacity provider](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#92-ecs-service-auto-scaling-và-capacity-provider)

---

## Q mock03-q05
- domain: design
- task: 1.1
- topic: integration
- services: CloudFront
- tags: ttl
- difficulty: medium
- time: 144
- skills: 1.1.s11
- concept: redirect ở edge với CloudFront KeyValueStore
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#111-bốn-điểm-chèn-logic
- source: practice-exams/mock-03-exam.md#Q5

A retailer serves its website through Amazon CloudFront with a default cache TTL of 24 hours. The marketing team maintains about 9,000 short campaign paths, and each one must redirect to a destination URL. A path and its destination average 250 bytes together. The redirect decision must be evaluated on every viewer request, which peaks at 180,000 requests per second worldwide, and it must add less than 1 millisecond of latency. Marketing staff change destinations many times a day through an internal tool. A change must take effect within a few minutes without a code deployment or a cache invalidation. Which solution meets these requirements MOST cost-effectively?

- A. Associate a CloudFront Function with the viewer request event and embed the redirect map in the function code. Have the internal tool start a pipeline that updates, tests, and publishes the function after each change.
- B. Associate a CloudFront Function that uses JavaScript runtime 2.0 with the viewer request event, and look up the path in an associated CloudFront KeyValueStore. Have the internal tool update the key-value pairs.
- C. Associate a Lambda@Edge function with the viewer request event and look up the path in an Amazon DynamoDB global table that has replicas in several Regions. Have the internal tool update the table items.
- D. Associate a Lambda@Edge function with the origin request event, and have the function read the redirect map from an Amazon S3 object that it keeps in memory. Have the internal tool overwrite the S3 object.

**Answer:** B

**Explanation:** Đáp án B — A CloudFront Function with KeyValueStore runs on every viewer request at sub-millisecond latency, and data updates propagate in seconds without a code deployment.

**Domain 1 · Task 1.1 · skill 1.1.11** (redirect ở edge với CloudFront KeyValueStore)

**Vì sao đúng:** CloudFront Functions chạy ở **viewer request** tại edge với độ trễ dưới mili-giây, chịu hàng triệu request mỗi giây và rẻ nhất. **KeyValueStore** tách dữ liệu khỏi mã: 9.000 × 250 byte ≈ 2,25 MB, nằm trong giới hạn 5 MB mỗi store, và mỗi giá trị dưới 1 KB. Khi cập nhật cặp khoá-giá trị, thay đổi lan tới các edge trong vài giây mà không phải publish lại hàm. Hàm cần runtime 2.0 để dùng KeyValueStore.

**Vì sao các phương án còn lại sai:**
- **A**: mã CloudFront Function tối đa **10 KB** và không nâng được, không chứa nổi 2,25 MB; mỗi lần đổi đích còn là một lần triển khai mã.
- **C**: mỗi request phải khởi chạy Lambda@Edge rồi gọi DynamoDB qua mạng nên không thể dưới 1 ms; ở 180.000 rps còn vướng quota Lambda theo Region và chi phí cao hơn nhiều.
- **D**: origin request chỉ chạy khi **cache miss**, không chạy trên mọi request; phản hồi redirect bị cache tới 24 giờ nên thay đổi không có hiệu lực nếu không invalidate.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 11.2 So sánh](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) · [1.1-kien-truc-cloud-native.md — 11.1 Bốn điểm chèn logic](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#111-bốn-điểm-chèn-logic)

---

## Q mock03-q06
- domain: design
- task: 1.1
- topic: integration
- services: DynamoDB, API Gateway, Lambda
- difficulty: medium
- time: 144
- skills: 1.1.s12
- concept: giới hạn kết nối và khôi phục phiên WebSocket
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api
- source: practice-exams/mock-03-exam.md#Q6

An engineering company built a remote-inspection application on an Amazon API Gateway WebSocket API. Field technicians and office engineers exchange annotations in both directions through custom routes that invoke AWS Lambda functions, and connection IDs are stored in Amazon DynamoDB. Inspections last up to 5 hours. Technicians who only listen for a while are disconnected after about 10 minutes, and every participant is disconnected after 2 hours. Annotations that are sent while a participant is offline never reach that participant. The company wants inspections to continue without lost annotations and wants to keep the current API and routes. Which solution meets these requirements?

- A. Request quota increases that raise the idle connection timeout to 1 hour and the connection duration to 6 hours. Store the annotations in DynamoDB so that a participant can reload the complete inspection from the beginning when a problem occurs.
- B. Have a scheduled Lambda function post a keepalive message to every connection through the `@connections` API every 15 minutes. Have the clients open a new connection as soon as the current connection closes, and update the stored connection ID.
- C. Have the clients send a small heartbeat message every 5 minutes and reconnect with backoff when a connection closes. Store the annotations in DynamoDB with a sequence number, and replay those that follow the last number the client reports.
- D. Put an Amazon CloudFront distribution in front of the WebSocket API so that the edge location holds each client connection and renews the connection to the API. Store the annotations in DynamoDB for the duration of the inspection.

**Answer:** C

**Explanation:** Đáp án C — Heartbeats beat the 10-minute idle timeout, client reconnection handles the fixed 2-hour limit, and sequence-based replay delivers what was missed.

**Domain 1 · Task 1.1 · skill 1.1.12** (giới hạn kết nối và khôi phục phiên WebSocket)

**Vì sao đúng:** Hai giới hạn của WebSocket API là cố định: **idle 10 phút** và **tối đa 2 giờ** mỗi kết nối. Heartbeat mỗi 5 phút giữ kết nối không bị coi là nhàn rỗi. Với mốc 2 giờ, client phải **tự kết nối lại**, và vì `@connections` chỉ gửi được tới kết nối đang mở nên annotation phải được lưu bền kèm số thứ tự; client báo số cuối đã nhận để backend phát lại đúng phần thiếu. API và route hiện tại giữ nguyên.

**Vì sao các phương án còn lại sai:**
- **A**: cả idle timeout lẫn thời lượng kết nối đều là quota **không nâng được**.
- **B**: chu kỳ 15 phút dài hơn ngưỡng idle 10 phút nên vẫn bị ngắt; kết nối lại nhưng không lưu annotation nên phần gửi lúc offline vẫn mất.
- **D**: CloudFront chỉ chuyển tiếp WebSocket, không tự nối lại tới API Gateway thay cho client, và bản thân nó cũng có idle timeout 10 phút; phương án cũng không có bước phát lại annotation.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 12.1 API Gateway WebSocket API](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api)

---

## Q mock03-q07
- domain: design
- task: 1.1
- topic: integration
- services: Aurora
- tags: connection-pooling
- difficulty: hard
- time: 144
- skills: 1.1.s13
- concept: row-level security trong PostgreSQL dùng chung
- refs: D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth
- source: practice-exams/mock-03-exam.md#Q7

A SaaS provider stores the data of 900 tenants in shared tables of an Amazon Aurora PostgreSQL cluster. Row-level security (RLS) is enabled on every table with the policy `USING (tenant_id = current_setting('app.current_tenant')::uuid)`. The application connects as the database user that also owns the tables. It sets `app.current_tenant` from the first request that uses a new physical connection, and an application-side connection pool then reuses that connection for requests from other tenants. A security review shows that queries without a `WHERE` clause return the rows of all tenants. The provider wants the database to enforce isolation even when application queries are wrong, and it does not want a separate database, schema, or database user for each tenant. Requests carry a token with a verified tenant claim. Which combination of changes will meet these requirements? (Choose TWO.)

- A. Have the application connect as a dedicated database user that does not own the tables and does not have the `BYPASSRLS` attribute.
- B. Create a PostgreSQL view for each table that filters on `tenant_id`, and have the application query the views as the table owner.
- C. Increase the number of pooled connections to 900 so that the pool has enough connections to serve every tenant at the same time.
- D. Set `app.current_tenant` from the verified token claim each time a request checks out a connection, before any other statement runs.
- E. Encrypt the `tenant_id` column with a different AWS KMS key for each tenant, and decrypt the column in the application after each query.

**Answer:** A, D

**Explanation:** Đáp án A, D — Table owners bypass RLS by default, so a non-owner user is required, and the tenant setting must be reset at each checkout because pooled connections keep session state.

**Domain 1 · Task 1.1 · skill 1.1.13** (row-level security trong PostgreSQL dùng chung)

**Vì sao đúng:** Có hai lỗ hổng độc lập, thiếu một trong hai bước là chưa cô lập được.
- **A**: mặc định **chủ sở hữu bảng không bị RLS ràng buộc** (trừ khi bật `FORCE ROW LEVEL SECURITY`), nên policy đang vô hiệu với ứng dụng. Kết nối bằng user không sở hữu bảng và không có `BYPASSRLS` thì policy mới được áp.
- **D**: biến `app.current_tenant` sống theo phiên. Khi pool trả lại kết nối cũ cho request của tenant khác, giá trị cũ vẫn còn và RLS sẽ lọc theo **sai tenant**. Phải đặt lại từ claim đã xác minh mỗi lần lấy kết nối.

**Vì sao các phương án còn lại sai:**
- **B**: ứng dụng vẫn là chủ bảng nên vẫn đọc thẳng được bảng gốc và bỏ qua RLS; view không thay cho policy bắt buộc.
- **C**: pool không gắn kết nối với tenant; dù có 900 kết nối, một kết nối vẫn được dùng lại cho tenant khác với giá trị biến cũ.
- **E**: mã hoá cột không ngăn truy vấn trả về dòng của tenant khác, và còn làm policy không so sánh được `tenant_id`.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 13.3 Các lớp cô lập (defense in depth)](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth)

---

## Q mock03-q08
- domain: design
- task: 1.2
- topic: ml
- services: Bedrock
- difficulty: medium
- time: 144
- skills: 1.2.s1
- concept: prompt caching cho prompt dài lặp lại
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc
- source: practice-exams/mock-03-exam.md#Q8

A legal-services company built a contract-review assistant that calls a foundation model through the Amazon Bedrock Converse API. A lawyer opens one contract and asks 15 to 25 questions, usually less than 2 minutes apart. Each request contains the question, a 4,000-token system prompt, and the full contract of about 60,000 tokens, because many answers depend on clauses in distant sections. Input tokens account for 85% of the cost, and lawyers complain about the time that passes before each answer starts. Usage varies widely from day to day, and the company does not want to commit to capacity. The model that the company uses supports prompt caching. Which change will reduce both the cost and the response latency while preserving answer quality?

- A. Purchase Provisioned Throughput for the model with a 1-month commitment, and send all of the requests to the provisioned model so that lawyers no longer share on-demand capacity.
- B. Send the requests with the flex service tier to obtain the lower token price, and stream the responses so that lawyers see the first words of each answer as soon as they are generated.
- C. Import the contracts into an Amazon Bedrock knowledge base with default chunking, and send only the five most relevant passages to the model along with the system prompt and the question.
- D. Place the system prompt and the contract at the beginning of each request, add a cache checkpoint after them, and place the question last so that later requests reuse the cached prefix.

**Answer:** D

**Explanation:** Đáp án D — Prompt caching reuses the identical 64,000-token prefix across closely spaced questions, which cuts input cost and time to first token without dropping content.

**Domain 1 · Task 1.2 · skill 1.2.1** (prompt caching cho prompt dài lặp lại)

**Vì sao đúng:** Phần lặp lại (system prompt + hợp đồng, khoảng 64.000 token) giống hệt nhau giữa các câu hỏi, còn câu hỏi thì đổi. **Prompt caching** lưu tiền tố đứng trước checkpoint; TTL mặc định 5 phút và **được làm mới mỗi lần trúng cache**, nên nhịp hỏi dưới 2 phút giữ cache sống. Nội dung tĩnh phải đứng đầu, câu hỏi đứng cuối, vì đổi tiền tố là mất cache. Model vẫn thấy toàn bộ hợp đồng nên chất lượng không giảm.

**Vì sao các phương án còn lại sai:**
- **A**: đòi cam kết dung lượng trong khi tải thất thường, và mỗi câu hỏi vẫn phải xử lý lại toàn bộ 64.000 token.
- **B**: flex rẻ hơn nhưng đổi lấy độ trễ cao hơn, ngược với yêu cầu; streaming không rút ngắn thời gian xử lý prompt trước token đầu tiên.
- **C**: chỉ gửi năm đoạn thì mất các điều khoản ở phần xa, đúng thứ mà đề nói câu trả lời phụ thuộc vào.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 1.3 Các chế độ dung lượng và giá (chọn theo ràng buộc)](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc)

---

## Q mock03-q09
- domain: design
- task: 1.2
- topic: ml
- services: Bedrock
- difficulty: hard
- time: 144
- skills: 1.2.s2
- concept: bộ nhớ dài hạn và danh tính uỷ quyền của agent
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#25-khi-nào-dùng-gì
- source: practice-exams/mock-03-exam.md#Q9

A travel company runs a planning agent on Amazon Bedrock AgentCore Runtime. Travelers sign in, and the agent receives a verified user ID with every session. Travelers complain that the agent forgets their seat, diet, and hotel preferences when they return weeks later. The company also wants the agent to read and update each traveler's calendar, which is hosted by a third-party provider that supports OAuth 2.0. Each traveler must consent individually, the agent must never be able to reach the calendar of a traveler who has not consented, and the company does not want to build storage for refresh tokens. Prompt size must not grow with the number of past conversations. Which combination of actions meets these requirements with the LEAST custom code? (Choose TWO.)

- A. Raise the idle timeout and the maximum lifetime of the runtime sessions so that the session of each traveler, including its file system, stays available between visits.
- B. Create an AgentCore Memory resource with a user preference strategy, write the conversation events under the traveler's user ID, and retrieve the relevant records at the start of a session.
- C. Configure the calendar provider as an OAuth 2.0 credential provider in AgentCore Identity, and have the agent obtain tokens through the authorization code flow on behalf of the traveler.
- D. Store the client credentials of an application with organization-wide calendar access in AWS Secrets Manager, and instruct the agent in its system prompt to open only the current traveler's calendar.
- E. Save the full transcript of every conversation to Amazon S3 under the traveler's user ID, and add all of the previous transcripts to the prompt whenever the traveler starts a new session.

**Answer:** B, C

**Explanation:** Đáp án B, C — AgentCore Memory extracts long-term preferences per user, and AgentCore Identity handles per-user OAuth consent with a managed token vault.

**Domain 1 · Task 1.2 · skill 1.2.2** (bộ nhớ dài hạn và danh tính uỷ quyền của agent)

**Vì sao đúng:** Hai nhu cầu tách biệt, mỗi nhu cầu có một thành phần AgentCore dựng sẵn.
- **B**: **AgentCore Memory** với chiến lược user preference tự rút trích sở thích từ hội thoại vào bộ nhớ dài hạn, tách theo từng người dùng. Mỗi phiên chỉ nạp các bản ghi liên quan nên prompt không phình theo lịch sử.
- **C**: **AgentCore Identity** chạy authorization code flow (`USER_FEDERATION`) để từng khách tự đồng ý; token và refresh token được dịch vụ lưu và làm mới. Khách chưa đồng ý thì không có token, nên agent không có đường vào lịch của họ.

**Vì sao các phương án còn lại sai:**
- **A**: phiên trên microVM sống tối đa 8 giờ (runtime loại Instances cũng chỉ tới 14 ngày), khách lại quay về sau nhiều tuần; file còn lưu của phiên cũng không tự rút trích được sở thích. Giữ môi trường chạy làm bộ nhớ là sai công cụ.
- **D**: credential toàn tổ chức cho phép vào lịch của mọi người, kể cả người chưa đồng ý; chỉ dẫn trong prompt không phải kiểm soát truy cập.
- **E**: prompt lớn dần theo số cuộc hội thoại, vi phạm trực tiếp yêu cầu của đề và tăng chi phí token.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 2.3 Các thành phần AgentCore (mỗi cái dùng độc lập được)](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) · [1.2-tich-hop-ai-ml.md — 2.5 Khi nào dùng gì](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#25-khi-nào-dùng-gì)

---

## Q mock03-q10
- domain: design
- task: 1.2
- topic: ml
- services: EC2 Auto Scaling, SageMaker
- tags: streaming-ingestion
- difficulty: medium
- time: 144
- skills: 1.2.s3
- concept: inference component dùng chung GPU
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling
- source: practice-exams/mock-03-exam.md#Q10

A software company serves four fine-tuned open-weight language models on Amazon SageMaker AI. Each model has its own real-time endpoint on a multi-GPU instance, needs exactly one GPU, and uses about 20% of the instance on average. The models reach their peaks at different times of the day. All four models support interactive features, so a request that arrives after a quiet period must not wait for a model to load. Each model must have a guaranteed amount of GPU and memory and its own scaling policy. The company wants to reduce the hosting cost. Which solution meets these requirements?

- A. Create one real-time endpoint and deploy each model as an inference component with its own accelerator and memory requirements. Keep at least one copy of each model, and configure auto scaling for each inference component.
- B. Create one multi-model endpoint on GPU instances and store the four model artifacts under a common Amazon S3 prefix. Let SageMaker AI load each model when it is requested, and scale the endpoint on invocations per instance.
- C. Create one serverless endpoint for each model with the maximum memory size. Configure provisioned concurrency during office hours so that the models stay warm, and let the endpoints scale to zero during the night.
- D. Create one asynchronous inference endpoint for each model and store requests and responses in Amazon S3. Configure auto scaling to remove all of the instances of an endpoint when its queue is empty.

**Answer:** A

**Explanation:** Đáp án A — Inference components pack several models on shared instances with reserved accelerators, a minimum copy count and independent scaling per model.

**Domain 1 · Task 1.2 · skill 1.2.3** (inference component dùng chung GPU)

**Vì sao đúng:** **Inference component** cho đặt nhiều model lên chung một endpoint, mỗi model khai báo riêng số GPU, bộ nhớ và số **copy**. Bốn model lấp đầy các GPU của cùng instance thay vì mỗi model giữ một máy dùng 20%. Giữ tối thiểu một copy nên model luôn nằm sẵn trong bộ nhớ, và mỗi component có chính sách co giãn riêng theo giờ cao điểm của nó.

**Vì sao các phương án còn lại sai:**
- **B**: multi-model endpoint nạp model theo yêu cầu và có thể gỡ model ít dùng khi thiếu bộ nhớ, nên request sau quãng nghỉ phải chờ nạp; nó cũng không dành riêng GPU hay chính sách co giãn cho từng model.
- **C**: Serverless Inference **không hỗ trợ GPU**.
- **D**: async xếp request vào hàng đợi và phải khởi động instance khi đang ở 0, không hợp tính năng tương tác; bốn endpoint riêng cũng không gộp được tải.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 3.1 So sánh các tuỳ chọn inference](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) · [1.2-tich-hop-ai-ml.md — 3.2 Autoscaling](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

---

## Q mock03-q11
- domain: design
- task: 1.2
- topic: ml
- services: Neptune, S3, Bedrock, OpenSearch
- difficulty: medium
- time: 144
- skills: 1.2.s4
- concept: GraphRAG cho câu hỏi nối nhiều tài liệu
- refs: D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed, D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#44-retrieval
- source: practice-exams/mock-03-exam.md#Q11

An airline-maintenance company has an Amazon Bedrock knowledge base that covers about 900 incident reports, supplier bulletins, and repair records that are stored in Amazon S3. The knowledge base uses Amazon OpenSearch Serverless with hybrid search. Simple questions are answered well. However, analysts also ask questions such as which aircraft carry a part from a supplier whose bulletin describes the same failure as a given incident. For these questions, each retrieved passage is relevant on its own, but the answer misses the links between the documents. The team has no graph-modeling skills and does not want to write or maintain entity-extraction code. Which solution will improve these answers with the LEAST operational effort?

- A. Keep the knowledge base and increase the number of retrieved results from 5 to 50. Add a reranking model so that the passages with the highest relevance to the question are placed first in the prompt.
- B. Create a knowledge base that uses Amazon Neptune Analytics as its vector store with the S3 bucket as the data source. Let the GraphRAG feature build the graph of entities and use it during retrieval.
- C. Change the chunking strategy of the data source to semantic chunking, and add metadata files with the supplier name and the aircraft type. Apply metadata filters to every query that names a supplier.
- D. Deploy an Amazon Neptune Database cluster and run AWS Lambda functions that extract entities with a foundation model and load them. Have the application generate openCypher queries for each question.

**Answer:** B

**Explanation:** Đáp án B — Bedrock Knowledge Bases GraphRAG with Neptune Analytics builds and traverses entity relationships automatically, which connects facts across documents.

**Domain 1 · Task 1.2 · skill 1.2.4** (GraphRAG cho câu hỏi nối nhiều tài liệu)

**Vì sao đúng:** Triệu chứng là **thiếu liên kết giữa các tài liệu** (hỏi nhiều bước), không phải truy xuất trượt. **GraphRAG** của Bedrock Knowledge Bases trên **Neptune Analytics** tự nhận diện thực thể và quan hệ khi ingest, rồi kết hợp vector search với duyệt đồ thị lúc truy xuất. Nguồn S3 đúng là loại nguồn được hỗ trợ, và đội không phải thiết kế mô hình đồ thị hay viết mã trích xuất.

**Vì sao các phương án còn lại sai:**
- **A**: thêm kết quả và rerank vẫn xếp hạng từng đoạn theo độ giống với câu hỏi; tài liệu trung gian không giống câu hỏi vẫn bị bỏ sót.
- **C**: semantic chunking và metadata filter giúp cắt đoạn và thu hẹp phạm vi, nhưng không biểu diễn quan hệ giữa sự cố, bản tin, nhà cung cấp và máy bay; câu hỏi mẫu còn chưa biết trước tên nhà cung cấp.
- **D**: có thể cho kết quả tương tự nhưng phải tự viết mã trích xuất thực thể, mô hình đồ thị và sinh truy vấn, đúng những thứ đội không muốn làm.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 4.3 Chọn vector store (customer-managed)](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) · [1.2-tich-hop-ai-ml.md — 4.4 Retrieval](D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#44-retrieval)

---

## Q mock03-q12
- domain: design
- task: 1.3
- topic: networking
- services: Transit Gateway, Direct Connect
- tags: dx-resiliency
- difficulty: hard
- time: 144
- skills: 1.3.s1
- concept: ưu tiên đường BGP và phát hiện lỗi nhanh trên Direct Connect
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm
- source: practice-exams/mock-03-exam.md#Q12

A bank connects its data center to a transit gateway through a Direct Connect gateway. It uses a 10 Gbps dedicated connection at one Direct Connect location and a 1 Gbps dedicated connection at a second location. Both locations are associated with the same AWS Region, and the bank advertises identical prefixes over a transit virtual interface on each connection. The on-premises routers already send all traffic toward AWS over the 10 Gbps connection. However, traffic from AWS to the data center is spread over both connections and saturates the smaller one. In a recent test in which the 10 Gbps path failed silently, the routers needed about 90 seconds to move the traffic. The bank wants the 1 Gbps connection to carry traffic only when the primary path is down, and it wants failover to begin within a few seconds. Which combination of actions meets these requirements? (Choose TWO.)

- A. Configure a lower BGP local preference on the on-premises routers for the routes that they learn over the 1 Gbps connection.
- B. Combine the two connections into one link aggregation group (LAG) so that the 1 Gbps link is held as a standby member.
- C. Tag the advertised prefixes with the community 7224:7300 on the 10 Gbps virtual interface and 7224:7100 on the 1 Gbps one.
- D. Advertise more specific prefixes over the 1 Gbps virtual interface so that AWS can identify it as the alternate path.
- E. Configure Bidirectional Forwarding Detection (BFD) on the on-premises routers for both of the virtual interfaces.

**Answer:** C, E

**Explanation:** Đáp án C, E — Local preference communities steer AWS-to-on-premises traffic to the primary path, and BFD on the customer routers detects silent failures in about a second.

**Domain 1 · Task 1.3 · skill 1.3.1** (ưu tiên đường BGP và phát hiện lỗi nhanh trên Direct Connect)

**Vì sao đúng:** Đề có hai vấn đề riêng: chiều **AWS → on-prem** đang chia tải, và phát hiện lỗi quá chậm.
- **C**: khi hai đường quảng bá prefix giống nhau và không có tag, AWS dùng ECMP. Gắn **BGP community local preference** `7224:7300` (cao) cho đường 10 Gbps và `7224:7100` (thấp) cho đường 1 Gbps tạo thế active/passive cho chiều từ AWS về.
- **E**: AWS bật sẵn BFD bất đồng bộ trên mọi VIF, nhưng **chỉ có tác dụng khi router khách hàng cấu hình BFD**. Với khoảng 300 ms × 3, lỗi im lặng được phát hiện trong khoảng một giây thay vì chờ hold timer của BGP.

**Vì sao các phương án còn lại sai:**
- **A**: local preference trên router on-prem chỉ ảnh hưởng chiều **đi tới AWS**, mà chiều này đã đúng sẵn.
- **B**: LAG đòi các connection cùng tốc độ và cùng một thiết bị AWS; 10 Gbps và 1 Gbps ở hai location không gộp được.
- **D**: prefix cụ thể hơn luôn thắng (longest prefix match), nên toàn bộ traffic từ AWS sẽ dồn vào đường 1 Gbps, ngược hẳn mong muốn.

**Đọc thêm:** [1.3-hybrid-cloud.md — 1.7 Định tuyến BGP và failover](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover) · [1.3-hybrid-cloud.md — 1.1 Direct Connect (DX): các khái niệm bắt buộc nắm](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm)

---

## Q mock03-q13
- domain: design
- task: 1.3
- topic: networking
- services: Transfer Family, EventBridge, Step Functions, EC2, S3
- tags: event-driven
- difficulty: medium
- time: 144
- skills: 1.3.s2
- concept: kéo file từ SFTP server của đối tác
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#24-transfer-family-cần-nhớ, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án
- source: practice-exams/mock-03-exam.md#Q13

A payment processor collects settlement files from 30 banks every night. Each bank hosts its own SFTP server and publishes its files at a different time. The banks do not push files to external systems. They allow connections only from source IP addresses that they have approved, and they are willing to update that list once. Today, a script on an Amazon EC2 instance connects to each bank, downloads the new files, uploads them to Amazon S3, and sends an acknowledgment file back to the same SFTP server. The company wants to retire the instance and stop operating file-transfer software. Which solution meets these requirements?

- A. Create an AWS Transfer Family SFTP server with an internet-facing VPC endpoint and Elastic IP addresses. Create a user for each bank with a home directory in Amazon S3, and give the banks the new host name and the IP addresses to use.
- B. Create an AWS DataSync task for each bank with the bank's SFTP server as the source location and an S3 bucket as the destination. Schedule each task for the time at which the bank publishes its files, and turn on data verification.
- C. Create an Amazon S3 File Gateway and mount its NFS file share on the instance that runs the script. Let the gateway upload the downloaded files to Amazon S3, and use the same file share to hold the outgoing acknowledgments.
- D. Create an AWS Transfer Family SFTP connector for each bank, and give the banks the static IP addresses of the connectors. Use Amazon EventBridge Scheduler and AWS Step Functions to list, retrieve, and send files through the connectors.

**Answer:** D

**Explanation:** Đáp án D — SFTP connectors initiate outbound connections to partner-hosted servers from static IP addresses and can both retrieve and send files without servers.

**Domain 1 · Task 1.3 · skill 1.3.2** (kéo file từ SFTP server của đối tác)

**Vì sao đúng:** Điểm quyết định là **chiều kết nối**: ngân hàng làm chủ server, còn công ty phải chủ động kết nối ra. **SFTP connector** của Transfer Family đúng là phía client được quản lý: liệt kê thư mục, kéo file về S3 và đẩy file xác nhận lên server của đối tác. Connector loại service managed có sẵn các **địa chỉ IP tĩnh** để ngân hàng cập nhật allowlist một lần. EventBridge Scheduler và Step Functions lo lịch riêng cho từng ngân hàng, không còn máy chủ nào.

**Vì sao các phương án còn lại sai:**
- **A**: SFTP server của Transfer Family là phía **nhận**; nó chỉ có ích khi ngân hàng tự đẩy file sang, điều đề nói họ không làm.
- **B**: DataSync hỗ trợ NFS, SMB, HDFS, object storage và các dịch vụ lưu trữ AWS, **không có location kiểu SFTP**.
- **C**: File Gateway chỉ thay bước upload lên S3; vẫn phải giữ EC2 và script để nói chuyện SFTP với ngân hàng.

**Đọc thêm:** [1.3-hybrid-cloud.md — 2.4 Transfer Family cần nhớ](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#24-transfer-family-cần-nhớ) · [1.3-hybrid-cloud.md — 2.5 So sánh nhanh để loại phương án](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án)

---

## Q mock03-q14
- domain: design
- task: 1.3
- topic: networking
- services: API Gateway, SQS, VPC, Lambda, DynamoDB, Direct Connect
- difficulty: medium
- time: 144
- skills: 1.3.s3
- concept: bọc dịch vụ SOAP cũ bằng lớp tích hợp bất đồng bộ
- refs: D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp, D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn
- source: practice-exams/mock-03-exam.md#Q14

A distributor has an on-premises warehouse system that accepts orders only through a SOAP/XML web service, which is reachable from a VPC over AWS Direct Connect. The system fails when it handles more than 15 requests at the same time, and it is offline for maintenance every day from 01:00 to 03:00. It cannot be modified, but it ignores duplicate submissions of the same order number. New partner applications will submit orders as REST/JSON at any hour, with bursts of up to 1,200 orders per minute. Every valid order must be accepted within 1 second with a tracking ID that partners can use to query the status later, and no accepted order can be lost. The company wants a serverless integration layer. Which solution meets these requirements?

- A. Create an Amazon API Gateway REST API with a VPC link to a Network Load Balancer that targets the warehouse system. Use mapping templates to convert JSON to XML, throttle the API at 15 requests per second, and enable response caching to cover the maintenance window.
- B. Create an Amazon MQ for RabbitMQ cluster in private subnets, and have partner applications publish orders to it over AMQP. Configure the warehouse system to consume the messages over Direct Connect when it is available and to publish the order status to a reply queue.
- C. Create an Amazon API Gateway REST API that places orders in an Amazon SQS queue and returns an ID. Have a VPC-connected AWS Lambda function with a maximum concurrency of 15 call the SOAP service and record status in Amazon DynamoDB, and disable its queue polling during maintenance.
- D. Create an Amazon API Gateway REST API that synchronously invokes a VPC-connected AWS Lambda function with a reserved concurrency of 15. Convert each order to XML, call the SOAP service, return the warehouse order number, and have partners retry when they receive a throttling error.

**Answer:** C

**Explanation:** Đáp án C — Queueing behind API Gateway acknowledges orders at once, while capped Lambda polling protects the SOAP system and pauses during maintenance without losing orders.

**Domain 1 · Task 1.3 · skill 1.3.3** (bọc dịch vụ SOAP cũ bằng lớp tích hợp bất đồng bộ)

**Vì sao đúng:** Đối tác cần được nhận đơn ngay, còn hệ thống cũ thì giới hạn 15 request đồng thời và nghỉ hai giờ mỗi ngày: phải **tách nhận đơn khỏi xử lý**. API Gateway đẩy thẳng đơn vào SQS và trả ID ngay; message nằm bền trong hàng đợi (retention mặc định 4 ngày, thừa cho 2 giờ bảo trì). Lambda đổi JSON sang SOAP và gọi qua Direct Connect, `MaximumConcurrency` 15 giữ đúng ngưỡng chịu tải. Tắt event source mapping trong giờ bảo trì để message không bị nhận rồi lỗi nhiều lần và rơi vào DLQ. SQS standard có thể giao trùng, nhưng hệ thống cũ bỏ qua số đơn trùng.

**Vì sao các phương án còn lại sai:**
- **A**: gọi đồng bộ nên lúc bảo trì mọi đơn đều lỗi; cache phản hồi không nhận được đơn mới. Giới hạn 15 request **mỗi giây** cũng không phải 15 request **đồng thời** và thấp hơn mức bùng nổ 20 đơn mỗi giây.
- **B**: hệ thống cũ chỉ nói SOAP và không sửa được nên không thể làm consumer AMQP; đối tác thì cần REST/JSON.
- **D**: đồng bộ nên từ 01:00 đến 03:00 không nhận được đơn, còn khi bùng nổ thì đối tác nhận lỗi throttle thay vì mã theo dõi trong 1 giây.

**Đọc thêm:** [1.3-hybrid-cloud.md — 3.1 Công cụ và vai trò](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò) · [1.3-hybrid-cloud.md — 3.2 Mẫu kiến trúc hay gặp](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp) · [1.1-kien-truc-cloud-native.md — 9.1 Lambda: concurrency là đơn vị co giãn](D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn)

---

## Q mock03-q15
- domain: design
- task: 1.4
- topic: networking
- services: Firewall Manager, Route 53 Resolver, Network Firewall, VPC, Transit Gateway, Route 53
- tags: tls-termination
- difficulty: hard
- time: 144
- skills: 1.4.s3
- concept: chặn rò rỉ dữ liệu qua DNS
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall, D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#45-route-53-resolver-dns-firewall-profiles-và-global-resolver
- source: practice-exams/mock-03-exam.md#Q15

A healthcare company routes the outbound traffic of 90 VPCs through a transit gateway to a central AWS Network Firewall. The firewall policy allows HTTP and HTTPS only to approved domain names and allows outbound DNS to any address. In a penetration test, testers extracted data in two ways. First, an instance encoded data into queries for subdomains of a test domain and sent them to the Amazon Route 53 VPC Resolver, and the firewall logs showed nothing. Second, an instance sent the same type of queries directly to a public DNS server on port 53. The company must block both methods in all current and future VPCs of its organization, manage the rules centrally, and avoid operating its own DNS servers. AWS Firewall Manager is already set up for the organization. Which combination of actions meets these requirements? (Choose TWO.)

- A. Create a Firewall Manager policy that associates a Route 53 Resolver DNS Firewall rule group with all VPCs. Allow queries for approved domains, and block all other queries.
- B. Add the test domain to a deny list in a Network Firewall domain-list rule group that inspects the TLS SNI and the HTTP host header of all outbound connections.
- C. Create a Firewall Manager policy that adds a network ACL rule to all subnets to deny traffic on port 53 to the VPC Resolver address, and log rejected traffic.
- D. Add Network Firewall rules that drop TCP and UDP traffic to port 53 on external addresses, so that instances can resolve names only through the VPC Resolver.
- E. Enable Amazon GuardDuty in all accounts, and invoke an AWS Lambda function that isolates an instance after a finding reports DNS data exfiltration.

**Answer:** A, D

**Explanation:** Đáp án A, D — DNS Firewall filters queries that go through the VPC Resolver, which Network Firewall cannot see, and dropping port 53 to external servers closes the direct path.

**Domain 1 · Task 1.4 · skill 1.4.3** (chặn rò rỉ dữ liệu qua DNS)

**Vì sao đúng:** Hai đường rò rỉ đi qua hai chỗ khác nhau nên cần hai kiểm soát.
- **A**: truy vấn tới VPC Resolver không đi qua Network Firewall, vì vậy log firewall trống. **Route 53 Resolver DNS Firewall** lọc ngay tại Resolver; chỉ cho phép tên miền đã duyệt thì tên miền con dùng để mã hoá dữ liệu bị chặn. Firewall Manager tự gắn rule group cho cả VPC tạo sau này.
- **D**: DNS Firewall chỉ thấy truy vấn đi qua VPC Resolver. Truy vấn gửi thẳng ra DNS công cộng là traffic mạng thường, đi qua Network Firewall, nên chặn cổng 53 (TCP và UDP) tại đó.

**Vì sao các phương án còn lại sai:**
- **B**: domain list của Network Firewall xét SNI và HTTP Host, không xét truy vấn DNS; mỗi lần kẻ tấn công đổi tên miền lại phải thêm vào danh sách chặn.
- **C**: network ACL **không chặn được** traffic tới Route 53 Resolver (địa chỉ VPC+2), và nếu chặn được thì cũng làm hỏng phân giải tên bình thường.
- **E**: GuardDuty chỉ phát hiện sau khi dữ liệu đã bắt đầu rò rỉ; đề yêu cầu **chặn**.

**Đọc thêm:** [1.4-kien-truc-mang.md — 3.2 AWS Network Firewall](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [1.3-hybrid-cloud.md — 4.5 Route 53 Resolver DNS Firewall, Profiles và Global Resolver](D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#45-route-53-resolver-dns-firewall-profiles-và-global-resolver)

---

## Q mock03-q16
- domain: design
- task: 1.4
- topic: networking
- services: VPC, Internet Gateway, ALB, WAF, EC2
- tags: subnets, ipv6, threat-detection, security-groups, alias-records
- difficulty: medium
- time: 144
- skills: 1.4.s4
- concept: đưa IPv6 vào lớp ngoài, giữ backend IPv4
- refs: D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật, D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#44-lộ-trình-migrate-mẫu
- source: practice-exams/mock-03-exam.md#Q16

A city government runs a citizen portal on Amazon EC2 instances in private subnets behind an internet-facing Application Load Balancer (ALB) in public subnets. The VPC uses only IPv4. A new regulation requires that clients on IPv6-only mobile networks can reach the portal within 60 days, and existing IPv4 clients must keep working. The application depends on a library that cannot open IPv6 sockets, and it cannot be changed this year. An AWS WAF web ACL on the ALB blocks a list of known malicious IPv4 addresses, and the security team wants an equivalent list to apply to IPv6 clients. Which solution meets these requirements with the LEAST change?

- A. Add an IPv6 CIDR block to the VPC and the public subnets with a `::/0` route to the internet gateway. Change the ALB to dualstack with an IPv4 target group, allow IPv6 in its security group, and add an AAAA alias record and an IPv6 WAF IP set.
- B. Enable DNS64 on the public subnets and add a route for `64:ff9b::/96` to a NAT gateway so that requests from IPv6 clients are translated to IPv4 before they reach the ALB. Keep the current DNS records and IPv4 WAF IP set, because translated clients appear as IPv4.
- C. Add an IPv6 CIDR block to the VPC and replace the private subnets with IPv6-only subnets for the instances. Change the ALB to dualstack with a new IPv6 target group, allow IPv6 in the security groups, and add an AAAA alias record and an IPv6 WAF IP set.
- D. Add an IPv6 CIDR block to the VPC and the private subnets with a `::/0` route to an egress-only internet gateway. Assign IPv6 addresses to the instances, add AAAA records that point to those addresses, and allow IPv6 clients in the instance security groups.

**Answer:** A

**Explanation:** Đáp án A — A dualstack ALB terminates IPv6 clients and forwards to IPv4 targets, so only the public edge, DNS, security group and WAF set need IPv6.

**Domain 1 · Task 1.4 · skill 1.4.4** (đưa IPv6 vào lớp ngoài, giữ backend IPv4)

**Vì sao đúng:** ALB **dualstack** nhận client cả IPv4 lẫn IPv6, còn kết nối tới backend dùng loại địa chỉ của **target group**, ở đây vẫn là IPv4. Vì thế chỉ lớp ngoài cần IPv6: CIDR cho VPC và public subnet, route `::/0` tới internet gateway, security group có rule IPv6 (rule IPv4 không áp cho IPv6), bản ghi AAAA alias và một IP set IPv6 riêng trong WAF. Ứng dụng và private subnet giữ nguyên.

**Vì sao các phương án còn lại sai:**
- **B**: DNS64/NAT64 dành cho workload IPv6-only **trong VPC đi ra** đích IPv4; nó không dịch kết nối từ client Internet đi vào ALB.
- **C**: đưa instance sang subnet IPv6-only khiến ứng dụng ngừng chạy vì thư viện không mở được socket IPv6.
- **D**: egress-only internet gateway chặn mọi kết nối khởi tạo từ Internet nên client không vào được; phương án này còn bỏ qua ALB, WAF và đòi ứng dụng nghe trên IPv6.

**Đọc thêm:** [1.4-kien-truc-mang.md — 4.3 Thành phần kỹ thuật](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật) · [1.4-kien-truc-mang.md — 4.4 Lộ trình migrate (mẫu)](D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#44-lộ-trình-migrate-mẫu)

---

## Q mock03-q17
- domain: design
- task: 1.5
- topic: database
- services: S3, Glue, Redshift, EMR, Athena
- tags: columnar-formats
- difficulty: medium
- time: 144
- skills: 1.5.s1
- concept: tách dữ liệu nóng và lạnh với Redshift Spectrum
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift
- source: practice-exams/mock-03-exam.md#Q17

A telecom company keeps 6 years of usage records (380 TB) in one table of a provisioned Amazon Redshift cluster. Dashboards read only the last 3 months and need responses in about a second. The finance team runs a few reports each month that scan the full history through a view, and these reports can take several minutes. Data scientists use Amazon EMR and Amazon Athena on the older records, but they work with weekly exports to Amazon S3 that are often out of date. The company wants a single copy of the historical records in an open format that all of these engines can read. Dashboard performance and the SQL of the finance reports must not change. Which solution meets these requirements?

- A. Create an Amazon Redshift Serverless workgroup for the data scientists and give it access to the table through a Redshift datashare. Stop the weekly exports, and have the data scientists move their Spark and Athena jobs to SQL in the new workgroup.
- B. Unload records older than 3 months to S3 as partitioned Parquet, register them as an external table in the AWS Glue Data Catalog, and delete them from the cluster. Redefine the view as a union of both tables, and repeat the move each month.
- C. Unload the entire table to S3 as an Apache Iceberg table in the AWS Glue Data Catalog and drop the table from the cluster. Point the dashboards, the finance reports, and the data science jobs at the Iceberg table through Amazon Athena.
- D. Keep the entire table in the cluster and replace the weekly export with a daily `UNLOAD` of all records to S3 as partitioned Parquet. Register the files in the AWS Glue Data Catalog so that Athena and Amazon EMR always read recent data.

**Answer:** B

**Explanation:** Đáp án B — Hot data stays in local Redshift tables, cold data becomes one open Parquet copy that Spectrum, Athena and EMR share, and the view hides the split.

**Domain 1 · Task 1.5 · skill 1.5.1** (tách dữ liệu nóng và lạnh với Redshift Spectrum)

**Vì sao đúng:** Đây là mẫu **tách nóng/lạnh**: 3 tháng gần nhất ở bảng nội bộ của Redshift để dashboard giữ tốc độ, phần cũ nằm trên S3 dạng Parquet trong Glue Data Catalog. **Redshift Spectrum** đọc phần lạnh ngay từ cluster, còn EMR và Athena đọc đúng cùng bộ file đó, nên chỉ có một bản dữ liệu lịch sử. View gộp hai bảng (`UNION ALL`, tạo với `WITH NO SCHEMA BINDING` vì có external table) giữ nguyên SQL của báo cáo tài chính.

**Vì sao các phương án còn lại sai:**
- **A**: datashare không tạo ra bản dữ liệu ở định dạng mở mà mọi engine đọc được; đội data science còn phải viết lại job Spark và Athena.
- **C**: có một bản dữ liệu mở, nhưng dashboard cần khoảng một giây lại chuyển sang quét S3 qua Athena, và cả dashboard lẫn báo cáo phải đổi engine.
- **D**: vẫn tồn tại **hai bản** lịch sử (trong cluster và trên S3), đồng thời xuất lại 380 TB mỗi ngày rất lãng phí.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 1.4 Redshift Spectrum, Redshift Serverless và data sharing](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing) · [1.5-du-lieu-luu-tru-database.md — 1.5 Athena hay Redshift Spectrum hay Redshift?](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift)

---

## Q mock03-q18
- domain: design
- task: 1.5
- topic: database
- services: Neptune, DMS, Kinesis Data Streams, Lambda, Aurora
- difficulty: medium
- time: 144
- skills: 1.5.s3
- concept: chọn graph database cho truy vấn nhiều bước
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#35-cây-chọn-nhanh-xem-thêm-phần-ii
- source: practice-exams/mock-03-exam.md#Q18

An insurance company stores claims in an Amazon Aurora PostgreSQL database, which must remain the system of record. When a claim arrives, a fraud service must find within 200 milliseconds all claimants, phone numbers, bank accounts, and repair shops that are connected to it through up to six relationships of any type. The data set has grown to 3 billion relationships, and the recursive SQL queries that find these connections now take more than 40 seconds. Analysts add new types of relationships almost every month. The fraud service can tolerate data that is a few seconds behind the claims database. Which solution should a solutions architect recommend?

- A. Move the claims cluster to a larger memory-optimized instance class and add Aurora Replicas with Auto Scaling. Direct the recursive queries to the reader endpoint, and create a composite index for each type of relationship.
- B. Model the relationships as an adjacency list in an Amazon DynamoDB table with a global secondary index for reverse lookups. Fill the table from the claims database, and have the fraud service query the table once for each entity at every level.
- C. Create an Amazon Neptune cluster. Use AWS Database Migration Service (AWS DMS) to load and stream the claims data into Amazon Kinesis Data Streams, and have an AWS Lambda function write it to the graph. Run openCypher traversals from the fraud service.
- D. Create a zero-ETL integration from the claims database to Amazon Redshift Serverless. Have the fraud service run recursive common table expressions in Redshift, and keep frequently used results in materialized views.

**Answer:** C

**Explanation:** Đáp án C — Neptune is built for low-latency multi-hop traversals over billions of relationships, and a DMS-to-Kinesis change stream keeps it seconds behind Aurora.

**Domain 1 · Task 1.5 · skill 1.5.3** (chọn graph database cho truy vấn nhiều bước)

**Vì sao đúng:** Bài toán là **duyệt quan hệ nhiều bước** trên hàng tỷ cạnh với độ trễ mili-giây và loại quan hệ thay đổi liên tục: đúng thế mạnh của graph database. **Neptune** lưu quan hệ như cạnh của đồ thị nên không phải join đệ quy, và thêm loại quan hệ chỉ là thêm nhãn cạnh. Aurora vẫn là nguồn sự thật; AWS DMS với đích Neptune chỉ hỗ trợ **full load, không hỗ trợ CDC**, nên phương án đưa thay đổi qua Kinesis Data Streams rồi dùng Lambda ghi vào đồ thị; độ trễ vài giây nằm trong mức cho phép.

**Vì sao các phương án còn lại sai:**
- **A**: replica và máy lớn tăng số truy vấn đồng thời chứ không đổi bản chất của phép join đệ quy; từ 40 giây xuống 200 ms là không thực tế, và mỗi loại quan hệ mới lại cần thêm index.
- **B**: DynamoDB tra một bước rất nhanh, nhưng sáu bước nghĩa là số truy vấn nhân lên theo từng tầng và logic duyệt, khử trùng nằm hết trong ứng dụng.
- **D**: Redshift là kho phân tích dạng cột; CTE đệ quy không đạt 200 ms cho từng hồ sơ, còn materialized view không tính trước được kết quả cho một claim vừa tới.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 3.2 BẢNG CHỌN DATABASE (bảng lớn)](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) · [1.5-du-lieu-luu-tru-database.md — 3.5 Cây chọn nhanh (xem thêm PHẦN II)](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#35-cây-chọn-nhanh-xem-thêm-phần-ii)

---

## Q mock03-q19
- domain: design
- task: 1.5
- topic: database
- services: Lake Formation, S3, Glue, Athena, IAM
- tags: data-lake, compliance, cross-account-access
- difficulty: medium
- time: 144
- skills: 1.5.s7
- concept: chuyển dần sang Lake Formation với hybrid access mode
- refs: D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền, D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation
- source: practice-exams/mock-03-exam.md#Q19

A company has an Amazon S3 data lake whose tables are defined in the AWS Glue Data Catalog. About 300 AWS Glue jobs and Athena users in the data lake account read the tables through IAM and S3 permissions, and the catalog still grants `Super` to the `IAMAllowedPrincipals` group. An audit team in another account of the same organization must now query two tables of the claims database with Amazon Athena, but it must not see the `diagnosis` column. The audit users already have the IAM permissions they need for Athena, AWS Glue, and `lakeformation:GetDataAccess`. The existing jobs and users must continue to read the tables without interruption or permission changes, and the data must not be copied. Which solution meets these requirements?

- A. Set the Lake Formation cross-account version to 4 and register the S3 location in hybrid access mode. Grant and opt in the audit account for the two tables without the column, and have its administrator create resource links, grant access to the audit users, and opt them in.
- B. Register the S3 location with Lake Formation in the default mode and revoke `Super` from the `IAMAllowedPrincipals` group. Grant the audit account `SELECT` on the two tables without the column, and have its administrator create resource links and grant access to the audit users.
- C. Add statements to the Data Catalog resource policy and the S3 bucket policy that allow the audit account to read the two tables and their prefixes. Create an Athena view in the audit account that leaves out the column, and instruct the audit users to query only that view.
- D. Create a scheduled AWS Glue job that writes the two tables without the column to an S3 bucket in the audit account. Run a crawler to define the tables in the Data Catalog of that account, and let its administrator control access for the audit users with IAM policies.

**Answer:** A

**Explanation:** Đáp án A — Hybrid access mode enforces Lake Formation column permissions only for opted-in audit principals while existing IAM-based principals keep working unchanged.

**Domain 1 · Task 1.5 · skill 1.5.7** (chuyển dần sang Lake Formation với hybrid access mode)

**Vì sao đúng:** **Hybrid access mode** cho hai lối vào cùng tồn tại trên một tài nguyên: principal được **opt in** chịu quyền Lake Formation (kể cả giới hạn cột), còn principal chưa opt in tiếp tục dùng IAM và S3 như cũ. Nhờ vậy các job và người dùng chỉ đọc không bị ảnh hưởng (riêng thao tác tạo bảng hoặc partition thì hybrid mode vẫn đòi quyền Lake Formation). Chia sẻ xuyên tài khoản ở chế độ này cần **cross-account version 4**, và khi cấp cho cả account thì data lake admin bên nhận phải cấp lại rồi opt in người dùng của mình. Dữ liệu vẫn nằm tại chỗ.

**Vì sao các phương án còn lại sai:**
- **B**: đăng ký ở chế độ mặc định và thu hồi `IAMAllowedPrincipals` buộc **mọi** principal phải có quyền Lake Formation, nên 300 job và người dùng hiện tại bị từ chối ngay.
- **C**: resource policy của Glue và bucket policy không có quyền mức cột; người dùng audit vẫn đọc được file gốc chứa cột `diagnosis`, view chỉ là quy ước.
- **D**: tạo bản sao dữ liệu, trái yêu cầu không copy, và thêm job phải vận hành.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 7.2 Lake Formation — mô hình quyền](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền) · [1.5-du-lieu-luu-tru-database.md — 7.3 Chia sẻ xuyên tài khoản bằng Lake Formation](D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation)

---

## Q mock03-q20
- domain: secure
- task: 2.1
- topic: security
- services: Redshift, IAM Identity Center, IAM
- tags: federation, compliance, iam-roles
- difficulty: medium
- time: 144
- skills: 2.1.s1
- concept: trusted identity propagation với IAM Identity Center
- refs: D2-bao-mat-governance/2.1-identity-federation.md#14-trusted-identity-propagation-tip
- source: practice-exams/mock-03-exam.md#Q20

A retailer uses an AWS IAM Identity Center organization instance with Microsoft Entra ID as the identity source through SAML and SCIM. About 400 analysts sign in with their Entra ID identities and query an Amazon Redshift cluster in query editor v2. All analysts use one permission set, and its role connects to the cluster as a single shared database user. Auditors now require that every query can be attributed to an individual employee. Access to each database schema must follow Entra ID group membership, so that a group change in Entra ID is enough to change what an analyst can read. The data team does not want to maintain an IAM role or a database user for each analyst or group. Which solution meets these requirements with the LEAST operational overhead?

- A. Create one permission set for each Entra ID group. In each permission set, allow `redshift:GetClusterCredentials` only for a database user that is dedicated to that group and has privileges on the group's schemas.
- B. Federate Entra ID directly with IAM in the Redshift account by using SAML. Pass the employee name as the role session name, and have a script create a matching database user with schema privileges for each analyst.
- C. Register Amazon Redshift as an IAM Identity Center application and enable it on the cluster. Assign the Entra ID groups to it, grant schema privileges to the matching database roles, and connect with IAM Identity Center.
- D. Enable attributes for access control in IAM Identity Center and pass the Entra ID department as a session tag. In the permission set, allow access to each Redshift schema only when the session tag matches the schema name.

**Answer:** C

**Explanation:** Đáp án C — Trusted identity propagation carries the user and group context from Identity Center to Redshift, so grants follow groups and logs show the person; group-level database users hide the individual, direct SAML with scripts needs per-user upkeep, and IAM conditions do not authorize database schemas.

**Domain 2 · Task 2.1 · skill 2.1.1** (trusted identity propagation với IAM Identity Center)

**Vì sao đúng:** **Trusted identity propagation** đưa danh tính của từng người dùng Identity Center (và group đồng bộ từ Entra ID qua SCIM) tới tận Redshift. Redshift đối chiếu group với database role cùng tên, nên quyền trên schema đi theo group; log ghi được từng người chứ không chỉ ghi role dùng chung. Nhóm dữ liệu chỉ cấp quyền cho role ứng với group, không phải nuôi IAM role hay database user cho từng analyst.

**Vì sao các phương án còn lại sai:**

- **A:** mỗi group vẫn dùng chung một database user nên log trong cluster không chỉ ra được cá nhân, lại phát sinh một permission set và một database user cho mỗi group, đúng thứ đề muốn tránh.
- **B:** truy vết được theo người, nhưng phải bỏ mô hình Identity Center đang chạy và bảo trì script tạo database user, cấp quyền cho 400 analyst.
- **D:** session tag chỉ có tác dụng trong đánh giá IAM. Quyền đọc schema do Redshift quyết định bằng `GRANT`, IAM policy không có điều kiện nào lọc theo schema.

**Đọc thêm:** [Task 2.1 — 1.4 Trusted identity propagation (TIP)](D2-bao-mat-governance/2.1-identity-federation.md#14-trusted-identity-propagation-tip)

---

## Q mock03-q21
- domain: secure
- task: 2.1
- topic: security
- services: API Gateway, Lambda, Cognito, Aurora
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.1.s2
- concept: phân quyền chi tiết trong ứng dụng với Amazon Verified Permissions
- refs: D2-bao-mat-governance/2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions
- source: practice-exams/mock-03-exam.md#Q21

A SaaS company runs a contract management API on Amazon API Gateway and 40 AWS Lambda functions. All 900 customers sign in through one Amazon Cognito user pool, and contract data is stored in Amazon Aurora. A user may edit a contract only when the user belongs to the same tenant, the contract is still a draft, and the user either owns the contract or is on a team that it was shared with. These rules are currently hard-coded in the functions, so each rule change requires the functions to be changed, tested, and deployed. The compliance team wants to review all authorization rules in one place, and the company wants to change a rule without deploying application code. Which solution meets these requirements?

- A. Define the rules as Cedar policies in an Amazon Verified Permissions policy store that uses the user pool as an identity source. Have the functions request a decision with the user's token and the contract's attributes.
- B. Create a Cognito identity pool that maps the tenant and team claims to principal tags. Assign the users an IAM role whose policies compare the principal tags with the tenant, owner, and status columns of each contract in Aurora.
- C. Create a Cognito group for each contract and add the owner and the shared team members to it. Configure an API Gateway authorizer that allows the edit method only when the contract's group is present in the token.
- D. Move the rules to a shared Lambda authorizer that reads the contract from Aurora and returns an IAM policy to API Gateway. Attach the authorizer to every method, and then remove the authorization code from the 40 functions.

**Answer:** A

**Explanation:** Đáp án A — Verified Permissions externalizes fine-grained rules on tenant, ownership, sharing and status into reviewable Cedar policies that change without a deployment; IAM cannot evaluate Aurora rows, a group per contract does not express status or scale, and a Lambda authorizer keeps the rules in deployable code.

**Domain 2 · Task 2.1 · skill 2.1.2** (phân quyền chi tiết trong ứng dụng với Amazon Verified Permissions)

**Vì sao đúng:** **Amazon Verified Permissions** tách luật phân quyền khỏi code thành policy **Cedar** trong policy store. Mỗi hàm gửi token của người dùng (user pool là identity source) cùng thuộc tính của hợp đồng như tenant, chủ sở hữu, team được chia sẻ, trạng thái, rồi nhận quyết định allow/deny. Đội compliance đọc luật ở một chỗ, và sửa policy không cần deploy lại ứng dụng.

**Vì sao các phương án còn lại sai:**

- **B:** IAM phân quyền trên tài nguyên AWS, không đọc được cột tenant, owner hay status của một dòng trong Aurora, nên điều kiện này không thể viết được.
- **C:** một group cho mỗi hợp đồng không mở rộng nổi, membership nằm trong token đã phát nên chậm cập nhật, và group không diễn tả được điều kiện "còn là bản nháp".
- **D:** gom luật về một chỗ nhưng luật vẫn là code Lambda: mỗi lần đổi luật vẫn phải sửa, kiểm thử và deploy authorizer, trái yêu cầu.

**Đọc thêm:** [Task 2.1 — 2.3 Phân quyền chi tiết trong ứng dụng: Amazon Verified Permissions](D2-bao-mat-governance/2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions)

---

## Q mock03-q22
- domain: secure
- task: 2.1
- topic: security
- services: S3, VPC Endpoint, ECR, ECS, Fargate, VPC, CloudWatch, IAM
- tags: subnets, iam-policies
- difficulty: medium
- time: 144
- skills: 2.1.s4
- concept: data perimeter, VPC endpoint policy và bucket do AWS sở hữu
- refs: D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy
- source: practice-exams/mock-03-exam.md#Q22

A company runs Amazon ECS tasks on AWS Fargate in private subnets of a VPC that has no route to the internet. The VPC has interface endpoints for Amazon ECR and Amazon CloudWatch Logs and a gateway endpoint for Amazon S3. To prevent data exfiltration, the security team replaced the default S3 endpoint policy with a single statement that allows S3 actions only when both `aws:PrincipalOrgID` and `aws:ResourceOrgID` match the company's organization. The control must also stop someone in the VPC who uses credentials from an outside AWS account. Running tasks can still access the company's buckets, but new tasks now fail with an error while they pull image layers from the company's private ECR repositories. No IAM policy or repository policy has changed. Which solution restores task launches and keeps the exfiltration control in place?

- A. Add `s3:GetObject` permission on the Amazon ECR layer bucket for the Region to the task execution role, and add the same permission to the task role of each service.
- B. Add a statement to each ECR repository policy that allows image pulls when `aws:PrincipalOrgID` matches, and attach an equivalent endpoint policy to the ECR endpoints.
- C. Restore the default policy on the S3 gateway endpoint, and attach an SCP to the organization root that denies S3 write actions when `aws:ResourceOrgID` does not match the organization.
- D. Add a statement to the S3 gateway endpoint policy that allows `s3:GetObject` for any principal only on the objects in the AWS-owned Amazon ECR layer bucket for the Region.

**Answer:** D

**Explanation:** Đáp án D — ECR serves image layers from an AWS-owned S3 bucket outside the organization, so the endpoint policy needs a narrow read-only exception for that bucket; role permissions and repository policies do not override the endpoint policy, and an SCP does not stop credentials from outside accounts.

**Domain 2 · Task 2.1 · skill 2.1.4** (data perimeter, VPC endpoint policy và bucket do AWS sở hữu)

**Vì sao đúng:** ECR lưu các layer của image trong một bucket S3 **do AWS sở hữu** (`prod-<region>-starport-layer-bucket`). Bucket này không thuộc organization, nên điều kiện `aws:ResourceOrgID` trong endpoint policy chặn luôn bước tải layer. Cách sửa đúng là thêm một ngoại lệ hẹp: chỉ `s3:GetObject`, chỉ trên bucket đó. Không ai ghi được dữ liệu ra ngoài qua ngoại lệ này, còn statement cũ vẫn chặn mọi bucket và credentials lạ.

**Vì sao các phương án còn lại sai:**

- **A:** quyền trên role không vượt qua được endpoint policy; request vẫn đi qua gateway endpoint và vẫn bị từ chối. Task role cũng không tham gia bước kéo image.
- **B:** các lệnh gọi ECR API không hỏng; thứ bị chặn là lượt tải layer từ S3, mà repository policy và policy của endpoint ECR không tác động tới.
- **C:** task chạy lại được, nhưng SCP chỉ áp lên principal trong organization. Người dùng credentials của account ngoài từ trong VPC sẽ ghi được ra bucket ngoài, vi phạm yêu cầu.

**Đọc thêm:** [Task 2.1 — 4.3 VPC endpoint policy](D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

---

## Q mock03-q23
- domain: secure
- task: 2.1
- topic: security
- services: IAM, Lambda, S3, Secrets Manager
- tags: federation, iam-roles
- difficulty: hard
- time: 144
- skills: 2.1.s5
- concept: workload identity hai chiều giữa AWS và cloud khác bằng OIDC
- refs: D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws
- source: practice-exams/mock-03-exam.md#Q23

A company runs a forecasting service on Google Cloud under a Google service account, and the service reads training data from Amazon S3. In the other direction, an AWS Lambda function calls Google Cloud APIs to start forecasting jobs. Today, the forecasting service uses an IAM user access key, and the Lambda function uses a Google service account key that is stored in AWS Secrets Manager. The security team requires the company to remove both long-term credentials. The Google Cloud workload can obtain Google-signed OpenID Connect (OIDC) ID tokens, and Google Cloud can be configured to trust an external OIDC issuer. The company has no public key infrastructure and does not want to operate an identity broker. Which combination of steps meets these requirements? (Choose TWO.)

- A. Create an IAM Roles Anywhere trust anchor for the forecasting service, issue a certificate to it from a new private CA, and use the AWS signing helper to obtain credentials.
- B. Create an IAM role that trusts Google as a web identity provider, with conditions on the token audience and the service account's subject. Have the forecasting service call `AssumeRoleWithWebIdentity`.
- C. Keep the Google service account key in AWS Secrets Manager, and configure a rotation function that replaces the key in Google Cloud and in the secret every seven days.
- D. Create an Amazon Cognito identity pool with Google as an authentication provider, and have the Lambda function exchange its execution role credentials for a Google Cloud access token.
- E. Enable outbound identity federation in the AWS account and configure Google Cloud to trust its issuer URL. Allow the Lambda execution role to call `sts:GetWebIdentityToken` for the Google Cloud audience.

**Answer:** B, E

**Explanation:** Đáp án B, E — Inbound, the Google ID token is exchanged for temporary credentials with AssumeRoleWithWebIdentity restricted by audience and subject; outbound, STS issues a short-lived JWT that Google Cloud trusts. Roles Anywhere needs a PKI, a rotated key is still a stored long-term key, and an identity pool issues AWS credentials only.

**Domain 2 · Task 2.1 · skill 2.1.5** (workload identity hai chiều giữa AWS và cloud khác bằng OIDC)

**Vì sao đúng:** Hai chiều, hai cơ chế, đều dựa trên OIDC. **B (Google → AWS):** dịch vụ dự báo đưa ID token do Google ký cho STS qua `AssumeRoleWithWebIdentity`; trust policy khoá theo audience và subject nên chỉ đúng service account đó assume được role. **E (AWS → Google):** **outbound identity federation** cho phép Lambda gọi `sts:GetWebIdentityToken` để lấy JWT ngắn hạn do AWS ký; Google Cloud tin issuer URL của account và đổi token lấy quyền. Cả hai access key dài hạn đều bỏ được.

**Vì sao các phương án còn lại sai:**

- **A:** Roles Anywhere cần PKI cấp và quản lý chứng chỉ, trong khi công ty không có PKI và workload đã có sẵn token OIDC.
- **C:** key xoay bảy ngày vẫn là credential tĩnh được lưu trữ, không đạt yêu cầu loại bỏ credential dài hạn.
- **D:** identity pool đổi token của IdP bên ngoài lấy credentials **AWS**; nó không phát hành access token của Google Cloud.

**Đọc thêm:** [Task 2.1 — 5.2 Chọn giải pháp cho workload ngoài AWS](D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

---

## Q mock03-q24
- domain: secure
- task: 2.2
- topic: security
- services: EC2 Auto Scaling, EBS, KMS, IAM
- tags: ami, snapshots, key-rotation, iam-policies
- difficulty: medium
- time: 144
- skills: 2.2.s1
- concept: customer managed key xuyên account, KMS grant cho service-linked role
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá
- source: practice-exams/mock-03-exam.md#Q24

A shared services account builds a golden AMI whose Amazon EBS snapshots are encrypted with a customer managed AWS KMS key. Automatic rotation is enabled on the key and must remain enabled. The AMI and its snapshots are shared with a workload account. The key policy allows the workload account to use the key, including the `kms:CreateGrant` action. Engineers in the workload account whose IAM policies allow use of the key can launch instances from the AMI manually. However, when an Amazon EC2 Auto Scaling group in the workload account uses the same AMI, each instance terminates immediately with a client error on launch. The company does not want to keep a copy of the AMI in every account. What should a solutions architect do?

- A. Re-encrypt the AMI snapshots in the shared services account with the AWS managed key for Amazon EBS, and share the AMI again with the workload account.
- B. From an authorized principal in the workload account, create a grant on the key that names the Auto Scaling service-linked role of that account as the grantee.
- C. In the workload account, attach an IAM policy that allows use of the key to the Auto Scaling service-linked role, and then start an instance refresh of the group.
- D. Disable automatic rotation on the key and create the AMI again, so that the snapshots and the launch requests use the same version of the key material.

**Answer:** B

**Explanation:** Đáp án B — Auto Scaling launches with its service-linked role, which has no access to customer managed keys, so a grant to that role on the cross-account key is needed; AWS managed keys cannot be shared, service-linked role policies cannot be edited, and rotation keeps old key material usable.

**Domain 2 · Task 2.2 · skill 2.2.1** (customer managed key xuyên account, KMS grant cho service-linked role)

**Vì sao đúng:** Khi kỹ sư launch thủ công, KMS được gọi bằng quyền của họ. Auto Scaling thì launch bằng **service-linked role** `AWSServiceRoleForAutoScaling`, vốn không có quyền trên customer managed key. Key nằm ở account khác, nên theo docs, sau khi key policy cho phép account workload, một principal ở account đó phải gọi `kms:CreateGrant` với grantee là service-linked role. Key policy đã cho phép `kms:CreateGrant` nên chỉ còn thiếu đúng bước này.

**Vì sao các phương án còn lại sai:**

- **A:** AWS managed key không chia sẻ được sang account khác, nên cả launch thủ công cũng sẽ hỏng.
- **C:** không thể gắn hay sửa policy của service-linked role; chỉ dịch vụ AWS sở hữu role đó định nghĩa quyền.
- **D:** rotation giữ nguyên key ARN và KMS tự chọn đúng phiên bản key material để giải mã, nên không phải nguyên nhân. Phương án này còn trái yêu cầu giữ rotation.

**Đọc thêm:** [Task 2.2 — 1.4 Key policy, IAM policy, grants — ai được dùng khoá](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá)

---

## Q mock03-q25
- domain: secure
- task: 2.2
- topic: security
- services: ELB, ALB, ECS
- tags: elb-features, tls-termination
- difficulty: medium
- time: 144
- skills: 2.2.s2
- concept: mutual TLS trên Application Load Balancer với trust store
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#23-tls-13-và-security-policy
- source: practice-exams/mock-03-exam.md#Q25

A logistics company exposes a partner API through an Application Load Balancer (ALB) that uses path-based routing to several Amazon ECS services. The company must now authenticate 60 partners by the X.509 client certificates that they already have, which are issued by two private CAs that the partners' industry association operates. Connections that present an untrusted, expired, or revoked certificate must be rejected before they reach the containers. Both CAs publish certificate revocation lists (CRLs). The containers need the subject of the client certificate to identify the partner, but the development team does not want to implement certificate validation in application code. Which solution meets these requirements?

- A. Create an ELB trust store that contains both CA certificates and the CRLs. Enable mutual TLS in verify mode on the HTTPS listener, and read the subject from the header that the ALB adds.
- B. Enable mutual TLS in passthrough mode on the HTTPS listener. Have the containers read the client certificate chain from the header that the ALB adds, and compare the issuer with the two CA names.
- C. Replace the ALB with a Network Load Balancer that has a TLS listener. Import both CA certificates into AWS Certificate Manager, and attach them to the listener as additional server certificates.
- D. Import both CA certificates into AWS Certificate Manager and add them to the ALB listener as SNI certificates. Create an AWS WAF rule that blocks requests without an approved certificate subject.

**Answer:** A

**Explanation:** Đáp án A — ALB mutual TLS verify mode checks the client chain, validity and CRLs against a trust store and passes the subject in a header; passthrough leaves validation to the targets, and server certificates on an NLB or ALB listener do not authenticate clients.

**Domain 2 · Task 2.2 · skill 2.2.2** (mutual TLS trên Application Load Balancer với trust store)

**Vì sao đúng:** Ở chế độ **verify**, ALB tự kiểm tra client certificate ngay trong TLS handshake: chuỗi CA theo **trust store**, thời hạn và danh sách thu hồi CRL đã nạp vào trust store. Kết nối không hợp lệ bị từ chối trước khi tới container. ALB chuyển subject qua header `X-Amzn-Mtls-Clientcert-Subject`, nên ứng dụng chỉ đọc danh tính, không phải tự kiểm tra chứng chỉ. Path-based routing giữ nguyên.

**Vì sao các phương án còn lại sai:**

- **B:** **passthrough** chuyển nguyên chuỗi chứng chỉ mà không kiểm tra; việc xác thực dồn về ứng dụng, và so tên issuer không phát hiện được chứng chỉ giả mạo hay đã thu hồi.
- **C:** chứng chỉ gắn vào TLS listener của NLB là chứng chỉ **máy chủ**, không dùng để xác thực client. Đổi sang NLB còn mất path-based routing.
- **D:** SNI chọn chứng chỉ máy chủ theo hostname, không khiến ALB yêu cầu client certificate; vì vậy WAF không có subject nào đáng tin để lọc.

**Đọc thêm:** [Task 2.2 — 2.3 TLS 1.3 và security policy](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#23-tls-13-và-security-policy)

---

## Q mock03-q26
- domain: secure
- task: 2.2
- topic: security
- services: CloudHSM
- difficulty: medium
- time: 144
- skills: 2.2.s3
- concept: DR xuyên Region cho AWS CloudHSM bằng backup
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm
- source: practice-exams/mock-03-exam.md#Q26

A payment processor signs settlement files with keys in an AWS CloudHSM cluster that has three HSMs across three Availability Zones in us-east-1. The keys are marked as non-extractable, and the company creates new keys only a few times a year. Regulators require that the keys exist only in HSMs that the company controls or in backups that AWS cannot decrypt. A new disaster recovery policy requires signing to resume in us-west-2 within 4 hours of the loss of us-east-1. The policy accepts the loss of keys that were created in the 48 hours before the event. Which solution meets these requirements MOST cost-effectively?

- A. Run a second CloudHSM cluster with two HSMs in us-west-2. Export the signing keys from the primary cluster wrapped under an AES key, and import them into the second cluster every day.
- B. Extend the existing cluster to us-west-2 by adding a subnet from a peered VPC in that Region, and create two HSMs in that subnet so that the cluster automatically synchronizes the signing keys to them.
- C. Register the cluster as an AWS KMS custom key store, create the signing keys as multi-Region keys in the key store, and create replica keys in us-west-2 for use during a disaster.
- D. Copy the automatic cluster backups to us-west-2 every day. During a disaster, create a new cluster in us-west-2 from the latest copied backup, add HSMs, and redirect the signing application.

**Answer:** D

**Explanation:** Đáp án D — CloudHSM backups are encrypted so that AWS cannot read them, are taken at least every 24 hours, and can be copied across Regions to restore a clone without paying for idle HSMs; non-extractable keys cannot be exported, a cluster does not span Regions, and custom key stores do not support multi-Region keys.

**Domain 2 · Task 2.2 · skill 2.2.3** (DR xuyên Region cho AWS CloudHSM bằng backup)

**Vì sao đúng:** CloudHSM tự backup cluster ít nhất 24 giờ một lần, gồm user, khoá và policy; backup được mã hoá và AWS không giải mã được. Sao chép backup sang us-west-2 mỗi ngày giữ mức mất dữ liệu trong 48 giờ. Khi có thảm hoạ, dựng cluster mới từ backup rồi thêm HSM là đạt RTO 4 giờ. Khoá non-extractable vẫn đi theo backup, và bình thường không phải trả tiền giờ HSM ở Region DR.

**Vì sao các phương án còn lại sai:**

- **A:** khoá non-extractable không thể export, kể cả ở dạng bọc (wrap). Hai HSM chạy thường trực cũng tốn hơn mức cần thiết với RTO 4 giờ.
- **B:** một cluster CloudHSM nằm trong một VPC của một Region; không thể thêm HSM ở subnet thuộc Region khác qua VPC peering.
- **C:** custom key store không hỗ trợ multi-Region key và cũng không hỗ trợ khoá bất đối xứng để ký.

**Đọc thêm:** [Task 2.2 — 3. HSM chuyên dụng: AWS CloudHSM](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm)

---

## Q mock03-q27
- domain: secure
- task: 2.2
- topic: security
- tags: tls-termination
- difficulty: medium
- time: 144
- skills: 2.2.s4
- concept: PKI hậu lượng tử với AWS Private CA (ML-DSA)
- refs: D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán
- source: practice-exams/mock-03-exam.md#Q27

An industrial equipment maker is designing a controller with a service life of 20 years. The factory writes a root CA certificate into read-only memory, and that certificate can never be replaced in the field. The controller uses this root to validate the certificates of update gateways and maintenance laptops during mutual TLS. The company maintains its own TLS library for all of these devices, and the library already supports ML-DSA certificates and hybrid ML-KEM key exchange. The current AWS Private CA hierarchy uses ECDSA P-256 for the root and subordinate CAs. The security team must ensure that an attacker who gains access to a quantum computer in 15 years cannot create certificates that the controllers accept. Which solution meets this requirement?

- A. Keep the current root CA and subordinate CA. Issue new gateway and laptop certificates that contain ML-DSA public keys, and reissue all of these certificates every year.
- B. Create a new AWS Private CA hierarchy in which the root CA and the subordinate CA use ML-DSA keys. Write the new root certificate into the controllers, and issue certificates from it.
- C. Create a new AWS Private CA hierarchy in which the root CA and the subordinate CA use RSA 4096 keys. Limit the gateway and laptop certificates to a validity of seven days.
- D. Keep the current root CA and subordinate CA. Configure the TLS library to require hybrid ML-KEM key exchange, and reject every connection that negotiates only a classical key exchange.

**Answer:** B

**Explanation:** Đáp án B — The burned-in root is the trust anchor, so the whole signing chain must use a quantum-resistant signature such as ML-DSA; an ECDSA or RSA root can be forged regardless of leaf keys or validity, and ML-KEM protects confidentiality, not certificate authenticity.

**Domain 2 · Task 2.2 · skill 2.2.4** (PKI hậu lượng tử với AWS Private CA (ML-DSA))

**Vì sao đúng:** Rủi ro ở đây là **giả mạo chữ ký của CA**, không phải nghe lén. Kẻ có máy tính lượng tử suy ra được private key của root ECDSA từ chứng chỉ công khai, rồi tự ký chứng chỉ mà controller tin, và root đã ghi cứng thì không thu hồi hay thay được. Vì vậy toàn chuỗi ký, trước hết là root, phải dùng **ML-DSA** ngay từ lúc xuất xưởng. AWS Private CA cho chọn ML-DSA-44/65/87 khi tạo CA.

**Vì sao các phương án còn lại sai:**

- **A:** khoá ML-DSA ở chứng chỉ cuối không giúp gì khi root và subordinate vẫn là ECDSA: kẻ tấn công ký thẳng chứng chỉ mới bằng khoá CA đã phá được.
- **C:** RSA 4096 vẫn bị thuật toán Shor phá. Thời hạn bảy ngày chỉ hạn chế chứng chỉ thật, không cản kẻ đã có khoá CA tự ký chứng chỉ mới.
- **D:** ML-KEM bảo vệ **tính bí mật** của phiên (chống harvest-now-decrypt-later), không xác thực danh tính; chứng chỉ giả vẫn được chấp nhận.

**Đọc thêm:** [Task 2.2 — 4.3 Chọn thành phần PQ theo bài toán](D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán)

---

## Q mock03-q28
- domain: secure
- task: 2.3
- topic: management
- services: Control Tower, AWS Config
- tags: compliance
- difficulty: hard
- time: 144
- skills: 2.3.s1
- concept: enroll account đã có AWS Config vào AWS Control Tower
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40
- source: practice-exams/mock-03-exam.md#Q28

A company governs its accounts with an AWS Control Tower landing zone, and its Workloads OU is registered with AWS Control Tower. Twelve accounts of an acquired business have joined the organization and are still in the organization root. No one has tried to enroll them yet. Every one of these accounts already has an AWS Config recorder and a delivery channel in some of the Regions that AWS Control Tower governs. Auditors require that the existing recorders are not deleted, because the recording history of each account must stay continuous. The company wants all 12 accounts to be governed by the controls of the Workloads OU. Which combination of steps should a solutions architect take? (Choose TWO.)

- A. Ask AWS Support to add the 12 accounts to the AWS Control Tower allow list for existing AWS Config resources. After the accounts are prepared, move them to the Workloads OU and re-register the OU.
- B. Turn on auto-enrollment in the landing zone settings, and then move the 12 accounts to the Workloads OU so that AWS Control Tower adopts their existing recorders and delivery channels as its own resources.
- C. In each account, create the required AWS Config recorder role, update the existing recorders and delivery channels to the AWS Control Tower settings, and create them in governed Regions that lack them.
- D. In each account, use the AWS CLI to delete the recorders and delivery channels in all governed Regions, and let AWS Control Tower create new ones when the accounts are enrolled.
- E. In each account, create the `AWSControlTowerExecution` role with administrator access, and then run the Enroll account workflow for each account from the AWS Control Tower console.

**Answer:** A, C

**Explanation:** Đáp án A, C — Accounts with existing Config resources must be on the Support allow list, have those resources aligned to Control Tower settings, and be enrolled through OU registration or re-registration; auto-enrollment and the Enroll account workflow do not support them, and deleting recorders breaks the audit requirement.

**Domain 2 · Task 2.3 · skill 2.3.1** (enroll account đã có AWS Config vào AWS Control Tower)

**Vì sao đúng:** Với account **đã có tài nguyên AWS Config**, docs Control Tower quy định một quy trình riêng. **A:** mở case Support để đưa account vào allow list, và enroll bằng cách đăng ký lại OU (Re-register OU). **C:** ở từng account, tạo role cho recorder, chỉnh recorder và delivery channel theo cấu hình của Control Tower, rồi tạo thêm ở các Region được quản trị còn thiếu. Làm đủ hai việc thì recorder cũ được giữ và account nhận controls của Workloads OU.

**Vì sao các phương án còn lại sai:**

- **B:** docs nêu rõ auto-enrollment **không hỗ trợ** account có sẵn tài nguyên Config; Control Tower không tự tiếp quản recorder cũ.
- **D:** enroll được nhưng xoá recorder, vi phạm yêu cầu của kiểm toán.
- **E:** role `AWSControlTowerExecution` là điều kiện của cách enroll thường; với account đã có tài nguyên Config, workflow Enroll account sẽ không thành công.

**Đọc thêm:** [Task 2.3 — 2.1 Landing zone: thiết kế cổ điển và landing zone 4.0](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40)

---

## Q mock03-q29
- domain: secure
- task: 2.3
- topic: management
- services: Organizations, CloudTrail, VPC, VPC Flow Logs, Route 53 Resolver, S3
- difficulty: medium
- time: 144
- skills: 2.3.s2
- concept: Amazon Security Lake: chuẩn hoá log đa nguồn, đa Region
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake
- source: practice-exams/mock-03-exam.md#Q29

A company has 150 accounts in AWS Organizations and operates in five Regions. The threat-hunting team wants to run SQL queries across AWS CloudTrail events, VPC Flow Logs, Amazon Route 53 Resolver query logs, and the logs of an on-premises firewall, all in one common schema and in one Region. An external managed security provider runs its own SIEM in a separate AWS account. The provider must be notified when new log objects arrive and must be able to read only the sources that the company selects. The log data must stay in Amazon S3 buckets that the company owns, and new accounts must be covered automatically. Which solution meets these requirements with the LEAST custom development?

- A. Enable AWS Security Hub CSPM for the organization with cross-Region aggregation. Send the firewall logs as custom findings, and use the partner integration to forward all findings to the SIEM of the provider.
- B. Create an organization trail and deliver all other logs to a central S3 bucket. Use AWS Glue jobs to convert each log type to one schema, and send S3 event notifications to the provider for selected prefixes.
- C. Enable Amazon Security Lake for the organization with a rollup Region, and add the firewall as a custom source in OCSF format. Create a query access subscriber for the team and a data access subscriber for the provider.
- D. Centralize the logs of all accounts in Amazon CloudWatch Logs in one Region. Use subscription filters and Amazon Data Firehose to load them into Amazon OpenSearch Service, and give the provider a read-only role.

**Answer:** C

**Explanation:** Đáp án C — Security Lake natively collects the AWS sources across the organization, normalizes them to OCSF in company-owned S3, consolidates into a rollup Region and offers per-source query and data access subscribers; Security Hub CSPM handles findings, and the other designs need custom pipelines or leave S3.

**Domain 2 · Task 2.3 · skill 2.3.2** (Amazon Security Lake: chuẩn hoá log đa nguồn, đa Region)

**Vì sao đúng:** **Amazon Security Lake** thu thập sẵn CloudTrail, VPC Flow Logs và Resolver query log trên toàn organization (kể cả account mới), chuẩn hoá về **OCSF** dạng Parquet trong S3 của công ty, và gom về một **rollup Region**. Log tường lửa vào dưới dạng custom source; đây là phần chuyển đổi duy nhất phải tự làm. Subscriber loại **query access** phục vụ đội săn mối đe doạ bằng SQL, còn loại **data access** báo cho SIEM khi có object mới và chỉ cho đọc các nguồn được chọn.

**Vì sao các phương án còn lại sai:**

- **A:** Security Hub CSPM tổng hợp **finding**, không phải kho log thô; không thể chạy SQL trên flow log hay sự kiện CloudTrail ở đó.
- **B:** làm được nhưng phải tự viết và bảo trì ETL cho từng loại log, tự lo bật log cho account mới, trái với "LEAST custom development".
- **D:** log nằm trong CloudWatch Logs và OpenSearch chứ không phải S3 của công ty, không có schema chung sẵn, và nhà cung cấp không được báo khi có object mới.

**Đọc thêm:** [Task 2.3 — 3.4 GuardDuty, Security Hub, Security Lake](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake)

---

## Q mock03-q30
- domain: secure
- task: 2.3
- topic: management
- services: Systems Manager, Lambda, Organizations, RAM
- tags: iam-policies
- difficulty: hard
- time: 144
- skills: 2.3.s3
- concept: chia sẻ Parameter Store xuyên account bằng AWS RAM
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động
- source: practice-exams/mock-03-exam.md#Q30

A platform account stores 40 shared configuration values as standard-tier parameters in AWS Systems Manager Parameter Store. Ten of them are `SecureString` parameters that are encrypted with the AWS managed key `aws/ssm`. A Lambda function copies all of the values to 90 workload accounts in two OUs, and the copies often become outdated. The company wants a single authoritative copy that workloads can read directly but cannot change. Accounts that join the two OUs later must get access without extra work, and workloads must not assume a role in the platform account. Resource sharing with AWS Organizations is already enabled in AWS RAM. Which combination of steps meets these requirements? (Choose TWO.)

- A. Edit the key policy of the `aws/ssm` key in the platform account so that principals in the two OUs can call `kms:Decrypt`, and keep all 40 of the parameters in the standard tier of Parameter Store.
- B. Change the parameters to the advanced tier. Encrypt the ten `SecureString` parameters with a customer managed key whose key policy allows principals in the two OUs to decrypt.
- C. Move the 40 values to AWS Secrets Manager secrets, and configure secret replication so that each of the 90 workload accounts receives a synchronized read-only replica.
- D. Create a RAM resource share with the parameters, a read-only managed permission, and the two OUs as principals. Allow the workload roles to read the parameter ARNs and to decrypt with the key.
- E. Create a RAM resource share with the parameters and the 90 account IDs as principals, and have a scheduled function add the ID of each account that joins one of the two OUs.

**Answer:** B, D

**Explanation:** Đáp án B, D — Only advanced-tier parameters can be shared, and shared SecureString parameters need a customer managed key with its own cross-account permission; a RAM share to the OUs gives read-only access to current and future accounts. AWS managed key policies cannot be edited, secret replication is cross-Region, and account lists need upkeep.

**Domain 2 · Task 2.3 · skill 2.3.3** (chia sẻ Parameter Store xuyên account bằng AWS RAM)

**Vì sao đúng:** **B:** chỉ parameter bậc **advanced** mới chia sẻ được, và `SecureString` phải mã hoá bằng **customer managed key** được chia sẻ riêng qua key policy. **D:** resource share trỏ tới hai OU nên account vào OU sau này tự có quyền; managed permission mặc định chỉ cho đọc. Role của workload vẫn cần IAM policy cho cả ARN của parameter lẫn `kms:Decrypt`. Khi đọc, ứng dụng phải dùng ARN đầy đủ của parameter.

**Vì sao các phương án còn lại sai:**

- **A:** key policy của AWS managed key không sửa được, và parameter bậc standard không chia sẻ được.
- **C:** secret replication sao chép sang **Region** khác trong cùng account, không sang account khác, và cũng lại sinh ra bản sao.
- **E:** chạy được với các account hiện tại nhưng phải tự viết và vận hành hàm cập nhật danh sách, trái yêu cầu account mới có quyền mà không cần làm thêm.

**Đọc thêm:** [Task 2.3 — 4.1 Cách hoạt động](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động)

---

## Q mock03-q31
- domain: secure
- task: 2.3
- topic: management
- services: S3
- tags: iam-policies
- difficulty: medium
- time: 144
- skills: 2.3.s4
- concept: RCP chống cross-service confused deputy
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên
- source: practice-exams/mock-03-exam.md#Q31

A company protects its data perimeter with a resource control policy (RCP) at the organization root. The RCP denies Amazon S3 access when `aws:PrincipalOrgID` does not match the organization, and it exempts AWS service principals. During a penetration test, a tester in an unrelated AWS account configured an AWS service in that account to write log files into one of the company's buckets. The write succeeded because the bucket policy allowed the service principal without any condition. The security team wants one central control that prevents this in every member account, even if a bucket policy is too permissive. Log delivery from any of the company's own accounts to central buckets must continue, and service integrations that do not send source context must not break. Which solution meets these requirements?

- A. Add an RCP statement that denies S3 actions by AWS service principals when `aws:SourceAccount` is present in the request and `aws:SourceOrgID` does not match the organization.
- B. Remove the exemption for AWS service principals from the existing RCP statement, so that `aws:PrincipalOrgID` must match for every request to the S3 buckets of the member accounts.
- C. Attach an SCP to the organization root that denies S3 write actions by AWS service principals when `aws:SourceOrgID` does not match the organization of the company.
- D. Add an RCP statement that denies S3 actions by AWS service principals when `aws:SourceAccount` does not match the ID of the account that owns the destination bucket.

**Answer:** A

**Explanation:** Đáp án A — This is the cross-service confused deputy problem: the RCP must test aws:SourceOrgID for service principals and apply only when source context exists. Removing the exemption breaks service access, SCPs do not apply to service principals, and requiring the bucket owner's account breaks central log delivery.

**Domain 2 · Task 2.3 · skill 2.3.4** (RCP chống cross-service confused deputy)

**Vì sao đúng:** Đây là lỗi **cross-service confused deputy**: dịch vụ AWS là bên đáng tin, nhưng đang làm việc thay cho một account lạ. `aws:PrincipalOrgID` không giúp được vì bên gọi là service principal; phải xét **nguồn** của yêu cầu bằng `aws:SourceOrgID`. Mẫu RCP trong docs từ chối khi bên gọi là dịch vụ AWS, request **có** `aws:SourceAccount`, và `aws:SourceOrgID` khác organization. Điều kiện "có mặt" giúp các tích hợp không gửi ngữ cảnh nguồn vẫn chạy.

**Vì sao các phương án còn lại sai:**

- **B:** service principal không mang `aws:PrincipalOrgID`, nên bỏ ngoại lệ sẽ chặn luôn việc ghi log hợp lệ của chính công ty.
- **C:** SCP chỉ giới hạn IAM user và role trong account thành viên; nó không áp lên service principal, nhất là khi dịch vụ hoạt động thay cho account bên ngoài.
- **D:** chặn được account lạ nhưng cũng chặn log từ các account khác của công ty ghi vào bucket tập trung, vì account nguồn khác account sở hữu bucket.

**Đọc thêm:** [Task 2.3 — 5.3 RCP: trần quyền cho tài nguyên](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

---

## Q mock03-q32
- domain: secure
- task: 2.3
- topic: management
- services: Inspector, ECR, CodePipeline, ECS, EKS
- difficulty: hard
- time: 144
- skills: 2.3.s6
- concept: quét lỗ hổng container: cổng chặn trong pipeline và quét liên tục
- refs: D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#71-amazon-inspector
- source: practice-exams/mock-03-exam.md#Q32

A company builds container images in AWS CodePipeline, pushes them to Amazon ECR, and runs them on Amazon ECS and Amazon EKS in 30 accounts of an organization. ECR basic scanning runs only when an image is pushed, and nobody reviews the results before deployment. Some containers keep running for several months after their image was built. The security team requires that the pipeline stops before deployment when an image has more critical vulnerabilities than an agreed limit. The team also requires that a newly published vulnerability is reported for images that are already running, and that findings for running images can be handled before findings for unused images. All images will be rebuilt and pushed once when the new process starts. Which combination of steps meets these requirements with the LEAST custom development? (Choose TWO.)

- A. Add an Amazon Inspector scan action to the pipeline after the push stage and before the deployment stage, and set the critical severity threshold so that the action fails above the agreed limit.
- B. Create an AWS Systems Manager patch policy for the organization that scans and patches the ECS and EKS nodes every day, and use its compliance reports to find vulnerable images.
- C. Keep ECR basic scanning, and create an Amazon EventBridge schedule that starts a new scan of every image each day and sends the results of the scans to the security team.
- D. Enable Amazon GuardDuty Runtime Monitoring for the ECS and EKS clusters in all accounts, and send its findings to AWS Security Hub so that the team can rank the affected images.
- E. Enable Amazon Inspector through a delegated administrator for all accounts, use continuous scanning for the ECR repositories, and filter the findings by whether the image is in use.

**Answer:** A, E

**Explanation:** Đáp án A, E — The Inspector scan action in CodePipeline fails the pipeline on severity thresholds, and continuous ECR scanning re-evaluates images when new CVEs appear and maps them to running containers; patching nodes does not cover images, basic scanning lacks usage data, and GuardDuty detects threats rather than CVEs.

**Domain 2 · Task 2.3 · skill 2.3.6** (quét lỗ hổng container: cổng chặn trong pipeline và quét liên tục)

**Vì sao đúng:** Có hai thời điểm cần kiểm soát. **A:** action **InspectorScan** của CodePipeline quét image trong ECR và làm hỏng pipeline khi số lỗ hổng vượt ngưỡng, nên image xấu không tới bước deploy. **E:** với **continuous scanning**, Inspector tự quét lại khi có CVE mới liên quan, không cần build lại; nó còn ánh xạ image với container đang chạy trên ECS và EKS, nên lọc được finding theo mức sử dụng. Delegated administrator quản lý tập trung cho cả 30 account.

**Vì sao các phương án còn lại sai:**

- **B:** Patch Manager vá hệ điều hành của node, không quét gói phần mềm nằm bên trong container image.
- **C:** phải tự dựng lịch và bước gửi kết quả, mà basic scanning không cho biết image nào đang chạy nên không ưu tiên được.
- **D:** GuardDuty Runtime Monitoring phát hiện **hành vi** đáng ngờ khi container chạy, không liệt kê CVE trong image.

**Đọc thêm:** [Task 2.3 — 7.1 Amazon Inspector](D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#71-amazon-inspector)

---

## Q mock03-q33
- domain: secure
- task: 2.4
- topic: security
- services: EC2, EBS, Outposts, S3
- tags: compliance, snapshots, scp
- difficulty: medium
- time: 144
- skills: 2.4.s2
- concept: chủ quyền dữ liệu trên AWS Outposts, EBS local snapshots
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng
- source: practice-exams/mock-03-exam.md#Q33

A hospital group operates in a country that has no AWS Region. National law requires that patient data, including every backup copy, is stored inside the country, but the law allows operational metadata to leave. The group runs its patient record system on Amazon EC2 instances with Amazon EBS volumes on an AWS Outposts rack in its own data center. The Outpost includes S3 on Outposts capacity, and its parent Region is in a neighboring country. An audit found that the nightly snapshots created by Amazon Data Lifecycle Manager are stored in the parent Region. The group must correct this and must prevent anyone in the account, including administrators, from storing Outpost snapshots in the Region again. Nightly snapshots must continue. Which solution meets these requirements?

- A. Encrypt the snapshots with an AWS KMS external key store that is backed by HSMs inside the country, and attach an SCP that denies the creation of snapshots that are not encrypted with that key.
- B. Attach an SCP that denies `ec2:CreateSnapshot` and `ec2:CreateSnapshots` when `aws:RequestedRegion` is the parent Region, and then delete the existing snapshots from the parent Region.
- C. Configure Data Lifecycle Manager to create local snapshots on the Outpost, and delete the snapshots in the Region. Attach an SCP that denies snapshots of Outpost volumes unless they are stored on the Outpost.
- D. Replace the lifecycle policy with an AWS Backup plan that uses a vault with AWS Backup Vault Lock in the parent Region, and attach an SCP that denies copying the recovery points to any other AWS Region.

**Answer:** C

**Explanation:** Đáp án C — EBS snapshots of Outpost volumes go to the parent Region by default, so local snapshots plus a policy on ec2:SourceOutpostArn and ec2:OutpostArn keep the data in the country; encryption does not change location, the Region condition blocks all snapshots, and a vault in the Region is still abroad.

**Domain 2 · Task 2.4 · skill 2.4.2** (chủ quyền dữ liệu trên AWS Outposts, EBS local snapshots)

**Vì sao đúng:** Mặc định, snapshot của volume trên Outpost được lưu ở S3 của **Region mẹ**. Outpost có S3 on Outposts thì chọn được **local snapshot**: dữ liệu ở lại Outpost, chỉ metadata nằm ở Region, đúng phạm vi luật cho phép. SCP dùng `ec2:SourceOutpostArn` kết hợp kiểm tra `ec2:OutpostArn` bị thiếu sẽ từ chối mọi snapshot lấy từ Outpost mà không lưu tại Outpost, kể cả khi quản trị viên thực hiện.

**Vì sao các phương án còn lại sai:**

- **A:** khoá nằm trong nước nhưng bản sao dữ liệu (đã mã hoá) vẫn được lưu ở nước khác; luật đòi hỏi vị trí lưu trữ.
- **B:** Outpost dùng API của Region mẹ, nên điều kiện này chặn cả local snapshot, làm mất backup hằng đêm.
- **D:** vault vẫn nằm ở Region mẹ, tức là ngoài lãnh thổ; Vault Lock chống xoá chứ không đổi nơi lưu.

**Đọc thêm:** [Task 2.4 — 2.2 Bộ công cụ AWS và khi nào dùng](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng)

---

## Q mock03-q34
- domain: secure
- task: 2.4
- topic: security
- services: DynamoDB, Route 53
- tags: dynamodb-global-tables, route53-routing, compliance
- difficulty: medium
- time: 144
- skills: 2.4.s4
- concept: kiến trúc SaaS tách theo Region và định tuyến theo khách hàng
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#43-rò-rỉ-residency-danh-sách-kiểm-tra-theo-tính-năng
- source: practice-exams/mock-03-exam.md#Q34

An HR software company sells one product to customers in the EU and in Australia. Each customer has its own hostname, such as `customer1.example.com`. Contracts state that a customer's employee records must be stored and processed only in the customer's jurisdiction, even when its users travel. The application runs in eu-central-1 and ap-southeast-2 with Amazon DynamoDB global tables, and Amazon Route 53 geolocation routing sends each user to the nearest stack. An audit found records of EU customers in ap-southeast-2. It also found that employees of an EU customer were served from ap-southeast-2 while they were on a business trip to Sydney. The company wants to keep one code base and one deployment pipeline. Which solution meets the contract requirements?

- A. Keep the global tables, and encrypt the records of EU customers on the client side with an AWS KMS key that exists only in eu-central-1. Keep geolocation routing for all of the hostnames.
- B. Keep the global tables, and replace geolocation routing with Route 53 latency-based routing. Add an application check that hides EU records from all users who are connected to the ap-southeast-2 stack.
- C. Replace the global tables with a separate table in each Region, and keep geolocation routing. When a stack does not find a record, have it fetch the record from the other Region and return it.
- D. Replace the global tables with a separate table in each Region that holds only that jurisdiction's customers. Point each customer's hostname to the stack in its jurisdiction, regardless of user location.

**Answer:** D

**Explanation:** Đáp án D — Residency follows the customer, not the user's location, so data must not replicate and each customer hostname must resolve to its home stack; encryption or hiding still stores records abroad, and fetching from the other Region processes them in the wrong jurisdiction.

**Domain 2 · Task 2.4 · skill 2.4.4** (kiến trúc SaaS tách theo Region và định tuyến theo khách hàng)

**Vì sao đúng:** Có hai chỗ rò rỉ: global tables **sao chép mọi item** sang cả hai Region, và geolocation routing chọn stack theo **vị trí người dùng**. Ràng buộc trong hợp đồng gắn với **khách hàng**, nên phải tách bảng theo khu vực pháp lý và cho hostname của mỗi khách hàng trỏ cố định về stack của họ. Người đi công tác chịu thêm độ trễ nhưng dữ liệu không rời khu vực. Cùng một code base vẫn deploy ra cả hai stack.

**Vì sao các phương án còn lại sai:**

- **A:** bản mã hoá của hồ sơ EU vẫn được lưu ở Sydney, và người đi công tác vẫn được phục vụ từ stack Sydney.
- **B:** dữ liệu vẫn được nhân bản; ẩn trên giao diện không thay đổi nơi lưu, còn latency-based routing vẫn định tuyến theo vị trí người dùng.
- **C:** dữ liệu không còn được lưu sai chỗ, nhưng stack Sydney vẫn lấy về và **xử lý** hồ sơ EU khi người dùng đi công tác.

**Đọc thêm:** [Task 2.4 — 4.3 "Rò rỉ residency": danh sách kiểm tra theo tính năng](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#43-rò-rỉ-residency-danh-sách-kiểm-tra-theo-tính-năng)

---

## Q mock03-q35
- domain: secure
- task: 2.4
- topic: security
- services: AWS Artifact, IAM Identity Center
- tags: compliance
- difficulty: medium
- time: 144
- skills: 2.4.s5
- concept: AWS Artifact: quyền chi tiết theo loại báo cáo và thông báo
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact
- source: practice-exams/mock-03-exam.md#Q35

A company is preparing for a six-month external assessment. Assessors from an audit firm sign in to one AWS account through AWS IAM Identity Center. They need self-service access to the current AWS SOC and PCI reports throughout the assessment. They must not be able to download other AWS reports or to accept or terminate any agreement between the company and AWS. The company's compliance team must receive an email whenever AWS updates one of the SOC or PCI reports. The company wants the solution with the LEAST operational overhead. Which solution meets these requirements?

- A. Assign the assessors a permission set with the `AWSArtifactReportsReadOnlyAccess` managed policy. Schedule a Lambda function that lists the report versions every day and sends an email through Amazon SNS when a version changes.
- B. Assign the assessors a permission set that allows AWS Artifact report downloads only when `artifact:ReportSeries` is SOC or PCI. Create an AWS Artifact notification configuration for these report series with the team's email address.
- C. Have the compliance team download the SOC and PCI reports every quarter to an S3 bucket with versioning. Give the assessors read access to the bucket, and configure S3 event notifications to send email to the compliance team.
- D. Register the assessors' account as a delegated administrator for AWS Artifact in AWS Organizations. Attach an SCP to that account that denies the agreement actions, and subscribe the compliance team to AWS Health events.

**Answer:** B

**Explanation:** Đáp án B — AWS Artifact supports fine-grained report access through the ReportSeries condition key and built-in email notifications for selected reports; the managed policy exposes all reports and needs custom code, quarterly copies become outdated, and Artifact has no delegated administrator.

**Domain 2 · Task 2.4 · skill 2.4.5** (AWS Artifact: quyền chi tiết theo loại báo cáo và thông báo)

**Vì sao đúng:** AWS Artifact có condition key **`artifact:ReportSeries`** (và `artifact:ReportCategory`) để giới hạn báo cáo được tải theo từng nhóm. Permission set không cấp action nào về agreement thì assessor không chấp nhận hay chấm dứt thoả thuận được. Artifact cũng có sẵn **notification configuration** gửi email qua AWS User Notifications cho tập báo cáo đã chọn, nên không phải viết code.

**Vì sao các phương án còn lại sai:**

- **A:** managed policy này cho đọc **mọi** báo cáo, vượt phạm vi cho phép; hàm Lambda theo dõi phiên bản là phần vận hành thừa vì Artifact đã có thông báo.
- **C:** bản tải hằng quý có thể đã cũ khi AWS phát hành bản mới, và sự kiện S3 chỉ báo khi chính đội compliance tải file lên, không phải khi AWS cập nhật.
- **D:** AWS Artifact không hỗ trợ delegated administrator, và AWS Health không phải kênh báo cập nhật báo cáo kiểm toán.

**Đọc thêm:** [Task 2.4 — 5.2 AWS Artifact](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact)

---

## Q mock03-q36
- domain: secure
- task: 2.4
- topic: security
- services: EC2, EC2 Auto Scaling, S3
- tags: launch-template, scp
- difficulty: hard
- time: 144
- skills: 2.4.s6
- concept: threat modeling: SSRF và truy cập chéo tenant
- refs: D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws
- source: practice-exams/mock-03-exam.md#Q36

A company threat-models a document conversion service that runs on Amazon EC2 instances in an Auto Scaling group. The service sends an HTTP GET request to a URL that the user supplies, converts the file, and stores the result in one Amazon S3 bucket under a prefix for each of 2,000 tenants. The instance role can read and write the whole bucket. The team rates two threats as high. First, a user could submit the address of the instance metadata service and receive the credentials of the instance role in the converted document. Second, a defect in the application's tenant check could let a user read the documents of another tenant. The user controls only the URL and cannot control the request method or headers. Which combination of mitigations addresses the causes of these two threats? (Choose TWO.)

- A. Subscribe to AWS Shield Advanced and add AWS WAF rate-based rules, so that a single client cannot send large numbers of conversion requests or document requests.
- B. Encrypt the bucket with an AWS KMS customer managed key, and allow only the instance role to decrypt with that key so that other principals cannot read the documents of any tenant.
- C. Require IMDSv2 in the launch template and refresh the instances. Attach an SCP that denies API calls made with role credentials that were delivered through IMDSv1.
- D. Remove bucket access from the instance role. For each request, assume a separate role with a session policy that allows only the prefix of the tenant in the user's verified token.
- E. Enable Amazon GuardDuty and AWS CloudTrail data events for the bucket, and send an alert when the instance role credentials are used from an IP address outside of the VPC.

**Answer:** C, D

**Explanation:** Đáp án C, D — IMDSv2 needs a PUT request and a token header that this SSRF cannot send, and tenant-scoped session credentials make IAM block cross-tenant reads even if the application check fails; rate limiting, encryption that the instance role can bypass, and detective alerts leave both causes in place.

**Domain 2 · Task 2.4 · skill 2.4.6** (threat modeling: SSRF và truy cập chéo tenant)

**Vì sao đúng:** **C** xử lý SSRF: IMDSv2 đòi một request `PUT` để lấy token rồi gửi token trong header, trong khi kẻ tấn công chỉ điều khiển được URL của một request `GET`. SCP với điều kiện `ec2:RoleDelivery` nhỏ hơn 2.0 vô hiệu hoá credentials lấy qua IMDSv1. **D** xử lý truy cập chéo tenant: mỗi request chỉ có credentials tạm thời giới hạn trong prefix của tenant, nên lỗi ở lớp kiểm tra của ứng dụng vẫn bị IAM chặn.

**Vì sao các phương án còn lại sai:**

- **A:** giảm rủi ro từ chối dịch vụ (Denial of service); một request duy nhất vẫn đủ để khai thác cả hai mối đe doạ.
- **B:** instance role vẫn giải mã được mọi object, mà cả hai kịch bản đều đi qua chính role này.
- **E:** là biện pháp **phát hiện** sau khi sự việc xảy ra, không loại bỏ nguyên nhân của mối đe doạ nào.

**Đọc thêm:** [Task 2.4 — 6.3 STRIDE và ánh xạ sang control AWS](D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws)

---

## Q mock03-q37
- domain: secure
- task: 2.5
- topic: security
- services: Bedrock
- difficulty: medium
- time: 144
- skills: 2.5.s2
- concept: phân quyền tài liệu trong RAG bằng metadata filter tường minh
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#25-dữ-liệu-và-rag
- source: practice-exams/mock-03-exam.md#Q37

A consulting firm is building an internal assistant with a customer-managed Amazon Bedrock knowledge base that indexes 200,000 documents from 1,500 client projects. Each document has a metadata attribute that contains its project code. Employees sign in through the corporate OpenID Connect provider, and the token contains the projects that the employee is currently assigned to. Assignments change every day. Text from a project that the employee is not assigned to must never be placed in the context of the model, even if the employee tries to manipulate the prompt. The firm does not want to operate separate infrastructure for each project. Which solution meets these requirements?

- A. Create a knowledge base and an IAM role for each project. Have the application assume the roles of the employee's projects, query each knowledge base, and merge the results before it calls the model.
- B. Use implicit metadata filtering on the knowledge base. Describe the project code attribute in the filter configuration so that a model derives the correct filter from each question that an employee asks.
- C. Have the backend validate the token and add an explicit project code filter, built from the token's claims, to every retrieval request. Allow only the backend role to query the knowledge base.
- D. Put the employee's project list in the system prompt, and tell the model to ignore other projects. Attach a guardrail with denied topics that blocks responses that mention unassigned projects.

**Answer:** C

**Explanation:** Đáp án C — A filter that trusted backend code builds from validated token claims is applied at retrieval, so unauthorized text never reaches the model; implicit filters depend on user text, prompt rules and output guardrails act after retrieval, and a knowledge base per project is the infrastructure the firm wants to avoid.

**Domain 2 · Task 2.5 · skill 2.5.2** (phân quyền tài liệu trong RAG bằng metadata filter tường minh)

**Vì sao đúng:** Quyền phải được áp **ở bước truy xuất** và bằng dữ liệu người dùng không điều khiển được. Backend xác thực token, dựng metadata filter tường minh từ claim danh sách dự án, rồi gửi kèm mỗi request; đoạn văn của dự án khác không bao giờ được trả về nên không thể lọt vào ngữ cảnh. Phân công đổi thì token mới mang danh sách mới, không phải index lại. Chỉ role của backend được gọi knowledge base để không ai bỏ qua filter.

**Vì sao các phương án còn lại sai:**

- **A:** cô lập mạnh nhưng phải vận hành 1.500 knowledge base và role, đúng điều đề loại trừ.
- **B:** implicit filtering để model suy ra filter **từ câu hỏi**; người dùng chỉ cần nhắc mã dự án khác là có thể lái filter. Nó giúp tăng độ liên quan, không phải cơ chế phân quyền.
- **D:** lúc model đọc chỉ dẫn thì văn bản trái phép đã nằm trong ngữ cảnh; prompt có thể bị thao túng, còn guardrail chỉ xét nội dung theo chủ đề, không biết quyền của từng người.

**Đọc thêm:** [Task 2.5 — 2.5 Dữ liệu và RAG](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#25-dữ-liệu-và-rag)

---

## Q mock03-q38
- domain: secure
- task: 2.5
- topic: security
- services: EventBridge, SageMaker, CodePipeline
- difficulty: medium
- time: 144
- skills: 2.5.s3
- concept: phê duyệt của con người qua SageMaker Model Registry
- refs: D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#33-các-cơ-chế-hitl-khác-trong-hệ-sinh-thái-bedrock
- source: practice-exams/mock-03-exam.md#Q38

An insurer retrains a claim-scoring model every week with Amazon SageMaker Pipelines and registers each version in SageMaker Model Registry. An existing AWS CodePipeline pipeline in the same account deploys a model version to production. A regulator now requires that a model risk officer approves every version before it reaches production. Data scientists and the training pipeline must not be able to approve a version themselves. An approval must start the deployment without another manual step, and the company must be able to show who approved each version. The insurer wants the LEAST operational overhead. Which solution meets these requirements?

- A. Register each version with the status `PendingManualApproval`. Use the `sagemaker:ModelApprovalStatus` condition key so that only the officer's role can set `Approved`, and start the deployment with an Amazon EventBridge rule.
- B. Register each version with the status `PendingManualApproval`. Run an AWS Step Functions workflow that checks an S3 bucket every hour for a signed approval form, sets the status to `Approved`, and starts the deployment.
- C. Add a condition step to the training pipeline that registers a version as `Approved` when its accuracy exceeds a threshold that the officer defined. Send the officer an email, and start the deployment with an Amazon EventBridge rule.
- D. Allow the training pipeline role to register each version as `Approved` so that the deployment starts immediately. Have the officer record a review in the SageMaker model card of each version within one business day.

**Answer:** A

**Explanation:** Đáp án A — Model Registry has a built-in approval status that emits an EventBridge event, IAM can restrict who sets Approved, and CloudTrail records the caller; polling for forms adds custom work, a metric threshold is not a human decision, and a review after deployment comes too late.

**Domain 2 · Task 2.5 · skill 2.5.3** (phê duyệt của con người qua SageMaker Model Registry)

**Vì sao đúng:** Model Registry có sẵn cổng phê duyệt: phiên bản mới ở trạng thái `PendingManualApproval` và chưa được deploy. Condition key **`sagemaker:ModelApprovalStatus`** trên `CreateModelPackage` và `UpdateModelPackage` bảo đảm chỉ role của model risk officer đặt được `Approved`, tạo tách biệt nhiệm vụ. Thay đổi trạng thái phát sự kiện EventBridge để khởi động CodePipeline, còn CloudTrail cho biết ai đã duyệt.

**Vì sao các phương án còn lại sai:**

- **B:** có con người duyệt nhưng phải tự xây quy trình kiểm tra biểu mẫu và polling hằng giờ, tốn vận hành hơn trong khi registry đã có sẵn chức năng.
- **C:** quyết định do ngưỡng chỉ số đưa ra; email chỉ là thông báo, không có người phê duyệt trước khi lên production.
- **D:** phiên bản đã chạy ở production trước khi được xem xét, và chính pipeline huấn luyện tự đặt `Approved`.

**Đọc thêm:** [Task 2.5 — 3.3 Các cơ chế HITL khác trong hệ sinh thái Bedrock](D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#33-các-cơ-chế-hitl-khác-trong-hệ-sinh-thái-bedrock)

---

## Q mock03-q39
- domain: cost
- task: 3.1
- topic: cost
- services: ECS, Fargate
- tags: savings-plans
- difficulty: medium
- time: 144
- skills: 3.1.s2
- concept: chuyển Fargate sang Graviton có chọn lọc
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#21-graviton
- source: practice-exams/mock-03-exam.md#Q39

A software company runs 60 customer-facing services on Amazon ECS with AWS Fargate, all on the x86-64 architecture. The services are written in Java and Go, and their container images are built by one shared pipeline. Eight of the services include a sidecar container from a security vendor; the vendor ships only an x86-64 image and has no plans to support ARM. Load on the services is steady, and none of them can tolerate tasks being reclaimed at short notice. The company wants the LARGEST reduction in compute cost that needs no application redesign, and it accepts a one-year commitment after the change. Which solution should a solutions architect recommend?

- A. Set the CPU architecture to ARM64 in all 60 task definitions and let Fargate run the vendor sidecar image under x86-64 emulation next to the ARM application containers.
- B. Keep all 60 services on x86-64 and purchase one-year EC2 Instance Savings Plans in the Region, sized to the steady vCPU usage of the Fargate tasks.
- C. Build multi-architecture images, run the 52 compatible services on ARM64, keep the other eight on x86-64, and then buy a Compute Savings Plan for the new baseline.
- D. Build multi-architecture images for the 52 compatible services and run all 60 services on Fargate Spot capacity, with no commitment for the remaining usage.

**Answer:** C

**Explanation:** Đáp án C — ARM64 Fargate for compatible services plus a Compute Savings Plan sized after migration gives the largest saving; the x86-only sidecar keeps eight services on x86-64

**Domain 3 · Task 3.1 · skill 3.1.2** (chuyển Fargate sang Graviton có chọn lọc)

**Vì sao đúng:** Fargate ARM (Graviton) có đơn giá vCPU-giây và GB-giây thấp hơn khoảng 20% so với x86. Java và Go thường chỉ cần build lại image multi-arch, nên 52 service chuyển được mà không phải thiết kế lại. `cpuArchitecture` là thuộc tính của **cả task definition** (`X86_64` hoặc `ARM64`), vì vậy service nào có sidecar chỉ hỗ trợ x86 phải giữ nguyên x86-64. Compute Savings Plan áp cho Fargate bất kể kiến trúc CPU, và mua **sau khi** chuyển thì mức cam kết khớp với baseline mới, thấp hơn.

**Vì sao các phương án còn lại sai:**
- **A** — Mọi container trong một task chạy cùng một kiến trúc CPU khai báo ở task definition; Fargate không cung cấp lớp giả lập x86-64 cho image sidecar, nên tám service đó sẽ không khởi động được.
- **B** — EC2 Instance Savings Plans chỉ áp cho EC2, không áp cho Fargate. Khoản cam kết sẽ bị lãng phí hoàn toàn và đơn giá Fargate không đổi.
- **D** — Fargate Spot có thể thu hồi task với cảnh báo ngắn (khoảng 2 phút), trong khi đề nói rõ không service nào chịu được việc này.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 2.1 Graviton](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#21-graviton)

---

## Q mock03-q40
- domain: cost
- task: 3.1
- topic: cost
- services: EC2 Auto Scaling, S3, SageMaker
- tags: streaming-ingestion
- difficulty: medium
- time: 144
- skills: 3.1.s4
- concept: SageMaker AI multi-model endpoint cho nhiều model ít dùng
- refs: D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai
- source: practice-exams/mock-03-exam.md#Q40

A quality-inspection company trains a separate image-classification model for each of its 240 customers. All models use the same PyTorch version and the same serving container, and each needs a GPU to answer within one second. Today every model has its own Amazon SageMaker AI real-time endpoint on one GPU instance. About 15 models receive steady traffic, while the others receive only a few requests per hour, and average GPU utilization is below 4%. Customer applications call the endpoints synchronously and cannot be changed to an asynchronous pattern, but customers accept a few extra seconds on the first request to a rarely used model. The models must be updated independently of each other. Which change reduces cost the MOST while meeting these requirements?

- A. Host the models on a GPU-backed multi-model endpoint with auto scaling, store each model artifact in Amazon S3, and name the target model in every request.
- B. Move each model to its own SageMaker Serverless Inference endpoint so that the company pays only while a request for that customer is being processed.
- C. Convert each endpoint to asynchronous inference with a minimum of zero instances so that the GPU instances of inactive customers are removed.
- D. Keep one endpoint per model, enable auto scaling with a minimum of one instance, and purchase a three-year SageMaker AI Savings Plan for that baseline.

**Answer:** A

**Explanation:** Đáp án A — A GPU-backed multi-model endpoint shares a small fleet across many same-framework models and tolerates occasional cold loads

**Domain 3 · Task 3.1 · skill 3.1.4** (SageMaker AI multi-model endpoint cho nhiều model ít dùng)

**Vì sao đúng:** **Multi-model endpoint (MME)** dành cho đúng tình huống này: rất nhiều model cùng framework, dùng chung một serving container, phần lớn ít được gọi. SageMaker AI nạp model từ S3 vào bộ nhớ GPU khi có request và giữ lại model hay dùng, nên một nhóm nhỏ instance GPU thay cho 240 instance gần như rỗi. Request vẫn đồng bộ (chỉ thêm `TargetModel`); đổi lại lần gọi đầu tới model ít dùng có độ trễ nạp model, điều đề đã chấp nhận. Mỗi model là một artifact riêng trên S3 nên cập nhật độc lập.

**Vì sao các phương án còn lại sai:**
- **B** — Serverless Inference không hỗ trợ GPU, nên không đạt yêu cầu trả lời trong một giây của các model này.
- **C** — Asynchronous inference trả kết quả qua S3 thay vì trả trực tiếp cho lời gọi, trong khi ứng dụng khách hàng chỉ gọi đồng bộ; scale từ 0 còn mất vài phút.
- **D** — Savings Plan chỉ giảm đơn giá. Công ty vẫn trả tiền cho ít nhất 240 instance GPU có mức sử dụng dưới 4%.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 4.3 SageMaker AI](D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai)

---

## Q mock03-q41
- domain: cost
- task: 3.2
- topic: cost
- services: S3, Route 53, CloudFront, ALB
- tags: route53-health-checks
- difficulty: hard
- time: 144
- skills: 3.2.s1
- concept: origin failover của CloudFront và giới hạn theo HTTP method
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#14-chọn-origin-và-failover
- source: practice-exams/mock-03-exam.md#Q41

A ticketing company serves its website through one Amazon CloudFront distribution. Static files come from an Amazon S3 bucket in us-east-1 and are already replicated to a bucket in us-west-2. The /api/* path goes to an Application Load Balancer (ALB) in us-east-1 and is mostly POST requests; an identical API stack with its own ALB is always running in us-west-2. If either us-east-1 origin fails, viewers must keep browsing static pages and placing orders without any manual step. The company must keep a single distribution and domain name for viewers, and it wants the LEAST additional cost. Which TWO actions should a solutions architect take? (Choose TWO.)

- A. Create an origin group that contains both ALBs, use it for the /api/* cache behavior, and allow POST in that behavior so that CloudFront retries failed orders on the second ALB.
- B. Create an origin group with the two S3 buckets, grant the distribution access to both, and set 500, 502, 503, and 504 as failover criteria for the static cache behavior.
- C. Create a second distribution that uses the us-west-2 origins, add the same domain name to both distributions, and use Route 53 failover records to choose between them.
- D. Use a custom origin domain name for /api/* that resolves through Route 53 failover records with health checks to the two ALBs, each with a certificate for that name.
- E. Enable CloudFront Origin Shield in us-west-2 for both origins so that viewers continue to receive responses from the central cache layer while us-east-1 is unavailable.

**Answer:** B, D

**Explanation:** Đáp án B, D — S3 origin group covers GET/HEAD failover; POST is not retried by origin groups, so the API origin name must fail over through Route 53

**Domain 3 · Task 3.2 · skill 3.2.1** (origin failover của CloudFront và giới hạn theo HTTP method)

**Vì sao đúng:**
- **B:** Origin group chuyển sang origin phụ khi origin chính trả mã lỗi đã chọn hoặc timeout. Nội dung tĩnh là GET/HEAD nên hợp với cơ chế này; dữ liệu đã được replicate sẵn, chỉ cần cấp quyền cho distribution đọc cả hai bucket.
- **D:** CloudFront chỉ failover trong origin group với **GET, HEAD, OPTIONS**. Với POST phải đổi đích ở tầng DNS: origin là một tên miền riêng có bản ghi failover và health check trỏ tới hai ALB. Cả hai ALB cần chứng chỉ khớp tên đó để kết nối HTTPS từ CloudFront thành công. Chi phí thêm chỉ là health check và truy vấn DNS.

**Vì sao các phương án còn lại sai:**
- **A** — CloudFront không failover sang origin phụ với POST, kể cả khi behavior cho phép method đó, nên đặt vé vẫn lỗi.
- **C** — Trái yêu cầu một distribution duy nhất. Hơn nữa một alternate domain name không gắn được đồng thời vào hai distribution.
- **E** — Origin Shield là lớp cache để giảm tải origin, không phải cơ chế failover; nó không xử lý được POST hay object chưa có trong cache.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 1.4 Chọn origin và failover](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#14-chọn-origin-và-failover)

---

## Q mock03-q42
- domain: cost
- task: 3.2
- topic: cost
- services: Aurora
- tags: aurora-global-database, multi-region
- difficulty: medium
- time: 144
- skills: 3.2.s3
- concept: Aurora Global Database dạng headless để giảm chi phí Region phụ
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#33-các-dịch-vụ-khác-cần-nhớ
- source: practice-exams/mock-03-exam.md#Q42

A logistics company runs an Amazon Aurora PostgreSQL global database. The primary cluster is in eu-west-1, and the secondary cluster in eu-central-1 has two db.r7g.4xlarge reader instances that no application uses. The secondary Region exists only for disaster recovery, and the compute cost of these readers is now under review. The business requires a recovery point objective of one minute and a recovery time objective of 90 minutes for the loss of eu-west-1. A test showed that a new Aurora instance in eu-central-1 becomes available in about 15 minutes. Which change provides the LOWEST ongoing cost while meeting the objectives?

- A. Remove the secondary cluster from the global database, delete it, and use AWS Backup to copy a snapshot of the primary cluster to eu-central-1 every hour.
- B. Stop the secondary cluster by using the Aurora stop feature, and create a schedule that starts it for one hour every day so that the replicated storage can catch up.
- C. Replace the two reader instances with one db.r7g.large reader instance, and scale that instance up to db.r7g.4xlarge as the first step of the recovery runbook.
- D. Delete both reader instances but keep the secondary cluster in the global database, and add failover and instance creation steps to the recovery runbook.

**Answer:** D

**Explanation:** Đáp án D — A headless secondary cluster keeps storage replicating without compute charges; creating instances during recovery fits the 90-minute RTO

**Domain 3 · Task 3.2 · skill 3.2.3** (Aurora Global Database dạng headless để giảm chi phí Region phụ)

**Vì sao đúng:** Aurora tách compute khỏi storage. Cluster phụ **không có DB instance (headless)** vẫn được đồng bộ ở tầng storage, nên RPO vẫn tính bằng giây, còn công ty chỉ trả tiền storage và phần sao chép. Khi mất eu-west-1, runbook thực hiện managed failover sang cluster headless (Aurora PostgreSQL cho phép làm điều này) rồi tạo DB instance để nhận kết nối. Khoảng 15 phút tạo instance nằm gọn trong RTO 90 phút.

**Vì sao các phương án còn lại sai:**
- **A** — Snapshot mỗi giờ cho RPO tới khoảng một giờ hoặc hơn, vi phạm yêu cầu một phút.
- **B** — Aurora không cho stop một cluster khi global database còn cluster khác. Ngay cả nếu làm được, đồng bộ mỗi ngày một lần cũng phá RPO một phút.
- **C** — Đạt RPO và RTO nhưng vẫn trả tiền một instance chạy 24/7 mà không ai dùng, nên không phải chi phí thấp nhất.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 3.3 Các dịch vụ khác cần nhớ](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#33-các-dịch-vụ-khác-cần-nhớ)

---

## Q mock03-q43
- domain: cost
- task: 3.2
- topic: cost
- services: S3, VPC Endpoint, SageMaker, NAT Gateway
- tags: subnets, s3-replication
- difficulty: medium
- time: 144
- skills: 3.2.s5
- concept: đưa dữ liệu huấn luyện về cùng Region với compute
- refs: D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#52-quy-tắc-giảm-chi-phí-truyền-dữ-liệu-cho-aiml
- source: practice-exams/mock-03-exam.md#Q43

A robotics company stores a 60 TB training dataset in an Amazon S3 bucket in us-east-1. The GPU capacity that the company reserved for Amazon SageMaker AI training is available only in us-west-2. About 12 training jobs run each month in private subnets there, and every job reads the full dataset through a NAT gateway. Only about 2% of the dataset changes in a month, and jobs can use data that is a few hours old. Inter-Region data transfer and NAT gateway data processing are now larger than the storage cost of the dataset. Which solution reduces the total cost the MOST?

- A. Create an S3 Multi-Region Access Point for the us-east-1 bucket, and point the training jobs to the access point so that they read over the AWS global network.
- B. Replicate the dataset once to a bucket in us-west-2, keep it updated with S3 replication, and read it from the training subnets through a gateway VPC endpoint.
- C. Change the input mode of the training jobs to fast file mode, so that the jobs stream objects from us-east-1 on demand instead of downloading them before training.
- D. Create an S3 interface VPC endpoint in us-east-1, and connect the training VPC to it by using inter-Region VPC peering so that the traffic bypasses the NAT gateway.

**Answer:** B

**Explanation:** Đáp án B — Replicating once moves 60 TB plus small changes across Regions instead of about 720 TB per month, and the gateway endpoint removes NAT processing

**Domain 3 · Task 3.2 · skill 3.2.5** (đưa dữ liệu huấn luyện về cùng Region với compute)

**Vì sao đúng:** Hiện mỗi tháng có khoảng 12 × 60 TB = 720 TB đi qua ranh giới Region **và** qua NAT gateway. Nhân bản một lần (object có sẵn dùng S3 Batch Replication, object mới dùng CRR) thì sau đợt đầu chỉ còn khoảng 1,2 TB/tháng dữ liệu thay đổi phải truyền liên Region. Job đọc bucket cùng Region không mất phí truyền dữ liệu, và gateway endpoint cho S3 không tính phí giờ hay phí theo GB. Chi phí thêm chỉ là lưu một bản sao 60 TB, nhỏ hơn nhiều so với phần tiết kiệm.

**Vì sao các phương án còn lại sai:**
- **A** — Multi-Region Access Point chỉ định tuyến tới các bucket đã gắn. Khi chỉ có một bucket ở us-east-1, dữ liệu vẫn đi liên Region và còn thêm phí định tuyến của access point.
- **C** — Fast file mode giúp job khởi động sớm hơn nhưng vẫn đọc toàn bộ dữ liệu từ us-east-1; nếu huấn luyện nhiều epoch thì lượng byte truyền có thể còn tăng.
- **D** — Bỏ được NAT gateway nhưng vẫn trả phí truyền liên Region cho 720 TB mỗi tháng, cộng phí xử lý dữ liệu của interface endpoint.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 5.2 Quy tắc giảm chi phí truyền dữ liệu cho AI/ML](D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#52-quy-tắc-giảm-chi-phí-truyền-dữ-liệu-cho-aiml)

---

## Q mock03-q44
- domain: cost
- task: 3.3
- topic: cost
- services: EC2 Auto Scaling, ECS, Fargate, Cost Explorer, EC2, EBS
- tags: tagging, launch-template
- difficulty: hard
- time: 144
- skills: 3.3.s1
- concept: truyền tag phân bổ chi phí tới tài nguyên con
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#12-thiết-kế-bộ-tag-chuẩn
- source: practice-exams/mock-03-exam.md#Q44

A company activated a Team cost allocation tag six months ago. Platform engineers put the tag on every Amazon EC2 Auto Scaling group and on every Amazon ECS service that runs on AWS Fargate. In AWS Cost Explorer, however, the EC2 instances, their Amazon EBS volumes, and the Fargate tasks still appear as untagged, and they make up 45% of the bill. All Auto Scaling groups use launch templates, and tasks and instances can be replaced gradually without downtime. The company wants usage to be attributed to teams from now on, without writing custom code. Which TWO actions should a solutions architect take? (Choose TWO.)

- A. Turn on propagation at launch for the Team tag on each Auto Scaling group, add volume tag specifications to the launch templates, and run an instance refresh.
- B. Attach a tag policy to the organization root that defines the Team key, its allowed values, and enforcement for the EC2 instance, volume, and ECS task resource types.
- C. Request a cost allocation tag backfill for the previous 12 months, so that Cost Explorer assigns the Team value of each parent resource to its untagged usage.
- D. Add the Team tag to the ECS clusters and to the Auto Scaling launch templates themselves, so that all resources started from them inherit the tag automatically.
- E. Set each ECS service to propagate tags from the service to its tasks, and force a new deployment so that the running tasks are replaced by tagged tasks.

**Answer:** A, E

**Explanation:** Đáp án A, E — Tags on parent resources reach instances, volumes, and tasks only with explicit propagation, launch template tag specifications, and new launches

**Domain 3 · Task 3.3 · skill 3.3.1** (truyền tag phân bổ chi phí tới tài nguyên con)

**Vì sao đúng:**
- **A:** Tag của Auto Scaling group chỉ xuống instance khi bật *propagate at launch*, và **không bao giờ** xuống EBS volume; volume phải được gắn tag bằng tag specification trong launch template. Auto Scaling group phải trỏ tới phiên bản launch template mới; instance refresh thay dần instance cũ để tag có hiệu lực.
- **E:** ECS chỉ gắn tag của service cho task khi `propagateTags` = `SERVICE`. Chỉ task khởi chạy sau khi đổi mới có tag, nên cần force new deployment. Chi phí Fargate tính theo task nên tag phải nằm trên task.

**Vì sao các phương án còn lại sai:**
- **B** — Tag policy chuẩn hoá key và giá trị (có thể chặn thao tác gắn tag sai), nhưng không tự thêm tag vào tài nguyên đang thiếu.
- **C** — Backfill chỉ áp trạng thái kích hoạt của tag key cho các tháng cũ. Usage của tài nguyên không có tag vẫn là untagged, và tag của tài nguyên cha không được suy ra cho tài nguyên con.
- **D** — Task không kế thừa tag của cluster. Tag gắn lên chính launch template cũng chỉ mô tả launch template, khác với tag specification dành cho instance và volume.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 1.2 Thiết kế bộ tag chuẩn](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#12-thiết-kế-bộ-tag-chuẩn)

---

## Q mock03-q45
- domain: cost
- task: 3.3
- topic: cost
- services: S3, Athena, Organizations
- difficulty: medium
- time: 144
- skills: 3.3.s2
- concept: Data Exports định dạng FOCUS cho báo cáo đa nhà cung cấp
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ
- source: practice-exams/mock-03-exam.md#Q45

A company runs workloads in 70 AWS accounts under AWS Organizations and also uses a second cloud provider. The second provider delivers daily billing files to an Amazon S3 bucket in the FinOps Open Cost and Usage Specification (FOCUS) format. Finance analysts want to use SQL to compare services, commitments, and effective cost across both providers with the same column names. The AWS data must cover all accounts at hourly granularity and must refresh automatically. The two-person FinOps team does not want to build or maintain any column-mapping logic. Which solution meets these requirements with the LEAST operational effort?

- A. Create a CUR 2.0 export with hourly granularity in the management account, and use a scheduled AWS Glue job to convert its columns to the FOCUS schema.
- B. Create an AWS Data Exports export of the FOCUS table with hourly granularity in the management account, and query both datasets in S3 with Amazon Athena.
- C. Create a scheduled AWS Lambda function that calls the Cost Explorer API for every account each day and writes the results to S3 as FOCUS-formatted files.
- D. Create a legacy Cost and Usage Report in each member account that delivers to one shared S3 bucket, and define an Athena view that renames the columns.

**Answer:** B

**Explanation:** Đáp án B — Data Exports natively produces a FOCUS table for the whole organization, so no mapping logic is needed

**Domain 3 · Task 3.3 · skill 3.3.2** (Data Exports định dạng FOCUS cho báo cáo đa nhà cung cấp)

**Vì sao đúng:** AWS Data Exports có sẵn bảng **FOCUS with AWS columns**, hỗ trợ độ chi tiết hourly/daily/monthly và giao file vào S3. Khi tạo từ **management account**, dữ liệu gồm mọi account trong tổ chức và được làm mới tự động. Hai bộ dữ liệu cùng chuẩn FOCUS nên Athena truy vấn được ngay với cùng tên cột, không cần viết phần ánh xạ.

**Vì sao các phương án còn lại sai:**
- **A** — CUR 2.0 có đủ độ chi tiết nhưng dùng schema riêng của AWS. Job Glue chuyển đổi chính là phần logic ánh xạ mà đội FinOps không muốn xây và bảo trì.
- **C** — Phải tự viết code và ánh xạ cột, trả phí theo mỗi request API, và Cost Explorer không cho độ chi tiết ở mức line item như Data Exports.
- **D** — Vẫn phải tự ánh xạ cột bằng view, lại phải tạo và quản lý report ở 70 account thay vì một export từ management account.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 2.1 Chọn công cụ](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ)

---

## Q mock03-q46
- domain: cost
- task: 3.3
- topic: cost
- services: AWS Budgets, Management Console
- tags: savings-plans
- difficulty: hard
- time: 144
- skills: 3.3.s5
- concept: giám sát utilization, coverage và ngày hết hạn của Savings Plans
- refs: D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets
- source: practice-exams/mock-03-exam.md#Q46

A company covers its compute usage with several Compute Savings Plans that were purchased in the management account and are shared across 90 member accounts. Last quarter a migration left part of the commitment unused for five weeks before anyone noticed. In another month, two plans expired without warning, and a new product ran entirely on On-Demand prices. The FinOps team wants to be notified (1) within about a day when purchased commitment is being wasted, (2) when too little eligible usage is covered by the plans, and (3) at least 30 days before any plan ends. The team wants to use only built-in billing features. Which THREE actions should a solutions architect take? (Choose THREE.)

- A. Create a daily Savings Plans utilization budget in AWS Budgets that sends a notification when utilization falls below the chosen threshold.
- B. Create a monthly cost budget for each member account that sends a notification when forecasted cost exceeds the amount of the previous month.
- C. Turn on Savings Plans alert subscriptions in the Billing and Cost Management console, and select the 60-day and 30-day expiration notices.
- D. Create a Savings Plans coverage budget in AWS Budgets that sends a notification when the covered share of eligible usage falls below a target.
- E. Create an AWS Cost Anomaly Detection monitor for AWS services, and set an alert threshold that is equal to the hourly Savings Plans commitment.

**Answer:** A, C, D

**Explanation:** Đáp án A, C, D — Utilization budget detects wasted commitment, coverage budget detects uncovered usage, and alert subscriptions warn before expiration

**Domain 3 · Task 3.3 · skill 3.3.5** (giám sát utilization, coverage và ngày hết hạn của Savings Plans)

**Vì sao đúng:**
- **A:** **Utilization** đo phần cam kết đã mua thực sự được dùng. Budget chu kỳ ngày báo khi cam kết bị bỏ phí, đáp ứng yêu cầu (1).
- **D:** **Coverage** đo tỉ lệ usage hợp lệ được Savings Plans phủ. Sản phẩm mới chạy hoàn toàn On-Demand kéo coverage xuống, đáp ứng yêu cầu (2).
- **C:** Alert subscription của Savings Plans gửi email trước ngày hết hạn 1, 7, 30 hoặc 60 ngày, đáp ứng yêu cầu (3).

**Vì sao các phương án còn lại sai:**
- **B** — Cost budget theo dõi tổng chi tiêu, không cho biết cam kết bị lãng phí hay usage chưa được phủ. Chi phí có thể nằm trong ngân sách mà cam kết vẫn bị bỏ phí.
- **E** — Cost Anomaly Detection tìm mức chi tiêu lệch khỏi mẫu thông thường; nó không đo utilization, coverage hay ngày hết hạn. Đặt ngưỡng bằng mức cam kết theo giờ không có ý nghĩa ở đây.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 5.1 AWS Budgets](D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets)

---

## Q mock03-q47
- domain: cost
- task: 3.4
- topic: cost
- services: EFS
- tags: s3-storage-classes, s3-lifecycle
- difficulty: medium
- time: 144
- skills: 3.4.s1
- concept: EFS lifecycle, lớp Archive và chế độ throughput
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#14-efs-lifecycle-theo-docs
- source: practice-exams/mock-03-exam.md#Q47

An engineering company keeps 90 TB of simulation projects on a Regional Amazon EFS file system in the Standard storage class. The file system uses Provisioned throughput set to its short daily peak, and average throughput is about 3% of that peak. Applications on Linux servers in three Availability Zones edit files in place and depend on POSIX file locking. Files are rarely opened again two weeks after they are created, but a few old projects are read about once a year, and a delay of tens of milliseconds is acceptable then. Reading an old project must not move its files back to the Standard class. Which solution is the MOST cost-effective?

- A. Keep Provisioned throughput, and add lifecycle policies that move files to Infrequent Access after 14 days and to the Archive storage class after 90 days.
- B. Copy the data to an EFS One Zone file system with Elastic throughput, and add a lifecycle policy that moves files to Infrequent Access after 14 days.
- C. Move the data to Amazon S3 Intelligent-Tiering, and mount the bucket on the servers with Mountpoint for Amazon S3 so that the applications keep a file interface.
- D. Change to Elastic throughput, add lifecycle policies for Infrequent Access after 14 days and Archive after 90 days, and leave the transition into Standard off.

**Answer:** D

**Explanation:** Đáp án D — EFS Archive requires Elastic throughput, which also suits a 3% average-to-peak ratio; leaving transition into Standard off keeps old files cold

**Domain 3 · Task 3.4 · skill 3.4.1** (EFS lifecycle, lớp Archive và chế độ throughput)

**Vì sao đúng:** Lớp **EFS Archive** chỉ dùng được trên file system có **Elastic throughput**, và đây cũng là chế độ AWS khuyến nghị khi tỉ lệ trung bình/đỉnh từ 5% trở xuống, vì trả theo dữ liệu đọc ghi thay cho mức cấp phát cố định. Lifecycle chuyển file sang IA sau 14 ngày rồi Archive sau 90 ngày; cả hai lớp đọc được ngay với độ trễ vài chục mili giây. Không bật *Transition into Standard* thì file cũ vẫn nằm ở lớp lạnh sau khi được đọc.

**Vì sao các phương án còn lại sai:**
- **A** — Không cấu hình được: EFS Archive không hỗ trợ Provisioned throughput. Ngoài ra công ty vẫn trả tiền cho throughput cấp phát theo đỉnh dù chỉ dùng trung bình 3%.
- **B** — One Zone lưu dữ liệu trong một AZ nên giảm khả năng chịu lỗi của hệ thống đang phục vụ ba AZ. Phương án này cũng bỏ qua lớp Archive, dù đó là lớp rẻ hơn cho file mỗi năm chỉ đọc một lần.
- **C** — Mountpoint for Amazon S3 không triển khai đầy đủ POSIX (không có khoá file, không sửa tại chỗ như file system thông thường), nên ứng dụng sẽ hỏng.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 1.4 EFS lifecycle (theo docs)](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#14-efs-lifecycle-theo-docs)

---

## Q mock03-q48
- domain: cost
- task: 3.4
- topic: cost
- services: RDS
- tags: multi-az, deployment-strategies
- difficulty: medium
- time: 144
- skills: 3.4.s3
- concept: RDS Extended Support và reserved DB instances
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora
- source: practice-exams/mock-03-exam.md#Q48

A company runs 35 Multi-AZ Amazon RDS for PostgreSQL 13 instances on the db.r6g instance family. Reserved DB instances with 14 months left cover the whole fleet. In March 2026 the database bill rose sharply because PostgreSQL 13 reached its RDS end of standard support, and an additional per-vCPU charge now applies to the primary and the standby of every instance. The applications have been tested successfully against PostgreSQL 17. Each database can be offline for only a few minutes, and connection strings must not change. The company wants to stop the new charge and keep the benefit of its reservations. Which solution should a solutions architect recommend?

- A. Create an RDS blue/green deployment for each instance with PostgreSQL 17 and the same instance class, validate the green environment, and switch over.
- B. Purchase a Database Savings Plan for the hourly amount of the new charge, and apply it to the fleet together with the existing reserved DB instances.
- C. Change the engine lifecycle support setting of every instance to disabled, which ends the charge and leaves the instances on their current engine version.
- D. Restore a snapshot of each database to a new Aurora PostgreSQL Serverless v2 cluster, and update the applications to use the endpoints of the new clusters.

**Answer:** A

**Explanation:** Đáp án A — Upgrading to a version in standard support ends Extended Support charges; blue/green keeps endpoints and downtime short, same class keeps RIs useful

**Domain 3 · Task 3.4 · skill 3.4.3** (RDS Extended Support và reserved DB instances)

**Vì sao đúng:** Khoản phí mới là **RDS Extended Support**, chỉ dừng khi nâng lên major version còn hỗ trợ chuẩn (hoặc xoá database). Blue/green deployment tạo môi trường green đồng bộ với production, cho phép kiểm thử PostgreSQL 17 trước, rồi switchover thường dưới một phút và **giữ nguyên endpoint**. Engine vẫn là PostgreSQL và instance class không đổi nên reserved DB instances vẫn khớp trong 14 tháng còn lại.

**Vì sao các phương án còn lại sai:**
- **B** — Cam kết thêm không làm phí Extended Support chấm dứt; database vẫn chạy phiên bản hết hỗ trợ chuẩn. Database Savings Plans cũng không dùng chồng với RDS reserved instances cho cùng một workload.
- **C** — Khi tắt đăng ký Extended Support trên instance đã quá hạn hỗ trợ chuẩn, RDS tự nâng lên major version mới hơn và có thể bắt đầu ngay. Instance không được giữ nguyên phiên bản như phương án này mô tả.
- **D** — Đổi endpoint, mất dữ liệu ghi sau thời điểm snapshot nếu không dừng ứng dụng lâu, và bỏ phí reserved DB instances của RDS for PostgreSQL vì chúng không áp cho Aurora.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 3.2 RDS và Aurora](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora)

---

## Q mock03-q49
- domain: cost
- task: 3.4
- topic: cost
- services: VPC Flow Logs, S3, Athena, VPC, CloudWatch, GuardDuty
- tags: columnar-formats
- difficulty: medium
- time: 144
- skills: 3.4.s5
- concept: gửi VPC Flow Logs sang S3 thay cho CloudWatch Logs
- refs: D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention
- source: practice-exams/mock-03-exam.md#Q49

A company publishes VPC Flow Logs from 180 VPCs to Amazon CloudWatch Logs, about 40 TB each month, with one year of retention. No metric filters, subscription filters, or alarms use these log groups. Incident investigators query the data about once a month and need both accepted and rejected traffic from any point in the last 12 months. They write SQL and accept query times of a few minutes. Amazon GuardDuty is enabled in all accounts. Ingestion and storage of the flow logs are now the largest part of the CloudWatch bill. Which solution meets the investigators' needs at the LOWEST cost?

- A. Keep the current flow logs, reduce the retention of the log groups to 14 days, and export the older data every day to Amazon S3 for queries with Amazon Athena.
- B. Replace the flow logs with new ones that record only rejected traffic, publish them to Amazon S3, and use Amazon Athena to query the smaller data volume.
- C. Create new flow logs that publish all traffic to Amazon S3 in Parquet format with hourly partitions, query them with Amazon Athena, and delete the old flow logs.
- D. Delete the flow logs in all of the accounts, and use the independent flow log stream that GuardDuty analyzes as the source of data for the investigators.

**Answer:** C

**Explanation:** Đáp án C — Publishing directly to S3 in Parquet avoids CloudWatch Logs ingestion and storage while keeping one year of accepted and rejected records for Athena

**Domain 3 · Task 3.4 · skill 3.4.5** (gửi VPC Flow Logs sang S3 thay cho CloudWatch Logs)

**Vì sao đúng:** Dữ liệu chỉ dùng để điều tra thỉnh thoảng, không có tính năng nào cần CloudWatch Logs. Flow Logs gửi **thẳng sang S3** nên bỏ được phí ingestion và lưu trữ của CloudWatch Logs; Parquet cùng phân vùng theo giờ làm Athena quét ít dữ liệu hơn. Flow log không sửa được cấu hình sau khi tạo, nên phải **tạo flow log mới rồi xoá cái cũ**. Dữ liệu đã có trong log group cũ không mất khi xoá flow log, nên vẫn tra cứu được tới lúc hết retention. Lifecycle của S3 có thể xoá dữ liệu mới sau 12 tháng.

**Vì sao các phương án còn lại sai:**
- **A** — Toàn bộ 40 TB mỗi tháng vẫn đi qua CloudWatch Logs nên phí ingestion, khoản lớn nhất, còn nguyên. Giảm retention chỉ cắt được phần lưu trữ.
- **B** — Rẻ hơn nhưng thiếu bản ghi accepted, trong khi điều tra viên cần cả hai loại lưu lượng.
- **D** — GuardDuty đọc một luồng flow log riêng để phát hiện mối đe doạ nhưng không cho khách hàng truy cập hay truy vấn luồng đó. Xoá flow log là mất dữ liệu điều tra.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 5.3 Giảm ingestion và retention](D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention)

---

## Q mock03-q50
- domain: resilient
- task: 4.1
- topic: migration
- services: Direct Connect
- difficulty: medium
- time: 144
- skills: 4.1.s1
- concept: xếp wave theo dependency và độ trễ
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#15-từ-dependency-đến-wave
- source: practice-exams/mock-03-exam.md#Q50

A retailer plans to move five systems from its data center to AWS over a Direct Connect connection with a round-trip time of 24 ms. Discovery shows that order management and warehouse control share one Oracle database, and each of their transactions makes about 1,200 sequential database calls. Billing reads the same database once per night in a batch that has several hours of slack. An HR intranet has no dependencies other than the on-premises Active Directory and DNS, which all systems use. The migration team has no AWS experience yet, and no changes to order management or warehouse control are allowed from October 15 to January 5. It is now April. Which wave plan carries the LEAST risk?

- A. Move the shared Oracle database first because three systems depend on it, move order management and warehouse control one month later, and finish with billing and HR.
- B. Extend directory and DNS services to AWS, move HR as the first wave, move order management, warehouse control, and the database together by September, and then move billing.
- C. Move the order management and warehouse application servers first because they have the highest business value, and move the database with billing after January 5.
- D. Move HR first, extend directory and DNS services to AWS second, move billing together with the database in July, and move the other two systems together in September.

**Answer:** B

**Explanation:** Đáp án B — Shared services first, a low-risk pilot second, and the chatty systems with their database in one wave before the freeze; nightly billing tolerates latency

**Domain 4 · Task 4.1 · skill 4.1.1** (xếp wave theo dependency và độ trễ)

**Vì sao đúng:** Tính độ trễ: 1.200 lời gọi tuần tự × 24 ms ≈ **29 giây** mỗi giao dịch nếu ứng dụng và database nằm ở hai phía của Direct Connect. Vì vậy order management, warehouse control và Oracle phải đi **cùng một wave**, và xong trước ngày 15/10. Billing chỉ đọc theo lô ban đêm, còn dư vài giờ, nên chạy qua đường truyền một thời gian được. Dịch vụ dùng chung (AD, DNS) phải có mặt trên AWS trước, và HR ít phụ thuộc là wave đầu phù hợp để đội mới học quy trình.

**Vì sao các phương án còn lại sai:**
- **A** — Trong một tháng, hai hệ thống lõi vẫn ở tại chỗ và gọi database trên AWS, mỗi giao dịch chậm thêm khoảng 29 giây. Wave đầu cũng là thành phần rủi ro nhất trong khi đội chưa có kinh nghiệm.
- **C** — Tách ứng dụng khỏi database suốt nhiều tháng, đúng vào mùa cao điểm, nên gặp vấn đề độ trễ như trên. Đội còn bắt đầu bằng hệ thống quan trọng nhất.
- **D** — Chuyển HR trước khi AD và DNS được mở rộng sang AWS, và chuyển database vào tháng 7 trong khi order management và warehouse control tới tháng 9 mới đi.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 1.5 Từ dependency đến wave](D4-resilience-migration/4.1-chien-luoc-migration.md#15-từ-dependency-đến-wave)

---

## Q mock03-q51
- domain: resilient
- task: 4.1
- topic: migration
- services: MemoryDB, EC2
- tags: redis-vs-memcached, aurora-endpoints
- difficulty: medium
- time: 144
- skills: 4.1.s4
- concept: thay Redis tự quản bằng MemoryDB khi Redis là nguồn dữ liệu chính
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414
- source: practice-exams/mock-03-exam.md#Q51

A travel company runs a self-managed Redis OSS 7 cluster on Amazon EC2 instances in three Availability Zones. The cluster is not a cache: it is the only store for live seat reservations, and applications use sorted sets and transactions through a client library that supports cluster mode. During the last primary node failure, four seconds of writes that had already been acknowledged were lost. The company wants acknowledged writes to survive the loss of an Availability Zone, reads in microseconds, and single-digit millisecond writes. It also wants to stop patching servers and to keep the application code unchanged apart from the connection settings. Which solution should a solutions architect recommend?

- A. Create an Amazon ElastiCache for Redis OSS cluster with asynchronous replicas in three Availability Zones, automatic failover, and daily snapshots.
- B. Create an Amazon DynamoDB table with a DynamoDB Accelerator (DAX) cluster in three Availability Zones, and store each reservation as an item.
- C. Run the Redis cluster as an Amazon ECS service on AWS Fargate with an append-only file on Amazon EFS and one task in each Availability Zone.
- D. Create an Amazon MemoryDB cluster with replicas in other Availability Zones, load the existing data, and point the client library to the cluster endpoint.

**Answer:** D

**Explanation:** Đáp án D — MemoryDB keeps the Redis API and commits writes to a Multi-AZ transactional log, so acknowledged writes survive node or AZ loss

**Domain 4 · Task 4.1 · skill 4.1.4** (thay Redis tự quản bằng MemoryDB khi Redis là nguồn dữ liệu chính)

**Vì sao đúng:** Redis ở đây là **nguồn dữ liệu chính**, không phải cache. **MemoryDB** tương thích API của Redis OSS và Valkey, đọc ở mức micro giây, ghi ở mức vài mili giây, và lưu dữ liệu bền vững trên nhiều AZ bằng **Multi-AZ transactional log**, nhờ đó failover không làm mất ghi đã được xác nhận. Đây là dịch vụ managed nên không phải vá server; client đã hỗ trợ cluster mode nên chỉ đổi cấu hình kết nối.

**Vì sao các phương án còn lại sai:**
- **A** — Với replica bất đồng bộ, failover vẫn có thể mất một lượng nhỏ ghi đã xác nhận do độ trễ sao chép, đúng sự cố công ty vừa gặp. Snapshot hằng ngày không bù được khoảng đó.
- **B** — DynamoDB bền vững nhưng dùng API khác hẳn: phải viết lại phần sorted set và transaction của Redis, trái yêu cầu giữ nguyên code.
- **C** — Công ty vẫn phải tự vận hành Redis (cấu hình cluster, failover, nâng phiên bản). Sao chép giữa các node vẫn bất đồng bộ nên chưa giải quyết được việc mất ghi.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 4. Replatform với dịch vụ managed (skill 4.1.4)](D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414)

---

## Q mock03-q52
- domain: resilient
- task: 4.1
- topic: migration
- services: Aurora, EventBridge
- tags: event-driven, decoupling
- difficulty: hard
- time: 144
- skills: 4.1.s5
- concept: transactional outbox và consumer idempotent khi tách microservice
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#53-các-mẫu-hỗ-trợ
- source: practice-exams/mock-03-exam.md#Q52

A company extracted an order service from its monolith. The service stores orders in its own Amazon Aurora PostgreSQL database and then publishes an OrderPlaced event to an Amazon EventBridge event bus, where the shipping and loyalty services consume it. When a container is stopped between the database commit and the publish call, the event is lost and the order never ships. A developer added retries around the publish call, and some orders were then shipped twice. The company must not lose events, must never publish an event for an order that was rolled back, and must apply every order exactly once in each consumer. The services must stay loosely coupled. Which TWO actions meet these requirements? (Choose TWO.)

- A. Publish the event before the database transaction starts, and publish a compensating event to the event bus whenever the transaction is rolled back.
- B. Write the event to an outbox table in the same database transaction as the order, and have a relay process publish pending rows and mark them as sent.
- C. Use a two-phase commit that spans the Aurora transaction and the EventBridge call, so that the order and the event are committed or rolled back together.
- D. Replace the event bus with an Amazon SQS FIFO queue, and send the message right after the commit so that deduplication removes any repeated orders.
- E. Make each consumer record the unique event ID in the same local transaction as its business change, and skip any event whose ID is already recorded.

**Answer:** B, E

**Explanation:** Đáp án B, E — The outbox makes the order and event atomic with at-least-once relay; consumers deduplicate by event ID to get exactly-once effect

**Domain 4 · Task 4.1 · skill 4.1.5** (transactional outbox và consumer idempotent khi tách microservice)

**Vì sao đúng:**
- **B:** Lỗi gốc là **dual write**: ghi database và phát sự kiện là hai thao tác rời nhau. Với transactional outbox, đơn hàng và sự kiện nằm trong **cùng một transaction**, nên đơn bị rollback thì không có sự kiện, đơn đã commit thì sự kiện chắc chắn còn trong bảng để relay gửi (hoặc gửi lại) sau.
- **E:** Relay có thể gửi trùng nếu dừng ngay sau khi publish mà chưa kịp đánh dấu, và EventBridge cũng giao sự kiện theo kiểu at-least-once. Consumer **idempotent** ghi event ID cùng transaction nghiệp vụ nên mỗi đơn chỉ có tác dụng một lần.

**Vì sao các phương án còn lại sai:**
- **A** — Sự kiện được phát cho đơn có thể bị rollback, vi phạm yêu cầu. Nếu container dừng trước khi phát sự kiện bù thì hàng vẫn được giao cho đơn không tồn tại.
- **C** — EventBridge không tham gia two-phase commit (XA) với Aurora, nên không thể có transaction chung cho cả hai.
- **D** — Vẫn là dual write: container dừng giữa commit và lệnh gửi thì tin nhắn mất. Deduplication của FIFO cũng chỉ có hiệu lực trong 5 phút, và một hàng đợi không phát cho hai consumer độc lập như event bus.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 5.3 Các mẫu hỗ trợ](D4-resilience-migration/4.1-chien-luoc-migration.md#53-các-mẫu-hỗ-trợ)

---

## Q mock03-q53
- domain: resilient
- task: 4.1
- topic: migration
- services: Aurora, DMS, Direct Connect
- difficulty: medium
- time: 144
- skills: 4.1.s6
- concept: hiện đại hoá SQL Server bằng Babelfish for Aurora PostgreSQL
- refs: D4-resilience-migration/4.1-chien-luoc-migration.md#64-database-legacy
- source: practice-exams/mock-03-exam.md#Q53

A distributor runs a 900 GB Microsoft SQL Server database on premises for a .NET order application. The application contains hundreds of T-SQL stored procedures and connects through the standard SQL Server driver. License renewal is due in seven months, and management wants to stop paying for commercial database licenses. A Babelfish Compass assessment reports that 97% of the T-SQL is supported and lists the remaining objects. Only two developers know the code, so changes to the application and to the stored procedures must be kept to a minimum. The data center has a 1 Gbps AWS Direct Connect connection, and a 24-hour cutover window is available on a weekend. Which solution should a solutions architect recommend?

- A. Migrate to Amazon RDS for SQL Server with the License Included model, restore a native backup during the cutover window, and update the connection string.
- B. Convert the schema with AWS DMS Schema Conversion to Amazon Aurora MySQL, and rewrite the stored procedures and the data access layer for the new engine.
- C. Create an Aurora PostgreSQL cluster with Babelfish turned on, fix the listed objects, load the data with AWS DMS, and point the application to the TDS endpoint.
- D. Migrate to Amazon RDS Custom for SQL Server, bring the existing licenses to AWS, and move to an open-source engine in a later phase after the renewal date.

**Answer:** C

**Explanation:** Đáp án C — Babelfish lets Aurora PostgreSQL accept TDS and T-SQL, removing SQL Server licenses with few code changes; the window allows a DMS full load

**Domain 4 · Task 4.1 · skill 4.1.6** (hiện đại hoá SQL Server bằng Babelfish for Aurora PostgreSQL)

**Vì sao đúng:** **Babelfish for Aurora PostgreSQL** hiểu giao thức TDS và T-SQL, nên ứng dụng giữ nguyên driver SQL Server và phần lớn stored procedure, chỉ đổi điểm kết nối sang cổng TDS (mặc định 1433). Aurora PostgreSQL không cần giấy phép SQL Server. Kết quả Compass 97% cho thấy phần phải sửa nhỏ và đã có danh sách. Schema được tạo trước; nạp 900 GB qua đường 1 Gbps mất khoảng vài giờ, nằm trong cửa sổ 24 giờ.

**Vì sao các phương án còn lại sai:**
- **A** — Ít thay đổi nhất nhưng vẫn trả tiền giấy phép SQL Server, vì License Included gộp phí đó vào giá giờ của instance.
- **B** — Thoát được giấy phép nhưng phải viết lại hàng trăm stored procedure và tầng truy cập dữ liệu, quá sức hai lập trình viên trong bảy tháng.
- **D** — Vẫn cần giấy phép SQL Server (bring your own license) nên phải gia hạn, chỉ hoãn vấn đề sang giai đoạn sau.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 6.4 Database legacy](D4-resilience-migration/4.1-chien-luoc-migration.md#64-database-legacy)

---

## Q mock03-q54
- domain: resilient
- task: 4.2
- topic: resilience
- services: Elastic Disaster Recovery, Direct Connect, VPC
- difficulty: medium
- time: 144
- skills: 4.2.s2
- concept: failback từ AWS về data center bằng DRS Failback Client
- refs: D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi
- source: practice-exams/mock-03-exam.md#Q54

A manufacturer protected 25 on-premises x86-64 servers with AWS Elastic Disaster Recovery. A flood destroyed the data center hardware, and the workloads have run for five weeks on recovery instances in AWS. The data center is now rebuilt with new, empty servers that have the same number of volumes and the same volume sizes, and an AWS Direct Connect connection links it to the VPC. The company must return the workloads to the data center with all data that was written in AWS. Each server holds up to 4 TB, and downtime per application must stay under one hour. After the move, the new servers must be protected again. Which approach meets these requirements?

- A. Boot each new server from the Elastic Disaster Recovery Failback Client, replicate until the instances are ready, stop the applications, complete the failback, and then install the replication agent.
- B. Start reversed replication for each recovery instance in the Elastic Disaster Recovery console, select the data center as the target, and launch the servers when the replication status is healthy.
- C. Install the AWS Transform MGN replication agent on the recovery instances, define the data center as the migration target, and perform a cutover of each application after a successful test launch.
- D. Stop the applications at the start of a weekend, export each recovery instance as a virtual machine image to Amazon S3, download the images over Direct Connect, and start them in the data center.

**Answer:** A

**Explanation:** Đáp án A — On-premises failback uses the Failback Client, which replicates while the recovery instances keep running, so downtime is limited to the final step

**Domain 4 · Task 4.2 · skill 4.2.2** (failback từ AWS về data center bằng DRS Failback Client)

**Vì sao đúng:** Failback về môi trường **tại chỗ** dùng **Failback Client**: boot ISO trên server đích, server ghép cặp với recovery instance và nhận dữ liệu qua TCP 1500 (ở đây đi qua Direct Connect). Recovery instance vẫn phục vụ người dùng trong lúc sao chép, nên thời gian dừng chỉ gồm bước cuối khi trạng thái đã *Ready*. Vì là server mới, không phải server nguồn gốc, client đồng bộ toàn bộ dữ liệu và cần cài lại replication agent để bảo vệ chúng.

**Vì sao các phương án còn lại sai:**
- **B** — Reversed replication trong console dành cho failback giữa các môi trường AWS (cross-Region, cross-AZ, cross-account), không chọn được data center làm đích.
- **C** — MGN di chuyển server **vào** AWS; đích là Region, Local Zone hoặc Outposts, không phải server của khách hàng trong data center.
- **D** — Ứng dụng phải dừng suốt thời gian export, tải và nhập image. Với tới 4 TB mỗi server thì vượt xa giới hạn một giờ.

**Đọc thêm:** [4.2-disaster-recovery.md — 2.3 Chỉ số và đặc tính (cho đề thi)](D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi)

---

## Q mock03-q55
- domain: resilient
- task: 4.2
- topic: resilience
- services: Systems Manager
- difficulty: medium
- time: 144
- skills: 4.2.s3
- concept: đặt runbook phục hồi ở Region dự phòng
- refs: D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác
- source: practice-exams/mock-03-exam.md#Q55

A company automated its Regional recovery with AWS Systems Manager Automation runbooks that promote databases and scale services in us-west-2 across three AWS accounts. The runbooks and the parameters that they read are stored in us-east-1, where the workload normally runs. During an exercise that simulated the loss of us-east-1, operators could not start any runbook, and the recovery took four hours instead of 30 minutes. The company wants operators to be able to start the same procedure within five minutes of declaring a disaster, without any dependency on us-east-1. Runbook changes must reach every place where the runbooks are used. Which solution meets these requirements?

- A. Share the us-east-1 runbooks with the three accounts by using AWS Resource Access Manager, so that operators can open the shared runbooks from the us-west-2 console.
- B. Keep the runbooks in us-east-1, and start them as multi-Region and multi-account automations that specify us-west-2 and the three accounts as the target locations.
- C. Replicate the runbook files and an export of the parameters to an S3 bucket in us-west-2, and have operators create the documents and parameters when they declare a disaster.
- D. Deploy the runbooks and their parameters from one pipeline to both Regions, and have operators start the automation in us-west-2 through roles in the three accounts.

**Answer:** D

**Explanation:** Đáp án D — SSM documents and parameters are Regional, so they must already exist in the recovery Region and be started there

**Domain 4 · Task 4.2 · skill 4.2.3** (đặt runbook phục hồi ở Region dự phòng)

**Vì sao đúng:** SSM document và Parameter Store là tài nguyên **theo Region**. Muốn khởi chạy khi us-east-1 mất, runbook và tham số phải **có sẵn** ở us-west-2 và automation phải được bắt đầu tại đó. Một pipeline triển khai cho cả hai Region giữ nội dung đồng nhất sau mỗi lần thay đổi. IAM role là tài nguyên toàn cục nên các role thực thi ở ba account vẫn dùng được.

**Vì sao các phương án còn lại sai:**
- **A** — SSM document chỉ chia sẻ được cho account khác **trong cùng Region**, không chia sẻ xuyên Region. Tham số cũng vẫn nằm ở us-east-1.
- **B** — Target location là us-west-2 nhưng lệnh khởi chạy và phần điều phối vẫn nằm ở us-east-1, đúng điểm đã hỏng trong buổi diễn tập.
- **C** — Nội dung có ở us-west-2 nhưng phải tạo lại document và tham số bằng tay giữa thảm hoạ: chậm, dễ sai và khó đạt mốc năm phút.

**Đọc thêm:** [4.2-disaster-recovery.md — 3.2 Runbook phục hồi với Systems Manager (và các cách tự động hoá khác)](D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác)

---

## Q mock03-q56
- domain: resilient
- task: 4.2
- topic: resilience
- services: Aurora
- tags: aurora-global-database, aurora-endpoints
- difficulty: medium
- time: 144
- skills: 4.2.s5
- concept: diễn tập xoay Region bằng Aurora Global Database switchover
- refs: D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425
- source: practice-exams/mock-03-exam.md#Q56

A financial company must prove to its regulator twice a year that it can run production from its disaster recovery Region. For each exercise, the company runs production from eu-central-1 for two weeks and then returns to eu-west-1. Data is in an Amazon Aurora MySQL global database whose clusters both have running instances and the same engine version, and applications use the global writer endpoint. The exercise is planned, both Regions are healthy, and no committed transaction may be lost. After each move, the other Region must remain a replica without being rebuilt. Which database procedure should the company use for the exercise?

- A. Perform a global database switchover to eu-central-1 at a quiet time, run production there, and perform a second switchover to eu-west-1 at the end.
- B. Perform a global database failover to eu-central-1 with data loss allowed, run production there, and perform another failover to eu-west-1 at the end.
- C. Detach the eu-central-1 cluster from the global database, promote it to a standalone cluster, and add eu-west-1 as a new secondary cluster when the exercise starts.
- D. Restore the latest eu-west-1 snapshot to a new cluster in eu-central-1, run the exercise on that cluster, and use AWS DMS to copy the changes back at the end.

**Answer:** A

**Explanation:** Đáp án A — Switchover synchronizes the target first (RPO 0) and keeps the replication topology, which is what a planned Region rotation needs

**Domain 4 · Task 4.2 · skill 4.2.5** (diễn tập xoay Region bằng Aurora Global Database switchover)

**Vì sao đúng:** **Switchover** là thao tác dành cho tình huống có kế hoạch khi mọi cluster đều khoẻ, và tài liệu AWS nêu "regional rotation" theo quy định là một trường hợp sử dụng. Aurora chờ cluster đích đồng bộ hoàn toàn rồi mới đổi vai trò, nên **RPO = 0**, và **giữ nguyên topology**: Region cũ thành secondary mà không phải dựng lại. Ứng dụng dùng global writer endpoint nên không phải đổi cấu hình kết nối. Lượt về dùng đúng thao tác đó.

**Vì sao các phương án còn lại sai:**
- **B** — Failover dành cho sự cố ngoài kế hoạch, chấp nhận mất phần dữ liệu chưa kịp sao chép (RPO thường khác 0). Yêu cầu ở đây là không mất giao dịch nào.
- **C** — Tách cluster làm đứt sao chép. Region còn lại phải dựng lại thành secondary, và ghi phát sinh sau lúc tách không được đồng bộ.
- **D** — Snapshot thiếu các giao dịch sau thời điểm chụp; phải dựng cluster mới và đồng bộ ngược bằng DMS. Cách này cũng không chứng minh được hệ thống DR thật hoạt động.

**Đọc thêm:** [4.2-disaster-recovery.md — 5. Kiểm thử và xác thực DR (skill 4.2.5)](D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425)

---

## Q mock03-q57
- domain: resilient
- task: 4.2
- topic: resilience
- services: EKS, DynamoDB
- difficulty: medium
- time: 144
- skills: 4.2.s6
- concept: nhiều cluster theo mô hình cell để thu hẹp blast radius
- refs: D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình
- source: practice-exams/mock-03-exam.md#Q57

A SaaS company serves 2,000 business customers from one Amazon EKS cluster that spans three Availability Zones. Last month a faulty version of an admission controller was rolled out, and every customer was offline for two hours although all zones were healthy. Each customer's data is already isolated in its own Amazon DynamoDB tables, and contracts require all processing to stay in the current Region. The company wants a faulty platform change or cluster failure to affect no more than about 10% of customers. Changes must still be delivered automatically from Git. Which architecture meets these requirements?

- A. Keep the cluster, give every customer a separate namespace with resource quotas and network policies, and add pod disruption budgets to all platform components.
- B. Add a second EKS cluster in another Region, deploy each Git change to both clusters at the same time, and route customers to the nearest healthy cluster.
- C. Run ten EKS clusters in the Region, assign each customer to one cluster through a thin routing layer, and roll out Git changes to one cluster at a time.
- D. Run two EKS clusters in the Region behind weighted target groups, send half of all requests to each cluster, and upgrade the clusters on alternate weeks.

**Answer:** C

**Explanation:** Đáp án C — Cell-based clusters with a fixed customer mapping and staggered rollout limit a bad change to about one tenth of customers

**Domain 4 · Task 4.2 · skill 4.2.6** (nhiều cluster theo mô hình cell để thu hẹp blast radius)

**Vì sao đúng:** Sự cố đến từ một thay đổi ở tầng dùng chung của cluster, nên thêm AZ không giúp gì. **Kiến trúc cell-based** chia tải theo khoá phân vùng (khách hàng): mỗi cluster là một cell độc lập phục vụ khoảng 10% khách hàng, phía trước là lớp định tuyến mỏng. GitOps triển khai **lần lượt từng cell** nên bản lỗi dừng lại ở cell đầu tiên. Dữ liệu đã tách theo khách hàng và mọi cluster nằm trong cùng Region nên không vi phạm hợp đồng.

**Vì sao các phương án còn lại sai:**
- **A** — Namespace, quota và PDB cô lập ở mức workload, nhưng admission controller và control plane vẫn dùng chung cho cả cluster; một bản lỗi vẫn ảnh hưởng toàn bộ khách hàng.
- **B** — Triển khai cùng lúc nên bản lỗi xuất hiện ở cả hai cluster. Xử lý ở Region khác cũng trái hợp đồng.
- **D** — Request của mọi khách hàng được chia đều, nên một cluster lỗi làm khoảng một nửa số request của **tất cả** khách hàng thất bại, vượt xa mức 10%.

**Đọc thêm:** [4.2-disaster-recovery.md — 6.2 Các mô hình](D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình)

---

## Q mock03-q58
- domain: resilient
- task: 4.3
- topic: resilience
- services: AWS Backup, Organizations, EFS, RDS
- tags: snapshots
- difficulty: medium
- time: 144
- skills: 4.3.s1
- concept: legal hold của AWS Backup
- refs: D4-resilience-migration/4.3-business-continuity.md#11-mô-hình-cốt-lõi
- source: practice-exams/mock-03-exam.md#Q58

A company manages backups for 120 accounts with an AWS Organizations backup policy that creates daily snapshot recovery points and deletes them after 35 days. The legal department has opened a case that involves one Amazon EFS file system and two Amazon RDS databases in a production account. All recovery points of these three resources that were created in the past 32 days must be preserved until the case is closed, and nobody knows when that will be. The oldest of them would be deleted in three days. Recovery points of all other resources must continue to expire on schedule. Which solution meets these requirements with the LEAST operational effort?

- A. Apply AWS Backup Vault Lock in compliance mode to the production vault, with a minimum retention period that covers the longest expected duration of the case.
- B. Create an AWS Backup legal hold in the production account that covers the three resources and the relevant date range, and release the hold when the case is closed.
- C. Change the retention period in the organization backup policy to ten years for the production account, and restore the 35-day value when the case is closed.
- D. Copy the affected recovery points on demand to a vault in a central backup account, and set a retention period of one year on each of the copied recovery points.

**Answer:** B

**Explanation:** Đáp án B — A legal hold suspends deletion of selected existing recovery points for an unknown time without changing the backup policy

**Domain 4 · Task 4.3 · skill 4.3.1** (legal hold của AWS Backup)

**Vì sao đúng:** **Legal hold** giữ các recovery point **đã có**, chọn theo tài nguyên và khoảng ngày tạo. Trong lúc còn hold, lifecycle không xoá được chúng; hold không tự hết hạn và chỉ kết thúc khi người có quyền gỡ bỏ. Các recovery point khác trong vault vẫn hết hạn theo lịch, và backup policy của tổ chức không phải thay đổi. Đây là snapshot nên legal hold áp dụng được (nó không áp dụng cho continuous backup).

**Vì sao các phương án còn lại sai:**
- **A** — Vault Lock áp cho cả vault. Minimum retention chỉ xét job mới, không kéo dài recovery point đã có, và còn làm các job với retention 35 ngày thất bại. Compliance mode cũng không gỡ được khi vụ việc kết thúc.
- **C** — Lifecycle mới chỉ áp cho recovery point tạo sau thay đổi, nên các bản sắp hết hạn vẫn bị xoá. Mọi tài nguyên khác trong account thì lại bị giữ quá lâu.
- **D** — Vụ việc không rõ ngày kết thúc nên mức một năm có thể hết trước khi được phép xoá. Phải copy từng recovery point và tự theo dõi để gia hạn.

**Đọc thêm:** [4.3-business-continuity.md — 1.1 Mô hình cốt lõi](D4-resilience-migration/4.3-business-continuity.md#11-mô-hình-cốt-lõi)

---

## Q mock03-q59
- domain: resilient
- task: 4.3
- topic: resilience
- services: Route 53, Fault Injection Service
- tags: ttl, route53-health-checks, multi-region
- difficulty: medium
- time: 144
- skills: 4.3.s2
- concept: đo và rút ngắn thời gian failover DNS
- refs: D4-resilience-migration/4.3-business-continuity.md#22-route-53-health-checks-trong-kiểm-thử
- source: practice-exams/mock-03-exam.md#Q59

A company tests the failover of its API between two Regions. The API name uses Amazon Route 53 failover CNAME records with a TTL of 300 seconds, and the primary record has a health check with a 30-second request interval and a failure threshold of 3. In the last test, AWS Fault Injection Service made the primary endpoint fail at 10:00:00, the health check became unhealthy at about 10:01:30, and the last clients reached the secondary Region at about 10:06:30. The secondary Region was ready to serve requests at 10:01:00. All clients honor the DNS TTL. The recovery time objective, measured from the failure to the last recovered client, is three minutes. Which change allows the company to meet the objective?

- A. Repeat the test and start the recovery clock when the health check becomes unhealthy, because time before detection is not part of the recovery time.
- B. Reduce the failure threshold of the existing health check from 3 to 1, and keep the TTL so that resolvers do not send additional queries to Route 53.
- C. Reduce the TTL of both records to 120 seconds, and raise the failure threshold of the health check to 10 so that short errors do not cause a failover.
- D. Create a health check with a 10-second interval and a threshold of 3, attach it to the primary record, and reduce the TTL of both records to 60 seconds.

**Answer:** D

**Explanation:** Đáp án D — About 30 s detection plus 60 s TTL is roughly 90 s, within the 3-minute RTO; the interval cannot be edited, so a new health check is needed

**Domain 4 · Task 4.3 · skill 4.3.2** (đo và rút ngắn thời gian failover DNS)

**Vì sao đúng:** Thời gian phục hồi phía khách hàng ≈ **phát hiện + thời gian DNS còn được cache**. Hiện tại: 3 × 30 giây = 90 giây, cộng tối đa 300 giây TTL = 390 giây (6,5 phút), khớp với số đo. Sau thay đổi: 3 × 10 giây = 30 giây, cộng 60 giây = khoảng **90 giây**, dưới ba phút. Request interval **không sửa được** sau khi tạo health check nên phải tạo health check mới rồi gắn vào bản ghi primary.

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ đổi cách đo, khách hàng vẫn gián đoạn 6,5 phút. RTO tính từ lúc sự cố bắt đầu, gồm cả thời gian phát hiện.
- **B** — Phát hiện còn khoảng 30 giây nhưng TTL 300 giây vẫn giữ nguyên, tổng khoảng 330 giây. Ngưỡng 1 còn dễ gây failover nhầm.
- **C** — Phát hiện mất 10 × 30 = 300 giây, cộng TTL 120 giây = khoảng 420 giây, chậm hơn cả hiện tại.

**Đọc thêm:** [4.3-business-continuity.md — 2.2 Route 53 health checks trong kiểm thử](D4-resilience-migration/4.3-business-continuity.md#22-route-53-health-checks-trong-kiểm-thử)

---

## Q mock03-q60
- domain: resilient
- task: 4.3
- topic: resilience
- services: EC2, EC2 Auto Scaling, ELB, Aurora
- tags: route53-health-checks
- difficulty: hard
- time: 144
- skills: 4.3.s3
- concept: health check nông, circuit breaker và graceful degradation
- refs: D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi
- source: practice-exams/mock-03-exam.md#Q60

A retailer runs its catalog website on Amazon EC2 instances in an Auto Scaling group that uses Elastic Load Balancing health checks. The health check path runs a query against an Amazon Aurora database and calls an external reviews API. During a two-minute Aurora failover, every instance failed the check, and Auto Scaling terminated most of the fleet. After the database returned, queued retries from the few remaining instances overloaded it, and the site was down for 35 minutes. An instance whose web process hangs must still be replaced automatically within a few minutes. Customers must be able to browse a possibly outdated catalog while a dependency is unavailable. Which TWO changes should a solutions architect make? (Choose TWO.)

- A. Point the target group health check to a path that verifies only the local web process, and monitor the database and the reviews API with separate alarms.
- B. Configure the Auto Scaling group to use only EC2 status checks, so that the results of load balancer health checks can no longer cause an instance to be terminated.
- C. Call the database and the reviews API with short timeouts, a circuit breaker, and retries with backoff and jitter, and serve cached catalog data while a circuit is open.
- D. Double the minimum size of the Auto Scaling group, so that enough instances remain in service while Auto Scaling replaces the instances that fail the health check.
- E. Raise the interval and the unhealthy threshold of the target group health check, so that an instance is marked unhealthy only after 15 minutes of failed checks.

**Answer:** A, C

**Explanation:** Đáp án A, C — A shallow health check stops dependency failures from killing the fleet; circuit breaker, jittered retries, and cached data prevent overload and keep browsing available

**Domain 4 · Task 4.3 · skill 4.3.3** (health check nông, circuit breaker và graceful degradation)

**Vì sao đúng:**
- **A:** Health check sâu biến lỗi của một phụ thuộc chung thành lỗi của **mọi** instance, và Auto Scaling phản ứng bằng cách thay cả đội máy. Check chỉ xét tiến trình cục bộ vẫn phát hiện web process bị treo; phụ thuộc được theo dõi bằng alarm riêng.
- **C:** Timeout ngắn và circuit breaker ngăn request dồn lại, backoff kèm jitter tránh retry storm khi database trở lại, và dữ liệu catalog đã cache cho phép khách tiếp tục xem hàng (graceful degradation).

**Vì sao các phương án còn lại sai:**
- **B** — EC2 status check chỉ thấy lỗi phần cứng và hệ điều hành. Instance có web process bị treo vẫn được coi là khoẻ, trái yêu cầu tự thay thế.
- **D** — Mọi instance đều fail cùng một check sâu nên nhân đôi số lượng chỉ làm nhiều máy bị thay hơn, và tăng tải dồn vào database khi nó phục hồi.
- **E** — Che được đợt failover hai phút, nhưng instance bị treo phải chờ 15 phút mới bị loại, trái yêu cầu vài phút; sự cố phụ thuộc kéo dài hơn vẫn gây lại vấn đề cũ.

**Đọc thêm:** [4.3-business-continuity.md — 3.3 Mẫu thiết kế chịu lỗi](D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi)

---

## Q mock03-q61
- domain: operations
- task: 5.1
- topic: devtools
- services: AWS Config, Systems Manager, IAM, CloudFormation, Organizations
- tags: security-groups, iam-roles
- difficulty: hard
- time: 144
- skills: 5.1.s2
- concept: Config conformance pack và remediation toàn tổ chức
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#24-drift-detection-và-remediate
- source: practice-exams/mock-03-exam.md#Q61

A company has 140 member accounts in AWS Organizations, all operating in one Region with AWS Config recording already enabled, including in newly created accounts. Security groups are created through AWS CloudFormation, Terraform, and the console, and engineers must keep the ability to edit them by hand during incidents. The security team requires that any security group rule that opens SSH to the internet be detected within minutes of the change and corrected automatically, whichever tool made the change. Accounts that join the organization later must be covered without manual work, and member accounts must not be able to alter the control. The security team works from a delegated administrator account, and the management account is out of scope. Which combination of actions meets these requirements with the LEAST operational overhead? (Choose TWO.)

- A. Deploy an AWS Config organization conformance pack that contains the managed rule for open SSH and an automatic remediation action that runs a Systems Manager Automation runbook with a named IAM role.
- B. Activate a CloudFormation Guard Hook in every account that rejects security groups with an SSH rule open to 0.0.0.0/0 or ::/0, and set the failure mode of the Hook to FAIL.
- C. Attach an SCP to the organization root that denies the ec2:AuthorizeSecurityGroupIngress action to all principals except the role that the central deployment pipeline uses.
- D. Create a service-managed CloudFormation StackSet with automatic deployment that creates the IAM role assumed by the remediation runbook, with the same name, in every member account.
- E. Create a self-managed CloudFormation StackSet that deploys an AWS Lambda function to each member account to list all security groups every night and revoke open SSH rules.

**Answer:** A, D

**Explanation:** Đáp án A, D — An organization conformance pack deploys the rule and remediation to all current and future accounts, and the remediation role must already exist in each account, which an auto-deploying StackSet guarantees.

**Domain 5 · Task 5.1 · skill 5.1.2** (Config conformance pack và remediation toàn tổ chức)

**Vì sao đúng:** Organization conformance pack triển khai cùng lúc Config rule **và** remediation action xuống mọi member account, account mới tự nhận, và member account không sửa được. Rule về SSH mở được kích hoạt khi cấu hình thay đổi nên bắt được cả thay đổi từ Terraform lẫn console. Pack **không** tự tạo role cho remediation: role mà runbook assume phải có sẵn với đúng tên trong từng account, nên cần thêm service-managed StackSet có automatic deployment (gọi được từ delegated administrator).

**Vì sao các phương án còn lại sai:**
- **B** — Hook chỉ thấy thao tác đi qua CloudFormation/Cloud Control API; thay đổi bằng console hoặc Terraform thông thường gọi thẳng EC2 API thì lọt, và Hook không sửa lại rule đã tồn tại.
- **C** — Chặn được nhưng lấy mất khả năng sửa security group bằng tay khi có sự cố, trái ràng buộc; ngoài ra không sửa các rule đang mở sẵn.
- **E** — Chạy mỗi đêm nên không đạt "within minutes"; self-managed StackSet không có automatic deployment cho account mới, lại phải tự bảo trì mã Lambda.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 2.4 Drift detection và remediate](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#24-drift-detection-và-remediate)

---

## Q mock03-q62
- domain: operations
- task: 5.1
- topic: devtools
- services: Lambda, CloudFormation, Secrets Manager
- tags: key-rotation, compliance, iam-roles
- difficulty: medium
- time: 144
- skills: 5.1.s3
- concept: lấy secret lúc chạy thay vì lúc deploy
- refs: D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn
- source: practice-exams/mock-03-exam.md#Q62

A company deploys 25 AWS Lambda functions with AWS CloudFormation. Each function calls a payment provider with an API key that is stored in AWS Secrets Manager and rotated every 30 days, and the template fills an environment variable of each function with a secretsmanager dynamic reference. An audit found that anyone who can read the function configuration sees the key in plaintext. In addition, calls fail after each rotation until the next stack deployment. The company requires that the key never appear in the function configuration and that functions use a new key within 5 minutes of a rotation without a deployment. The functions run at high volume, so the number of Secrets Manager API calls must stay low. Which solution meets these requirements with the LEAST operational overhead?

- A. Move the key to a Systems Manager Parameter Store SecureString, replace the reference in the template with an ssm-secure dynamic reference, and let CloudFormation resolve the latest version of the parameter.
- B. Pass only the secret ARN to the functions, add the AWS Parameters and Secrets Lambda Extension as a layer to read and cache the secret at run time, and allow the execution roles to get the secret value.
- C. Encrypt the environment variables with a customer managed KMS key that auditors cannot use, and create an Amazon EventBridge rule that updates the stack with the same template after each secret rotation.
- D. Replace the dynamic reference with a template parameter that has the NoEcho attribute, and have the deployment pipeline read the key from Secrets Manager and pass it to the stack every 30 days.

**Answer:** B

**Explanation:** Đáp án B — Runtime retrieval through the caching extension keeps the key out of the configuration and picks up rotations within the 300-second default cache lifetime.

**Domain 5 · Task 5.1 · skill 5.1.3** (lấy secret lúc chạy thay vì lúc deploy)

**Vì sao đúng:** Dynamic reference chỉ giữ secret khỏi template và log của CloudFormation; khi đã resolve thì giá trị **nằm nguyên trong cấu hình của dịch vụ nhận nó** (ở đây là biến môi trường Lambda) và chỉ đổi khi tài nguyên được update. Cách đúng là truyền ARN (không nhạy cảm) và đọc secret lúc chạy. AWS Parameters and Secrets Lambda Extension cache cục bộ, mặc định 300 giây, nên vừa ít gọi API vừa nhận khoá mới trong vòng 5 phút mà không cần deploy.

**Vì sao các phương án còn lại sai:**
- **A** — `ssm-secure` chỉ dùng được cho một danh sách thuộc tính ngắn (ví dụ mật khẩu RDS, Redshift), không gồm biến môi trường của Lambda; Parameter Store cũng không có rotation tích hợp.
- **C** — Khoá vẫn nằm trong cấu hình, ai có quyền giải mã là đọc được. Update stack với template không đổi thì CloudFormation không thấy khác biệt nên không resolve lại secret.
- **D** — `NoEcho` chỉ che giá trị tham số trong CloudFormation; biến môi trường của function vẫn chứa khoá dạng plaintext, và khoá mới vẫn phải chờ một lần deploy.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 3.2 Đưa secret vào CloudFormation an toàn](D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn)

---

## Q mock03-q63
- domain: operations
- task: 5.2
- topic: devtools
- services: CodePipeline, CodeBuild
- tags: compliance, fan-out
- difficulty: medium
- time: 144
- skills: 5.2.s1
- concept: execution mode của CodePipeline và chia test song song
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline
- source: practice-exams/mock-03-exam.md#Q63

A company uses a V2 AWS CodePipeline pipeline with the default execution mode. An AWS CodeBuild action runs an integration test suite that takes 70 minutes because the test files run one after another in a single-threaded test runner. On busy days developers merge up to 12 changes, and auditors noticed that some merged commits were never deployed on their own because newer executions overtook them. The company requires that every merged commit pass through all stages individually and in merge order. The team also wants the test stage to take less than 20 minutes without rewriting the tests, and test results must remain available as CodeBuild reports. Which solution meets these requirements?

- A. Set the execution mode to PARALLEL so that each commit gets its own independent execution, and run the test action as a batch build that splits the test files across several identical builds.
- B. Set the execution mode to QUEUED so that executions keep their order, and move the test action to the largest CodeBuild compute type so that the test suite finishes in less time.
- C. Set the execution mode to QUEUED so that executions keep their order, and run the test action as a batch build that uses build fan-out to split the test files across several builds.
- D. Keep the execution mode as SUPERSEDED, disable the transition into the test stage while a build is running, and turn on local caching in the CodeBuild project to shorten the tests.

**Answer:** C

**Explanation:** Đáp án C — QUEUED mode processes every execution in order, and a CodeBuild batch build with fan-out shards the existing test files over parallel environments.

**Domain 5 · Task 5.2 · skill 5.2.1** (execution mode của CodePipeline và chia test song song)

**Vì sao đúng:** Mặc định là `SUPERSEDED`: execution mới vượt execution cũ đang chờ giữa hai stage, đúng hiện tượng auditor thấy. `QUEUED` (cần pipeline V2) xử lý từng execution theo thứ tự, không bỏ commit nào. Để rút ngắn test mà không sửa mã test, CodeBuild batch build có `build-fanout` cùng lệnh `codebuild-tests-run` chia file test ra nhiều môi trường chạy song song, vẫn xuất report.

**Vì sao các phương án còn lại sai:**
- **A** — Chia test đúng, nhưng `PARALLEL` cho các execution chạy độc lập cùng lúc: commit sau có thể deploy xong trước commit trước, mất thứ tự merge.
- **B** — Thứ tự đúng, nhưng bộ test chạy tuần tự trên một luồng nên thêm vCPU gần như không rút được 70 phút xuống dưới 20 phút.
- **D** — Khi transition bị tắt, execution đang chờ vẫn bị execution mới thay thế, nên commit vẫn bị bỏ qua; cache cục bộ chỉ giảm thời gian tải dependency, không giảm thời gian chạy test.

**Đọc thêm:** [5.2-cicd-devsecops.md — 1.3 AWS CodePipeline](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline)

---

## Q mock03-q64
- domain: operations
- task: 5.2
- topic: devtools
- services: ECR, Inspector, EventBridge, ECS, EKS
- difficulty: hard
- time: 144
- skills: 5.2.s2
- concept: quét liên tục image đang chạy và tự động rebuild
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#22-amazon-ecr-image-scanning
- source: practice-exams/mock-03-exam.md#Q64

A company runs about 200 container images from Amazon ECR on Amazon ECS and Amazon EKS, and many images stay in production for months without a new release. ECR basic scanning runs on push. A critical vulnerability in a Python package, published four months after the images were pushed, was discovered only by an external researcher. The company wants newly published vulnerabilities in operating system and language packages to be found automatically in images that are still running, while images that are no longer used should stop generating scan costs. Findings must show whether an image is in use, and a new critical finding must start the existing rebuild pipeline, which pulls patched dependencies, within minutes. Which combination of actions meets these requirements? (Choose TWO.)

- A. Keep basic scanning, and create an Amazon EventBridge Scheduler schedule that starts a manual scan of every image in the release repositories each night and stores the results in Amazon S3.
- B. Turn on ECR enhanced scanning with Amazon Inspector, apply a continuous scanning filter to the release repositories, and base the re-scan duration on the last-in-use date of the images.
- C. Add the Amazon Inspector SBOM Generator to the build stage, send the SBOM to the Inspector Scan API, and fail the build when the report contains critical vulnerabilities in any package.
- D. Turn on ECR enhanced scanning with a scan-on-push filter for all repositories, and create an Amazon EventBridge rule for image push events that starts the rebuild pipeline.
- E. Create an Amazon EventBridge rule that matches active Amazon Inspector findings with critical severity for ECR images, and set the rebuild pipeline as the target of the rule.

**Answer:** B, E

**Explanation:** Đáp án B, E — Continuous enhanced scanning re-evaluates in-use images when new CVEs are published, and an EventBridge rule on Inspector findings starts the rebuild pipeline.

**Domain 5 · Task 5.2 · skill 5.2.2** (quét liên tục image đang chạy và tự động rebuild)

**Vì sao đúng:** Lỗ hổng được công bố **sau** khi push nên phải quét liên tục: enhanced scanning (Inspector) quét lại image khi có CVE mới liên quan, phủ cả gói hệ điều hành lẫn gói ngôn ngữ. Đặt re-scan duration theo last-in-use date thì image còn chạy trên ECS/EKS tiếp tục được theo dõi, image bỏ không thì thôi quét; finding cũng cho biết image có đang được dùng. Inspector phát finding lên EventBridge, nên một rule khởi động pipeline là đủ, không cần mã.

**Vì sao các phương án còn lại sai:**
- **A** — Basic scanning chỉ quét gói hệ điều hành nên không thấy lỗ hổng trong gói Python; quét mọi image mỗi đêm cũng không phân biệt image còn dùng hay không.
- **C** — Là cổng kiểm tra lúc build, hữu ích nhưng không nhìn lại image đã phát hành bốn tháng trước.
- **D** — Scan on push chỉ quét một lần khi đẩy lên; rule theo sự kiện push khởi động pipeline mỗi lần push, chứ không phải khi có CVE mới, và còn tạo vòng lặp rebuild.

**Đọc thêm:** [5.2-cicd-devsecops.md — 2.2 Amazon ECR image scanning](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#22-amazon-ecr-image-scanning)

---

## Q mock03-q65
- domain: operations
- task: 5.2
- topic: devtools
- services: ECR, ECS
- difficulty: medium
- time: 144
- skills: 5.2.s3
- concept: thăng cấp image qua replication có lọc
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#43-artifact-promotion-thăng-cấp-artifact
- source: practice-exams/mock-03-exam.md#Q65

A company builds container images in a tooling account in us-east-1 and pushes every build to an Amazon ECR repository named dev/orders. The pipeline runs integration tests against each image and then assumes a role in a production account to deploy the image to Amazon ECS in eu-west-1. A review produced three requirements. The production registry may contain only images that passed the tests, and these must be byte-for-byte identical to the tested images. Production tasks must be able to start even when us-east-1 or the tooling account is unavailable. The solution must use the LEAST custom code. Which solution meets these requirements?

- A. After the tests, copy the tested image by digest to a release/orders repository, replicate only the release/ prefix to the production account in eu-west-1, allow this in the production registry policy, and deploy by digest.
- B. Configure replication of all repositories to the production account in eu-west-1, allow it in the production registry policy, add a tested tag to each image that passes the tests, and deploy only images that have this tag.
- C. Add a repository policy to dev/orders that allows the production account to pull images, reference the tested image by its digest in the task definition, and let the ECS tasks in eu-west-1 pull it from us-east-1.
- D. After the tests, start a second build in the production account in eu-west-1 from the same commit and the same Dockerfile, push the image to a local ECR repository, and deploy the image by its digest.

**Answer:** A

**Explanation:** Đáp án A — Copying the tested digest to a release prefix and replicating only that prefix puts identical, approved images into a local production registry.

**Domain 5 · Task 5.2 · skill 5.2.3** (thăng cấp image qua replication có lọc)

**Vì sao đúng:** Thăng cấp nghĩa là di chuyển **đúng image đã test**, không build lại. Sao chép theo digest sang repository `release/orders` giữ nguyên nội dung; replication rule lọc theo tiền tố `release/` nên chỉ image đã qua test sang được registry production. Bản sao nằm ở eu-west-1 trong chính account production nên task khởi động được khi us-east-1 hoặc account tooling gặp sự cố. Với replication đa account, account **đích** phải cho phép bằng registry permissions policy.

**Vì sao các phương án còn lại sai:**
- **B** — Mọi build, kể cả build hỏng test, đều được chép vào registry production; tag chỉ phân biệt image chứ không ngăn chúng có mặt ở đó.
- **C** — Đúng digest, nhưng mỗi task mới phải pull từ us-east-1 trong account tooling nên phụ thuộc đúng chỗ đề yêu cầu tránh.
- **D** — Build lại từ cùng commit không bảo đảm giống từng byte (base image, dependency có thể đã đổi): cái được chạy không phải cái đã test.

**Đọc thêm:** [5.2-cicd-devsecops.md — 4.3 Artifact promotion (thăng cấp artifact)](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#43-artifact-promotion-thăng-cấp-artifact)

---

## Q mock03-q66
- domain: operations
- task: 5.2
- topic: devtools
- services: Bedrock, IAM, CloudWatch
- difficulty: medium
- time: 144
- skills: 5.2.s4
- concept: đánh giá AI agent trong pipeline
- refs: D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai
- source: practice-exams/mock-03-exam.md#Q66

A travel company runs a booking agent on Amazon Bedrock AgentCore Runtime. The agent is built with a supported framework, uses IAM authorization over HTTP, and already sends its telemetry to Amazon CloudWatch with AgentCore Observability. A recent prompt change produced polite and correct-looking answers, but the agent skipped the fare-rules tool before it issued refunds. The company maintains 80 multi-turn scenarios that list the expected tool sequence and the outcome that each session must reach. Before promotion, the pipeline must run every scenario against the staging endpoint and block the release if tool usage or goal completion falls below a threshold. The company wants the LEAST custom code. Which solution meets these requirements?

- A. Run an Amazon Bedrock model evaluation job with an LLM as a judge that compares the final answer of each scenario with a reference answer, and stop the pipeline when the correctness score is too low.
- B. Configure AgentCore online evaluation on a 10% sample of production sessions with goal success evaluators, and create a CloudWatch alarm that rolls back the release when the scores drop.
- C. Run an Amazon Bedrock RAG evaluation job in retrieve-and-generate mode on responses that the pipeline exports to Amazon S3, and stop the pipeline when the faithfulness score is too low.
- D. Publish the scenarios as an AgentCore Evaluations dataset, have the pipeline start a batch evaluation against the staging endpoint with trajectory and goal success evaluators, and gate on the scores.

**Answer:** D

**Explanation:** Đáp án D — AgentCore batch evaluation runs a ground-truth dataset against a Runtime endpoint and scores tool trajectories and session goals before release.

**Domain 5 · Task 5.2 · skill 5.2.4** (đánh giá AI agent trong pipeline)

**Vì sao đúng:** Lỗi nằm ở **hành vi** (bỏ qua một tool), không phải ở câu trả lời cuối, nên phải chấm trajectory và mục tiêu của cả session. AgentCore Evaluations có evaluator dựng sẵn cho việc này: nhóm trajectory so chuỗi tool thực tế với `expectedTrajectory`, còn GoalSuccessRate chấm theo assertion ở mức session. Batch evaluation có thể tự chạy từng kịch bản trong dataset lên endpoint AgentCore Runtime rồi trả điểm tổng hợp; pipeline chỉ cần đọc điểm để chặn phát hành.

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ so câu trả lời cuối với đáp án mẫu; bản lỗi vẫn trả lời "trông đúng" nên qua được cổng này.
- **B** — Online evaluation chấm phiên thật trên production, tức là sau khi đã phát hành và khách đã bị ảnh hưởng; cũng không hỗ trợ ground truth nên không so được chuỗi tool mong đợi.
- **C** — Đo mức bám sát đoạn văn được truy xuất trong RAG; không đánh giá thứ tự gọi tool hay việc hoàn thành mục tiêu của phiên.

**Đọc thêm:** [5.2-cicd-devsecops.md — 6.4 Đặt Bedrock Evaluations trong pipeline (cổng chất lượng AI)](D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai)

---

## Q mock03-q67
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch, Lambda
- tags: centralized-logging
- difficulty: medium
- time: 144
- skills: 5.3.s1
- concept: EMF và cardinality
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#16-chiến-lược-lấy-mẫu-và-chi-phí-tín-hiệu-đủ-ở-mức-sap
- source: practice-exams/mock-03-exam.md#Q67

An AWS Lambda function handles 3,000 requests per second for a multi-tenant API with 40,000 customers. The code calls the CloudWatch PutMetricData API synchronously on each request to publish latency, with the operation name and the customer ID as dimensions. The calls add latency to every request and are sometimes throttled, and custom metrics have become the largest item on the monitoring bill. Operations needs one-minute alarms on the latency of each of the 12 operations. Support engineers occasionally need the latency of a single customer for any request in the last 14 days. The company does not want to run additional infrastructure. Which solution meets these requirements MOST cost-effectively?

- A. Send the measurements to an Amazon SQS queue, and have a second Lambda function aggregate them and call PutMetricData in batches each minute with the operation name and customer ID as dimensions.
- B. Write embedded metric format logs with the operation name as the only dimension and the customer ID as a log property, set a 14-day retention, and query individual customers with CloudWatch Logs Insights.
- C. Write embedded metric format logs with the operation name and the customer ID as dimensions so that no API calls are needed, and create the alarms with metric math across the customers of each operation.
- D. Turn on AWS X-Ray active tracing with a 5% sampling rate, add the customer ID and the operation name as annotations, and create alarms from filter expressions that select the traces of each operation.

**Answer:** B

**Explanation:** Đáp án B — EMF extracts metrics asynchronously from logs, and keeping the customer ID out of the dimensions avoids hundreds of thousands of custom metrics.

**Domain 5 · Task 5.3 · skill 5.3.1** (EMF và cardinality)

**Vì sao đúng:** Mỗi tổ hợp dimension là một custom metric: 12 operation × 40.000 khách có thể tạo tới 480.000 metric, đó là nguồn chi phí. Với EMF, function chỉ ghi một dòng log và CloudWatch trích metric bất đồng bộ nên không còn lời gọi `PutMetricData` trong đường xử lý. Để operation làm dimension duy nhất (12 giá trị) là đủ cho alarm; customer ID vẫn nằm trong log dưới dạng thuộc tính, cần thì truy vấn bằng Logs Insights trong 14 ngày.

**Vì sao các phương án còn lại sai:**
- **A** — Bỏ được độ trễ, nhưng customer ID vẫn là dimension nên số custom metric và hoá đơn giữ nguyên, lại thêm queue và function phải vận hành.
- **C** — Hết gọi API nhưng cardinality không đổi: EMF vẫn sinh một metric cho mỗi cặp operation và khách hàng, chi phí metric y như cũ.
- **D** — Lấy mẫu 5% bỏ mất 95% request, trong khi support cần tra **bất kỳ** request nào trong 14 ngày; trace cũng không phải nguồn metric đầy đủ cho alarm độ trễ.

**Đọc thêm:** [5.3-observability.md — 1.6 Chiến lược lấy mẫu và chi phí tín hiệu (đủ ở mức SAP)](D5-van-hanh-tu-dong-hoa/5.3-observability.md#16-chiến-lược-lấy-mẫu-và-chi-phí-tín-hiệu-đủ-ở-mức-sap)

---

## Q mock03-q68
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch, S3, Data Firehose, ECS, Fargate
- tags: compliance
- difficulty: medium
- time: 144
- skills: 5.3.s2
- concept: FireLens định tuyến log container trên Fargate
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống
- source: practice-exams/mock-03-exam.md#Q68

A company runs 60 Linux services on Amazon ECS with AWS Fargate. The containers write JSON logs to stdout, and the awslogs driver sends about 3 TB per day to Amazon CloudWatch Logs. CloudWatch Logs ingestion has become the main observability cost. Operations uses only ERROR records in CloudWatch, where metric filters drive alarms within a few minutes. Compliance requires all records to be kept in Amazon S3 for three years. Application code and images must not change, although the task definitions can be updated. Which solution meets these requirements at the LOWEST ongoing cost?

- A. Keep the awslogs driver, add a subscription filter that delivers all records through Amazon Data Firehose to an S3 bucket, and reduce the retention of the log groups to one day to lower the cost.
- B. Run Fluent Bit as a daemon service in each ECS cluster to collect the stdout of the tasks on every host, and send ERROR records to CloudWatch Logs and all records to Amazon S3.
- C. Recreate the log groups in the Essentials (Infrequent Access) log class to reduce the ingestion price, keep the metric filters on them, and export the log groups to Amazon S3 every day.
- D. Use FireLens to add a Fluent Bit sidecar to each task with a custom configuration that routes ERROR records to CloudWatch Logs and all records to S3 through Firehose, with matching task role permissions.

**Answer:** D

**Explanation:** Đáp án D — FireLens filters and routes logs inside the Fargate task, so only ERROR records incur CloudWatch Logs ingestion.

**Domain 5 · Task 5.3 · skill 5.3.2** (FireLens định tuyến log container trên Fargate)

**Vì sao đúng:** Chi phí nằm ở **ingestion** nên phải lọc trước khi log vào CloudWatch. FireLens thêm container Fluent Bit vào task, nhận stdout của ứng dụng (không đổi mã hay image) và định tuyến theo nội dung: ERROR vào log group lớp Standard để metric filter và alarm tiếp tục chạy, toàn bộ bản ghi qua Firehose vào S3. Task role cần quyền ghi vào các đích. FireLens hỗ trợ Fargate trên Linux.

**Vì sao các phương án còn lại sai:**
- **A** — Subscription filter chạy **sau** khi log đã được ingest, nên vẫn trả phí ingest cho cả 3 TB/ngày; giảm retention chỉ giảm phí lưu trữ.
- **B** — Fargate không cho truy cập host và không chạy daemon service, nên không có chỗ đặt agent theo từng host.
- **C** — Lớp Essentials/Infrequent Access không hỗ trợ metric filter nên mất alarm; toàn bộ 3 TB vẫn bị tính phí ingest dù đơn giá thấp hơn.

**Đọc thêm:** [5.3-observability.md — 2.3 Container Insights khác gì các công cụ gần giống](D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống)

---

## Q mock03-q69
- domain: operations
- task: 5.3
- topic: management
- services: SageMaker, CloudWatch
- tags: streaming-ingestion, cfn-drift
- difficulty: hard
- time: 144
- skills: 5.3.s5
- concept: phát hiện drift khi nhãn thật đến muộn
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#53-amazon-sagemaker-ai-endpoint-và-drift
- source: practice-exams/mock-03-exam.md#Q69

A lender started to use Amazon SageMaker AI this month, in a new AWS account, and hosts a credit-default model on a real-time endpoint. Whether a loan defaults becomes known only about 60 days after the prediction. With its previous platform, the lender learned of a sharp drop in model quality months late, after customer income patterns had changed. The lender wants an early warning when live inputs or predictions move away from the training data. When the real outcomes arrive, the lender must also measure the actual accuracy of the earlier predictions. Alerts must be raised through Amazon CloudWatch. Which combination of actions meets these requirements? (Choose TWO.)

- A. Turn on data capture for the endpoint, and schedule a SageMaker processing job that runs the open-source Evidently AI library to compare captured data with the training baseline and publish drift metrics for alarms.
- B. Create an Amazon SageMaker Model Monitor data quality schedule that uses the training dataset as its baseline, and publish the violations that it reports to CloudWatch for alarms.
- C. Send a unique inference ID with every request, join the loan outcomes with the captured predictions on this ID when they arrive, and publish model quality metrics with alarms to CloudWatch.
- D. Create CloudWatch anomaly detection alarms on the ModelLatency, Invocations, and Invocation5XXErrors metrics of the endpoint to detect a change in the behavior of the deployed model.
- E. Retrain the model each month on the most recent loan applications, and deploy it with a canary traffic shift that rolls back when the endpoint error alarm enters the ALARM state.

**Answer:** A, C

**Explanation:** Đáp án A, C — Comparing captured data with the baseline gives the early signal, and joining delayed outcomes by inference ID measures real quality; Model Monitor is closed to new customers.

**Domain 5 · Task 5.3 · skill 5.3.5** (phát hiện drift khi nhãn thật đến muộn)

**Vì sao đúng:** Có hai tín hiệu khác nhau. **Drift dữ liệu** không cần nhãn: bật data capture để lưu input và prediction vào S3, rồi job theo lịch so phân phối với baseline huấn luyện và đẩy metric lên CloudWatch, nên cảnh báo được từ sớm. **Chất lượng model** cần nhãn thật: gắn inference ID cho mỗi request để 60 ngày sau ghép được kết quả vay với prediction tương ứng rồi tính độ chính xác.

**Vì sao các phương án còn lại sai:**
- **B** — Về khái niệm là đúng việc, nhưng SageMaker Model Monitor không còn nhận khách hàng mới, mà công ty này mới bắt đầu dùng SageMaker AI trong tháng.
- **D** — Đây là metric vận hành của endpoint; model dự đoán sai vẫn trả về nhanh và không lỗi, nên các alarm này không phản ánh drift.
- **E** — Huấn luyện lại không phải là giám sát: không có cảnh báo, không đo được độ chính xác của prediction cũ, và canary chỉ rollback theo lỗi kỹ thuật.

**Đọc thêm:** [5.3-observability.md — 5.3 Amazon SageMaker AI: endpoint và drift](D5-van-hanh-tu-dong-hoa/5.3-observability.md#53-amazon-sagemaker-ai-endpoint-và-drift)

---

## Q mock03-q70
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch, S3, X-Ray
- difficulty: medium
- time: 144
- skills: 5.3.s6
- concept: RUM: cookie, source map, metric mở rộng
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#62-rum-và-internet-monitor
- source: practice-exams/mock-03-exam.md#Q70

A European retailer runs a single-page web application with minified JavaScript. After a recent release, customers with one browser saw a blank basket page, while all API and server metrics looked normal. The company wants page performance and JavaScript errors from real sessions, readable stack traces, and an alarm on the number of errors for each browser. Slow page actions must be traceable to the backend services, which already send traces to AWS X-Ray. Company policy forbids storing monitoring cookies on customer devices, and monitoring cost must be limited. Which solution meets these requirements?

- A. Create a CloudWatch RUM app monitor with cookies disabled and a reduced session sample, supply source maps from Amazon S3, enable X-Ray tracing with the trace header, and alarm on extended error metrics by browser.
- B. Create CloudWatch Synthetics canaries that run the basket workflow every five minutes in Chrome and Firefox from several Regions, turn on active X-Ray tracing, and alarm on the SuccessPercent metric of each canary.
- C. Create a CloudWatch RUM app monitor with cookies enabled so that errors can be tied to users, supply source maps from Amazon S3, sample all sessions, and alarm on the default JavaScript error count metric.
- D. Enable Amazon CloudFront real-time logs that include the user agent, deliver them to Amazon CloudWatch Logs, and create metric filters and alarms on the error responses returned to each type of browser.

**Answer:** A

**Explanation:** Đáp án A — RUM works without cookies, unminifies errors with source maps, exports per-browser extended metrics, and links sampled sessions to X-Ray.

**Domain 5 · Task 5.3 · skill 5.3.6** (RUM: cookie, source map, metric mở rộng)

**Vì sao đúng:** Lỗi xảy ra trong trình duyệt của người dùng thật nên cần RUM. RUM vẫn thu lỗi JavaScript và hiệu năng trang khi **không** bật cookie (chỉ mất phần theo dõi user/session xuyên trang). Source map trong S3 giúp đọc được stack trace đã minify; extended metric thêm dimension BrowserName để đặt alarm theo từng trình duyệt; X-Ray tracing cùng trace header nối phiên người dùng với backend; giảm tỷ lệ lấy mẫu session để giảm chi phí.

**Vì sao các phương án còn lại sai:**
- **B** — Canary là giao dịch mô phỏng trong trình duyệt do canary điều khiển, không thu dữ liệu từ phiên thật và không phủ mọi trình duyệt khách dùng.
- **C** — Bật cookie là vi phạm chính sách; metric mặc định không tách theo trình duyệt; lấy mẫu 100% trái yêu cầu giới hạn chi phí.
- **D** — Log CloudFront chỉ thấy request và mã phản hồi HTTP; lỗi JavaScript phía client không tạo phản hồi lỗi (đề nói metric máy chủ bình thường).

**Đọc thêm:** [5.3-observability.md — 6.2 RUM và Internet Monitor](D5-van-hanh-tu-dong-hoa/5.3-observability.md#62-rum-và-internet-monitor)

---

## Q mock03-q71
- domain: operations
- task: 5.3
- topic: management
- services: CloudWatch
- difficulty: medium
- time: 144
- skills: 5.3.s7
- concept: cửa sổ loại trừ của SLO
- refs: D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals
- source: practice-exams/mock-03-exam.md#Q71

A bank tracks a payments API with a request-based availability SLO of 99.95% over a rolling 28 days in Amazon CloudWatch Application Signals, with burn rate alarms that page the on-call team. The core banking system is taken offline for planned maintenance every Sunday from 01:00 to 03:00 UTC, and the API returns errors during that time. These errors use up most of the error budget, so the SLO report no longer shows real reliability problems. The bank wants planned maintenance to have no effect on attainment, the error budget, or burn rates from now on. Failures at any other time must count exactly as they do today, and the reason for each exclusion must be documented. Which solution meets these requirements with the LEAST operational overhead?

- A. Use Amazon EventBridge Scheduler to disable the actions of the burn rate alarms at 01:00 UTC and enable them again at 03:00 UTC every Sunday, and record the maintenance in the alarm description.
- B. Lower the attainment goal of the SLO to a value that leaves room for two hours of errors each week, and recalculate the thresholds of the burn rate alarms to match the larger error budget.
- C. Add a recurring time window exclusion to the SLO with a cron expression for Sunday 01:00 UTC, a duration of two hours, and the maintenance reason, and keep the goal and the alarms unchanged.
- D. Replace the SLO with a period-based SLO that has one-hour periods, so that each maintenance window counts as only two failed periods regardless of the number of failed payment requests.

**Answer:** C

**Explanation:** Đáp án C — A recurring SLO exclusion window removes good and bad requests in planned maintenance from attainment and budget without touching the goal or alarms.

**Domain 5 · Task 5.3 · skill 5.3.7** (cửa sổ loại trừ của SLO)

**Vì sao đúng:** Application Signals cho phép gắn **time window exclusion** vào SLO, một lần hoặc lặp lại bằng biểu thức cron, kèm trường lý do. Với SLO request-based, mọi request tốt lẫn xấu trong cửa sổ đều bị bỏ ra ngoài phép tính, nên attainment và error budget chỉ phản ánh sự cố ngoài kế hoạch. Goal và ngưỡng burn rate giữ nguyên nên lỗi ở thời điểm khác vẫn tính như cũ. Cửa sổ chỉ áp dụng cho thời gian tương lai, đúng với "from now on".

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ tắt thông báo; lỗi trong giờ bảo trì vẫn trừ vào error budget, và burn rate với look-back dài vẫn cao sau 03:00 khi alarm được bật lại.
- **B** — Nới goal làm sự cố thật ngoài giờ bảo trì cũng được "tha", trái yêu cầu giữ nguyên cách tính.
- **D** — Hai giờ mỗi tuần vẫn là các period hỏng và vẫn tiêu ngân sách (khoảng 8 giờ trên 672 giờ, vượt xa mức 0,05%); ngoài ra còn đổi cách tính của mọi sự cố khác.

**Đọc thêm:** [5.3-observability.md — 7.2 SLO trong CloudWatch Application Signals](D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals)

---

## Q mock03-q72
- domain: operations
- task: 5.4
- topic: management
- services: EC2 Auto Scaling
- tags: streaming-ingestion, capacity-reservation, launch-template
- difficulty: medium
- time: 144
- skills: 5.4.s1
- concept: Capacity Reservation đặt trước cho sự kiện
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực
- source: practice-exams/mock-03-exam.md#Q72

A streaming company will host a sports tournament that starts in ten weeks and lasts three weeks. For the tournament it needs 300 more m7i.4xlarge instances, split evenly between two specific Availability Zones, in addition to its running fleet. The transcoding software is certified only for this instance type. The extra instances will run in their own Auto Scaling group, and the On-Demand vCPU quota has already been raised to cover them. During the last event, the group reported insufficient capacity errors although the quota was high enough. The company wants assurance of the capacity before the event starts, and it wants to pay as little as possible for capacity outside the three weeks. Which solution meets these requirements?

- A. Buy one-year zonal Reserved Instances for 150 instances in each of the two Availability Zones, and sell the remaining term in the Reserved Instance Marketplace after the tournament ends.
- B. Create an On-Demand Capacity Reservation for immediate use in each Availability Zone today, target the reservations from the launch template, and cancel both of them after the tournament.
- C. Buy a Compute Savings Plan that covers the expected usage of the 300 instances, and add a scheduled scaling action that launches all of the instances one day before the tournament starts.
- D. Request a future-dated Capacity Reservation for the event in each Availability Zone with a three-week commitment, put both in a resource group, and target the group from the launch template.

**Answer:** D

**Explanation:** Đáp án D — Future-dated Capacity Reservations secure zonal capacity in advance, and billing starts only when they become active.

**Domain 5 · Task 5.4 · skill 5.4.1** (Capacity Reservation đặt trước cho sự kiện)

**Vì sao đúng:** Quota chỉ là quyền được chạy, không phải bảo đảm có máy; lỗi insufficient capacity chỉ giải quyết được bằng đặt chỗ trong từng AZ. **Future-dated Capacity Reservation** đặt trước từ 5 đến 120 ngày, cam kết tối thiểu 14 ngày với họ M, và chỉ tính tiền khi reservation chuyển sang active. Sau khi được chấp thuận, trạng thái là scheduled nên biết trước sự kiện có đủ máy hay không. Loại này chỉ có tiêu chí khớp **targeted**, nên launch template phải nhắm tới; hai AZ là hai reservation nên gom vào một resource group.

**Vì sao các phương án còn lại sai:**
- **A** — Zonal RI có giữ capacity nhưng cam kết ít nhất một năm cho nhu cầu ba tuần; bán lại phụ thuộc người mua nên không chắc thu hồi được chi phí.
- **B** — Bảo đảm được capacity nhưng tính tiền ngay khi active, tức là trả cho 300 máy không dùng suốt mười tuần.
- **C** — Savings Plan chỉ giảm giá, không giữ capacity, lại cam kết ít nhất một năm; chạy sớm một ngày vẫn có thể gặp đúng lỗi insufficient capacity như lần trước.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 1.4 Service Quotas và lập kế hoạch năng lực](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực)

---

## Q mock03-q73
- domain: operations
- task: 5.4
- topic: management
- services: Step Functions, S3, Lambda
- tags: orchestration
- difficulty: medium
- time: 144
- skills: 5.4.s2
- concept: Distributed Map với ngưỡng lỗi và backoff
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#25-rào-chắn-riêng-cho-remediation-tự-động
- source: practice-exams/mock-03-exam.md#Q73

A data team must correct 2.5 million customer records, each stored as a separate JSON object under one Amazon S3 prefix. An existing AWS Lambda function corrects one record by calling an internal pricing API. The API can handle at most 150 concurrent calls and sometimes returns throttling errors that disappear after a short time. The team requires that throttled calls be retried with increasing, randomized delays and that the whole run stop automatically when more than 2% of the records fail. After a stopped run is fixed, completed records must not be processed again. The team wants to write as little orchestration code as possible. Which solution meets these requirements?

- A. Create an S3 Batch Operations job that invokes the Lambda function for each object in a manifest, set the reserved concurrency of the function to 150, and use the completion report to find failed records.
- B. Create an AWS Step Functions Distributed Map over the S3 prefix with a maximum concurrency of 150, a tolerated failure percentage of 2, and a Retry with backoff and full jitter, and redrive a failed run.
- C. Send one message for each object to an Amazon SQS queue, set the maximum concurrency of the Lambda event source mapping to 150, and move messages that fail repeatedly to a dead-letter queue.
- D. Create an AWS Step Functions Inline Map that receives the list of object keys as its input, set the maximum concurrency to 150, and add a Catch block that counts failures and stops the execution.

**Answer:** B

**Explanation:** Đáp án B — Distributed Map natively provides a concurrency cap, failure threshold, jittered retries and redrive of only unsuccessful items.

**Domain 5 · Task 5.4 · skill 5.4.2** (Distributed Map với ngưỡng lỗi và backoff)

**Vì sao đúng:** Distributed Map có sẵn đủ rào chắn đề cần: đọc trực tiếp danh sách object trong S3, `MaxConcurrency` bảo vệ API, `ToleratedFailurePercentage` tự dừng Map Run khi vượt 2%, `Retry` với `BackoffRate` và `JitterStrategy: FULL` cho lỗi throttling. Khi Map Run thất bại, **redrive** chỉ chạy lại các child workflow chưa thành công.

**Vì sao các phương án còn lại sai:**
- **A** — S3 Batch Operations có ngưỡng dừng cố định (trên 50% lỗi sau ít nhất 1.000 tác vụ), không đặt được 2%; chạy lại phần lỗi phải tự dựng manifest mới từ báo cáo.
- **C** — Giới hạn concurrency tốt, nhưng không có khái niệm "tỷ lệ lỗi của cả đợt" để tự dừng; muốn có backoff kèm jitter và ngưỡng 2% phải tự viết mã.
- **D** — Inline Map tối đa khoảng 40 lượt đồng thời, lịch sử một execution giới hạn 25.000 sự kiện, và danh sách 2,5 triệu key vượt giới hạn payload.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 2.5 Rào chắn riêng cho remediation tự động](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#25-rào-chắn-riêng-cho-remediation-tự-động)

---

## Q mock03-q74
- domain: operations
- task: 5.4
- topic: management
- services: ECS, Fargate, ALB
- tags: scaling-policies
- difficulty: medium
- time: 144
- skills: 5.4.s3
- concept: scheduled scaling nâng sàn kết hợp target tracking
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#36-application-auto-scaling-ngoài-ec2
- source: practice-exams/mock-03-exam.md#Q74

A sportswear company sells limited products through an Amazon ECS service on AWS Fargate behind an Application Load Balancer. Each product launch happens at an exact time that is announced a week before, but launches are irregular, sometimes two in a week and sometimes none for a month. At launch, traffic grows within two minutes to a level that needs about 90 tasks, compared with a usual 10, and new tasks need four minutes to become ready. Actual demand is sometimes 50% higher than planned. The service has a target tracking policy on average CPU utilization, with a minimum of 10 tasks and a maximum of 60. The Fargate quota is sufficient. Which change meets the demand of each launch without paying for unneeded capacity between launches?

- A. Create a scheduled action before each launch that sets both the minimum and the maximum capacity to 90 tasks, and another scheduled action afterwards that restores the previous values.
- B. Add a predictive scaling policy in forecast-and-scale mode with a scheduling buffer of five minutes, raise the maximum capacity to 150 tasks, and keep the target tracking policy.
- C. Create a scheduled action before each launch that sets the minimum capacity to 90 and the maximum to 150 tasks, keep the target tracking policy, and restore the values with a later scheduled action.
- D. Replace the target tracking policy with a step scaling policy that adds 80 tasks when CPU utilization exceeds 40% for one minute, and raise the maximum capacity to 150 tasks.

**Answer:** C

**Explanation:** Đáp án C — Scheduled actions raise the floor before the known launch time while target tracking can still grow to the higher maximum and scale in afterwards.

**Domain 5 · Task 5.4 · skill 5.4.3** (scheduled scaling nâng sàn kết hợp target tracking)

**Vì sao đúng:** Giờ mở bán biết chính xác nên nâng **sàn** (minimum) lên 90 trước giờ G để task kịp sẵn sàng. Target tracking vẫn hoạt động trong khoảng min–max, nên max phải đủ cho trường hợp vượt kế hoạch 50% (khoảng 135 task); max cũ là 60 còn không cho phép đạt 90. Scheduled action thứ hai trả min/max về như cũ, sau đó target tracking tự scale in, nên giữa các đợt không trả tiền thừa.

**Vì sao các phương án còn lại sai:**
- **A** — Min bằng max khoá cứng 90 task: target tracking không còn khoảng để tăng khi nhu cầu vượt kế hoạch 50%.
- **B** — Predictive scaling học từ chu kỳ lặp trong dữ liệu lịch sử; các đợt mở bán thất thường nên dự báo không biết trước thời điểm.
- **D** — Vẫn là phản ứng sau khi CPU đã tăng: cộng thời gian đánh giá alarm và bốn phút khởi động thì trễ hơn nhiều so với mức tăng trong hai phút.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 3.6 Application Auto Scaling (ngoài EC2)](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#36-application-auto-scaling-ngoài-ec2)

---

## Q mock03-q75
- domain: operations
- task: 5.4
- topic: management
- services: Systems Manager, RDS, EC2, IAM
- tags: iam-policies
- difficulty: hard
- time: 144
- skills: 5.4.s5
- concept: runbook uỷ quyền và Change Calendar
- refs: D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs
- source: practice-exams/mock-03-exam.md#Q75

A company wants its first-line operators to run a database failover and application restart procedure in a production account without help from engineers. Operators must not hold permissions on Amazon RDS or Amazon EC2, and each run must be recorded with every step that was executed. The procedure must refuse to run during change freeze windows. Release managers maintain these windows in a Google Calendar and can export them as an .ics file, and a new window must not require a change to IAM policies or to the procedure itself. The procedure is written as an AWS Systems Manager Automation runbook. Which combination of actions meets these requirements? (Choose TWO.)

- A. Let the runbook run with the permissions of the operator who starts it, and grant the operators the required RDS and EC2 actions only on resources that have a specific production tag.
- B. Attach an IAM policy to the operators that denies starting the runbook when the aws:CurrentTime condition key falls within a freeze window, and add one statement for each new window.
- C. Define an assume role in the runbook that has only the permissions that its steps need, and allow the operators to start only this runbook and to pass only this role to Systems Manager.
- D. Create a State Manager association that starts the runbook on a schedule outside the freeze windows, and give the operators permission to change the schedule of the association.
- E. Import the freeze windows into an open-by-default Systems Manager Change Calendar, and add a first step to the runbook that asserts that the calendar state is OPEN before continuing.

**Answer:** C, E

**Explanation:** Đáp án C, E — A runbook assume role delegates the elevated actions without granting them to operators, and a Change Calendar assertion enforces freeze windows as data.

**Domain 5 · Task 5.4 · skill 5.4.5** (runbook uỷ quyền và Change Calendar)

**Vì sao đúng:** Khi runbook khai báo **assume role**, Automation thực hiện các bước bằng quyền của role đó, nên operator chỉ cần quyền khởi chạy đúng runbook này (kèm `iam:PassRole` giới hạn cho đúng role đó), không cần quyền RDS/EC2; lịch sử execution ghi lại từng bước. **Change Calendar** loại open-by-default chuyển sang `CLOSED` trong các event, nhập được file .ics từ Google Calendar; bước đầu dùng `aws:assertAwsResourceProperty` gọi `GetCalendarState` sẽ dừng runbook khi đang đóng băng. Thêm cửa sổ mới chỉ là cập nhật dữ liệu lịch.

**Vì sao các phương án còn lại sai:**
- **A** — Không có assume role thì runbook chạy bằng quyền của người khởi chạy, buộc phải cấp quyền RDS/EC2 cho operator, đúng điều đề cấm.
- **B** — Chặn được theo thời gian, nhưng mỗi cửa sổ đóng băng mới lại phải sửa IAM policy, trái ràng buộc.
- **D** — Association dùng để duy trì trạng thái theo lịch, không phải thủ tục chạy khi có sự cố; failover sẽ tự chạy dù không cần, và lịch không gắn với cửa sổ đóng băng.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 5.1 Systems Manager Automation (đã kiểm tra docs)](D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs)
