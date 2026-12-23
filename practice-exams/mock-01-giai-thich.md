# 📝 Giải thích — SAP-C03 Mock Exam 01

Đề: [mock-01-exam.md](mock-01-exam.md). Mỗi câu ghi domain · task · skill được kiểm tra, vì sao đúng, vì sao từng phương án nhiễu sai, và link tới mục học tương ứng.

---

### Câu 1 — Đáp án C

**Domain 1 · Task 1.1 · skill 1.1.1** (event-driven, idempotency, ordering, delivery guarantee)
**Vì sao đúng:** Hai yêu cầu "thứ tự theo ví" và "song song giữa các ví" khớp đúng với `MessageGroupId` của SQS FIFO: thứ tự chỉ được đảm bảo trong từng message group, các group khác nhau chạy song song, nên dùng wallet ID (rất nhiều giá trị khác nhau) làm group ID. 8.000 msg/s vượt mức mặc định của FIFO (300 TPS/API/partition, 3.000 msg/s khi batch), vì vậy cần **high throughput mode**. Điểm bẫy là **cửa sổ dedup của FIFO chỉ 5 phút**, trong khi client retry tới 20 phút, nên consumer vẫn phải idempotent: ghi có điều kiện idempotency key (`attribute_not_exists`) **trong cùng một transaction DynamoDB** với việc cập nhật số dư. Nếu ghi key riêng rồi mới áp dụng giao dịch, worker chết giữa hai bước sẽ khiến lần xử lý lại bị coi là trùng và giao dịch bị mất.

**Vì sao các phương án khác sai:**
- A: standard queue chỉ at-least-once và best-effort ordering; content-based dedup không tồn tại ở standard queue, nên vừa mất thứ tự vừa có thể trùng.
- B: một group ID cố định biến queue thành một "làn" duy nhất, mất khả năng song song hoá (không đạt 8.000 msg/s); thêm nữa dedup 5 phút không phủ retry 20 phút.
- D: partition key ngẫu nhiên làm các giao dịch cùng một ví rải ra nhiều shard, mất thứ tự theo ví; `sequence number` do Kinesis cấp cho mỗi record, nên bản retry có sequence number khác và không dùng để dedup được.

**Tài liệu:** [Task 1.1 §1.2 SQS FIFO](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) · [§1.6 Idempotency](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại)

---

### Câu 2 — Đáp án A

**Domain 1 · Task 1.1 · skill 1.1.3** (pipeline xử lý dữ liệu serverless)
**Vì sao đúng:** Athena tính tiền theo dữ liệu quét, nên giải pháp là chuyển sang định dạng cột (Parquet) và phân vùng. Amazon Data Firehose làm đúng việc này **không cần code và không có cụm**: đọc trực tiếp từ Kinesis Data Streams, chuyển định dạng Parquet dựa trên bảng Glue Data Catalog, **dynamic partitioning** theo ngày/tựa game, ghi vào S3. Hai tính năng này dùng chung được trên một Firehose stream; lưu ý dynamic partitioning phải bật ngay khi tạo stream. Độ trễ vài phút (buffer) chấp nhận được theo đề.

**Vì sao các phương án khác sai:**
- B: gzip JSON vẫn là định dạng hàng, Athena phải đọc cả bản ghi; batch nhỏ liên tục sinh nhiều file nhỏ (small files problem) và crawler chạy mỗi 5 phút vừa tốn vừa chậm. Lại phải viết và vận hành code Lambda.
- C: EMR chạy Spark streaming đúng kỹ thuật nhưng là cụm phải quản lý (patch, scaling, giám sát), trái yêu cầu "tránh quản lý cụm".
- D: vẫn lưu JSON thô nên truy vấn mới vẫn quét JSON cho tới khi job chạy; job giờ viết lại cả 90 ngày mỗi lần là lãng phí lớn và thêm một job phải vận hành.

**Tài liệu:** [Task 1.1 §3 Pipeline serverless](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#3-pipeline-xử-lý-dữ-liệu-serverless) · [§3.3 Bẫy thiết kế pipeline](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#33-bẫy-thiết-kế-pipeline)

---

### Câu 3 — Đáp án B, E

**Domain 1 · Task 1.1 · skill 1.1.5** (định tuyến sự kiện cross-account và cross-Region)
**Vì sao đúng:**
- **B**: account nhận (Security) sửa **resource-based policy của event bus** để cho phép cả organization bằng điều kiện `aws:PrincipalOrgID`; không cần liệt kê account, account mới tự được phép.
- **E**: mỗi account gửi tạo **rule có target là bus trung tâm** (kèm IAM role cho `events:PutEvents`), ở cả hai Region; đây là mô hình **hub-and-spoke**, mọi account gửi thẳng vào hub. Cross-Region được hỗ trợ bằng rule với target bus ở Region khác.

**Vì sao các phương án khác sai:**
- A: EventBridge **không hỗ trợ chuỗi bus nhiều chặng**: theo docs, sự kiện nhận từ account khác không được chuyển tiếp sang account thứ ba, và chuỗi ba bus trong cùng một account cũng không chuyển được tới bus thứ ba. (Docs có liệt kê mã lỗi DLQ `THIRD_ACCOUNT_HOP_DETECTED` nhưng không giải thích chi tiết, và không nói riêng về chuỗi hai bus cùng account rồi sang account khác như ở đây.) Cách chắc chắn là gửi thẳng vào hub.
- C: EventBridge là dịch vụ gửi sự kiện (push) theo rule và resource policy; interface endpoint/TGW không phải cơ chế chia sẻ sự kiện giữa account, thêm hạ tầng vô ích.
- D: EventBridge không có cơ chế "kéo" sự kiện từ default bus của account khác; tự viết Lambda polling là phi chuẩn, tốn vận hành và mất tính thời gian thực.

**Tài liệu:** [Task 1.1 §5 Cross-account và cross-Region](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#5-định-tuyến-sự-kiện-cross-account-và-cross-region) · [§5.2 Quy tắc và bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#52-quy-tắc-và-bẫy-quan-trọng)

---

### Câu 4 — Đáp án D

**Domain 1 · Task 1.1 · skill 1.1.7** (service mesh, application networking)
**Vì sao đúng:** Yêu cầu then chốt: **đa compute** (Fargate, Lambda, EKS), **đa account**, **CIDR chồng lấn**, **auth theo IAM role**, **không sidecar**. Chỉ **Amazon VPC Lattice** thoả đồng thời: lớp application networking managed ở mặt phẳng mạng, hỗ trợ CIDR chồng lấn, chia sẻ service network qua **RAM**, auth policy IAM (SigV4) ở service network và từng service, log/metric tập trung.

**Vì sao các phương án khác sai:**
- A: TGW không dùng được khi CIDR trùng (không có đường định tuyến), và ECS Service Connect chỉ dành cho dịch vụ ECS, không phủ Lambda/EKS.
- B: App Mesh đã **kết thúc hỗ trợ ngày 30/09/2026**, không dùng cho thiết kế mới; ngoài ra phải tự quản sidecar Envoy.
- C: PrivateLink là kết nối L4 một chiều, mỗi dịch vụ cần NLB + endpoint service, không có auth policy theo caller hay định tuyến L7; để mã kiểm tra caller trong từng service làm tăng vận hành và dễ sai.

**Tài liệu:** [Task 1.1 §7 Service mesh](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#7-service-mesh-và-application-networking) · [§7.3 Chọn công cụ nào](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào)

---

### Câu 5 — Đáp án B

**Domain 1 · Task 1.1 · skill 1.1.9** (auto scaling cho serverless)
**Vì sao đúng:** **`MaximumConcurrency` trên event source mapping của SQS** (từ 2 đến 1.000) giới hạn số invocation đồng thời của riêng queue đó; message vượt giới hạn **ở lại trong queue** chứ không bị throttle rồi quay vòng. Đặt 40 là đúng con số database chịu được, không mất message, không cần thêm thành phần.

**Vì sao các phương án khác sai:**
- A: reserved concurrency thấp hơn số poller của ESM khiến Lambda nhận message rồi bị throttle, message hiện lại, tăng `receiveCount` và bị đẩy vào DLQ sau 5 lần: đúng điều đề cấm.
- C: provisioned concurrency chỉ giữ sẵn môi trường để chống cold start, **không chặn trần**; Lambda vẫn scale vượt 40.
- D: visibility timeout chỉ quy định bao lâu message ẩn sau khi được nhận; nó không giới hạn số consumer đồng thời và 12 giờ chỉ làm message kẹt khi hàm lỗi.

**Tài liệu:** [Task 1.1 §9.1 Lambda concurrency và ESM](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn)

---

### Câu 6 — Đáp án A, C

**Domain 1 · Task 1.1 · skill 1.1.13** (multi-tenant, tenant isolation)
**Vì sao đúng:** Đề đòi một lớp cô lập hoạt động **kể cả khi mã ứng dụng lọc sai**. "Xác thực/uỷ quyền không đồng nghĩa với cô lập", nên cần hai mắt xích:
- **A**: tenant context phải đến từ nguồn tin cậy: trigger *pre token generation* đưa claim `tenant_id` vào token từ registry; backend chỉ tin token đã xác minh, không tin tham số client.
- **C**: **IAM động**: sau khi biết tenant, `AssumeRole` với session tag/session policy để credential tạm chỉ được truy cập khoá có tiền tố của tenant (`dynamodb:LeadingKeys`). Dù code lỗi, IAM vẫn chặn truy cập chéo tenant.

**Vì sao các phương án khác sai:**
- B: custom attribute mà app client được ghi lúc đăng ký thì người dùng tự đổi được tenant ID; thuộc tính tenant phải bất biến/chỉ đọc với client.
- D: GSI mỗi tenant không scale (số GSI mỗi bảng có hạn mức) và không cô lập: role vẫn truy cập được bảng gốc.
- E: PITR và CloudTrail là kiểm soát phát hiện/khôi phục, không ngăn việc đọc chéo tenant.

**Tài liệu:** [Task 1.1 §13.2 Tenant context với Cognito](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#132-tenant-context-với-amazon-cognito) · [§13.3 Các lớp cô lập](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth)

---

### Câu 7 — Đáp án A

**Domain 1 · Task 1.2 · skill 1.2.1** (generative AI, multi-account/Region, Bedrock)
**Vì sao đúng:** Với **geographic inference profile** (ví dụ EU), request có thể được xử lý ở bất kỳ Region đích nào trong profile. Nếu **một** Region đích bị SCP chặn thì request thất bại dù các Region khác được phép. Cách đúng: dùng `GetInferenceProfile` để biết các Region đích, rồi cho phép đúng các Region EU đó trong SCP, vẫn chặn Region ngoài EU. Xử lý vẫn nằm trong EU, vẫn trả theo token on-demand. Lưu ý: danh sách Region đích phụ thuộc model và Region nguồn. Với các model đã kiểm tra, gọi từ eu-central-1 chỉ tới các Region thuộc EU, còn gọi từ Zurich (eu-central-2) thì có cả Zurich, không thuộc EU.

**Vì sao các phương án khác sai:**
- B: global profile có thể định tuyến ra ngoài EU, vi phạm yêu cầu residency (và còn đòi SCP cho `aws:RequestedRegion = unspecified`).
- C: đưa `bedrock:InvokeModel` vào `NotAction` làm hành động này thoát khỏi điều kiện Region, tức là mất kiểm soát với Region ngoài EU, trái yêu cầu giữ SCP chặn.
- D: Provisioned Throughput là cam kết theo giờ, trái ý muốn trả on-demand theo token và bỏ lợi ích throughput của cross-Region inference.

**Tài liệu:** [Task 1.2 §1.4 Cross-Region inference](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) · [Task 2.4 §4.4 CRIS và data residency](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency)

---

### Câu 8 — Đáp án D

**Domain 1 · Task 1.2 · skill 1.2.3** (ML inference trên SageMaker AI)
**Vì sao đúng:** **Asynchronous Inference** hợp cả bốn dữ kiện: payload lớn (tới 1 GB), thời gian xử lý dài (tới 1 giờ), chạy trên instance có GPU, và có thể **scale về 0** khi không có yêu cầu; kết quả ghi ra S3 và thông báo qua SNS. Trả tiền GPU chỉ khi có việc.

**Vì sao các phương án khác sai:**
- A: real-time endpoint luôn có tối thiểu 1 instance GPU chạy cả ban đêm/cuối tuần, và không hợp payload/thời gian xử lý như vậy.
- B: Serverless Inference **không hỗ trợ GPU** và RAM tối đa 6 GB; không phù hợp mô hình cần GPU.
- C: batch transform chạy theo lô, bắt đầu theo lịch mỗi giờ nên kết quả bị trễ không đáp ứng "trả kết quả ngay sau mỗi lần upload", và không có thông báo theo từng yêu cầu.

**Tài liệu:** [Task 1.2 §3.1 So sánh các tuỳ chọn inference](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) · [§3.2 Autoscaling](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

---

### Câu 9 — Đáp án C

**Domain 1 · Task 1.2 · skill 1.2.1** (Bedrock: chế độ dung lượng và giá)
**Vì sao đúng:** Khối lượng lớn, không cần realtime, hạn chót 24 giờ, chạy mỗi quý, không tuỳ biến model: đúng mẫu **batch inference** (JSONL từ S3, kết quả ra S3, bất đồng bộ, thông báo qua EventBridge). Mỗi job có hạn mức số record (mặc định 100.000, tăng được) nên 3 triệu hợp đồng phải chia thành nhiều job. Theo trang giá, với các model được hỗ trợ batch rẻ hơn on-demand khoảng 50%.

**Vì sao các phương án khác sai:**
- A: Provisioned Throughput tính tiền theo giờ cho model unit đến khi xoá, rất lãng phí cho một job mỗi quý.
- B: service tier `priority` là mức nhanh nhất và **đắt hơn** on-demand; đề không cần tốc độ.
- D: on-demand (kể cả cross-Region inference) trả giá đầy đủ theo token; song song hoá bằng Distributed Map thêm chi phí điều phối mà không giảm giá token.

**Tài liệu:** [Task 1.2 §1.3 Các chế độ dung lượng và giá](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc)

---

### Câu 10 — Đáp án B

**Domain 1 · Task 1.3 · skill 1.3.1** (hybrid connectivity có dự phòng)
**Vì sao đúng:** SLA 99,99% và "chịu mất cả location" = mô hình **maximum resiliency** của Direct Connect Resiliency Toolkit: ít nhất **4 kết nối** trên **từ 2 location trở lên**, mỗi location ít nhất 2 kết nối trên thiết bị riêng (1 kết nối mỗi location chỉ là mức high resiliency, SLA 99,9%). Vì có 35 VPC sau Transit Gateway, cần **transit VIF → Direct Connect gateway → TGW**. Đường dự phòng mã hoá: Site-to-Site VPN BGP vào cùng TGW quảng bá **cùng prefix**; TGW ưu tiên route từ DX, khi mọi DX mất thì route VPN tự xuất hiện, không cần thao tác tay.

**Vì sao các phương án khác sai:**
- A: LAG cùng một location không chống được mất location; **private VIF không gắn trực tiếp vào TGW** (phải dùng transit VIF).
- C: public VIF + VPN cho mã hoá, nhưng toàn bộ phụ thuộc DX, không có đường độc lập khi DX hỏng; "remove all other connectivity" loại luôn fallback.
- D: hai kết nối cùng location chỉ là mô hình dev/test (không chống mất location); và quảng bá prefix **cụ thể hơn** qua VPN làm VPN luôn thắng DX theo longest prefix match, tức là bẫy cấu hình.

**Tài liệu:** [Task 1.3 §1.3 Mô hình dự phòng](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit) · [§1.4 DX gateway, TGW và thứ tự ưu tiên route](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan)

---

### Câu 11 — Đáp án A

**Domain 1 · Task 1.3 · skill 1.3.3** (hiện đại hoá hệ thống legacy, Amazon MQ)
**Vì sao đúng:** Ràng buộc quyết định là **không đổi client library và định dạng message** với giao thức OpenWire/AMQP. **Amazon MQ for ActiveMQ** là broker managed giữ nguyên các giao thức chuẩn (JMS, AMQP, OpenWire…), có chế độ **active/standby đa AZ**. Trong giai đoạn chuyển tiếp, **network of brokers** nối broker on-prem với broker trên AWS qua DX/VPN để hai phía trao đổi message liên tục, rồi chuyển từng wave producer/consumer.

**Vì sao các phương án khác sai:**
- B: SQS/SNS không nói OpenWire/AMQP; phải viết lại client bằng AWS SDK, trái ràng buộc.
- C: MSK là Kafka; client phải đổi sang giao thức Kafka và connector chỉ mirror một chiều, không giữ được hợp đồng giao thức cũ.
- D: EventBridge Pipes nhận từ các nguồn như SQS, Kinesis, DynamoDB Streams, Amazon MQ (không phải broker tự quản on-prem) và không cung cấp OpenWire/AMQP cho client; đây là dịch vụ định tuyến sự kiện, không thay broker legacy.

**Tài liệu:** [Task 1.3 §3.1 Công cụ và vai trò](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò) · [§3.2 Mẫu kiến trúc hay gặp](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp)

---

### Câu 12 — Đáp án C

**Domain 1 · Task 1.3 · skill 1.3.5** (hybrid compute: Outposts, Local Zones, EKS/ECS Anywhere)
**Vì sao đúng:** Các từ khoá: **AWS giao/lắp/vận hành phần cứng**, **dữ liệu và volume không được rời nhà máy**, **API EC2/EKS như trong Region**, **vẫn chạy khi mất đường WAN**. Đó là **Outposts rack**: EC2, EKS node, EBS nằm tại site, AWS vận hành phần cứng, control plane ở Region qua **service link**; khi mất service link, EC2 instance và EBS volume đang chạy vẫn chạy, còn lệnh launch/start/stop/terminate chỉ có hiệu lực sau khi kết nối phục hồi. Nếu dùng EKS, chọn **local cluster** (control plane nằm trên Outpost), vì extended cluster có control plane ở Region nên ứng dụng có thể gián đoạn. Outposts vẫn cần kết nối về Region, không dành cho môi trường ngắt kết nối lâu dài.

**Vì sao các phương án khác sai:**
- A: Local Zone là cơ sở của AWS trong metro, dữ liệu **ra khỏi nhà máy** và không đảm bảo độ trễ 8 ms; Local Zones không giải quyết "dữ liệu phải ở trong cơ sở của tôi".
- B: EKS Hybrid Nodes chạy trên phần cứng **do công ty tự mua và vận hành**, và cần đường kết nối ổn định tới control plane trên Region.
- D: ECS Anywhere cũng chạy trên phần cứng của công ty (tự vận hành) và cần liên lạc với ECS/SSM; không có load balancer, không phải giải pháp "AWS lo phần cứng".

**Tài liệu:** [Task 1.3 §5 Hybrid compute](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#5-mẫu-hybrid-compute-skill-135-mới-ở-c03) · [§5.1 Outposts](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) · [§5.3 EKS Anywhere / Hybrid Nodes / ECS Anywhere](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere)

---

### Câu 13 — Đáp án D

**Domain 1 · Task 1.4 · skill 1.4.1** (multi-VPC, TGW, phân đoạn)
**Vì sao đúng:** **Route table của TGW là công cụ phân đoạn**: mỗi attachment *associate* với đúng một route table (quyết định nó nhìn thấy đích nào) và *propagate* route vào nhiều route table (quyết định ai học được route của nó). Tắt default association/propagation, tạo RT-Prod, RT-NonProd, RT-Shared. Spoke prod/non-prod chỉ thấy shared và on-prem (do shared và DX gateway propagate vào RT của chúng), không thấy nhau. VPC mới chỉ cần associate với RT môi trường và propagate vào RT-Shared nên ít thay đổi nhất.

**Vì sao các phương án khác sai:**
- A: security group **chỉ có Allow**, không có Deny; muốn chặn theo CIDR phải dùng NACL/route, và cấu hình mỗi VPC không phải "enforce tập trung".
- B: blackhole trong **một** route table áp cho mọi attachment, nên chặn luôn cả traffic hợp lệ non-prod ↔ non-prod; và phải thêm route cho mỗi VPC mới.
- C: VPC peering không bắc cầu: spoke không thể đi qua VPC shared-services để dùng kết nối Direct Connect của VPC đó, nên mất đường tới on-prem; mỗi VPC mới còn cần thêm một peering và route ở cả hai phía.

**Tài liệu:** [Task 1.4 §1.3 Transit Gateway](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) · [§3.1 Security group và NACL](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#31-security-group-và-network-acl)

---

### Câu 14 — Đáp án B

**Domain 1 · Task 1.4 · skill 1.4.3** (kiểm tra và lọc lưu lượng mạng)
**Vì sao đúng:** Yêu cầu: firewall **stateful**, lọc theo **domain (TLS SNI)**, **IPS**, **không tự quản appliance hay inspection VPC**, chính sách tập trung. **AWS Network Firewall** có stateful domain-list rule group và managed rule group; từ 2025 có **network function attachment** nối thẳng vào TGW: AWS dựng tài nguyên, **tự bật appliance mode**, không cần VPC inspection. TGW phải được chia sẻ qua RAM nếu firewall ở account khác. Đây là mô hình ít vận hành nhất cho cả egress và east-west. Firewall chỉ kiểm tra lưu lượng; đường ra internet vẫn đi qua NAT gateway ở egress VPC có sẵn. Domain-list rule group phải đặt `HOME_NET` theo CIDR của các spoke VPC.

**Vì sao các phương án khác sai:**
- A: GWLB + appliance bên thứ ba là lựa chọn khi **bắt buộc** dùng thiết bị của vendor; đề cấm tự xây/patch/scale appliance và inspection VPC.
- C: DNS Firewall chỉ lọc truy vấn DNS (không thấy lưu lượng tới IP trực tiếp, không có IPS), NACL stateless chỉ lọc theo CIDR; không thoả "lọc theo SNI + IPS".
- D: vẫn dùng inspection VPC (phải quản lý) và **thiếu appliance mode**, nên phản hồi có thể về AZ khác, firewall stateful bỏ gói (luồng bất đối xứng).

**Tài liệu:** [Task 1.4 §3.2 AWS Network Firewall](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [§3.3 GWLB](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb)

---

### Câu 15 — Đáp án A

**Domain 1 · Task 1.4 · skill 1.4.5** (định tuyến lưu lượng toàn cầu multi-Region)
**Vì sao đúng:** Ba ràng buộc loại trừ lẫn nhau: **IP tĩnh duy nhất cho allowlist**, **failover ≤ 1 phút không phụ thuộc DNS cache**, **nội dung động (không cache)**, giao thức TCP (REST + WebSocket). **Global Accelerator** cấp 2 địa chỉ anycast tĩnh, health check loại endpoint lỗi mà không qua DNS, đưa traffic vào edge gần nhất rồi đi trên backbone AWS tới ALB khoẻ mạnh; endpoint group theo Region.

**Vì sao các phương án khác sai:**
- B: Route 53 trả IP của ALB (không cố định) và failover phụ thuộc TTL và cache của resolver/client, không đảm bảo trong một phút.
- C: dải IP công bố của CloudFront lớn và thay đổi, không phù hợp allowlist. CloudFront có hỗ trợ WebSocket và có Anycast static IP, nhưng phương án này không dùng Anycast static IP; ngoài ra origin failover chỉ áp dụng cho `GET`/`HEAD`/`OPTIONS`, không cho `POST`/`PUT` của REST API.
- D: EIP trên NLB mỗi Region cho IP cố định nhưng là **hai bộ IP khác nhau** (mỗi Region một bộ) và failover vẫn dựa DNS (TTL/cache).

**Tài liệu:** [Task 1.4 §5.3 Global Accelerator](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) · [§5.4 Chọn công cụ](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#54-mẫu-multi-region-và-chọn-công-cụ)

---

### Câu 16 — Đáp án D

**Domain 1 · Task 1.5 · skill 1.5.1** (data lake và lakehouse, Iceberg)
**Vì sao đúng:** Cần **upsert/xoá từng dòng** (CDC, quyền được xoá) mà không viết lại toàn bộ dữ liệu và **hết việc tự chạy compaction**. **Apache Iceberg** cho `MERGE/DELETE` ACID, snapshot isolation; **S3 Tables** (table bucket) làm **bảo trì tự động** (compaction, snapshot management, xoá file mồ côi) và tích hợp Glue Data Catalog/Lake Formation, Athena và Redshift đều đọc được.

**Lưu ý:** `DELETE` mới chỉ xoá về mặt logic; dữ liệu cũ còn trong snapshot. S3 Tables mặc định giữ snapshot **120 giờ** (`MaximumSnapshotAge`) rồi giữ object noncurrent thêm **10 ngày** (`NoncurrentDays`), nên muốn đáp ứng hạn 72 giờ phải rút ngắn hai thiết lập này.

**Vì sao các phương án khác sai:**
- A: versioning và lifecycle thao tác ở mức **object**, không xoá được một số dòng bên trong file Parquet.
- B: Lake Formation **governed tables đã ngừng hỗ trợ** (hết hạn 31/12/2024); đáp án hiện đại cho ACID trên data lake là Iceberg.
- C: đưa dữ liệu vào Redshift rồi `UNLOAD` hằng ngày vẫn là bản sao cũ cho Athena và thêm pipeline; trái mục tiêu giảm vận hành và dữ liệu tươi.

**Tài liệu:** [Task 1.5 §1.2 Apache Iceberg và S3 Tables](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables)

---

### Câu 17 — Đáp án A, D

**Domain 1 · Task 1.5 · skill 1.5.3** (chọn database theo workload)
**Vì sao đúng:**
- **A**: truy cập theo khoá đã biết, độ trễ một chữ số ms, tải đột biến 100 lần, không muốn lập kế hoạch dung lượng → **DynamoDB on-demand** (serverless, tự co giãn). Lưu ý thực tế: on-demand đáp ứng tức thì tới **gấp đôi đỉnh trước đó**; vượt quá trong vòng 30 phút vẫn có thể bị throttle, nên trước đợt mở bán lớn có thể pre-warm bằng **warm throughput**.
- **D**: phân tích có join, gần real-time, không ảnh hưởng store vận hành → **zero-ETL từ DynamoDB sang Redshift**: không tự dựng pipeline, đọc trên bản sao ở Redshift nên cô lập tải.

**Vì sao các phương án khác sai:**
- B: Aurora chỉ có một writer và co giãn replica không xử lý nổi cú tăng 100 lần ghi trong vài phút; phải quản lý dung lượng/kết nối.
- C: ElastiCache là cache với replica bất đồng bộ, snapshot định kỳ; dùng làm store chính có thể mất ghi (nếu cần bền thì mới là MemoryDB), và không phục vụ báo cáo SQL có join.
- E: `Scan` toàn bảng từ BI tiêu tốn RCU và làm ảnh hưởng chính bảng vận hành, ngược yêu cầu cô lập.

**Tài liệu:** [Task 1.5 §3.2 Bảng chọn database](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) · [§3.4 DynamoDB](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) · [§1.4 Zero-ETL](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing)

---

### Câu 18 — Đáp án C

**Domain 1 · Task 1.5 · skill 1.5.5** (kiến trúc lưu trữ theo mẫu truy cập)
**Vì sao đúng:** HPC/render, nhiều trăm node đọc song song thông lượng rất cao, độ trễ dưới ms, dữ liệu gốc ở S3, dùng tạm vài tuần → **FSx for Lustre**. Chế độ **scratch** (không nhân bản, rẻ nhất) là hợp lý vì S3 là nguồn sự thật; liên kết S3 (data repository association) tải file khi cần (lazy) và xuất kết quả về S3.

**Vì sao các phương án khác sai:**
- A: EFS có độ trễ đọc khoảng 1 ms và ghi khoảng 2,7 ms (theo docs), không đạt yêu cầu dưới ms; phải đồng bộ DataSync trước mỗi job, thêm chi phí và thời gian.
- B: FSx for ONTAP Multi-AZ trả tiền cho độ bền/HA và tính năng đa giao thức mà workload không cần; đắt hơn.
- D: EBS Multi-Attach chỉ trong cùng AZ, tối đa 16 instance gắn đồng thời (đề cần 400), chỉ dùng cho io1/io2 với ứng dụng nhận biết cluster, không phải file system chia sẻ.

**Tài liệu:** [Task 1.5 §5.5 FSx: bốn biến thể](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) · [§5.1 Chọn loại lưu trữ](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ)

---

### Câu 19 — Đáp án C, E

**Domain 1 · Task 1.5 · skill 1.5.7** (data catalog và chia sẻ dữ liệu xuyên account)
**Vì sao đúng:**
- **C**: **Lake Formation + LF-Tags (LF-TBAC)**: đăng ký S3 location, gắn thẻ `classification` lên database/bảng/cột (cột kế thừa từ bảng, ghi đè được), cấp quyền theo biểu thức thẻ cho account hoặc OU qua **RAM**. Quyền theo phân loại thay vì từng bảng, ẩn cột PII khác nhau mỗi bảng, **không copy dữ liệu**.
- **E**: engine tích hợp (Athena) cần **resource link** trong catalog của account nhận; **data lake admin của account nhận** cấp lại quyền cho principal nội bộ, nên mỗi business unit tự quyết định ai được dùng.

**Vì sao các phương án khác sai:**
- A: bucket policy chỉ ở mức object/prefix, không có quyền cột; workgroup không phải cơ chế phân quyền dữ liệu.
- B: tạo bản sao đã che cho 14 account là copy dữ liệu và thêm ETL vận hành, trái yêu cầu.
- D: Glue catalog resource policy dùng IAM thuần, không có quyền cột/hàng; lọc PII bằng IAM policy từng account không làm được.

**Tài liệu:** [Task 1.5 §7.2 Mô hình quyền Lake Formation](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền) · [§7.3 Chia sẻ xuyên account](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation) · [§7.4 So sánh cách chia sẻ](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh)

---

### Câu 20 — Đáp án B

**Domain 2 · Task 2.1 · skill 2.1.1** (federation, IAM Identity Center, SCIM)
**Vì sao đúng:** Triệu chứng: user cũ vẫn đăng nhập được (SAML còn hoạt động) nhưng user/group mới và thay đổi **không được đồng bộ**, và sự cố xảy ra đúng **một năm** sau khi cấu hình. **Access token SCIM của Identity Center có hiệu lực 1 năm**; hết hạn thì provisioning dừng (AWS có nhắc từ 90 ngày trước). Cách xử lý: tạo token mới ở Identity Center và cập nhật trong cấu hình provisioning của Okta.

**Vì sao các phương án khác sai:**
- A: chứng chỉ SAML hết hạn sẽ làm **đăng nhập** thất bại cho mọi người, trái với dữ kiện user cũ vẫn vào được.
- C: re-provision permission set chỉ cần khi **đổi permission set**; thay đổi user/group đến từ IdP qua SCIM, không liên quan.
- D: Identity Center với external IdP không có thao tác "directory sync từ Organizations"; nguồn sự thật là IdP qua SCIM.

**Tài liệu:** [Task 2.1 §1.3 SCIM và nguồn danh tính ngoài](../D2-bao-mat-governance/2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài)

---

### Câu 21 — Đáp án C

**Domain 2 · Task 2.1 · skill 2.1.3** (least privilege, permissions boundary)
**Vì sao đúng:** **Permissions boundary** là trần quyền của một role: quyền hiệu lực là giao của identity policy và boundary, nên dù gắn `AdministratorAccess` role vẫn không vượt baseline. Mẫu uỷ quyền an toàn: cho dev `iam:CreateRole`, `AttachRolePolicy`, `PutRolePolicy` **chỉ khi** điều kiện `iam:PermissionsBoundary` bằng ARN boundary đã duyệt, cộng **Deny** xoá boundary khỏi role và sửa chính boundary policy.

**Vì sao các phương án khác sai:**
- A: SCP là trần cho **cả account**, và allow-list chỉ S3/DynamoDB sẽ chặn luôn `iam:CreateRole` của chính developer; không giải quyết bài toán "mỗi role không vượt baseline".
- B: Access Analyzer validation trong CI/CD là kiểm soát phát hiện/đi trước deploy, có thể bị bỏ qua (tạo role trực tiếp bằng console/CLI), không phải trần cưỡng chế.
- D: session policy do bên gọi truyền khi assume; dịch vụ như Lambda/ECS assume role không kèm session policy của bạn, nên không thể ép.

**Tài liệu:** [Task 2.1 §3.4 Permissions boundary](../D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) · [§3.1 Công thức đánh giá policy](../D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu)

---

### Câu 22 — Đáp án B, D

**Domain 2 · Task 2.1 · skill 2.1.5** (workload identity hybrid, IAM Roles Anywhere)
**Vì sao đúng:** Server on-prem đã có chứng chỉ X.509 từ CA nội bộ, nên dùng **IAM Roles Anywhere**:
- **B**: **trust anchor** tham chiếu chứng chỉ CA nội bộ; **profile** chọn role (kèm session policy nếu cần); trust policy của role tin `rolesanywhere.amazonaws.com` và nên thêm điều kiện theo thuộc tính chứng chỉ (CN/SAN thành principal tag).
- **D**: trên server, `aws_signing_helper` làm `credential_process` cho SDK: ký request bằng private key, nhận credential tạm; source identity lấy từ CN nên CloudTrail biết từng server.

**Vì sao các phương án khác sai:**
- A: xoay khoá 30 ngày vẫn là **credential dài hạn** nằm trên server.
- C: Cognito identity pool không nhận chứng chỉ X.509 làm provider cho workload máy chủ (đó là việc của Roles Anywhere); Cognito cũng ngoài ý đồ workload identity này.
- E: đề loại trừ hybrid activation; credential SSM Agent cũng không dành cho ứng dụng gọi S3, và không dùng PKI sẵn có.

**Tài liệu:** [Task 2.1 §5 IAM Roles Anywhere](../D2-bao-mat-governance/2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere) · [§5.2 Chọn giải pháp cho workload ngoài AWS](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

---

### Câu 23 — Đáp án A

**Domain 2 · Task 2.1 · skill 2.1.3** (ABAC, session tag)
**Vì sao đúng:** **ABAC**: Identity Center có **attributes for access control**, chuyển thuộc tính `Project` từ IdP thành session tag (`aws:PrincipalTag/Project`). Một permission set duy nhất dùng điều kiện `aws:ResourceTag/Project = ${aws:PrincipalTag/Project}`. Vì ABAC chỉ an toàn nếu chỉ người được phép mới đổi tag, thêm **Deny** hành động sửa tag `Project` (đặc biệt `TagResource`/`CreateTags`) để chặn tự leo thang.

**Vì sao các phương án khác sai:**
- B: vẫn là 30 permission set cần re-provision mỗi lần đổi; chỉ tự động hoá việc tạo, không giải quyết gốc vấn đề.
- C: access portal không truyền session policy tuỳ ý khi đăng nhập; cơ chế đúng là attribute-based/session tag.
- D: cho phép mọi action trên mọi resource có tag `Project` thì mọi project đều thấy nhau; Config rule chỉ phát hiện sau khi sự cố đã xảy ra.

**Tài liệu:** [Task 2.1 §3.6 ABAC với session tag](../D2-bao-mat-governance/2.1-identity-federation.md#36-abac-với-session-tag) · [§1.2 IAM Identity Center](../D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm)

---

### Câu 24 — Đáp án D

**Domain 2 · Task 2.2 · skill 2.2.1** (mã hoá at rest với customer managed key, cross-account)
**Vì sao đúng:** Dùng CMK ở account khác cần **cả hai phía**: (1) **key policy** ở Account A cho phép principal/Account B; (2) **IAM policy** ở Account B cho phép action KMS trên **ARN đầy đủ** của key. Cấp cho đúng **role Glue** thay vì cả account root là cách giữ least privilege. Bucket policy chỉ lo quyền S3, không cấp quyền KMS.

**Vì sao các phương án khác sai:**
- A: **AWS managed key không chia sẻ cross-account** được (không sửa key policy); phải dùng CMK.
- B: bucket policy không phải nơi cấp quyền cho KMS key.
- C: thiếu key policy ở Account A cho phép; IAM policy bên B một mình không đủ vì key policy là cửa chính bắt buộc.

**Tài liệu:** [Task 2.2 §1.5 KMS xuyên account](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account) · [§1.4 Key policy, IAM policy, grants](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá)

---

### Câu 25 — Đáp án B

**Domain 2 · Task 2.2 · skill 2.2.3** (HSM chuyên dụng, CloudHSM)
**Vì sao đúng:** "**Single-tenant**, FIPS 140-2/3 Level 3, **chỉ nhân sự công ty quản lý khoá và user HSM**, JCE" → **AWS CloudHSM** (hỗ trợ PKCS#11, JCE, OpenSSL, CNG; user HSM nằm ngoài IAM, AWS không nhìn thấy khoá). Chịu lỗi AZ → cluster có **từ 2 HSM trở lên ở các AZ khác nhau** (khoá tự đồng bộ giữa các HSM). AWS khuyến nghị ít nhất 3 HSM ở các AZ khác nhau nếu cần độ bền cho khoá mới tạo.

**Vì sao các phương án khác sai:**
- A: KMS là multi-tenant do AWS quản lý, không đáp ứng "HSM dành riêng, công ty quản lý user"; multi-Region key chỉ là sao chép khoá giữa Region.
- C: một HSM là **điểm lỗi đơn**; backup giúp khôi phục nhưng không giữ dịch vụ sẵn sàng khi mất AZ.
- D: XKS dùng khi đề yêu cầu khoá **nằm ngoài AWS**; đề không yêu cầu vậy, và thêm phụ thuộc độ trễ/độ sẵn sàng của hệ thống ngoài; KMS API cũng không phải JCE provider cho HSM.

**Tài liệu:** [Task 2.2 §3 CloudHSM](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) · [§1.7 Custom key store và XKS](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store)

---

### Câu 26 — Đáp án C

**Domain 2 · Task 2.2 · skill 2.2.1** (customer managed key, multi-Region keys)
**Vì sao đúng:** **Multi-Region key** là tập primary + replica có **cùng key ID (`mrk-`) và cùng key material**, dùng thay thế nhau: mã hoá ở Region A, giải mã ở Region B **mà không gọi KMS xuyên Region và không mã hoá lại**. Đây là đúng trường hợp phát huy của MRK: **client-side encryption** (AWS Encryption SDK, DynamoDB Encryption Client) và DR.

Lưu ý: **không thể chuyển một single-Region key đang có thành multi-Region key**. Dữ liệu cũ muốn giải mã được ở us-west-2 phải được mã hoá lại dưới MRK (đề đã tách việc này thành dự án di chuyển riêng).

**Vì sao các phương án khác sai:**
- A: rotation không đổi key ID, không tạo bản sao ở Region khác; us-west-2 vẫn phải gọi key ở us-east-1.
- B: key riêng ở us-west-2 có material khác, nên phải giải mã rồi mã hoá lại (đúng điều đề cấm) và vẫn cần gọi key us-east-1 khi giải mã.
- D: bỏ client-side encryption làm mất yêu cầu mã hoá phía client; AWS owned key không cho kiểm soát/audit.

**Tài liệu:** [Task 2.2 §1.3 Multi-Region keys](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk) · [§1.6 Rotation](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws)

---

### Câu 27 — Đáp án A

**Domain 2 · Task 2.3 · skill 2.3.1** (cấu trúc tổ chức, landing zone, Account Factory)
**Vì sao đúng:** "Có sẵn organization 45 account", "guardrail + tự động hoá cấp account", "ít vận hành nhất", "không xây từ đầu" → **AWS Control Tower** (đăng ký OU và enroll account hiện có). "Yêu cầu **Terraform + Git + PR**, tuỳ biến sau khi tạo" → **Account Factory for Terraform (AFT)**: account request là file Terraform, `git push` kích hoạt tạo/tuỳ biến; AFT cần một AFT management account riêng.

**Vì sao các phương án khác sai:**
- B: tự dựng landing zone là tối đa công vận hành, ngược "không xây từ đầu".
- C: Account Factory dựng trên Service Catalog là mô hình ticket/console, không có GitOps Terraform; chỉ tuỳ biến vừa phải.
- D: **CfCT** triển khai CloudFormation StackSets và SCP tuỳ biến qua CodePipeline; nó không tạo account từ manifest và không dùng Terraform.

**Tài liệu:** [Task 2.3 §2.3 Account Factory, AFC, AFT, CfCT](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#23-account-factory-account-factory-customization-aft-cfct) · [§1.4 Landing zone là gì](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#14-landing-zone-là-gì)

---

### Câu 28 — Đáp án C, E

**Domain 2 · Task 2.3 · skill 2.3.3** (chia sẻ tài nguyên xuyên account, RAM, Transit Gateway)
**Vì sao đúng:**
- **C**: chỉ bật trusted access trong Organizations (`enable-aws-service-access`) là **chưa đủ**: management account phải chạy **`ram enable-sharing-with-aws-organization`** (tạo SLR `AWSServiceRoleForResourceAccessManager`). Chưa làm bước này thì RAM không cho chọn organization/OU làm principal.
- **E**: sau đó, tạo resource share ở network account với principal là **ARN của OU hoặc organization** và tài nguyên là TGW. Trong cùng organization **không có invitation**, account mới vào OU tự có quyền.

**Vì sao các phương án khác sai:**
- A: lời mời chỉ dùng khi chia sẻ **ngoài** organization; đề không muốn account owner phải chấp nhận.
- B: Transit Gateway được chia sẻ qua RAM chứ không có resource-based policy kiểu `PrincipalOrgID` như S3/KMS.
- D: liệt kê 120 account ID không tự phủ account tương lai, và không giải quyết gốc vấn đề (chưa bật sharing với Organizations).

**Tài liệu:** [Task 2.3 §4.1 RAM: cách hoạt động](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động) · [§4.2 Tài nguyên hay ra đề](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#42-tài-nguyên-hay-ra-đề)

---

### Câu 29 — Đáp án D

**Domain 2 · Task 2.3 · skill 2.3.5** (giám sát tuân thủ tự động: Config, conformance pack)
**Vì sao đúng:** **Phân biệt aggregator (xem) và organization conformance pack/rule (triển khai).** Ủy quyền Config cho account Security (delegated administrator) để tránh dùng management account; `PutOrganizationConformancePack` triển khai rule S3 (mã hoá, public access) kèm **remediation qua SSM Automation** cho mọi account (account mới vào tổ chức tự nhận), và **organization aggregator** cho góc nhìn tập trung. Ít vận hành nhất vì là cơ chế native.

**Vì sao các phương án khác sai:**
- A: aggregator **chỉ đọc**, không triển khai rule hay remediation.
- B: tự dựng StackSet + Lambda + EventBridge là làm lại thứ organization conformance pack đã có, nhiều vận hành.
- C: CloudTrail Lake không còn nhận khách hàng mới từ 31/05/2026, và tự viết Lambda mỗi account là tăng vận hành; nó cũng chỉ phát hiện thay đổi policy chứ không đánh giá cấu hình liên tục.

**Tài liệu:** [Task 2.3 §6.1 AWS Config rules](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) · [§3.3 Config aggregator](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung)

---

### Câu 30 — Đáp án B, D

**Domain 2 · Task 2.3 · skill 2.3.1** (guardrails của Control Tower: preventive, detective, proactive)
**Vì sao đúng:** Ba kiểu control theo **thời điểm tác động**:
- **B**: **proactive control** (dựa trên **CloudFormation Hooks**) kiểm template **trước khi** tạo tài nguyên; vi phạm thì không provision: đúng yêu cầu (1).
- **D**: **detective control** (AWS Config rule) đánh giá tài nguyên **đã tồn tại** và hiện kết quả non-compliant trên dashboard: đúng yêu cầu (2).

**Vì sao các phương án khác sai:**
- A: detective control **không chặn**, chỉ phát hiện sau khi tạo; muốn chặn phải dùng preventive (SCP) hoặc proactive.
- C: proactive control **không quét tài nguyên đã tồn tại**; đó là việc của detective.
- E: *elective* là mức khuyến nghị (guidance), không phải cơ chế; control phải được bật trên OU, không có control tự áp mọi OU (chỉ mandatory mới luôn bật).

**Tài liệu:** [Task 2.3 §2.2 Controls (guardrails)](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails)

---

### Câu 31 — Đáp án B

**Domain 2 · Task 2.3 · skill 2.3.5** (Security Hub CSPM, quản trị tập trung)
**Vì sao đúng:** Chuẩn hiện hành: **delegated administrator** cho Security Hub CSPM, **cross-Region aggregation** gom finding/điểm bảo mật về home Region, và dùng **Security Hub CSPM policy (declarative policy) của Organizations** để bật dịch vụ, tiêu chuẩn (CIS), control cho cả tổ chức, kể cả account tạo sau. Config recording đã bật (CSPM cần Config vì phần lớn control chạy trên Config service-linked rule). Ít vận hành nhất.

**Vì sao các phương án khác sai:**
- A: bật tay và mời từng account (200 account × 3 Region) không bền vững, không tự động cho account mới.
- C: conformance pack CIS trong Config cho kiểm tra, nhưng không có điểm bảo mật, finding gộp và cross-Region aggregation như Security Hub CSPM; và triển khai từng account là nhiều việc.
- D: bật ở management account (nơi không nên chạy công cụ hằng ngày) không tự bật cho member account; org trail là log API, không thu finding CSPM.

**Tài liệu:** [Task 2.3 §6.2 Security Hub CSPM: quản trị tập trung](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#62-security-hub-cspm-quản-trị-tập-trung) · [§6.3 CSPM và Security Hub mới](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi)

---

### Câu 32 — Đáp án A, C, E

**Domain 2 · Task 2.4 · skill 2.4.1** (bảo vệ dữ liệu: mã hoá, kiểm soát truy cập, audit log)
**Vì sao đúng:** Ba yêu cầu ứng với "ba chân" của data protection:
- **A (encryption)**: **SSE-KMS với customer managed key** cho phép thấy từng lần dùng khoá trong CloudTrail và disable key ngay; key policy tách key administrator và key user.
- **C (access control)**: **RCP** là trần quyền cho **tài nguyên**, áp cho mọi principal kể cả ngoài organization; mẫu Deny với `aws:PrincipalOrgID` (loại trừ service principal bằng `aws:PrincipalIsAWSService`) giữ vững ngay cả khi developer cấu hình sai bucket policy.
- **E (audit)**: **CloudTrail data events** cho S3 ghi từng `GetObject`; đẩy về bucket Log Archive để bất biến.

**Vì sao các phương án khác sai:**
- B: SSE-S3 (AWS-owned) không cho audit từng lần dùng khoá hay thu hồi quyền dùng; server access log không phải audit trail chuẩn cho kiểm toán (best-effort).
- D: **SCP không áp lên principal ngoài organization** (đó là việc của RCP), và chặn `PutBucketPolicy` không ngăn principal ngoài đọc dữ liệu nếu policy đã cho phép.

**Tài liệu:** [Task 2.4 §1.1 Khung ba chân](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#11-khung-ba-chân-của-data-protection) · [§1.2 Mẫu thiết kế dữ liệu nhạy cảm trong S3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci) · [Task 2.3 §5.3 RCP](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

---

### Câu 33 — Đáp án C

**Domain 2 · Task 2.4 · skill 2.4.3** (audit trail cho workload chịu quy định, kể cả AI)
**Vì sao đúng:** **Model invocation logging** là nguồn duy nhất chứa **prompt/response** và `identity.arn`, nhưng đích (S3 và/hoặc CloudWatch Logs) phải **cùng account và cùng Region** với cấu hình log. Mẫu chuẩn: bật log ở từng account/Region với đích S3 cùng account (SSE-KMS), rồi **S3 replication cùng Region** về bucket Log Archive có **Object Lock** (bất biến), lifecycle theo retention 7 năm. Gần như không cần code.

**Vì sao các phương án khác sai:**
- A: CloudTrail ghi **ai/khi nào/từ đâu**, **không chứa nội dung prompt/response**.
- B: đích log cross-account **không được hỗ trợ**.
- D: dùng CloudWatch Logs rồi tự viết Lambda xuất hằng giờ là nhiều code, thiếu Object Lock/bất biến ngay từ đầu; đề yêu cầu ít code nhất.

**Tài liệu:** [Task 2.4 §3.2 Audit trail cho dịch vụ AI](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai) · [Task 2.3 §3.5 Log của mô hình AI](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi)

---

### Câu 34 — Đáp án A, C

**Domain 2 · Task 2.4 · skill 2.4.5** (thu thập bằng chứng tuân thủ và báo cáo)
**Vì sao đúng:** Bằng chứng có **hai nửa**:
- **Phía AWS** (security *of* the cloud): **AWS Artifact**: tải báo cáo SOC 2; **BAA** được chấp nhận **cho cả organization từ management account**, phủ mọi account hiện tại và tương lai → **A**.
- **Phía khách hàng** (security *in* the cloud): **organization conformance pack** dựa trên mẫu HIPAA + **Security Hub CSPM standards** cho bằng chứng cấu hình liên tục → **C**.

**Vì sao các phương án khác sai:**
- B: chấp nhận BAA riêng 80 account không tự phủ account tương lai và tốn công; đề yêu cầu phủ cả "current and future".
- D: **Artifact hỗ trợ trusted access với Organizations nhưng không có delegated administrator**; chỉ management account chấp nhận organization agreement.
- E: **Audit Manager không nhận khách hàng mới từ 30/04/2026** (đề nói công ty chưa dùng Audit Manager); AWS hướng tới Config conformance pack.

**Tài liệu:** [Task 2.4 §5.2 AWS Artifact](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact) · [§5.3 Phía khách hàng](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#53-phía-khách-hàng-thu-thập-tự-động-hoá-và-báo-cáo) · [§5.1 Hai nửa của bằng chứng](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#51-hai-nửa-của-bằng-chứng)

---

### Câu 35 — Đáp án A

**Domain 2 · Task 2.4 · skill 2.4.1** (bảo vệ dữ liệu: bất biến, mã hoá, kiểm soát truy cập)
**Vì sao đúng:** "Không ai, **kể cả root**, được sửa/xoá trong 7 năm" = **S3 Object Lock chế độ compliance** (cần versioning), không ai xoá được tới hết retention. "Customer managed key để audit" = **SSE-KMS với CMK**. "Chỉ truy cập từ VPC qua gateway endpoint" = bucket policy **Deny** khi request không đi qua endpoint (`aws:SourceVpce`/`aws:SourceVpc`) kết hợp endpoint policy; cần cẩn thận để không tự khoá mình.

**Vì sao các phương án khác sai:**
- B: **governance mode** cho phép principal có `s3:BypassGovernanceRetention` (hoặc root) vượt retention; không đạt "không ai".
- C: MFA Delete và lifecycle chuyển lớp không làm đối tượng bất biến; chủ account có MFA vẫn xoá được.
- D: S3 Glacier Vault Lock áp cho **vault Glacier** (API cũ), không phải object trong S3; thêm nữa SSE-S3 không đáp ứng yêu cầu CMK để audit.

**Tài liệu:** [Task 2.4 §1.2 Mẫu thiết kế dữ liệu nhạy cảm trong S3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#12-mẫu-thiết-kế-dữ-liệu-nhạy-cảm-trong-s3-phipiipci) · [Task 2.1 §4.3 VPC endpoint policy](../D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

---

### Câu 36 — Đáp án D

**Domain 2 · Task 2.5 · skill 2.5.1** (kiểm soát nội dung và tuân thủ cho GenAI, Bedrock Guardrails)
**Vì sao đúng:** Yêu cầu "mọi lời gọi ở 60 account, **không đổi code**, member **không được làm yếu**, ít vận hành nhất" → **organization-level enforcement bằng Amazon Bedrock policy** của AWS Organizations. Quy trình: tạo guardrail ở **mọi Region cần ép** (không dùng Automated Reasoning), tạo **version số** bất biến, gắn **resource-based policy** cho `bedrock:ApplyGuardrail`, cấp IAM cho role gọi model, bật policy type Bedrock, rồi gắn vào root/OU một policy khai báo **ARN:version của guardrail cho từng Region**. Kiểm tra bằng `DescribeEffectivePolicy`.

**Vì sao các phương án khác sai:**
- A: điều kiện `bedrock:GuardrailIdentifier` chỉ **từ chối** lời gọi không nêu guardrail, buộc developer phải sửa code truyền guardrail, trái yêu cầu.
- B: account-level enforcement (`PutEnforcedGuardrailConfiguration`) phải chạy ở mỗi account × mỗi Region (120 lần, có drift) và admin từng account có thể thay đổi; không phải kiểm soát tập trung.
- C: DRAFT không bất biến và không dùng cho enforcement; cấu hình agent không phủ `InvokeModel`/`Converse` trực tiếp.

**Tài liệu:** [Task 2.5 §1.7 Organization-level enforcement](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý) · [§1.6 Ép buộc guardrail: ba tầng](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng)

---

### Câu 37 — Đáp án B, E

**Domain 2 · Task 2.5 · skill 2.5.3** (giám sát của con người, quy trình phê duyệt)
**Vì sao đúng:**
- **B**: **Step Functions Standard + `.waitForTaskToken`** tạm dừng bền vững tới 1 năm, không tốn compute lúc chờ; **HeartbeatSeconds/TimeoutSeconds** và `Catch States.Timeout` để *fail-closed* (từ chối chuyển tiền sau 72 giờ); lịch sử execution làm audit trail.
- **E**: link phê duyệt phải **xác thực người duyệt** (IdP/Cognito) rồi gọi API/Lambda **trong cùng account với state machine** (task token chỉ gửi được từ cùng account) để `SendTaskSuccess/Failure`.

**Vì sao các phương án khác sai:**
- A: token trong URL công khai không xác thực cho phép bất kỳ ai duyệt; vi phạm yêu cầu "chỉ manager đã xác thực".
- C: **Express không hỗ trợ `.waitForTaskToken`** (chỉ Request-Response) và giới hạn 5 phút.
- D: Lambda polling bị giới hạn thời gian chạy mỗi lần và tốn compute liên tục; không phải pause bền vững.

**Tài liệu:** [Task 2.5 §3.2 Step Functions callback pattern](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) · [§3.4 Chọn cơ chế](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế)

---

### Câu 38 — Đáp án C

**Domain 2 · Task 2.5 · skill 2.5.1** (Guardrails: PII mask và những chỗ không được che)
**Vì sao đúng:** Mask/anonymize của Guardrails chỉ áp cho nội dung **gửi tới model và trả về từ model**. Trong **model invocation log**, trường `input` **luôn chứa request gốc chưa che**, bất kể guardrail có can thiệp. Vì phải giữ logging cho audit, hãy bảo vệ chính nơi lưu log: **CloudWatch Logs data protection policy** (phát hiện/che dữ liệu nhạy cảm), mã hoá bằng **customer managed KMS key**, kiểm soát truy cập chặt, và retention hợp lý.

**Vì sao các phương án khác sai:**
- A: filter có thể đặt riêng cho input/output, nhưng dù che ở input, log gọi vẫn là bản gốc; vấn đề không nằm ở cấu hình filter.
- B: guardrail chạy được với version/draft như thiết kế; không có cơ chế "version làm log được che". Triệu chứng không liên quan.
- D: lỗi không đặc thù cho streaming; log luôn ghi input gốc ở cả hai kiểu gọi.

**Tài liệu:** [Task 2.5 §1.4 PII: block hay mask](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#14-pii-block-hay-mask-và-những-chỗ-không-được-che) · [Task 1.2 §1.6 Mạng và logging](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#16-mạng-và-logging)

### Câu 39 — Đáp án C
**Domain 3 · Task 3.1 · skill 3.1.1** (chọn purchase option theo mẫu sử dụng: Savings Plans, RI, ODCR).

**Vì sao đúng:** Kế hoạch có ba biến động: đổi family (m5 → Graviton), đổi dịch vụ (EC2 → Fargate) và nhiều account. **Compute Savings Plan** áp cho EC2 (mọi family, size, Region), Fargate và Lambda nên cam kết vẫn dùng được sau khi chuyển đổi. Cam kết phải bằng mức **sàn dùng liên tục thấp nhất** (300 vCPU), không phải trung bình hay đỉnh, vì commitment của một giờ không chuyển sang giờ khác. Mua ở management account với *open sharing* mặc định để toàn org hưởng.

**Vì sao sai:**
- A: EC2 Instance SP gắn với **một family trong một Region**; khi chuyển sang Graviton hoặc Fargate thì cam kết bị bỏ không, không sửa được sau khi mua. Cam kết theo đỉnh 700 vCPU còn lãng phí 18 giờ mỗi ngày.
- B: Convertible RI chỉ đổi giữa các cấu hình EC2 (và đổi phải bằng hoặc hơn giá trị), **không phủ Fargate**; phần Fargate vẫn On-Demand và phải quản lý đổi RI thủ công.
- D: Cam kết theo mức **trung bình** (khoảng 400 vCPU) lớn hơn sàn 300, nên có nhiều giờ trả tiền cho commitment không dùng; ODCR **không có chiết khấu** (chỉ đảm bảo công suất), nên không giảm giá giờ cao điểm.

**Tài liệu:** [3.1 §1.2 Các loại Savings Plans](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws), [§1.6 Chọn mô hình theo mẫu sử dụng](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#16-chọn-mô-hình-theo-mẫu-sử-dụng--ví-dụ-tính-tay)

---

### Câu 40 — Đáp án B, D
**Domain 3 · Task 3.1 · skill 3.1.3** (rightsizing và scaling theo số liệu: scheduled scaling, target tracking, Fargate Spot).

**Vì sao đúng:**
- B: Đỉnh **lặp lại và biết trước** (08:00–10:00) nhưng instance cần 8 phút warm-up, nên **scheduled action** nâng `min` trước đỉnh để có sẵn công suất; giữ **target tracking** để xử lý các đợt chiến dịch bất thường và scale-in sau đó.
- D: Dịch vụ render **idempotent, có checkpoint, chịu khởi động lại** nên hợp **Fargate Spot** (giảm tới ~70%). Capacity provider strategy với `base` trên FARGATE giữ tối thiểu số task ổn định, phần còn lại (`weight`) chạy FARGATE_SPOT.

**Vì sao sai:**
- A: Chỉ dùng scheduled, cỡ theo đỉnh: không thích nghi với đợt tăng bất thường (thiếu công suất) và tốn tiền ngoài đỉnh.
- C: API phục vụ khách hàng bị Spot thu hồi (cảnh báo 2 phút) sẽ làm giảm trải nghiệm; Spot chỉ hợp tải chịu ngắt.
- E: Zonal RI cỡ theo đỉnh = trả tiền 24/7 cho công suất chỉ dùng 2–6 giờ/ngày; đỉnh ngắn không đáng cam kết.

**Tài liệu:** [3.1 §3.2 Scaling policies và tắt ngoài giờ](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#32-scaling-policies-và-tắt-ngoài-giờ), [§1.5 Spot](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt)

---

### Câu 41 — Đáp án A
**Domain 3 · Task 3.2 · skill 3.2.1** (CloudFront, Origin Shield, chiến lược cache).

**Vì sao đúng:** Mỗi regional edge cache khi miss đều gọi origin riêng. **Origin Shield** là lớp cache trung tâm gộp (request collapsing) mọi miss thành **một** request tới origin cho mỗi object, giảm tải và chi phí origin. Phải chọn Region Origin Shield có **độ trễ thấp nhất tới origin** (không phải gần người dùng). Chuẩn hoá cache key (bỏ query string/header thừa) tăng cache hit ratio, không cần đổi ứng dụng.

**Vì sao sai:**
- B: Đặt Origin Shield gần người dùng làm tăng độ trễ tới origin; vị trí đúng là gần origin.
- C: Tách distribution theo châu lục nhân bản origin và **chia nhỏ cache**, làm tăng cache miss và chi phí vận hành.
- D: Price class chỉ giới hạn edge location phục vụ (giảm giá data transfer cho người dùng, tăng độ trễ cho Á/Nam Mỹ), không gộp request về origin.

**Tài liệu:** [3.2 §1.3 Origin Shield](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#13-origin-shield), [§1.2 Tối đa hoá cache hit ratio](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#12-tối-đa-hoá-cache-hit-ratio-đòn-bẩy-chi-phí-số-1)

---

### Câu 42 — Đáp án A, D
**Domain 3 · Task 3.2 · skill 3.2.3** (nhân bản đa Region có ý thức chi phí: S3 CRR).

**Vì sao đúng:**
- D: Rule CRR có **filter theo prefix** chỉ nhân bản 30 TB cần thiết (không trả transfer/PUT cho 370 TB còn lại) và chọn **storage class rẻ ở đích** (Glacier Instant Retrieval hợp dữ liệu hiếm đọc).
- A: CRR **chỉ sao chép object mới** sau khi rule có hiệu lực; 30 TB đã tồn tại phải dùng **S3 Batch Replication** một lần.

**Vì sao sai:**
- B: Nhân bản cả bucket rồi xoá ở đích vẫn trả transfer liên Region + request + lưu trữ tạm cho dữ liệu không cần.
- C: RTC là phụ phí (transfer theo GB + metrics) cho SLA 15 phút; RPO nhiều giờ thì không cần.
- E: SRR chỉ nhân bản trong **cùng Region**, không đáp ứng yêu cầu có bản sao ở eu-west-1.

**Tài liệu:** [3.2 §3.1 S3 Cross-Region Replication](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#31-s3-cross-region-replication-crr)

---

### Câu 43 — Đáp án D
**Domain 3 · Task 3.2 · skill 3.2.5** (chi phí truyền dữ liệu cho AI/ML: cross-Region inference).

**Vì sao đúng:** **Geographic cross-Region inference profile** (ví dụ EU) định tuyến request giữa các Region trong cùng địa lý, tăng throughput on-demand mà không phải quản lý triển khai thứ hai, **giá chuẩn và không phụ phí định tuyến**, giữ dữ liệu trong địa lý (với các model đã kiểm tra, gọi từ eu-central-1 chỉ tới các Region thuộc EU). SCP/IAM phải cho phép gọi model ở **mọi Region đích** của profile.

**Vì sao sai:**
- A: Global profile rẻ hơn (~10%) nhưng có thể định tuyến ra **ngoài EU**, vi phạm yêu cầu cư trú dữ liệu.
- B: Tự gọi endpoint Region khác phát sinh **data transfer liên Region**, thêm độ trễ và phải quản lý hai triển khai.
- C: Provisioned Throughput hiện **không dùng được với inference profile**.

**Tài liệu:** [3.2 §5.1 Cross-Region inference của Bedrock](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#51-cross-region-inference-cris-của-amazon-bedrock--theo-docs)

---

### Câu 44 — Đáp án B
**Domain 3 · Task 3.3 · skill 3.3.1** (chiến lược phân bổ chi phí; tag không phủ hết).

**Vì sao đúng:** Business unit ánh xạ theo **account**, nên **Cost Category** với rule theo `LINKED_ACCOUNT` gán được 100% chi phí (gồm credit, refund) mà không cần gắn tag. Chi phí chung (TGW, NAT, Support) không gắn tag được: dùng **split charge rule** chia theo tỉ lệ. Ít công sức vận hành nhất.

**Vì sao sai:**
- A: Bắt buộc tag trên mọi tài nguyên tốn công, và chi phí không gắn tag được (Support, credit, một số phí chung) vẫn thành "untagged".
- C: `aws:createdBy` cho biết ai tạo tài nguyên, không phải BU; không giải quyết chi phí chung.
- D: Tag policy chỉ chuẩn hoá khoá/giá trị và báo cáo tuân thủ, **không phân bổ chi phí** và không bắt tag phải tồn tại.

**Tài liệu:** [3.3 §4.1 Cost Categories](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories), [§1.1 Các loại nhãn](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#11-các-loại-nhãn-có-thể-dùng-để-phân-bổ)

---

### Câu 45 — Đáp án C, E
**Domain 3 · Task 3.3 · skill 3.3.3** (thực thi tagging bằng policy: SCP, tag policy, Config).

**Vì sao đúng:**
- C: **SCP** là kiểm soát **phòng ngừa**: `Deny` `RunInstances`/`CreateVolume` khi điều kiện `Null` trên `aws:RequestTag/CostCenter` là true thì không tạo được tài nguyên thiếu tag.
- E: **Tag policy** quy định chữ hoa/thường của khoá và **giá trị cho phép**; bật `enforced_for` cho `ec2:instance`, `ec2:volume` để chặn thao tác gắn tag sai.

**Vì sao sai:**
- A: Config là **phát hiện sau khi tạo** (detective), không ngăn tạo tài nguyên; tự gắn "Unassigned" còn phá mục tiêu giá trị hợp lệ.
- B: Tag policy **không bắt buộc tag phải tồn tại**; tài nguyên không có tag không bị đánh giá và báo cáo compliance không chặn gì.
- D: Permission boundary cho phép mọi giá trị tag, rà soát hằng tuần là thủ công, không enforce.

**Tài liệu:** [3.3 §3.1 Bốn lớp kiểm soát](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát)

---

### Câu 46 — Đáp án C
**Domain 3 · Task 3.3 · skill 3.3.5** (Budgets và Cost Anomaly Detection).

**Vì sao đúng:** Yêu cầu (1) là bất thường **chưa biết trước** theo tag, kèm nguyên nhân (service, account): **Cost Anomaly Detection** (monitor theo cost allocation tag, subscription SNS; loại monitor này chỉ tạo được ở management account). Yêu cầu (2) là cảnh báo **dự báo** + hành động tự động: **Budgets** loại cost với ngưỡng forecasted 90% và **budget action** dừng EC2. Budget action dừng EC2/RDS phải được tạo **trong chính account chứa instance**.

**Vì sao sai:**
- A: Budgets ngưỡng cố định không phát hiện lệch mẫu chi tiêu bất thường, không có root cause, và không tự dừng instance.
- B: Billing alarm `EstimatedCharges` là tổng theo account, không phân tích theo tag/service, không dự báo.
- D: Từ management account có thể áp SCP/IAM cho account khác nhưng **không thể nhắm EC2/RDS ở account khác** bằng budget action.

**Tài liệu:** [3.3 §5.1 AWS Budgets](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets), [§5.2 Cost Anomaly Detection](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#52-aws-cost-anomaly-detection)

---

### Câu 47 — Đáp án B
**Domain 3 · Task 3.4 · skill 3.4.1** (tiering thông minh, lifecycle).

**Vì sao đúng:** Mẫu truy cập **không đoán được**, object lớn (≫128 KB), cần ms mọi lúc, không muốn phí truy xuất: **S3 Intelligent-Tiering** (không phí truy xuất, không thời gian tối thiểu). Chỉ dùng ba tier tự động (Frequent, Infrequent, **Archive Instant Access**) đều trả về trong mili giây.

**Vì sao sai:**
- A: Standard-IA/GIR có **phí truy xuất theo GB** và thời gian lưu tối thiểu (30/90 ngày); dữ liệu bất ngờ được phân tích lại sẽ phát sinh phí lớn.
- C: Tier **Archive Access / Deep Archive Access** (tuỳ chọn) phải **restore** trước khi đọc, vi phạm yêu cầu ms.
- D: Glacier Flexible Retrieval cần giờ để truy xuất, phí retrieval, và quản lý thủ công theo quý.

**Tài liệu:** [3.4 §1.2 S3 Intelligent-Tiering](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#12-s3-intelligent-tiering-int), [§1.5 Chọn nhanh](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#15-chọn-nhanh)

---

### Câu 48 — Đáp án A
**Domain 3 · Task 3.4 · skill 3.4.3** (capacity mode, Aurora I/O-Optimized, Serverless v2).

**Vì sao đúng:** Chi phí I/O chiếm 38% (> ngưỡng ~25% khuyến nghị) và tải chạy 24/7: **Aurora I/O-Optimized** bỏ phí I/O (đổi lấy giá instance/storage cao hơn), không cần đổi ứng dụng, không cam kết. Cluster test chỉ dùng giờ hành chính, đóng hết kết nối ban đêm: **Serverless v2 min 0 ACU** với auto-pause nên không tính phí instance khi tạm dừng (vẫn tính storage).

**Vì sao sai:**
- B: RI là cam kết 3 năm (trái yêu cầu không khoá), chỉ giảm phí instance (không giảm I/O) và dừng tay mỗi tối tốn vận hành.
- C: Serverless v2 tính theo ACU nhưng **I/O vẫn tính** nếu là Aurora Standard; tải 24/7 ổn định cũng không hợp Serverless.
- D: Thêm replica tăng chi phí instance; tổng I/O không giảm đáng kể.

**Tài liệu:** [3.4 §3.2 RDS và Aurora](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora)

---

### Câu 49 — Đáp án D
**Domain 3 · Task 3.4 · skill 3.4.5** (observability tiết kiệm: log class, retention).

**Vì sao đúng:** Ingestion là khoản lớn nhất. Log DEBUG/access ít truy vấn → lớp **Essentials** (ingestion rẻ hơn, vẫn dùng được Logs Insights). Lớp log group **không đổi được sau khi tạo**, nên phải tạo log group mới. Không lọc bỏ DEBUG vì đội vẫn cần truy vấn chúng khi điều tra. Log nuôi alarm phải ở **Standard** vì Essentials không hỗ trợ metric filter/subscription filter.

**Vì sao sai:**
- A: Không thể đổi class của log group đang tồn tại.
- B: Essentials **không hỗ trợ metric filter** nên alarm sẽ hỏng.
- C: Vẫn ingest toàn bộ ở giá Standard; giảm retention/archive S3 không giảm phí ingestion, vốn là khoản lớn nhất.

**Tài liệu:** [3.4 §5.2 Log class Standard vs Essentials](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#52-log-class-standard-vs-infrequent-access-nay-là-essentials), [§5.3 Giảm ingestion và retention](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention)

---

### Câu 50 — Đáp án B
**Domain 4 · Task 4.1 · skill 4.1.1** (discovery và portfolio assessment: map dependency, dựng wave).

**Vì sao đúng:** **Agentless Collector** (OVA cài trên vCenter) thu cấu hình, mức sử dụng và **kết nối mạng TCP** của VM VMware mà **không cài gì trong VM**, hợp ràng buộc của bộ phận bảo mật. Collector chỉ thấy **VM VMware**, nên 40 server vật lý cần **Discovery Agent**. Dữ liệu nằm ở **home Region** của Migration Hub, nơi nhóm thành ứng dụng và dựng wave.

**Vì sao sai:**
- A: Cài agent vào 900 VM vi phạm yêu cầu của security.
- C: Collector chỉ phát hiện VM trên vCenter, **không quét server vật lý**.
- D: **Migration Evaluator** dùng để dựng business case/TCO (ghép server với EC2, giấy phép), không phải công cụ map dependency của ứng dụng.

Lưu ý thời điểm: theo tài liệu, ADS đã đóng cho khách hàng mới từ 07/11/2025 và ngừng hoạt động 31/03/2027, vì vậy đề nêu rõ công ty đã là khách hàng đang dùng; AWS Transform là hướng khuyến nghị cho dự án mới. Khái niệm agent so với agentless vẫn là điểm đề thi cần nhớ.

**Tài liệu:** [4.1 §1.4 ADS: agent, agentless collector, import file](../D4-resilience-migration/4.1-chien-luoc-migration.md#14-ads-agent-agentless-collector-import-file), [§1.3 Các công cụ discovery](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment)

---

### Câu 51 — Đáp án B, D
**Domain 4 · Task 4.1 · skill 4.1.3** (migration database heterogeneous bằng DMS).

**Vì sao đúng:**
- B: Oracle → Aurora PostgreSQL là **heterogeneous**: phải chuyển schema và code (PL/SQL, trigger) bằng **DMS Schema Conversion hoặc SCT**; công cụ không chuyển 100%, assessment report chỉ ra phần phải sửa tay.
- D: **Full load + CDC** là mô hình downtime tối thiểu; nguồn Oracle cần bật **supplemental logging** (ARCHIVELOG). Cutover khi độ trễ CDC gần 0 nên vừa trong 2 giờ.

**Vì sao sai:**
- A: DMS không tự chuyển PL/SQL/trigger/index phức tạp, và full-load-only buộc ngừng ghi suốt thời gian nạp 6 TB.
- C: Data Pump tạo dump Oracle, `pg_restore` đọc dump PostgreSQL: không tương thích; cũng là downtime dài.
- E: Không có read replica Aurora PostgreSQL từ nguồn Oracle (replica cùng engine mới có).

**Tài liệu:** [4.1 §3.2 Homogeneous và heterogeneous](../D4-resilience-migration/4.1-chien-luoc-migration.md#32-homogeneous-và-heterogeneous), [§3.1 DMS: kiến trúc](../D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc), [§3.3 Schema Conversion](../D4-resilience-migration/4.1-chien-luoc-migration.md#33-schema-conversion-dms-schema-conversion-và-sct)

---

### Câu 52 — Đáp án A
**Domain 4 · Task 4.1 · skill 4.1.5** (refactor, strangler fig, hiện đại hoá dần).

**Vì sao đúng:** **Strangler fig**: đặt **facade** trước monolith (ở đây ALB giữ nguyên hostname), định tuyến từng chức năng (`/search/*`) sang dịch vụ mới bằng rule theo đường dẫn; rollback chỉ là đổi lại rule. Rủi ro thấp, không đóng băng phát hành, monolith teo dần.

**Vì sao sai:**
- B: Big-bang: phải xây xong **toàn bộ** ứng dụng mới trước; Route 53 weighted chuyển theo **cả endpoint**, không theo từng đường dẫn/chức năng.
- C: Container hoá rồi viết lại trong **một lần phát hành** là big-bang, mâu thuẫn "tăng dần".
- D: DMS chỉ đồng bộ dữ liệu; không tạo lớp định tuyến và để ứng dụng truy vấn trực tiếp bảng mới làm thay đổi monolith, khó rollback.

**Tài liệu:** [4.1 §5.2 Strangler fig pattern](../D4-resilience-migration/4.1-chien-luoc-migration.md#52-strangler-fig-pattern)

---

### Câu 53 — Đáp án D
**Domain 4 · Task 4.1 · skill 4.1.3** (di chuyển dữ liệu file bằng DataSync).

**Vì sao đúng:** **DataSync** chuyển NFS → S3 với **giới hạn băng thông** (400 Mbps là phần còn lại sau khi nhường 60% cho production), **chạy lặp incremental** để bắt file thay đổi, **kiểm tra toàn vẹn** (checksum), đi qua **Direct Connect + VPC endpoint** không qua Internet. Tính nhẩm: 150 TB × 8 ÷ (0,4 Gbps × 0,8) ≈ 43 ngày ≈ 6 tuần, nằm trong 8 tuần.

**Vì sao sai:**
- A: File Gateway dành cho truy cập liên tục kiểu file share có cache, không phải công cụ di cư hàng loạt. Gateway có thể giới hạn băng thông upload nhưng **mặc định không giới hạn** và phương án này không cấu hình; `rsync` chỉ kiểm tra tới file share của gateway, không xác minh object đã tới S3.
- B: Transfer Family dành cho đối tác gửi file qua SFTP, không phải công cụ di cư hàng loạt có throttling.
- C: Chạy qua Internet với song song tối đa bỏ qua Direct Connect, không giới hạn băng thông, và không có bước xác minh toàn bộ dữ liệu giữa nguồn và đích như DataSync (`sync` có chép lại file thay đổi, nhưng chỉ so kích thước và thời gian sửa).

**Tài liệu:** [4.1 §3.5 DataSync](../D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject), [§3.6 Bảng thời gian truyền](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền)

---

### Câu 54 — Đáp án C
**Domain 4 · Task 4.2 · skill 4.2.1** (thiết kế DR theo RTO/RPO/chi phí).

**Vì sao đúng:** RPO 1 phút → sao chép liên tục tầng dữ liệu (**Aurora Global Database**, lag thường dưới 1 giây). RTO 15 phút nhưng dựng tầng ứng dụng từ 0 mất 25 phút: cần tầng ứng dụng **đã chạy sẵn ở quy mô nhỏ** = **warm standby**, scale lên khi sự cố. Rẻ hơn active/active mà vẫn đạt RTO.

**Vì sao sai:**
- A: Pilot light có DB nhưng app capacity 0: thực nghiệm (đã dùng AMI pre-baked) vẫn mất 25 phút > RTO 15 phút.
- B: Active/active (cả hai Region full capacity) vượt yêu cầu "không cần zero downtime" và đắt nhất.
- D: Backup & restore có RTO nhiều giờ, RPO theo chu kỳ sao lưu, không đạt 1 phút.

**Tài liệu:** [4.2 §1.2 Bốn chiến lược DR](../D4-resilience-migration/4.2-disaster-recovery.md#12-bốn-chiến-lược-dr), [§1.3 Pilot light và warm standby](../D4-resilience-migration/4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu)

---

### Câu 55 — Đáp án A, D
**Domain 4 · Task 4.2 · skill 4.2.3** (đánh giá DR và runbook phục hồi: Resilience Hub, Systems Manager).

**Vì sao đúng:**
- A: **Resilience Hub** nhập ứng dụng từ CloudFormation stack, dùng **resiliency policy** (RTO/RPO cho Application, Infrastructure, AZ, Region), đánh giá và đưa khuyến nghị (cấu hình, alarm, SOP, thử nghiệm FIS).
- D: **Systems Manager Automation runbook** có thể chứa bước **`aws:approve`** để chờ con người trước khi hành động nguy hiểm (promote DB), chạy được qua `AutomationAssumeRole`.

**Vì sao sai:**
- B: Restore testing chỉ chứng minh backup phục hồi được và đo thời gian restore, không đánh giá RTO/RPO của cả kiến trúc theo sự cố AZ/Region.
- C: Config conformance pack kiểm tra cấu hình tuân thủ, không ước lượng RTO/RPO.
- E: DRS thực hiện sao chép/phục hồi, không đánh giá mục tiêu, không phải runbook có phê duyệt (và DB managed nên dùng cơ chế sao chép riêng).

**Tài liệu:** [4.2 §3.1 AWS Resilience Hub](../D4-resilience-migration/4.2-disaster-recovery.md#31-aws-resilience-hub), [§3.2 Runbook phục hồi với Systems Manager](../D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác)

---

### Câu 56 — Đáp án B
**Domain 4 · Task 4.2 · skill 4.2.5** (kiểm thử và xác thực DR bằng drill).

**Vì sao đúng:** **DRS drill** khởi chạy instance thử từ snapshot point-in-time **không gián đoạn replication**, không đụng production; đặt trong subnet cô lập, xác nhận ứng dụng và ghi thời gian thực tế (RTO), rồi **xoá instance drill** để không tốn chi phí kéo dài.

**Vì sao sai:**
- A: Tạm dừng replication phá vỡ RPO; recovery instance trong subnet production là kịch bản phục hồi thật, không phải diễn tập.
- C: Resilience Hub cho **ước lượng**, không phải bằng chứng đã khởi động thật trong 30 phút.
- D: Máy được bảo vệ bằng DRS (không phải AWS Backup); restore từ Backup không kiểm chứng đúng quy trình DR đang dùng.

**Tài liệu:** [4.2 §5 Kiểm thử và xác thực DR](../D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425), [§2.3 Chỉ số và đặc tính DRS](../D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi)

---

### Câu 57 — Đáp án D
**Domain 4 · Task 4.2 · skill 4.2.1** (phân tầng workload và chọn chiến lược DR theo chi phí).

**Vì sao đúng:** Chọn chiến lược **rẻ nhất vẫn đạt mục tiêu**: Payments RTO 5 phút/RPO giây → **warm standby** (không cần active/active vì không đòi RTO = 0). Reporting RTO 8 giờ, RPO 4 giờ, restore test dưới 3 giờ → **backup and restore** với bản sao cross-Region mỗi 2 giờ (RPO ≤ 4 giờ). Internal tools RTO 3 ngày, RPO 1 ngày, hạ tầng đã là IaC → **backup and restore** + dựng lại bằng CloudFormation, không trả tiền tài nguyên chờ.

**Vì sao sai:**
- A: Payments pilot light không đạt RTO 5 phút; Reporting warm standby là đắt vượt nhu cầu.
- B: Active/active cho Payments và warm standby cho tools đều quá mức cần thiết.
- C: Pilot light cho Reporting và tools trả tiền DB chạy sẵn không cần thiết khi RTO tính bằng giờ/ngày.

**Tài liệu:** [4.2 §1.4 Quy tắc chọn theo RTO/RPO](../D4-resilience-migration/4.2-disaster-recovery.md#14-quy-tắc-chọn-theo-rtorpo), [§1.6 Chi phí DR](../D4-resilience-migration/4.2-disaster-recovery.md#16-chi-phí-dr-các-điểm-tối-ưu)

---

### Câu 58 — Đáp án B, C
**Domain 4 · Task 4.3 · skill 4.3.1** (quản trị backup tập trung, cross-account; bảo vệ trước ransomware).

**Vì sao đúng:**
- B: **Backup policy của Organizations** (cần bật cross-account management) gắn vào root/OU, chọn tài nguyên theo **tag**, tự áp cho account hiện có và account mới. Mỗi account phải có vault trùng tên và IAM role mà plan dùng.
- C: **Copy action** sang **logically air-gapped vault** ở account backup trung tâm: vault luôn bật Vault Lock compliance, tách khỏi credential của account workload, và có thể **chia sẻ qua RAM để restore trực tiếp** khi account nguồn bị xâm phạm.

**Vì sao sai:**
- A: StackSet self-managed không có auto-deployment cho account mới, plan cục bộ do admin account đó sửa/xoá được, không phải quản trị tập trung.
- D: Lambda tự viết tốn vận hành, bỏ qua recovery point và công cụ restore của AWS Backup.
- E: Plan ở management account không bảo vệ trực tiếp tài nguyên account khác; chọn theo ARN cũng không dùng được với backup policy của Organizations (chỉ theo loại/tag).

**Tài liệu:** [4.3 §1.2 Quản trị tập trung trong Organizations](../D4-resilience-migration/4.3-business-continuity.md#12-quản-trị-tập-trung-trong-aws-organizations), [§1.4 Logically air-gapped vault](../D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic)

---

### Câu 59 — Đáp án A
**Domain 4 · Task 4.3 · skill 4.3.3** (kiến trúc chịu lỗi: dư thừa, static stability, tránh điểm lỗi chung).

**Vì sao đúng:** **Static stability**: dư công suất sẵn để mất một AZ mà không cần chờ scale hay gọi control plane (chạy đủ task để hai AZ còn lại gánh đỉnh). **NAT gateway mỗi AZ** + route table theo AZ loại bỏ NAT là điểm lỗi chung.

**Vì sao sai:**
- B: Scaling phản ứng vẫn cần thời gian khởi chạy task sau khi lỗi xảy ra; không loại điểm lỗi NAT.
- C: Health check sâu gọi dependency phụ (analytics, processor bên ngoài) có thể kéo hàng loạt task ra khỏi rotation khi dependency đó chậm (lỗi dây chuyền); health check nên kiểm tra dependency thiết yếu có kiểm soát.
- D: Thêm Region làm tăng chi phí và phức tạp, không sửa NAT đơn lẻ trong mỗi Region; vấn đề là failure domain AZ.

**Tài liệu:** [4.3 §3.3 Mẫu thiết kế chịu lỗi](../D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi), [§3.4 Failure domain và blast radius](../D4-resilience-migration/4.3-business-continuity.md#34-failure-domain-và-blast-radius)

---

### Câu 60 — Đáp án C
**Domain 4 · Task 4.3 · skill 4.3.5** (chaos engineering với AWS Fault Injection Service).

**Vì sao đúng:** **FIS experiment template** gồm action, **target giới hạn theo tag/AZ (blast radius nhỏ)** và **stop condition = CloudWatch alarm** tỉ lệ lỗi checkout: tự dừng khi vượt ngưỡng. Có **giả thuyết trạng thái ổn định** (error < 1%, p99 < 800 ms), chạy được từ pipeline CI/CD và lặp lại.

**Vì sao sai:**
- A: Script tự viết, không có stop condition tự động (phụ thuộc người nhìn dashboard), khó lặp lại và kiểm toán.
- B: Resilience Hub là đánh giá tĩnh/ước lượng, không gây lỗi thật để quan sát hành vi.
- D: Giả lập health check Route 53 hỏng chỉ kiểm tra DNS failover, không mô phỏng mất AZ của tầng tính toán/CSDL.

**Tài liệu:** [4.3 §5.2 FIS: thành phần](../D4-resilience-migration/4.3-business-continuity.md#52-fis-thành-phần), [§5.1 Nguyên tắc chaos engineering](../D4-resilience-migration/4.3-business-continuity.md#51-nguyên-tắc-chaos-engineering)

---

### Câu 61 — Đáp án D
**Domain 5 · Task 5.1 · skill 5.1.1** (IaC khai báo bằng CloudFormation; đưa hạ tầng có sẵn vào IaC).

**Vì sao đúng:** **IaC generator** quét account/Region (qua Cloud Control API), **sinh template** cho tài nguyên tạo thủ công, rồi **resource import** đưa vào stack mà **không tạo lại tài nguyên**. Cần đặt `DeletionPolicy` (ví dụ `Retain`/`Snapshot`) cho database để bảo vệ dữ liệu. Ít công sức nhất, không downtime.

**Vì sao sai:**
- A: CloudFormation không "nhận nuôi" tài nguyên trùng tên khi `create-stack`; việc tạo sẽ lỗi vì tài nguyên đã tồn tại (phải dùng import).
- B: Xoá và tái tạo database production gây downtime và rủi ro mất dữ liệu: trái yêu cầu.
- C: Drift detection chỉ áp dụng cho tài nguyên **đã thuộc stack**; stack rỗng không phát hiện được tài nguyên ngoài stack.

**Tài liệu:** [5.1 §1.2 Giải phẫu CloudFormation (mục "Đưa hạ tầng có sẵn vào IaC")](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional)

---

### Câu 62 — Đáp án B
**Domain 5 · Task 5.1 · skill 5.1.3** (quản lý secret trong mã hạ tầng).

**Vì sao đúng:** `AWS::SecretsManager::Secret` với **`GenerateSecretString`** tạo mật khẩu ngẫu nhiên nên không ai thấy hoặc đưa vào template/pipeline; database dùng dynamic reference. **RotationSchedule + HostedRotationLambda** cho rotation 30 ngày không cần tự viết Lambda. Chia sẻ cross-account cần **customer managed key** (key policy cho account phân tích) **và** resource policy trên secret.

**Vì sao sai:**
- A: Khoá **`aws/secretsmanager` (AWS managed) không chia sẻ được** giữa account, nên account phân tích không giải mã được dù resource policy cho phép.
- C: Parameter Store **không có rotation tích hợp**; phải tự dựng EventBridge + Lambda (nhiều vận hành hơn) và Standard parameter không chia sẻ được.
- D: `NoEcho` chỉ che hiển thị, không mã hoá; mật khẩu vẫn đi qua biến pipeline (vi phạm yêu cầu) và "rotate bằng chạy lại pipeline" không xoay mật khẩu thực của DB.

**Tài liệu:** [5.1 §3.2 Đưa secret vào CloudFormation an toàn](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn), [§3.4 Đa account, đa Region với secret](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#34-đa-account-đa-region-với-secret)

---

### Câu 63 — Đáp án A, C
**Domain 5 · Task 5.1 · skill 5.1.4** (triển khai đa account, đa Region với StackSets).

**Vì sao đúng:**
- A: **Service-managed permissions** (bật trusted access với Organizations) nhắm vào **OU** và hỗ trợ **auto-deployment**: account mới vào OU tự nhận stack.
- C: **Operation preferences**: `RegionConcurrencyType = SEQUENTIAL`, `RegionOrder` đặt Region pilot đầu tiên, `FailureToleranceCount` thấp để dừng sớm khi stack instance lỗi.

**Vì sao sai:**
- B: Auto-deployment **chỉ có với service-managed**; self-managed không tự phủ account mới.
- D: Concurrency 100% và Region song song làm lỗi lan nhanh ra mọi Region trước khi kịp dừng; drift detection không thay thế failure tolerance.
- E: Role IAM đặt tên cố định bị trùng giữa các Region trong cùng account (IAM là toàn cầu) và cần `CAPABILITY_NAMED_IAM`; stack instance sẽ lỗi.

**Tài liệu:** [5.1 §4.2 Hai mô hình quyền](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#42-hai-mô-hình-quyền), [§4.4 Operation preferences](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#44-operation-preferences-kiểm-soát-độ-an-toàn-khi-triển-khai-quy-mô-lớn), [§4.5 Những lỗi StackSet hay gặp](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#45-những-lỗi-stackset-hay-gặp-đề-ra)

---

### Câu 64 — Đáp án B
**Domain 5 · Task 5.2 · skill 5.2.1** (thiết kế CI/CD: CodePipeline, CodeBuild, CodeConnections).

**Vì sao đúng:** **CodePipeline V2** có trigger **lọc theo branch và đường dẫn file** cho Git, **stage condition** (on failure → `ROLLBACK`) để tự triển khai lại revision thành công gần nhất, **Manual approval** action, và Source qua **CodeConnections** (không cần credential dài hạn). **CodeBuild chạy trong VPC** để truy cập kho artifact nội bộ. Gần như không cần code tuỳ biến.

**Vì sao sai:**
- A: V1 không có trigger filter/stage rollback; PAT là credential dài hạn; Lambda rollback là code tuỳ biến.
- C: CodeBuild đơn lẻ không có stage, cổng phê duyệt, rollback tự động; "chạy lại thủ công" không đáp ứng yêu cầu.
- D: CodeBuild ngoài VPC không tới kho nội bộ một cách an toàn; **stack policy chỉ chặn update tài nguyên**, không rollback pipeline.

**Tài liệu:** [5.2 §1.3 AWS CodePipeline](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline), [§1.4 AWS CodeBuild](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#14-aws-codebuild)

---

### Câu 65 — Đáp án B, E
**Domain 5 · Task 5.2 · skill 5.2.3** (pipeline đa account: role delegation, KMS cho artifact).

**Vì sao đúng:**
- B: Khoá mặc định `aws/s3` **không dùng được cross-account**. Cần **CMK** ở cùng Region với pipeline, key policy cho phép pipeline role và role triển khai ở account đích; cấu hình artifact store dùng key đó (cross-account chỉ dùng key ID/ARN, không dùng alias). Đồng thời **bucket policy của artifact bucket** phải cấp quyền cho account đích: cross-account cần quyền ở cả hai phía.
- E: Ở account đích tạo **role cross-account** tin cậy **service role của pipeline** (role delegation), có quyền triển khai + đọc artifact bucket + `kms:Decrypt`, rồi khai `roleArn` ở action.

**Vì sao sai:**
- A: Không sửa được key policy của khoá AWS managed.
- C: IAM user với access key dài hạn vi phạm nguyên tắc tối thiểu quyền/credential tạm thời; pipeline nên assume role.
- D: Lambda sao chép artifact vào bucket dùng `aws/s3` ở account đích bỏ qua cơ chế artifact của pipeline, thêm thành phần tự viết, và vẫn không giải quyết quyền giải mã của action ở account đích.

**Tài liệu:** [5.2 §4.2 Những gì phải cấu hình](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#42-những-gì-phải-cấu-hình-đề-hay-hỏi-chọn-các-bước), [§4.1 Mô hình account](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#41-mô-hình-account)

---

### Câu 66 — Đáp án D
**Domain 5 · Task 5.2 · skill 5.2.5** (chiến lược triển khai có rollback: blue/green).

**Vì sao đúng:** **CodeDeploy blue/green cho EC2 Auto Scaling group** dựng nhóm mới song song (không mất dung lượng), có hook **`BeforeAllowTraffic`** để kiểm thử trước khi nhận traffic, **rollback tự động khi alarm** và rollback = chuyển traffic về môi trường cũ (nhanh). `terminationWaitTimeInMinutes` = 60 giữ instance cũ để chuyển traffic quay lại trong 1 giờ. Docs xác nhận chuyển lại được khi instance cũ chưa bị terminate, nhưng không nói rõ rollback tự động theo alarm có còn hoạt động trong thời gian chờ này hay không.

**Vì sao sai:**
- A: In-place giảm dung lượng theo lô; rollback = **triển khai lại** bản cũ (chậm); không có giai đoạn kiểm thử trước khi nhận traffic.
- B: Rolling update của CloudFormation giữ dung lượng nhưng vẫn thay từng lô tại chỗ, rollback chậm, không có bước kiểm thử trước traffic.
- C: Beanstalk rolling thay theo lô, rollback phải triển khai lại; không giữ môi trường cũ để chuyển ngược nhanh.

**Tài liệu:** [5.2 §5.2 CodeDeploy: cấu hình triển khai và hook](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook), [§5.1 Bảng so sánh các chiến lược](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược)

---

### Câu 67 — Đáp án A
**Domain 5 · Task 5.2 · skill 5.2.5** (canary cho Lambda với rollback tự động).

**Vì sao đúng:** SAM `DeploymentPreference` tạo **CodeDeploy deployment cho Lambda** dịch chuyển traffic giữa các **version qua alias**: loại `Canary10Percent10Minutes` (10% trước, 90% sau 10 phút), hook **`PreTraffic`** chạy smoke test trước khi dịch chuyển, **alarm CloudWatch** kích hoạt rollback tự động. Không cần code tự viết.

**Vì sao sai:**
- B: Script tự cập nhật routing config của alias và chuyển phần còn lại thủ công: đòi code tuỳ biến, không có rollback tự động theo alarm.
- C: Deployment group EC2/on-premises không áp dụng cho Lambda (Lambda dùng nền tảng Lambda, blue/green qua alias).
- D: Route 53 weighted không dịch chuyển giữa version Lambda có hook/alarm rollback, và phải duy trì hai hàm tách biệt.

**Tài liệu:** [5.2 §5.2 CodeDeploy: cấu hình triển khai và hook (bảng Lambda)](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook)

---

### Câu 68 — Đáp án C
**Domain 5 · Task 5.3 · skill 5.3.1** (instrumentation chuẩn hoá: OpenTelemetry, ADOT, X-Ray).

**Vì sao đúng:** **OpenTelemetry** là chuẩn mở: một lớp instrumentation phát traces/metrics/logs; **ADOT Collector** (sidecar trên ECS/EKS, DaemonSet, Lambda layer) nhận OTLP và xuất ra X-Ray, CloudWatch; thêm backend bên thứ ba chỉ là **thêm exporter vào cấu hình collector**, không đổi code ứng dụng.

**Vì sao sai:**
- A: X-Ray SDK và daemon đã ở **maintenance mode** từ 25/02/2026 (chỉ còn vá bảo mật), chỉ có trace, riêng của AWS; exporter tuỳ chỉnh là tự gánh.
- B: EMF phát metric, không phải trace; ghép trace bằng Logs Insights thiếu service map/trace context.
- D: Jaeger tự quản trên EC2 tăng vận hành, mất tích hợp native, và vẫn gắn chặt client Jaeger.

**Tài liệu:** [5.3 §1.3 Distributed tracing: X-Ray và OpenTelemetry](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry), [§1.4 ADOT và các lựa chọn collector](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#14-adot-và-các-lựa-chọn-collector)

---

### Câu 69 — Đáp án C, D
**Domain 5 · Task 5.3 · skill 5.3.3** (log aggregation đa account, kho lưu trữ tập trung).

**Vì sao đúng:**
- C: **Log centralization rule** do management account/delegated admin tạo theo org/OU, lọc log group (`/app/*`), **copy gần real-time** vào log-archive account; account mới tự áp dụng (chỉ log mới, không backfill).
- D: Ở log-archive, **subscription filter → Firehose → S3** với **Object Lock (compliance)** và **lifecycle → Glacier Deep Archive** cho lưu bất biến 7 năm rẻ nhất; tìm kiếm thỉnh thoảng dùng Athena.

**Vì sao sai:**
- A: **OAM chỉ cho xem**, không sao chép dữ liệu; log vẫn nằm ở account nguồn nên không thoả "bản sao tại log-archive" hay lưu bất biến.
- B: Export task là **batch** (trễ tới nhiều giờ), phải cấu hình từng log group/account, không "near real time" và không tự phủ account mới.
- E: Giữ 7 năm trên CloudWatch Logs Standard đắt hơn nhiều S3 Glacier Deep Archive và không bất biến.

**Tài liệu:** [5.3 §3.3 Log centralization rules](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#33-log-centralization-rules-sao-chép-log-theo-organizations), [§3.5 Log class và vòng đời lưu trữ](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#35-log-class-và-vòng-đời-lưu-trữ-s3-archival-tiers), [§3.4 Subscription filter cross-account](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#34-subscription-filter-cross-account-cách-kinh-điển)

---

### Câu 70 — Đáp án A
**Domain 5 · Task 5.3 · skill 5.3.5** (giám sát workload AI/ML: Bedrock).

**Vì sao đúng:** Bedrock phát metric trong namespace **`AWS/Bedrock`**: **`InvocationThrottles`** (số lần bị throttle) và **`TimeToFirstToken`** (chỉ API streaming) để làm alarm chủ động (lưu ý: request bị từ chối vì **vượt service quota** được tính vào `InvocationClientErrors`, không tính là throttle, nên thực tế nên theo dõi thêm metric này). Prompt/response chỉ được ghi khi bật **model invocation logging** (tắt mặc định); đích **S3** (mã hoá KMS, cùng account/Region) rẻ nhất cho lưu 90 ngày và tra cứu thỉnh thoảng qua Athena.

**Vì sao sai:**
- B: CloudTrail ghi lời gọi API (ai gọi, khi nào) nhưng **không chứa prompt/response** hay độ trễ token đầu.
- C: Invocation logging **tắt theo mặc định**; request bị throttle **không tính vào `Invocations`**.
- D: `InvocationLatency` đo tới token cuối, không phải token đầu; request throttle không nằm trong `Invocations` nên "giảm Invocations" không phát hiện throttle; log phải cùng Region với cấu hình logging.

**Tài liệu:** [5.3 §5.1 Amazon Bedrock](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#51-amazon-bedrock), [§5.4 Bảng tổng: chọn công cụ theo câu hỏi](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#54-bảng-tổng-chọn-công-cụ-theo-câu-hỏi)

---

### Câu 71 — Đáp án B
**Domain 5 · Task 5.3 · skill 5.3.7** (SLO có chỉ báo đo được và cảnh báo burn rate).

**Vì sao đúng:** Đề yêu cầu **mỗi request có trọng số như nhau** trong error budget, nên dùng **request-based SLO** (tính theo tỉ lệ request xấu/tổng request); period-based tính theo số chu kỳ xấu nên một chu kỳ ban đêm vài request nặng bằng một chu kỳ ban ngày đông khách. Ngưỡng burn rate = độ dài interval ÷ số giờ đến khi cạn budget = **720 ÷ 50 = 14,4**, tương đương công thức X% × interval ÷ look-back = 2% × 720 ÷ 1 (với request-based, con số 2% là ước lượng theo lưu lượng trung bình). Lưu ý: ban đêm ít request, burn rate 1 giờ vẫn có thể vọt cao vì vài lỗi.

**Vì sao sai:**
- A: Period-based tính cả chu kỳ 1 phút là xấu nếu có lỗi: ban đêm với vài request, một lỗi làm cả phút "xấu", gây nhiễu.
- C: 36 là ngưỡng tương ứng **5%** ngân sách trong 1 giờ (5% × 720 ÷ 1), không phải 2%.
- D: Alarm theo metric availability ngưỡng cố định không gắn với **ngân sách lỗi/burn rate**, dễ báo giả và không phản ánh tốc độ tiêu ngân sách.

**Tài liệu:** [5.3 §7.3 Burn rate alarm](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#73-burn-rate-alarm-công-thức-cần-thuộc), [§7.2 SLO trong Application Signals](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals)

---

### Câu 72 — Đáp án C
**Domain 5 · Task 5.3 · skill 5.3.3** (quan sát xuyên account với CloudWatch cross-account observability/OAM).

**Vì sao đúng:** **OAM** cho monitoring account **xem** metrics, log groups, X-Ray traces (và Application Signals) của account nguồn mà **không sao chép dữ liệu**. **Mỗi Region cần một sink**, nên dựng sink ở cả ba Region; onboard cả organization/OU bằng template CloudFormation để account mới tự trở thành source.

**Vì sao sai:**
- A: Centralization rule **sao chép** log (tốn phí bản sao) và chỉ cho log, không cho metrics/traces.
- B: Phạm vi OAM là **trong một Region**; một sink không phục vụ account ở Region khác.
- D: Subscription filter + Kinesis + OpenSearch tự dựng tốn vận hành, nhân đôi dữ liệu, không có trace/service map.

**Tài liệu:** [5.3 §3.2 CloudWatch cross-account observability (OAM)](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam), [§3 tổng quan hai bài toán xem và sao chép](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533)

---

### Câu 73 — Đáp án C, E
**Domain 5 · Task 5.4 · skill 5.4.1** (health monitoring, capacity planning, Service Quotas, EventBridge).

**Vì sao đúng:**
- C: Sự kiện **AWS Health** đi vào **EventBridge** với nguồn `aws.health`; rule khớp sự kiện thay đổi theo lịch và đích là **SSM Automation**. Việc nhận sự kiện này qua EventBridge **không yêu cầu gói Support trả phí**.
- E: Alarm CloudWatch với hàm metric math **`SERVICE_QUOTA`** trên metric `AWS/Usage` báo khi mức dùng vượt 80% hạn mức vCPU, gửi SNS để xin tăng trước khi Auto Scaling thất bại.

**Vì sao sai:**
- A: Budgets usage theo **giờ chạy**, không phải mức dùng so với **quota vCPU**.
- B: **Health API** yêu cầu Business Support+ (Basic nhận `SubscriptionRequiredException`); polling cũng kém hơn cách event-driven.
- D: Tăng quota "tối đa" không đảm bảo được duyệt, quota khác nhau theo account/Region, và không thay cho giám sát mức dùng.

**Tài liệu:** [5.4 §1.2 AWS Health](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health), [§1.4 Service Quotas và lập kế hoạch năng lực](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực), [§1.3 EventBridge](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#13-amazon-eventbridge-làm-hệ-thần-kinh-vận-hành)

---

### Câu 74 — Đáp án D
**Domain 5 · Task 5.4 · skill 5.4.3** (auto scaling theo metric, predictive scaling).

**Vì sao đúng:** Tải lặp theo chu kỳ ổn định + instance khởi động lâu (12 phút) = tình huống của **predictive scaling**: dự báo từ lịch sử (cần ≥ 24 giờ, dùng tới 14 ngày) và **scale out trước đỉnh** (chế độ *forecast and scale*, `SchedulingBufferTime` để khởi chạy sớm hơn), không phải duy trì lịch cron. Giữ **target tracking** để xử lý đợt khuyến mãi bất ngờ và để **scale in** (predictive chỉ scale out).

**Vì sao sai:**
- A: Predictive scaling **không scale in**; bỏ target tracking sẽ không giảm được dung lượng và mất phản ứng với tăng đột biến.
- B: Hạ target xuống 20% CPU làm over-provision thường trực (tốn kém) mà vẫn phản ứng sau khi tải đã tăng.
- C: Step scaling vẫn **phản ứng sau** khi alarm kích hoạt; với 12 phút khởi động, độ trễ vẫn xảy ra.

**Tài liệu:** [5.4 §3.4 Predictive scaling](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#34-predictive-scaling-đã-kiểm-tra-docs), [§3.1 Bảng các loại scaling của ASG](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg)

---

### Câu 75 — Đáp án A
**Domain 5 · Task 5.4 · skill 5.4.5** (runbook và vận hành tự động: vá lỗi có kiểm soát).

**Vì sao đúng:** **Patch Manager** với baseline theo hệ điều hành; baseline và **Maintenance Windows** (theo tag ứng dụng, khai báo múi giờ địa phương) được triển khai tới mọi account/Region bằng **CloudFormation StackSets**; compliance được gom bằng **resource data sync**. (Quick Setup **patch policy** là cách khác, chạy bằng State Manager association chứ không qua maintenance window.) **rate control** `MaxConcurrency` 10% và `MaxErrors` 5% giới hạn số lượng vá đồng thời và dừng khi lỗi nhiều; có báo cáo **compliance**. Quản lý được, ít vận hành nhất.

**Vì sao sai:**
- B: **Inspector chỉ phát hiện lỗ hổng**, không tự vá.
- C: Run Command trên mọi instance cùng lúc không có giới hạn đồng thời/ngưỡng lỗi; lại phải tự viết Lambda mỗi account.
- D: Tự cập nhật trong user data không điều phối theo nhóm 10%, không dừng khi lỗi, không có báo cáo tuân thủ tập trung.

**Tài liệu:** [5.4 §5.3 Mẫu tự động hoá vận hành (Mẫu A — vá lỗi)](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#53-mẫu-tự-động-hoá-vận-hành), [§5.2 Các năng lực Systems Manager](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#52-các-năng-lực-systems-manager-hay-đi-cùng), [§5.1 Systems Manager Automation](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs)

---
