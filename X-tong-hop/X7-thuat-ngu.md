# 📖 X7 — Thuật ngữ và viết tắt (SAP-C03)

> Bảng tra 241 thuật ngữ, viết tắt và tên cũ/mới dùng trong bộ tài liệu, xếp theo thứ tự chữ cái. Giải thích ngắn bám theo các file task; cột cuối trỏ tới mục có phần giải thích đầy đủ. Tên dịch vụ giữ tiếng Anh theo STYLE.

## 📋 Mục lục

[A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [K](#k) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [Q](#q) · [R](#r) · [S](#s) · [T](#t) · [V](#v) · [W](#w) · [X](#x) · [Z](#z) · [Tên cũ → tên mới](#tên-cũ--tên-mới)


## A

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **A2A** | Agent2Agent protocol | Giao thức để các AI agent gọi nhau; AgentCore Runtime hỗ trợ chạy như A2A server. | [1.2 §2.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) |
| **ABAC** | Attribute-Based Access Control | Phân quyền theo thuộc tính (tag của principal và tài nguyên) thay vì liệt kê từng tài nguyên; dùng session tag, `aws:PrincipalTag`, `aws:ResourceTag`. | [2.1 §3.6](../D2-bao-mat-governance/2.1-identity-federation.md#36-abac-với-session-tag) |
| **Access Analyzer** | IAM Access Analyzer | Tìm truy cập bên ngoài/nội bộ bằng automated reasoning, kiểm tra policy trước khi triển khai; chạy theo từng Region. | [2.1 §4.4](../D2-bao-mat-governance/2.1-identity-federation.md#44-iam-access-analyzer--kiểm-chứng-truy-cập-bên-ngoàinội-bộkhông-dùng) |
| **ACM** | AWS Certificate Manager | Cấp và gia hạn chứng chỉ TLS công khai; cert gắn với ALB/CloudFront/API Gateway không xuất được private key (trừ loại exportable). | [2.2 §2.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) |
| **ADOT** | AWS Distro for OpenTelemetry | Bản phân phối OpenTelemetry do AWS hỗ trợ, thu metric/trace/log và gửi tới X-Ray, CloudWatch, Prometheus. | [5.3 §1.4](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#14-adot-và-các-lựa-chọn-collector) |
| **AFT** | Account Factory for Terraform | Pipeline cấp account trong Control Tower bằng Terraform và GitOps. | [2.3 §2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#23-account-factory-account-factory-customization-aft-cfct) |
| **AgentCore** | Amazon Bedrock AgentCore | Nền tảng host và vận hành AI agent: Runtime (microVM/session), Gateway, Identity, Memory, Observability; dùng độc lập từng thành phần được. | [1.2 §2.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) |
| **ALB** | Application Load Balancer | Cân bằng tải L7 (HTTP/HTTPS/gRPC/WebSocket), định tuyến theo host/path/header, xác thực OIDC/Cognito, mTLS. | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| **Amazon Data Firehose** | (trước đây Kinesis Data Firehose) | Dịch vụ phân phối stream tới S3/Redshift/OpenSearch/HTTP; tên cũ Kinesis Data Firehose vẫn xuất hiện trong tài liệu và đề cũ. | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| **Amortized cost** | Amortized cost | Cách tính chi phí rải đều phần trả trước của RI/SP để phân bổ cho đơn vị sử dụng. | [3.3 §4.4](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#44-bài-toán-đặc-biệt) |
| **API Gateway** | Amazon API Gateway | Mặt tiền REST/HTTP/WebSocket: throttling 10.000 RPS mỗi account, usage plan, authorizer; REST timeout tích hợp mặc định 29 giây. | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| **Application Migration Service (MGN)** | AWS Application Migration Service → AWS Transform MGN | Tên cũ của AWS Transform MGN (tiền thân CloudEndure Migration); đề C03 dùng tên mới. | [4.1 §2.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#21-aws-transform-mgn-là-gì) |
| **Application Signals** | CloudWatch Application Signals | Giám sát ứng dụng theo dịch vụ/operation, tạo SLI/SLO và burn rate alarm từ telemetry OpenTelemetry. | [5.3 §1.5](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#15-cloudwatch-application-signals-và-transaction-search) |
| **AppSync Events** | AWS AppSync Events | Pub/sub WebSocket managed cho phát tin tới nhiều subscriber không cần quản lý kết nối. | [1.1 §12.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#122-aws-appsync-events-pubsub-websocket-managed) |
| **ARC** | Amazon Application Recovery Controller | Điều khiển failover đa Region/AZ: routing control, zonal shift, Region switch; readiness check đóng cho khách mới từ 30/04/2026. | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| **Artifact (AWS Artifact)** | AWS Artifact | Cổng tải báo cáo compliance của AWS (SOC, ISO, PCI) và ký thỏa thuận như BAA; là bằng chứng phía AWS trong mô hình trách nhiệm chung. | [2.4 §5.2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact) |
| **Artifact promotion** | Artifact promotion | Build một lần, thăng cấp cùng một artifact bất biến (theo digest) qua dev/test/prod. | [5.2 §4.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#43-artifact-promotion-thăng-cấp-artifact) |
| **Athena** | Amazon Athena | Truy vấn SQL/Spark serverless trên S3, tính theo dữ liệu quét; dùng Glue Data Catalog. | [1.5 §2.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#23-batch-và-xử-lý-lớn) |
| **Audit Manager** | AWS Audit Manager | Thu thập bằng chứng tự động theo framework kiểm toán; không nhận khách mới từ 30/4/2026 (khách hiện hữu vẫn dùng). Khác với AWS Backup Audit Manager. | [2.4 §5.3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#53-phía-khách-hàng-thu-thập-tự-động-hoá-và-báo-cáo) |
| **Aurora DSQL** | Amazon Aurora DSQL | CSDL quan hệ phân tán tương thích PostgreSQL, serverless, active-active đa Region với nhất quán mạnh. | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| **Aurora Global Database** | Amazon Aurora Global Database | Một primary Region cộng tối đa 10 secondary Region, replication tầng storage; có switchover (RPO 0) và failover (RPO > 0). | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| **Aurora Serverless v2** | Amazon Aurora Serverless v2 | Co giãn theo ACU (bước 0,5), có thể auto-pause xuống 0 ACU. | [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) |
| **Auto Scaling group (ASG)** | EC2 Auto Scaling group | Nhóm EC2 tự co giãn và tự thay instance lỗi; có target tracking, step, scheduled, predictive. | [5.4 §3.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg) |
| **AWS Budgets** | AWS Budgets | Ngân sách và cảnh báo chi phí/usage; AI cost budget có thể chặn Bedrock khi chạm trần. | [3.3 §5.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets) |
| **AWS Signer** | AWS Signer (code signing) | Ký gói Lambda .zip và dùng code signing configuration để chỉ deploy code đã ký. | [5.2 §2.4](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#24-ký-artifact-codeimage-signing) |

## B

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Backoff + jitter** | Exponential backoff with jitter | Giãn dần khoảng retry và thêm ngẫu nhiên để tránh "thundering herd" khi dịch vụ phụ thuộc đang lỗi. | [5.4 §2.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#21-retry-với-exponential-backoff-và-jitter) |
| **Backup policy** | AWS Organizations backup policy | Policy gắn vào root/OU/account để mỗi account nhận một backup plan đồng nhất, gộp theo cùng tên plan. | [4.3 §1.2](../D4-resilience-migration/4.3-business-continuity.md#12-quản-trị-tập-trung-trong-aws-organizations) |
| **Bedrock Agents Classic** | Amazon Bedrock Agents (nay là Agents Classic) | Bản agent cấu hình sẵn của Bedrock; AgentCore là nền tảng mới linh hoạt hơn. | [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) |
| **Bedrock Evaluations** | Amazon Bedrock Evaluations | Đánh giá chất lượng/an toàn của model hoặc RAG (tự động, LLM-as-judge, con người), đặt làm cổng chất lượng trong pipeline. | [5.2 §6.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#61-các-loại-đánh-giá) |
| **Bedrock Guardrails** | Amazon Bedrock Guardrails | Lọc input/output (denied topic, nội dung độc hại, PII, contextual grounding) và áp bằng ApplyGuardrail. | [2.5 §1.1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#11-các-lớp-bảo-vệ-của-amazon-bedrock-guardrails) |
| **BGP** | Border Gateway Protocol | Giao thức định tuyến động trên VIF và VPN; quyết định failover và ưu tiên đường. | [1.3 §1.7](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#17-định-tuyến-bgp-và-failover) |
| **Blast radius** | Blast radius | Phạm vi ảnh hưởng khi một thành phần lỗi; giảm bằng cell, nhiều account/Region, rollout từng bước. | [4.3 §3.4](../D4-resilience-migration/4.3-business-continuity.md#34-failure-domain-và-blast-radius) |
| **Blue/green** | Blue/green deployment | Dựng môi trường mới song song rồi chuyển traffic; rollback nhanh nhất nhưng tốn gấp đôi tài nguyên khi chuyển. | [5.2 §5.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược) |
| **Bridge (mô hình multi-tenant)** | Bridge model | Kết hợp silo cho thành phần nhạy cảm và pool cho phần còn lại. | [1.1 §13.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#131-mô-hình-triển-khai-silo-pool-bridge) |
| **Bulkhead** | Bulkhead pattern | Vách ngăn cô lập tài nguyên (pool, queue, concurrency riêng) để lỗi một phần không lan ra toàn hệ thống. | [5.4 §2.3](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#23-bulkhead-vách-ngăn) |

## C

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Canary (deployment)** | Canary deployment | Chuyển một phần nhỏ traffic (ví dụ 10%) sang bản mới, quan sát rồi chuyển tiếp. | [5.2 §5.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#51-bảng-so-sánh-các-chiến-lược) |
| **Canary (Synthetics)** | CloudWatch Synthetics canary | Script chạy theo lịch mô phỏng người dùng để phát hiện lỗi chủ động. | [5.3 §6.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#61-canary-chi-tiết-cần-nhớ) |
| **Capacity Blocks / ODCR** | EC2 Capacity Blocks for ML / On-Demand Capacity Reservations | Đặt chỗ công suất (GPU theo khoảng thời gian, hoặc capacity theo AZ) mà không nhất thiết cam kết giá. | [3.1 §1.4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#14-capacity-based-odcr-capacity-blocks-và-provisioned-capacity) |
| **CDK** | AWS Cloud Development Kit | Viết hạ tầng bằng ngôn ngữ lập trình; tạo template CloudFormation để triển khai. | [5.1 §1.3](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#13-aws-cdk) |
| **cdk-nag** | cdk-nag | Thư viện CDK Aspects kiểm tra best practice/compliance ngay lúc synth. | [5.1 §2.2](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#22-cdk-aspects-và-cdk-nag) |
| **Cell-based architecture** | Cell-based architecture | Chia hệ thống thành các cell độc lập mỗi cell phục vụ một nhóm khách hàng để giới hạn blast radius. | [4.2 §6.2](../D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình) |
| **Change set** | CloudFormation change set | Bản xem trước thay đổi trước khi thực thi cập nhật stack. | [5.1 §1.2](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional) |
| **Chargeback / Showback** | Chargeback / Showback | Chargeback tính tiền nội bộ cho từng đơn vị; showback chỉ hiển thị chi phí để nâng nhận thức. | [3.3 §4](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#4-chargeback-và-showback-cost-categories-split-cost-allocation-và-chi-phí-bedrock) |
| **Circuit breaker** | Circuit breaker | Ngắt gọi tới dịch vụ phụ thuộc đang lỗi để tránh dồn tải; ECS/CodeDeploy có circuit breaker khi deploy. | [5.4 §2.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#22-circuit-breaker) |
| **Clean Rooms** | AWS Clean Rooms | Phân tích chung dữ liệu của nhiều bên mà không lộ dữ liệu thô. | [1.5 §7.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#75-aws-clean-rooms) |
| **Cloud WAN** | AWS Cloud WAN | Mạng WAN toàn cầu managed, chia segment bằng core network policy. | [1.4 §1.5](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#15-aws-cloud-wan) |
| **CloudFormation Guard** | AWS CloudFormation Guard | Ngôn ngữ policy-as-code (DSL) kiểm tra template trước khi triển khai. | [5.1 §2.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#21-cloudformation-guard) |
| **CloudFront Functions** | CloudFront Functions | Hàm JavaScript nhẹ ở edge (10 KB, 2 MB, không body, 1 network call tuỳ chọn) cho viết lại URL, header, cache key. | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| **CloudHSM** | AWS CloudHSM | HSM single-tenant do khách hàng quản lý user/khoá, dùng PKCS#11, CNG, JCE; làm custom key store cho KMS. | [2.2 §3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) |
| **CloudTrail Lake** | AWS CloudTrail Lake | Kho sự kiện bất biến truy vấn bằng SQL; không nhận khách hàng mới từ 31/05/2026. | [2.3 §3.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake) |
| **CodeBuild / CodeDeploy** | AWS CodeBuild / AWS CodeDeploy | Build/test serverless; deploy EC2, ECS, Lambda với canary, linear, blue/green và rollback. | [5.2 §1.5](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#15-aws-codedeploy-tổng-quan-chi-tiết-rollback-ở-5) |
| **CodeConnections** | AWS CodeConnections (trước đây CodeStar Connections) | Kết nối pipeline tới GitHub/GitLab mà không dùng thông tin cá nhân. | [5.2 §1.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline) |
| **Cognito (user pool / identity pool)** | Amazon Cognito user pool / identity pool | User pool là thư mục và token đăng nhập; identity pool đổi token lấy thông tin AWS tạm. | [2.1 §2.1](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) |
| **Cold start** | Cold start | Độ trễ khởi tạo execution environment lần đầu của Lambda; giảm bằng provisioned concurrency hoặc SnapStart. | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| **Compute Optimizer** | AWS Compute Optimizer | Khuyến nghị rightsizing dựa trên số liệu 14 ngày (93 ngày nếu bật enhanced metrics). | [3.1 §3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#31-aws-compute-optimizer) |
| **Conformance pack** | AWS Config conformance pack | Gói rule và remediation (YAML) triển khai theo account hoặc toàn organization. | [2.3 §6.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) |
| **Confused deputy** | Confused deputy problem | Dịch vụ bị lợi dụng để hành động thay kẻ khác; giảm bằng External ID, `aws:SourceArn`/`aws:SourceAccount`. | [2.1 §3.3](../D2-bao-mat-governance/2.1-identity-federation.md#33-external-id-và-confused-deputy) |
| **Container Insights** | CloudWatch Container Insights | Metric/log mức cluster-node-pod-task cho ECS/EKS; có biến thể OTel. | [5.3 §2.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#21-container-insights-nó-là-gì) |
| **Control Catalog** | AWS Control Tower Control Catalog (trước đây Controls Library) | Danh mục control có metadata domain/objective và ánh xạ khung tuân thủ. | [2.3 §2.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails) |
| **Control Tower** | AWS Control Tower | Dựng và quản trị landing zone nhiều account bằng control, Account Factory và dashboard. | [2.3 §2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#2-aws-control-tower-landing-zone-controls-account-factory-aft) |
| **Cost Anomaly Detection** | AWS Cost Anomaly Detection | Phát hiện chi tiêu bất thường bằng ML, trễ tới 24 giờ. | [3.3 §5.2](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#52-aws-cost-anomaly-detection) |
| **Cost Categories** | AWS Cost Categories | Gom chi phí theo quy tắc (account, tag, service, Region) thành nhóm nghiệp vụ. | [3.3 §4.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#41-cost-categories) |
| **CRIS** | Cross-Region inference (inference profile) | Bedrock định tuyến request giữa các Region để tăng thông lượng; geographic giữ trong khu vực pháp lý, global tối ưu chi phí. | [1.2 §1.4](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#14-cross-region-inference-inference-profile) |
| **CRR / SRR** | Cross-Region / Same-Region Replication | Sao chép object S3 sang bucket khác Region hoặc cùng Region; cần Versioning. | [3.2 §3.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#31-s3-cross-region-replication-crr) |
| **CUR / Data Exports** | Cost and Usage Report (CUR 2.0) / Data Exports | Xuất dữ liệu chi phí chi tiết ra S3 để phân tích bằng Athena; hỗ trợ định dạng FOCUS. | [3.3 §2](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#2-báo-cáo-và-phân-tích-chi-phí-cost-explorer-data-exports-cur-20) |

## D

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Data mesh** | Data mesh | Mô hình dữ liệu phân quyền theo miền: mỗi domain sở hữu data product; catalog và governance tập trung. | [1.5 §7.6](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#76-mẫu-data-mesh-nhiều-tài-khoản) |
| **Data perimeter** | Data perimeter | Ranh giới bảo mật dữ liệu: identity, resource, network đáng tin; thực thi bằng SCP, RCP, VPC endpoint policy. | [2.1 §4.1](../D2-bao-mat-governance/2.1-identity-federation.md#41-khái-niệm) |
| **Data residency** | Data residency | Yêu cầu dữ liệu lưu/xử lý trong vùng địa lý nhất định; thực thi bằng Region deny, kiểm soát replication. | [2.4 §4](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#4-data-residency-và-region-deny) |
| **Data sovereignty** | Data sovereignty | Dữ liệu chịu luật của quốc gia nơi lưu và quyền kiểm soát của chủ thể; rộng hơn residency. | [2.4 §2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#2-chủ-quyền-dữ-liệu-data-sovereignty) |
| **DataSync** | AWS DataSync | Dịch vụ truyền dữ liệu file/object có kiểm tra toàn vẹn, throttling, incremental. | [1.3 §2.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#22-datasync-cần-nhớ) |
| **DAX** | DynamoDB Accelerator | Cache in-memory cho DynamoDB (item cache và query cache, TTL mặc định 5 phút, tối đa 11 node). | [1.5 §6.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#64-dax-dynamodb-accelerator) |
| **Declarative policy** | Organizations declarative policy | Policy cấu hình cơ bản dịch vụ (ví dụ chặn public AMI) áp ở mức organization. | [2.3 §5.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#51-các-loại-policy-của-organizations-theo-docs) |
| **Delegated administrator** | Delegated administrator | Account thành viên được ủy quyền quản trị một dịch vụ cho cả organization để management account ít dùng. | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| **DLM** | Amazon Data Lifecycle Manager | Tự động tạo, giữ và xoá snapshot/AMI EBS theo tag, miễn phí. | [3.4 §4.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#42-amazon-data-lifecycle-manager-dlm) |
| **DLQ** | Dead-letter queue | Hàng đợi chứa message xử lý thất bại sau số lần thử tối đa. | [5.4 §4.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#41-các-tầng-phục-hồi) |
| **DMS** | AWS Database Migration Service | Di chuyển CSDL với full load và CDC; đi cùng Schema Conversion khi khác engine. | [4.1 §3.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc) |
| **DNS64 / NAT64** | DNS64 / NAT64 | Cho workload chỉ IPv6 gọi đích IPv4: Resolver tổng hợp AAAA (prefix 64:ff9b::/96) và NAT gateway dịch địa chỉ. | [1.4 §4.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#43-thành-phần-kỹ-thuật) |
| **Drift** | Configuration drift | Tài nguyên thực tế lệch so với template/IaC; phát hiện bằng drift detection, sửa bằng drift-aware change set. | [5.1 §2.4](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#24-drift-detection-và-remediate) |
| **DRS** | AWS Elastic Disaster Recovery | Sao chép liên tục server về AWS (TCP 1500/443), RPO giây, RTO phút, chỉ trả compute khi drill/recovery. | [4.2 §2](../D4-resilience-migration/4.2-disaster-recovery.md#2-elastic-disaster-recovery-sao-chép-liên-tục-skill-422) |
| **Durable functions** | Lambda durable functions | Hàm Lambda chạy dài tới 366 ngày bằng checkpoint/replay, cho workflow dạng code. | [1.1 §4.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#43-lambda-durable-functions-mới) |
| **DX** | AWS Direct Connect | Đường truyền riêng từ on-prem tới AWS (1/10/100/400 Gbps), dùng VIF private/public/transit. | [1.3 §1.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm) |
| **DXGW** | Direct Connect gateway | Cổng toàn cầu nối VIF với VGW hoặc TGW ở nhiều Region. | [1.3 §1.4](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#14-direct-connect-gateway-transit-gateway-và-cloud-wan) |

## E

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **ECMP** | Equal-Cost Multi-Path | Cân bằng tải nhiều tunnel VPN trên TGW để vượt trần 1,25 Gbps/tunnel (một flow vẫn một tunnel). | [1.3 §1.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#15-site-to-site-vpn) |
| **ECR** | Amazon Elastic Container Registry | Registry image container: scanning, lifecycle policy, replication, pull-through cache, managed signing. | [1.1 §8](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#8-quản-lý-container-image-với-ecr) |
| **EFO** | Enhanced fan-out (Kinesis) | Mỗi consumer Kinesis có băng thông đọc riêng 2 MB/s/shard qua HTTP/2. | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| **EFS** | Amazon Elastic File System | NFS managed đa AZ cho Linux; throughput mode Elastic/Provisioned/Bursting. | [1.5 §5.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#54-efs) |
| **EKS Anywhere / ECS Anywhere** | Amazon EKS Anywhere / Amazon ECS Anywhere | Chạy EKS/ECS trên hạ tầng của khách (EKS Anywhere hỗ trợ air-gapped; ECS Anywhere cần liên lạc tới Region). | [1.3 §5.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#53-container-ở-hybrid-eks-anywhere-eks-hybrid-nodes-ecs-anywhere) |
| **EKS Auto Mode** | Amazon EKS Auto Mode | AWS quản lý cả data plane (compute dùng Karpenter, networking, storage); node tối đa 21 ngày. | [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) |
| **EKS Pod Identity** | Amazon EKS Pod Identity | Gán IAM role cho pod bằng association, không cần OIDC provider (khác IRSA); chỉ EKS EC2 Linux. | [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) |
| **ElastiCache (Valkey/Redis)** | Amazon ElastiCache | Cache in-memory managed; Valkey/Redis OSS và Memcached. | [1.5 §6.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#62-elasticache) |
| **Envelope encryption** | Envelope encryption | Mã hoá dữ liệu bằng data key, rồi mã hoá data key bằng khoá KMS. | [2.2 §1.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#12-envelope-encryption--cơ-chế-cốt-lõi) |
| **Error budget** | Error budget | Phần "được phép lỗi" = 100% trừ SLO; dùng để quyết định tốc độ release. | [5.3 §7.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#71-khái-niệm) |
| **European Sovereign Cloud** | AWS European Sovereign Cloud | Partition AWS riêng tại EU (GA 15/01/2026, Brandenburg). | [2.4 §2.2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#22-bộ-công-cụ-aws-và-khi-nào-dùng) |
| **EventBridge** | Amazon EventBridge | Event bus theo luật, nhiều nguồn AWS/SaaS, cross-account/Region, archive/replay, global endpoints. | [1.1 §1.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#14-eventbridge-event-bus-theo-luật-rule) |
| **Exactly-once** | Exactly-once processing | Ở mức dịch vụ chỉ SQS FIFO (dedup 5 phút) và Step Functions Standard; còn lại cần consumer idempotent. | [1.1 §1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#11-ba-câu-hỏi-cần-trả-lời-khi-thiết-kế-messaging) |
| **External ID** | External ID | Giá trị bí mật trong trust policy khi cấp role cho bên thứ ba, chống confused deputy. | [2.1 §3.3](../D2-bao-mat-governance/2.1-identity-federation.md#33-external-id-và-confused-deputy) |

## F

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Fan-out** | Fan-out | Một sự kiện phát tới nhiều consumer, mẫu SNS tới nhiều SQS. | [1.1 §1.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#13-sns-pubsub-fan-out) |
| **FIS** | AWS Fault Injection Service | Chạy thử nghiệm chaos có điều kiện dừng để kiểm chứng khả năng chịu lỗi. | [4.3 §5.2](../D4-resilience-migration/4.3-business-continuity.md#52-fis-thành-phần) |
| **FOCUS** | FinOps Open Cost and Usage Specification | Chuẩn dữ liệu chi phí mở; Data Exports hỗ trợ FOCUS 1.0/1.2 kèm cột AWS. | [3.3 §2](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#2-báo-cáo-và-phân-tích-chi-phí-cost-explorer-data-exports-cur-20) |
| **FSx** | Amazon FSx | File system managed: Windows File Server, Lustre, NetApp ONTAP, OpenZFS. | [1.5 §5.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) |

## G

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Gateway endpoint** | VPC gateway endpoint | Endpoint miễn phí cho S3 và DynamoDB dùng route table; thay NAT để tiết kiệm. | [3.2 §2.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#22-gateway-endpoint-thay-nat-ví-dụ-tính) |
| **Geoproximity** | Route 53 geoproximity routing | Định tuyến theo khoảng cách có bias −99…+99 để dịch chuyển traffic giữa Region. | [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) |
| **GFS** | Grandfather-Father-Son | Chiến lược retention backup theo tầng daily/weekly/monthly/yearly. | [3.4 §4.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup) |
| **GitOps** | GitOps | Quản lý trạng thái cluster bằng Git (Argo CD, Flux) để đồng bộ nhiều cluster. | [4.2 §6.3](../D4-resilience-migration/4.2-disaster-recovery.md#63-các-yếu-tố-cần-đồng-bộ-giữa-cluster) |
| **Global Accelerator** | AWS Global Accelerator | IP anycast tĩnh và backbone AWS, failover không phụ thuộc DNS TTL; có traffic dial và endpoint weight. | [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) |
| **Glue Data Catalog** | AWS Glue Data Catalog | Metastore dùng chung cho Athena/EMR/Redshift Spectrum; nền cho Lake Formation. | [1.5 §7.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#71-glue-data-catalog) |
| **Graviton** | AWS Graviton | Vi xử lý Arm của AWS, giá/hiệu năng tốt hơn (task nêu rẻ hơn tới ~20%). | [3.1 §2.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#21-graviton) |
| **GuardDuty** | Amazon GuardDuty | Phát hiện mối đe doạ từ log CloudTrail, VPC Flow Logs, DNS; quản trị tập trung qua delegated admin. | [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| **GWLB** | Gateway Load Balancer | Cân bằng tải và chèn appliance bảo mật (thường dùng GENEVE) vào đường đi lưu lượng. | [1.4 §3.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb) |

## H

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **HITL** | Human-in-the-loop | Cho con người phê duyệt/can thiệp ở bước rủi ro cao của quy trình AI, ví dụ Step Functions callback. | [2.5 §3.1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#31-vì-sao-cần-human-in-the-loop-hitl) |
| **HNDL** | Harvest Now, Decrypt Later | Kẻ tấn công thu dữ liệu mã hoá hôm nay để giải mã bằng máy tính lượng tử sau; lý do dùng PQC. | [2.2 §4.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#41-mối-đe-doạ-và-nguyên-tắc-chiến-lược) |
| **HYOK** | Hold Your Own Key | Khoá nằm ngoài AWS; AWS KMS external key store (XKS) đáp ứng yêu cầu này. | [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store) |

## I

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **IaC** | Infrastructure as Code | Quản lý hạ tầng bằng mã khai báo hoặc mệnh lệnh. | [5.1 §1.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#11-khai-báo-declarative-và-mệnh-lệnh-imperative) |
| **IAM Roles Anywhere** | IAM Roles Anywhere | Workload ngoài AWS đổi chứng chỉ X.509 lấy thông tin đăng nhập tạm, không cần khoá dài hạn. | [2.1 §5.1](../D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp) |
| **Iceberg** | Apache Iceberg | Định dạng bảng mở cho lakehouse với snapshot, schema evolution; S3 Tables tự động compaction. | [1.5 §1.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables) |
| **Idempotency** | Idempotency | Xử lý lặp cùng một yêu cầu cho cùng kết quả; bắt buộc khi dịch vụ chỉ at-least-once. | [1.1 §1.6](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#16-idempotency-làm-gì-để-xử-lý-trùng-không-gây-hại) |
| **Identity Center** | AWS IAM Identity Center (trước đây AWS SSO) | SSO workforce nhiều account: permission set, SAML, SCIM, trusted identity propagation. | [2.1 §1.2](../D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm) |
| **Inspector** | Amazon Inspector | Quét lỗ hổng EC2, ECR image, Lambda và tạo SBOM. | [2.3 §7.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#71-amazon-inspector) |
| **Intelligent-Tiering** | S3 Intelligent-Tiering | Tự chuyển object giữa các tầng truy cập theo mức dùng; hợp pattern không rõ, object ≥ 128 KB. | [3.4 §1.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#12-s3-intelligent-tiering-int) |
| **IPAM** | Amazon VPC IP Address Manager | Quản lý, chia pool và giám sát CIDR trên nhiều account/Region. | [1.4 §2.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#23-amazon-vpc-ip-address-manager-ipam) |
| **IRSA** | IAM Roles for Service Accounts | Gán IAM role cho pod qua OIDC provider của cluster; bị giới hạn 100 OIDC provider/account mặc định. | [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) |

## K

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Karpenter** | Karpenter | Autoscaler node cho Kubernetes chọn instance theo pod pending; EKS Auto Mode dùng Karpenter do AWS vận hành. | [1.1 §9.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter) |
| **KMS** | AWS Key Management Service | Quản lý khoá mã hoá (AWS managed, customer managed, multi-Region key, custom/external key store). | [2.2 §1.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#11-các-loại-khoá-và-nơi-sinh-key-material) |
| **Knowledge Bases** | Amazon Bedrock Knowledge Bases | RAG managed: ingestion, chunking, embedding, vector store, retrieval. | [1.2 §4.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#41-hai-loại-knowledge-base) |

## L

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Lake Formation** | AWS Lake Formation | Quyền mức bảng/cột/hàng cho data lake và chia sẻ xuyên account. | [1.5 §7.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#72-lake-formation--mô-hình-quyền) |
| **Lakehouse** | Lakehouse | Kết hợp data lake rẻ và tính năng warehouse (ACID, bảng mở); AWS gọi là kiến trúc lakehouse của Amazon SageMaker (trước là SageMaker Lakehouse). | [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) |
| **Lambda Managed Instances** | Lambda Managed Instances | Chạy Lambda trên EC2 do AWS quản lý, async/ESM tới 90 phút; phụ phí ~15% trên giá EC2. | [3.1 §2.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#23-lambda-fargate-ec2-điểm-giao-nhau-chi-phí) |
| **Lambda@Edge** | Lambda@Edge | Hàm Lambda ở edge CloudFront (tạo ở us-east-1, gói 50 MB, timeout 30 giây, truy cập body). | [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) |
| **Landing zone** | Landing zone | Nền tảng multi-account chuẩn (OU, log, bảo mật, mạng); Control Tower landing zone 4.0 ra 17/11/2025. | [2.3 §1.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#14-landing-zone-là-gì) |
| **Lifecycle hook** | Auto Scaling lifecycle hook | Dừng instance ở Pending:Wait/Terminating:Wait để chạy tác vụ; timeout mặc định 1 giờ. | [5.4 §3.5](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#35-các-tính-năng-đi-kèm-quyết-định-chất-lượng-scaling) |
| **Load shedding** | Load shedding | Từ chối sớm request ít quan trọng khi quá tải để giữ dịch vụ sống. | [5.4 §2.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#24-rate-limiting-buffer-và-load-shedding) |
| **Local Zones** | AWS Local Zones | Mở rộng Region tới gần người dùng/đô thị để giảm độ trễ. | [1.3 §5.2](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#52-local-zones-và-wavelength) |
| **Logically air-gapped vault** | AWS Backup logically air-gapped vault | Vault cách ly logic, chia sẻ khôi phục qua RAM, chống xoá/ransomware. | [4.3 §1.4](../D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic) |

## M

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **MACsec** | IEEE 802.1AE MAC Security | Mã hoá L2 trên cross-connect Direct Connect dedicated 10/100/400 Gbps; không end-to-end. | [1.3 §1.6](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#16-mã-hoá-lưu-lượng-trên-direct-connect) |
| **Mainframe Modernization** | AWS Mainframe Modernization | Replatform/refactor mainframe; AWS Transform hỗ trợ phân tích và refactor COBOL sang Java. | [4.1 §6.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#61-mainframe) |
| **MAP** | AWS Migration Acceleration Program | Chương trình hỗ trợ migration quy mô lớn của AWS. | [4.1 §1.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#16-chương-trình-quy-mô-lớn-aws-map-và-prescriptive-guidance) |
| **MCP** | Model Context Protocol | Chuẩn kết nối agent với công cụ/dữ liệu; AgentCore Gateway biến API thành công cụ MCP. | [1.2 §2.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#23-các-thành-phần-agentcore-mỗi-cái-dùng-độc-lập-được) |
| **Medallion** | Medallion architecture | Lớp bronze, silver, gold tinh dần chất lượng dữ liệu trong data lake. | [1.5 §1.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#13-kiến-trúc-phân-lớp-medallion-và-các-thành-phần) |
| **MGN → Transform MGN** | AWS Transform MGN (trước là AWS Application Migration Service) | Rehost server lên EC2 bằng agent sao chép liên tục; agentless replication hết hỗ trợ 15/12/2027. | [4.1 §2.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#21-aws-transform-mgn-là-gì) |
| **Migration Evaluator** | AWS Migration Evaluator | Đánh giá nhanh và dựng business case chi phí AWS từ dữ liệu on-prem. | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| **ML-DSA** | Module-Lattice Digital Signature Algorithm (FIPS 204) | Chữ ký hậu lượng tử; KMS có key `ML_DSA_44/65/87`. | [2.2 §4.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) |
| **ML-KEM** | Module-Lattice Key Encapsulation Mechanism (FIPS 203) | Thiết lập khoá hậu lượng tử; KMS `ML_KEM_512/768/1024`, hybrid TLS `X25519MLKEM768`. | [2.2 §4.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#42-những-gì-aws-xác-nhận-theo-docs) |
| **Model Distillation** | Bedrock Model Distillation | Dùng model lớn (teacher) tạo dữ liệu để tinh chỉnh model nhỏ rẻ hơn. | [3.1 §4.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#42-các-tier-và-chế-độ-giá-của-amazon-bedrock) |
| **Model invocation logging** | Bedrock model invocation logging | Ghi input/output/metadata của lời gọi model; mặc định tắt, đích cùng account và Region. | [2.3 §3.5](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi) |
| **MREC / MRSC** | Multi-Region Eventual / Strong Consistency (DynamoDB) | MREC bất đồng bộ last-writer-wins; MRSC đồng bộ, RPO 0, đúng 3 Region (hoặc 2 + witness). | [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) |
| **MRK** | KMS multi-Region key | Khoá có cùng key ID/key material ở nhiều Region, nhưng mỗi key quản lý độc lập. | [2.2 §1.3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk) |
| **MSK** | Amazon Managed Streaming for Apache Kafka | Kafka managed (Provisioned/Serverless), MSK Connect, MSK Replicator. | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| **mTLS** | Mutual TLS | Hai phía cùng xác thực bằng chứng chỉ; ALB/NLB/API Gateway hỗ trợ, Private CA cấp cert. | [2.2 §2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca) |
| **Multi-AZ DB cluster** | RDS Multi-AZ DB cluster | Một writer cộng hai reader đọc được ở ba AZ; khác Multi-AZ instance có standby không đọc. | [1.5 §4.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#41-bậc-thang-hascale-cho-database-quan-hệ) |
| **Multi-Region Access Point** | S3 Multi-Region Access Point | Một endpoint toàn cầu cho nhiều bucket, định tuyến và failover. | [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) |

## N

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Network Firewall** | AWS Network Firewall | Lọc stateful/stateless cho VPC, domain filtering, kiểm tra tập trung. | [1.4 §3.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) |
| **NLB** | Network Load Balancer | Cân bằng tải L4, IP tĩnh/AZ, PrivateLink, TLS listener hỗ trợ mTLS. | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| **Noisy neighbor** | Noisy neighbor | Tenant dùng quá nhiều tài nguyên chung làm giảm chất lượng tenant khác. | [1.1 §13.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#134-noisy-neighbor-và-công-bằng-tài-nguyên) |

## O

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **OAM** | CloudWatch Observability Access Manager (cross-account observability) | Sink/link để xem metric, log, trace của nhiều account từ monitoring account. | [5.3 §3.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam) |
| **OAuth 2.0 / OIDC** | OAuth 2.0 / OpenID Connect | Chuẩn uỷ quyền và danh tính; chọn grant theo loại client. | [2.1 §2.2](../D2-bao-mat-governance/2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào) |
| **Object Lock** | S3 Object Lock | WORM cho object (governance, compliance, legal hold, variable retention); cần Versioning. | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| **OCSF** | Open Cybersecurity Schema Framework | Schema chuẩn cho log bảo mật; Security Lake chuẩn hoá về OCSF/Parquet. | [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| **OpenTelemetry (OTel)** | OpenTelemetry | Chuẩn mở thu trace/metric/log; AWS khuyến nghị thay X-Ray SDK/daemon. | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) |
| **OpsCenter** | Systems Manager OpsCenter | Quản lý OpsItem và sự cố; Incident Manager đóng khách mới từ 07/11/2025. | [5.4 §5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#54-quản-lý-sự-cố-opscenter-incident-manager-và-các-công-cụ-khác) |
| **Organizations** | AWS Organizations | Quản lý nhiều account theo OU, consolidated billing, SCP/RCP và các policy type khác. | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| **Origin Shield** | CloudFront Origin Shield | Lớp cache tập trung trước origin giảm tải và chi phí fetch; tính phí theo request. | [3.2 §1.3](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#13-origin-shield) |
| **Outposts** | AWS Outposts | Hạ tầng AWS đặt tại datacenter khách, nối về Region qua service link. | [1.3 §5.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) |

## P

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Patch Manager** | Systems Manager Patch Manager | Tự động vá OS theo baseline và maintenance window, có báo cáo compliance. | [2.3 §7.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#72-systems-manager-patch-manager) |
| **Permissions boundary** | IAM permissions boundary | Trần quyền tối đa cho IAM entity, dùng ủy quyền tạo role an toàn. | [2.1 §3.4](../D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) |
| **PHZ** | Private Hosted Zone | Zone DNS của Route 53 chỉ phân giải trong các VPC được liên kết. | [1.3 §4.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#41-cơ-chế-nền) |
| **Pilot light** | Pilot light (DR) | Dữ liệu sao chép liên tục, tầng ứng dụng tắt hoặc capacity 0, bật khi sự cố. | [4.2 §1.3](../D4-resilience-migration/4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu) |
| **PITR** | Point-in-time recovery | Khôi phục tới bất kỳ thời điểm nào trong cửa sổ (tối đa 35 ngày với DynamoDB, Backup continuous). | [3.4 §4.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#41-aws-backup) |
| **PQC** | Post-Quantum Cryptography | Mật mã chống tấn công lượng tử (ML-KEM, ML-DSA); AES-256 vẫn đủ mạnh cho dữ liệu at rest. | [2.2 §4](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#4-mật-mã-hậu-lượng-tử-post-quantum-cryptography) |
| **Price class** | CloudFront price class | Giới hạn các edge location dùng để giảm giá (All, 200, 100). | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| **Private CA** | AWS Private CA | CA riêng cho mTLS và Roles Anywhere; General-purpose $400/tháng, Short-lived $50/tháng. | [2.2 §2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca) |
| **PrivateLink** | AWS PrivateLink | Mở một dịch vụ qua interface endpoint trong VPC khách, không lộ cả mạng, cho phép CIDR chồng lấn. | [1.4 §1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#14-aws-privatelink) |
| **Prompt caching** | Bedrock prompt caching | Cache tiền tố prompt (TTL 5 phút) để giảm độ trễ và chi phí input. | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |
| **Provisioned concurrency** | Lambda provisioned concurrency | Khởi tạo sẵn execution environment để loại bỏ cold start, có phí. | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| **Provisioned Throughput** | Bedrock Provisioned Throughput | Mua model unit theo giờ (không/1/6 tháng), bắt buộc cho custom model. | [1.2 §1.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#13-các-chế-độ-dung-lượng-và-giá-chọn-theo-ràng-buộc) |

## Q

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Quick Suite (QuickSight)** | Amazon Quick Suite (QuickSight, "Quick Sight") | Dịch vụ BI; docs mới gọi là AWS Quick, đề có thể vẫn ghi QuickSight. | [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) |

## R

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **RAG** | Retrieval-Augmented Generation | Truy xuất tài liệu liên quan rồi đưa vào prompt để model trả lời có căn cứ; gồm ingestion và retrieval. | [1.2 §4](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#4-kiến-trúc-rag-ingestion-và-retrieval-skill-124) |
| **RAM** | AWS Resource Access Manager | Chia sẻ tài nguyên (subnet, TGW, Resolver rule, license) giữa account. | [2.3 §4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#4-chia-sẻ-tài-nguyên-xuyên-account-aws-ram) |
| **RCP** | Resource Control Policy | Trần quyền đặt lên tài nguyên trong organization (S3, KMS, STS...), tối đa 5 policy/target. | [2.3 §5.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên) |
| **RDS Proxy** | Amazon RDS Proxy | Gộp kết nối và giữ kết nối qua failover; hợp Lambda mở nhiều kết nối ngắn. | [1.5 §4.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#41-bậc-thang-hascale-cho-database-quan-hệ) |
| **Recycle Bin** | EBS Recycle Bin | Giữ snapshot/AMI bị xoá theo retention rule 1–365 ngày để khôi phục. | [4.3 §4.4](../D4-resilience-migration/4.3-business-continuity.md#44-một-số-biện-pháp-khác-chống-xoá-nhầm) |
| **Redshift Spectrum** | Amazon Redshift Spectrum | Truy vấn dữ liệu S3 từ Redshift mà không tải vào cluster. | [1.5 §1.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing) |
| **Region deny** | Region deny | Chặn dùng Region ngoài danh sách bằng SCP `aws:RequestedRegion` hoặc control của Control Tower. | [2.4 §4.1](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#41-region-deny-bằng-scp-và-control-tower) |
| **Region switch** | ARC Region switch | Kế hoạch failover đa Region có plan evaluation định kỳ, thay readiness check. | [4.2 §4.5](../D4-resilience-migration/4.2-disaster-recovery.md#45-arc-region-switch) |
| **Reserved Instances (RI)** | Reserved Instances | Cam kết cấu hình 1/3 năm; zonal RI có capacity reservation. | [3.1 §1.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#13-reserved-instances--những-điểm-còn-ra-đề) |
| **Resilience Hub** | AWS Resilience Hub | Đánh giá ứng dụng so với RTO/RPO mục tiêu và gợi ý cải thiện. | [4.2 §3.1](../D4-resilience-migration/4.2-disaster-recovery.md#31-aws-resilience-hub) |
| **Route 53 Profiles** | Route 53 Profiles | Gói cấu hình DNS chia sẻ qua RAM cho hàng trăm VPC/account. | [1.3 §4.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#45-route-53-resolver-dns-firewall-profiles-và-global-resolver) |
| **Route 53 Resolver** | Route 53 VPC Resolver (tên cũ Route 53 Resolver) | Phân giải DNS trong VPC và hybrid qua inbound/outbound endpoint. | [1.3 §4.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#41-cơ-chế-nền) |
| **RPO** | Recovery Point Objective | Lượng dữ liệu tối đa chấp nhận mất, tính bằng thời gian. | [4.2 §1.1](../D4-resilience-migration/4.2-disaster-recovery.md#11-định-nghĩa-chuẩn) |
| **RTO** | Recovery Time Objective | Thời gian tối đa để khôi phục dịch vụ sau gián đoạn. | [4.2 §1.1](../D4-resilience-migration/4.2-disaster-recovery.md#11-định-nghĩa-chuẩn) |
| **RUM** | CloudWatch Real User Monitoring | Đo trải nghiệm người dùng thật trên trình duyệt; retention 30 ngày. | [5.3 §6.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#62-rum-và-internet-monitor) |

## S

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **S3 Express One Zone** | Amazon S3 Express One Zone | Storage class một AZ độ trễ chữ số ms, thời gian lưu tối thiểu 1 giờ. | [3.4 §1.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#11-các-storage-class-của-s3-thời-gian-lưu-tối-thiểu-và-phí-truy-xuất-theo-trang-storage-classes) |
| **S3 Lifecycle** | S3 Lifecycle | Quy tắc chuyển class/xoá object; object < 128 KB mặc định không chuyển. | [3.4 §1.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#13-s3-lifecycle-các-ràng-buộc-hay-ra-đề) |
| **S3 Tables** | Amazon S3 Tables | Bảng Iceberg managed trên S3 với compaction và dọn snapshot tự động. | [1.5 §1.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#12-apache-iceberg-và-s3-tables) |
| **S3 Vectors** | Amazon S3 Vectors | Lưu và truy vấn vector rẻ trên S3, hợp truy vấn thưa. | [1.2 §4.3](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#43-chọn-vector-store-customer-managed) |
| **SageMaker AI inference** | Amazon SageMaker AI (real-time, serverless, async, batch transform) | Bốn kiểu inference: real-time, serverless (scale về 0), async (tới 1 GB/1 giờ), batch transform. | [1.2 §3.1](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#31-so-sánh-các-tuỳ-chọn-inference) |
| **SAML** | Security Assertion Markup Language | Chuẩn federation XML giữa IdP và AWS (Identity Center hoặc IAM SAML provider). | [2.1 §1.5](../D2-bao-mat-governance/2.1-identity-federation.md#15-saml-20-và-oidc-federation-với-iam-không-qua-identity-center) |
| **Savings Plans** | Savings Plans | Cam kết $/giờ 1 hoặc 3 năm (Compute, EC2 Instance, SageMaker AI, Database). | [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) |
| **SCIM** | System for Cross-domain Identity Management | Giao thức tự động tạo/xoá user và group từ IdP vào Identity Center; token hiệu lực 1 năm. | [2.1 §1.3](../D2-bao-mat-governance/2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài) |
| **SCP** | Service Control Policy | Trần quyền cho account/OU; không cấp quyền, không áp lên management account. | [2.3 §5.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá) |
| **SCT** | AWS Schema Conversion Tool | Chuyển schema và mã giữa engine khác nhau; có DMS Schema Conversion. | [4.1 §3.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#33-schema-conversion-dms-schema-conversion-và-sct) |
| **Secrets Manager** | AWS Secrets Manager | Lưu secret mã hoá bằng KMS, rotation tự động, resource policy cross-account. | [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store) |
| **Security Hub CSPM** | AWS Security Hub CSPM (trước đây AWS Security Hub) | Kiểm tra cấu hình theo chuẩn bảo mật; "AWS Security Hub" bản mới (GA 12/2025) là lớp tương quan rủi ro. | [2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi) |
| **Security Lake** | Amazon Security Lake | Data lake bảo mật chuẩn OCSF/Parquet, delegated admin, rollup Region. | [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| **Service Connect** | Amazon ECS Service Connect | Service discovery và proxy managed cho ECS trong cùng Region/namespace. | [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) |
| **Service Quotas** | Service Quotas | Xem và xin tăng quota, cảnh báo khi dùng gần ngưỡng. | [5.4 §1.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#14-service-quotas-và-lập-kế-hoạch-năng-lực) |
| **Session policy / Session tag** | Session policy / Session tag | Policy thu hẹp quyền và tag gắn vào phiên AssumeRole để làm ABAC. | [2.1 §3.5](../D2-bao-mat-governance/2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời) |
| **Shared VPC** | VPC sharing | Chia sẻ subnet của một VPC cho nhiều account qua RAM. | [1.4 §2.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#22-shared-vpc-chia-sẻ-subnet-bằng-aws-ram) |
| **Shift-left** | Shift-left security | Đưa kiểm tra bảo mật sớm trong pipeline (SAST, quét image, IaC scan). | [5.2 §2.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#21-mô-hình-devsecops-dịch-sang-trái-shift-left) |
| **Silo / Pool** | Silo / Pool (multi-tenant) | Silo: tài nguyên riêng mỗi tenant; Pool: tenant dùng chung có cô lập logic. | [1.1 §13.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#131-mô-hình-triển-khai-silo-pool-bridge) |
| **Site-to-Site VPN** | AWS Site-to-Site VPN | IPsec qua Internet, 1,25 Gbps/tunnel (5 Gbps large bandwidth trên TGW). | [1.3 §1.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#15-site-to-site-vpn) |
| **SLA** | Service Level Agreement | Cam kết hợp đồng có chế tài; SLO nội bộ nên chặt hơn. | [5.3 §7.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#71-khái-niệm) |
| **SLI** | Service Level Indicator | Số đo khách quan về dịch vụ, ví dụ % request thành công hoặc p99 latency. | [5.3 §7.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#71-khái-niệm) |
| **SLO** | Service Level Objective | Mục tiêu nội bộ cho SLI trong một khoảng thời gian; CloudWatch Application Signals hỗ trợ. | [5.3 §7.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#72-slo-trong-cloudwatch-application-signals) |
| **SnapStart** | Lambda SnapStart | Giảm cold start bằng snapshot sau bước init; không dùng cùng provisioned concurrency trên cùng version. | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| **Split cost allocation data** | Split cost allocation data | Chia chi phí EC2 xuống task ECS/pod EKS theo CPU, bộ nhớ (và GPU). | [3.3 §4.2](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#42-split-cost-allocation-data-theo-docs) |
| **Spot** | EC2 Spot Instances | Công suất dư giảm giá tới 90%, có thể bị thu hồi với thông báo 2 phút. | [3.1 §1.5](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#15-spot--thiết-kế-để-chịu-ngắt) |
| **StackSets** | CloudFormation StackSets | Triển khai một template tới nhiều account/Region (self-managed hoặc service-managed). | [5.1 §4.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#41-stacksets-là-gì) |
| **Step Functions** | AWS Step Functions | Orchestration có trạng thái: Standard (1 năm, exactly-once) và Express (5 phút, at-least-once). | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| **Storage Gateway** | AWS Storage Gateway | Cầu nối hybrid liên tục với cache cục bộ (File, Volume, Tape). | [1.3 §2.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#23-storage-gateway-chọn-đúng-loại) |
| **Strangler fig** | Strangler fig pattern | Thay dần hệ thống cũ bằng dịch vụ mới sau một lớp định tuyến cho tới khi tháo bỏ bản cũ. | [4.1 §5.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#52-strangler-fig-pattern) |
| **STRIDE** | Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation of privilege | Khung threat modeling ánh xạ mỗi mối đe doạ sang control AWS. | [2.4 §6.3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#63-stride-và-ánh-xạ-sang-control-aws) |

## T

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Tag policy** | Organizations tag policy | Chuẩn hoá key/giá trị tag, dùng cùng SCP để bắt buộc tagging. | [3.3 §3.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#31-bốn-lớp-kiểm-soát) |
| **Target tracking** | Target tracking scaling | Giữ metric ở giá trị mục tiêu, AWS tự tính điều chỉnh. | [5.4 §3.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#32-target-tracking-chi-tiết-đã-kiểm-tra) |
| **Tenant isolation** | Tenant isolation | Các lớp cô lập tenant: IAM, row-level security, mã hoá theo tenant, Cognito tenant context. | [1.1 §13.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#133-các-lớp-cô-lập-defense-in-depth) |
| **TGW** | AWS Transit Gateway | Hub nối VPC/VPN/DX/peering, nhiều route table; 5.000 attachment. | [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| **TIP** | Trusted identity propagation | Truyền danh tính người dùng từ Identity Center tới dịch vụ phân tích (Lake Formation, Athena...). | [2.1 §1.4](../D2-bao-mat-governance/2.1-identity-federation.md#14-trusted-identity-propagation-tip) |
| **Transfer Acceleration** | S3 Transfer Acceleration | Tăng tốc upload đường xa qua edge CloudFront. | [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) |
| **Transfer Family** | AWS Transfer Family | Endpoint SFTP/FTPS/FTP/AS2 managed ghi vào S3 hoặc EFS. | [1.3 §2.4](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#24-transfer-family-cần-nhớ) |

## V

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Vault Lock** | AWS Backup Vault Lock | Khoá vault chống xoá/rút ngắn retention; compliance mode có grace time tối thiểu 3 ngày. | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| **Verified Access** | AWS Verified Access | Truy cập ứng dụng nội bộ zero-trust không cần VPN. | [2.1 §4.5](../D2-bao-mat-governance/2.1-identity-federation.md#45-aws-verified-access-vpn-less-zero-trust-cho-ứng-dụng-nội-bộ) |
| **Verified Permissions** | Amazon Verified Permissions | Dịch vụ phân quyền chi tiết bằng Cedar cho ứng dụng. | [2.1 §2.3](../D2-bao-mat-governance/2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions) |
| **VIF** | Virtual interface (Direct Connect) | Kênh logic VLAN+BGP trên connection: private, public, transit. | [1.3 §1.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm) |
| **VPC Lattice** | Amazon VPC Lattice | Lớp mạng ứng dụng managed: service network, listener, target group; dùng đa compute/đa account/đa VPC. | [1.1 §7.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#72-vpc-lattice-các-khái-niệm) |
| **VPC peering** | VPC peering | Nối hai VPC 1:1, không transitive, không CIDR chồng lấn. | [1.4 §1.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#12-vpc-peering) |

## W

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **WAF** | AWS WAF | Tường lửa ứng dụng L7 (rule, rate-based, managed rule) gắn với ALB/CloudFront/API Gateway. | [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng) |
| **Warm standby** | Warm standby (DR) | Bản thu nhỏ đầy đủ chạy sẵn, scale lên khi sự cố; RTO phút. | [4.2 §1.3](../D4-resilience-migration/4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu) |
| **WORM** | Write Once Read Many | Mô hình ghi một lần đọc nhiều cho dữ liệu pháp lý (S3 Object Lock, Vault Lock). | [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |

## X

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **X-Ray** | AWS X-Ray | Dịch vụ tracing; SDK/daemon ở maintenance mode từ 25/02/2026 (chỉ vá bảo mật). | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) |
| **XKS** | KMS External Key Store | KMS gọi proxy tới key manager ngoài AWS; double encryption, chỉ AES-256. | [2.2 §1.7](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store) |

## Z

| Thuật ngữ | Viết đầy đủ / tiếng Anh | Giải thích ngắn | Xem ở |
|---|---|---|---|
| **Zero-ETL** | Zero-ETL integration | Đồng bộ dữ liệu giao dịch sang warehouse/lakehouse không cần pipeline ETL tự viết. | [1.5 §1.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#14-redshift-spectrum-redshift-serverless-và-data-sharing) |
| **Zonal shift** | ARC zonal shift | Chuyển traffic ra khỏi một AZ lỗi (ALB, NLB, ASG, EKS). | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |

## Tên cũ → tên mới

Đề thi và tài liệu cũ có thể dùng tên cũ; hiểu hai tên là cùng một dịch vụ. Danh sách chỉ gồm các đổi tên được các file task xác nhận.

| Tên cũ | Tên mới (dùng trong C03) | Ghi chú | Xem ở |
|---|---|---|---|
| AWS Application Migration Service | **AWS Transform MGN** | Exam guide C03 viết "AWS Transform MGN (previously AWS Application Migration Service)" | [4.1 §2.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#21-aws-transform-mgn-là-gì) |
| AWS Security Hub | **AWS Security Hub CSPM** | AWS Security Hub bản mới (GA 12/2025) là lớp tương quan rủi ro, khác bản gốc | [2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi) |
| Amazon QuickSight | **Amazon Quick Suite / AWS Quick** (BI: "Quick Sight") | Đề có thể ghi QuickSight; API/SDK cũ vẫn chạy | [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) |
| CloudWatch Logs Infrequent Access | **CloudWatch Logs Essentials** | Chỉ đổi tên, chức năng/giá không đổi; API đọc trả ESSENTIALS từ 12/2026 | [3.4 §5.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#52-log-class-standard-vs-infrequent-access-nay-là-essentials) |
| Kinesis Data Firehose | **Amazon Data Firehose** | | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Kinesis Data Analytics | **Managed Service for Apache Flink** | | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Amazon SageMaker | **Amazon SageMaker AI** | SageMaker Lakehouse nay là "the lakehouse architecture of Amazon SageMaker" | [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) |
| AWS SSO | **AWS IAM Identity Center** | | [2.1 §1.2](../D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm) |
| Route 53 Resolver | **Route 53 VPC Resolver** | | [1.3 §4.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#41-cơ-chế-nền) |
| Bedrock Agents | **Bedrock Agents Classic** | AgentCore là nền tảng mới | [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) |
| CodeStar Connections | **AWS CodeConnections** | | [5.2 §1.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline) |
| Personal Health Dashboard | **AWS Health Dashboard** | | [5.4 §1.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health) |
| Controls Library (Control Tower) | **Control Catalog** | | [2.3 §2.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails) |
| Aggregation Region (Security Hub CSPM) | **Home Region** | | [2.3 §6.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#62-security-hub-cspm-quản-trị-tập-trung) |
| Managed planned failover (Aurora Global) | **Switchover** | RPO = 0, dùng khi có kế hoạch | [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) |
| Micro Focus (Mainframe Modernization runtime) | **Rocket Software** | | [4.1 §6.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#61-mainframe) |

## 🔗 Tham khảo

Mỗi dòng trỏ về file task kèm nguồn docs AWS ở mục "Tham khảo" của file đó. Bảng số liệu: [X5](./X5-so-lieu-gioi-han.md). Điểm mới C03: [X6](./X6-diem-moi-c03.md).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
