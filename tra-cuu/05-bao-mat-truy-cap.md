# 🔐 Tra cứu 05 — Bảo mật và truy cập

> Đây là vùng 25% điểm của đề. File này chỉ giữ phần tra nhanh; học ở [2.1](../D2-bao-mat-governance/2.1-identity-federation.md), [2.2](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md), [2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md), [2.4](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md).

## 1. AWS IAM

**Thứ tự đánh giá quyền:** Deny tường minh thắng tất cả → RCP và SCP giới hạn trần → resource-based policy → identity-based policy, cắt bởi permissions boundary và session policy. Bản đầy đủ: [2.1 §3.1](../D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu).

| Loại policy | Cấp quyền? | Đặt ở đâu |
|---|---|---|
| Identity-based | Có | User, group, role |
| Resource-based | Có | S3, KMS, SQS, Lambda, secret… |
| Permissions boundary, session policy | Không, chỉ giới hạn | User/role; phiên STS |
| SCP, RCP | Không, chỉ giới hạn | OU, account |

| Giới hạn | Giá trị |
|---|---|
| Managed policy | 6.144 ký tự |
| Managed policy gắn vào role | 20 mặc định, nâng tới 25 |
| Managed policy gắn vào user · group | 10, nâng tới 20 · 10 |
| Tổng inline policy: user · group · role | 2.048 · 5.120 · 10.240 ký tự |
| Role mỗi account | 1.000, nâng tới 10.000 |
| Trust policy | 2.048 ký tự, nâng tới 8.192 |

### 1.1 Các mẫu quyền chéo account

| Muốn | Cần những gì |
|---|---|
| Account A đọc S3 của account B | Quyền ở **cả hai bên**: identity policy ở A và bucket policy ở B; hoặc A assume role ở B |
| Object mã hoá bằng SSE-KMS | Thêm: key policy ở B cho A, và quyền KMS trong identity policy ở A. Phải là customer managed key |
| Bên thứ ba vào account của bạn | IAM role + **external ID** |
| Dịch vụ AWS gọi Lambda, SQS, SNS của bạn | Resource policy cho service principal, kèm `aws:SourceArn` hoặc `aws:SourceAccount` |

**Bẫy:** assume role thì **bỏ** quyền gốc trong lúc dùng role; resource policy thì giữ được cả hai. Cần đọc ở A và ghi ở B cùng lúc thì resource policy tiện hơn.

**Đọc sâu:** [2.1 §3.2](../D2-bao-mat-governance/2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy) · [2.1 §3.3](../D2-bao-mat-governance/2.1-identity-federation.md#33-external-id-và-confused-deputy) · [2.1 §3.4](../D2-bao-mat-governance/2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn) · [2.2 §1.5](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account) · [X3 §22](../X-tong-hop/X3-so-sanh-dich-vu.md#22-scp-rcp-declarative-boundary-session-vpce-policy)

## 2. AWS Organizations: SCP và RCP

- **SCP** giới hạn principal trong tổ chức; không ảnh hưởng management account.
- **RCP** giới hạn quyền truy cập **tài nguyên** trong tổ chức, kể cả khi người gọi ở ngoài. Danh sách dịch vụ hỗ trợ đã dài hơn nhiều so với lúc ra mắt; kiểm tra docs trước khi loại phương án.

**Đọc sâu:** [2.3 §5.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá) · [2.3 §5.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên). Control Tower: [2.3 §2.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40).

## 3. Đăng nhập và danh tính

| Dịch vụ | Dùng cho | Đọc sâu |
|---|---|---|
| **IAM Identity Center** (trước là AWS SSO) | Nhân viên vào nhiều account | [2.1 §1.2](../D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm) |
| **Amazon Cognito** | Khách hàng của ứng dụng. User pool: đăng nhập, trả JWT. Identity pool: đổi token lấy credential AWS | [2.1 §2.1](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) |
| **AWS STS** | Credential tạm thời | [2.1 §3.5](../D2-bao-mat-governance/2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời) |
| **IAM Roles Anywhere** | Máy ngoài AWS có chứng chỉ X.509 | [2.1 §5.1](../D2-bao-mat-governance/2.1-identity-federation.md#51-vấn-đề-và-giải-pháp) |

| AWS Directory Service | Chọn khi |
|---|---|
| AWS Managed Microsoft AD | Cần AD thật trên AWS, trust với on-prem |
| AD Connector | Chỉ chuyển tiếp xác thực về AD on-prem, không lưu bản sao |
| Simple AD | **Không nhận khách mới**; chỉ là phương án nhiễu |

## 4. AWS KMS và AWS CloudHSM

| | AWS KMS | AWS CloudHSM |
|---|---|---|
| HSM | Dùng chung, FIPS **140-3 Level 3** | Dành riêng, FIPS 140-2 hoặc 140-3 Level 3 |
| Ai quản khoá | AWS vận hành, bạn viết policy | Bạn quản user và khoá |
| Tích hợp dịch vụ AWS | Sẵn | Qua custom key store |
| Phí khoá | $1/khoá/tháng; hai lần rotation đầu mỗi lần cộng $1/tháng | Theo giờ HSM |

- Tên hiện hành là **KMS key** (customer managed, AWS managed, AWS owned); "CMK" là cách gọi cũ.
- Quota request dùng chung: 10.000/giây ở phần lớn Region, 20.000 hoặc 100.000 ở vài Region lớn. Tải S3 cao thì bật **S3 Bucket Keys**.

**Bẫy:** ghi chú "KMS chỉ đạt FIPS 140-2 Level 2 nên cần Level 3 phải dùng CloudHSM" đã sai. Dấu hiệu chọn CloudHSM là **single-tenant** và **khách hàng tự quản khoá**.

**Đọc sâu:** [2.2 §1.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#11-các-loại-khoá-và-nơi-sinh-key-material) · [2.2 §1.3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk) · [2.2 §1.6](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws) · [2.2 §3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) · [X3 §23](../X-tong-hop/X3-so-sanh-dich-vu.md#23-kms-cloudhsm-xks)

## 5. AWS Certificate Manager

- Chứng chỉ public có hiệu lực **198 ngày**, tự gia hạn khi xác thực bằng DNS.
- Mặc định gắn vào ELB, CloudFront, API Gateway. Cần dùng trên EC2 hay on-prem thì xin loại **exportable public certificate**; "ACM không bao giờ xuất được" là thông tin cũ.
- CloudFront bắt buộc chứng chỉ ở us-east-1.

**Đọc sâu:** [2.2 §2.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) · [X3 §24](../X-tong-hop/X3-so-sanh-dich-vu.md#24-acm-private-ca-import)

## 6. AWS Secrets Manager và Parameter Store

| | Secrets Manager | Parameter Store |
|---|---|---|
| Rotation tự động | **Có** | Không có sẵn |
| Nhân bản chéo Region | Có | Không có sẵn |
| Phí | $0,40/secret/tháng + $0,05/10.000 lần gọi | Standard miễn phí; advanced $0,05/tham số/tháng |
| Kích thước | 64 KB | 4 KB standard, 8 KB advanced |

**Chọn:** mật khẩu database, API key → Secrets Manager. Cấu hình, AMI ID, URL → Parameter Store. **Đọc sâu:** [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store) · [X3 §25](../X-tong-hop/X3-so-sanh-dich-vu.md#25-secrets-manager-và-parameter-store)

## 7. Phát hiện và đánh giá

| Câu hỏi | Dịch vụ | Cơ chế |
|---|---|---|
| Có hành vi tấn công không? | **Amazon GuardDuty** | CloudTrail management event, VPC Flow Logs, DNS log; bật thêm gói cho S3, EKS, RDS login, Lambda, runtime, malware |
| Có lỗ hổng phần mềm không? | **Amazon Inspector** | EC2, image ECR, Lambda. EC2 quét bằng SSM agent **hoặc agentless** (đọc EBS snapshot) |
| Cấu hình có đúng chuẩn không? | **AWS Config**, **AWS Security Hub CSPM** | Rule và chuẩn CIS, PCI… |
| Ai đã làm gì? | **AWS CloudTrail** | Xem [06-quan-tri-van-hanh.md](./06-quan-tri-van-hanh.md#4-aws-cloudtrail) |
| Tài liệu tuân thủ của AWS ở đâu? | **AWS Artifact** | Tải báo cáo ISO, PCI, SOC |
| Dữ liệu nhạy cảm trong S3? | Amazon Macie | *Ngoài phạm vi C03* |
| Điều tra nguyên nhân gốc? | Amazon Detective | *Ngoài phạm vi C03* |

**Bẫy:** GuardDuty phát hiện chứ không chặn; muốn phản ứng thì nối EventBridge. **AWS Security Hub** bản mới và **Security Hub CSPM** là hai thứ khác nhau ([2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi)).

**Đọc sâu:** [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) · [2.3 §7.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#73-inspector-vs-patch-manager-vs-guardduty-vs-config) · [X3 §26](../X-tong-hop/X3-so-sanh-dich-vu.md#26-config-security-hub-cspm-inspector-guardduty-security-lake)

## 8. Bảo vệ lớp mạng và ứng dụng

| Dịch vụ | Chặn gì | Gắn vào đâu |
|---|---|---|
| **AWS WAF** | SQLi, XSS, bot, rate limit (L7) | CloudFront, ALB, API Gateway **REST**, AppSync, Cognito user pool, Verified Access, App Runner, Amplify, AgentCore Gateway |
| **AWS Shield Standard** | DDoS L3/L4 phổ biến | Tự động, miễn phí |
| **AWS Shield Advanced** | DDoS nâng cao, có đội **SRT**, bảo vệ chi phí | CloudFront, Route 53, Global Accelerator, Elastic IP, ELB. **$3.000/tháng** cộng phí data transfer |
| **AWS Network Firewall** | L3–L7 trong VPC, rule kiểu Suricata | Subnet firewall trong VPC |
| **AWS Firewall Manager** | Không tự chặn; áp WAF, Shield Advanced, SG cho cả tổ chức | Cần Organizations |

**Góc SAP:** "áp cùng bộ rule WAF cho mọi account, kể cả account mới" → Firewall Manager.

**Đọc sâu:** [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng) · [1.4 §3.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall)

## 9. Mã hoá theo dịch vụ

| Dịch vụ | Điểm hay bị hỏi |
|---|---|
| S3 | Mặc định SSE-S3; cần kiểm soát khoá và audit thì SSE-KMS |
| EBS, RDS | Không bật tại chỗ cho tài nguyên đang chạy; đi qua snapshot hoặc bản sao |
| DynamoDB, Aurora | Xem [2.4 §1.3](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#13-mã-hoá-theo-dịch-vụ-điều-đề-hay-hỏi) |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [IAM quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html)
- [RCP](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html)
- [Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html)
- [AWS Directory Service](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html)
- [Simple AD: đóng khách mới](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html)
- [KMS overview](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html)
- [KMS features](https://aws.amazon.com/kms/features/)
- [KMS pricing](https://aws.amazon.com/kms/pricing/)
- [KMS request quotas](https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html)
- [CloudHSM](https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html)
- [ACM certificate characteristics](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html)
- [ACM exportable certificates](https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html)
- [ACM: dịch vụ tích hợp](https://docs.aws.amazon.com/acm/latest/userguide/acm-services.html)
- [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/)
- [Secrets Manager quotas](https://docs.aws.amazon.com/secretsmanager/latest/userguide/reference_limits.html)
- [Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)
- [Systems Manager pricing](https://aws.amazon.com/systems-manager/pricing/)
- [GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)
- [GuardDuty data sources](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html)
- [Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)
- [Inspector quét EC2](https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html)
- [Security Hub CSPM](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html)
- [Security Hub](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub-v2.html)
- [Artifact](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)
- [Macie](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html)
- [Detective](https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html)
- [WAF: tài nguyên hỗ trợ](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html)
- [Shield Advanced: tài nguyên](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-protected-resources.html)
- [Shield Response Team](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html)
- [Shield pricing](https://aws.amazon.com/shield/pricing/)
- [Network Firewall](https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html)
- [Firewall Manager](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)
- [S3 mã hoá mặc định](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html)
- [RDS encryption](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
