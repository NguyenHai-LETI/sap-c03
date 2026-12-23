# 🔢 X5 — Số liệu và giới hạn cần nhớ (SAP-C03)

> Tổng hợp mọi con số có ý nghĩa cho đề thi mà các file task đã nêu: quota, timeout, kích thước, thời lượng, retention, throughput, SLA, thời gian lưu tối thiểu, RTO/RPO điển hình và quy tắc giá "nhớ nhanh". Mỗi dòng trỏ về mục gốc để đọc ngữ cảnh. Nguồn sự thật là docs/pricing page của AWS tại thời điểm viết (2026-12-23); **quota có thể đổi** nên đề thi có thể dùng con số cũ (xem [mục 13](#13-số-liệu-thay-đổi-gần-đây)).

## 📋 Mục lục

1. [Compute, serverless, container](#1-compute-serverless-container)
2. [Messaging, streaming, workflow](#2-messaging-streaming-workflow)
3. [Mạng và hybrid](#3-mạng-và-hybrid)
4. [Lưu trữ](#4-lưu-trữ)
5. [Database](#5-database)
6. [Data lake, analytics](#6-data-lake-analytics)
7. [AI/ML (Bedrock, AgentCore, SageMaker AI)](#7-aiml-bedrock-agentcore-sagemaker-ai)
8. [Identity, bảo mật, mã hoá, governance](#8-identity-bảo-mật-mã-hoá-governance)
9. [Migration, DR, backup, business continuity](#9-migration-dr-backup-business-continuity)
10. [IaC, CI/CD, observability, vận hành](#10-iac-cicd-observability-vận-hành)
11. [Mô hình giá và quy tắc chi phí](#11-mô-hình-giá-và-quy-tắc-chi-phí)
12. [Thang RTO/RPO điển hình](#12-thang-rtorpo-điển-hình)
13. [Số liệu thay đổi gần đây](#13-số-liệu-thay-đổi-gần-đây)
14. [Chênh lệch giữa các file task và giá trị đã kiểm chứng](#14-chênh-lệch-giữa-các-file-task-và-giá-trị-đã-kiểm-chứng)

**Quy ước.** Cột *Ghi chú* ghi "nâng được" hoặc "cứng" chỉ khi file task hoặc docs nói rõ; không ghi nghĩa là file task không nêu. Ký hiệu "(đã kiểm chứng 12/2026)" nghĩa là giá trị được đối chiếu lại với trang docs AWS khi soạn X5. Số có dấu chấm là hàng nghìn kiểu Việt (1.000 = một nghìn), dấu phẩy là phần thập phân.

---

# 1. Compute, serverless, container

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Lambda | Timeout tối đa mỗi lần gọi (event function) | **30 phút** (1.800 s) | Đã kiểm chứng 12/2026; trước 11/2026 là 15 phút (đề cũ vẫn ghi 15) | [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) |
| Lambda Managed Instances | Timeout khi gọi async/ESM | tới **90 phút** (5.400 s) | Đã kiểm chứng; ngoại lệ Amazon MQ, DocumentDB | [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) |
| Lambda | Concurrent executions mỗi Region | **1.000** mặc định | Nâng được (tới hàng chục nghìn) | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | Giới hạn request/giây (sync) | **10 × concurrency** | Hàm chạy dưới 100 ms vẫn có thể bị throttle dù concurrency chưa đầy | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | Tốc độ scale mỗi function | **1.000 execution environment / 10 giây** | Đã kiểm chứng | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | Provisioned concurrency | Loại bỏ cold start; có phí; áp theo version/alias | Tự động hoá bằng Application Auto Scaling | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | Concurrency dành cho hàm không reserved | Luôn chừa **100** đơn vị | Reserved concurrency trừ vào quota account | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | Bộ nhớ | 128 MB – **10.240 MB** | 1.769 MB ≈ 1 vCPU (đã kiểm chứng; Kotori0201 ghi 2 vCPU là sai, STYLE §3) | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| Lambda | `/tmp` | tối đa **10.240 MB**, tạm thời | Không dựa vào để giữ state | [1.1 §2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#2-ứng-dụng-stateless-và-externalized-state) |
| Lambda | Payload gọi sync / async | **6 MB** / **1 MB** (đã kiểm chứng) | Streamed response 200 MB | [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) |
| Lambda | Gói .zip / container image | **50 MB** zipped (API), **250 MB** unzipped; image **10 GB** | Đã kiểm chứng; số layer tối đa 5 | [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) |
| Lambda durable functions | `ExecutionTimeout` mặc định / tối đa | 24 giờ / **366 ngày** (31.622.400 s) | Giới hạn cả durable execution, khác function timeout | [1.1 §4.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#43-lambda-durable-functions-mới) |
| Lambda durable functions | `RetentionPeriodInDays` | mặc định 14, tối đa 90 | Giữ lịch sử/checkpoint sau khi kết thúc | [1.1 §4.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#43-lambda-durable-functions-mới) |
| Lambda durable functions | Quota mỗi execution | **30.000** operation · **100 MB** checkpoint tích luỹ · **1 MB**/operation | Đã kiểm chứng; không nâng được | [1.1 §4.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#43-lambda-durable-functions-mới) |
| Lambda | Retry async khi hàm lỗi | thử lại thêm **2 lần** (chờ ~1 phút rồi 2 phút) | Giảm được 0–2 lần | [5.4 §4.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#45-lambda-retry-policies-đã-kiểm-tra-docs) |
| Lambda | Retry async khi throttle 429/5xx hệ thống | tới **6 giờ**, backoff 1 giây tăng tới tối đa 5 phút | Event về hàng đợi nội bộ | [5.4 §4.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#45-lambda-retry-policies-đã-kiểm-tra-docs) |
| Lambda | Chi phí | **$0,20/triệu request** + GB-giây; free tier 1 triệu request + 400.000 GB-giây/tháng | Managed Instances: $0,20/triệu + ~15% phụ phí trên giá EC2, không tính duration | [3.1 §2.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#23-lambda-fargate-ec2-điểm-giao-nhau-chi-phí) |
| CloudFront Functions | Kích thước mã / bộ nhớ | **10 KB** / **2 MB** | Cứng (đã kiểm chứng) | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| CloudFront Functions | Số hàm / account | **100** | Đã kiểm chứng | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| CloudFront Functions | Network call | **1** call/lần gọi, timeout **1 giây**, body ≤ 10 KB | Đã kiểm chứng; không có body request | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| CloudFront KeyValueStore | Khoá / giá trị / store | **512 B** / **1 KB** / **5 MB** | Đã kiểm chứng | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| Lambda@Edge | Timeout | **30 giây** (bảng quota hiện hành, mọi event) | Tài liệu cũ ghi viewer event 5 giây | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| Lambda@Edge | Gói nén / response sinh ra | **50 MB** / viewer **40 KB**, origin **1 MB** | Đã kiểm chứng | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| Lambda@Edge | Include Body | viewer request cắt ở 40 KB, origin request ở 1 MB | Phải tạo ở **us-east-1**, dùng số version | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| CloudFront | Mỗi distribution | **250.000 rps**, **150 Gbps**, response timeout origin **1–120 giây** | Nâng được; đã kiểm chứng; cache tối đa 50 GB/object | [1.1 §11.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#113-các-tính-năng-edge-khác-thường-kèm-theo) |
| API Gateway | Throttle account mỗi Region | **10.000 RPS**, burst bucket **5.000** | Nâng được RPS; một số Region mới chỉ 2.500/1.250; đã kiểm chứng | [5.4 §2.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding) |
| API Gateway REST | Timeout tích hợp | mặc định/tối đa ban đầu **29 giây** | Regional/private nay xin nâng quá 29 s được, edge-optimized thì không | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| API Gateway REST | Payload | **10 MB** | Không nâng được | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| API Gateway WebSocket | Idle timeout / kết nối tối đa | **10 phút** / **2 giờ** | Client phải tự reconnect | [1.1 §12.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api) |
| API Gateway WebSocket | Message / frame | **128 KB** / **32 KB** | Vượt thì đóng mã 1009 | [1.1 §12.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api) |
| API Gateway WebSocket | Kết nối mới | **500/giây/account** | Nâng được | [1.1 §12.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api) |
| ALB | Idle timeout | mặc định **60 giây** (1–4.000) | WebSocket cần keep-alive | [1.1 §10.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#102-tối-ưu-theo-mẫu-sử-dụng) |
| Step Functions | Thời lượng tối đa | Standard **1 năm** · Express **5 phút** | Loại workflow không đổi được sau khi tạo | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Ngữ nghĩa | Standard exactly-once · Express async at-least-once, sync at-most-once | Express không có `.sync`/callback | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Lịch sử Standard | tối đa **25.000 event**/execution, giữ **90 ngày** | Bẫy vòng lặp vô hạn | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Payload mỗi state | **256 KiB** | Dữ liệu lớn để ở S3 | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Distributed Map | tới **10.000** child song song | Standard dispatch 100 exec/giây, Express 1.000/giây | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Redrive | execution Standard thất bại trong **14 ngày** | | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| Step Functions | Express quy mô | hơn **100.000** thực thi/giây | Standard tính theo state transition | [3.1 §2.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#22-step-functions-standard-vs-express-giá-và-ngữ-nghĩa) |
| ECR | Replication | tối đa **25** rule, **25** đích duy nhất; chỉ **một chặng** | Lifecycle/permission policy không được sao chép | [1.1 §8.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability) |
| ECR | Pull-through cache | kiểm tra bản mới mỗi **24 giờ** | Lambda không kéo image qua pull-through | [1.1 §8.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability) |
| ECR | Lifecycle policy | hiệu lực trong **24 giờ**; preview trước | Ví dụ giữ 10 image prod mới nhất | [1.1 §8.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy) |
| ECR | Signing rule (managed signing) | tối đa **10** rule/registry | Signing profile cùng Region với registry | [5.2 §2.4](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#24-ký-artifact-codeimage-signing) |
| EKS Auto Mode | Vòng đời node | tối đa **21 ngày** | Node AMI bất biến (Bottlerocket) | [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) |
| EKS HPA | Cửa sổ ổn định scale-down | mặc định **300 giây** | HPA không tự thêm node | [1.1 §9.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter) |
| EKS Pod Identity | Giới hạn mở rộng | docs ghi **5.000** association/cluster; IRSA bị trần mặc định **100** OIDC provider/account | Chỉ Linux EC2 node, không Fargate | [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) |
| ECS Service Connect | Phạm vi | trong từng Region, không xuyên Region | | [4.2 §6.3](../D4-resilience-migration/4.2-disaster-recovery.md#63-các-yếu-tố-cần-đồng-bộ-giữa-cluster) |
| App Mesh | Hết hỗ trợ | **30/09/2026** | Chuyển sang Service Connect/VPC Lattice | [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) |
| ECS Managed Instances / Express Mode | Ra mắt | **30/09/2025** / **21/11/2025** | | [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) |
| Cognito | User pool mỗi Region · app client/pool · group/pool · custom attribute/pool | **1.000** · **1.000** · **10.000** · **50** | Nâng được cho user pool | [1.1 §13.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#132-tenant-context-với-amazon-cognito) |
| EC2 Spot | Thông báo gián đoạn | **2 phút** | Có thêm Rebalance Recommendation | [3.1 §1.5](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt) |
| EC2 Auto Scaling | Health check grace period | console **300 giây**, CLI/SDK **0 giây** | | [5.4 §3.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#35-các-tính-năng-đi-kèm-quyết-định-chất-lượng-scaling) |
| EC2 Auto Scaling | Lifecycle hook | timeout mặc định **1 giờ**; trần **48 giờ hoặc 100 × heartbeat** (lấy nhỏ hơn) | Kết quả CONTINUE/ABANDON | [5.4 §3.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#35-các-tính-năng-đi-kèm-quyết-định-chất-lượng-scaling) |
| EC2 Auto Scaling | Instance refresh | min healthy mặc định **90%**, max 100%; checkpoint delay 1 giờ (mặc định tắt) | | [5.4 §3.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#35-các-tính-năng-đi-kèm-quyết-định-chất-lượng-scaling) |
| EC2 Auto Scaling | Predictive scaling | cần **≥ 24 giờ** dữ liệu, dùng tới **14 ngày**, dự báo **48 giờ**, cập nhật mỗi **6 giờ** | | [5.4 §3.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#34-predictive-scaling-đã-kiểm-tra-docs) |
| Compute Optimizer | Cửa sổ dữ liệu | **14 ngày** mặc định; enhanced infrastructure metrics (trả phí) **93 ngày** | Memory cần CloudWatch agent | [3.1 §3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#31-aws-compute-optimizer) |

---

# 2. Messaging, streaming, workflow

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| SQS | Visibility timeout | mặc định **30 giây**, tối đa **12 giờ** | Nên lớn hơn timeout Lambda (thực hành ≈ 6×) | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS | Retention | mặc định **4 ngày**, tối đa **14 ngày** | | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS | Kích thước message | **1 MiB**; payload lớn dùng Extended Client Library (S3) tới **2 GB** | | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS | Batch · long polling | tối đa **10** message · tối đa **20 giây** | | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS FIFO | Dedup | cửa sổ **5 phút** | Retry sau 5 phút vẫn cần consumer idempotent | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS FIFO | Throughput chuẩn | **300 TPS**/API/partition (3.000 msg/s với batch 10) | | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS FIFO | High throughput mode | tới **70.000 TPS** (700.000 msg/s batch) ở us-east-1/us-west-2/eu-west-1 | Region khác thấp hơn | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| SQS FIFO | In-flight tối đa | **120.000** message | | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| EventBridge | Global endpoints RTO/RPO | khoảng **360 giây** (tối đa 420) | Cần Route 53 health check, bus cùng tên/account hai Region | [1.1 §5.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#51-cách-hoạt-động) |
| EventBridge | Retry mặc định tới target | tới **24 giờ**, tối đa **185 lần**, backoff + jitter | Cấu hình được theo target | [5.4 §1.3](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#13-amazon-eventbridge-làm-hệ-thần-kinh-vận-hành) |
| Kinesis Data Streams | Retention | mặc định **24 giờ**, tối đa **365 ngày** | Record tối đa 10 MiB | [1.1 §1.5](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#15-kinesis-data-streams-log-có-thứ-tự-theo-shard) |
| Kinesis Data Streams | Provisioned mỗi shard | ghi **1 MB/s**, **1.000 record/s**; đọc **2 MB/s** | | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Kinesis Data Streams | On-demand Standard | chịu tối đa **2× đỉnh 30 ngày trước**; tăng quá thế trong ~15 phút có thể throttle | Stream mới mặc định 4 MB/s ghi, 8 MB/s đọc; tới 10 GB/s ở vài Region | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Kinesis Data Streams | Enhanced fan-out | tới **20** consumer/stream (**50** ở On-demand Advantage) | Mỗi consumer 2 MB/s/shard riêng | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Kinesis Data Streams | On-demand Advantage | cam kết tối thiểu **25 MiB/s** ingest + 25 MiB/s retrieval | | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Lambda ESM (stream) | `ParallelizationFactor` | **1–10** batch song song mỗi shard | Vẫn giữ thứ tự theo partition key | [1.1 §1.5](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#15-kinesis-data-streams-log-có-thứ-tự-theo-shard) |
| MSK Serverless | Xác thực | chỉ **IAM**, không Kafka ACL | | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Glue streaming | Cửa sổ mặc định | **100 giây**; dùng checkpoint, không bookmark | | [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) |

---

# 3. Mạng và hybrid

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Direct Connect | Dedicated connection | **1, 10, 100, 400 Gbps** | Hosted connection do partner cấp | [1.3 §1.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm) |
| Direct Connect | VIF trên 1 dedicated connection/LAG | **50** private+public, **4** transit, tổng **51** | Transit VIF nâng được | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | LAG | tối đa **4** connection (dưới 100G) hoặc **2** (100G); **10** LAG/Region | | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | Route/phiên BGP (private/transit) | **100** IPv4 + 100 IPv6 mặc định, nâng tới **1.000** | Vượt thì BGP DOWN; public VIF 1.000 cứng | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | Prefix TGW → on-prem (transit VIF) | **200** | | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | DX gateway/account · VGW/DXGW · DXGW/TGW · VIF/DXGW | **200** · **20** · **20** · **30** | | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | MACsec | 10G: GCM-AES-256/XPN-256; 100G/400G: XPN-256; chỉ dedicated 10/100/400G | Không hosted, không end-to-end | [1.3 §1.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#12-số-liệu-và-giới-hạn-quan-trọng-đã-đối-chiếu-docs-122026) |
| Direct Connect | SLA theo mô hình | **Maximum resiliency 99,99%**, **High resiliency 99,9%** | Max: thiết bị riêng ở ≥ 2 location | [1.3 §1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit) |
| Site-to-Site VPN | Băng thông | **1,25 Gbps**/tunnel; **5 Gbps** large bandwidth (chỉ TGW/Cloud WAN) | ECMP chỉ trên TGW; một flow dính một tunnel | [1.3 §1.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#15-site-to-site-vpn) |
| Site-to-Site VPN | PPS · MTU | **140.000** (400.000 large) · **1446** byte, MSS 1406 | Không jumbo, không PMTUD | [1.3 §1.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#15-site-to-site-vpn) |
| VPN Concentrator | Sức chứa | tới **100** site/attachment TGW, mỗi site ≤ 100 Mbps | Ra mắt 11/2025; chỉ BGP + TGW | [1.3 §1.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#15-site-to-site-vpn) |
| Transit Gateway | Attachment · route table · route tổng | **5.000** · **20** · **10.000** | | [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| Transit Gateway | Băng thông VPC attachment | tới **100 Gbps**/AZ/hướng | | [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| Transit Gateway | Peering attachment | **50**/TGW; chỉ route tĩnh | | [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| Transit Gateway | 1:1 NAT (overlapping CIDR) | **50** rule/attachment, **1.000** rule/TGW | | [1.4 §1.6](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập) |
| VPC | CIDR IPv4 / IPv6 mỗi VPC | **5** mặc định, nâng tới **50** mỗi loại | Primary /16 đến /28 | [1.4 §2.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr) |
| VPC | IPv6 | VPC **/56**, subnet **/64** | IPv6-only subnet cần Nitro; DNS64 prefix `64:ff9b::/96` | [1.4 §2.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr) |
| Route 53 | Weighted | trọng số **0–255** | Cả bằng 0 thì chia đều | [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) |
| Route 53 | Geoproximity bias | **−99 … +99** | | [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) |
| Route 53 | Health check endpoint | interval **30 giây** (chuẩn) hoặc **10 giây** (nhanh, tốn hơn) | Failover phụ thuộc TTL | [4.2 §4.2](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover) |
| Global Accelerator | Traffic dial · endpoint weight | **0–100%** · **0–255** | Failover không phụ thuộc DNS TTL | [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) |
| Route 53 Resolver | Rule/Region · liên kết rule–VPC/Region | **1.000** · **2.000** | | [1.3 §4.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#42-giới-hạn-và-thông-số-đã-kiểm-chứng) |
| Route 53 Resolver | Truy vấn UDP/giây/IP trong endpoint | tới ~**10.000**; thấp tới **1.500** nếu có connection tracking | | [1.3 §4.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#42-giới-hạn-và-thông-số-đã-kiểm-chứng) |
| Route 53 | VPC gắn một PHZ | **300**; nhiều hơn dùng Profiles | | [1.3 §4.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#42-giới-hạn-và-thông-số-đã-kiểm-chứng) |
| Route 53 Profiles | Giới hạn | **5** Profile/account/Region · **1.000** VPC/Profile · **2** Profile/VPC · 5 rule group DNS Firewall, 1.000 Resolver rule, 5.000 PHZ mỗi Profile | | [1.3 §4.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#42-giới-hạn-và-thông-số-đã-kiểm-chứng) |
| Route 53 Global Resolver | GA | **03/2026** | Resolver anycast cho chi nhánh/thiết bị từ xa | [1.3 §4.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#45-route-53-resolver-dns-firewall-profiles-và-global-resolver) |
| NLB / ALB | NLB | L4, mTLS trên TLS listener, IP tĩnh/AZ | Cross-zone mặc định tắt trên NLB | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |

---

# 4. Lưu trữ

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| S3 | Request rate mỗi partitioned prefix | **3.500** PUT/COPY/POST/DELETE · **11.000** GET/HEAD mỗi giây | Đã kiểm chứng; tài liệu cũ ghi 5.500 GET | [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) |
| S3 | Object · multipart | tối đa **48,8 TiB** (tài liệu cũ: 5 TB); multipart khuyến nghị từ ~100 MB, bắt buộc > **5 GB** | | [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) |
| S3 | Thời gian lưu tối thiểu | Express One Zone **1 giờ** · Standard-IA, One Zone-IA **30 ngày** · Glacier Instant/Flexible **90 ngày** · Deep Archive **180 ngày** | Xoá/chuyển sớm vẫn tính phí phần còn lại | [3.4 §1.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#11-các-storage-class-của-s3-thời-gian-lưu-tối-thiểu-và-phí-truy-xuất-theo-trang-storage-classes) |
| S3 | Retrieval Glacier | Flexible: phút–giờ (Bulk ~5–12 giờ, miễn phí) · Deep Archive ~**12–48 giờ** | Instant Retrieval: ms | [3.4 §1.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#11-các-storage-class-của-s3-thời-gian-lưu-tối-thiểu-và-phí-truy-xuất-theo-trang-storage-classes) |
| S3 Lifecycle | Object nhỏ | **< 128 KB** mặc định không chuyển class (từ 9/2024) | Dùng `ObjectSizeGreaterThan/LessThan` | [3.4 §1.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#13-s3-lifecycle-các-ràng-buộc-hay-ra-đề) |
| S3 Lifecycle | Metadata archive | Glacier Flexible/Deep Archive thêm **40 KB**/object (8 KB tính Standard + 32 KB tính Glacier) | Gom file nhỏ trước khi archive | [3.4 §1.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#13-s3-lifecycle-các-ràng-buộc-hay-ra-đề) |
| S3 Lifecycle | Chuỗi chuyển class | không chuyển tiếp **trước** hết thời gian tối thiểu (ví dụ GIR ngày 4 → Deep Archive ≥ ngày 94) | | [3.4 §1.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#13-s3-lifecycle-các-ràng-buộc-hay-ra-đề) |
| S3 Replication Time Control | SLA | **99,99%** object trong **15 phút** | Phụ phí; Versioning bắt buộc | [4.2 §1.5](../D4-resilience-migration/4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo) |
| S3 Object Lock | Variable retention (mới) | event hold + duration **1–36.500 ngày** | Mới 09/2026 | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| EBS gp3 | Kích thước · IOPS · throughput tối đa | **1 GiB–64 TiB** · **80.000** · **2.000 MiB/s** | Đã kiểm chứng 12/2026; baseline miễn phí 3.000 IOPS + 125 MiB/s; Outposts vẫn 16 TiB/16.000/1.000; **file 1.5 ghi 16.000/1.000 là số cũ** | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| EBS gp3 | Tỷ lệ cấp thêm | tối đa **500 IOPS/GiB**; throughput 0,25 MiB/s mỗi IOPS | Max IOPS cần ≥ 160 GiB | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| EBS gp2 | IOPS · throughput · kích thước | **3 IOPS/GiB** (100–**16.000**, đạt ở 5.334 GiB) · **250 MiB/s** · 1 GiB–16 TiB | Volume < 1 TiB burst tới 3.000 IOPS | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| EBS io2 Block Express | IOPS · throughput · kích thước · độ bền | **256.000** · **4.000 MiB/s** · 64 TiB · **99,999%** | Multi-Attach (io1/io2) cùng AZ | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| EBS HDD (st1/sc1) | IOPS · throughput | 500/250 · 500/250 MiB/s | Không boot | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| EBS snapshot | Archive tier | rẻ hơn tới **75%**; chỉ cho snapshot giữ **≥ 90 ngày** | Thành full snapshot | [3.4 §2.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#24-snapshot-và-dọn-rác-ebs) |
| EBS Fast Snapshot Restore | Giá | DSU-giờ ($0,75/snapshot/AZ/giờ, ví dụ) | Chỉ bật khi cần | [3.4 §2.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#24-snapshot-và-dọn-rác-ebs) |
| EBS Recycle Bin | Retention rule | **1–365 ngày**; **250** rule/Region; 50 cặp tag/rule; rule lock unlock delay **7–30 ngày** | | [4.3 §4.4](../D4-resilience-migration/4.3-business-continuity.md#44-một-số-biện-pháp-khác-chống-xoá-nhầm) |
| EFS | Throughput mode | Elastic (khuyến nghị), Provisioned, Bursting (baseline 50 KiB/s mỗi GiB) | Elastic hợp tỉ lệ trung bình/đỉnh ≤ 5% | [1.5 §5.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#54-efs) |
| FSx for NetApp ONTAP | Giao thức | NFS, SMB, iSCSI, NVMe | Xem 1.5 | [1.5 §5.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) |

---

# 5. Database

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Aurora | Storage | **6 bản/3 AZ**, tự tăng tới **256 TiB** | Aurora PostgreSQL 15.13+/16.9+/17.5+, Aurora MySQL 3.10+; bản cũ hơn 128 TiB | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| Aurora | Reader tối đa | **15** Aurora Replica | RDS read replica tới 15, kể cả Oracle/SQL Server (AWS lưu ý trễ khi vượt 5) | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| Aurora Global Database | Region phụ | tối đa **10** secondary (1 primary + 10) | Đã kiểm chứng; tài liệu cũ ghi 5; secondary tới **16** reader | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| Aurora Global Database | Replication · RPO · RTO | độ trễ thường **< 1 giây**; RPO giây; RTO phút | Bất đồng bộ; **switchover** RPO = 0, **failover** RPO > 0 | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| Aurora Global Database | Switchover | ngưng ngắn, thường **< 30 giây** | | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| Aurora PostgreSQL Global | `rds.global_db_rpo` | **≥ 20 giây** | Vượt ngưỡng thì primary tạm dừng commit | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| RDS / Aurora | Failover | RDS Multi-AZ thường **60–120 giây**; Aurora thường **< ~1 phút** | | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| Aurora Serverless v2 | Auto-pause | min 0 ACU; idle timeout **5 phút–1 ngày**; resume ~**15 giây** | Không tính phí instance khi pause | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| Aurora Serverless v2 | Bước ACU | **0,5** | | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| Aurora | I/O-Optimized | instance **+~30%**, storage **~2,25×**, không tính I/O | Xem xét khi I/O ≥ ~25% chi phí; đổi tối đa 1 lần/30 ngày | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| Aurora DSQL | Thiết kế | **99,999%** đa Region | Active-active, optimistic concurrency | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| RDS | Stop | tự khởi động lại sau **7 ngày** | | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| DynamoDB | Item tối đa | **400 KB** | | [1.5 §3.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) |
| DynamoDB | LSI | collection tối đa **10 GB** | LSI tạo lúc tạo bảng | [1.5 §3.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) |
| DynamoDB global tables | SLA · replication | **99,999%** · MREC bất đồng bộ, last-writer-wins, thường 0,5–2,5 giây | | [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| DynamoDB global tables MRSC | Số Region | đúng **3** (3 replica hoặc 2 replica + 1 witness) | RPO = 0, strong read; không TTL/LSI/transactions | [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| DynamoDB | PITR | tối đa **35 ngày** | Global tables không thay backup | [4.3 §4.4](../D4-resilience-migration/4.3-business-continuity.md#44-một-số-biện-pháp-khác-chống-xoá-nhầm) |
| DynamoDB | Table class IA | storage rẻ ~**60%**, throughput đắt ~**25%** | Chọn IA khi storage ≥ ~50% chi phí bảng; đổi tối đa 2 lần/30 ngày | [3.4 §3.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#31-dynamodb) |
| DAX | Node · TTL mặc định | tối đa **11** node · **5 phút** | Ghi bỏ qua DAX trong global tables | [1.5 §6.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#64-dax-dynamodb-accelerator) |
| Timestream for LiveAnalytics | Trạng thái | đóng cho khách mới từ **20/06/2025** | InfluxDB là hướng mới | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| QLDB | Trạng thái | đã ngừng hỗ trợ (2025) | Chỉ làm đáp án nhiễu | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |

---

# 6. Data lake, analytics

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| S3 Tables / Iceberg | Compaction, snapshot cleanup | tự động trên S3 Tables | Iceberg thường: tự chạy OPTIMIZE | [1.5 §1.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables) |
| S3 Vectors | Chiều vector · kiểu | **1–4.096**, float32 | ≤ 1 KB metadata tuỳ chỉnh, 35 key/vector trong KB | [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) |
| OpenSearch (vector store cho KB) | Điều kiện | domain **public access**; k-NN engine ≥ **2.13** (binary ≥ **2.16**) | | [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) |

---

# 7. AI/ML (Bedrock, AgentCore, SageMaker AI)

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Bedrock | Service tier Priority · Flex | **+75%** · **−50%** so với Standard | Theo trang giá | [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock) |
| Bedrock | Reserved tier | kỳ hạn **1 hoặc 3 tháng**; tối thiểu **100.000** input TPM + **10.000** output TPM; mục tiêu uptime **99,5%** | Mua qua account team; tràn sang Standard | [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock) |
| Bedrock | Batch inference | rẻ hơn **50%** so với on-demand (model hỗ trợ) | Không dùng với provisioned model, không prompt caching | [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock) |
| Bedrock | Provisioned Throughput | model unit theo giờ; cam kết không/**1 tháng**/**6 tháng** | Bắt buộc cho custom model; không dùng với batch | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |
| Bedrock | Prompt caching | TTL **5 phút** (1 giờ ở một số model); tối thiểu 512–4.096 token/checkpoint | Chỉ on-demand | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |
| Bedrock | Cross-Region inference | rẻ hơn khoảng **10%** (global profile) | Dùng geographic nếu có ràng buộc residency | [3.2 §5.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs) |
| Bedrock | Model invocation logging | **mặc định tắt**; body > **100 KB** và nhị phân tách sang S3 | Đích cùng account + Region | [2.3 §3.5](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi) |
| Bedrock Knowledge Bases | Chunk mặc định | ~**300 token** | | [1.2 §4.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#42-ingestion) |
| Bedrock Guardrails | Denied topic | định nghĩa tối đa **1.000** ký tự (Standard) / **200** (Classic) | | [2.5 §1.1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#11-các-lớp-bảo-vệ-của-amazon-bedrock-guardrails) |
| Bedrock Guardrails | Contextual grounding | ngưỡng **0–0,99** | Chỉ đánh giá output | [2.5 §1.1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#11-các-lớp-bảo-vệ-của-amazon-bedrock-guardrails) |
| Bedrock Model Distillation | Dữ liệu sinh bởi teacher | tối đa ~**15.000** cặp | Giá on-demand của teacher | [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock) |
| AgentCore Runtime | Phiên tối đa · payload | **8 giờ** (microVM) hoặc 14 ngày (Instances) · **100 MB** | Mỗi session một microVM | [1.2 §2.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) |
| SageMaker AI Serverless Inference | RAM · concurrency | **1–6 GB** · **200**/endpoint, **50** endpoint/Region | Không GPU, không Multi-Model Endpoint | [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) |
| SageMaker AI Async Inference | Payload · thời gian | tới **1 GB** · tới **1 giờ** | Scale về 0 được | [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) |
| SageMaker AI Batch Transform | `MaxPayloadInMB` | ≤ **100 MB** | Mỗi file S3 một instance | [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) |
| SageMaker AI Savings Plans | Giảm giá | tới **64%** | Phủ Training và Inference | [3.1 §4.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai) |

---

# 8. Identity, bảo mật, mã hoá, governance

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| IAM Identity Center | Access token SCIM | hiệu lực **1 năm**; nhắc từ **90 ngày** trước | Hết hạn thì đồng bộ dừng | [2.1 §1.3](../D2-bao-mat-governance/2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài) |
| STS | Thời lượng AssumeRole / SAML / WebIdentity | mặc định **1 giờ**; tối đa = max session duration của role (**1–12 giờ**) | Min 15 phút | [2.1 §3.2](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy) |
| STS | Role chaining | tối đa **1 giờ** | Cứng | [2.1 §3.2](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy) |
| STS | GetSessionToken / GetFederationToken | mặc định **12 giờ**, tối đa **36 giờ** | Gọi bằng root user thì tối đa 1 giờ | [2.1 §3.2](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy) |
| IAM Roles Anywhere | Chứng chỉ end-entity | X.509 v3, chữ ký ≥ SHA-256 | MD5/SHA-1 bị từ chối | [2.1 §5.1](../D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp) |
| Organizations | Số account mặc định | **10**; nâng tới **50.000** qua Service Quotas | Tạo đồng thời **5** account; đóng tối đa 20% hoặc **250**/30 ngày | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| Organizations | OU | lồng tối đa **5** cấp; **2.000** OU/org | | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| Organizations | SCP gắn trực tiếp / kích thước | **10** policy/target · **10.240** ký tự | Policy kế thừa không tính | [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) |
| Organizations | RCP gắn trực tiếp / kích thước | **5** (kể cả `RCPFullAWSAccess`) · **5.120** ký tự | Đã kiểm chứng | [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) |
| Organizations | Số SCP tối đa/org | **10.000** | | [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) |
| CloudTrail Lake | Retention | tối đa **3.653 ngày** (gói 1 năm mở rộng) hoặc **2.557 ngày** (gói 7 năm) | Không nhận khách mới từ **31/05/2026** | [2.3 §3.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake) |
| Control Tower | Landing zone 4.0 | **17/11/2025** | Bucket Config/CloudTrail chuyên dụng | [2.3 §2.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40) |
| AWS Security Hub (mới) | GA | **02/12/2025** | Đi cùng Security Hub CSPM | [2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi) |
| AWS European Sovereign Cloud | GA | **15/01/2026** (Brandenburg) | Partition riêng | [2.4 §2.2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng) |
| KMS | AWS managed key rotation | tự động mỗi năm (~**365 ngày**), không tắt được | | [2.2 §1.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#11-các-loại-khoá-và-nơi-sinh-key-material) |
| KMS | Customer managed symmetric rotation | mặc định **365 ngày**; tuỳ chỉnh qua `RotationPeriodInDays` | Chỉ key material `AWS_KMS` | [2.2 §1.6](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws) |
| KMS | Custom key store | tối đa **10**/account/Region (CloudHSM + XKS) | XKS: chỉ AES-256, không MRK/auto rotation | [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store) |
| KMS | Xoá key | chờ **7–30 ngày** | Dùng SCP chặn `ScheduleKeyDeletion` | [4.3 §4.4](../D4-resilience-migration/4.3-business-continuity.md#44-một-số-biện-pháp-khác-chống-xoá-nhầm) |
| KMS | PQC | ML-DSA `44/65/87`; ML-KEM `512/768/1024` | ML-KEM không có ở Regions Trung Quốc | [2.2 §4.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) |
| ACM | Exportable public cert | hiệu lực **198 ngày**, gia hạn trước **45 ngày** | Theo docs | [2.2 §2.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) |
| AWS Private CA | General-purpose · Short-lived | **$400**/CA/tháng · **$50**/CA/tháng (cert ≤ **7 ngày**) | Mode không đổi sau khi tạo | [2.2 §2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca) |
| ELB / CloudFront | Security policy PQ | hậu tố `PQ-2025-09` (ELB); `TLSv1.3_2025` (CloudFront) | Hybrid chỉ khi client dùng TLS 1.3 | [2.2 §4.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) |
| Secrets Manager | Kích thước secret | tới **64 KB** | Parameter Store: Standard **4 KB**, Advanced **8 KB** | [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store) |
| Tagging | Account tag trong Organizations | cost allocation tags → account tags | Kế thừa cho mọi usage trong account | [3.3 §1.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#11-các-loại-nhãn-có-thể-dùng-để-phân-bổ) |

---

# 9. Migration, DR, backup, business continuity

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Migration | Bảy chiến lược | Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor | Retire thường 10–20% danh mục | [4.1 §1.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#12-bảy-chiến-lược-7r) |
| AWS Application Discovery Service | Trạng thái | đóng khách mới **07/11/2025**; ngừng hoạt động **31/03/2027** | Migration Evaluator được khuyến nghị | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| DMS Fleet Advisor | Trạng thái | ngừng hỗ trợ **20/05/2026** | | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| AWS Transform MGN | Cổng mạng | agent → replication server **TCP 1500**; MGN API **443** | Dùng private connectivity khi cấm Internet | [4.1 §2.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi) |
| AWS Transform MGN | Agentless replication | hết hỗ trợ **15/12/2027** | Agent-based là chuẩn | [4.1 §2.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi) |
| Elastic Disaster Recovery | Cổng · PIT snapshots | TCP **1500** + **443**; PIT: mỗi **10 phút** trong 60 phút, mỗi **giờ** trong 24 giờ, mỗi **ngày** 7 ngày (chỉnh **1–365**) | Hai rule đầu cố định | [4.2 §2.2](../D4-resilience-migration/4.2-disaster-recovery.md#22-kiến-trúc) |
| Thời gian truyền dữ liệu | 1 TB | ~**28 giờ** (100 Mbps) · ~**2,8 giờ** (1 Gbps) · ~**17 phút** (10 Gbps) | Ước lượng, chưa tính overhead | [4.1 §3.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền) |
| Thời gian truyền dữ liệu | 100 TB | ~**116 ngày** · ~**11,6 ngày** · ~**1,2 ngày** | | [4.1 §3.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền) |
| Thời gian truyền dữ liệu | 1 PB | ~**3,2 năm** · ~**116 ngày** · ~**11,6 ngày** | Snow Family ngoài phạm vi C03 | [4.1 §3.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền) |
| Route 53 ARC | Cluster | **5** endpoint ở **5** Region | Readiness check đóng khách mới **30/04/2026** → Region switch | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| ARC zonal shift | Hỗ trợ | ALB, NLB, EC2 ASG, EKS | Không áp dụng CloudFront/Route 53/database | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| AWS Backup | Cold storage tối thiểu | **90 ngày** → `DeleteAfterDays` ≥ `MoveToColdStorageAfterDays` + 90 | Xoá sớm bị tính phí | [3.4 §4.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup) |
| AWS Backup | Continuous backup (PITR) | S3, Aurora, RDS, SAP HANA: tối đa **35 ngày** | | [3.4 §4.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup) |
| AWS Backup | S3 tiering | warm tối thiểu **60 ngày** trước khi chuyển | Chỉ S3 | [3.4 §4.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup) |
| AWS Backup Vault Lock | Grace time (compliance) | tối thiểu **3 ngày** (`ChangeableForDays` 3–36.500) | Sau đó không ai gỡ được | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| AWS Backup | Đóng account | tạm ngưng **90 ngày** rồi xoá cả backup trong vault bị khoá | | [4.3 §4.1](../D4-resilience-migration/4.3-business-continuity.md#41-mô-hình-mối-đe-doạ) |
| FIS | Mở rộng blast radius | 1 instance → **10%** → AZ | Thực hành an toàn | [4.3 §5.5](../D4-resilience-migration/4.3-business-continuity.md#55-chaos-engineering-an-toàn-danh-sách-kiểm-tra) |

---

# 10. IaC, CI/CD, observability, vận hành

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| CloudFormation Hooks | Timeout · retry | **30 giây**/lần · tối đa **3** lần | `UpdateCleanup` không kích hoạt `preDelete` | [5.1 §2.3](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#23-cloudformation-hooks) |
| CloudFormation | Drift-aware change set | `--deployment-mode REVERT_DRIFT` | Mới 11/2025; so sánh 3 bên | [5.1 §2.4](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#24-drift-detection-và-remediate) |
| CodeDeploy (Lambda) | Canary | `Canary10Percent5/10/15/30Minutes` | | [5.2 §5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook) |
| CodeDeploy (Lambda) | Linear | `Linear10PercentEvery1/2/3/10Minutes` | | [5.2 §5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook) |
| CloudWatch | Dữ liệu X-Ray SDK/daemon | maintenance mode từ **25/02/2026** (chỉ vá bảo mật) | Dịch vụ X-Ray không bị khai tử; chuyển OTel/ADOT | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) |
| CloudWatch Synthetics / RUM | Artifact canary | giữ **30 ngày** | RUM retention 30 ngày | [5.3 §6](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536) |
| CloudWatch OTel Container Insights | Label/metric | tới **150** | PromQL | [5.3 §2.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#22-ba-biến-thể-bạn-cần-phân-biệt) |
| CloudWatch Logs | Log group mặc định | **không hết hạn** | Phải đặt `retentionInDays` | [3.4 §5.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention) |
| Systems Manager Incident Manager | Trạng thái | đóng khách mới **07/11/2025** | Change Manager cùng ngày; Application Manager: từ **30/07/2026** account chưa dùng không truy cập | [5.4 §5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#54-quản-lý-sự-cố-opscenter-incident-manager-và-các-công-cụ-khác) |
| AWS Health | Organizational view | cần all features + delegated admin | | [5.4 §1.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health) |
| SLO | Error budget | 100% − SLO (ví dụ 99,9%/30 ngày → 0,1%) | SLO nội bộ chặt hơn SLA | [5.3 §7.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#71-khái-niệm) |

---

# 11. Mô hình giá và quy tắc chi phí

| Dịch vụ | Thông số | Giá trị | Ghi chú | Mục gốc |
|---|---|---|---|---|
| Savings Plans | Mức giảm tối đa | Compute **66%** · EC2 Instance **72%** · SageMaker AI **64%** · Database **35%** | Kỳ hạn 1 hoặc 3 năm | [3.1 §1.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#11-bức-tranh-các-mô-hình-mua-ec2-và-dịch-vụ-tương-đương) |
| Database Savings Plans | Điều kiện | chỉ **1 năm, no upfront**; ra mắt **12/2025**; tới **35%** (đã kiểm chứng); DynamoDB on-demand tới **18%** | Không kết hợp RDS RI/DynamoDB reserved cho cùng workload | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| Spot | Giảm giá | "tới **90%**" | Fargate Spot tới **70%** | [3.1 §1.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#11-bức-tranh-các-mô-hình-mua-ec2-và-dịch-vụ-tương-đương) |
| Fargate | Giảm giá | ARM rẻ hơn ~**20%**; Compute SP tới **50%** | Tối thiểu 1 phút | [3.1 §2.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#23-lambda-fargate-ec2-điểm-giao-nhau-chi-phí) |
| Graviton | Giảm giá | tới **20%** | | [3.1 §2.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#21-graviton) |
| RDS RI | Điều kiện | No Upfront chỉ kỳ hạn **1 năm**; size-flexible trong family (MySQL/MariaDB/PostgreSQL/Db2/Oracle BYOL) | Không cho SQL Server, Oracle LI | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| Data transfer | Internet out | **100 GB/tháng đầu miễn phí** (gộp), rồi ~**$0,09/GB** | CloudFront: **1 TB** đầu miễn phí | [3.2 §2.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#21-bảng-quy-tắc-con-số-us-east-1-theo-trang-pricing-kiểm-tra-lại-cho-region-của-bạn) |
| Data transfer | Inter-AZ cùng Region | **$0,01/GB mỗi chiều** | Cùng AZ miễn phí | [3.2 §2.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#21-bảng-quy-tắc-con-số-us-east-1-theo-trang-pricing-kiểm-tra-lại-cho-region-của-bạn) |
| Data transfer | Inter-Region | ~**$0,02/GB** (từ us-east-1; tuỳ cặp) | Tính bên gửi | [3.2 §2.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#21-bảng-quy-tắc-con-số-us-east-1-theo-trang-pricing-kiểm-tra-lại-cho-region-của-bạn) |
| NAT gateway | Giá | ~**$0,045/giờ** + **$0,045/GB** | Regional NAT mở rộng AZ mới tới 60 phút | [3.2 §2.4](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#24-nat-gateway-thiết-kế-tiết-kiệm) |
| Interface endpoint | Giá | phí/giờ/AZ + **$0,01/GB** | Rẻ hơn NAT khi lưu lượng lớn | [3.2 §2.3](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#23-interface-endpoint-vs-nat--điểm-hoà-vốn) |
| Transit Gateway | Giá | attachment ~**$0,05/giờ** + **$0,02/GB** processing (tính phía gửi) | Không tính khi gửi từ peering attachment | [3.2 §4.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#41-transit-gateway-theo-trang-pricing) |
| Direct Connect | Giá | port 1 Gbps ~**$0,30/giờ**, 10 Gbps ~**$2,25/giờ**; DTO ~**$0,02/GB**; chiều vào miễn phí | Chưa tính cross-connect | [3.2 §2.6](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#26-kết-nối-hybrid-direct-connect-vpn-internet-góc-chi-phí) |
| Site-to-Site VPN | Giá | **$0,05/giờ**/connection (+$0,05/giờ attachment TGW); DTO như internet | | [3.2 §2.6](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#26-kết-nối-hybrid-direct-connect-vpn-internet-góc-chi-phí) |
| CloudFront | Invalidation | **1.000** path/tháng đầu miễn phí, sau đó **$0,005**/path | | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| CloudFront | Free tier hằng tháng | **1 TB** + **10 triệu** request + 2 triệu lần gọi Functions | | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| CloudFront | Security Savings Bundle | cam kết 1 năm, tiết kiệm tới **30%** | | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| CloudFront | Flat-rate plans | Free $0 · Pro **$15** · Business **$200** · Premium **$1.000** | Không tính phí vượt | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| EBS | gp3 vs gp2 | gp3 $0,08/GB-tháng, rẻ hơn **20%** so với gp2 ($0,10) | io2 $0,125/GB + IOPS $0,065 | [3.4 §2.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#22-gp3-vs-gp2--con-số-tính-tiền-us-east-trang-pricing) |
| CloudWatch Logs | Ingestion | Standard **$0,50/GB**; IA/Essentials ~$0,25/GB; lưu ~$0,03/GB-tháng | Ingestion thường là khoản lớn nhất | [3.4 §5.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#51-đơn-giá-nền-tảng-theo-trang-pricing-cloudwatch-ví-dụ-us-east) |
| CloudWatch | Custom metric · alarm | **$0,30**/metric-tháng · ~**$0,10**/alarm | Mỗi tổ hợp dimension là một metric | [3.4 §5.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#51-đơn-giá-nền-tảng-theo-trang-pricing-cloudwatch-ví-dụ-us-east) |
| Cost Explorer | Dữ liệu | **13 tháng** lịch sử, dự báo **18 tháng**; API **$0,01**/request phân trang | | [3.3 §2.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ) |
| Cost Anomaly Detection | Cơ chế | chạy ~**3 lần/ngày**; phát hiện có thể trễ tới **24 giờ** | Dịch vụ mới cần ~10 ngày lịch sử | [3.3 §5.2](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#52-aws-cost-anomaly-detection) |
| AI cost budget | Điều kiện chặn | tối đa **100** linked account; không chặn Provisioned Throughput/batch đã chạy | | [3.3 §5.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#53-budgets-vs-anomaly-detection-vs-các-công-cụ-khác) |
| Cost Categories | Áp dụng | từ đầu tháng hiện tại, xử lý tới **24 giờ**; product attributes Bedrock từ **01/09/2026** | | [3.3 §4.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories) |
| Tắt ngoài giờ | Ví dụ | 10 giờ × 5 ngày = 50/168 giờ ≈ **30%** → tiết kiệm ~**70%** compute | Storage vẫn tính | [3.1 §3.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#32-scaling-policies-và-tắt-ngoài-giờ) |

---

# 12. Thang RTO/RPO điển hình

| Chiến lược DR | RPO điển hình | RTO điển hình | Chi phí | Mục gốc |
|---|---|---|---|---|
| Backup and restore | giờ (phút nếu continuous backup/PITR) | giờ đến hơn 24 giờ | $ | [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) |
| Pilot light | phút | vài chục phút đến vài giờ (đề hay nêu 10–60 phút) | $$ | [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) |
| Warm standby | giây đến phút | phút | $$$ | [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) |
| Multi-site active/active | gần 0 | gần 0 | $$$$ | [4.2 §1.2](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr) |
| Elastic Disaster Recovery | giây | phút | theo server nguồn + compute khi drill | [4.2 §1.4](../D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo) |
| Aurora Global Database | giây | phút | | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| DynamoDB global tables (MREC) | giây (bất đồng bộ) | gần 0 nếu active-active | | [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| DynamoDB MRSC | **0** (ghi đã xác nhận) | | | [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| S3 CRR + RTC | phút (RTC cam kết 15 phút) | | | [4.2 §1.5](../D4-resilience-migration/4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo) |
| Multi-cluster EKS/ECS | active/passive: RTO phút–chục phút; active/active: gần 0 | | | [4.2 §6.2](../D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình) |
| EventBridge global endpoints | ~360 giây | ~360 giây | | [1.1 §5.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#51-cách-hoạt-động) |

---

# 13. Số liệu thay đổi gần đây

Đề thi có thể được viết trước các thay đổi này (exam guide C03 truy xuất 2026-12-22; nhiều câu hỏi có từ trước 2026). Nguyên tắc: **nếu đề nêu một con số cũ, chọn đáp án đúng theo logic kiến trúc; nếu đáp án phụ thuộc trực tiếp vào con số, chọn đáp án khớp con số trong đề chứ không phải con số mới**, trừ khi đề nói rõ "current limits". Xem thêm [X6 mục 6](./X6-diem-moi-c03.md#6-thay-đổi-dịch-vụ-aws-sau-khi-exam-guide-c03-được-viết).

| Thay đổi | Trước | Nay | Thời điểm / nguồn |
|---|---|---|---|
| Lambda timeout hàm on-demand | 15 phút (900 s) | **30 phút** (1.800 s); Managed Instances async/ESM tới 90 phút | 11/2026 · https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ · https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| Aurora Global Database | tối đa 5 secondary Region | **10** secondary Region | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html |
| S3 request rate | 5.500 GET/HEAD mỗi prefix | **11.000** GET/HEAD (3.500 ghi) | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html |
| EBS gp3 | 16.000 IOPS · 1.000 MiB/s · 16 TiB | **80.000** IOPS · **2.000 MiB/s** · **64 TiB** | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html |
| SQS message | 256 KB | **1 MiB** | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| Object S3 lớn nhất | 5 TB | **48,8 TiB** | https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html |
| Aurora storage | 128 TiB | **256 TiB** (Aurora PostgreSQL 15.13+/16.9+/17.5+, Aurora MySQL 3.10+) | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html |
| RDS Oracle/SQL Server read replica | 5 | **15** (dễ trễ khi vượt 5) | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html |
| EBS và AZ | luôn trong một AZ | gp3/io2 có **Multi-AZ volume** (một AZ dự phòng, RPO 0) | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html |
| EventBridge và thứ tự | không bảo đảm | Custom Event Bus mới có subscriber **FIFO** theo event group | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html |
| Outposts server | lựa chọn cho điểm nhỏ | **đã ngừng bán** | https://docs.aws.amazon.com/outposts/latest/server-userguide/what-is-outposts.html |
| S3 SSE-C | dùng được ngay | **tắt mặc định** với bucket mới từ 04/2026 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html |
| API Gateway REST timeout | cứng 29 giây | Regional/private nâng quá 29 giây được (edge-optimized thì không) | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| Lambda@Edge viewer timeout | 5 giây | 30 giây (bảng quota hiện hành) | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html |
| Kinesis record | 1 MiB | tới **10 MiB** | [1.1 §1.5](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#15-kinesis-data-streams-log-có-thứ-tự-theo-shard) |
| Database Savings Plans | không có | ra mắt **12/2025**, 1 năm no upfront, tới 35% | https://aws.amazon.com/savingsplans/database-pricing/ |
| AWS Security Hub (bản mới) · Landing zone 4.0 | — | GA **12/2025** · **17/11/2025** | [2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi) |
| Đóng khách mới (07/11/2025) | Application Discovery Service, Migration Hub, Refactor Spaces, Incident Manager, Change Manager | — | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| ARC readiness check · CloudTrail Lake | — | đóng khách mới **30/04/2026** · **31/05/2026** | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| App Mesh · X-Ray SDK/daemon | — | hết hỗ trợ **30/09/2026** · maintenance từ **25/02/2026** | [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) |
| S3 Object Lock variable retention | — | **09/2026** | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| Bedrock Knowledge Bases connector (Confluence/SharePoint/Salesforce/Web Crawler) | tạo mới được | không tạo mới từ **30/09/2026** | [1.2 §4.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#41-hai-loại-knowledge-base) |

---

# 14. Chênh lệch giữa các file task và giá trị đã kiểm chứng

| Số liệu | File / mục | Giá trị trong file | Giá trị đã kiểm chứng | Xử lý |
|---|---|---|---|---|
| gp3 IOPS/throughput tối đa | [1.5 §5.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#53-ebs) (bảng gp3) so với [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) | 1.5: **16.000 IOPS / 1.000 MiB/s**; 3.4: **80.000 / 2.000 MiB/s, 64 TiB** | **80.000 IOPS, 2.000 MiB/s, 64 TiB** (docs EBS General Purpose, Outposts vẫn 16 TiB/16.000/1.000) | Dùng giá trị 3.4; số 16.000/1.000 chỉ là gp2/đề cũ |
| Lambda timeout | [Task 1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md), [4.1](../D4-resilience-migration/4.1-chien-luoc-migration.md) | cùng nêu 30 phút (trước đây 15) | **30 phút** (docs Lambda quotas) | Nhất quán, không xung đột |
| Aurora Global Database Region phụ | 1.5 và 4.2 | cùng nêu 10 (cũ 5) | **10** | Nhất quán |
| Database Savings Plans | 3.1 / 3.4 | "tới 35%" (3.1, 3.4) và "tới 18%" cho DynamoDB on-demand (3.4) | **tới 35%** là trần chung; 18% là mức theo dịch vụ ghi trong trang giá | Hai số hợp lệ, khác phạm vi |
| Lambda@Edge viewer timeout | 1.1 | nêu cả "5 giây (tài liệu cũ)" và "30 giây (bảng quota hiện hành)" | **30 giây** | Dùng 30 giây; đề cũ có thể ghi 5 |

---

## 🔗 Tham khảo

- Lambda quotas: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- EBS General Purpose SSD: https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
- Aurora Global Database: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html
- S3 performance: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
- CloudFront quotas: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html
- API Gateway quotas: https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html
- Organizations quotas: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_limits.html
- Database Savings Plans: https://aws.amazon.com/savingsplans/database-pricing/
- Lambda 30 phút: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/
- Các số khác: xem mục "Tham khảo" ở từng file task được trỏ trong cột cuối.

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
