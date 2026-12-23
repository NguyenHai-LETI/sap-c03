# 🧭 Tra cứu 06 — Quản trị, vận hành, chi phí và công cụ dev

> Đọc sâu: [2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md) (governance), [5.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md) (observability), [5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md) (tự động hoá), [3.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md) (phân bổ chi phí), [5.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md) và [5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md) (IaC, CI/CD).

## 1. Phân biệt CloudWatch, CloudTrail, Config, X-Ray

| Câu hỏi trong đề | Dịch vụ |
|---|---|
| Hệ thống chạy thế nào? CPU, lỗi, log, alarm | **Amazon CloudWatch** |
| **Ai** gọi API nào, lúc nào? | **AWS CloudTrail** |
| Tài nguyên **đã thay đổi ra sao**, có đúng chuẩn không? | **AWS Config** |
| Request chậm ở **chặng nào** trong microservice? | **AWS X-Ray** (instrument bằng OpenTelemetry) |
| Sự cố của AWS có ảnh hưởng tới tôi không? | **AWS Health Dashboard** |

## 2. Amazon CloudWatch

| Giới hạn | Giá trị |
|---|---|
| Metric mặc định của EC2 | 5 phút; status check 1 phút; bật detailed monitoring để có 1 phút |
| High-resolution metric | tới 1 giây |
| Giữ metric | dưới 1 phút: 3 giờ · 1 phút: 15 ngày · 5 phút: 63 ngày · 1 giờ: 455 ngày |
| Giữ log | mặc định **vĩnh viễn**; phải tự đặt retention |

**Góc SAP:** gom metric và log nhiều account bằng cross-account observability; đặt retention và chuyển log sang S3 để giảm chi phí.

**Bẫy:** RAM và dung lượng đĩa bên trong EC2 cần **CloudWatch agent**. Quên đặt retention là nguồn chi phí log hay gặp nhất.

**Đọc sâu:** [5.3 §1.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#12-cloudwatch-các-chi-tiết-hay-bị-hỏi) · [5.3 §3.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#32-cloudwatch-cross-account-observability-oam) · [3.4 §5.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#53-giảm-ingestion-và-retention) · [X3 §35](../X-tong-hop/X3-so-sanh-dich-vu.md#35-cloudwatch-x-ray-adot-application-signals-container-insights)

## 3. AWS X-Ray

Theo dõi một request đi qua nhiều dịch vụ. Dự án mới dùng OpenTelemetry (ADOT) thay cho X-Ray SDK và daemon, vốn đang ở chế độ maintenance. **Đọc sâu:** [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry)

## 4. AWS CloudTrail

| Mục | Giá trị |
|---|---|
| Event history | 90 ngày, chỉ management event, miễn phí, theo Region |
| Trail | Ghi về S3; mặc định **chỉ** management event, muốn data event (đọc object S3, gọi Lambda) phải bật thêm |
| Độ trễ giao log | trung bình khoảng 5 phút, không cam kết |
| Chống sửa log | Log file validation (SHA-256, ký RSA) |

**Góc SAP:** organization trail ghi về bucket ở account log riêng, bật Object Lock. CloudTrail Lake không nhận khách mới. **Đọc sâu:** [2.3 §3.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake)

## 5. AWS Config

Ghi lịch sử cấu hình và quan hệ giữa tài nguyên, đánh giá bằng rule. **Config không chặn**; muốn chặn thì dùng SCP hoặc proactive control, muốn sửa thì gắn remediation bằng SSM Automation.

Ví dụ trên trang giá (us-east-1): $0,003 mỗi configuration item ghi liên tục, $0,012 khi ghi định kỳ, $0,001 mỗi lần đánh giá rule ở bậc đầu. Tài nguyên thay đổi liên tục thì chế độ định kỳ có thể rẻ hơn. **Đọc sâu:** [2.3 §3.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#33-aws-config-aggregator-và-cấu-hình-tập-trung) · [2.3 §6.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules)

## 6. Quản lý nhiều account

| Dịch vụ | Dùng để | Đọc sâu |
|---|---|---|
| **AWS Organizations** | OU, SCP/RCP, consolidated billing | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| **AWS Control Tower** | Landing zone và control: preventive, detective, proactive ("guardrail" là tên cũ) | [2.3 §2.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#22-controls-guardrails) |
| **AWS RAM** | Chia sẻ subnet, TGW, Aurora… mà không copy | [2.3 §4.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#42-tài-nguyên-hay-ra-đề) |
| AWS Service Catalog | Danh mục sản phẩm đã duyệt. *Ngoài phạm vi C03* | [X3 §33](../X-tong-hop/X3-so-sanh-dich-vu.md#33-cloudformation-cdk-sam-stacksets-service-catalog) |

## 7. AWS Systems Manager

| Năng lực | Dùng khi |
|---|---|
| Session Manager | Vào máy không cần bastion, không mở port inbound, không SSH key |
| Patch Manager | Vá OS theo baseline ([2.3 §7.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#72-systems-manager-patch-manager)) |
| Automation | Runbook sửa lỗi ([5.4 §5.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs)) |
| Parameter Store | Cấu hình ([05 §6](./05-bao-mat-truy-cap.md#6-aws-secrets-manager-và-parameter-store)) |

## 8. AWS Trusted Advisor và AWS Support

- Sáu nhóm kiểm tra: cost optimization, performance, security, fault tolerance, service limits, **operational excellence**.
- Mọi account có 56 check; gói **Business Support+** trở lên mở đủ 482 check, API và CLI.
- Các gói Support hiện hành: **Basic, Business Support+, Enterprise Support, Unified Operations**. Developer, Business và Enterprise On-Ramp ngừng từ **01/01/2027**.

**Bẫy:** đề cũ viết "7 core checks" và "cần Business hoặc Enterprise"; hãy hiểu là "gói trả phí từ mức Business trở lên".

## 9. Công cụ chi phí

| Dịch vụ | Trả lời câu hỏi |
|---|---|
| **AWS Cost Explorer** | Đã tiêu gì, xu hướng? Xem 13 tháng, dự báo 18 tháng |
| **AWS Budgets** | Báo hoặc hành động khi vượt ngưỡng |
| **AWS Cost and Usage Report** | Dữ liệu chi tiết nhất, truy vấn bằng Athena |
| **AWS Cost Categories** | Gom chi phí theo cách tổ chức của bạn |
| **AWS Compute Optimizer** | Rightsizing cho EC2, ASG, EBS, Lambda, ECS trên Fargate, RDS/Aurora, NAT gateway, DynamoDB, ElastiCache… |

**Đọc sâu:** [3.3 §2.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ) · [3.3 §5.3](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#53-budgets-vs-anomaly-detection-vs-các-công-cụ-khác) · [3.1 §3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#31-aws-compute-optimizer)

## 10. AWS Well-Architected Framework

Sáu trụ cột: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, **Sustainability**. Trong đề, trụ cột thường ẩn dưới qualifier ("MOST cost-effective", "LEAST operational overhead"): xem [X8](../X-tong-hop/X8-chien-luoc-lam-bai.md).

**Hạ tầng toàn cầu (12/2026):** 40 Region, 127 AZ, hơn 750 CloudFront POP. Đề không hỏi các con số này.

## 11. Công cụ dev

| Dịch vụ | Vai trò | Trạng thái, điểm nhớ |
|---|---|---|
| **AWS CloudFormation**, **AWS CDK** | IaC | [5.1 §1.5](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#15-so-sánh-nhanh-khi-nào-chọn-gì) |
| **AWS CodeCommit** | Git riêng | Đã **mở lại** đầy đủ; đừng loại vì tin cũ |
| **AWS CodeBuild** | Build, test | [5.2 §1.4](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#14-aws-codebuild) |
| **AWS CodeDeploy** | Deploy EC2, Lambda, ECS; có cấu hình canary và linear | [5.2 §5.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#52-codedeploy-cấu-hình-triển-khai-và-hook) |
| **AWS CodePipeline** | Điều phối | [5.2 §1.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#13-aws-codepipeline) |
| AWS CodeArtifact | Kho package npm, Maven, pip… | *Ngoài phạm vi C03* |
| Amazon CodeGuru Reviewer | Review code | Từ 07/11/2025 không tạo được liên kết repository mới. *Ngoài phạm vi C03* |
| AWS Cloud9 | IDE trên web | Không nhận khách mới |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [CloudWatch concepts](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html)
- [EC2 detailed monitoring](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html)
- [CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html)
- [CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)
- [CloudTrail concepts](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html)
- [CloudTrail: độ trễ giao log](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html)
- [CloudTrail log validation](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html)
- [AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)
- [AWS Config pricing](https://aws.amazon.com/config/pricing/)
- [AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)
- [AWS Health](https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html)
- [Control Tower controls](https://docs.aws.amazon.com/controltower/latest/controlreference/controls.html)
- [AWS RAM shareable resources](https://docs.aws.amazon.com/ram/latest/userguide/shareable.html)
- [Service Catalog](https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html)
- [Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)
- [Trusted Advisor](https://aws.amazon.com/premiumsupport/technology/trusted-advisor/)
- [Trusted Advisor: quyền theo gói](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)
- [Trusted Advisor check categories](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html)
- [AWS Support plans](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)
- [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html)
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html)
- [Well-Architected](https://aws.amazon.com/architecture/well-architected/)
- [AWS global infrastructure](https://aws.amazon.com/about-aws/global-infrastructure/)
- [CodeCommit trở lại GA](https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/)
- [CodeDeploy deployment configurations](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)
- [CodeArtifact](https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html)
- [CodeGuru Reviewer](https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/welcome.html)
- [Cloud9](https://docs.aws.amazon.com/cloud9/latest/user-guide/welcome.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
