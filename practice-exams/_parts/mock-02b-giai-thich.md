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
- **A** — Savings Plan chỉ giảm đơn giá giờ, vẫn trả 24/7 cho instance GPU nên tiền lúc rảnh còn nguyên; kém hơn việc đưa số instance về 0.
- **B** — Serverless Inference giới hạn payload khoảng 4 MB và timeout 60 giây và không có GPU, không hợp tài liệu 80–300 MB xử lý nhiều phút.
- **D** — Batch Transform chạy theo job (không giữ endpoint) nhưng chờ gom theo giờ khiến một số kết quả trễ hơn 60 phút, vi phạm yêu cầu 10 phút.

**Đọc thêm:** [3.1-mo-hinh-gia.md — 4.3 SageMaker AI](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#43-sagemaker-ai)

### Câu 41 — Đáp án A

**Domain 3 · Task 3.2 (chi phí truyền dữ liệu và mạng) · skill 3.2.2**

**Vì sao đúng:** Chi phí inter-AZ ($0,01/GB mỗi chiều) chủ yếu đến từ consumer đọc từ leader ở AZ khác và pod gọi pod ở AZ khác. Follower fetching (KIP-392, `client.rack` + `RackAwareReplicaSelector`) cho consumer đọc từ replica cùng AZ; topology-aware routing/`PreferClose` ưu tiên endpoint cùng AZ. Cả hai giữ nguyên triển khai đa AZ (vẫn chịu mất một AZ) và ngữ nghĩa ordering theo partition.

**Vì sao các phương án còn lại sai:**
- **B** — Dồn compute vào một AZ phá yêu cầu chịu mất một AZ, và consumer vẫn đọc từ leader nằm ở AZ khác nên không hết phí inter-AZ.
- **C** — PrivateLink không miễn phí inter-AZ: tính thêm phí giờ theo AZ và $0,01/GB xử lý, nên thường làm đắt hơn mà không đổi đường đi dữ liệu giữa các broker và consumer.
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

**Vì sao đúng:** Unblended cost phản ánh tiền ở thời điểm thanh toán nên khoản trả trước dồn vào account mua. Amortized cost phân bổ phí SP/RI đều theo giờ trong kỳ hạn và gắn lợi ích cho account dùng; CUR 2.0 (Data Exports) từ management account + Athena cho truy vấn SQL theo account và cost category. Dùng net amortized nếu có giảm giá riêng.

**Vì sao các phương án còn lại sai:**
- **B** — Unblended vẫn dồn phí trả trước vào tháng mua; tự phân bổ bằng bảng tính là thủ công, dễ sai và không truy vấn SQL được.
- **C** — Blended cost tính giá trung bình cho RI/On-Demand giữa các account, không trải đều phí Savings Plans theo kỳ hạn và không phải khuyến nghị cho chargeback.
- **D** — Tắt sharing khiến các BU không được hưởng lợi từ plan mua ở management account (plan chỉ giảm usage của account mua) nên làm tăng chi phí, không giải quyết cách báo cáo.

**Đọc thêm:** [3.3-phan-bo-chi-phi.md — 2.1 Chọn công cụ](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ)

### Câu 45 — Đáp án C

**Domain 3 · Task 3.3 (phân bổ chi phí) · skill 3.3.4**

**Vì sao đúng:** Instance dùng chung bởi nhiều team nên tag EC2 không chia được. Split cost allocation data cho ECS tính chi phí khấu hao instance cho từng task theo CPU/bộ nhớ tiêu thụ và đưa vào Cost Explorer/CUR (cần bật ở Cost Management preferences và CUR có split data + resource ID); tag của service/task (hoặc tag do ECS quản lý) được kích hoạt làm cost allocation tag để gom theo team.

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
- **A** — Xoá sau 60 ngày vi phạm điều kiện 90 ngày tối thiểu trong cold (60 < 7 + 90) và không giữ được điểm tháng trong 13 tháng.
- **B** — Continuous backup (PITR) không áp dụng cho EBS và tối đa chỉ 35 ngày, không đáp ứng yêu cầu 13 tháng.
- **C** — Vẫn giữ mọi điểm hằng ngày tới 400 ngày (cold chuyển snapshot thành full snapshot) nên tốn hơn nhiều so với chỉ giữ 13 điểm tháng.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

### Câu 49 — Đáp án A và B

**Domain 3 · Task 3.4 (chi phí lưu trữ và database) · skill 3.4.4**

**Vì sao đúng:** (A) Backup policy của Organizations gắn theo OU cho phép retention khác nhau: giảm 70 account non-prod từ 365 xuống 14 ngày. (B) Copy action có lifecycle riêng, nên bản sao ở Region 2 chỉ giữ 7 ngày thay vì kế thừa 365 ngày: giảm mạnh dung lượng lưu cross-Region.

**Vì sao các phương án còn lại sai:**
- **C** — RDS và Aurora (cluster) không hỗ trợ cold storage trong AWS Backup (cold chỉ cho EBS, EFS, DynamoDB có tính năng nâng cao, v.v.).
- **D** — Continuous backup giữ tối đa 35 ngày nên không thay được retention dài, và có chi phí riêng; không áp dụng cho EFS/EBS theo cách này.
- **E** — Logically air-gapped vault là tính năng bảo mật/cách ly, không phải cách giảm giá lưu trữ mỗi GB.

**Đọc thêm:** [3.4-chi-phi-luu-tru-database.md — 4.1 AWS Backup](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup)

### Câu 50 — Đáp án A

**Domain 4 · Task 4.1 (chiến lược migration) · skill 4.1.2**

**Vì sao đúng:** Yêu cầu gồm nhiều lớp: nhóm ứng dụng/wave, dịch cấu hình NSX sang VPC và rehost sang EC2 bản địa. AWS Transform for VMware (agentic) làm discovery, planning, chuyển đổi network và điều phối rehost dùng MGN (replication, test, cutover). Đây là cách ít việc thủ công nhất cho 900 VM.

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

**Vì sao đúng:** Region switch cho phép thiết kế plan (workflow → step → execution block, tuần tự/song song), kích hoạt thủ công hoặc bằng CloudWatch alarm, đa tài khoản, active/passive cho cả failover lẫn failback, plan chạy qua data plane ở mỗi Region nên không phụ thuộc Region đang lỗi, có dashboard và báo cáo thực thi.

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

**Vì sao đúng:** Health checker của Route 53 nằm trên internet nên không kiểm tra được IP riêng. Dùng health check loại CloudWatch alarm (theo dõi `UnHealthyHostCount`/`HealthyHostCount` của NLB) gắn vào bản ghi primary: khi alarm ALARM, bản ghi primary unhealthy và Route 53 trả secondary — vẫn dựa vào data plane.

**Vì sao các phương án còn lại sai:**
- **A** — Mở security group không giúp: health checker không có đường mạng tới địa chỉ IP riêng trong VPC.
- **B** — Weighted record không dựa trên health check nên không tự loại endpoint lỗi, và TTL 0 không phát hiện sự cố.
- **D** — Calculated health check chỉ gộp kết quả; các check thành phần vẫn cùng không tới được IP riêng nên luôn unhealthy.

**Đọc thêm:** [4.2-disaster-recovery.md — 4.2 Route 53: health check và failover](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover)

### Câu 58 — Đáp án B

**Domain 4 · Task 4.3 (business continuity) · skill 4.3.4**

**Vì sao đúng:** EBS snapshot lock chế độ compliance: sau cooling-off (1–72 giờ) không thể mở khoá, đổi mode hay giảm thời gian — chỉ tăng; snapshot vẫn dùng bình thường (tạo volume, copy). Đáp ứng 'không ai kể cả root', áp được lúc tạo bằng pipeline.

**Vì sao các phương án còn lại sai:**
- **A** — Recycle Bin chỉ cho khôi phục snapshot đã bị xoá, không ngăn xoá; người có quyền vẫn xoá vĩnh viễn được trong Recycle Bin, khoá rule chỉ chống sửa rule.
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
