# ⚠️ X4 — Bẫy thường gặp toàn bộ đề thi (≈ 85 bẫy)

> Mỗi dòng: **Bẫy** (phương án nghe có vẻ đúng) → **Thực tế** → nguồn (mục "Bẫy thường gặp" của file task, nơi có giải thích đầy đủ và bẫy liên quan). Ưu tiên các bẫy **xuất hiện ở nhiều file** (đánh dấu 🔁) và các mảng **mới ở C03** (đánh dấu 🆕). Cây quyết định: [X1](X1-cay-quyet-dinh.md) · Từ khoá: [X2](X2-tu-khoa-de-thi.md) · So sánh: [X3](X3-so-sanh-dich-vu.md).
> Quay về [Tổng quan](../00-tong-quan-sap-c03.md)

## 📋 Mục lục

1. [Nhóm bẫy xuyên domain (🔁)](#1-nhóm-bẫy-xuyên-domain-)
2. [Domain 1 — Thiết kế kiến trúc](#2-domain-1--thiết-kế-kiến-trúc)
3. [Domain 2 — Bảo mật và governance](#3-domain-2--bảo-mật-và-governance)
4. [Domain 3 — Tối ưu chi phí](#4-domain-3--tối-ưu-chi-phí)
5. [Domain 4 — Resilience và migration](#5-domain-4--resilience-và-migration)
6. [Domain 5 — Vận hành và tự động hoá](#6-domain-5--vận-hành-và-tự-động-hoá)
7. [Dịch vụ đã đóng khách mới hoặc hết hỗ trợ](#7-dịch-vụ-đã-đóng-khách-mới-hoặc-hết-hỗ-trợ)

---

# 1. Nhóm bẫy xuyên domain (🔁)

Các bẫy dưới đây xuất hiện ở từ hai file task trở lên, nên xác suất vào đề cao.

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 1 | 🔁 "**Config rule ngăn** tạo tài nguyên vi phạm" | Config là **detective** (sau khi tạo) + remediation. Muốn chặn: SCP/RCP, CloudFormation Hooks, Control Tower proactive control (Config proactive mode chỉ đánh giá cho CloudFormation, không chặn) | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [3.3 Bẫy](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) · [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 2 | 🔁 "**Tag policy** bắt buộc mọi tài nguyên phải có tag" | Tag policy chỉ chuẩn hoá key/giá trị khi tag được gắn. Bắt buộc có tag lúc tạo: SCP `aws:RequestTag`/`Null` (+ hook/Config) | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [3.3 Bẫy](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 3 | 🔁 "SCP/RCP bảo vệ cả **management account**" | SCP và RCP **không** tác động management account; đừng đặt workload ở đó | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) · [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| 4 | 🔁 "SCP Region deny là xong" | Dịch vụ global (IAM, CloudFront, Route 53...) đi qua `us-east-1` → cần `NotAction` miễn trừ; Control Tower không chặn được **home Region**; lời gọi replication thực thi ở Region nguồn nên cần chặn riêng tính năng sao chép | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 5 | 🔁 🆕 "Dùng **global** inference profile vì rẻ hơn ~10%" khi có ràng buộc residency | Global có thể xử lý ở **bất kỳ** Region thương mại; chỉ **geographic** giữ trong biên giới (và SCP phải cho mọi Region đích) | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) · [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 6 | 🔁 🆕 "Model invocation logging ghi về **bucket ở account trung tâm / Region khác**" | Đích log phải **cùng account và Region**; gom về sau bằng replication/subscription. Mặc định logging **tắt**; CloudTrail không chứa prompt/response | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) · [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) · [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 7 | 🔁 🆕 "Guardrail **mask PII** thì log cũng sạch" | Invocation log vẫn chứa bản gốc; trace `match` cũng chứa PII gốc | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) · [2.5 Bẫy](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#bẫy-thường-gặp) |
| 8 | 🔁 🆕 "Provisioned Throughput / prompt caching dùng cho **batch inference**" | Batch không hỗ trợ provisioned model và không hỗ trợ prompt caching (caching chỉ on-demand); inference profile không hỗ trợ PT | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) · [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) · [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 9 | 🔁 "**Express** workflow vì rẻ" cho thanh toán / chờ phê duyệt | Express tối đa 5 phút, at-least-once (async), không callback/`.sync`; thao tác không idempotent và chờ con người dùng **Standard** | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) · [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) · [2.5 Bẫy](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#bẫy-thường-gặp) |
| 10 | 🔁 "**Reserved concurrency** chống cold start / bảo vệ DB khỏi SQS" | Reserved = trần + sàn, miễn phí (bulkhead). Chống cold start = **provisioned** (có phí); bảo vệ DB từ SQS = `MaximumConcurrency` của event source mapping | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) · [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |
| 11 | 🔁 "**Composite alarm** để scale/reboot EC2" | Composite chỉ có SNS, investigation, OpsItem, incident; EC2/Auto Scaling action chỉ ở metric alarm | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) · [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |
| 12 | 🔁 "AWS managed key (`aws/s3`, `aws/backup`, `aws/secretsmanager`) dùng **cross-account**" | Không chia sẻ được → dùng CMK + key policy cho account đích (snapshot, artifact bucket pipeline, backup copy, secret) | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) · [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) · [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) · [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 13 | 🔁 "**Replication = backup**" | CRR, global tables, Aurora Global nhân bản cả xoá nhầm lẫn mã hoá độc hại; cần backup bất biến/PIT | [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) · [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 14 | 🔁 "**Gateway endpoint** truy cập được từ on-prem / qua TGW, hoặc Interface endpoint cho S3 trong VPC" | Gateway endpoint chỉ trong VPC chứa nó (miễn phí); từ on-prem cần interface endpoint/proxy. Trong VPC: gateway rẻ hơn | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) · [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 15 | 🔁 "Tên AZ (`us-east-1a`) giống nhau giữa các account" | Ánh xạ khác nhau; dùng **AZ ID** (zonal RI cũng khớp theo AZ ID) | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) · [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 16 | 🔁 🆕 "**Audit Manager / CloudTrail Lake** là đáp án mặc định cho dự án mới" | AWS Audit Manager không nhận khách mới từ 30/4/2026; CloudTrail Lake từ 31/5/2026. Ưu tiên Config conformance pack, S3 + Athena/Security Lake (Backup Audit Manager là tính năng của AWS Backup, khác dịch vụ) | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 17 | 🔁 "**Detective** control tự sửa / bảo đảm residency" | Detective chỉ phát hiện; cần remediation (SSM Automation) hoặc preventive (SCP/control) | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 18 | 🔁 "**Multi-Region key** là DR vô hại" | MRK sao chép key material sang Region khác (xung đột residency) và là các key riêng với policy/alias riêng | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 19 | 🔁 "Dịch vụ **chỉ báo** (Inspector/Access Analyzer/GuardDuty) sửa hoặc ngăn" | Inspector chỉ quét (Patch Manager mới cài bản vá); Access Analyzer chỉ phát hiện/kiểm tra, ngăn chặn là SCP/RCP/policy | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 20 | 🔁 "**SCP** chặn được principal **ngoài** tổ chức" | SCP chỉ áp principal của member account; chặn người ngoài org vào tài nguyên → **RCP** | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |

# 2. Domain 1 — Thiết kế kiến trúc

## 2.1 Cloud-native, messaging, container, edge (Task 1.1)

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 21 | "SQS FIFO bảo đảm thứ tự **toàn queue**" | Chỉ trong từng message group; một group duy nhất mất song song và chạm trần throughput → `MessageGroupId` = customerId | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 22 | "Dedup FIFO chống trùng **vĩnh viễn**" | Chỉ trong cửa sổ **5 phút**; consumer vẫn phải idempotent | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 23 | "Chuyển tiếp sự kiện qua bus trung gian tới account thứ ba" | EventBridge **không** chuyển tiếp sự kiện nhận từ bus khác (`THIRD_ACCOUNT_HOP_DETECTED`) → hub-and-spoke | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 24 | "Step Functions Standard chạy vòng lặp vô hạn" | Trần **25.000 event** và 256 KiB payload/state → chia execution, Distributed Map | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 25 | 🆕 "Durable functions thay hoàn toàn Step Functions" | Hợp logic trong Lambda; Step Functions vẫn tốt cho điều phối nhiều dịch vụ AWS/trực quan. Durable: code deterministic ngoài step, không gọi cross-account | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 26 | "Dùng **App Mesh** cho ECS mới" | Hết hỗ trợ 30/09/2026 → Service Connect (ECS) hoặc VPC Lattice | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 27 | "Service Connect nối mọi dịch vụ giữa account/VPC" | Chỉ dịch vụ **ECS** cùng namespace/Region; trộn compute/nhiều VPC → **VPC Lattice** | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 28 | "ECR **basic** scanning đủ cho tuân thủ liên tục" | Basic chỉ OS, on-push/thủ công; cần **enhanced (Inspector)** — đổi mode làm mất kết quả cũ | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) · [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 29 | "CloudFront Functions đọc body / gọi database" | Không đọc body; chỉ một network call tới origin cấu hình sẵn → **Lambda@Edge** (us-east-1, số version) | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 30 | "WebSocket API Gateway giữ kết nối vô hạn" | Idle 10 phút, tối đa 2 giờ, frame 32 KB → heartbeat + reconnect | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 31 | "**Cognito group** đủ để cô lập tenant" | Group/attribute chỉ là danh tính; cô lập cần IAM động, RLS hoặc khoá riêng | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |
| 32 | "**HPA** sẽ thêm node" | HPA chỉ thêm pod; node do Cluster Autoscaler/Karpenter/Auto Mode (pod `Pending` = thiếu node autoscaler) | [1.1 Bẫy](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#bẫy-thường-gặp) |

## 2.2 GenAI (Task 1.2)

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 33 | 🆕 "Bật **Bedrock Agents** mới cho dự án" | Agents Classic ở maintenance, không nhận đăng ký mới → **AgentCore** | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 34 | 🆕 "Deny `aws-marketplace:Subscribe` để chặn một model" | Bedrock tự khởi tạo subscription lần gọi đầu; deny `bedrock:InvokeModel*` (SCP/IAM) | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 35 | 🆕 "SCP chặn vài Region nhưng vẫn dùng CRIS" | Nếu **một** Region đích bị chặn, request thất bại dù Region khác được phép | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 36 | 🆕 "SageMaker **Serverless** cho model cần GPU/VPC" | Serverless Inference không hỗ trợ GPU, MME, VPC config (theo docs hiện tại) | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 37 | 🆕 "Endpoint SageMaker một model **scale về 0** bình thường" | Cần inference component (hoặc async); scale từ 0 cần step scaling + alarm `NoCapacityInvocationFailures`, mất vài phút | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 38 | 🆕 "Batch transform: thêm instance thì **một file** nhanh hơn" | Mỗi file S3 chỉ do một instance xử lý | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 39 | 🆕 "OpenSearch vector dùng nmslib mà vẫn lọc metadata" | Phải là **faiss**; hybrid search chỉ với Aurora, OpenSearch Serverless, MongoDB | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |
| 40 | 🆕 "Hierarchical chunking trên **S3 Vectors**; Aurora vector store ở account khác" | Không khuyến nghị (giới hạn metadata mỗi vector); Aurora phải **cùng account** với KB | [1.2 Bẫy](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#bẫy-thường-gặp) |

## 2.3 Hybrid và mạng (Tasks 1.3, 1.4)

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 41 | "**LAG** đủ để chịu mất location" | LAG chỉ gộp link cùng location/thiết bị → cần 2 DX ở 2 location | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 42 | "Gắn **private VIF** vào TGW" | TGW dùng **transit VIF** qua DX gateway; private VIF chỉ tới VGW | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 43 | "**Hosted connection** có nhiều VIF/MACsec" | Chỉ 1 VIF, không MACsec → IPsec trên DX | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 44 | "**MACsec** mã hoá end-to-end" | Chỉ L2 trên cross-connect; end-to-end dùng IPsec/TLS | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 45 | "Hai VPC cùng gắn một **DX gateway** nói chuyện được" | DXGW không route giữa các association → TGW/peering | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 46 | "VPN prefix **cụ thể hơn** vẫn ưu tiên DX" | Longest prefix thắng trước mọi thứ → VPN prefix hẹp hơn sẽ thắng DX; failover cần BGP | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 47 | "VPN một tunnel/**một CGW** là đủ HA" | Hai tunnel nhưng một customer gateway vẫn là điểm lỗi → 2 CGW | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 48 | "**On-prem** hỏi thẳng VPC+2" | VPC+2 chỉ từ trong VPC → Resolver **inbound** endpoint | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 49 | "Outposts mất service link thì ngừng chạy" | Workload đang chạy vẫn chạy; mất khả năng điều khiển từ Region | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 50 | "**Peering** A–B, B–C nên A–C thông" | Không bắc cầu; cấm CIDR chồng lấn | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 51 | "**PrivateLink** cho provider gọi lại consumer / mọi giao thức" | Một chiều (consumer khởi tạo); TCP/UDP qua NLB/GWLB | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 52 | "Một **NAT gateway** cho cả 3 AZ là đủ HA" | NAT là zonal → mỗi AZ một NAT (và route cùng AZ) | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) · [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 53 | "Inspection VPC trên TGW không cần **appliance mode**" | Thiếu → kết nối đứt ngẫu nhiên (luồng không đối xứng theo AZ) | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 54 | "**SG** chặn được IP cụ thể; **WAF** gắn NLB" | SG chỉ allow (dùng NACL/WAF/Network Firewall); WAF không gắn NLB | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 55 | "**DNS64** bật là xong; Egress-only IGW cho IPv4" | Còn cần route `64:ff9b::/96` → NAT gateway; egress-only IGW chỉ IPv6 | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 56 | "Route 53 **failover** tức thì; geolocation không cần default" | Phụ thuộc TTL/cache (→ Global Accelerator); thiếu default record → không đáp án | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |
| 57 | "Route 53 health check kiểm tra ALB **nội bộ**" | Dùng health check theo CloudWatch alarm | [1.4 Bẫy](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#bẫy-thường-gặp) |

## 2.4 Dữ liệu (Task 1.5)

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 58 | "**Aurora Global Database** cho RPO = 0" | Bất đồng bộ, RPO tính bằng giây; chỉ **switchover** có kế hoạch đạt 0; RPO 0 liên Region → DynamoDB MRSC/Aurora DSQL | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 59 | Nhầm **switchover** với **failover** | "Primary Region is down" → failover (chấp nhận mất dữ liệu); switchover cần cluster khoẻ và đồng bộ | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 60 | "**Read replica** để HA" | Bất đồng bộ, promote thủ công; HA tự động → Multi-AZ; standby Multi-AZ instance không đọc được (Multi-AZ DB cluster thì có) | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 61 | "Global tables luôn cho **strong read** đa Region" | Mặc định MREC (eventual, last-writer-wins); strong cần **MRSC** (đúng 3 Region, không TTL/LSI/transactions) | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 62 | "**DAX** cho strongly consistent read" | DAX chỉ tăng tốc eventually consistent read; strong read bỏ qua cache; ghi qua global tables bỏ qua DAX | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 63 | "**Memcached** cho cache cần HA/persistence; ElastiCache thay DB chính" | Memcached không replication, bản node-based không backup; ElastiCache có thể mất ghi gần nhất → MemoryDB | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 64 | "Chia sẻ cột/hàng bằng **bucket policy**; grant từng bảng cho từng account" | Cần Lake Formation (RAM + **LF-Tags**) và resource link ở account nhận | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 65 | 🆕 "**Governed tables** cho ACID trên data lake" | Đã ngừng → Apache Iceberg (S3 Tables) | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 66 | "Kinesis on-demand **vô hạn tức thì**; MSK Serverless với ACL/mTLS" | Chỉ ~2× đỉnh 30 ngày (hot key vẫn quá tải shard); MSK Serverless chỉ IAM auth | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| 67 | "S3 eventual consistency / phải random prefix; EBS dùng xuyên AZ" | Đã lỗi thời (strong consistency); EBS mặc định thuộc một AZ, Multi-AZ volume chỉ là bản dự phòng → dùng chung nhiều AZ thì EFS/FSx Multi-AZ | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |

# 3. Domain 2 — Bảo mật và governance

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 68 | "IAM user + access key cho server on-prem" | Khoá dài hạn → **Roles Anywhere** (X.509) hoặc OIDC | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 69 | "**Cognito identity pool** để đăng nhập; user pool trả credentials AWS" | Identity pool chỉ đổi token lấy credentials; user pool trả **JWT** | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 70 | "**Pod Identity** luôn tốt hơn IRSA" | Không trên Fargate/Windows/EKS Anywhere/Outposts; role association phải cùng account cluster (`targetRoleArn` cho cross-account) | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 71 | "**Permissions boundary** / endpoint policy / SCP cấp quyền" | Chỉ là trần/lọc; không có identity policy cho phép thì vẫn bị từ chối | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) · [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| 72 | "**ExternalId** là mật khẩu" | Không bí mật; chống confused deputy, do bên thứ ba sinh, duy nhất mỗi khách | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 73 | "Deny `aws:PrincipalOrgID`" quên dịch vụ AWS | Log delivery dùng service principal → `aws:PrincipalIsAWSService` hoặc `aws:SourceOrgID` | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 74 | "OIDC CI/CD không giới hạn `sub`; SCIM token vĩnh viễn" | Repo nào của nền tảng CI cũng assume được; SCIM token hết hạn sau 1 năm, đồng bộ dừng im lặng | [2.1 Bẫy](../D2-bao-mat-governance/2.1-identity-federation.md#bẫy-thường-gặp) |
| 75 | "**Rotation hằng năm** mã hoá lại dữ liệu; auto rotation cho mọi loại khoá" | Chỉ đổi key material hiện tại; auto rotation chỉ symmetric `AWS_KMS` (asymmetric/HMAC/custom store → thủ công) | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) |
| 76 | "IAM policy đủ để dùng KMS key **cross-account**" | Cần cả key policy (account chủ key) và IAM (account dùng), dùng **key ARN** | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) |
| 77 | "**XKS** an toàn hơn nên luôn chọn; imported key material = AWS không thấy khoá" | Docs cảnh báo rủi ro sẵn sàng/độ trễ; để AWS không giữ khoá cần XKS, không phải import | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 78 | "**ACM** cert gắn EC2; imported cert tự gia hạn; CloudFront dùng cert Region bất kỳ" | EC2 → exportable cert hoặc terminate ở ELB; import không tự gia hạn; CloudFront cần **us-east-1** | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) |
| 79 | 🆕 "Bật policy PQ là mọi client được bảo vệ; dùng ML-DSA/ML-KEM để mã hoá S3/EBS" | Hybrid PQ chỉ với TLS 1.3 + client hỗ trợ; dịch vụ tích hợp chỉ dùng **symmetric** CMK | [2.2 Bẫy](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#bẫy-thường-gặp) |
| 80 | "Gỡ `FullAWSAccess` / allow list chỉ ở một cấp" | Allow list cần Allow ở **mọi cấp**; thiếu thì account bị chặn toàn bộ | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| 81 | "Bật trusted access là đủ để **RAM** chia sẻ trong org; Config **aggregator** triển khai rule" | Phải `enable-sharing-with-aws-organization`; aggregator chỉ đọc → org config rule/conformance pack | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| 82 | "**Maintenance window** vá cả organization; Inspector tự vá; Security Hub CSPM không cần Config" | Một task chỉ trong một account-Region (dùng Quick Setup patch policy); Inspector chỉ quét; CSPM cần Config | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| 83 | "Chọn Region EU là đủ residency; **Security Hub cross-Region aggregation** vô hại" | Còn replication, MRK, CRIS, aggregation Region; aggregation sao chép finding sang home Region | [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| 84 | 🆕 "Gắn guardrail trong code là đủ tuân thủ; Bedrock policy cộng dồn như SCP" | Cần ép bằng IAM key/enforcement; Bedrock policy là declarative → **một effective policy** (`DescribeEffectivePolicy`); guardrail phải version số, tạo ở **mọi Region** ép | [2.5 Bẫy](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#bẫy-thường-gặp) |
| 85 | 🆕 "Dùng **system prompt** để cấm agent hành động nguy hiểm; Automated Reasoning để enforcement" | Prompt injection vượt được → Gateway/Policy/HITL; Automated Reasoning không hỗ trợ enforcement | [2.5 Bẫy](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#bẫy-thường-gặp) |
| 86 | 🆕 "`.waitForTaskToken` trong Express; token từ account khác; không heartbeat" | Chỉ Standard; principal phải cùng account; thiếu heartbeat/timeout → chờ tới 1 năm | [2.5 Bẫy](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#bẫy-thường-gặp) |

# 4. Domain 3 — Tối ưu chi phí

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 87 | "**Savings Plans** đặt trước công suất" | Chỉ giảm giá theo cam kết $/giờ → ODCR/zonal RI/Capacity Blocks để giữ chỗ | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 88 | "Cam kết bằng mức **trung bình**; mua cam kết trước rightsizing" | Cam kết bằng **nền tối thiểu** (commitment giờ nào hết giờ đó); rightsizing trước | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 89 | "EC2 Instance SP cho kế hoạch sang Graviton/Fargate" | Gắn family + Region; **Compute SP** mới giữ lợi ích | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 90 | "**Spot** cho DB chính / job không checkpoint" | Thu hồi sau 2 phút báo trước → mất dữ liệu/việc | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 91 | "RDS RI/Database SP giảm cả giấy phép SQL Server" | Không size flexibility cho SQL Server/Oracle LI; chỉ giảm phần instance | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) · [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 92 | "Capacity Blocks huỷ được khi xong sớm; ODCR để trống không tốn" | Không huỷ, trả trước, SP/RI không áp; ODCR tính On-Demand dù không dùng | [3.1 Bẫy](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#bẫy-thường-gặp) |
| 93 | "**TGW luôn rẻ hơn peering**; tắt cross-zone ALB để giảm phí" | Traffic lớn giữa hai VPC → peering; ALB cross-zone không tính phí inter-AZ (NLB bật mới tính) | [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 94 | "**CRIS** tốn thêm phí liên Region" | Không phụ phí định tuyến; global còn rẻ hơn ~10% (sai ở residency) | [3.2 Bẫy](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#bẫy-thường-gặp) |
| 95 | "Gắn tag là có báo cáo; Cost Explorer real-time" | Phải **activate** cost allocation tag (management account; backfill 12 tháng); dữ liệu làm mới ≥ 24 giờ | [3.3 Bẫy](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 96 | "Budgets action ở management account dừng EC2 account khác; AI budget chặn mọi thứ" | Action chỉ trong account đặt budget; không chặn PT/batch đã chạy, không áp management account | [3.3 Bẫy](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 97 | 🆕 "CloudWatch token metric = hoá đơn; một role chung cho proxy LLM vẫn chargeback theo người" | Metric là số token để giám sát; đô la ở IAM principal attribution/application inference profile; cần assume role theo người/tenant hoặc request metadata | [3.3 Bẫy](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#bẫy-thường-gặp) |
| 98 | "Lifecycle chuyển object **nhỏ** sang IA/Glacier; xoá sớm vẫn rẻ" | Object < 128 KB mặc định không chuyển, phí transition/metadata; xoá trước thời gian tối thiểu (30/90/180 ngày) vẫn bị tính | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 99 | "gp2 vẫn ổn; **io2** cho mọi DB; Fast Snapshot Restore bật mãi" | gp3 rẻ hơn ~20% và tới 80.000 IOPS; io2 chỉ khi sub-ms/99,999%/Multi-Attach/IOPS vượt gp3; FSR tính DSU-giờ mỗi snapshot mỗi AZ | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 100 | "DynamoDB **on-demand** cho tải ổn định cao; reserved cho bảng IA" | On-demand đắt ~3,5× provisioned dùng đủ; Standard-IA không hỗ trợ reserved capacity | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 101 | "Aurora **I/O-Optimized** luôn tốt; Serverless pause cho DB có RDS Proxy" | Chỉ lợi khi I/O ≥ ~25% chi phí; RDS Proxy/Global primary ngăn auto-pause | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 102 | "Backup cold storage cho mọi dịch vụ; DLM xoá snapshot thủ công" | Chỉ một số resource (RDS/Aurora không có), cold ≥ 90 ngày; DLM chỉ quản snapshot do chính nó tạo | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |
| 103 | "Log group không đặt retention cũng ổn; đổi class log sau khi tạo" | Mặc định không hết hạn; class không đổi được; metric filter/EMF không hỗ trợ class IA | [3.4 Bẫy](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#bẫy-thường-gặp) |

# 5. Domain 4 — Resilience và migration

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 104 | "Dùng **DMS** để chuyển schema phức tạp" | DMS chỉ tạo bảng/khoá chính; stored procedure/view/trigger cần Schema Conversion/SCT | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 105 | "**Agentless** để thấy tiến trình/server vật lý" | Agentless Collector chỉ VM VMware, không nhìn vào trong VM → Discovery Agent | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 106 | Quên **CDC prerequisites** | Supplemental logging / binlog ROW / `wal_level=logical`, nếu không chỉ full load | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 107 | "**MGN** để chuyển DB và đổi engine; rehost giảm vận hành" | MGN chép nguyên server; giảm vận hành/đổi engine cần replatform/DMS | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 108 | "**DataSync** thay File Gateway; Storage Gateway thay DataSync để migrate" | DataSync = chuyển theo task, verify; Gateway = truy cập liên tục | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) · [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| 109 | "100 TB qua 1 Gbps xong cuối tuần" | ≈ 11–12 ngày liên tục ở 80% hiệu suất → tính thời gian truyền | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 110 | 🆕 "Mainframe Modernization (managed runtime) / Migration Hub-ADS là mặc định" | Mainframe Modernization đóng khách mới (→ AWS Transform for mainframe); Migration Hub/ADS đóng khách mới 07/11/2025, dừng 31/03/2027 (→ AWS Transform) | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 111 | "Route 53 **weighted** để strangler theo đường dẫn" | DNS không định tuyến theo path → ALB/API Gateway/CloudFront | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| 112 | "Cập nhật bản ghi Route 53 **thủ công** khi thảm hoạ; Route 53 cho 'không phụ thuộc DNS cache'" | Control plane có thể sự cố → health check/**ARC routing control** (data plane); không cache DNS/IP tĩnh → Global Accelerator | [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 113 | "Pilot light khi đề nói 'phục vụ lưu lượng ngay'" | Đó là **warm standby**; pilot light cần bật tầng ứng dụng | [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 114 | "**Resilience Hub** thực hiện failover; **DRS** cho RDS/Aurora" | Resilience Hub chỉ đánh giá/khuyến nghị; DRS dành cho server (DB managed dùng Global Database/replica) | [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 115 | "Active/active mà bỏ qua capacity/quota; quên 'thứ phụ'" | Mất một Region, Region còn lại chịu 100% (ODCR, quota); sao chép KMS key, secret, AMI, ECR, cert ACM, SSM parameter | [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 116 | 🆕 "Readiness check còn dùng cho dự án mới; EBS PV tự di chuyển cross-Region trong EKS" | Readiness check đóng khách mới 30/04/2026 (→ Region switch); PV cần EFS replication/AWS Backup/Velero | [4.2 Bẫy](../D4-resilience-migration/4.2-disaster-recovery.md#bẫy-thường-gặp) |
| 117 | "**Governance mode** cho 'không ai kể cả root'; bật Vault Lock compliance vội" | Phải compliance; sau grace time không ai (kể cả AWS) gỡ được — kiểm tra kỹ, grace ≥ 3 ngày | [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) |
| 118 | "Object Lock không cần Versioning; **Recycle Bin** ngăn xoá" | Object Lock cần versioning (delete marker vẫn tạo được); Recycle Bin chỉ cho khôi phục | [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) |
| 119 | "Backup cùng account với dữ liệu; Vault Lock chặn `ModifySnapshotAttribute`" | Account bị chiếm là mất cả backup → account cách ly; Vault Lock không chặn EC2 API đó → cần SCP/IAM | [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) |
| 120 | "FIS không cần **stop condition**; EC2 auto recovery cho lỗi OS/ứng dụng" | Stop condition là guardrail bắt buộc; auto recovery chỉ system status check (lỗi instance → reboot/ASG) | [4.3 Bẫy](../D4-resilience-migration/4.3-business-continuity.md#bẫy-thường-gặp) |

# 6. Domain 5 — Vận hành và tự động hoá

| # | Bẫy | Thực tế | Nguồn |
|---|---|---|---|
| 121 | "**cdk-nag** bảo vệ toàn tổ chức; **Hooks** chặn cả tạo bằng console" | cdk-nag chỉ khi `cdk synth` có Aspect; Hooks chỉ thao tác CloudFormation/Cloud Control API → tạo tay cần SCP (`aws:CalledVia`) | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 122 | "`NoEcho` mã hoá mật khẩu; dynamic reference dùng mọi nơi" | NoEcho chỉ che; dynamic ref không dùng trong `UserData`/`Init`, tối đa 60/template | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 123 | "**Detect drift** là sửa drift; chạy trên stack cha gồm nested" | Phát hiện ≠ khắc phục (`REVERT_DRIFT`/import); phải chạy từng nested stack | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 124 | "StackSets service-managed vào **management account**; auto-deployment với self-managed" | Không triển khai vào management account; auto-deployment chỉ service-managed | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 125 | "Cross-stack **Export** chia sẻ giữa Region/account; `DeletionPolicy` đủ khi replacement" | Chỉ cùng account + Region; cần thêm `UpdateReplacePolicy` | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 126 | "**Parameter Store** tự xoay secret" | Không có rotation tích hợp → Secrets Manager | [5.1 Bẫy](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 127 | "Alias KMS dùng được trong action cross-account; trust cả `root`" | Alias chỉ ở account tạo key → dùng key ID/ARN; trust đúng role pipeline | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 128 | "CodePipeline tự build/deploy; ký **tag** image là đủ" | Chỉ điều phối (CodeBuild/CodeDeploy làm việc); ký **digest** vì tag có thể bị trỏ lại | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 129 | 🆕 "Lambda code signing áp dụng cho **container image**; ký xong khỏi quét" | Chỉ gói .zip; image dùng Notation/ECR signing; chữ ký không nói image không có lỗ hổng | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 130 | "Blue/green miễn phí, không lo dữ liệu; Route 53 weighted rollback tức thì" | Gấp đôi tài nguyên tạm, schema là phần khó; TTL làm rollback chậm (ALB weighted TG nhanh hơn) | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 131 | "**Rolling** không giảm dung lượng; Beanstalk blue/green là deployment policy" | Rolling thường giảm (→ additional batch/immutable); blue/green = swap CNAME, tách RDS khỏi môi trường | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 132 | "CodeDeploy in-place rollback tức thì" | Là **triển khai lại** bản tốt gần nhất; chỉ blue/green đổi traffic về ngay | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 133 | 🆕 "**Bedrock Evaluations** thay Guardrails; human evaluation cho mọi build" | Evaluations đo chất lượng trước/trong phát hành, Guardrails chặn lúc chạy; human chậm → LLM-judge/programmatic cho CI | [5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp) |
| 134 | "**OAM** để lưu log tập trung cho kiểm toán; centralization rule chuyển cả log cũ" | OAM không sao chép dữ liệu; rule chỉ log **mới**; export task là batch (tới ~12 giờ) | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 135 | "Subscription filter trên log class **IA**; cross-Region destination" | Không hỗ trợ (cả metric filter); log group và destination phải cùng Region | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 136 | 🆕 "**X-Ray SDK** cho workload mới" | SDK/daemon maintenance từ 25/02/2026 → OpenTelemetry/ADOT | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 137 | "**RUM** thay canary khi không có người dùng; SLO 100%; SLO period-based cho tải biến động" | RUM cần người dùng thật; SLO 100% = error budget 0; request-based phản ánh đúng hơn | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 138 | "Alarm tạo xong chắc có người nhận" | CloudWatch không kiểm tra action; SNS topic bị xoá/thiếu quyền KMS → cảnh báo mất | [5.3 Bẫy](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#bẫy-thường-gặp) |
| 139 | "ASG giữ nguyên IP/ID khi host lỗi; ASG tự thay instance treo" | ASG thay bằng instance **mới** (→ EC2 auto recovery); phải bật health check loại **ELB** | [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |
| 140 | "`RequestCount`/`ApproximateNumberOfMessagesVisible` làm metric target tracking; predictive cũng scale in" | Không tỉ lệ theo số instance (→ `ALBRequestCountPerTarget`/backlog per instance); predictive chỉ scale out, cần ≥ 24 giờ dữ liệu | [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |
| 141 | "Retry không giới hạn / ở mọi tầng; runbook tự sửa không rate control" | Cần backoff + jitter + trần số lần + idempotent; retry nhân số lần gọi; fleet-wide cần concurrency, error threshold, approval | [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |
| 142 | "ECS circuit breaker với CodeDeploy blue/green; EventBridge giao tuyệt đối" | Circuit breaker chỉ controller `ECS` (rolling); EventBridge thử 24 giờ/185 lần rồi bỏ nếu không có DLQ | [5.4 Bẫy](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#bẫy-thường-gặp) |

# 7. Dịch vụ đã đóng khách mới hoặc hết hỗ trợ

Danh sách "tên quen nhưng đáp án sai cho thiết kế mới" (trạng thái theo file nguồn, tháng 12/2026). Chỉ chọn khi đề nêu rõ ngữ cảnh khách hàng hiện hữu hoặc làm phương án so sánh.

| Dịch vụ/tính năng | Trạng thái | Thay thế | Nguồn |
|---|---|---|---|
| AWS App Mesh | Hết hỗ trợ 30/09/2026 | ECS Service Connect, VPC Lattice | [1.1 §7.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#71-ba-công-cụ-ba-phạm-vi) |
| Bedrock Agents (Classic) | Maintenance, không nhận đăng ký mới | AgentCore | [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) |
| FSx File Gateway | Không mở cho khách mới (từ 10/2024) | S3 File Gateway, FSx trực tiếp | [1.3 Bẫy](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#bẫy-thường-gặp) |
| Lake Formation governed tables | Ngừng hỗ trợ | Apache Iceberg / S3 Tables | [1.5 Bẫy](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#bẫy-thường-gặp) |
| AWS Audit Manager | Không nhận khách mới từ 30/4/2026 | Config conformance pack, Backup Audit Manager (tính năng AWS Backup) | [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| CloudTrail Lake | Không nhận khách mới từ 31/5/2026 | S3 + Athena, Security Lake | [2.3 Bẫy](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#bẫy-thường-gặp) |
| AWS Mainframe Modernization (managed runtime) | Đóng khách mới | AWS Transform for mainframe | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| Migration Hub, Application Discovery Service | Đóng khách mới 07/11/2025, dừng 31/03/2027 | AWS Transform | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| DMS Fleet Advisor | Ngừng hỗ trợ 20/05/2026 | Migration Evaluator | [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |
| ARC readiness check | Đóng khách mới 30/04/2026 | ARC Region switch | [4.2 §4.4](../D4-resilience-migration/4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| MGN agentless replication (vCenter Client) | Hết hỗ trợ 15/12/2027, không dùng cho triển khai mới | Agent-based, AWS Transform for VMware | [4.1 §2.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#23-điểm-cần-nhớ-cho-đề-thi) |
| X-Ray SDK/daemon | Maintenance từ 25/02/2026 (chỉ vá bảo mật) | OpenTelemetry/ADOT | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) |
| Systems Manager Incident Manager | Đóng khách mới từ 07/11/2025 | OpsCenter + Automation, công cụ on-call đối tác | [5.3 §4.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#43-tình-trạng-incident-manager-và-các-công-cụ-quản-lý-sự-cố-đã-kiểm-tra-docs) |
| Snow Family, Macie, IoT, WorkSpaces... | Ngoài phạm vi C03 | Chỉ xuất hiện làm phương án nhiễu | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) · [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |

Ghi chú: CodeCommit **đã mở lại** cho khách mới (11/2025) và vẫn nằm trong exam guide C03 — đừng loại nó chỉ vì tin cũ về việc ngừng ([5.2 Bẫy](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#bẫy-thường-gặp)).

---

## ✅ Cách dùng X4

Trước khi chốt đáp án, hỏi 4 câu: (1) phương án này **phát hiện hay ngăn chặn**? (2) nó **cấp quyền hay chỉ giới hạn**? (3) có **ngoại lệ phạm vi** (management account, Region, cùng account, dịch vụ global, hosted connection, Fargate...)? (4) dịch vụ này **còn nhận khách mới** không (mục 7)?

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
