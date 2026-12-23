# 🧭 Domain 5 — Operational Excellence and Automation: tổng quan
> Domain 5 (20% điểm) · 4 task · 21 skill (8 skill mới ở C03) · Exam guide SAP-C03: "Operational Excellence and Automation"

Tài liệu này là **bản đồ** của Domain 5: nên đọc nó trước, rồi đọc lần lượt bốn file task ([5.1](5.1-infrastructure-as-code.md), [5.2](5.2-cicd-devsecops.md), [5.3](5.3-observability.md), [5.4](5.4-tu-dong-hoa-van-hanh.md)). Nó không lặp lại kiến thức chi tiết, chỉ cho bạn thấy các task nối với nhau thế nào, đề hay hỏi gì và bẫy nằm ở đâu.

## 1. Mục đích và trọng số của domain

Domain 5 kiểm tra câu hỏi: **"Hạ tầng và ứng dụng của bạn được tạo ra, phát hành, quan sát và tự phục hồi bằng quy trình tự động, có kiểm soát và đo được hay chưa?"** Ở mức Professional, đề không hỏi "CloudFormation là gì" mà hỏi:

- làm sao **ép** một chính sách lên hàng trăm account mà không phụ thuộc kỷ luật của từng đội (Hooks, SCP, StackSets);
- làm sao phát hành bản mới **an toàn**: artifact đã quét, đã ký, đi qua nhiều account, có rollback tự động;
- làm sao **nhìn thấy** hệ thống khi log, metric, trace nằm rải rác ở nhiều account/Region, và đo bằng SLO thay vì cảm tính;
- làm sao để **tự động hoá phản ứng** (scale, thay thế, runbook) mà không biến tự động hoá thành nguồn sự cố mới.

| Số liệu | Giá trị |
|---|---|
| Trọng số | **20%** nội dung tính điểm |
| Số câu ước tính | 20% × 65 câu tính điểm ≈ **13 câu** (10 câu không tính điểm trộn ngẫu nhiên, bạn không biết câu nào) |
| Số task / skill | 4 task / 21 skill (5.1: 4 · 5.2: 5 · 5.3: 7 · 5.4: 5) |
| Skill mới ở C03 | 8: 5.2.2, 5.2.3, 5.2.4, 5.3.2, 5.3.5, 5.3.6, 5.4.2, 5.4.5 |
| Điểm đỗ | 750/1000 (tính theo thang điểm chuẩn hoá, không phải 750/1000 câu) |

### 1.1 Vì sao nói "domain hoàn toàn mới"

Ở C02 **không có domain vận hành riêng**. Phần "Continuous Improvement for Existing Solutions" (25%) của C02 đã bị tách ra và rải vào D2, D3, D4, D5 của C03. Các mảnh của Domain 5 đến từ nhiều nơi (theo bảng đối chiếu trong `raw/exam-guide/c02-vs-c03.md`):

| Task C03 | Gốc ở C02 | Phần mới hoàn toàn ở C03 |
|---|---|---|
| 5.1 Infrastructure as code | triển khai đa account/đa Region (C02 1.4); IaC khai báo/mệnh lệnh (C02 2.1); policy as code, secret trong IaC (C02 3.2) | Không skill nào đánh dấu mới, nhưng được **gom thành một task riêng** và nghiêng về policy as code/drift |
| 5.2 CI/CD và DevSecOps | CI/CD tự động build/deploy (C02 2.1) | **Quét + ký artifact**, **pipeline đa account/đa Region** (role delegation, artifact promotion), **đánh giá ứng dụng AI** (Bedrock Evaluations) |
| 5.3 Observability | gom log đa account bằng subscription (C02 1.4); metric/log/trace (C02 3.1); SLO (C02 3.3) | **Monitor container** (Container Insights), **monitor AI/ML** (model, agent, drift), **trải nghiệm người dùng** (Synthetics, RUM) |
| 5.4 Tự động hoá vận hành | auto scaling target tracking/predictive (C02 2.4); health monitoring, capacity planning (C02 3.1) | **Remediation có ràng buộc an toàn** (circuit breaker, rate limit, bulkhead, backoff), **runbook và incident response tự động** |

Hệ quả cho cách học: nếu bạn ôn bằng tài liệu C02, bạn sẽ có nền cho 13 skill "không mới" nhưng **thiếu** toàn bộ phần "an toàn và có kiểm soát" (quét/ký, SLO, remediation có rào chắn) và phần AI/container/trải nghiệm người dùng. Thêm nữa, vài dịch vụ đã đổi trạng thái (Incident Manager, Change Manager, Model Monitor đóng cho khách hàng mới; X-Ray SDK/daemon vào maintenance mode; CodeCommit mở lại) — xem mục 6.

## 2. Bản đồ: task → file → skill → dịch vụ chính

| Skill | Nội dung (tóm tắt) | Mới? | Nằm ở | Dịch vụ/khái niệm then chốt |
|---|---|---|---|---|
| 5.1.1 | IaC khai báo và mệnh lệnh | Không | [5.1 §1](5.1-infrastructure-as-code.md#1-iac-khai-báo-và-mệnh-lệnh-cloudformation-và-aws-cdk) | CloudFormation, CDK (synth, bootstrap, Aspects), SAM, change set, DeletionPolicy, IaC generator, resource import |
| 5.1.2 | Policy as code: validate, enforce, remediate drift | Không | [5.1 §2](5.1-infrastructure-as-code.md#2-policy-as-code-validate-enforce-và-remediate-drift) | CloudFormation Hooks, Guard, cdk-nag, Config rule (proactive/detective), SCP, drift detection, drift-aware change set |
| 5.1.3 | Secret trong mã hạ tầng | Không | [5.1 §3](5.1-infrastructure-as-code.md#3-quản-lý-secret-trong-mã-hạ-tầng) | Secrets Manager, Parameter Store, dynamic reference, `ManageMasterUserPassword` |
| 5.1.4 | Đa account, đa Region | Không | [5.1 §4](5.1-infrastructure-as-code.md#4-triển-khai-đa-account-và-đa-region-stacksets) | StackSets (service-managed, auto-deployment, delegated admin, operation preferences) |
| 5.2.1 | Orchestrate build và deploy | Không | [5.2 §1](5.2-cicd-devsecops.md#1-orchestration-codepipeline-codebuild-codedeploy-codecommit) | CodePipeline V2, CodeBuild, CodeDeploy, CodeArtifact, CodeCommit, CodeConnections |
| 5.2.2 | Quét lỗ hổng và ký artifact | **Có** | [5.2 §2](5.2-cicd-devsecops.md#2-quét-bảo-mật-và-ký-artifact-trong-pipeline), [§3](5.2-cicd-devsecops.md#3-bảo-vệ-chính-pipeline-và-chuỗi-cung-ứng-phần-mềm) | ECR basic/enhanced scanning, Inspector (SBOM + Scan API), AWS Signer, Notation, ECR managed signing |
| 5.2.3 | Pipeline đa account/đa Region | **Có** | [5.2 §4](5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion) | role cross-account, KMS CMK cho artifact, `roleArn`, artifact promotion theo digest, CDK Pipelines |
| 5.2.4 | Đánh giá ứng dụng AI/ML | **Có** | [5.2 §6](5.2-cicd-devsecops.md#6-đánh-giá-ứng-dụng-aiml-và-kiểm-chứng-đầu-ra-amazon-bedrock-evaluations) | Bedrock Evaluations (programmatic, LLM-as-a-judge, human, RAG) |
| 5.2.5 | Triển khai có rollback | Không | [5.2 §5](5.2-cicd-devsecops.md#5-chiến-lược-triển-khai-có-rollback-blue-green-canary-linear-rolling) | blue/green, canary, linear, rolling, Beanstalk policies, ECS blue/green, AppConfig |
| 5.3.1 | Metric, log, trace chuẩn hoá | Không | [5.3 §1](5.3-observability.md#1-metrics-logs-traces-bằng-instrumentation-chuẩn-hoá-skill-531) | CloudWatch agent, EMF, X-Ray, ADOT/OpenTelemetry, Application Signals |
| 5.3.2 | Monitor container | **Có** | [5.3 §2](5.3-observability.md#2-monitor-ứng-dụng-container-skill-532) | Container Insights (ECS/EKS), enhanced observability, EKS add-on |
| 5.3.3 | Gom log đa account | Không | [5.3 §3](5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533) | OAM, log centralization rules, subscription filter, log class, S3 tiering |
| 5.3.4 | Cảnh báo | Không | [5.3 §4](5.3-observability.md#4-cảnh-báo-alerting-skill-534) | metric/composite/anomaly alarm, SNS, EventBridge, OpsCenter |
| 5.3.5 | Monitor AI/ML | **Có** | [5.3 §5](5.3-observability.md#5-monitor-workload-aiml-skill-535) | metric `AWS/Bedrock`, invocation logging, AgentCore Observability, drift (SageMaker) |
| 5.3.6 | Trải nghiệm người dùng | **Có** | [5.3 §6](5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536) | Synthetics canary, RUM, Internet Monitor |
| 5.3.7 | SLO | Không | [5.3 §7](5.3-observability.md#7-service-level-objectives-slo-skill-537) | Application Signals SLO, error budget, burn rate alarm |
| 5.4.1 | Health, capacity, phản ứng vận hành | Không | [5.4 §1](5.4-tu-dong-hoa-van-hanh.md#1-giám-sát-sức-khoẻ-lập-kế-hoạch-năng-lực-phản-ứng-vận-hành-skill-541) | CloudWatch alarm, EventBridge, AWS Health, Service Quotas |
| 5.4.2 | Remediation có ràng buộc | **Có** | [5.4 §2](5.4-tu-dong-hoa-van-hanh.md#2-remediation-có-kiểm-soát-và-ràng-buộc-an-toàn-skill-542) | backoff + jitter, circuit breaker, bulkhead, rate limit, rate control |
| 5.4.3 | Auto scaling theo metric/lịch | Không | [5.4 §3](5.4-tu-dong-hoa-van-hanh.md#3-chính-sách-auto-scaling-theo-metric-và-theo-lịch-skill-543) | target tracking, step, scheduled, predictive, warm pool, lifecycle hook, instance refresh |
| 5.4.4 | Phục hồi lỗi tự động | Không | [5.4 §4](5.4-tu-dong-hoa-van-hanh.md#4-phục-hồi-lỗi-tự-động-bằng-health-check-và-chiến-lược-thay-thế-skill-544) | EC2 auto recovery, ASG health check, ECS/EKS, Lambda retry |
| 5.4.5 | Runbook, incident response | **Có** | [5.4 §5](5.4-tu-dong-hoa-van-hanh.md#5-runbook-và-phản-ứng-sự-cố-skill-545) | Systems Manager Automation, Run Command, State Manager, Patch Manager, OpsCenter |

Ranh giới sở hữu (theo [PLAN](../PLAN.md)): Inspector toàn tổ chức và Patch Manager nằm ở [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md); ECR lifecycle, scaling Lambda/HPA/Karpenter ở [Task 1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md); Backup/FIS/chaos ở [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md); DR failover ở [Task 4.2](../D4-resilience-migration/4.2-disaster-recovery.md); guardrails/human-in-the-loop AI ở [Task 2.5](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md).

## 3. Bức tranh chung: một vòng đời vận hành khép kín

```mermaid
flowchart LR
    IAC["5.1 Tạo bằng mã<br/>CloudFormation / CDK<br/>Hooks, SCP, StackSets"] --> PIPE["5.2 Phát hành<br/>build once, quét, ký,<br/>promote, canary / blue-green"]
    PIPE --> RUN["Workload chạy<br/>EC2 / ECS / EKS / Lambda / Bedrock"]
    RUN --> OBS["5.3 Quan sát<br/>metric, log, trace, RUM,<br/>SLO + burn rate"]
    OBS --> ALM["Alarm / EventBridge"]
    ALM --> AUTO["5.4 Phản ứng tự động<br/>scale, thay thế, runbook<br/>(có rào chắn an toàn)"]
    AUTO --> RUN
    ALM -. "rollback theo alarm" .-> PIPE
    OBS -. "drift / lệch cấu hình" .-> IAC
```

Câu hỏi thi đa số nằm ở **các mũi tên** (chuyển giao giữa các khối), ví dụ: "alarm nào kích hoạt rollback của pipeline", "log của pipeline đi đâu", "runbook sửa drift của IaC", chứ ít khi nằm trong một dịch vụ đơn lẻ.

## 4. Các vùng quyết định hay ra nhất

| Vùng quyết định | Chọn giữa | Chìa khoá phân biệt | File |
|---|---|---|---|
| Ép chính sách IaC | Hooks / cdk-nag / SCP / Config rule | **Trước khi tạo** + mọi nguồn CFN → Hooks; chỉ app CDK → cdk-nag; chặn tạo tay → SCP/IAM; phát hiện sau → Config | [5.1 §2](5.1-infrastructure-as-code.md#2-policy-as-code-validate-enforce-và-remediate-drift) |
| Nhiều account | StackSets service-managed / self-managed / pipeline | account mới tự nhận → service-managed + auto-deployment; đích gồm management account hoặc account ngoài org → self-managed | [5.1 §4](5.1-infrastructure-as-code.md#4-triển-khai-đa-account-và-đa-region-stacksets) |
| Secret | Secrets Manager / Parameter Store / IAM auth | rotation, replica, resource policy → Secrets Manager; cấu hình rẻ → Parameter Store; không muốn mật khẩu → IAM | [5.1 §3](5.1-infrastructure-as-code.md#3-quản-lý-secret-trong-mã-hạ-tầng) |
| Pipeline đa account | `roleArn` cross-account / CDK Pipelines / StackSets | lỗi giải mã artifact → CMK thay `aws/s3`; ứng dụng CDK → CDK Pipelines + `--trust` | [5.2 §4](5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion) |
| Bảo vệ chuỗi cung ứng | quét basic / enhanced / SBOM; ký Lambda / ký image | Lambda zip → code signing; image → Notation/ECR managed signing + admission controller; quét liên tục → enhanced | [5.2 §2](5.2-cicd-devsecops.md#2-quét-bảo-mật-và-ký-artifact-trong-pipeline) |
| Chiến lược phát hành | all-at-once / rolling / immutable / blue-green / canary / linear / feature flag | rollback nhanh nhất → blue/green; thử % traffic → canary/linear; tách release khỏi deploy → AppConfig | [5.2 §5](5.2-cicd-devsecops.md#5-chiến-lược-triển-khai-có-rollback-blue-green-canary-linear-rolling) |
| Gom log | OAM / centralization rule / subscription filter / export task | chỉ **xem** → OAM; **bản sao** cả org vào CloudWatch → centralization rule; đích S3/SIEM real-time → subscription; một lần → export | [5.3 §3](5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533) |
| Trace | X-Ray SDK / OpenTelemetry (ADOT, CloudWatch agent) | dịch vụ mới → OpenTelemetry; SDK/daemon X-Ray là maintenance | [5.3 §1](5.3-observability.md#1-metrics-logs-traces-bằng-instrumentation-chuẩn-hoá-skill-531) |
| Trải nghiệm người dùng | Synthetics / RUM | không có traffic mà vẫn phát hiện → Synthetics; người dùng thật theo trình duyệt/khu vực → RUM | [5.3 §6](5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536) |
| Mục tiêu độ tin cậy | SLO period-based / request-based; burn rate | lưu lượng biến động → request-based; ngưỡng burn rate = % ngân sách × interval / look-back | [5.3 §7](5.3-observability.md#7-service-level-objectives-slo-skill-537) |
| Scaling | target tracking / scheduled / predictive / warm pool | biết giờ → scheduled; chu kỳ + boot chậm → predictive + target tracking (+ warm pool); hàng đợi → backlog per instance | [5.4 §3](5.4-tu-dong-hoa-van-hanh.md#3-chính-sách-auto-scaling-theo-metric-và-theo-lịch-skill-543) |
| Phục hồi | EC2 auto recovery / ASG health check / ECS circuit breaker | giữ ID+IP → auto recovery; ứng dụng treo → ASG health check loại ELB; deployment container hỏng → circuit breaker | [5.4 §4](5.4-tu-dong-hoa-van-hanh.md#4-phục-hồi-lỗi-tự-động-bằng-health-check-và-chiến-lược-thay-thế-skill-544) |
| Thao tác hàng loạt | Run Command / Automation / State Manager / Patch Manager | nhiều bước + phê duyệt + đa account → Automation; duy trì trạng thái → State Manager; luôn có **rate control** | [5.4 §5](5.4-tu-dong-hoa-van-hanh.md#5-runbook-và-phản-ứng-sự-cố-skill-545) |

## 5. Mẹo chung cho domain

1. **Xác định thời điểm của chính sách**: đề luôn ngầm hỏi "trước khi tạo", "lúc build", "lúc gọi API" hay "sau khi tồn tại". Hooks, cdk-nag, SCP, Config rule mỗi cái ở một thời điểm khác; chọn sai thời điểm là sai cả câu.
2. **Phạm vi của công cụ**: cdk-nag chỉ thấy app CDK; Hooks chỉ thấy thao tác CloudFormation/Cloud Control; SCP thấy mọi API nhưng không đọc được thuộc tính phức tạp của template. Đề hay cho một công cụ đúng thời điểm nhưng sai phạm vi.
3. **"Ít vận hành nhất"** ở domain này thường có nghĩa: tính năng được quản lý sẵn (centralization rule, `ManageMasterUserPassword`, ECR managed signing, EKS add-on, ECS blue/green tích hợp, Control Tower proactive control) thay vì tự viết Lambda.
4. **Phân biệt xem và sao chép**: OAM chỉ cho xem dữ liệu xuyên account; mọi yêu cầu "lưu giữ", "bất biến", "kiểm toán" đòi bản sao riêng (centralization, subscription, S3 Object Lock).
5. **Mọi tự động hoá phải có rào chắn**: rate control (concurrency + error threshold), phê duyệt, phạm vi theo tag, idempotent, giới hạn số lần thử, đường leo thang. Phương án "chạy Lambda lặp qua toàn bộ fleet" gần như luôn sai.
6. **Rollback có hai tốc độ**: đổi con trỏ traffic (blue/green, alias, ALB weight, bake time) là tức thì; triển khai lại revision cũ (in-place, rolling) là chậm. Đề hỏi "nhanh nhất" → loại thứ hai.
7. **Build once, promote the same artifact**: mọi phương án "build lại cho từng môi trường" đều loại; tham chiếu theo digest, cấu hình đi qua parameter/AppConfig.
8. **Cross-account luôn là hai phía**: policy ở phía cấp quyền (trust, bucket policy, key policy) và quyền ở phía được cấp (IAM). Thiếu một phía là lỗi `AccessDenied` kinh điển; khoá AWS-managed (`aws/s3`, `aws/secretsmanager`) không chia sẻ được.
9. **Theo dõi triệu chứng người dùng**: SLO, burn rate, canary, RUM đáng tin hơn ngưỡng CPU. Đề có "người dùng phàn nàn nhưng CPU bình thường" gần như chắc chắn hướng tới trace/SLO/RUM.
10. **Trạng thái dịch vụ thay đổi**: đề mới ưu tiên giải pháp còn mở cho khách hàng mới. Với quản lý sự cố nghĩ tới OpsCenter + Automation + công cụ on-call đối tác; với trace nghĩ tới OpenTelemetry; với drift ML nghĩ tới giải pháp CloudWatch/Evidently khi đề nhấn mạnh "mới" (xem mục 6).
11. **Số liệu nên thuộc** (đã đối chiếu docs): rollback trigger CloudFormation giám sát tối đa 180 phút; Hook timeout 30 giây; Secrets Manager 64 KB, Parameter Store 4 KB (standard)/8 KB (advanced); ECR managed signing tối đa 10 rule/registry; subscription filter tối đa 5/log group và chỉ log class Standard; centralization: bản sao đầu miễn phí, bản thêm $0,05/GB; X-Ray SDK/daemon maintenance 25/02/2026, hết hỗ trợ 25/02/2027; Lambda concurrency mặc định 1.000/Region; EventBridge retry 24 giờ/185 lần; metric CloudWatch giữ 3 giờ (<60 giây), 15 ngày (1 phút), 63 ngày (5 phút), 455 ngày (1 giờ).

## 6. Dịch vụ đổi trạng thái (đã kiểm tra docs, tháng 12/2026)

| Dịch vụ/tính năng | Trạng thái | Cách xử lý trong đề |
|---|---|---|
| Systems Manager Incident Manager | Không nhận khách hàng mới từ **07/11/2025**, không thêm tính năng | Thiết kế mới: OpsCenter + Automation + on-call đối tác |
| Systems Manager Change Manager | Đóng cho khách hàng mới từ 07/11/2025 | Gợi ý của AWS: giải pháp đối tác ITSM |
| Systems Manager Application Manager | Maintenance mode; từ 30/07/2026 account chưa dùng không truy cập được | Hiếm xuất hiện |
| Amazon SageMaker Model Monitor | Không nhận khách hàng mới, không thêm tính năng | Khái niệm drift (data/model quality, bias, attribution) vẫn đúng; đề "mới" nghiêng về CloudWatch + Evidently/MLflow |
| X-Ray SDK và daemon | Maintenance từ 25/02/2026, hết hỗ trợ 25/02/2027; **dịch vụ X-Ray vẫn sống** | OpenTelemetry + ADOT/CloudWatch agent |
| AWS CodeCommit | Mở lại GA ngày 24/11/2025 | Vẫn là nguồn Git hợp lệ; GitHub/GitLab qua CodeConnections |
| CloudWatch Logs class "Infrequent Access" | Đã đổi tên **Essentials** (API trả `ESSENTIALS` từ 12/2026) | Cùng chức năng: không subscription/metric filter, không đổi class sau khi tạo |
| AWS Chatbot | Nay gọi Amazon Q Developer in chat applications | Kênh ChatOps cho alarm |

### 6.1 Từ khoá xuyên task: thấy cụm này nghĩ tới gì

| Cụm từ trong đề | Nghĩ ngay tới | Task |
|---|---|---|
| "block non-compliant resources before they are created" | CloudFormation Hooks (FAIL) hoặc Control Tower proactive control | 5.1 |
| "new accounts automatically receive…" | StackSets service-managed + auto-deployment | 5.1 |
| "no plaintext secrets", "rotate automatically" | dynamic reference + Secrets Manager / `ManageMasterUserPassword` | 5.1 |
| "build once, promote the same artifact", "only signed images" | digest bất biến, Notation/ECR managed signing, admission controller | 5.2 |
| "cannot decrypt artifact in the target account" | KMS CMK (không `aws/s3`) + key policy + role cross-account | 5.2 |
| "shift 10% of traffic", "bake time", "instant rollback" | canary/linear, blue/green, ECS blue/green tích hợp | 5.2 |
| "score answers at scale", "grounded in retrieved sources" | Bedrock Evaluations: LLM-as-a-judge / RAG evaluation | 5.2 |
| "monitoring account", "without copying data" | OAM | 5.3 |
| "copy of logs in a log-archive account", "least operational overhead" | log centralization rule | 5.3 |
| "standard instrumentation", "avoid vendor lock-in" | OpenTelemetry + ADOT/CloudWatch agent | 5.3 |
| "error budget", "burn rate" | Application Signals SLO + burn rate alarm | 5.3 |
| "detect before customers do", "real users by browser" | Synthetics canary / RUM | 5.3 |
| "scale before the load arrives", "long initialization" | predictive scaling + target tracking (+ warm pool) | 5.4 |
| "same instance ID and IP after host failure" | EC2 automatic recovery | 5.4 |
| "retry storm", "one tenant exhausts shared capacity" | backoff + jitter, bulkhead, throttling theo client | 5.4 |
| "patch thousands of instances, stop if too many fail" | Automation/Run Command rate control (concurrency + error threshold) | 5.4 |

## 7. Top 15 bẫy của domain

| # | Bẫy ("nghe đúng nhưng sai vì…") | Chi tiết |
|---|---|---|
| 1 | Dùng Config rule (detective) hoặc cdk-nag để **ngăn** tài nguyên vi phạm trên toàn tổ chức | Config chỉ báo sau; cdk-nag chỉ phủ app CDK. Ngăn trước = Hooks (+ SCP cho tạo tay). [5.1 bẫy 1–3](5.1-infrastructure-as-code.md#bẫy-thường-gặp) |
| 2 | "Phát hiện drift" là đã sửa drift; change set thường thấy drift | Cần `REVERT_DRIFT` (drift-aware change set), cập nhật template hoặc import; nested stack phải quét riêng. [5.1 §2.4](5.1-infrastructure-as-code.md#2-policy-as-code-validate-enforce-và-remediate-drift) |
| 3 | StackSets service-managed triển khai được vào **management account** | Không. Và thiếu `CAPABILITY_NAMED_IAM` thì không tạo được instance khi role IAM có tên cố định. [5.1 §4](5.1-infrastructure-as-code.md#4-triển-khai-đa-account-và-đa-region-stacksets) |
| 4 | `NoEcho`/Parameter Store đủ cho secret xoay vòng | `NoEcho` chỉ che hiển thị; Parameter Store không có rotation; dynamic reference không dùng trong UserData. [5.1 §3](5.1-infrastructure-as-code.md#3-quản-lý-secret-trong-mã-hạ-tầng) |
| 5 | Pipeline cross-account chỉ cần thêm bucket policy | Khoá mặc định `aws/s3` không chia sẻ được: cần CMK + key ID/ARN (không alias) + role ở đích. [5.2 §4](5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion) |
| 6 | Lambda code signing áp dụng cho container image; ký tag là đủ; basic scan là quét liên tục | Chỉ gói .zip; ký **digest**; liên tục = enhanced (Inspector). [5.2 §2](5.2-cicd-devsecops.md#2-quét-bảo-mật-và-ký-artifact-trong-pipeline) |
| 7 | Rollback in-place/rolling là tức thì; Beanstalk blue/green là một policy | In-place = triển khai lại; blue/green Beanstalk là swap CNAME giữa hai môi trường (tách RDS ra trước). [5.2 §5](5.2-cicd-devsecops.md#5-chiến-lược-triển-khai-có-rollback-blue-green-canary-linear-rolling) |
| 8 | OAM thay cho kho log kiểm toán; centralization rule chuyển cả log cũ | OAM không sao chép; rule chỉ xử lý log **mới**, không backfill. [5.3 §3](5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533) |
| 9 | Log class Essentials/IA có subscription filter, metric filter, EMF; đổi class sau khi tạo | Không có; class không đổi được; subscription tối đa 5/log group, chỉ Standard, cùng Region với destination. [5.3 §3.5](5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533) |
| 10 | Chọn X-Ray SDK cho dịch vụ mới; "X-Ray bị khai tử" | SDK/daemon maintenance, dịch vụ X-Ray vẫn tiếp tục (OTLP, Transaction Search). [5.3 §1.3](5.3-observability.md#1-metrics-logs-traces-bằng-instrumentation-chuẩn-hoá-skill-531) |
| 11 | Composite alarm có action EC2/Auto Scaling; alarm luôn tới được người nhận | Composite chỉ SNS/investigation/OpsItem/incident và không xuyên account; CloudWatch không kiểm tra action tồn tại. [5.3 §4](5.3-observability.md#4-cảnh-báo-alerting-skill-534) |
| 12 | Dùng Incident Manager/Change Manager/Model Monitor làm lựa chọn mặc định cho giải pháp mới | Đã đóng cho khách hàng mới. Mục 6 ở trên. |
| 13 | ASG tự thay instance khi ứng dụng treo; ASG giữ nguyên ID/IP khi host lỗi | ASG mặc định chỉ dùng EC2 status check (bật loại ELB); ASG tạo instance **mới**, giữ ID/IP là EC2 auto recovery. [5.4 §4](5.4-tu-dong-hoa-van-hanh.md#4-phục-hồi-lỗi-tự-động-bằng-health-check-và-chiến-lược-thay-thế-skill-544) |
| 14 | Target tracking với `RequestCount` hoặc SQS visible messages; predictive scale in | Metric phải tỉ lệ với số instance (`ALBRequestCountPerTarget`, backlog per instance); predictive chỉ scale out, cần ≥ 24 giờ dữ liệu. [5.4 §3](5.4-tu-dong-hoa-van-hanh.md#3-chính-sách-auto-scaling-theo-metric-và-theo-lịch-skill-543) |
| 15 | Remediation "tự sửa" chạy trên cả fleet, retry không giới hạn, retry ở mọi tầng | Thiếu rate control/approval, backoff + jitter, trần số lần, chống vòng lặp event; retry nhiều tầng nhân số lần gọi. [5.4 §2](5.4-tu-dong-hoa-van-hanh.md#2-remediation-có-kiểm-soát-và-ràng-buộc-an-toàn-skill-542) |

## 8. Mười tình huống tích hợp (nhiều task)

Các tình huống dưới đây tự viết cho tài liệu này, trộn 2–4 skill. Hãy tự giải trước khi đọc phần "Đáp án".

### Tình huống 1 — Baseline và chính sách cho 300 account (5.1 + 2.3)
**Bối cảnh.** Công ty có 300 account, nhiều đội dùng CloudFormation thuần, SAM và CDK. Yêu cầu: (a) mọi bucket S3 tạo qua CloudFormation phải bật mã hoá KMS, vi phạm bị chặn lúc tạo; (b) account mới trong OU `Workloads` tự có role audit và Config recorder; (c) bảo đảm không ai tạo bucket bằng console; (d) nhóm Platform ở một member account, ít công sức nhất.
**Phân tích.** (a) trước khi tạo, mọi công cụ → Hook; (b) account mới tự nhận → StackSets service-managed + auto-deployment; (d) member account → delegated administrator; (c) Hook không thấy console → SCP/IAM.
**Đáp án.** Control Tower proactive control hoặc Guard Hook (FAIL, bật WARN thử trước) phân phối bằng StackSets; StackSet baseline service-managed + auto-deployment từ delegated admin; SCP từ chối tạo bucket ngoài `aws:CalledVia` CloudFormation hoặc service role. Loại: chỉ Config rule (detective), chỉ cdk-nag (không phủ pipeline thuần).
**Link.** [5.1 §2](5.1-infrastructure-as-code.md#2-policy-as-code-validate-enforce-và-remediate-drift), [5.1 §4](5.1-infrastructure-as-code.md#4-triển-khai-đa-account-và-đa-region-stacksets), [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md).

### Tình huống 2 — Chuỗi cung ứng container cho EKS đa account (5.2 + 5.1 + 5.3)
**Bối cảnh.** Pipeline ở account Tooling build image, cần chạy ở account Prod trên EKS. Yêu cầu: không có CVE CRITICAL, chỉ image do pipeline chính thức mới chạy, giải mã artifact lỗi `AccessDenied` ở Prod, và đội muốn xem metric pod ở một chỗ.
**Phân tích.** Quét + ký + thực thi tại cluster; artifact cross-account → CMK; metric pod → Container Insights; xem nhiều account → OAM.
**Đáp án.** CodeBuild build → ECR enhanced scanning (hoặc Inspector SBOM + Scan API làm fail build) → ECR managed signing → Kyverno/Ratify xác minh; artifact bucket dùng CMK có key policy cho Prod, role cross-account với trust vào pipeline role; EKS add-on `amazon-cloudwatch-observability`; OAM link Prod về monitoring account. Image tham chiếu theo digest, ECR replication hoặc repository policy cho pull.
**Link.** [5.2 §2](5.2-cicd-devsecops.md#2-quét-bảo-mật-và-ký-artifact-trong-pipeline), [5.2 §4](5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion), [5.3 §2](5.3-observability.md#2-monitor-ứng-dụng-container-skill-532), [Task 1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md).

### Tình huống 3 — Phát hành chatbot RAG và theo dõi sau phát hành (5.2 + 5.3 + 2.5)
**Bối cảnh.** Chatbot dùng Bedrock Knowledge Base. Mỗi lần đổi chunking hoặc prompt chất lượng dao động, đôi khi bịa. Cần cổng chất lượng tự động trong CI, kiểm toán prompt/response 1 năm, cảnh báo khi bị throttle hay vọt token.
**Đáp án.** CodeBuild chạy **RAG evaluation** (LLM-as-a-judge, ground truth JSONL ở S3; retrieve-only để tách lỗi truy xuất) so với baseline, fail nếu tụt; human evaluation cho đợt phát hành lớn; runtime có Guardrails; phát hành canary. Sau đó bật **model invocation logging** (mặc định tắt; S3 SSE-KMS cùng account/Region), alarm `InvocationThrottles`, `OutputTokenCount`.
**Vì sao không chỉ Guardrails:** Guardrails chặn ở runtime, không đo chất lượng lặp lại được.
**Link.** [5.2 §6](5.2-cicd-devsecops.md#6-đánh-giá-ứng-dụng-aiml-và-kiểm-chứng-đầu-ra-amazon-bedrock-evaluations), [5.3 §5](5.3-observability.md#5-monitor-workload-aiml-skill-535), [Task 2.5](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md), [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md).

### Tình huống 4 — Bản phát hành gây lỗi: rollback tự động và điều tra (5.2 + 5.3 + 5.4)
**Bối cảnh.** API Lambda phát hành bằng SAM. Sau mỗi lần phát hành, 10% traffic đi bản mới 10 phút; nếu tỷ lệ lỗi tăng phải quay lại không cần người; đội trực muốn ticket gắn tài nguyên và chạy runbook từ ticket; ngân sách lỗi 99,9%/30 ngày.
**Đáp án.** SAM `DeploymentPreference: Canary10Percent10Minutes` + CloudWatch alarm + hook PreTraffic; SLO request-based trên Application Signals với burn rate alarm (cửa sổ ngắn để page, dài để ticket) làm tín hiệu bổ sung; alarm tạo OpsItem trong OpsCenter và chạy Automation runbook từ OpsItem. Không chọn Incident Manager cho account mới.
**Link.** [5.2 §5](5.2-cicd-devsecops.md#5-chiến-lược-triển-khai-có-rollback-blue-green-canary-linear-rolling), [5.3 §7](5.3-observability.md#7-service-level-objectives-slo-skill-537), [5.4 §5](5.4-tu-dong-hoa-van-hanh.md#5-runbook-và-phản-ứng-sự-cố-skill-545).

### Tình huống 5 — Đợt bán hàng lớn: scaling, quota và cảnh báo sớm (5.4 + 5.3 + 3.1)
**Bối cảnh.** Mở bán 20:00 mỗi thứ Sáu, tải gấp 8 lần, instance cần 7 phút để sẵn sàng; có đợt khuyến mãi bất ngờ; từng có lần scaling "đúng" nhưng không tạo được instance vì chạm hạn mức vCPU.
**Đáp án.** Scheduled scaling nâng min trước 20:00; predictive scaling (forecast-only rồi forecast-and-scale) + target tracking `ALBRequestCountPerTarget` cho phần bất ngờ; warm pool Stopped + lifecycle hook; alarm metric math `SERVICE_QUOTA` ở 80% để yêu cầu tăng hạn mức sớm; mixed instances policy nhiều AZ; Capacity Reservation cho khung giờ biết trước. Alarm có action Auto Scaling là **metric alarm**, không phải composite.
**Link.** [5.4 §3](5.4-tu-dong-hoa-van-hanh.md#3-chính-sách-auto-scaling-theo-metric-và-theo-lịch-skill-543), [5.4 §1](5.4-tu-dong-hoa-van-hanh.md#1-giám-sát-sức-khoẻ-lập-kế-hoạch-năng-lực-phản-ứng-vận-hành-skill-541), [Task 3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md).

### Tình huống 6 — Log tập trung cho kiểm toán, chi phí thấp (5.3 + 2.3 + 4.3)
**Bối cảnh.** 250 account, hai Region. Đội SRE cần xem log và trace xuyên account; đội security cần **bản sao** log ứng dụng trong account log-archive, lưu 7 năm, không ai xoá được; VPC Flow Logs chỉ truy vấn khi có sự cố; account mới phải tự áp dụng.
**Đáp án.** OAM (sink mỗi Region, link cả org) cho SRE; centralization rule từ delegated admin cho bản sao vào log-archive (chỉ log mới); từ log group tập trung đẩy Firehose → S3 Object Lock + lifecycle Glacier; VPC Flow Logs ở log class **Essentials** + retention ngắn (chấp nhận mất metric/subscription filter). Không dùng OAM làm kho kiểm toán; không dùng export task cho yêu cầu near real-time.
**Link.** [5.3 §3](5.3-observability.md#3-log-aggregation-đa-account-và-kho-lưu-trữ-tập-trung-skill-533), [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md).

### Tình huống 7 — Đối tác thanh toán chậm làm sập dây chuyền (5.4 + 5.3 + 4.3)
**Bối cảnh.** Lambda gọi API đối tác; khi đối tác chậm, Lambda timeout, retry ngay, ăn hết concurrency tài khoản làm hàm khác lỗi; khi đối tác hồi phục nhận bão retry. Đội cũng muốn biết bước nào trong chuỗi chậm và kiểm chứng thiết kế bằng thử nghiệm.
**Đáp án.** Bulkhead (reserved concurrency cho hàm thanh toán); SQS buffer + DLQ, consumer giới hạn bằng `MaximumConcurrency` của event source mapping; backoff + jitter + trần số lần; circuit breaker (thư viện hoặc Step Functions Catch); trace bằng OpenTelemetry/Application Signals để thấy dependency chậm; kiểm chứng bằng thí nghiệm FIS với giả thuyết trạng thái ổn định. Provisioned concurrency chỉ chống cold start, không cô lập lỗi.
**Link.** [5.4 §2](5.4-tu-dong-hoa-van-hanh.md#2-remediation-có-kiểm-soát-và-ràng-buộc-an-toàn-skill-542), [5.3 §1](5.3-observability.md#1-metrics-logs-traces-bằng-instrumentation-chuẩn-hoá-skill-531), [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md).

### Tình huống 8 — Trang thanh toán "chậm" nhưng CPU bình thường (5.3)
**Bối cảnh.** 40 microservice Java dùng X-Ray SDK + daemon trên EKS. Lãnh đạo không muốn dùng thành phần sắp hết hỗ trợ, muốn đổi backend sau này không sửa code, đo cam kết 99,9% thanh toán thành công/30 ngày, và biết người dùng Đông Nam Á trên mobile đang tải chậm bao nhiêu; sự cố lúc 3 giờ sáng cũng phải phát hiện.
**Đáp án.** Chuyển sang OpenTelemetry auto-instrumentation + CloudWatch agent/ADOT (X-Ray propagator giữ header AWS; bật Transaction Search nếu gửi OTLP); Application Signals + SLO request-based + hai burn-rate alarm; **RUM** cho người dùng thật; **Synthetics canary** mô phỏng thanh toán mỗi phút (cảnh báo `SuccessPercent`); Internet Monitor để loại trừ ISP. X-Ray service vẫn dùng làm backend.
**Link.** [5.3 §1](5.3-observability.md#1-metrics-logs-traces-bằng-instrumentation-chuẩn-hoá-skill-531), [5.3 §6](5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536), [5.3 §7](5.3-observability.md#7-service-level-objectives-slo-skill-537).

### Tình huống 9 — Secret và cơ sở dữ liệu đi qua pipeline đa Region (5.1 + 5.2)
**Bối cảnh.** Aurora ở `us-east-1`, failover `eu-west-1`. Mật khẩu xoay vòng 30 ngày, không xuất hiện trong repo/template/log build; pipeline CodePipeline ở account Tooling triển khai stack cho cả hai Region qua cùng một template; Lambda ứng dụng đọc secret khi failover.
**Đáp án.** `ManageMasterUserPassword: true` (secret do dịch vụ quản lý, tự xoay), replicate secret sang `eu-west-1`, CMK (multi-Region key nếu muốn); template dùng dynamic reference; CodeBuild đọc secret qua `env.secrets-manager`, không dùng `env.variables`; pipeline có `artifactStores` cho từng Region, mỗi Region một bucket + key KMS cùng Region; build once, deploy cả hai Region bằng cùng artifact. Loại: Parameter Store + EventBridge tự xoay; `NoEcho`; build lại cho từng Region.
**Link.** [5.1 §3](5.1-infrastructure-as-code.md#3-quản-lý-secret-trong-mã-hạ-tầng), [5.2 §4](5.2-cicd-devsecops.md#4-pipeline-đa-account-và-đa-region-role-delegation-artifact-promotion), [Task 2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md).

### Tình huống 10 — Diễn tập mất Region: tự phát hiện và tự phản ứng (5.4 + 5.3 + 5.1 + 4.2)
**Bối cảnh.** Ứng dụng web đa Region. Khi Region chính suy giảm: phải phát hiện từ góc nhìn người dùng (không chỉ health check hạ tầng), chuyển DNS, dựng/ nâng hạ tầng ở Region phụ bằng mã, và vẫn kiểm soát được việc tự động hoá không gây thêm hỏng hóc.
**Đáp án.** Synthetics canary (multi-location) kiểm tra luồng thật, alarm `SuccessPercent` + composite alarm giảm nhiễu → EventBridge → Automation runbook có phê duyệt cho bước chuyển Region production (hoặc Route 53 health check/ARC cho failover DNS, thuộc 4.2); hạ tầng Region phụ dựng từ cùng template (CloudFormation/StackSets, template độc lập Region, IAM toàn cầu tạo một lần); rate control + error threshold khi thao tác hàng loạt; runbook xác minh sau hành động và tạo OpsItem nếu thất bại. Cảnh báo: pipeline nằm ở Region sự cố cũng mất; đặt pipeline hoặc khả năng dựng lại ở Region khác.
**Link.** [5.3 §6](5.3-observability.md#6-monitor-trải-nghiệm-người-dùng-skill-536), [5.4 §5](5.4-tu-dong-hoa-van-hanh.md#5-runbook-và-phản-ứng-sự-cố-skill-545), [5.1 §4](5.1-infrastructure-as-code.md#4-triển-khai-đa-account-và-đa-region-stacksets), [Task 4.2](../D4-resilience-migration/4.2-disaster-recovery.md).

## 9. Thứ tự học đề xuất

1. **5.1 Infrastructure as code** (2–3 ngày): nền cho cả domain; học kỹ bốn lớp policy as code và StackSets, vì kiến thức này tái xuất hiện ở 5.2 (bootstrap, pipeline đa account) và 2.3 (Organizations).
2. **5.2 CI/CD và DevSecOps** (3 ngày): làm chắc cross-account pipeline (KMS CMK, role) và quét/ký trước; phần Bedrock Evaluations đọc cuối cùng, kết hợp với [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md).
3. **5.4 Tự động hoá vận hành** (3 ngày): scaling, health check, runbook là phần ra đề đều nhất; học trước 5.3 vì alarm là đầu vào của nó nhưng cơ chế phản ứng mới là điểm thi.
4. **5.3 Observability** (3–4 ngày): nhiều khái niệm mới và nhiều dịch vụ đổi trạng thái; ưu tiên OAM/centralization/subscription, SLO (công thức burn rate) và so sánh Synthetics/RUM.
5. **Tổng hợp** (1–2 ngày): làm lại mười tình huống ở mục 8, đọc lại 15 bẫy, rồi làm các bộ câu hỏi cuối mỗi file.

Chia thời gian theo trọng số: 20% điểm không có nghĩa 20% thời gian nếu bạn đã vững D1–D2, nhưng đây là domain có **nhiều tính năng mới nhất và nhiều thay đổi trạng thái dịch vụ nhất**, nên đừng ôn bằng tài liệu cũ.

## 10. ✅ Checklist trước khi thi (toàn domain)

- [ ] Nêu được bốn lớp policy as code (shift-left, proactive, preventive, detective) và công cụ của từng lớp.
- [ ] Biết giới hạn của Hooks (không thấy tạo tay), cdk-nag (chỉ app CDK), drift detection (không tự sửa; `REVERT_DRIFT`).
- [ ] StackSets: service-managed vs self-managed, auto-deployment, delegated admin, không vào management account, strict vs soft failure tolerance.
- [ ] Secrets Manager vs Parameter Store; dynamic reference và giới hạn; `ManageMasterUserPassword`.
- [ ] Pipeline đa account: CMK, trust policy, `roleArn`, artifact bất biến theo digest, CDK Pipelines `--trust`.
- [ ] Quét (basic/enhanced/SBOM) và ký (Lambda zip, Notation, ECR managed signing, admission controller).
- [ ] Bảng chiến lược triển khai kèm tốc độ rollback; chính sách Beanstalk; hook của CodeDeploy; ECS circuit breaker và blue/green tích hợp.
- [ ] Bedrock Evaluations: bốn loại và khi nào dùng; khác Guardrails.
- [ ] OAM vs centralization rule vs subscription filter vs export; log class; giới hạn subscription.
- [ ] OpenTelemetry thay X-Ray SDK/daemon; Container Insights; Application Signals; SLO và công thức burn rate.
- [ ] Synthetics vs RUM; metric Bedrock, invocation logging tắt mặc định, AgentCore Observability.
- [ ] Alarm: M-of-N, treat missing data, composite, anomaly detection; OpsCenter thay Incident Manager.
- [ ] Target tracking, scheduled, predictive (≥ 24 giờ dữ liệu, chỉ scale out), warm pool, lifecycle hook, instance refresh.
- [ ] EC2 auto recovery vs ASG health check; ECS/EKS tự phục hồi (kể cả EKS automatic node repair); Lambda retry async.
- [ ] Backoff + jitter, circuit breaker, bulkhead, rate control, phê duyệt, chống vòng lặp remediation; Automation/Run Command/State Manager/Patch Manager.

## 🔗 Tham khảo

- Exam guide SAP-C03, Domain 5 (khung skill): `raw/exam-guide/sap-c03-exam-guide.md`, `raw/exam-guide/c02-vs-c03.md`.
- Bốn file task của domain: [5.1](5.1-infrastructure-as-code.md) · [5.2](5.2-cicd-devsecops.md) · [5.3](5.3-observability.md) · [5.4](5.4-tu-dong-hoa-van-hanh.md) (mỗi file có danh sách tham khảo docs AWS đầy đủ).
- Các thay đổi trạng thái dịch vụ đã đối chiếu: [Incident Manager](https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html) · [Change Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/change-manager-availability-change.html) · [SageMaker Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) · [X-Ray SDK/daemon timeline](https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html) · [CodeCommit GA](https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability) · [CloudWatch Logs classes](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html).
- Liên quan domain khác: [Task 1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [Task 3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md), [Task 4.2](../D4-resilience-migration/4.2-disaster-recovery.md), [Task 4.3](../D4-resilience-migration/4.3-business-continuity.md).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
