# 🖥️ Tra cứu 01 — Compute và container

> Dùng để tra nhanh "dịch vụ này là gì, giới hạn bao nhiêu, bẫy ở đâu". Phần thiết kế nằm ở [1.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md), [3.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md) và [5.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md).

## 1. Amazon EC2

**Dùng khi:** cần toàn quyền hệ điều hành, GPU hoặc driver riêng, license gắn với phần cứng, hay phần mềm chưa đóng container được.

**Cơ chế chính**

- **Nitro:** instance đời mới dùng ENA cho mạng tăng cường (enhanced networking). Muốn đạt 256.000 IOPS trên một volume io2 thì instance phải thuộc hệ Nitro.
- **EFA (Elastic Fabric Adapter):** card mạng cho HPC và huấn luyện ML dùng MPI hoặc NCCL. Ứng dụng web không cần.
- **IMDSv2:** lấy metadata bằng session token; nên bắt buộc dùng để giảm rủi ro SSRF lấy trộm credential của role.
- **Hibernate:** ghi RAM xuống root volume EBS (root volume phải mã hoá), khởi động lại nhanh hơn cho ứng dụng nạp lâu.
- **Burstable (họ T):** tích CPU credit. Ở chế độ unlimited, vượt baseline kéo dài thì trả thêm tiền.

| Placement group | Đặt instance thế nào | Chọn khi | Giới hạn |
|---|---|---|---|
| Cluster | Gần nhau trong **một AZ** | HPC, độ trễ thấp giữa các node | Không trải nhiều AZ; tới 10 Gbps cho một luồng đơn (ngoài nhóm: 5 Gbps) |
| Partition | Chia nhóm rack tách biệt | HDFS, Cassandra, Kafka | Tối đa **7** partition mỗi AZ |
| Spread | Mỗi instance một phần cứng riêng | Vài instance quan trọng | Quy mô nhỏ |

| Giới hạn | Giá trị |
|---|---|
| Băng thông ENA | tới 100 Gbps trên loại instance hỗ trợ |
| Hibernate | RAM dưới 150 GiB (Linux), tới 16 GiB (Windows); tối đa 60 ngày |
| Spot bị thu hồi | báo trước 2 phút |

**So với láng giềng**

| Cần | Chọn |
|---|---|
| License tính theo socket/core (BYOL) | **Dedicated Host** (thấy được socket, core) |
| Chỉ cần phần cứng không dùng chung với khách khác | Dedicated Instance |
| Giữ chỗ dung lượng ở một AZ, không cam kết dài hạn | On-Demand Capacity Reservation |

**Góc SAP:** ODCR và Savings Plans giải hai bài toán khác nhau: một bên giữ **dung lượng**, một bên giảm **giá**. Muốn cả hai thì dùng cùng lúc ([X3 §27](../X-tong-hop/X3-so-sanh-dich-vu.md#27-savings-plans-ri-odcr-capacity-blocks)).

**Bẫy:** cluster placement group không phải giải pháp HA. Instance store mất dữ liệu khi stop, nên không dùng cho dữ liệu chính.

**Đọc sâu:** [3.1 §1.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#11-bức-tranh-các-mô-hình-mua-ec2-và-dịch-vụ-tương-đương) · [5.4 §4.2](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#42-ec2-automatic-instance-recovery-đã-kiểm-tra-docs) · [X1 Cây 26](../X-tong-hop/X1-cay-quyet-dinh.md#cây-26--mô-hình-mua-compute)

## 2. Mô hình mua EC2

| Mô hình | Giảm tối đa | Cam kết | Nhớ |
|---|---|---|---|
| Compute Savings Plans | 66% | $/giờ, 1 hoặc 3 năm | Áp cho EC2 (mọi family, Region), Fargate, Lambda |
| EC2 Instance Savings Plans | 72% | Family trong một Region | Rẻ hơn, kém linh hoạt hơn |
| Standard RI | 72% | Cấu hình instance | Sửa được, **không đổi** (exchange) được; bản zonal có giữ chỗ dung lượng |
| Convertible RI | 66% | Cấu hình instance | Đổi được sang cấu hình khác |
| Spot | 90% | Không | Chỉ cho tải chịu ngắt; chiến lược `price-capacity-optimized` là lựa chọn mặc định hợp lý |

**Bẫy:** tài liệu cũ ghi "RI giảm 40–60%" là thấp hơn mức trần AWS công bố. Chi tiết phân bổ trong tổ chức xem [3.1 §1.2](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#12-các-loại-savings-plans-theo-docs-aws) và [3.1 §1.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#13-reserved-instances--những-điểm-còn-ra-đề).

## 3. EC2 Auto Scaling

**Dùng khi:** giữ số instance khoẻ mạnh và co giãn theo tải.

| Loại policy | Dùng khi |
|---|---|
| Target tracking | Mặc định: giữ CPU hoặc request/target quanh một mức |
| Step scaling | Muốn phản ứng khác nhau theo độ vượt ngưỡng |
| Simple scaling | Kiểu cũ, phải chờ cooldown (mặc định 300 giây) giữa hai lần |
| Scheduled | Biết trước giờ cao điểm |
| Predictive | Tải lặp theo chu kỳ, ứng dụng khởi động chậm |

- **Launch template** là lựa chọn duy nhất cho hệ mới. Tài khoản tạo từ 01/10/2024 không tạo được launch configuration bằng bất kỳ cách nào.
- **Warm pool** giữ sẵn instance đã khởi tạo cho ứng dụng boot lâu. **Lifecycle hook** (mặc định chờ 1 giờ) để cài đặt hoặc rút log trước khi instance đổi trạng thái.
- Chính sách thu hồi mặc định ưu tiên loại instance dùng cấu hình cũ.

**Bẫy:** ASG chỉ dùng health check của EC2 nếu bạn không bật health check của ELB, nên ứng dụng chết mà máy còn sống vẫn được giữ lại.

**Đọc sâu:** [5.4 §3.1](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#31-bảng-các-loại-scaling-của-asg) · [5.4 §3.4](../D5-van-hanh-tu-dong-hoa/5.4-tu-dong-hoa-van-hanh.md#34-predictive-scaling-đã-kiểm-tra-docs) · [X3 §37](../X-tong-hop/X3-so-sanh-dich-vu.md#37-các-loại-scaling-và-cơ-chế-phục-hồi)

## 4. AWS Lambda

**Dùng khi:** xử lý sự kiện, API tải không đều, việc ngắn và không giữ trạng thái.

| Giới hạn | Giá trị |
|---|---|
| Timeout | **30 phút** (đề cũ: 15 phút); Managed Instances gọi async/ESM tới 90 phút |
| Bộ nhớ · CPU | 128 MB – 10.240 MB · 1.769 MB ≈ 1 vCPU |
| `/tmp` | 512 MB – 10.240 MB |
| Payload | 6 MB đồng bộ · 1 MB bất đồng bộ · 200 MB khi stream response |
| Đồng thời | 1.000 mỗi Region (nâng được); mỗi hàm tăng 1.000 môi trường mỗi 10 giây |
| Retry bất đồng bộ | thêm 2 lần |

| Cần | Chọn |
|---|---|
| Hết cold start, độ trễ ổn định | **Provisioned concurrency** |
| Giảm thời gian khởi tạo mà không giữ sẵn máy | **SnapStart** (Java 11+, Python 3.12+, .NET 8+) |
| Chặn một hàm chiếm hết quota, hoặc bảo vệ database phía sau | **Reserved concurrency** |

**Góc SAP:** Lambda gắn VPC muốn ra Internet phải đi qua NAT; gọi S3 hoặc DynamoDB thì dùng gateway endpoint cho rẻ. Gọi RDS từ nhiều hàm thì thêm RDS Proxy.

**Bẫy:** "việc chạy 20 phút thì Lambda không làm được" chỉ đúng với giới hạn cũ. Nếu đề viết rõ 15 phút, làm theo đề ([X6 §6.1](../X-tong-hop/X6-diem-moi-c03.md#61-lambda-timeout-tối-đa-của-hàm-theo-yêu-cầu-nâng-từ-15-lên-30-phút-tháng-112026)).

**Đọc sâu:** [1.1 §3.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#31-các-thành-phần-và-quyết-định) · [1.1 §9.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#91-lambda-concurrency-là-đơn-vị-co-giãn) · [3.1 §2.3](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#23-lambda-fargate-ec2-điểm-giao-nhau-chi-phí)

## 5. Amazon ECS và AWS Fargate

**Dùng khi:** chạy container kiểu AWS-native, không cần Kubernetes.

- **Task definition** mô tả container; **service** giữ số task và nối vào load balancer.
- **Task role** là quyền của ứng dụng; **task execution role** là quyền kéo image, ghi log, lấy secret.
- Fargate bắt buộc network mode `awsvpc`: mỗi task một ENI và security group riêng.

| Giới hạn Fargate | Giá trị |
|---|---|
| CPU, bộ nhớ mỗi task | tới **32 vCPU, 244 GB** (Linux); mốc cũ hay gặp là 16 vCPU/120 GB |
| Task Windows | 1, 2 hoặc 4 vCPU |
| Ổ đĩa tạm | 20 GiB mặc định, tối đa 200 GiB |
| Fargate Spot | giảm tới 70%, dành cho task chịu ngắt |
| Tính tiền | theo giây, tối thiểu 1 phút |

**Đọc sâu:** [1.1 §6.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#61-bản-đồ-lựa-chọn) · [1.1 §7.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#73-chọn-công-cụ-nào) · [X3 §9](../X-tong-hop/X3-so-sanh-dich-vu.md#9-ecs-fargate-eks-và-biến-thể)

## 6. Amazon EKS

**Dùng khi:** đội đã dùng Kubernetes, cần hệ sinh thái K8s hoặc chạy cả on-prem.

| Mục | Giá trị |
|---|---|
| Control plane, phiên bản hỗ trợ chuẩn | $0,10 mỗi cluster mỗi giờ |
| Phiên bản hỗ trợ mở rộng (extended support) | $0,60 mỗi cluster mỗi giờ |
| Pod trên Fargate | Không DaemonSet, không GPU, chỉ private subnet |

**Góc SAP:** để cluster rơi vào extended support là tăng 6 lần phí control plane; với hàng chục cluster, kế hoạch nâng cấp cũng là bài toán chi phí. Multi-cluster đa Region xem [4.2 §6.2](../D4-resilience-migration/4.2-disaster-recovery.md#62-các-mô-hình).

**Đọc sâu:** [1.1 §6.4](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#64-ecs-hay-eks) · [1.1 §9.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#93-eks-hpa-vpa-cluster-autoscaler-karpenter) · [2.1 §2.4](../D2-bao-mat-governance/2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa)

## 7. Amazon ECR

Kho image riêng: quét lỗ hổng, lifecycle policy, replication chéo Region và account. Đọc thẳng [1.1 §8.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#82-lifecycle-policy), [1.1 §8.3](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#83-replication-pull-through-cache-tag-immutability) và [5.2 §2.2](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#22-amazon-ecr-image-scanning).

## 8. AWS Elastic Beanstalk

**Dùng khi:** nhóm nhỏ muốn đưa code web lên nhanh mà vẫn thấy được EC2, ASG, ELB bên dưới. Không tính phí riêng, chỉ trả tiền tài nguyên.

| Chính sách deploy | Đặc điểm |
|---|---|
| All at once | Nhanh nhất, có gián đoạn (mặc định) |
| Rolling | Theo lô, giảm công suất trong lúc deploy |
| Rolling with additional batch | Theo lô, giữ đủ công suất |
| Immutable | Dựng bộ instance mới trong ASG riêng, rollback dễ |
| Traffic splitting | Canary: chia một phần traffic sang bản mới |

**Bẫy:** blue/green của Beanstalk là **hoán đổi CNAME giữa hai environment**, không phải một deployment policy. Xem [5.2 §5.3](../D5-van-hanh-tu-dong-hoa/5.2-cicd-devsecops.md#53-elastic-beanstalk-chính-sách-triển-khai-và-bluegreen).

## 9. Compute ở on-prem và biên

| Dịch vụ | Là gì | Trạng thái |
|---|---|---|
| **AWS Outposts rack** | Rack AWS đặt trong data center của bạn | Đang bán |
| **AWS Outposts server** (1U/2U) | Máy nhỏ cho cửa hàng, nhà máy | **AWS đã ngừng bán, không nhận khách mới** |
| **AWS Local Zones** | Compute và storage gần khu dân cư lớn, thuộc một Region mẹ | Trong phạm vi C03 |
| **AWS Wavelength** | Compute trong mạng 5G của nhà mạng | *Ngoài phạm vi C03* |

**Đọc sâu:** [1.3 §5.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#51-aws-outposts-rack-vs-server-thế-hệ-2) (đoạn chọn Outposts server ở đó cần đọc kèm trạng thái ngừng bán nêu trên).

## 10. Chỉ gặp như phương án nhiễu (ngoài phạm vi C03)

| Dịch vụ | Nhận diện | Trong C03 thay bằng |
|---|---|---|
| **AWS Batch** | Lập lịch batch job trên EC2, Fargate, ECS hoặc EKS | Step Functions + Fargate |
| **AWS App Runner** | PaaS container; **đóng với khách mới** | ECS Express Mode, Beanstalk |
| **Amazon Lightsail** | VPS giá gói | EC2 |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [EC2 placement groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html)
- [Enhanced networking](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html)
- [EFA](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/efa.html)
- [Hibernate: điều kiện](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html)
- [Hibernate: tổng quan](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-hibernate-overview.html)
- [IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)
- [T unlimited](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html)
- [Spot interruption notice](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html)
- [Spot allocation strategy](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-allocation-strategy.html)
- [Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)
- [EC2 Reserved Instances](https://aws.amazon.com/ec2/pricing/reserved-instances/)
- [Loại RI](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html)
- [Compute Savings Plans](https://aws.amazon.com/savingsplans/compute-pricing/)
- [EC2 Spot](https://aws.amazon.com/ec2/spot/)
- [Launch configurations](https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-configurations.html)
- [Scaling cooldown](https://docs.aws.amazon.com/autoscaling/ec2/userguide/Cooldown.html)
- [Lifecycle hooks](https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html)
- [Step và simple scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-simple-step.html)
- [Termination policy](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html)
- [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)
- [Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)
- [Lambda async retry](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html)
- [Lambda trong VPC ra Internet](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html)
- [Fargate task size](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html)
- [Fargate storage](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-storage.html)
- [Fargate pricing](https://aws.amazon.com/fargate/pricing/)
- [EKS pricing](https://aws.amazon.com/eks/pricing/)
- [EKS trên Fargate](https://docs.aws.amazon.com/eks/latest/userguide/fargate.html)
- [Beanstalk deployment policy](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html)
- [Beanstalk pricing](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html)
- [Outposts servers: End of Sale](https://docs.aws.amazon.com/outposts/latest/server-userguide/what-is-outposts.html)
- [Local Zones](https://docs.aws.amazon.com/local-zones/latest/ug/what-is-aws-local-zones.html)
- [AWS Batch](https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html)
- [App Runner](https://docs.aws.amazon.com/apprunner/latest/dg/what-is-apprunner.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
