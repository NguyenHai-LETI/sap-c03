# 🔎 Tra cứu dịch vụ AWS cho SAP-C03

Tra nhanh từng dịch vụ: dùng khi nào, giới hạn bao nhiêu, khác dịch vụ kế bên ở đâu, bẫy gì. Nội dung được cấu trúc lại từ bộ ghi chú SAA-C03 cá nhân; số liệu và trạng thái dịch vụ đã đối chiếu với trang AWS ngày 2026-12-23.

## 1. Dùng khi nào

| Bạn đang | Mở |
|---|---|
| Quên một dịch vụ là gì, giới hạn bao nhiêu | Bảng A–Z ở mục 3 |
| Học một skill của đề | File task D1–D5, không phải thư mục này |
| Phân vân giữa hai dịch vụ | [X3](../X-tong-hop/X3-so-sanh-dich-vu.md) |
| Làm sai một câu vì con số cũ | Mục 4, rồi [X5 §13](../X-tong-hop/X5-so-lieu-gioi-han.md#13-số-liệu-thay-đổi-gần-đây) |

**Quy ước:** mỗi mục đi theo thứ tự *dùng khi → cơ chế → giới hạn → so với láng giềng → góc SAP → bẫy → đọc sâu*; mục nhỏ bỏ bớt phần không cần. Ký hiệu **†** và chữ *ngoài phạm vi C03* nghĩa là dịch vụ chỉ nên gặp như phương án nhiễu.

## 2. Danh sách file

| File | Nội dung |
|---|---|
| [01-compute.md](./01-compute.md) | EC2, mô hình mua, Auto Scaling, Lambda, ECS/Fargate, EKS, Beanstalk, Outposts |
| [02-luu-tru.md](./02-luu-tru.md) | S3, EBS, EFS, FSx, AWS Backup |
| [03-database.md](./03-database.md) | RDS, Aurora, DynamoDB, ElastiCache, database chuyên dụng |
| [04-mang.md](./04-mang.md) | VPC, endpoint, TGW, DX/VPN, ELB, Route 53, CloudFront |
| [05-bao-mat-truy-cap.md](./05-bao-mat-truy-cap.md) | IAM, KMS, ACM, Secrets Manager, GuardDuty, WAF, Shield |
| [06-quan-tri-van-hanh.md](./06-quan-tri-van-hanh.md) | CloudWatch, CloudTrail, Config, Systems Manager, công cụ chi phí và dev |
| [07-tich-hop-api.md](./07-tich-hop-api.md) | SQS, SNS, EventBridge, Step Functions, API Gateway |
| [08-analytics.md](./08-analytics.md) | Kinesis, Athena, Glue, Redshift, EMR, OpenSearch |
| [09-migration.md](./09-migration.md) | MGN, DMS, DataSync, Storage Gateway, Transfer Family |
| [10-ai-ml.md](./10-ai-ml.md) | Bedrock, SageMaker AI, dịch vụ AI ngoài phạm vi |

## 3. Bảng A–Z

| Dịch vụ | Tra cứu | Đọc sâu |
|---|---|---|
| Amazon API Gateway | [07 §7](./07-tich-hop-api.md#7-amazon-api-gateway) | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| AWS App Runner † | [01 §10](./01-compute.md#10-chỉ-gặp-như-phương-án-nhiễu-ngoài-phạm-vi-c03) | [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ) |
| Amazon AppStream 2.0 (WorkSpaces Applications) † | [10 §4](./10-ai-ml.md#4-nhóm-khác-đã-rời-phạm-vi) | [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ) |
| AWS AppSync | [07 §8](./07-tich-hop-api.md#8-aws-appsync) | [X6 §4.3](../X-tong-hop/X6-diem-moi-c03.md#43-nhóm-vắng-tên-nhưng-aws-không-nói-bỏ) |
| AWS Artifact | [05 §7](./05-bao-mat-truy-cap.md#7-phát-hiện-và-đánh-giá) | [2.4 §5.2](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#52-aws-artifact) |
| Amazon Athena | [08 §3](./08-analytics.md#3-amazon-athena-và-aws-glue) | [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) |
| Amazon Aurora | [03 §3](./03-database.md#3-amazon-aurora) | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| AWS Backup | [02 §6](./02-luu-tru.md#6-aws-backup) | [4.3 §1.1](../D4-resilience-migration/4.3-business-continuity.md#11-mô-hình-cốt-lõi) |
| AWS Batch † | [01 §10](./01-compute.md#10-chỉ-gặp-như-phương-án-nhiễu-ngoài-phạm-vi-c03) | [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ) |
| Amazon Bedrock | [10 §1](./10-ai-ml.md#1-amazon-bedrock) | [1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md) |
| AWS Budgets | [06 §9](./06-quan-tri-van-hanh.md#9-công-cụ-chi-phí) | [3.3 §5.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#51-aws-budgets) |
| AWS Certificate Manager | [05 §5](./05-bao-mat-truy-cap.md#5-aws-certificate-manager) | [2.2 §2.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) |
| AWS CloudFormation, AWS CDK | [06 §11](./06-quan-tri-van-hanh.md#11-công-cụ-dev) | [5.1 §1.2](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#12-giải-phẫu-cloudformation-nhắc-nhanh-đủ-cho-professional) |
| Amazon CloudFront | [04 §8](./04-mang.md#8-amazon-cloudfront) | [3.2 §1.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#11-cấu-trúc-giá-cloudfront-theo-trang-pricing) |
| AWS CloudHSM | [05 §4](./05-bao-mat-truy-cap.md#4-aws-kms-và-aws-cloudhsm) | [2.2 §3](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) |
| AWS CloudTrail | [06 §4](./06-quan-tri-van-hanh.md#4-aws-cloudtrail) | [2.3 §3.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake) |
| Amazon CloudWatch | [06 §2](./06-quan-tri-van-hanh.md#2-amazon-cloudwatch) | [5.3 §1.2](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#12-cloudwatch-các-chi-tiết-hay-bị-hỏi) |
| AWS CodeBuild, CodeCommit, CodeDeploy, CodePipeline | [06 §11](./06-quan-tri-van-hanh.md#11-công-cụ-dev) | [5.2 §1.1](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#11-bộ-công-cụ-và-vai-trò) |
| Amazon Cognito | [05 §3](./05-bao-mat-truy-cap.md#3-đăng-nhập-và-danh-tính) | [2.1 §2.1](../D2-bao-mat-governance/2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) |
| AWS Compute Optimizer | [06 §9](./06-quan-tri-van-hanh.md#9-công-cụ-chi-phí) | [3.1 §3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#31-aws-compute-optimizer) |
| AWS Config | [06 §5](./06-quan-tri-van-hanh.md#5-aws-config) | [2.3 §6.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#61-aws-config-rules) |
| AWS Control Tower | [06 §6](./06-quan-tri-van-hanh.md#6-quản-lý-nhiều-account) | [2.3 §2.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40) |
| AWS Cost Explorer, CUR, Cost Categories | [06 §9](./06-quan-tri-van-hanh.md#9-công-cụ-chi-phí) | [3.3 §2.1](../D3-toi-uu-chi-phi/3.3-phan-bo-chi-phi.md#21-chọn-công-cụ) |
| Amazon Data Firehose | [08 §2](./08-analytics.md#2-các-dịch-vụ-streaming-khác) | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| AWS Data Transfer Terminal | [09 §2](./09-migration.md#2-chọn-công-cụ) | [4.1 §3.5](../D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject) |
| AWS DataSync | [09 §5](./09-migration.md#5-aws-datasync) | [4.1 §3.5](../D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject) |
| AWS Direct Connect | [04 §5](./04-mang.md#5-aws-direct-connect-và-vpn) | [1.3 §1.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#11-direct-connect-dx-các-khái-niệm-bắt-buộc-nắm) |
| AWS Directory Service | [05 §3](./05-bao-mat-truy-cap.md#3-đăng-nhập-và-danh-tính) | [2.1 §1.1](../D2-bao-mat-governance/2.1-identity-federation.md#11-ba-cách-đưa-nhân-viên-vào-aws--chọn-thế-nào) |
| AWS DMS | [09 §4](./09-migration.md#4-aws-dms) | [4.1 §3.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc) |
| Amazon DocumentDB | [03 §6](./03-database.md#6-database-chuyên-dụng) | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| Amazon DynamoDB, DAX | [03 §4](./03-database.md#4-amazon-dynamodb) | [1.5 §3.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) |
| Amazon EBS | [02 §2](./02-luu-tru.md#2-amazon-ebs) | [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) |
| Amazon EC2 | [01 §1](./01-compute.md#1-amazon-ec2) | [3.1 §1.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#11-bức-tranh-các-mô-hình-mua-ec2-và-dịch-vụ-tương-đương) |
| Amazon EC2 Auto Scaling | [01 §3](./01-compute.md#3-ec2-auto-scaling) | [5.4 §3.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg) |
| Amazon ECR | [01 §7](./01-compute.md#7-amazon-ecr) | [1.1 §8.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy) |
| Amazon ECS, AWS Fargate | [01 §5](./01-compute.md#5-amazon-ecs-và-aws-fargate) | [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) |
| Amazon EFS | [02 §4](./02-luu-tru.md#4-amazon-efs) | [1.5 §5.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#54-efs) |
| Amazon EKS | [01 §6](./01-compute.md#6-amazon-eks) | [1.1 §6.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks) |
| AWS Elastic Beanstalk | [01 §8](./01-compute.md#8-aws-elastic-beanstalk) | [5.2 §5.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#53-elastic-beanstalk-chính-sách-triển-khai-và-bluegreen) |
| Elastic Load Balancing (ALB, NLB, GWLB) | [04 §6](./04-mang.md#6-elastic-load-balancing) | [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) |
| Amazon ElastiCache | [03 §5](./03-database.md#5-amazon-elasticache-memorydb-và-dax) | [1.5 §6.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax) |
| Amazon EMR | [08 §5](./08-analytics.md#5-amazon-emr) | [1.5 §2.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#23-batch-và-xử-lý-lớn) |
| Amazon EventBridge | [07 §4](./07-tich-hop-api.md#4-amazon-eventbridge) | [1.1 §5.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#51-cách-hoạt-động) |
| AWS Firewall Manager | [05 §8](./05-bao-mat-truy-cap.md#8-bảo-vệ-lớp-mạng-và-ứng-dụng) | [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng) |
| Amazon FSx | [02 §5](./02-luu-tru.md#5-amazon-fsx) | [1.5 §5.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể) |
| AWS Global Accelerator | [04 §9](./04-mang.md#9-aws-global-accelerator) | [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) |
| AWS Glue | [08 §3](./08-analytics.md#3-amazon-athena-và-aws-glue) | [1.5 §2.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#23-batch-và-xử-lý-lớn) |
| Amazon GuardDuty | [05 §7](./05-bao-mat-truy-cap.md#7-phát-hiện-và-đánh-giá) | [2.3 §3.4](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#34-guardduty-security-hub-security-lake) |
| AWS Health Dashboard | [06 §1](./06-quan-tri-van-hanh.md#1-phân-biệt-cloudwatch-cloudtrail-config-x-ray) | [5.4 §1.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#12-aws-health) |
| AWS IAM Identity Center | [05 §3](./05-bao-mat-truy-cap.md#3-đăng-nhập-và-danh-tính) | [2.1 §1.2](../D2-bao-mat-governance/2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm) |
| AWS IAM, AWS STS | [05 §1](./05-bao-mat-truy-cap.md#1-aws-iam) | [2.1 §3.1](../D2-bao-mat-governance/2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu) |
| Amazon Inspector | [05 §7](./05-bao-mat-truy-cap.md#7-phát-hiện-và-đánh-giá) | [2.3 §7.1](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#71-amazon-inspector) |
| Amazon Keyspaces | [03 §6](./03-database.md#6-database-chuyên-dụng) | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| Amazon Kinesis Data Streams | [08 §1](./08-analytics.md#1-amazon-kinesis-data-streams) | [1.1 §1.5](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#15-kinesis-data-streams-log-có-thứ-tự-theo-shard) |
| AWS KMS | [05 §4](./05-bao-mat-truy-cap.md#4-aws-kms-và-aws-cloudhsm) | [2.2 §1.1](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#11-các-loại-khoá-và-nơi-sinh-key-material) |
| AWS Lake Formation | [08 §7](./08-analytics.md#7-aws-lake-formation) | [1.5 §7.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh) |
| AWS Lambda | [01 §4](./01-compute.md#4-aws-lambda) | [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) |
| AWS Local Zones, AWS Outposts | [01 §9](./01-compute.md#9-compute-ở-on-prem-và-biên) | [1.3 §5.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) |
| Amazon Macie †, Amazon Detective † | [05 §7](./05-bao-mat-truy-cap.md#7-phát-hiện-và-đánh-giá) | [2.4 Bẫy](../D2-bao-mat-governance/2.4-tuan-thu-compliance.md#bẫy-thường-gặp) |
| Amazon Managed Service for Apache Flink | [08 §2](./08-analytics.md#2-các-dịch-vụ-streaming-khác) | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Amazon MemoryDB | [03 §5](./03-database.md#5-amazon-elasticache-memorydb-và-dax) | [1.5 §6.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax) |
| Amazon MQ | [07 §5](./07-tich-hop-api.md#5-amazon-mq) | [1.3 §3.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#33-chọn-brokerqueue) |
| Amazon MSK | [08 §2](./08-analytics.md#2-các-dịch-vụ-streaming-khác) | [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) |
| Amazon Neptune | [03 §6](./03-database.md#6-database-chuyên-dụng) | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| AWS Network Firewall | [05 §8](./05-bao-mat-truy-cap.md#8-bảo-vệ-lớp-mạng-và-ứng-dụng) | [1.4 §3.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) |
| Amazon OpenSearch Service | [08 §6](./08-analytics.md#6-amazon-opensearch-service) | [X3 §40](../X-tong-hop/X3-so-sanh-dich-vu.md#40-vector-store-cho-knowledge-bases) |
| AWS Organizations | [05 §2](./05-bao-mat-truy-cap.md#2-aws-organizations-scp-và-rcp) | [2.3 §1.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#12-khái-niệm-cốt-lõi-của-organizations) |
| AWS PrivateLink, VPC endpoint | [04 §3](./04-mang.md#3-vpc-endpoint-và-aws-privatelink) | [1.4 §1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#14-aws-privatelink) |
| Amazon QuickSight (AWS Quick) | [08 §8](./08-analytics.md#8-amazon-quicksight-nay-là-aws-quick) | [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) |
| AWS RAM | [06 §6](./06-quan-tri-van-hanh.md#6-quản-lý-nhiều-account) | [2.3 §4.2](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#42-tài-nguyên-hay-ra-đề) |
| Amazon RDS, RDS Proxy | [03 §2](./03-database.md#2-amazon-rds) | [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) |
| Amazon Redshift | [08 §4](./08-analytics.md#4-amazon-redshift) | [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) |
| Amazon Route 53 | [04 §7](./04-mang.md#7-amazon-route-53) | [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) |
| Amazon S3, S3 Glacier | [02 §1](./02-luu-tru.md#1-amazon-s3) | [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) |
| Amazon SageMaker AI | [10 §2](./10-ai-ml.md#2-amazon-sagemaker-ai) | [1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md) |
| Savings Plans, Reserved Instances, Spot | [01 §2](./01-compute.md#2-mô-hình-mua-ec2) | [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) |
| AWS Secrets Manager, Parameter Store | [05 §6](./05-bao-mat-truy-cap.md#6-aws-secrets-manager-và-parameter-store) | [5.1 §3.1](../D5-van-hanh-tu-dong-hoa/5.1-infrastructure-as-code.md#31-secrets-manager-và-parameter-store) |
| AWS Security Hub, Security Hub CSPM | [05 §7](./05-bao-mat-truy-cap.md#7-phát-hiện-và-đánh-giá) | [2.3 §6.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#63-security-hub-cspm-và-aws-security-hub-mới-tên-gọi-và-phạm-vi) |
| AWS Shield | [05 §8](./05-bao-mat-truy-cap.md#8-bảo-vệ-lớp-mạng-và-ứng-dụng) | [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng) |
| AWS Snow Family † | [09 §8](./09-migration.md#8-chỉ-gặp-như-phương-án-nhiễu) | [4.1 Bẫy](../D4-resilience-migration/4.1-chien-luoc-migration.md#bẫy-thường-gặp) |
| Amazon SNS | [07 §3](./07-tich-hop-api.md#3-amazon-sns) | [1.1 §1.7](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#17-chọn-dịch-vụ-messaging) |
| Amazon SQS | [07 §2](./07-tich-hop-api.md#2-amazon-sqs) | [1.1 §1.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#12-sqs-standard-và-fifo) |
| AWS Step Functions | [07 §6](./07-tich-hop-api.md#6-aws-step-functions) | [1.1 §4.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#42-aws-step-functions) |
| AWS Storage Gateway | [09 §6](./09-migration.md#6-aws-storage-gateway) | [1.3 §2.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#21-bốn-công-cụ-bốn-vai-trò) |
| AWS Systems Manager | [06 §7](./06-quan-tri-van-hanh.md#7-aws-systems-manager) | [5.4 §5.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#51-systems-manager-automation-đã-kiểm-tra-docs) |
| Amazon Timestream | [03 §6](./03-database.md#6-database-chuyên-dụng) | [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) |
| AWS Transfer Family | [09 §7](./09-migration.md#7-aws-transfer-family) | [1.3 §2.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#21-bốn-công-cụ-bốn-vai-trò) |
| AWS Transform MGN | [09 §3](./09-migration.md#3-aws-transform-mgn) | [4.1 §2.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#21-aws-transform-mgn-là-gì) |
| AWS Transit Gateway, VPC peering | [04 §4](./04-mang.md#4-kết-nối-vpc-với-vpc) | [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| AWS Trusted Advisor, AWS Support | [06 §8](./06-quan-tri-van-hanh.md#8-aws-trusted-advisor-và-aws-support) | [X6 §4.3](../X-tong-hop/X6-diem-moi-c03.md#43-nhóm-vắng-tên-nhưng-aws-không-nói-bỏ) |
| Amazon VPC, NAT gateway | [04 §1](./04-mang.md#1-amazon-vpc) | [1.4 §2.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr) |
| AWS VPN | [04 §5](./04-mang.md#5-aws-direct-connect-và-vpn) | [1.3 §1.8](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#18-so-sánh-các-lựa-chọn-kết-nối) |
| AWS WAF | [05 §8](./05-bao-mat-truy-cap.md#8-bảo-vệ-lớp-mạng-và-ứng-dụng) | [1.4 §3.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#34-aws-waf-và-bảo-vệ-lớp-ứng-dụng) |
| Amazon WorkSpaces † | [10 §4](./10-ai-ml.md#4-nhóm-khác-đã-rời-phạm-vi) | [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ) |
| AWS X-Ray | [06 §3](./06-quan-tri-van-hanh.md#3-aws-x-ray) | [5.3 §1.3](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#13-distributed-tracing-x-ray-và-việc-chuyển-sang-opentelemetry) |

## 4. Kiến thức SAA cũ cần sửa trong đầu

Đây là các con số và quy tắc trong ghi chú SAA hoặc đề cũ nay đã đổi, thuộc nhóm dễ làm mất điểm nhất. Nếu đề nêu rõ con số cũ thì suy luận theo đề.

| Chủ đề | Từng học | Hiện nay | Xem |
|---|---|---|---|
| Lambda timeout | 15 phút | 30 phút | [01 §4](./01-compute.md#4-aws-lambda) |
| Fargate | 16 vCPU, 120 GB | 32 vCPU, 244 GB | [01 §5](./01-compute.md#5-amazon-ecs-và-aws-fargate) |
| EBS gp3 | 16.000 IOPS, 16 TiB | 80.000 IOPS, 64 TiB | [02 §2](./02-luu-tru.md#2-amazon-ebs) |
| EBS và AZ | Luôn trong một AZ | Có Multi-AZ volume cho gp3, io2 | [02 §2](./02-luu-tru.md#2-amazon-ebs) |
| Object S3 lớn nhất | 5 TB | 48,8 TiB | [02 §1](./02-luu-tru.md#1-amazon-s3) |
| Aurora | 128 TB, 5 Region phụ, không về 0 ACU | 256 TiB (engine mới), 10 Region phụ, 0–384 ACU | [03 §3](./03-database.md#3-amazon-aurora) |
| RDS read replica | 5 | 15 | [03 §2](./03-database.md#2-amazon-rds) |
| ALB cross-zone | Không tắt được | Tắt được ở target group | [04 §6](./04-mang.md#6-elastic-load-balancing) |
| Origin của CloudFront | Phải public | VPC origins cho private subnet | [04 §8](./04-mang.md#8-amazon-cloudfront) |
| KMS | FIPS 140-2 Level 2 | FIPS 140-3 Level 3 | [05 §4](./05-bao-mat-truy-cap.md#4-aws-kms-và-aws-cloudhsm) |
| Chứng chỉ ACM public | Không xuất được | Có loại exportable | [05 §5](./05-bao-mat-truy-cap.md#5-aws-certificate-manager) |
| Message SQS | 256 KB | 1 MiB | [07 §2](./07-tich-hop-api.md#2-amazon-sqs) |
| EventBridge | Không có thứ tự | Custom Event Bus mới có FIFO | [07 §4](./07-tich-hop-api.md#4-amazon-eventbridge) |
| Snowball | Đáp án cho dữ liệu lớn | Ngoài phạm vi, hết hỗ trợ 31/12/2026 | [09 §8](./09-migration.md#8-chỉ-gặp-như-phương-án-nhiễu) |

## 🔗 Tham khảo

Link trang AWS nằm ở cuối từng file. Nhật ký sửa lỗi so với ghi chú gốc: [.orchestration/status.md](../.orchestration/status.md). Phạm vi dịch vụ C03: [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
