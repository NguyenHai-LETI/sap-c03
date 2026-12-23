# 🔗 Tra cứu 07 — Tích hợp ứng dụng và API

> Chọn kênh messaging: [1.1 §1.7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#17-chọn-dịch-vụ-messaging) và [X1 Cây 5](../X-tong-hop/X1-cay-quyet-dinh.md#cây-5--chọn-kênh-messaging). Cửa vào API: [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng).

## 1. Bảng chọn nhanh

| Yêu cầu | Chọn |
|---|---|
| Tách rời, chịu đỉnh tải, mỗi message một consumer xử lý | **Amazon SQS** |
| Một message đẩy tới nhiều nơi | **Amazon SNS** (thường SNS → nhiều SQS) |
| Định tuyến theo nội dung, sự kiện AWS và SaaS, chéo account | **Amazon EventBridge** |
| Luồng dữ liệu đọc lại được, nhiều consumer | **Kinesis Data Streams** ([08-analytics.md](./08-analytics.md#1-amazon-kinesis-data-streams)) |
| Giữ nguyên code JMS, AMQP, MQTT | **Amazon MQ** |
| Nhiều bước, có retry, chờ người duyệt | **AWS Step Functions** |

## 2. Amazon SQS

| Giới hạn | Giá trị |
|---|---|
| Message | **1 MiB** (đề cũ: 256 KB); lớn hơn thì Extended Client Library + S3, tới 2 GB |
| Retention | 4 ngày mặc định, tối đa 14 ngày |
| Visibility timeout | 30 giây mặc định, tối đa 12 giờ |
| Delay queue | 0 – 15 phút |
| Long polling | tối đa 20 giây; giảm số lần trả về rỗng và chi phí |
| FIFO | 300 TPS mỗi API; high throughput mode cao hơn nhiều |

**Bẫy:** visibility timeout ngắn hơn thời gian xử lý gây xử lý trùng. SQS standard có thể trùng và sai thứ tự, nên consumer phải idempotent.

**Đọc sâu:** [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) · [X5 §2](../X-tong-hop/X5-so-lieu-gioi-han.md#2-messaging-streaming-workflow)

## 3. Amazon SNS

| Giới hạn | Giá trị |
|---|---|
| Message | 256 KiB mặc định, nâng tới **1 MiB** bằng thuộc tính `MaximumMessageSize` |
| Subscription mỗi topic | 12,5 triệu (standard), 100 (FIFO) |
| Retry tới endpoint do AWS quản lý | 50 lần trong hơn 6 giờ |

- **Filter policy** để mỗi subscriber chỉ nhận message mình cần.
- **FIFO topic** giữ thứ tự khi giao tới SQS. Câu "SNS không có thứ tự" chỉ đúng với topic standard.

**Bẫy:** SNS không giữ message để đọc lại sau; đặt SQS phía sau mỗi consumer, kèm DLQ.

## 4. Amazon EventBridge

EventBridge hiện có **hai loại custom bus**:

| | Custom Event Bus (mới) | Custom Event Bus - Classic |
|---|---|---|
| Mô hình | Subscriber | Rule + target |
| Giữ sự kiện | 1 – 365 ngày, đọc lại từ mốc bất kỳ | Archive và replay |
| Thứ tự | **Có FIFO** theo event group | Không bảo đảm |
| Chống trùng | Cửa sổ 5 phút | Không |
| Chia sẻ chéo account | AWS RAM hoặc resource policy | Resource policy |
| AWS khuyên dùng | Ứng dụng mới | Hệ đang chạy |

- Tổng request `PutEvents` tối đa **1 MB** (tài liệu cũ: 256 KB).
- **EventBridge Pipes:** nối điểm-điểm một nguồn với một đích, có lọc và làm giàu dữ liệu.
- **EventBridge Scheduler:** hẹn giờ một lần hoặc lặp lại, gọi hơn 270 dịch vụ AWS; thay cho cron trên EC2.
- "CloudWatch Events" là tên cũ của EventBridge.

**Bẫy:** đề và đáp án viết trước khi có bus mới coi "EventBridge không bảo đảm thứ tự" là đúng. Nếu đề không nói tới Custom Event Bus mới, yêu cầu thứ tự vẫn hướng về SQS FIFO hoặc Kinesis.

**Đọc sâu:** [1.1 §5.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#51-cách-hoạt-động) · [5.4 §1.3](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#13-amazon-eventbridge-làm-hệ-thần-kinh-vận-hành)

## 5. Amazon MQ

Broker managed cho **ActiveMQ Classic** và **RabbitMQ**; ActiveMQ hỗ trợ AMQP, MQTT, OpenWire, STOMP. Chọn khi migration không muốn sửa code; ứng dụng mới nên dùng SQS, SNS. **Đọc sâu:** [1.3 §3.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#33-chọn-brokerqueue)

## 6. AWS Step Functions

| | Standard | Express |
|---|---|---|
| Thời lượng | 1 năm | 5 phút |
| Ngữ nghĩa | Exactly-once | At-least-once (async) |
| Hợp với | Nghiệp vụ dài, duyệt tay, thanh toán | Tần suất cao, ngắn, idempotent |

**Đọc sâu:** [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) · [3.1 §2.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa) · [X3 §11](../X-tong-hop/X3-so-sanh-dich-vu.md#11-step-functions-standard-express-và-lambda-durable-functions)

## 7. Amazon API Gateway

| | REST API | HTTP API | WebSocket API |
|---|---|---|---|
| Chọn khi | API key, throttle theo client, validate request, cache, WAF, **private endpoint** | API đơn giản, cần rẻ | Hai chiều, thời gian thực |
| Timeout tích hợp | 29 giây (Regional và private xin nâng được) | 30 giây | — |
| Payload | 10 MB | 10 MB | 128 KB, frame 32 KB |
| Kết nối | — | — | tối đa 2 giờ, idle 10 phút |

- **Giá bậc đầu theo ví dụ của AWS:** REST $3,50/triệu, HTTP $1,00/triệu request.
- **Throttle:** 10.000 request/giây mỗi account mỗi Region, dùng chung mọi loại API.
- **Cache** (REST): TTL mặc định 300 giây, tối đa 3.600 giây.
- **Endpoint** của REST: edge-optimized, Regional, private.
- **VPC link V2** cho phép REST API gọi vào ALB trong VPC; ghi chú "REST bắt buộc qua NLB" đã cũ.

**Bẫy:** việc dài hơn timeout thì trả về ngay và xử lý bất đồng bộ (SQS, Step Functions), đừng trông vào nâng timeout.

**Đọc sâu:** [1.1 §12.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api) · [5.4 §2.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding) · [X3 §6](../X-tong-hop/X3-so-sanh-dich-vu.md#6-alb-nlb-gwlb-api-gateway-cloudfront)

## 8. AWS AppSync

GraphQL và Pub/Sub API managed: một endpoint gộp nhiều nguồn dữ liệu, đẩy cập nhật thời gian thực. Tên không còn trong danh sách C03 nhưng vẫn có thể gặp trong phương án ([X6 §4.3](../X-tong-hop/X6-diem-moi-c03.md#43-nhóm-vắng-tên-nhưng-aws-không-nói-bỏ)).

## 9. Mẫu tích hợp hay gặp

| Mẫu | Luồng |
|---|---|
| Fan-out | Producer → SNS → nhiều SQS → consumer độc lập |
| Đệm tải | API Gateway → SQS → Lambda → database |
| Web serverless | CloudFront → S3 (tĩnh) và API Gateway → Lambda → DynamoDB, đăng nhập bằng Cognito |
| Quy trình đơn hàng | EventBridge → Step Functions → các dịch vụ |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [SQS message quotas](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)
- [SQS delay queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-delay-queues.html)
- [SQS long polling](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html)
- [SNS quotas](https://docs.aws.amazon.com/general/latest/gr/sns.html)
- [SNS message lớn](https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html)
- [SNS delivery retries](https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html)
- [SNS FIFO ordering](https://docs.aws.amazon.com/sns/latest/dg/fifo-topic-message-ordering.html)
- [SNS message filtering](https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html)
- [EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html)
- [EventBridge Custom Event Bus](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html)
- [Custom Event Bus: thứ tự](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html)
- [Custom Event Bus: chia sẻ](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-sharing.html)
- [EventBridge PutEvents](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-putevents.html)
- [EventBridge archive](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html)
- [EventBridge Pipes](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html)
- [EventBridge Scheduler](https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html)
- [Amazon MQ](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html)
- [Amazon MQ for ActiveMQ](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/working-with-activemq.html)
- [Step Functions workflow types](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html)
- [REST hay HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)
- [API Gateway account quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html)
- [REST API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)
- [HTTP API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html)
- [WebSocket API quotas](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html)
- [API caching](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html)
- [REST API private integration](https://docs.aws.amazon.com/apigateway/latest/developerguide/getting-started-with-private-integration.html)
- [Endpoint types](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-endpoint-types.html)
- [API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/)
- [AppSync](https://docs.aws.amazon.com/appsync/latest/devguide/what-is-appsync.html)
- [REST API private integration với ALB](https://docs.aws.amazon.com/apigateway/latest/developerguide/private-integration.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
