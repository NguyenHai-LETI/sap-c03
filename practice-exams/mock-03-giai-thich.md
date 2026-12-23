# 📝 Giải thích — SAP-C03 Mock Exam 03

Đề: [mock-03-exam.md](mock-03-exam.md). Mỗi câu ghi domain · task · skill được kiểm tra, vì sao đúng, vì sao từng phương án nhiễu sai, và link tới mục học tương ứng.

---

### Câu 1 — Đáp án C

**Domain 1 · Task 1.1 · skill 1.1.1** (ghi database và phát sự kiện nhất quán, transactional outbox)

**Vì sao đúng:** Lỗi gốc là **dual write**: hai lệnh ghi vào hai hệ thống không nằm chung một transaction, nên hàm chết ở giữa là lệch dữ liệu. DynamoDB Streams chỉ phát bản ghi cho thay đổi **đã commit**, vì vậy đơn nào có trong bảng cũng có sự kiện, còn đơn không ghi được thì không có. **EventBridge Pipes** đọc stream, lọc `INSERT`, biến đổi và đẩy vào bus với `source`/`detail-type` cũ nên rule của bốn đội không phải sửa. Pipe thử lại khi lỗi (at-least-once), khớp với consumer đã idempotent, và gần như không có code phải vận hành.

**Vì sao các phương án còn lại sai:**
- **A**: đảo thứ tự chỉ đổi chiều của lỗi: sự kiện đã phát nhưng lệnh ghi đơn thất bại thì consumer xử lý một đơn không tồn tại, vi phạm yêu cầu "không phát cho đơn chưa commit".
- **B**: retry và hàng đợi dự phòng đều chạy **trong chính hàm đó**. Khi hàm timeout ngay sau khi ghi DynamoDB thì không đoạn mã nào còn chạy để retry hay gửi vào SQS, nên sự kiện vẫn mất.
- **D**: đây là mẫu outbox đúng về tính nhất quán, nhưng lịch 5 phút không đạt mốc khoảng 5 giây, lại thêm bảng outbox và hàm quét phải tự viết, tự vận hành.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 1.6 Idempotency: làm gì để xử lý trùng không gây hại](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại) · [1.1-kien-truc-cloud-native.md — 1.4 EventBridge: event bus theo luật (rule)](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#14-eventbridge-event-bus-theo-luật-rule)

### Câu 2 — Đáp án A

**Domain 1 · Task 1.1 · skill 1.1.3** (stream processing có trạng thái theo event time)

**Vì sao đúng:** Đề gom đủ dấu hiệu của **stream processing có trạng thái**: join hai stream, cửa sổ trượt, sự kiện đến muộn phải tính theo **event time**, trạng thái phục hồi được sau restart. Managed Service for Apache Flink cung cấp watermark cho dữ liệu muộn, cửa sổ trượt theo khoá và **checkpoint** để khôi phục trạng thái, trong khi AWS lo phần hạ tầng. Ghi DynamoDB theo khoá zone + window nên ghi lại cũng chỉ đè đúng item đó.

**Vì sao các phương án còn lại sai:**
- **B**: tumbling window của Lambda xác định biên theo **thời điểm bản ghi vào stream**, không theo event time, nên sự kiện muộn rơi nhầm cửa sổ. Trạng thái cũng tách theo từng shard: stream phân vùng theo device ID nên một zone nằm rải nhiều shard, và hai mapping không join được với nhau.
- **C**: buffer 60 giây của Firehose cộng lịch chạy mỗi phút và thời gian truy vấn không thể đạt mốc 10 giây.
- **D**: Lambda đọc stream theo at-least-once; khi batch bị thử lại, phép `ADD` cộng thêm lần nữa nên đếm trùng, đúng điều đề cấm.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 3.2 Chọn engine xử lý](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#32-chọn-engine-xử-lý) · [1.1-kien-truc-cloud-native.md — 3.1 Các thành phần và quyết định](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định)

### Câu 3 — Đáp án D

**Domain 1 · Task 1.1 · skill 1.1.6** (chọn compute cho Amazon ECS khi cần GPU)

**Vì sao đúng:** **ECS Managed Instances** cho dùng các loại instance EC2 có GPU nhưng AWS lo provision, vá và thay máy: instance bắt đầu được drain sau 14 ngày, nên thoả chính sách 30 ngày mà đội không động vào AMI. Mặc định nhiều task có thể dùng chung một instance, giúp giảm chi phí. Đội vẫn ở trong ECS, giữ nguyên task definition và pipeline; task dưới một giờ nên không vướng vòng đời của instance.

**Vì sao các phương án còn lại sai:**
- **A**: Fargate **không hỗ trợ GPU**; tham số `gpu` không hợp lệ trong task definition chạy trên Fargate.
- **B**: chạy được, nhưng đội phải tự theo dõi AMI mới, cập nhật launch template và chạy instance refresh hằng tháng, đúng phần việc đề muốn bỏ.
- **C**: Auto Mode cũng tự vá node và có GPU, nhưng buộc đội hai người chưa biết Kubernetes vận hành thêm một nền tảng và viết lại định nghĩa triển khai.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 6.1 Bản đồ lựa chọn](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) · [1.1-kien-truc-cloud-native.md — 6.2 ECS: các khái niệm thường ra thi](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#62-ecs-các-khái-niệm-thường-ra-thi)

### Câu 4 — Đáp án B, E

**Domain 1 · Task 1.1 · skill 1.1.9** (co giãn pod theo hàng đợi và co giãn node)

**Vì sao đúng:** Có hai tầng co giãn phải sửa riêng.
- **B**: worker chờ I/O nên CPU luôn thấp dù hàng đợi đầy; phải co giãn theo **số message**. KEDA đọc độ dài hàng đợi SQS (qua role gắn bằng Pod Identity) và đưa deployment **về 0** khi không có việc.
- **E**: Karpenter tạo node trực tiếp theo yêu cầu của pod `Pending`, không đi qua Auto Scaling group. Một NodePool cho phép nhiều loại instance Spot thay cho 22 node group, và consolidation gỡ node trống ban đêm. Node group nhỏ còn lại là chỗ chạy controller của KEDA và Karpenter.

**Vì sao các phương án còn lại sai:**
- **A**: vẫn dựa vào CPU nên vẫn không phản ánh hàng đợi, và mức tối thiểu 50 pod phải trả tiền suốt đêm.
- **C**: VPA tăng kích thước từng pod, không tăng số pod; worker đang chờ dịch vụ ngoài nên thêm CPU/RAM không giúp xử lý nhanh hơn.
- **D**: pod giữ chỗ khiến node chạy liên tục, trái yêu cầu không trả tiền node ban đêm, và vẫn giữ 22 node group cứng nhắc.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 9.3 EKS: HPA, VPA, Cluster Autoscaler, Karpenter](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter) · [1.1-kien-truc-cloud-native.md — 9.2 ECS: Service Auto Scaling và capacity provider](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#92-ecs-service-auto-scaling-và-capacity-provider)

### Câu 5 — Đáp án B

**Domain 1 · Task 1.1 · skill 1.1.11** (redirect ở edge với CloudFront KeyValueStore)

**Vì sao đúng:** CloudFront Functions chạy ở **viewer request** tại edge với độ trễ dưới mili-giây, chịu hàng triệu request mỗi giây và rẻ nhất. **KeyValueStore** tách dữ liệu khỏi mã: 9.000 × 250 byte ≈ 2,25 MB, nằm trong giới hạn 5 MB mỗi store, và mỗi giá trị dưới 1 KB. Khi cập nhật cặp khoá-giá trị, thay đổi lan tới các edge trong vài giây mà không phải publish lại hàm. Hàm cần runtime 2.0 để dùng KeyValueStore.

**Vì sao các phương án còn lại sai:**
- **A**: mã CloudFront Function tối đa **10 KB** và không nâng được, không chứa nổi 2,25 MB; mỗi lần đổi đích còn là một lần triển khai mã.
- **C**: mỗi request phải khởi chạy Lambda@Edge rồi gọi DynamoDB qua mạng nên không thể dưới 1 ms; ở 180.000 rps còn vướng quota Lambda theo Region và chi phí cao hơn nhiều.
- **D**: origin request chỉ chạy khi **cache miss**, không chạy trên mọi request; phản hồi redirect bị cache tới 24 giờ nên thay đổi không có hiệu lực nếu không invalidate.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 11.2 So sánh](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) · [1.1-kien-truc-cloud-native.md — 11.1 Bốn điểm chèn logic](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#111-bốn-điểm-chèn-logic)

### Câu 6 — Đáp án C

**Domain 1 · Task 1.1 · skill 1.1.12** (giới hạn kết nối và khôi phục phiên WebSocket)

**Vì sao đúng:** Hai giới hạn của WebSocket API là cố định: **idle 10 phút** và **tối đa 2 giờ** mỗi kết nối. Heartbeat mỗi 5 phút giữ kết nối không bị coi là nhàn rỗi. Với mốc 2 giờ, client phải **tự kết nối lại**, và vì `@connections` chỉ gửi được tới kết nối đang mở nên annotation phải được lưu bền kèm số thứ tự; client báo số cuối đã nhận để backend phát lại đúng phần thiếu. API và route hiện tại giữ nguyên.

**Vì sao các phương án còn lại sai:**
- **A**: cả idle timeout lẫn thời lượng kết nối đều là quota **không nâng được**.
- **B**: chu kỳ 15 phút dài hơn ngưỡng idle 10 phút nên vẫn bị ngắt; kết nối lại nhưng không lưu annotation nên phần gửi lúc offline vẫn mất.
- **D**: CloudFront chỉ chuyển tiếp WebSocket, không tự nối lại tới API Gateway thay cho client, và bản thân nó cũng có idle timeout 10 phút; phương án cũng không có bước phát lại annotation.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 12.1 API Gateway WebSocket API](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#121-api-gateway-websocket-api)

### Câu 7 — Đáp án A, D

**Domain 1 · Task 1.1 · skill 1.1.13** (row-level security trong PostgreSQL dùng chung)

**Vì sao đúng:** Có hai lỗ hổng độc lập, thiếu một trong hai bước là chưa cô lập được.
- **A**: mặc định **chủ sở hữu bảng không bị RLS ràng buộc** (trừ khi bật `FORCE ROW LEVEL SECURITY`), nên policy đang vô hiệu với ứng dụng. Kết nối bằng user không sở hữu bảng và không có `BYPASSRLS` thì policy mới được áp.
- **D**: biến `app.current_tenant` sống theo phiên. Khi pool trả lại kết nối cũ cho request của tenant khác, giá trị cũ vẫn còn và RLS sẽ lọc theo **sai tenant**. Phải đặt lại từ claim đã xác minh mỗi lần lấy kết nối.

**Vì sao các phương án còn lại sai:**
- **B**: ứng dụng vẫn là chủ bảng nên vẫn đọc thẳng được bảng gốc và bỏ qua RLS; view không thay cho policy bắt buộc.
- **C**: pool không gắn kết nối với tenant; dù có 900 kết nối, một kết nối vẫn được dùng lại cho tenant khác với giá trị biến cũ.
- **E**: mã hoá cột không ngăn truy vấn trả về dòng của tenant khác, và còn làm policy không so sánh được `tenant_id`.

**Đọc thêm:** [1.1-kien-truc-cloud-native.md — 13.3 Các lớp cô lập (defense in depth)](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth)

### Câu 8 — Đáp án D

**Domain 1 · Task 1.2 · skill 1.2.1** (prompt caching cho prompt dài lặp lại)

**Vì sao đúng:** Phần lặp lại (system prompt + hợp đồng, khoảng 64.000 token) giống hệt nhau giữa các câu hỏi, còn câu hỏi thì đổi. **Prompt caching** lưu tiền tố đứng trước checkpoint; TTL mặc định 5 phút và **được làm mới mỗi lần trúng cache**, nên nhịp hỏi dưới 2 phút giữ cache sống. Nội dung tĩnh phải đứng đầu, câu hỏi đứng cuối, vì đổi tiền tố là mất cache. Model vẫn thấy toàn bộ hợp đồng nên chất lượng không giảm.

**Vì sao các phương án còn lại sai:**
- **A**: đòi cam kết dung lượng trong khi tải thất thường, và mỗi câu hỏi vẫn phải xử lý lại toàn bộ 64.000 token.
- **B**: flex rẻ hơn nhưng đổi lấy độ trễ cao hơn, ngược với yêu cầu; streaming không rút ngắn thời gian xử lý prompt trước token đầu tiên.
- **C**: chỉ gửi năm đoạn thì mất các điều khoản ở phần xa, đúng thứ mà đề nói câu trả lời phụ thuộc vào.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 1.3 Các chế độ dung lượng và giá (chọn theo ràng buộc)](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc)

### Câu 9 — Đáp án B, C

**Domain 1 · Task 1.2 · skill 1.2.2** (bộ nhớ dài hạn và danh tính uỷ quyền của agent)

**Vì sao đúng:** Hai nhu cầu tách biệt, mỗi nhu cầu có một thành phần AgentCore dựng sẵn.
- **B**: **AgentCore Memory** với chiến lược user preference tự rút trích sở thích từ hội thoại vào bộ nhớ dài hạn, tách theo từng người dùng. Mỗi phiên chỉ nạp các bản ghi liên quan nên prompt không phình theo lịch sử.
- **C**: **AgentCore Identity** chạy authorization code flow (`USER_FEDERATION`) để từng khách tự đồng ý; token và refresh token được dịch vụ lưu và làm mới. Khách chưa đồng ý thì không có token, nên agent không có đường vào lịch của họ.

**Vì sao các phương án còn lại sai:**
- **A**: phiên trên microVM sống tối đa 8 giờ (runtime loại Instances cũng chỉ tới 14 ngày), khách lại quay về sau nhiều tuần; file còn lưu của phiên cũng không tự rút trích được sở thích. Giữ môi trường chạy làm bộ nhớ là sai công cụ.
- **D**: credential toàn tổ chức cho phép vào lịch của mọi người, kể cả người chưa đồng ý; chỉ dẫn trong prompt không phải kiểm soát truy cập.
- **E**: prompt lớn dần theo số cuộc hội thoại, vi phạm trực tiếp yêu cầu của đề và tăng chi phí token.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 2.3 Các thành phần AgentCore (mỗi cái dùng độc lập được)](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) · [1.2-tich-hop-ai-ml.md — 2.5 Khi nào dùng gì](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#25-khi-nào-dùng-gì)

### Câu 10 — Đáp án A

**Domain 1 · Task 1.2 · skill 1.2.3** (inference component dùng chung GPU)

**Vì sao đúng:** **Inference component** cho đặt nhiều model lên chung một endpoint, mỗi model khai báo riêng số GPU, bộ nhớ và số **copy**. Bốn model lấp đầy các GPU của cùng instance thay vì mỗi model giữ một máy dùng 20%. Giữ tối thiểu một copy nên model luôn nằm sẵn trong bộ nhớ, và mỗi component có chính sách co giãn riêng theo giờ cao điểm của nó.

**Vì sao các phương án còn lại sai:**
- **B**: multi-model endpoint nạp model theo yêu cầu và có thể gỡ model ít dùng khi thiếu bộ nhớ, nên request sau quãng nghỉ phải chờ nạp; nó cũng không dành riêng GPU hay chính sách co giãn cho từng model.
- **C**: Serverless Inference **không hỗ trợ GPU**.
- **D**: async xếp request vào hàng đợi và phải khởi động instance khi đang ở 0, không hợp tính năng tương tác; bốn endpoint riêng cũng không gộp được tải.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 3.1 So sánh các tuỳ chọn inference](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) · [1.2-tich-hop-ai-ml.md — 3.2 Autoscaling](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#32-autoscaling)

### Câu 11 — Đáp án B

**Domain 1 · Task 1.2 · skill 1.2.4** (GraphRAG cho câu hỏi nối nhiều tài liệu)

**Vì sao đúng:** Triệu chứng là **thiếu liên kết giữa các tài liệu** (hỏi nhiều bước), không phải truy xuất trượt. **GraphRAG** của Bedrock Knowledge Bases trên **Neptune Analytics** tự nhận diện thực thể và quan hệ khi ingest, rồi kết hợp vector search với duyệt đồ thị lúc truy xuất. Nguồn S3 đúng là loại nguồn được hỗ trợ, và đội không phải thiết kế mô hình đồ thị hay viết mã trích xuất.

**Vì sao các phương án còn lại sai:**
- **A**: thêm kết quả và rerank vẫn xếp hạng từng đoạn theo độ giống với câu hỏi; tài liệu trung gian không giống câu hỏi vẫn bị bỏ sót.
- **C**: semantic chunking và metadata filter giúp cắt đoạn và thu hẹp phạm vi, nhưng không biểu diễn quan hệ giữa sự cố, bản tin, nhà cung cấp và máy bay; câu hỏi mẫu còn chưa biết trước tên nhà cung cấp.
- **D**: có thể cho kết quả tương tự nhưng phải tự viết mã trích xuất thực thể, mô hình đồ thị và sinh truy vấn, đúng những thứ đội không muốn làm.

**Đọc thêm:** [1.2-tich-hop-ai-ml.md — 4.3 Chọn vector store (customer-managed)](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) · [1.2-tich-hop-ai-ml.md — 4.4 Retrieval](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#44-retrieval)

### Câu 12 — Đáp án C, E

**Domain 1 · Task 1.3 · skill 1.3.1** (ưu tiên đường BGP và phát hiện lỗi nhanh trên Direct Connect)

**Vì sao đúng:** Đề có hai vấn đề riêng: chiều **AWS → on-prem** đang chia tải, và phát hiện lỗi quá chậm.
- **C**: khi hai đường quảng bá prefix giống nhau và không có tag, AWS dùng ECMP. Gắn **BGP community local preference** `7224:7300` (cao) cho đường 10 Gbps và `7224:7100` (thấp) cho đường 1 Gbps tạo thế active/passive cho chiều từ AWS về.
- **E**: AWS bật sẵn BFD bất đồng bộ trên mọi VIF, nhưng **chỉ có tác dụng khi router khách hàng cấu hình BFD**. Với khoảng 300 ms × 3, lỗi im lặng được phát hiện trong khoảng một giây thay vì chờ hold timer của BGP.

**Vì sao các phương án còn lại sai:**
- **A**: local preference trên router on-prem chỉ ảnh hưởng chiều **đi tới AWS**, mà chiều này đã đúng sẵn.
- **B**: LAG đòi các connection cùng tốc độ và cùng một thiết bị AWS; 10 Gbps và 1 Gbps ở hai location không gộp được.
- **D**: prefix cụ thể hơn luôn thắng (longest prefix match), nên toàn bộ traffic từ AWS sẽ dồn vào đường 1 Gbps, ngược hẳn mong muốn.

**Đọc thêm:** [1.3-hybrid-cloud.md — 1.7 Định tuyến BGP và failover](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover) · [1.3-hybrid-cloud.md — 1.1 Direct Connect (DX): các khái niệm bắt buộc nắm](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm)

### Câu 13 — Đáp án D

**Domain 1 · Task 1.3 · skill 1.3.2** (kéo file từ SFTP server của đối tác)

**Vì sao đúng:** Điểm quyết định là **chiều kết nối**: ngân hàng làm chủ server, còn công ty phải chủ động kết nối ra. **SFTP connector** của Transfer Family đúng là phía client được quản lý: liệt kê thư mục, kéo file về S3 và đẩy file xác nhận lên server của đối tác. Connector loại service managed có sẵn các **địa chỉ IP tĩnh** để ngân hàng cập nhật allowlist một lần. EventBridge Scheduler và Step Functions lo lịch riêng cho từng ngân hàng, không còn máy chủ nào.

**Vì sao các phương án còn lại sai:**
- **A**: SFTP server của Transfer Family là phía **nhận**; nó chỉ có ích khi ngân hàng tự đẩy file sang, điều đề nói họ không làm.
- **B**: DataSync hỗ trợ NFS, SMB, HDFS, object storage và các dịch vụ lưu trữ AWS, **không có location kiểu SFTP**.
- **C**: File Gateway chỉ thay bước upload lên S3; vẫn phải giữ EC2 và script để nói chuyện SFTP với ngân hàng.

**Đọc thêm:** [1.3-hybrid-cloud.md — 2.4 Transfer Family cần nhớ](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#24-transfer-family-cần-nhớ) · [1.3-hybrid-cloud.md — 2.5 So sánh nhanh để loại phương án](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án)

### Câu 14 — Đáp án C

**Domain 1 · Task 1.3 · skill 1.3.3** (bọc dịch vụ SOAP cũ bằng lớp tích hợp bất đồng bộ)

**Vì sao đúng:** Đối tác cần được nhận đơn ngay, còn hệ thống cũ thì giới hạn 15 request đồng thời và nghỉ hai giờ mỗi ngày: phải **tách nhận đơn khỏi xử lý**. API Gateway đẩy thẳng đơn vào SQS và trả ID ngay; message nằm bền trong hàng đợi (retention mặc định 4 ngày, thừa cho 2 giờ bảo trì). Lambda đổi JSON sang SOAP và gọi qua Direct Connect, `MaximumConcurrency` 15 giữ đúng ngưỡng chịu tải. Tắt event source mapping trong giờ bảo trì để message không bị nhận rồi lỗi nhiều lần và rơi vào DLQ. SQS standard có thể giao trùng, nhưng hệ thống cũ bỏ qua số đơn trùng.

**Vì sao các phương án còn lại sai:**
- **A**: gọi đồng bộ nên lúc bảo trì mọi đơn đều lỗi; cache phản hồi không nhận được đơn mới. Giới hạn 15 request **mỗi giây** cũng không phải 15 request **đồng thời** và thấp hơn mức bùng nổ 20 đơn mỗi giây.
- **B**: hệ thống cũ chỉ nói SOAP và không sửa được nên không thể làm consumer AMQP; đối tác thì cần REST/JSON.
- **D**: đồng bộ nên từ 01:00 đến 03:00 không nhận được đơn, còn khi bùng nổ thì đối tác nhận lỗi throttle thay vì mã theo dõi trong 1 giây.

**Đọc thêm:** [1.3-hybrid-cloud.md — 3.1 Công cụ và vai trò](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#31-công-cụ-và-vai-trò) · [1.3-hybrid-cloud.md — 3.2 Mẫu kiến trúc hay gặp](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#32-mẫu-kiến-trúc-hay-gặp) · [1.1-kien-truc-cloud-native.md — 9.1 Lambda: concurrency là đơn vị co giãn](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn)

### Câu 15 — Đáp án A, D

**Domain 1 · Task 1.4 · skill 1.4.3** (chặn rò rỉ dữ liệu qua DNS)

**Vì sao đúng:** Hai đường rò rỉ đi qua hai chỗ khác nhau nên cần hai kiểm soát.
- **A**: truy vấn tới VPC Resolver không đi qua Network Firewall, vì vậy log firewall trống. **Route 53 Resolver DNS Firewall** lọc ngay tại Resolver; chỉ cho phép tên miền đã duyệt thì tên miền con dùng để mã hoá dữ liệu bị chặn. Firewall Manager tự gắn rule group cho cả VPC tạo sau này.
- **D**: DNS Firewall chỉ thấy truy vấn đi qua VPC Resolver. Truy vấn gửi thẳng ra DNS công cộng là traffic mạng thường, đi qua Network Firewall, nên chặn cổng 53 (TCP và UDP) tại đó.

**Vì sao các phương án còn lại sai:**
- **B**: domain list của Network Firewall xét SNI và HTTP Host, không xét truy vấn DNS; mỗi lần kẻ tấn công đổi tên miền lại phải thêm vào danh sách chặn.
- **C**: network ACL **không chặn được** traffic tới Route 53 Resolver (địa chỉ VPC+2), và nếu chặn được thì cũng làm hỏng phân giải tên bình thường.
- **E**: GuardDuty chỉ phát hiện sau khi dữ liệu đã bắt đầu rò rỉ; đề yêu cầu **chặn**.

**Đọc thêm:** [1.4-kien-truc-mang.md — 3.2 AWS Network Firewall](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [1.3-hybrid-cloud.md — 4.5 Route 53 Resolver DNS Firewall, Profiles và Global Resolver](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#45-route-53-resolver-dns-firewall-profiles-và-global-resolver)

### Câu 16 — Đáp án A

**Domain 1 · Task 1.4 · skill 1.4.4** (đưa IPv6 vào lớp ngoài, giữ backend IPv4)

**Vì sao đúng:** ALB **dualstack** nhận client cả IPv4 lẫn IPv6, còn kết nối tới backend dùng loại địa chỉ của **target group**, ở đây vẫn là IPv4. Vì thế chỉ lớp ngoài cần IPv6: CIDR cho VPC và public subnet, route `::/0` tới internet gateway, security group có rule IPv6 (rule IPv4 không áp cho IPv6), bản ghi AAAA alias và một IP set IPv6 riêng trong WAF. Ứng dụng và private subnet giữ nguyên.

**Vì sao các phương án còn lại sai:**
- **B**: DNS64/NAT64 dành cho workload IPv6-only **trong VPC đi ra** đích IPv4; nó không dịch kết nối từ client Internet đi vào ALB.
- **C**: đưa instance sang subnet IPv6-only khiến ứng dụng ngừng chạy vì thư viện không mở được socket IPv6.
- **D**: egress-only internet gateway chặn mọi kết nối khởi tạo từ Internet nên client không vào được; phương án này còn bỏ qua ALB, WAF và đòi ứng dụng nghe trên IPv6.

**Đọc thêm:** [1.4-kien-truc-mang.md — 4.3 Thành phần kỹ thuật](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật) · [1.4-kien-truc-mang.md — 4.4 Lộ trình migrate (mẫu)](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#44-lộ-trình-migrate-mẫu)

### Câu 17 — Đáp án B

**Domain 1 · Task 1.5 · skill 1.5.1** (tách dữ liệu nóng và lạnh với Redshift Spectrum)

**Vì sao đúng:** Đây là mẫu **tách nóng/lạnh**: 3 tháng gần nhất ở bảng nội bộ của Redshift để dashboard giữ tốc độ, phần cũ nằm trên S3 dạng Parquet trong Glue Data Catalog. **Redshift Spectrum** đọc phần lạnh ngay từ cluster, còn EMR và Athena đọc đúng cùng bộ file đó, nên chỉ có một bản dữ liệu lịch sử. View gộp hai bảng (`UNION ALL`, tạo với `WITH NO SCHEMA BINDING` vì có external table) giữ nguyên SQL của báo cáo tài chính.

**Vì sao các phương án còn lại sai:**
- **A**: datashare không tạo ra bản dữ liệu ở định dạng mở mà mọi engine đọc được; đội data science còn phải viết lại job Spark và Athena.
- **C**: có một bản dữ liệu mở, nhưng dashboard cần khoảng một giây lại chuyển sang quét S3 qua Athena, và cả dashboard lẫn báo cáo phải đổi engine.
- **D**: vẫn tồn tại **hai bản** lịch sử (trong cluster và trên S3), đồng thời xuất lại 380 TB mỗi ngày rất lãng phí.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 1.4 Redshift Spectrum, Redshift Serverless và data sharing](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing) · [1.5-du-lieu-luu-tru-database.md — 1.5 Athena hay Redshift Spectrum hay Redshift?](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift)

### Câu 18 — Đáp án C

**Domain 1 · Task 1.5 · skill 1.5.3** (chọn graph database cho truy vấn nhiều bước)

**Vì sao đúng:** Bài toán là **duyệt quan hệ nhiều bước** trên hàng tỷ cạnh với độ trễ mili-giây và loại quan hệ thay đổi liên tục: đúng thế mạnh của graph database. **Neptune** lưu quan hệ như cạnh của đồ thị nên không phải join đệ quy, và thêm loại quan hệ chỉ là thêm nhãn cạnh. Aurora vẫn là nguồn sự thật; AWS DMS với đích Neptune chỉ hỗ trợ **full load, không hỗ trợ CDC**, nên phương án đưa thay đổi qua Kinesis Data Streams rồi dùng Lambda ghi vào đồ thị; độ trễ vài giây nằm trong mức cho phép.

**Vì sao các phương án còn lại sai:**
- **A**: replica và máy lớn tăng số truy vấn đồng thời chứ không đổi bản chất của phép join đệ quy; từ 40 giây xuống 200 ms là không thực tế, và mỗi loại quan hệ mới lại cần thêm index.
- **B**: DynamoDB tra một bước rất nhanh, nhưng sáu bước nghĩa là số truy vấn nhân lên theo từng tầng và logic duyệt, khử trùng nằm hết trong ứng dụng.
- **D**: Redshift là kho phân tích dạng cột; CTE đệ quy không đạt 200 ms cho từng hồ sơ, còn materialized view không tính trước được kết quả cho một claim vừa tới.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 3.2 BẢNG CHỌN DATABASE (bảng lớn)](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) · [1.5-du-lieu-luu-tru-database.md — 3.5 Cây chọn nhanh (xem thêm PHẦN II)](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#35-cây-chọn-nhanh-xem-thêm-phần-ii)

### Câu 19 — Đáp án A

**Domain 1 · Task 1.5 · skill 1.5.7** (chuyển dần sang Lake Formation với hybrid access mode)

**Vì sao đúng:** **Hybrid access mode** cho hai lối vào cùng tồn tại trên một tài nguyên: principal được **opt in** chịu quyền Lake Formation (kể cả giới hạn cột), còn principal chưa opt in tiếp tục dùng IAM và S3 như cũ. Nhờ vậy các job và người dùng chỉ đọc không bị ảnh hưởng (riêng thao tác tạo bảng hoặc partition thì hybrid mode vẫn đòi quyền Lake Formation). Chia sẻ xuyên tài khoản ở chế độ này cần **cross-account version 4**, và khi cấp cho cả account thì data lake admin bên nhận phải cấp lại rồi opt in người dùng của mình. Dữ liệu vẫn nằm tại chỗ.

**Vì sao các phương án còn lại sai:**
- **B**: đăng ký ở chế độ mặc định và thu hồi `IAMAllowedPrincipals` buộc **mọi** principal phải có quyền Lake Formation, nên 300 job và người dùng hiện tại bị từ chối ngay.
- **C**: resource policy của Glue và bucket policy không có quyền mức cột; người dùng audit vẫn đọc được file gốc chứa cột `diagnosis`, view chỉ là quy ước.
- **D**: tạo bản sao dữ liệu, trái yêu cầu không copy, và thêm job phải vận hành.

**Đọc thêm:** [1.5-du-lieu-luu-tru-database.md — 7.2 Lake Formation — mô hình quyền](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền) · [1.5-du-lieu-luu-tru-database.md — 7.3 Chia sẻ xuyên tài khoản bằng Lake Formation](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#73-chia-sẻ-xuyên-tài-khoản-bằng-lake-formation)

### Câu 20 — Đáp án C

**Domain 2 · Task 2.1 · skill 2.1.1** (trusted identity propagation với IAM Identity Center)

**Vì sao đúng:** **Trusted identity propagation** đưa danh tính của từng người dùng Identity Center (và group đồng bộ từ Entra ID qua SCIM) tới tận Redshift. Redshift đối chiếu group với database role cùng tên, nên quyền trên schema đi theo group; log ghi được từng người chứ không chỉ ghi role dùng chung. Nhóm dữ liệu chỉ cấp quyền cho role ứng với group, không phải nuôi IAM role hay database user cho từng analyst.

**Vì sao các phương án còn lại sai:**

- **A:** mỗi group vẫn dùng chung một database user nên log trong cluster không chỉ ra được cá nhân, lại phát sinh một permission set và một database user cho mỗi group, đúng thứ đề muốn tránh.
- **B:** truy vết được theo người, nhưng phải bỏ mô hình Identity Center đang chạy và bảo trì script tạo database user, cấp quyền cho 400 analyst.
- **D:** session tag chỉ có tác dụng trong đánh giá IAM. Quyền đọc schema do Redshift quyết định bằng `GRANT`, IAM policy không có điều kiện nào lọc theo schema.

**Đọc thêm:** [Task 2.1 — 1.4 Trusted identity propagation (TIP)](../D2-bao-mat-governance/2.1-identity-federation.md#14-trusted-identity-propagation-tip)

### Câu 21 — Đáp án A

**Domain 2 · Task 2.1 · skill 2.1.2** (phân quyền chi tiết trong ứng dụng với Amazon Verified Permissions)

**Vì sao đúng:** **Amazon Verified Permissions** tách luật phân quyền khỏi code thành policy **Cedar** trong policy store. Mỗi hàm gửi token của người dùng (user pool là identity source) cùng thuộc tính của hợp đồng như tenant, chủ sở hữu, team được chia sẻ, trạng thái, rồi nhận quyết định allow/deny. Đội compliance đọc luật ở một chỗ, và sửa policy không cần deploy lại ứng dụng.

**Vì sao các phương án còn lại sai:**

- **B:** IAM phân quyền trên tài nguyên AWS, không đọc được cột tenant, owner hay status của một dòng trong Aurora, nên điều kiện này không thể viết được.
- **C:** một group cho mỗi hợp đồng không mở rộng nổi, membership nằm trong token đã phát nên chậm cập nhật, và group không diễn tả được điều kiện "còn là bản nháp".
- **D:** gom luật về một chỗ nhưng luật vẫn là code Lambda: mỗi lần đổi luật vẫn phải sửa, kiểm thử và deploy authorizer, trái yêu cầu.

**Đọc thêm:** [Task 2.1 — 2.3 Phân quyền chi tiết trong ứng dụng: Amazon Verified Permissions](../D2-bao-mat-governance/2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions)

### Câu 22 — Đáp án D

**Domain 2 · Task 2.1 · skill 2.1.4** (data perimeter, VPC endpoint policy và bucket do AWS sở hữu)

**Vì sao đúng:** ECR lưu các layer của image trong một bucket S3 **do AWS sở hữu** (`prod-<region>-starport-layer-bucket`). Bucket này không thuộc organization, nên điều kiện `aws:ResourceOrgID` trong endpoint policy chặn luôn bước tải layer. Cách sửa đúng là thêm một ngoại lệ hẹp: chỉ `s3:GetObject`, chỉ trên bucket đó. Không ai ghi được dữ liệu ra ngoài qua ngoại lệ này, còn statement cũ vẫn chặn mọi bucket và credentials lạ.

**Vì sao các phương án còn lại sai:**

- **A:** quyền trên role không vượt qua được endpoint policy; request vẫn đi qua gateway endpoint và vẫn bị từ chối. Task role cũng không tham gia bước kéo image.
- **B:** các lệnh gọi ECR API không hỏng; thứ bị chặn là lượt tải layer từ S3, mà repository policy và policy của endpoint ECR không tác động tới.
- **C:** task chạy lại được, nhưng SCP chỉ áp lên principal trong organization. Người dùng credentials của account ngoài từ trong VPC sẽ ghi được ra bucket ngoài, vi phạm yêu cầu.

**Đọc thêm:** [Task 2.1 — 4.3 VPC endpoint policy](../D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

### Câu 23 — Đáp án B, E

**Domain 2 · Task 2.1 · skill 2.1.5** (workload identity hai chiều giữa AWS và cloud khác bằng OIDC)

**Vì sao đúng:** Hai chiều, hai cơ chế, đều dựa trên OIDC. **B (Google → AWS):** dịch vụ dự báo đưa ID token do Google ký cho STS qua `AssumeRoleWithWebIdentity`; trust policy khoá theo audience và subject nên chỉ đúng service account đó assume được role. **E (AWS → Google):** **outbound identity federation** cho phép Lambda gọi `sts:GetWebIdentityToken` để lấy JWT ngắn hạn do AWS ký; Google Cloud tin issuer URL của account và đổi token lấy quyền. Cả hai access key dài hạn đều bỏ được.

**Vì sao các phương án còn lại sai:**

- **A:** Roles Anywhere cần PKI cấp và quản lý chứng chỉ, trong khi công ty không có PKI và workload đã có sẵn token OIDC.
- **C:** key xoay bảy ngày vẫn là credential tĩnh được lưu trữ, không đạt yêu cầu loại bỏ credential dài hạn.
- **D:** identity pool đổi token của IdP bên ngoài lấy credentials **AWS**; nó không phát hành access token của Google Cloud.

**Đọc thêm:** [Task 2.1 — 5.2 Chọn giải pháp cho workload ngoài AWS](../D2-bao-mat-governance/2.1-identity-federation.md#52-chọn-giải-pháp-cho-workload-ngoài-aws)

### Câu 24 — Đáp án B

**Domain 2 · Task 2.2 · skill 2.2.1** (customer managed key xuyên account, KMS grant cho service-linked role)

**Vì sao đúng:** Khi kỹ sư launch thủ công, KMS được gọi bằng quyền của họ. Auto Scaling thì launch bằng **service-linked role** `AWSServiceRoleForAutoScaling`, vốn không có quyền trên customer managed key. Key nằm ở account khác, nên theo docs, sau khi key policy cho phép account workload, một principal ở account đó phải gọi `kms:CreateGrant` với grantee là service-linked role. Key policy đã cho phép `kms:CreateGrant` nên chỉ còn thiếu đúng bước này.

**Vì sao các phương án còn lại sai:**

- **A:** AWS managed key không chia sẻ được sang account khác, nên cả launch thủ công cũng sẽ hỏng.
- **C:** không thể gắn hay sửa policy của service-linked role; chỉ dịch vụ AWS sở hữu role đó định nghĩa quyền.
- **D:** rotation giữ nguyên key ARN và KMS tự chọn đúng phiên bản key material để giải mã, nên không phải nguyên nhân. Phương án này còn trái yêu cầu giữ rotation.

**Đọc thêm:** [Task 2.2 — 1.4 Key policy, IAM policy, grants — ai được dùng khoá](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá)

### Câu 25 — Đáp án A

**Domain 2 · Task 2.2 · skill 2.2.2** (mutual TLS trên Application Load Balancer với trust store)

**Vì sao đúng:** Ở chế độ **verify**, ALB tự kiểm tra client certificate ngay trong TLS handshake: chuỗi CA theo **trust store**, thời hạn và danh sách thu hồi CRL đã nạp vào trust store. Kết nối không hợp lệ bị từ chối trước khi tới container. ALB chuyển subject qua header `X-Amzn-Mtls-Clientcert-Subject`, nên ứng dụng chỉ đọc danh tính, không phải tự kiểm tra chứng chỉ. Path-based routing giữ nguyên.

**Vì sao các phương án còn lại sai:**

- **B:** **passthrough** chuyển nguyên chuỗi chứng chỉ mà không kiểm tra; việc xác thực dồn về ứng dụng, và so tên issuer không phát hiện được chứng chỉ giả mạo hay đã thu hồi.
- **C:** chứng chỉ gắn vào TLS listener của NLB là chứng chỉ **máy chủ**, không dùng để xác thực client. Đổi sang NLB còn mất path-based routing.
- **D:** SNI chọn chứng chỉ máy chủ theo hostname, không khiến ALB yêu cầu client certificate; vì vậy WAF không có subject nào đáng tin để lọc.

**Đọc thêm:** [Task 2.2 — 2.3 TLS 1.3 và security policy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#23-tls-13-và-security-policy)

### Câu 26 — Đáp án D

**Domain 2 · Task 2.2 · skill 2.2.3** (DR xuyên Region cho AWS CloudHSM bằng backup)

**Vì sao đúng:** CloudHSM tự backup cluster ít nhất 24 giờ một lần, gồm user, khoá và policy; backup được mã hoá và AWS không giải mã được. Sao chép backup sang us-west-2 mỗi ngày giữ mức mất dữ liệu trong 48 giờ. Khi có thảm hoạ, dựng cluster mới từ backup rồi thêm HSM là đạt RTO 4 giờ. Khoá non-extractable vẫn đi theo backup, và bình thường không phải trả tiền giờ HSM ở Region DR.

**Vì sao các phương án còn lại sai:**

- **A:** khoá non-extractable không thể export, kể cả ở dạng bọc (wrap). Hai HSM chạy thường trực cũng tốn hơn mức cần thiết với RTO 4 giờ.
- **B:** một cluster CloudHSM nằm trong một VPC của một Region; không thể thêm HSM ở subnet thuộc Region khác qua VPC peering.
- **C:** custom key store không hỗ trợ multi-Region key và cũng không hỗ trợ khoá bất đối xứng để ký.

**Đọc thêm:** [Task 2.2 — 3. HSM chuyên dụng: AWS CloudHSM](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm)

### Câu 27 — Đáp án B

**Domain 2 · Task 2.2 · skill 2.2.4** (PKI hậu lượng tử với AWS Private CA (ML-DSA))

**Vì sao đúng:** Rủi ro ở đây là **giả mạo chữ ký của CA**, không phải nghe lén. Kẻ có máy tính lượng tử suy ra được private key của root ECDSA từ chứng chỉ công khai, rồi tự ký chứng chỉ mà controller tin, và root đã ghi cứng thì không thu hồi hay thay được. Vì vậy toàn chuỗi ký, trước hết là root, phải dùng **ML-DSA** ngay từ lúc xuất xưởng. AWS Private CA cho chọn ML-DSA-44/65/87 khi tạo CA.

**Vì sao các phương án còn lại sai:**

- **A:** khoá ML-DSA ở chứng chỉ cuối không giúp gì khi root và subordinate vẫn là ECDSA: kẻ tấn công ký thẳng chứng chỉ mới bằng khoá CA đã phá được.
- **C:** RSA 4096 vẫn bị thuật toán Shor phá. Thời hạn bảy ngày chỉ hạn chế chứng chỉ thật, không cản kẻ đã có khoá CA tự ký chứng chỉ mới.
- **D:** ML-KEM bảo vệ **tính bí mật** của phiên (chống harvest-now-decrypt-later), không xác thực danh tính; chứng chỉ giả vẫn được chấp nhận.

**Đọc thêm:** [Task 2.2 — 4.3 Chọn thành phần PQ theo bài toán](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán)

### Câu 28 — Đáp án A, C

**Domain 2 · Task 2.3 · skill 2.3.1** (enroll account đã có AWS Config vào AWS Control Tower)

**Vì sao đúng:** Với account **đã có tài nguyên AWS Config**, docs Control Tower quy định một quy trình riêng. **A:** mở case Support để đưa account vào allow list, và enroll bằng cách đăng ký lại OU (Re-register OU). **C:** ở từng account, tạo role cho recorder, chỉnh recorder và delivery channel theo cấu hình của Control Tower, rồi tạo thêm ở các Region được quản trị còn thiếu. Làm đủ hai việc thì recorder cũ được giữ và account nhận controls của Workloads OU.

**Vì sao các phương án còn lại sai:**

- **B:** docs nêu rõ auto-enrollment **không hỗ trợ** account có sẵn tài nguyên Config; Control Tower không tự tiếp quản recorder cũ.
- **D:** enroll được nhưng xoá recorder, vi phạm yêu cầu của kiểm toán.
- **E:** role `AWSControlTowerExecution` là điều kiện của cách enroll thường; với account đã có tài nguyên Config, workflow Enroll account sẽ không thành công.

**Đọc thêm:** [Task 2.3 — 2.1 Landing zone: thiết kế cổ điển và landing zone 4.0](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40)

### Câu 29 — Đáp án C

**Domain 2 · Task 2.3 · skill 2.3.2** (Amazon Security Lake: chuẩn hoá log đa nguồn, đa Region)

**Vì sao đúng:** **Amazon Security Lake** thu thập sẵn CloudTrail, VPC Flow Logs và Resolver query log trên toàn organization (kể cả account mới), chuẩn hoá về **OCSF** dạng Parquet trong S3 của công ty, và gom về một **rollup Region**. Log tường lửa vào dưới dạng custom source; đây là phần chuyển đổi duy nhất phải tự làm. Subscriber loại **query access** phục vụ đội săn mối đe doạ bằng SQL, còn loại **data access** báo cho SIEM khi có object mới và chỉ cho đọc các nguồn được chọn.

**Vì sao các phương án còn lại sai:**

- **A:** Security Hub CSPM tổng hợp **finding**, không phải kho log thô; không thể chạy SQL trên flow log hay sự kiện CloudTrail ở đó.
- **B:** làm được nhưng phải tự viết và bảo trì ETL cho từng loại log, tự lo bật log cho account mới, trái với "LEAST custom development".
- **D:** log nằm trong CloudWatch Logs và OpenSearch chứ không phải S3 của công ty, không có schema chung sẵn, và nhà cung cấp không được báo khi có object mới.

**Đọc thêm:** [Task 2.3 — 3.4 GuardDuty, Security Hub, Security Lake](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake)

### Câu 30 — Đáp án B, D

**Domain 2 · Task 2.3 · skill 2.3.3** (chia sẻ Parameter Store xuyên account bằng AWS RAM)

**Vì sao đúng:** **B:** chỉ parameter bậc **advanced** mới chia sẻ được, và `SecureString` phải mã hoá bằng **customer managed key** được chia sẻ riêng qua key policy. **D:** resource share trỏ tới hai OU nên account vào OU sau này tự có quyền; managed permission mặc định chỉ cho đọc. Role của workload vẫn cần IAM policy cho cả ARN của parameter lẫn `kms:Decrypt`. Khi đọc, ứng dụng phải dùng ARN đầy đủ của parameter.

**Vì sao các phương án còn lại sai:**

- **A:** key policy của AWS managed key không sửa được, và parameter bậc standard không chia sẻ được.
- **C:** secret replication sao chép sang **Region** khác trong cùng account, không sang account khác, và cũng lại sinh ra bản sao.
- **E:** chạy được với các account hiện tại nhưng phải tự viết và vận hành hàm cập nhật danh sách, trái yêu cầu account mới có quyền mà không cần làm thêm.

**Đọc thêm:** [Task 2.3 — 4.1 Cách hoạt động](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#41-cách-hoạt-động)

### Câu 31 — Đáp án A

**Domain 2 · Task 2.3 · skill 2.3.4** (RCP chống cross-service confused deputy)

**Vì sao đúng:** Đây là lỗi **cross-service confused deputy**: dịch vụ AWS là bên đáng tin, nhưng đang làm việc thay cho một account lạ. `aws:PrincipalOrgID` không giúp được vì bên gọi là service principal; phải xét **nguồn** của yêu cầu bằng `aws:SourceOrgID`. Mẫu RCP trong docs từ chối khi bên gọi là dịch vụ AWS, request **có** `aws:SourceAccount`, và `aws:SourceOrgID` khác organization. Điều kiện "có mặt" giúp các tích hợp không gửi ngữ cảnh nguồn vẫn chạy.

**Vì sao các phương án còn lại sai:**

- **B:** service principal không mang `aws:PrincipalOrgID`, nên bỏ ngoại lệ sẽ chặn luôn việc ghi log hợp lệ của chính công ty.
- **C:** SCP chỉ giới hạn IAM user và role trong account thành viên; nó không áp lên service principal, nhất là khi dịch vụ hoạt động thay cho account bên ngoài.
- **D:** chặn được account lạ nhưng cũng chặn log từ các account khác của công ty ghi vào bucket tập trung, vì account nguồn khác account sở hữu bucket.

**Đọc thêm:** [Task 2.3 — 5.3 RCP: trần quyền cho tài nguyên](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)

### Câu 32 — Đáp án A, E

**Domain 2 · Task 2.3 · skill 2.3.6** (quét lỗ hổng container: cổng chặn trong pipeline và quét liên tục)

**Vì sao đúng:** Có hai thời điểm cần kiểm soát. **A:** action **InspectorScan** của CodePipeline quét image trong ECR và làm hỏng pipeline khi số lỗ hổng vượt ngưỡng, nên image xấu không tới bước deploy. **E:** với **continuous scanning**, Inspector tự quét lại khi có CVE mới liên quan, không cần build lại; nó còn ánh xạ image với container đang chạy trên ECS và EKS, nên lọc được finding theo mức sử dụng. Delegated administrator quản lý tập trung cho cả 30 account.

**Vì sao các phương án còn lại sai:**

- **B:** Patch Manager vá hệ điều hành của node, không quét gói phần mềm nằm bên trong container image.
- **C:** phải tự dựng lịch và bước gửi kết quả, mà basic scanning không cho biết image nào đang chạy nên không ưu tiên được.
- **D:** GuardDuty Runtime Monitoring phát hiện **hành vi** đáng ngờ khi container chạy, không liệt kê CVE trong image.

**Đọc thêm:** [Task 2.3 — 7.1 Amazon Inspector](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#71-amazon-inspector)

### Câu 33 — Đáp án C

**Domain 2 · Task 2.4 · skill 2.4.2** (chủ quyền dữ liệu trên AWS Outposts, EBS local snapshots)

**Vì sao đúng:** Mặc định, snapshot của volume trên Outpost được lưu ở S3 của **Region mẹ**. Outpost có S3 on Outposts thì chọn được **local snapshot**: dữ liệu ở lại Outpost, chỉ metadata nằm ở Region, đúng phạm vi luật cho phép. SCP dùng `ec2:SourceOutpostArn` kết hợp kiểm tra `ec2:OutpostArn` bị thiếu sẽ từ chối mọi snapshot lấy từ Outpost mà không lưu tại Outpost, kể cả khi quản trị viên thực hiện.

**Vì sao các phương án còn lại sai:**

- **A:** khoá nằm trong nước nhưng bản sao dữ liệu (đã mã hoá) vẫn được lưu ở nước khác; luật đòi hỏi vị trí lưu trữ.
- **B:** Outpost dùng API của Region mẹ, nên điều kiện này chặn cả local snapshot, làm mất backup hằng đêm.
- **D:** vault vẫn nằm ở Region mẹ, tức là ngoài lãnh thổ; Vault Lock chống xoá chứ không đổi nơi lưu.

**Đọc thêm:** [Task 2.4 — 2.2 Bộ công cụ AWS và khi nào dùng](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng)

### Câu 34 — Đáp án D

**Domain 2 · Task 2.4 · skill 2.4.4** (kiến trúc SaaS tách theo Region và định tuyến theo khách hàng)

**Vì sao đúng:** Có hai chỗ rò rỉ: global tables **sao chép mọi item** sang cả hai Region, và geolocation routing chọn stack theo **vị trí người dùng**. Ràng buộc trong hợp đồng gắn với **khách hàng**, nên phải tách bảng theo khu vực pháp lý và cho hostname của mỗi khách hàng trỏ cố định về stack của họ. Người đi công tác chịu thêm độ trễ nhưng dữ liệu không rời khu vực. Cùng một code base vẫn deploy ra cả hai stack.

**Vì sao các phương án còn lại sai:**

- **A:** bản mã hoá của hồ sơ EU vẫn được lưu ở Sydney, và người đi công tác vẫn được phục vụ từ stack Sydney.
- **B:** dữ liệu vẫn được nhân bản; ẩn trên giao diện không thay đổi nơi lưu, còn latency-based routing vẫn định tuyến theo vị trí người dùng.
- **C:** dữ liệu không còn được lưu sai chỗ, nhưng stack Sydney vẫn lấy về và **xử lý** hồ sơ EU khi người dùng đi công tác.

**Đọc thêm:** [Task 2.4 — 4.3 "Rò rỉ residency": danh sách kiểm tra theo tính năng](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#43-rò-rỉ-residency-danh-sách-kiểm-tra-theo-tính-năng)

### Câu 35 — Đáp án B

**Domain 2 · Task 2.4 · skill 2.4.5** (AWS Artifact: quyền chi tiết theo loại báo cáo và thông báo)

**Vì sao đúng:** AWS Artifact có condition key **`artifact:ReportSeries`** (và `artifact:ReportCategory`) để giới hạn báo cáo được tải theo từng nhóm. Permission set không cấp action nào về agreement thì assessor không chấp nhận hay chấm dứt thoả thuận được. Artifact cũng có sẵn **notification configuration** gửi email qua AWS User Notifications cho tập báo cáo đã chọn, nên không phải viết code.

**Vì sao các phương án còn lại sai:**

- **A:** managed policy này cho đọc **mọi** báo cáo, vượt phạm vi cho phép; hàm Lambda theo dõi phiên bản là phần vận hành thừa vì Artifact đã có thông báo.
- **C:** bản tải hằng quý có thể đã cũ khi AWS phát hành bản mới, và sự kiện S3 chỉ báo khi chính đội compliance tải file lên, không phải khi AWS cập nhật.
- **D:** AWS Artifact không hỗ trợ delegated administrator, và AWS Health không phải kênh báo cập nhật báo cáo kiểm toán.

**Đọc thêm:** [Task 2.4 — 5.2 AWS Artifact](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact)

### Câu 36 — Đáp án C, D

**Domain 2 · Task 2.4 · skill 2.4.6** (threat modeling: SSRF và truy cập chéo tenant)

**Vì sao đúng:** **C** xử lý SSRF: IMDSv2 đòi một request `PUT` để lấy token rồi gửi token trong header, trong khi kẻ tấn công chỉ điều khiển được URL của một request `GET`. SCP với điều kiện `ec2:RoleDelivery` nhỏ hơn 2.0 vô hiệu hoá credentials lấy qua IMDSv1. **D** xử lý truy cập chéo tenant: mỗi request chỉ có credentials tạm thời giới hạn trong prefix của tenant, nên lỗi ở lớp kiểm tra của ứng dụng vẫn bị IAM chặn.

**Vì sao các phương án còn lại sai:**

- **A:** giảm rủi ro từ chối dịch vụ (Denial of service); một request duy nhất vẫn đủ để khai thác cả hai mối đe doạ.
- **B:** instance role vẫn giải mã được mọi object, mà cả hai kịch bản đều đi qua chính role này.
- **E:** là biện pháp **phát hiện** sau khi sự việc xảy ra, không loại bỏ nguyên nhân của mối đe doạ nào.

**Đọc thêm:** [Task 2.4 — 6.3 STRIDE và ánh xạ sang control AWS](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws)

### Câu 37 — Đáp án C

**Domain 2 · Task 2.5 · skill 2.5.2** (phân quyền tài liệu trong RAG bằng metadata filter tường minh)

**Vì sao đúng:** Quyền phải được áp **ở bước truy xuất** và bằng dữ liệu người dùng không điều khiển được. Backend xác thực token, dựng metadata filter tường minh từ claim danh sách dự án, rồi gửi kèm mỗi request; đoạn văn của dự án khác không bao giờ được trả về nên không thể lọt vào ngữ cảnh. Phân công đổi thì token mới mang danh sách mới, không phải index lại. Chỉ role của backend được gọi knowledge base để không ai bỏ qua filter.

**Vì sao các phương án còn lại sai:**

- **A:** cô lập mạnh nhưng phải vận hành 1.500 knowledge base và role, đúng điều đề loại trừ.
- **B:** implicit filtering để model suy ra filter **từ câu hỏi**; người dùng chỉ cần nhắc mã dự án khác là có thể lái filter. Nó giúp tăng độ liên quan, không phải cơ chế phân quyền.
- **D:** lúc model đọc chỉ dẫn thì văn bản trái phép đã nằm trong ngữ cảnh; prompt có thể bị thao túng, còn guardrail chỉ xét nội dung theo chủ đề, không biết quyền của từng người.

**Đọc thêm:** [Task 2.5 — 2.5 Dữ liệu và RAG](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#25-dữ-liệu-và-rag)

### Câu 38 — Đáp án A

**Domain 2 · Task 2.5 · skill 2.5.3** (phê duyệt của con người qua SageMaker Model Registry)

**Vì sao đúng:** Model Registry có sẵn cổng phê duyệt: phiên bản mới ở trạng thái `PendingManualApproval` và chưa được deploy. Condition key **`sagemaker:ModelApprovalStatus`** trên `CreateModelPackage` và `UpdateModelPackage` bảo đảm chỉ role của model risk officer đặt được `Approved`, tạo tách biệt nhiệm vụ. Thay đổi trạng thái phát sự kiện EventBridge để khởi động CodePipeline, còn CloudTrail cho biết ai đã duyệt.

**Vì sao các phương án còn lại sai:**

- **B:** có con người duyệt nhưng phải tự xây quy trình kiểm tra biểu mẫu và polling hằng giờ, tốn vận hành hơn trong khi registry đã có sẵn chức năng.
- **C:** quyết định do ngưỡng chỉ số đưa ra; email chỉ là thông báo, không có người phê duyệt trước khi lên production.
- **D:** phiên bản đã chạy ở production trước khi được xem xét, và chính pipeline huấn luyện tự đặt `Approved`.

**Đọc thêm:** [Task 2.5 — 3.3 Các cơ chế HITL khác trong hệ sinh thái Bedrock](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#33-các-cơ-chế-hitl-khác-trong-hệ-sinh-thái-bedrock)

### Câu 39 — Đáp án C

**Domain 3 · Task 3.1 · skill 3.1.2** (chuyển Fargate sang Graviton có chọn lọc)

**Vì sao đúng:** Fargate ARM (Graviton) có đơn giá vCPU-giây và GB-giây thấp hơn khoảng 20% so với x86. Java và Go thường chỉ cần build lại image multi-arch, nên 52 service chuyển được mà không phải thiết kế lại. `cpuArchitecture` là thuộc tính của **cả task definition** (`X86_64` hoặc `ARM64`), vì vậy service nào có sidecar chỉ hỗ trợ x86 phải giữ nguyên x86-64. Compute Savings Plan áp cho Fargate bất kể kiến trúc CPU, và mua **sau khi** chuyển thì mức cam kết khớp với baseline mới, thấp hơn.

**Vì sao các phương án còn lại sai:**
- **A** — Mọi container trong một task chạy cùng một kiến trúc CPU khai báo ở task definition; Fargate không cung cấp lớp giả lập x86-64 cho image sidecar, nên tám service đó sẽ không khởi động được.
- **B** — EC2 Instance Savings Plans chỉ áp cho EC2, không áp cho Fargate. Khoản cam kết sẽ bị lãng phí hoàn toàn và đơn giá Fargate không đổi.
- **D** — Fargate Spot có thể thu hồi task với cảnh báo ngắn (khoảng 2 phút), trong khi đề nói rõ không service nào chịu được việc này.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 2.1 Graviton](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#21-graviton)

### Câu 40 — Đáp án A

**Domain 3 · Task 3.1 · skill 3.1.4** (SageMaker AI multi-model endpoint cho nhiều model ít dùng)

**Vì sao đúng:** **Multi-model endpoint (MME)** dành cho đúng tình huống này: rất nhiều model cùng framework, dùng chung một serving container, phần lớn ít được gọi. SageMaker AI nạp model từ S3 vào bộ nhớ GPU khi có request và giữ lại model hay dùng, nên một nhóm nhỏ instance GPU thay cho 240 instance gần như rỗi. Request vẫn đồng bộ (chỉ thêm `TargetModel`); đổi lại lần gọi đầu tới model ít dùng có độ trễ nạp model, điều đề đã chấp nhận. Mỗi model là một artifact riêng trên S3 nên cập nhật độc lập.

**Vì sao các phương án còn lại sai:**
- **B** — Serverless Inference không hỗ trợ GPU, nên không đạt yêu cầu trả lời trong một giây của các model này.
- **C** — Asynchronous inference trả kết quả qua S3 thay vì trả trực tiếp cho lời gọi, trong khi ứng dụng khách hàng chỉ gọi đồng bộ; scale từ 0 còn mất vài phút.
- **D** — Savings Plan chỉ giảm đơn giá. Công ty vẫn trả tiền cho ít nhất 240 instance GPU có mức sử dụng dưới 4%.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 4.3 SageMaker AI](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai)

### Câu 41 — Đáp án B, D

**Domain 3 · Task 3.2 · skill 3.2.1** (origin failover của CloudFront và giới hạn theo HTTP method)

**Vì sao đúng:**
- **B:** Origin group chuyển sang origin phụ khi origin chính trả mã lỗi đã chọn hoặc timeout. Nội dung tĩnh là GET/HEAD nên hợp với cơ chế này; dữ liệu đã được replicate sẵn, chỉ cần cấp quyền cho distribution đọc cả hai bucket.
- **D:** CloudFront chỉ failover trong origin group với **GET, HEAD, OPTIONS**. Với POST phải đổi đích ở tầng DNS: origin là một tên miền riêng có bản ghi failover và health check trỏ tới hai ALB. Cả hai ALB cần chứng chỉ khớp tên đó để kết nối HTTPS từ CloudFront thành công. Chi phí thêm chỉ là health check và truy vấn DNS.

**Vì sao các phương án còn lại sai:**
- **A** — CloudFront không failover sang origin phụ với POST, kể cả khi behavior cho phép method đó, nên đặt vé vẫn lỗi.
- **C** — Trái yêu cầu một distribution duy nhất. Hơn nữa một alternate domain name không gắn được đồng thời vào hai distribution.
- **E** — Origin Shield là lớp cache để giảm tải origin, không phải cơ chế failover; nó không xử lý được POST hay object chưa có trong cache.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 1.4 Chọn origin và failover](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#14-chọn-origin-và-failover)

### Câu 42 — Đáp án D

**Domain 3 · Task 3.2 · skill 3.2.3** (Aurora Global Database dạng headless để giảm chi phí Region phụ)

**Vì sao đúng:** Aurora tách compute khỏi storage. Cluster phụ **không có DB instance (headless)** vẫn được đồng bộ ở tầng storage, nên RPO vẫn tính bằng giây, còn công ty chỉ trả tiền storage và phần sao chép. Khi mất eu-west-1, runbook thực hiện managed failover sang cluster headless (Aurora PostgreSQL cho phép làm điều này) rồi tạo DB instance để nhận kết nối. Khoảng 15 phút tạo instance nằm gọn trong RTO 90 phút.

**Vì sao các phương án còn lại sai:**
- **A** — Snapshot mỗi giờ cho RPO tới khoảng một giờ hoặc hơn, vi phạm yêu cầu một phút.
- **B** — Aurora không cho stop một cluster khi global database còn cluster khác. Ngay cả nếu làm được, đồng bộ mỗi ngày một lần cũng phá RPO một phút.
- **C** — Đạt RPO và RTO nhưng vẫn trả tiền một instance chạy 24/7 mà không ai dùng, nên không phải chi phí thấp nhất.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 3.3 Các dịch vụ khác cần nhớ](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#33-các-dịch-vụ-khác-cần-nhớ)

### Câu 43 — Đáp án B

**Domain 3 · Task 3.2 · skill 3.2.5** (đưa dữ liệu huấn luyện về cùng Region với compute)

**Vì sao đúng:** Hiện mỗi tháng có khoảng 12 × 60 TB = 720 TB đi qua ranh giới Region **và** qua NAT gateway. Nhân bản một lần (object có sẵn dùng S3 Batch Replication, object mới dùng CRR) thì sau đợt đầu chỉ còn khoảng 1,2 TB/tháng dữ liệu thay đổi phải truyền liên Region. Job đọc bucket cùng Region không mất phí truyền dữ liệu, và gateway endpoint cho S3 không tính phí giờ hay phí theo GB. Chi phí thêm chỉ là lưu một bản sao 60 TB, nhỏ hơn nhiều so với phần tiết kiệm.

**Vì sao các phương án còn lại sai:**
- **A** — Multi-Region Access Point chỉ định tuyến tới các bucket đã gắn. Khi chỉ có một bucket ở us-east-1, dữ liệu vẫn đi liên Region và còn thêm phí định tuyến của access point.
- **C** — Fast file mode giúp job khởi động sớm hơn nhưng vẫn đọc toàn bộ dữ liệu từ us-east-1; nếu huấn luyện nhiều epoch thì lượng byte truyền có thể còn tăng.
- **D** — Bỏ được NAT gateway nhưng vẫn trả phí truyền liên Region cho 720 TB mỗi tháng, cộng phí xử lý dữ liệu của interface endpoint.

**Đọc thêm:** [3.2-chi-phi-truyen-du-lieu-mang.md — 5.2 Quy tắc giảm chi phí truyền dữ liệu cho AI/ML](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#52-quy-tắc-giảm-chi-phí-truyền-dữ-liệu-cho-aiml)

### Câu 44 — Đáp án A, E

**Domain 3 · Task 3.3 · skill 3.3.1** (truyền tag phân bổ chi phí tới tài nguyên con)

**Vì sao đúng:**
- **A:** Tag của Auto Scaling group chỉ xuống instance khi bật *propagate at launch*, và **không bao giờ** xuống EBS volume; volume phải được gắn tag bằng tag specification trong launch template. Auto Scaling group phải trỏ tới phiên bản launch template mới; instance refresh thay dần instance cũ để tag có hiệu lực.
- **E:** ECS chỉ gắn tag của service cho task khi `propagateTags` = `SERVICE`. Chỉ task khởi chạy sau khi đổi mới có tag, nên cần force new deployment. Chi phí Fargate tính theo task nên tag phải nằm trên task.

**Vì sao các phương án còn lại sai:**
- **B** — Tag policy chuẩn hoá key và giá trị (có thể chặn thao tác gắn tag sai), nhưng không tự thêm tag vào tài nguyên đang thiếu.
- **C** — Backfill chỉ áp trạng thái kích hoạt của tag key cho các tháng cũ. Usage của tài nguyên không có tag vẫn là untagged, và tag của tài nguyên cha không được suy ra cho tài nguyên con.
- **D** — Task không kế thừa tag của cluster. Tag gắn lên chính launch template cũng chỉ mô tả launch template, khác với tag specification dành cho instance và volume.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 1.2 Thiết kế bộ tag chuẩn](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#12-thiết-kế-bộ-tag-chuẩn)

### Câu 45 — Đáp án B

**Domain 3 · Task 3.3 · skill 3.3.2** (Data Exports định dạng FOCUS cho báo cáo đa nhà cung cấp)

**Vì sao đúng:** AWS Data Exports có sẵn bảng **FOCUS with AWS columns**, hỗ trợ độ chi tiết hourly/daily/monthly và giao file vào S3. Khi tạo từ **management account**, dữ liệu gồm mọi account trong tổ chức và được làm mới tự động. Hai bộ dữ liệu cùng chuẩn FOCUS nên Athena truy vấn được ngay với cùng tên cột, không cần viết phần ánh xạ.

**Vì sao các phương án còn lại sai:**
- **A** — CUR 2.0 có đủ độ chi tiết nhưng dùng schema riêng của AWS. Job Glue chuyển đổi chính là phần logic ánh xạ mà đội FinOps không muốn xây và bảo trì.
- **C** — Phải tự viết code và ánh xạ cột, trả phí theo mỗi request API, và Cost Explorer không cho độ chi tiết ở mức line item như Data Exports.
- **D** — Vẫn phải tự ánh xạ cột bằng view, lại phải tạo và quản lý report ở 70 account thay vì một export từ management account.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 2.1 Chọn công cụ](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ)

### Câu 46 — Đáp án A, C, D

**Domain 3 · Task 3.3 · skill 3.3.5** (giám sát utilization, coverage và ngày hết hạn của Savings Plans)

**Vì sao đúng:**
- **A:** **Utilization** đo phần cam kết đã mua thực sự được dùng. Budget chu kỳ ngày báo khi cam kết bị bỏ phí, đáp ứng yêu cầu (1).
- **D:** **Coverage** đo tỉ lệ usage hợp lệ được Savings Plans phủ. Sản phẩm mới chạy hoàn toàn On-Demand kéo coverage xuống, đáp ứng yêu cầu (2).
- **C:** Alert subscription của Savings Plans gửi email trước ngày hết hạn 1, 7, 30 hoặc 60 ngày, đáp ứng yêu cầu (3).

**Vì sao các phương án còn lại sai:**
- **B** — Cost budget theo dõi tổng chi tiêu, không cho biết cam kết bị lãng phí hay usage chưa được phủ. Chi phí có thể nằm trong ngân sách mà cam kết vẫn bị bỏ phí.
- **E** — Cost Anomaly Detection tìm mức chi tiêu lệch khỏi mẫu thông thường; nó không đo utilization, coverage hay ngày hết hạn. Đặt ngưỡng bằng mức cam kết theo giờ không có ý nghĩa ở đây.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 5.1 AWS Budgets](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets)

### Câu 47 — Đáp án D

**Domain 3 · Task 3.4 · skill 3.4.1** (EFS lifecycle, lớp Archive và chế độ throughput)

**Vì sao đúng:** Lớp **EFS Archive** chỉ dùng được trên file system có **Elastic throughput**, và đây cũng là chế độ AWS khuyến nghị khi tỉ lệ trung bình/đỉnh từ 5% trở xuống, vì trả theo dữ liệu đọc ghi thay cho mức cấp phát cố định. Lifecycle chuyển file sang IA sau 14 ngày rồi Archive sau 90 ngày; cả hai lớp đọc được ngay với độ trễ vài chục mili giây. Không bật *Transition into Standard* thì file cũ vẫn nằm ở lớp lạnh sau khi được đọc.

**Vì sao các phương án còn lại sai:**
- **A** — Không cấu hình được: EFS Archive không hỗ trợ Provisioned throughput. Ngoài ra công ty vẫn trả tiền cho throughput cấp phát theo đỉnh dù chỉ dùng trung bình 3%.
- **B** — One Zone lưu dữ liệu trong một AZ nên giảm khả năng chịu lỗi của hệ thống đang phục vụ ba AZ. Phương án này cũng bỏ qua lớp Archive, dù đó là lớp rẻ hơn cho file mỗi năm chỉ đọc một lần.
- **C** — Mountpoint for Amazon S3 không triển khai đầy đủ POSIX (không có khoá file, không sửa tại chỗ như file system thông thường), nên ứng dụng sẽ hỏng.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 1.4 EFS lifecycle (theo docs)](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#14-efs-lifecycle-theo-docs)

### Câu 48 — Đáp án A

**Domain 3 · Task 3.4 · skill 3.4.3** (RDS Extended Support và reserved DB instances)

**Vì sao đúng:** Khoản phí mới là **RDS Extended Support**, chỉ dừng khi nâng lên major version còn hỗ trợ chuẩn (hoặc xoá database). Blue/green deployment tạo môi trường green đồng bộ với production, cho phép kiểm thử PostgreSQL 17 trước, rồi switchover thường dưới một phút và **giữ nguyên endpoint**. Engine vẫn là PostgreSQL và instance class không đổi nên reserved DB instances vẫn khớp trong 14 tháng còn lại.

**Vì sao các phương án còn lại sai:**
- **B** — Cam kết thêm không làm phí Extended Support chấm dứt; database vẫn chạy phiên bản hết hỗ trợ chuẩn. Database Savings Plans cũng không dùng chồng với RDS reserved instances cho cùng một workload.
- **C** — Khi tắt đăng ký Extended Support trên instance đã quá hạn hỗ trợ chuẩn, RDS tự nâng lên major version mới hơn và có thể bắt đầu ngay. Instance không được giữ nguyên phiên bản như phương án này mô tả.
- **D** — Đổi endpoint, mất dữ liệu ghi sau thời điểm snapshot nếu không dừng ứng dụng lâu, và bỏ phí reserved DB instances của RDS for PostgreSQL vì chúng không áp cho Aurora.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 3.2 RDS và Aurora](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora)

### Câu 49 — Đáp án C

**Domain 3 · Task 3.4 · skill 3.4.5** (gửi VPC Flow Logs sang S3 thay cho CloudWatch Logs)

**Vì sao đúng:** Dữ liệu chỉ dùng để điều tra thỉnh thoảng, không có tính năng nào cần CloudWatch Logs. Flow Logs gửi **thẳng sang S3** nên bỏ được phí ingestion và lưu trữ của CloudWatch Logs; Parquet cùng phân vùng theo giờ làm Athena quét ít dữ liệu hơn. Flow log không sửa được cấu hình sau khi tạo, nên phải **tạo flow log mới rồi xoá cái cũ**. Dữ liệu đã có trong log group cũ không mất khi xoá flow log, nên vẫn tra cứu được tới lúc hết retention. Lifecycle của S3 có thể xoá dữ liệu mới sau 12 tháng.

**Vì sao các phương án còn lại sai:**
- **A** — Toàn bộ 40 TB mỗi tháng vẫn đi qua CloudWatch Logs nên phí ingestion, khoản lớn nhất, còn nguyên. Giảm retention chỉ cắt được phần lưu trữ.
- **B** — Rẻ hơn nhưng thiếu bản ghi accepted, trong khi điều tra viên cần cả hai loại lưu lượng.
- **D** — GuardDuty đọc một luồng flow log riêng để phát hiện mối đe doạ nhưng không cho khách hàng truy cập hay truy vấn luồng đó. Xoá flow log là mất dữ liệu điều tra.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 5.3 Giảm ingestion và retention](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention)

### Câu 50 — Đáp án B

**Domain 4 · Task 4.1 · skill 4.1.1** (xếp wave theo dependency và độ trễ)

**Vì sao đúng:** Tính độ trễ: 1.200 lời gọi tuần tự × 24 ms ≈ **29 giây** mỗi giao dịch nếu ứng dụng và database nằm ở hai phía của Direct Connect. Vì vậy order management, warehouse control và Oracle phải đi **cùng một wave**, và xong trước ngày 15/10. Billing chỉ đọc theo lô ban đêm, còn dư vài giờ, nên chạy qua đường truyền một thời gian được. Dịch vụ dùng chung (AD, DNS) phải có mặt trên AWS trước, và HR ít phụ thuộc là wave đầu phù hợp để đội mới học quy trình.

**Vì sao các phương án còn lại sai:**
- **A** — Trong một tháng, hai hệ thống lõi vẫn ở tại chỗ và gọi database trên AWS, mỗi giao dịch chậm thêm khoảng 29 giây. Wave đầu cũng là thành phần rủi ro nhất trong khi đội chưa có kinh nghiệm.
- **C** — Tách ứng dụng khỏi database suốt nhiều tháng, đúng vào mùa cao điểm, nên gặp vấn đề độ trễ như trên. Đội còn bắt đầu bằng hệ thống quan trọng nhất.
- **D** — Chuyển HR trước khi AD và DNS được mở rộng sang AWS, và chuyển database vào tháng 7 trong khi order management và warehouse control tới tháng 9 mới đi.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 1.5 Từ dependency đến wave](../D4-resilience-migration/4.1-chien-luoc-migration.md#15-từ-dependency-đến-wave)

### Câu 51 — Đáp án D

**Domain 4 · Task 4.1 · skill 4.1.4** (thay Redis tự quản bằng MemoryDB khi Redis là nguồn dữ liệu chính)

**Vì sao đúng:** Redis ở đây là **nguồn dữ liệu chính**, không phải cache. **MemoryDB** tương thích API của Redis OSS và Valkey, đọc ở mức micro giây, ghi ở mức vài mili giây, và lưu dữ liệu bền vững trên nhiều AZ bằng **Multi-AZ transactional log**, nhờ đó failover không làm mất ghi đã được xác nhận. Đây là dịch vụ managed nên không phải vá server; client đã hỗ trợ cluster mode nên chỉ đổi cấu hình kết nối.

**Vì sao các phương án còn lại sai:**
- **A** — Với replica bất đồng bộ, failover vẫn có thể mất một lượng nhỏ ghi đã xác nhận do độ trễ sao chép, đúng sự cố công ty vừa gặp. Snapshot hằng ngày không bù được khoảng đó.
- **B** — DynamoDB bền vững nhưng dùng API khác hẳn: phải viết lại phần sorted set và transaction của Redis, trái yêu cầu giữ nguyên code.
- **C** — Công ty vẫn phải tự vận hành Redis (cấu hình cluster, failover, nâng phiên bản). Sao chép giữa các node vẫn bất đồng bộ nên chưa giải quyết được việc mất ghi.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 4. Replatform với dịch vụ managed (skill 4.1.4)](../D4-resilience-migration/4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414)

### Câu 52 — Đáp án B, E

**Domain 4 · Task 4.1 · skill 4.1.5** (transactional outbox và consumer idempotent khi tách microservice)

**Vì sao đúng:**
- **B:** Lỗi gốc là **dual write**: ghi database và phát sự kiện là hai thao tác rời nhau. Với transactional outbox, đơn hàng và sự kiện nằm trong **cùng một transaction**, nên đơn bị rollback thì không có sự kiện, đơn đã commit thì sự kiện chắc chắn còn trong bảng để relay gửi (hoặc gửi lại) sau.
- **E:** Relay có thể gửi trùng nếu dừng ngay sau khi publish mà chưa kịp đánh dấu, và EventBridge cũng giao sự kiện theo kiểu at-least-once. Consumer **idempotent** ghi event ID cùng transaction nghiệp vụ nên mỗi đơn chỉ có tác dụng một lần.

**Vì sao các phương án còn lại sai:**
- **A** — Sự kiện được phát cho đơn có thể bị rollback, vi phạm yêu cầu. Nếu container dừng trước khi phát sự kiện bù thì hàng vẫn được giao cho đơn không tồn tại.
- **C** — EventBridge không tham gia two-phase commit (XA) với Aurora, nên không thể có transaction chung cho cả hai.
- **D** — Vẫn là dual write: container dừng giữa commit và lệnh gửi thì tin nhắn mất. Deduplication của FIFO cũng chỉ có hiệu lực trong 5 phút, và một hàng đợi không phát cho hai consumer độc lập như event bus.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 5.3 Các mẫu hỗ trợ](../D4-resilience-migration/4.1-chien-luoc-migration.md#53-các-mẫu-hỗ-trợ)

### Câu 53 — Đáp án C

**Domain 4 · Task 4.1 · skill 4.1.6** (hiện đại hoá SQL Server bằng Babelfish for Aurora PostgreSQL)

**Vì sao đúng:** **Babelfish for Aurora PostgreSQL** hiểu giao thức TDS và T-SQL, nên ứng dụng giữ nguyên driver SQL Server và phần lớn stored procedure, chỉ đổi điểm kết nối sang cổng TDS (mặc định 1433). Aurora PostgreSQL không cần giấy phép SQL Server. Kết quả Compass 97% cho thấy phần phải sửa nhỏ và đã có danh sách. Schema được tạo trước; nạp 900 GB qua đường 1 Gbps mất khoảng vài giờ, nằm trong cửa sổ 24 giờ.

**Vì sao các phương án còn lại sai:**
- **A** — Ít thay đổi nhất nhưng vẫn trả tiền giấy phép SQL Server, vì License Included gộp phí đó vào giá giờ của instance.
- **B** — Thoát được giấy phép nhưng phải viết lại hàng trăm stored procedure và tầng truy cập dữ liệu, quá sức hai lập trình viên trong bảy tháng.
- **D** — Vẫn cần giấy phép SQL Server (bring your own license) nên phải gia hạn, chỉ hoãn vấn đề sang giai đoạn sau.

**Đọc thêm:** [4.1-chien-luoc-migration.md — 6.4 Database legacy](../D4-resilience-migration/4.1-chien-luoc-migration.md#64-database-legacy)

### Câu 54 — Đáp án A

**Domain 4 · Task 4.2 · skill 4.2.2** (failback từ AWS về data center bằng DRS Failback Client)

**Vì sao đúng:** Failback về môi trường **tại chỗ** dùng **Failback Client**: boot ISO trên server đích, server ghép cặp với recovery instance và nhận dữ liệu qua TCP 1500 (ở đây đi qua Direct Connect). Recovery instance vẫn phục vụ người dùng trong lúc sao chép, nên thời gian dừng chỉ gồm bước cuối khi trạng thái đã *Ready*. Vì là server mới, không phải server nguồn gốc, client đồng bộ toàn bộ dữ liệu và cần cài lại replication agent để bảo vệ chúng.

**Vì sao các phương án còn lại sai:**
- **B** — Reversed replication trong console dành cho failback giữa các môi trường AWS (cross-Region, cross-AZ, cross-account), không chọn được data center làm đích.
- **C** — MGN di chuyển server **vào** AWS; đích là Region, Local Zone hoặc Outposts, không phải server của khách hàng trong data center.
- **D** — Ứng dụng phải dừng suốt thời gian export, tải và nhập image. Với tới 4 TB mỗi server thì vượt xa giới hạn một giờ.

**Đọc thêm:** [4.2-disaster-recovery.md — 2.3 Chỉ số và đặc tính (cho đề thi)](../D4-resilience-migration/4.2-disaster-recovery.md#23-chỉ-số-và-đặc-tính-cho-đề-thi)

### Câu 55 — Đáp án D

**Domain 4 · Task 4.2 · skill 4.2.3** (đặt runbook phục hồi ở Region dự phòng)

**Vì sao đúng:** SSM document và Parameter Store là tài nguyên **theo Region**. Muốn khởi chạy khi us-east-1 mất, runbook và tham số phải **có sẵn** ở us-west-2 và automation phải được bắt đầu tại đó. Một pipeline triển khai cho cả hai Region giữ nội dung đồng nhất sau mỗi lần thay đổi. IAM role là tài nguyên toàn cục nên các role thực thi ở ba account vẫn dùng được.

**Vì sao các phương án còn lại sai:**
- **A** — SSM document chỉ chia sẻ được cho account khác **trong cùng Region**, không chia sẻ xuyên Region. Tham số cũng vẫn nằm ở us-east-1.
- **B** — Target location là us-west-2 nhưng lệnh khởi chạy và phần điều phối vẫn nằm ở us-east-1, đúng điểm đã hỏng trong buổi diễn tập.
- **C** — Nội dung có ở us-west-2 nhưng phải tạo lại document và tham số bằng tay giữa thảm hoạ: chậm, dễ sai và khó đạt mốc năm phút.

**Đọc thêm:** [4.2-disaster-recovery.md — 3.2 Runbook phục hồi với Systems Manager (và các cách tự động hoá khác)](../D4-resilience-migration/4.2-disaster-recovery.md#32-runbook-phục-hồi-với-systems-manager-và-các-cách-tự-động-hoá-khác)

### Câu 56 — Đáp án A

**Domain 4 · Task 4.2 · skill 4.2.5** (diễn tập xoay Region bằng Aurora Global Database switchover)

**Vì sao đúng:** **Switchover** là thao tác dành cho tình huống có kế hoạch khi mọi cluster đều khoẻ, và tài liệu AWS nêu "regional rotation" theo quy định là một trường hợp sử dụng. Aurora chờ cluster đích đồng bộ hoàn toàn rồi mới đổi vai trò, nên **RPO = 0**, và **giữ nguyên topology**: Region cũ thành secondary mà không phải dựng lại. Ứng dụng dùng global writer endpoint nên không phải đổi cấu hình kết nối. Lượt về dùng đúng thao tác đó.

**Vì sao các phương án còn lại sai:**
- **B** — Failover dành cho sự cố ngoài kế hoạch, chấp nhận mất phần dữ liệu chưa kịp sao chép (RPO thường khác 0). Yêu cầu ở đây là không mất giao dịch nào.
- **C** — Tách cluster làm đứt sao chép. Region còn lại phải dựng lại thành secondary, và ghi phát sinh sau lúc tách không được đồng bộ.
- **D** — Snapshot thiếu các giao dịch sau thời điểm chụp; phải dựng cluster mới và đồng bộ ngược bằng DMS. Cách này cũng không chứng minh được hệ thống DR thật hoạt động.

**Đọc thêm:** [4.2-disaster-recovery.md — 5. Kiểm thử và xác thực DR (skill 4.2.5)](../D4-resilience-migration/4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425)

### Câu 57 — Đáp án C

**Domain 4 · Task 4.2 · skill 4.2.6** (nhiều cluster theo mô hình cell để thu hẹp blast radius)

**Vì sao đúng:** Sự cố đến từ một thay đổi ở tầng dùng chung của cluster, nên thêm AZ không giúp gì. **Kiến trúc cell-based** chia tải theo khoá phân vùng (khách hàng): mỗi cluster là một cell độc lập phục vụ khoảng 10% khách hàng, phía trước là lớp định tuyến mỏng. GitOps triển khai **lần lượt từng cell** nên bản lỗi dừng lại ở cell đầu tiên. Dữ liệu đã tách theo khách hàng và mọi cluster nằm trong cùng Region nên không vi phạm hợp đồng.

**Vì sao các phương án còn lại sai:**
- **A** — Namespace, quota và PDB cô lập ở mức workload, nhưng admission controller và control plane vẫn dùng chung cho cả cluster; một bản lỗi vẫn ảnh hưởng toàn bộ khách hàng.
- **B** — Triển khai cùng lúc nên bản lỗi xuất hiện ở cả hai cluster. Xử lý ở Region khác cũng trái hợp đồng.
- **D** — Request của mọi khách hàng được chia đều, nên một cluster lỗi làm khoảng một nửa số request của **tất cả** khách hàng thất bại, vượt xa mức 10%.

**Đọc thêm:** [4.2-disaster-recovery.md — 6.2 Các mô hình](../D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình)

### Câu 58 — Đáp án B

**Domain 4 · Task 4.3 · skill 4.3.1** (legal hold của AWS Backup)

**Vì sao đúng:** **Legal hold** giữ các recovery point **đã có**, chọn theo tài nguyên và khoảng ngày tạo. Trong lúc còn hold, lifecycle không xoá được chúng; hold không tự hết hạn và chỉ kết thúc khi người có quyền gỡ bỏ. Các recovery point khác trong vault vẫn hết hạn theo lịch, và backup policy của tổ chức không phải thay đổi. Đây là snapshot nên legal hold áp dụng được (nó không áp dụng cho continuous backup).

**Vì sao các phương án còn lại sai:**
- **A** — Vault Lock áp cho cả vault. Minimum retention chỉ xét job mới, không kéo dài recovery point đã có, và còn làm các job với retention 35 ngày thất bại. Compliance mode cũng không gỡ được khi vụ việc kết thúc.
- **C** — Lifecycle mới chỉ áp cho recovery point tạo sau thay đổi, nên các bản sắp hết hạn vẫn bị xoá. Mọi tài nguyên khác trong account thì lại bị giữ quá lâu.
- **D** — Vụ việc không rõ ngày kết thúc nên mức một năm có thể hết trước khi được phép xoá. Phải copy từng recovery point và tự theo dõi để gia hạn.

**Đọc thêm:** [4.3-business-continuity.md — 1.1 Mô hình cốt lõi](../D4-resilience-migration/4.3-business-continuity.md#11-mô-hình-cốt-lõi)

### Câu 59 — Đáp án D

**Domain 4 · Task 4.3 · skill 4.3.2** (đo và rút ngắn thời gian failover DNS)

**Vì sao đúng:** Thời gian phục hồi phía khách hàng ≈ **phát hiện + thời gian DNS còn được cache**. Hiện tại: 3 × 30 giây = 90 giây, cộng tối đa 300 giây TTL = 390 giây (6,5 phút), khớp với số đo. Sau thay đổi: 3 × 10 giây = 30 giây, cộng 60 giây = khoảng **90 giây**, dưới ba phút. Request interval **không sửa được** sau khi tạo health check nên phải tạo health check mới rồi gắn vào bản ghi primary.

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ đổi cách đo, khách hàng vẫn gián đoạn 6,5 phút. RTO tính từ lúc sự cố bắt đầu, gồm cả thời gian phát hiện.
- **B** — Phát hiện còn khoảng 30 giây nhưng TTL 300 giây vẫn giữ nguyên, tổng khoảng 330 giây. Ngưỡng 1 còn dễ gây failover nhầm.
- **C** — Phát hiện mất 10 × 30 = 300 giây, cộng TTL 120 giây = khoảng 420 giây, chậm hơn cả hiện tại.

**Đọc thêm:** [4.3-business-continuity.md — 2.2 Route 53 health checks trong kiểm thử](../D4-resilience-migration/4.3-business-continuity.md#22-route-53-health-checks-trong-kiểm-thử)

### Câu 60 — Đáp án A, C

**Domain 4 · Task 4.3 · skill 4.3.3** (health check nông, circuit breaker và graceful degradation)

**Vì sao đúng:**
- **A:** Health check sâu biến lỗi của một phụ thuộc chung thành lỗi của **mọi** instance, và Auto Scaling phản ứng bằng cách thay cả đội máy. Check chỉ xét tiến trình cục bộ vẫn phát hiện web process bị treo; phụ thuộc được theo dõi bằng alarm riêng.
- **C:** Timeout ngắn và circuit breaker ngăn request dồn lại, backoff kèm jitter tránh retry storm khi database trở lại, và dữ liệu catalog đã cache cho phép khách tiếp tục xem hàng (graceful degradation).

**Vì sao các phương án còn lại sai:**
- **B** — EC2 status check chỉ thấy lỗi phần cứng và hệ điều hành. Instance có web process bị treo vẫn được coi là khoẻ, trái yêu cầu tự thay thế.
- **D** — Mọi instance đều fail cùng một check sâu nên nhân đôi số lượng chỉ làm nhiều máy bị thay hơn, và tăng tải dồn vào database khi nó phục hồi.
- **E** — Che được đợt failover hai phút, nhưng instance bị treo phải chờ 15 phút mới bị loại, trái yêu cầu vài phút; sự cố phụ thuộc kéo dài hơn vẫn gây lại vấn đề cũ.

**Đọc thêm:** [4.3-business-continuity.md — 3.3 Mẫu thiết kế chịu lỗi](../D4-resilience-migration/4.3-business-continuity.md#33-mẫu-thiết-kế-chịu-lỗi)

### Câu 61 — Đáp án A và D

**Domain 5 · Task 5.1 · skill 5.1.2** (Config conformance pack và remediation toàn tổ chức)

**Vì sao đúng:** Organization conformance pack triển khai cùng lúc Config rule **và** remediation action xuống mọi member account, account mới tự nhận, và member account không sửa được. Rule về SSH mở được kích hoạt khi cấu hình thay đổi nên bắt được cả thay đổi từ Terraform lẫn console. Pack **không** tự tạo role cho remediation: role mà runbook assume phải có sẵn với đúng tên trong từng account, nên cần thêm service-managed StackSet có automatic deployment (gọi được từ delegated administrator).

**Vì sao các phương án còn lại sai:**
- **B** — Hook chỉ thấy thao tác đi qua CloudFormation/Cloud Control API; thay đổi bằng console hoặc Terraform thông thường gọi thẳng EC2 API thì lọt, và Hook không sửa lại rule đã tồn tại.
- **C** — Chặn được nhưng lấy mất khả năng sửa security group bằng tay khi có sự cố, trái ràng buộc; ngoài ra không sửa các rule đang mở sẵn.
- **E** — Chạy mỗi đêm nên không đạt "within minutes"; self-managed StackSet không có automatic deployment cho account mới, lại phải tự bảo trì mã Lambda.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 2.4 Drift detection và remediate](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#24-drift-detection-và-remediate)

### Câu 62 — Đáp án B

**Domain 5 · Task 5.1 · skill 5.1.3** (lấy secret lúc chạy thay vì lúc deploy)

**Vì sao đúng:** Dynamic reference chỉ giữ secret khỏi template và log của CloudFormation; khi đã resolve thì giá trị **nằm nguyên trong cấu hình của dịch vụ nhận nó** (ở đây là biến môi trường Lambda) và chỉ đổi khi tài nguyên được update. Cách đúng là truyền ARN (không nhạy cảm) và đọc secret lúc chạy. AWS Parameters and Secrets Lambda Extension cache cục bộ, mặc định 300 giây, nên vừa ít gọi API vừa nhận khoá mới trong vòng 5 phút mà không cần deploy.

**Vì sao các phương án còn lại sai:**
- **A** — `ssm-secure` chỉ dùng được cho một danh sách thuộc tính ngắn (ví dụ mật khẩu RDS, Redshift), không gồm biến môi trường của Lambda; Parameter Store cũng không có rotation tích hợp.
- **C** — Khoá vẫn nằm trong cấu hình, ai có quyền giải mã là đọc được. Update stack với template không đổi thì CloudFormation không thấy khác biệt nên không resolve lại secret.
- **D** — `NoEcho` chỉ che giá trị tham số trong CloudFormation; biến môi trường của function vẫn chứa khoá dạng plaintext, và khoá mới vẫn phải chờ một lần deploy.

**Đọc thêm:** [5.1-infrastructure-as-code.md — 3.2 Đưa secret vào CloudFormation an toàn](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#32-đưa-secret-vào-cloudformation-an-toàn)

### Câu 63 — Đáp án C

**Domain 5 · Task 5.2 · skill 5.2.1** (execution mode của CodePipeline và chia test song song)

**Vì sao đúng:** Mặc định là `SUPERSEDED`: execution mới vượt execution cũ đang chờ giữa hai stage, đúng hiện tượng auditor thấy. `QUEUED` (cần pipeline V2) xử lý từng execution theo thứ tự, không bỏ commit nào. Để rút ngắn test mà không sửa mã test, CodeBuild batch build có `build-fanout` cùng lệnh `codebuild-tests-run` chia file test ra nhiều môi trường chạy song song, vẫn xuất report.

**Vì sao các phương án còn lại sai:**
- **A** — Chia test đúng, nhưng `PARALLEL` cho các execution chạy độc lập cùng lúc: commit sau có thể deploy xong trước commit trước, mất thứ tự merge.
- **B** — Thứ tự đúng, nhưng bộ test chạy tuần tự trên một luồng nên thêm vCPU gần như không rút được 70 phút xuống dưới 20 phút.
- **D** — Khi transition bị tắt, execution đang chờ vẫn bị execution mới thay thế, nên commit vẫn bị bỏ qua; cache cục bộ chỉ giảm thời gian tải dependency, không giảm thời gian chạy test.

**Đọc thêm:** [5.2-cicd-devsecops.md — 1.3 AWS CodePipeline](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline)

### Câu 64 — Đáp án B và E

**Domain 5 · Task 5.2 · skill 5.2.2** (quét liên tục image đang chạy và tự động rebuild)

**Vì sao đúng:** Lỗ hổng được công bố **sau** khi push nên phải quét liên tục: enhanced scanning (Inspector) quét lại image khi có CVE mới liên quan, phủ cả gói hệ điều hành lẫn gói ngôn ngữ. Đặt re-scan duration theo last-in-use date thì image còn chạy trên ECS/EKS tiếp tục được theo dõi, image bỏ không thì thôi quét; finding cũng cho biết image có đang được dùng. Inspector phát finding lên EventBridge, nên một rule khởi động pipeline là đủ, không cần mã.

**Vì sao các phương án còn lại sai:**
- **A** — Basic scanning chỉ quét gói hệ điều hành nên không thấy lỗ hổng trong gói Python; quét mọi image mỗi đêm cũng không phân biệt image còn dùng hay không.
- **C** — Là cổng kiểm tra lúc build, hữu ích nhưng không nhìn lại image đã phát hành bốn tháng trước.
- **D** — Scan on push chỉ quét một lần khi đẩy lên; rule theo sự kiện push khởi động pipeline mỗi lần push, chứ không phải khi có CVE mới, và còn tạo vòng lặp rebuild.

**Đọc thêm:** [5.2-cicd-devsecops.md — 2.2 Amazon ECR image scanning](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#22-amazon-ecr-image-scanning)

### Câu 65 — Đáp án A

**Domain 5 · Task 5.2 · skill 5.2.3** (thăng cấp image qua replication có lọc)

**Vì sao đúng:** Thăng cấp nghĩa là di chuyển **đúng image đã test**, không build lại. Sao chép theo digest sang repository `release/orders` giữ nguyên nội dung; replication rule lọc theo tiền tố `release/` nên chỉ image đã qua test sang được registry production. Bản sao nằm ở eu-west-1 trong chính account production nên task khởi động được khi us-east-1 hoặc account tooling gặp sự cố. Với replication đa account, account **đích** phải cho phép bằng registry permissions policy.

**Vì sao các phương án còn lại sai:**
- **B** — Mọi build, kể cả build hỏng test, đều được chép vào registry production; tag chỉ phân biệt image chứ không ngăn chúng có mặt ở đó.
- **C** — Đúng digest, nhưng mỗi task mới phải pull từ us-east-1 trong account tooling nên phụ thuộc đúng chỗ đề yêu cầu tránh.
- **D** — Build lại từ cùng commit không bảo đảm giống từng byte (base image, dependency có thể đã đổi): cái được chạy không phải cái đã test.

**Đọc thêm:** [5.2-cicd-devsecops.md — 4.3 Artifact promotion (thăng cấp artifact)](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#43-artifact-promotion-thăng-cấp-artifact)

### Câu 66 — Đáp án D

**Domain 5 · Task 5.2 · skill 5.2.4** (đánh giá AI agent trong pipeline)

**Vì sao đúng:** Lỗi nằm ở **hành vi** (bỏ qua một tool), không phải ở câu trả lời cuối, nên phải chấm trajectory và mục tiêu của cả session. AgentCore Evaluations có evaluator dựng sẵn cho việc này: nhóm trajectory so chuỗi tool thực tế với `expectedTrajectory`, còn GoalSuccessRate chấm theo assertion ở mức session. Batch evaluation có thể tự chạy từng kịch bản trong dataset lên endpoint AgentCore Runtime rồi trả điểm tổng hợp; pipeline chỉ cần đọc điểm để chặn phát hành.

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ so câu trả lời cuối với đáp án mẫu; bản lỗi vẫn trả lời "trông đúng" nên qua được cổng này.
- **B** — Online evaluation chấm phiên thật trên production, tức là sau khi đã phát hành và khách đã bị ảnh hưởng; cũng không hỗ trợ ground truth nên không so được chuỗi tool mong đợi.
- **C** — Đo mức bám sát đoạn văn được truy xuất trong RAG; không đánh giá thứ tự gọi tool hay việc hoàn thành mục tiêu của phiên.

**Đọc thêm:** [5.2-cicd-devsecops.md — 6.4 Đặt Bedrock Evaluations trong pipeline (cổng chất lượng AI)](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#64-đặt-bedrock-evaluations-trong-pipeline-cổng-chất-lượng-ai)

### Câu 67 — Đáp án B

**Domain 5 · Task 5.3 · skill 5.3.1** (EMF và cardinality)

**Vì sao đúng:** Mỗi tổ hợp dimension là một custom metric: 12 operation × 40.000 khách có thể tạo tới 480.000 metric, đó là nguồn chi phí. Với EMF, function chỉ ghi một dòng log và CloudWatch trích metric bất đồng bộ nên không còn lời gọi `PutMetricData` trong đường xử lý. Để operation làm dimension duy nhất (12 giá trị) là đủ cho alarm; customer ID vẫn nằm trong log dưới dạng thuộc tính, cần thì truy vấn bằng Logs Insights trong 14 ngày.

**Vì sao các phương án còn lại sai:**
- **A** — Bỏ được độ trễ, nhưng customer ID vẫn là dimension nên số custom metric và hoá đơn giữ nguyên, lại thêm queue và function phải vận hành.
- **C** — Hết gọi API nhưng cardinality không đổi: EMF vẫn sinh một metric cho mỗi cặp operation và khách hàng, chi phí metric y như cũ.
- **D** — Lấy mẫu 5% bỏ mất 95% request, trong khi support cần tra **bất kỳ** request nào trong 14 ngày; trace cũng không phải nguồn metric đầy đủ cho alarm độ trễ.

**Đọc thêm:** [5.3-observability.md — 1.6 Chiến lược lấy mẫu và chi phí tín hiệu (đủ ở mức SAP)](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#16-chiến-lược-lấy-mẫu-và-chi-phí-tín-hiệu-đủ-ở-mức-sap)

### Câu 68 — Đáp án D

**Domain 5 · Task 5.3 · skill 5.3.2** (FireLens định tuyến log container trên Fargate)

**Vì sao đúng:** Chi phí nằm ở **ingestion** nên phải lọc trước khi log vào CloudWatch. FireLens thêm container Fluent Bit vào task, nhận stdout của ứng dụng (không đổi mã hay image) và định tuyến theo nội dung: ERROR vào log group lớp Standard để metric filter và alarm tiếp tục chạy, toàn bộ bản ghi qua Firehose vào S3. Task role cần quyền ghi vào các đích. FireLens hỗ trợ Fargate trên Linux.

**Vì sao các phương án còn lại sai:**
- **A** — Subscription filter chạy **sau** khi log đã được ingest, nên vẫn trả phí ingest cho cả 3 TB/ngày; giảm retention chỉ giảm phí lưu trữ.
- **B** — Fargate không cho truy cập host và không chạy daemon service, nên không có chỗ đặt agent theo từng host.
- **C** — Lớp Essentials/Infrequent Access không hỗ trợ metric filter nên mất alarm; toàn bộ 3 TB vẫn bị tính phí ingest dù đơn giá thấp hơn.

**Đọc thêm:** [5.3-observability.md — 2.3 Container Insights khác gì các công cụ gần giống](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#23-container-insights-khác-gì-các-công-cụ-gần-giống)

### Câu 69 — Đáp án A và C

**Domain 5 · Task 5.3 · skill 5.3.5** (phát hiện drift khi nhãn thật đến muộn)

**Vì sao đúng:** Có hai tín hiệu khác nhau. **Drift dữ liệu** không cần nhãn: bật data capture để lưu input và prediction vào S3, rồi job theo lịch so phân phối với baseline huấn luyện và đẩy metric lên CloudWatch, nên cảnh báo được từ sớm. **Chất lượng model** cần nhãn thật: gắn inference ID cho mỗi request để 60 ngày sau ghép được kết quả vay với prediction tương ứng rồi tính độ chính xác.

**Vì sao các phương án còn lại sai:**
- **B** — Về khái niệm là đúng việc, nhưng SageMaker Model Monitor không còn nhận khách hàng mới, mà công ty này mới bắt đầu dùng SageMaker AI trong tháng.
- **D** — Đây là metric vận hành của endpoint; model dự đoán sai vẫn trả về nhanh và không lỗi, nên các alarm này không phản ánh drift.
- **E** — Huấn luyện lại không phải là giám sát: không có cảnh báo, không đo được độ chính xác của prediction cũ, và canary chỉ rollback theo lỗi kỹ thuật.

**Đọc thêm:** [5.3-observability.md — 5.3 Amazon SageMaker AI: endpoint và drift](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#53-amazon-sagemaker-ai-endpoint-và-drift)

### Câu 70 — Đáp án A

**Domain 5 · Task 5.3 · skill 5.3.6** (RUM: cookie, source map, metric mở rộng)

**Vì sao đúng:** Lỗi xảy ra trong trình duyệt của người dùng thật nên cần RUM. RUM vẫn thu lỗi JavaScript và hiệu năng trang khi **không** bật cookie (chỉ mất phần theo dõi user/session xuyên trang). Source map trong S3 giúp đọc được stack trace đã minify; extended metric thêm dimension BrowserName để đặt alarm theo từng trình duyệt; X-Ray tracing cùng trace header nối phiên người dùng với backend; giảm tỷ lệ lấy mẫu session để giảm chi phí.

**Vì sao các phương án còn lại sai:**
- **B** — Canary là giao dịch mô phỏng trong trình duyệt do canary điều khiển, không thu dữ liệu từ phiên thật và không phủ mọi trình duyệt khách dùng.
- **C** — Bật cookie là vi phạm chính sách; metric mặc định không tách theo trình duyệt; lấy mẫu 100% trái yêu cầu giới hạn chi phí.
- **D** — Log CloudFront chỉ thấy request và mã phản hồi HTTP; lỗi JavaScript phía client không tạo phản hồi lỗi (đề nói metric máy chủ bình thường).

**Đọc thêm:** [5.3-observability.md — 6.2 RUM và Internet Monitor](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#62-rum-và-internet-monitor)

### Câu 71 — Đáp án C

**Domain 5 · Task 5.3 · skill 5.3.7** (cửa sổ loại trừ của SLO)

**Vì sao đúng:** Application Signals cho phép gắn **time window exclusion** vào SLO, một lần hoặc lặp lại bằng biểu thức cron, kèm trường lý do. Với SLO request-based, mọi request tốt lẫn xấu trong cửa sổ đều bị bỏ ra ngoài phép tính, nên attainment và error budget chỉ phản ánh sự cố ngoài kế hoạch. Goal và ngưỡng burn rate giữ nguyên nên lỗi ở thời điểm khác vẫn tính như cũ. Cửa sổ chỉ áp dụng cho thời gian tương lai, đúng với "from now on".

**Vì sao các phương án còn lại sai:**
- **A** — Chỉ tắt thông báo; lỗi trong giờ bảo trì vẫn trừ vào error budget, và burn rate với look-back dài vẫn cao sau 03:00 khi alarm được bật lại.
- **B** — Nới goal làm sự cố thật ngoài giờ bảo trì cũng được "tha", trái yêu cầu giữ nguyên cách tính.
- **D** — Hai giờ mỗi tuần vẫn là các period hỏng và vẫn tiêu ngân sách (khoảng 8 giờ trên 672 giờ, vượt xa mức 0,05%); ngoài ra còn đổi cách tính của mọi sự cố khác.

**Đọc thêm:** [5.3-observability.md — 7.2 SLO trong CloudWatch Application Signals](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals)

### Câu 72 — Đáp án D

**Domain 5 · Task 5.4 · skill 5.4.1** (Capacity Reservation đặt trước cho sự kiện)

**Vì sao đúng:** Quota chỉ là quyền được chạy, không phải bảo đảm có máy; lỗi insufficient capacity chỉ giải quyết được bằng đặt chỗ trong từng AZ. **Future-dated Capacity Reservation** đặt trước từ 5 đến 120 ngày, cam kết tối thiểu 14 ngày với họ M, và chỉ tính tiền khi reservation chuyển sang active. Sau khi được chấp thuận, trạng thái là scheduled nên biết trước sự kiện có đủ máy hay không. Loại này chỉ có tiêu chí khớp **targeted**, nên launch template phải nhắm tới; hai AZ là hai reservation nên gom vào một resource group.

**Vì sao các phương án còn lại sai:**
- **A** — Zonal RI có giữ capacity nhưng cam kết ít nhất một năm cho nhu cầu ba tuần; bán lại phụ thuộc người mua nên không chắc thu hồi được chi phí.
- **B** — Bảo đảm được capacity nhưng tính tiền ngay khi active, tức là trả cho 300 máy không dùng suốt mười tuần.
- **C** — Savings Plan chỉ giảm giá, không giữ capacity, lại cam kết ít nhất một năm; chạy sớm một ngày vẫn có thể gặp đúng lỗi insufficient capacity như lần trước.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 1.4 Service Quotas và lập kế hoạch năng lực](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực)

### Câu 73 — Đáp án B

**Domain 5 · Task 5.4 · skill 5.4.2** (Distributed Map với ngưỡng lỗi và backoff)

**Vì sao đúng:** Distributed Map có sẵn đủ rào chắn đề cần: đọc trực tiếp danh sách object trong S3, `MaxConcurrency` bảo vệ API, `ToleratedFailurePercentage` tự dừng Map Run khi vượt 2%, `Retry` với `BackoffRate` và `JitterStrategy: FULL` cho lỗi throttling. Khi Map Run thất bại, **redrive** chỉ chạy lại các child workflow chưa thành công.

**Vì sao các phương án còn lại sai:**
- **A** — S3 Batch Operations có ngưỡng dừng cố định (trên 50% lỗi sau ít nhất 1.000 tác vụ), không đặt được 2%; chạy lại phần lỗi phải tự dựng manifest mới từ báo cáo.
- **C** — Giới hạn concurrency tốt, nhưng không có khái niệm "tỷ lệ lỗi của cả đợt" để tự dừng; muốn có backoff kèm jitter và ngưỡng 2% phải tự viết mã.
- **D** — Inline Map tối đa khoảng 40 lượt đồng thời, lịch sử một execution giới hạn 25.000 sự kiện, và danh sách 2,5 triệu key vượt giới hạn payload.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 2.5 Rào chắn riêng cho remediation tự động](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#25-rào-chắn-riêng-cho-remediation-tự-động)

### Câu 74 — Đáp án C

**Domain 5 · Task 5.4 · skill 5.4.3** (scheduled scaling nâng sàn kết hợp target tracking)

**Vì sao đúng:** Giờ mở bán biết chính xác nên nâng **sàn** (minimum) lên 90 trước giờ G để task kịp sẵn sàng. Target tracking vẫn hoạt động trong khoảng min–max, nên max phải đủ cho trường hợp vượt kế hoạch 50% (khoảng 135 task); max cũ là 60 còn không cho phép đạt 90. Scheduled action thứ hai trả min/max về như cũ, sau đó target tracking tự scale in, nên giữa các đợt không trả tiền thừa.

**Vì sao các phương án còn lại sai:**
- **A** — Min bằng max khoá cứng 90 task: target tracking không còn khoảng để tăng khi nhu cầu vượt kế hoạch 50%.
- **B** — Predictive scaling học từ chu kỳ lặp trong dữ liệu lịch sử; các đợt mở bán thất thường nên dự báo không biết trước thời điểm.
- **D** — Vẫn là phản ứng sau khi CPU đã tăng: cộng thời gian đánh giá alarm và bốn phút khởi động thì trễ hơn nhiều so với mức tăng trong hai phút.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 3.6 Application Auto Scaling (ngoài EC2)](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#36-application-auto-scaling-ngoài-ec2)

### Câu 75 — Đáp án C và E

**Domain 5 · Task 5.4 · skill 5.4.5** (runbook uỷ quyền và Change Calendar)

**Vì sao đúng:** Khi runbook khai báo **assume role**, Automation thực hiện các bước bằng quyền của role đó, nên operator chỉ cần quyền khởi chạy đúng runbook này (kèm `iam:PassRole` giới hạn cho đúng role đó), không cần quyền RDS/EC2; lịch sử execution ghi lại từng bước. **Change Calendar** loại open-by-default chuyển sang `CLOSED` trong các event, nhập được file .ics từ Google Calendar; bước đầu dùng `aws:assertAwsResourceProperty` gọi `GetCalendarState` sẽ dừng runbook khi đang đóng băng. Thêm cửa sổ mới chỉ là cập nhật dữ liệu lịch.

**Vì sao các phương án còn lại sai:**
- **A** — Không có assume role thì runbook chạy bằng quyền của người khởi chạy, buộc phải cấp quyền RDS/EC2 cho operator, đúng điều đề cấm.
- **B** — Chặn được theo thời gian, nhưng mỗi cửa sổ đóng băng mới lại phải sửa IAM policy, trái ràng buộc.
- **D** — Association dùng để duy trì trạng thái theo lịch, không phải thủ tục chạy khi có sự cố; failover sẽ tự chạy dù không cần, và lịch không gắn với cửa sổ đóng băng.

**Đọc thêm:** [5.4-tu-dong-hoa-van-hanh.md — 5.1 Systems Manager Automation (đã kiểm tra docs)](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs)
