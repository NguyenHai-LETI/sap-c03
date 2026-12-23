# 🛡️ Domain 4 — Tổng quan: Resilience, Migration, and Business Continuity
> Trọng số **15%** (khoảng **10 trên 65** câu tính điểm, chính xác là ~9,75) · 3 task, 17 skill (1 skill mới ở C03: 4.2.6) · Đọc file này trước, rồi đi vào từng task file. Điểm đỗ SAP-C03 là 750; đề 75 câu (65 tính điểm, 10 không tính), 180 phút.

## 🎯 Domain 4 kiểm tra điều gì

Domain 4 gom ba bài toán "đưa hệ thống sang AWS và giữ cho nó sống":

1. **Migration (4.1):** chọn chiến lược 7R cho từng workload, rồi chọn công cụ đúng cho từng loại dữ liệu (server, database, file, mainframe), kèm cách dựng wave và giảm rủi ro cutover.
2. **Disaster recovery (4.2):** từ yêu cầu RTO, RPO và ngân sách chọn một trong bốn chiến lược DR, ghép cơ chế sao chép, cơ chế chuyển lưu lượng và cách kiểm thử. Mảng mới của C03 là multi-cluster EKS/ECS.
3. **Business continuity (4.3):** backup có quản trị tập trung nhiều tài khoản, chống ransomware và xoá nhầm (bất biến, cô lập), kiến trúc tự chịu lỗi, chaos engineering bằng FIS.

Đặc trưng của câu hỏi domain này: gần như mọi câu có **một con số** (RTO, RPO, số TB, số ngày retention, số tài khoản) hoặc **một từ khoá loại trừ** ("no one, including root", "without changing the application", "LEAST operational overhead", "does not rely on the control plane"). Phần lớn phương án nhiễu đúng về công nghệ nhưng sai về một ràng buộc, ví dụ dùng replication thay cho backup, dùng governance mode thay cho compliance, dùng DNS failover khi đề cấm phụ thuộc cache.

Sự thay đổi lớn nhất so với C02: nhiều dịch vụ "kinh điển" của domain này đã **đóng cho khách hàng mới** hoặc **sắp ngừng**, nên đáp án hiện đại thường là dịch vụ khác:

| Dịch vụ / tính năng | Trạng thái (cập nhật 12/2026) | Hướng hiện đại |
|---|---|---|
| AWS Migration Hub, Application Discovery Service | Đóng khách mới 07/11/2025; **ngừng hoạt động 31/03/2027** | AWS Transform (discovery, planning, wave) |
| Migration Hub Refactor Spaces | Đóng khách mới 07/11/2025 | ALB, API Gateway, CloudFront dựng thủ công |
| DMS Fleet Advisor | Không nhận khách mới từ 20/05/2025; **ngừng 20/05/2026** | Migration Evaluator |
| AWS Mainframe Modernization (cả self-managed lẫn managed runtime) | Đóng khách mới | AWS Transform for mainframe (refactor sang Java) |
| MGN agentless replication (vCenter client) | **Hết hỗ trợ 15/12/2027** | Agent-based, hoặc AWS Transform for VMware |
| ARC readiness check | Đóng khách mới từ 30/04/2026 | ARC Region switch (có plan evaluation) |
| Snow Family | Ngoài phạm vi C03 | DataSync, Data Transfer Terminal |

Tên chuẩn theo exam guide C03: **AWS Transform MGN (previously AWS Application Migration Service)**, **AWS Transform**, **Amazon Application Recovery Controller (ARC)**.

## 📋 Bản đồ task, file, skill và dịch vụ

| Task | File | Số skill (mới) | Chủ đề lõi | Dịch vụ trọng tâm |
|---|---|---|---|---|
| 4.1 | [4.1-chien-luoc-migration.md](4.1-chien-luoc-migration.md) | 6 (0) | Discovery và wave, 7R, rehost, database và dữ liệu, replatform, refactor, mainframe và legacy | AWS Transform, Transform MGN, Migration Evaluator, DMS và Schema Conversion/SCT, DataSync, RDS/Aurora/RDS Custom, ECS/Fargate, Lambda, Amazon EVS |
| 4.2 | [4.2-disaster-recovery.md](4.2-disaster-recovery.md) | 6 (1) | RTO/RPO và bốn chiến lược, sao chép liên tục, đánh giá và runbook, DR đa Region, kiểm thử DR, multi-cluster container | Elastic Disaster Recovery, Resilience Hub, Systems Manager Automation, Route 53, Global Accelerator, ARC (routing control, Region switch, zonal shift), Aurora Global Database, DynamoDB global tables, S3 CRR, EKS/ECS, ECR replication |
| 4.3 | [4.3-business-continuity.md](4.3-business-continuity.md) | 5 (0) | Backup tập trung, kiểm thử failover, kiến trúc chịu lỗi, chống ransomware, chaos engineering | AWS Backup (Organizations policy, Vault Lock, logically air-gapped vault, restore testing, Backup Audit Manager), S3 Object Lock, EBS snapshot lock, Recycle Bin, FIS, ASG, EC2 auto recovery |

### Skill → mục trong file

| Skill | Nội dung | Vào mục |
|---|---|---|
| 4.1.1 | Discovery, portfolio, 7R, wave | [4.1 mục 1](4.1-chien-luoc-migration.md#1-discovery-và-portfolio-assessment-skill-411) |
| 4.1.2 | Rehost: Transform MGN, AWS Transform | [4.1 mục 2](4.1-chien-luoc-migration.md#2-rehosting-aws-transform-mgn-và-aws-transform-skill-412) |
| 4.1.3 | DMS, Schema Conversion, DataSync | [4.1 mục 3](4.1-chien-luoc-migration.md#3-migration-database-và-dữ-liệu-skill-413) |
| 4.1.4 | Replatform sang dịch vụ managed | [4.1 mục 4](4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414) |
| 4.1.5 | Refactor, strangler fig | [4.1 mục 5](4.1-chien-luoc-migration.md#5-refactor-microservices-serverless-strangler-fig-skill-415) |
| 4.1.6 | Mainframe, .NET, VMware, database legacy | [4.1 mục 6](4.1-chien-luoc-migration.md#6-hiện-đại-hoá-workload-legacy-skill-416) |
| 4.2.1 | RTO/RPO, bốn chiến lược DR, chi phí | [4.2 mục 1](4.2-disaster-recovery.md#1-rto-rpo-chi-phí-và-bốn-chiến-lược-dr-skill-421) |
| 4.2.2 | Elastic Disaster Recovery | [4.2 mục 2](4.2-disaster-recovery.md#2-elastic-disaster-recovery-sao-chép-liên-tục-skill-422) |
| 4.2.3 | Resilience Hub, runbook Systems Manager | [4.2 mục 3](4.2-disaster-recovery.md#3-đánh-giá-dr-và-quy-trình-phục-hồi-resilience-hub-systems-manager-skill-423) |
| 4.2.4 | DR đa Region: replication, Route 53, Global Accelerator, ARC | [4.2 mục 4](4.2-disaster-recovery.md#4-dr-đa-region-sao-chép-dữ-liệu-và-failover-skill-424) |
| 4.2.5 | Kiểm thử và xác thực DR | [4.2 mục 5](4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425) |
| 4.2.6 (**mới**) | Multi-cluster EKS/ECS | [4.2 mục 6](4.2-disaster-recovery.md#6-chiến-lược-multi-cluster-container-eks-và-ecs-skill-426-mới-ở-c03) |
| 4.3.1 | AWS Backup tập trung, cross-account | [4.3 mục 1](4.3-business-continuity.md#1-aws-backup-quản-trị-sao-lưu-tập-trung-và-cross-account-skill-431) |
| 4.3.2 | Kiểm thử failover, đo RTO | [4.3 mục 2](4.3-business-continuity.md#2-kiểm-thử-failover-và-đo-thời-gian-phục-hồi-skill-432) |
| 4.3.3 | Redundancy, fault tolerance, self-healing | [4.3 mục 3](4.3-business-continuity.md#3-kiến-trúc-chịu-lỗi-kỹ-thuật-dư-thừa-fault-tolerance-self-healing-skill-433) |
| 4.3.4 | Chống ransomware và xoá nhầm | [4.3 mục 4](4.3-business-continuity.md#4-bảo-vệ-dữ-liệu-trước-ransomware-và-xoá-nhầm-skill-434) |
| 4.3.5 | Chaos engineering với FIS | [4.3 mục 5](4.3-business-continuity.md#5-chaos-engineering-với-aws-fault-injection-service-skill-435) |

Phân công sở hữu nội dung (tránh học lặp): AWS Backup, Vault Lock và chống ransomware nằm ở **4.3**; ARC, Elastic Disaster Recovery, Resilience Hub nằm ở **4.2**; Route 53 routing policy và Global Accelerator nằm ở [Task 1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) (4.2 chỉ nói khía cạnh DR); Aurora Global Database và DynamoDB global tables nằm ở [Task 1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md); DataSync, Storage Gateway, Direct Connect nằm ở [Task 1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md); chi phí lưu giữ backup ở Task 3.4.

## 🗺️ Các vùng quyết định hay ra đề

```mermaid
flowchart TD
  D4["Domain 4"] --> M["Migration"]
  D4 --> R["Disaster recovery"]
  D4 --> C["Business continuity"]
  M --> M1["7R: rehost, replatform, refactor, relocate, retire, retain, repurchase"]
  M --> M2["Công cụ theo loại dữ liệu: MGN, DMS, DataSync, AWS Transform"]
  M --> M3["Cutover: CDC, wave, rollback"]
  R --> R1["Bốn chiến lược theo RTO/RPO/chi phí"]
  R --> R2["Tầng dữ liệu: Aurora Global, global tables, S3 CRR, DRS"]
  R --> R3["Chuyển lưu lượng: Route 53, Global Accelerator, ARC"]
  R --> R4["Kiểm thử: drill, Resilience Hub, practice run"]
  C --> C1["Backup: Organizations policy, cross-account, restore testing"]
  C --> C2["Bất biến: Vault Lock, Object Lock, snapshot lock, LAG vault"]
  C --> C3["Chịu lỗi: Multi-AZ, self-healing, static stability"]
  C --> C4["Chaos: FIS, stop condition, steady state"]
```

### Quyết định 1: chiến lược DR theo RTO, RPO, chi phí

| Yêu cầu | Chiến lược | Tài nguyên ở Region DR lúc bình thường | Chi phí | Đọc |
|---|---|---|---|---|
| RTO/RPO tính bằng giờ-ngày | Backup and restore | Chỉ bản sao dữ liệu | $ | [4.2 §1.2](4.2-disaster-recovery.md#1-rto-rpo-chi-phí-và-bốn-chiến-lược-dr-skill-421) |
| RPO phút, RTO 10 đến 60 phút | Pilot light | DB chạy, tầng ứng dụng tắt (capacity 0) | $$ | [4.2 §1.3](4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu) |
| RPO giây, RTO phút | Warm standby | Cả stack thu nhỏ, nhận được lưu lượng | $$$ | như trên |
| RTO/RPO gần 0, chịu mất Region mà không gián đoạn | Multi-site active/active | Cả stack đủ capacity | $$$$ | [4.2 §4.6](4.2-disaster-recovery.md#1-rto-rpo-chi-phí-và-bốn-chiến-lược-dr-skill-421) |
| Server tại chỗ hoặc EC2, RPO giây, không muốn trả compute chạy sẵn | Elastic Disaster Recovery | Replication server nhỏ + EBS staging | $$ | [4.2 mục 2](4.2-disaster-recovery.md#2-elastic-disaster-recovery-sao-chép-liên-tục-skill-422) |

Ba quy tắc đọc đề: (1) **tầng dữ liệu quyết định RPO**, tầng ứng dụng quyết định RTO; (2) chỉ cần **chống xoá nhầm hoặc ransomware** mà không đòi RTO thấp thì đó là bài của AWS Backup (4.3), không phải DR đa Region; (3) con số RTO/RPO trong bảng chiến lược chỉ là **khoảng định hướng**, đề sẽ cho số cụ thể để bạn chọn giữa hai ô liền kề.

### Quyết định 2: chọn R trong 7R và công cụ

| Dấu hiệu trong đề | R | Công cụ | Đọc |
|---|---|---|---|
| Deadline gấp, hàng trăm server, ít đổi gì | Rehost | Transform MGN (+ AWS Transform để lập wave) | [4.1 mục 2](4.1-chien-luoc-migration.md#2-rehosting-aws-transform-mgn-và-aws-transform-skill-412) |
| "Reduce operational overhead", giữ code | Replatform | RDS/Aurora, ECS/Fargate, Beanstalk, Lambda | [4.1 mục 4](4.1-chien-luoc-migration.md#4-replatform-với-dịch-vụ-managed-skill-414) |
| Cần scale từng chức năng, không big-bang | Refactor | Strangler fig (ALB/API Gateway/CloudFront), Lambda, EventBridge | [4.1 mục 5](4.1-chien-luoc-migration.md#5-refactor-microservices-serverless-strangler-fig-skill-415) |
| Đang chạy VMware, giữ công cụ vận hành, thoát data center nhanh | Relocate | Amazon EVS | [4.1 §1.2](4.1-chien-luoc-migration.md#1-discovery-và-portfolio-assessment-skill-411) |
| Ứng dụng không còn giá trị / bị ràng buộc pháp lý hoặc độ trễ | Retire / Retain | Không, hoặc Outposts và hybrid | như trên |
| Database khác engine | Heterogeneous | Schema Conversion/SCT + DMS full load + CDC | [4.1 mục 3](4.1-chien-luoc-migration.md#3-migration-database-và-dữ-liệu-skill-413) |
| Database cùng engine | Homogeneous | Công cụ native, DMS homogeneous data migration, replica + promote | như trên |
| File NFS/SMB lớn, có throttle và kiểm tra toàn vẹn | Chuyển dữ liệu | DataSync | như trên |
| Mainframe, thoát phụ thuộc COBOL | Refactor | AWS Transform for mainframe | [4.1 mục 6](4.1-chien-luoc-migration.md#6-hiện-đại-hoá-workload-legacy-skill-416) |

## 💡 Mẹo chung của domain

1. **Bắt đầu bằng RTO và RPO.** Gạch chân hai con số rồi mới nghĩ tới dịch vụ. Nếu đề không cho RTO/RPO thì tìm "downtime tolerance", "data loss" hay "must be available during a Region failure".
2. **Replication không phải backup.** Mọi cơ chế nhân bản (S3 CRR, global tables, Aurora Global, read replica) nhân bản cả xoá nhầm và dữ liệu bị mã hoá. Ransomware và xoá nhầm cần backup **bất biến** và **tách tài khoản**.
3. **Chọn đúng "khoá".** Governance mode = người có quyền vẫn gỡ được; Compliance mode = không ai gỡ được (kể cả root). Đề nói "no one, including the root user" thì chỉ còn Compliance. Recycle Bin không ngăn xoá, chỉ cho khôi phục.
4. **Control plane và data plane.** Failover tin cậy chỉ dựa vào data plane (health check tự đổi trạng thái, ARC routing control, Region switch có data plane ở mỗi Region). Câu có "update the DNS record manually" hay "run a Lambda in the failed Region" gần như luôn sai.
5. **DNS có TTL, IP tĩnh thì không.** "Clients cache DNS", "allow-list IP", "TCP/UDP", "failover trong vài chục giây" → Global Accelerator. "Rẻ nhất, chấp nhận TTL" → Route 53.
6. **Migration: tên công cụ theo loại dữ liệu.** Server nguyên khối = MGN; database = DMS (+ Schema Conversion nếu khác engine); file = DataSync; mainframe = AWS Transform; discovery và wave = AWS Transform. DMS không chuyển stored procedure, MGN không đổi engine.
7. **Tính toán trước khi chọn.** Dung lượng chia băng thông ra thời gian (100 TB qua 1 Gbps ≈ 11 đến 12 ngày) để loại phương án "truyền qua mạng"; capacity Region còn lại phải gánh 100% khi active/active mất một Region.
8. **Test mới là DR.** Phương án có drill, restore testing, FIS có stop condition, practice run thắng phương án "tin vào thiết kế".
9. **Nhớ trạng thái dịch vụ.** Dịch vụ đã đóng cho khách mới (Migration Hub, ADS, Mainframe Modernization, ARC readiness check, Refactor Spaces, Fleet Advisor) hiếm khi là đáp án đúng cho tình huống "công ty chưa dùng bao giờ".
10. **"Choose TWO" là hai mảnh ghép khác loại.** Ví dụ một cho bất biến (vault lock compliance hoặc LAG vault) và một cho khả năng khôi phục khi tài khoản bị chiếm (chia sẻ qua RAM); hoặc một cho schema, một cho dữ liệu (Schema Conversion + DMS CDC).
11. **Lambda timeout.** Từ 11/2026, hàm Lambda on-demand chạy tối đa **30 phút** mỗi lần gọi (trước đó 15 phút). Đề cũ vẫn có thể giả định 15 phút; nếu đáp án đúng phụ thuộc đúng con số đó, đọc kỹ ngữ cảnh.

## ⚠️ 15 bẫy lớn nhất của Domain 4

Mỗi task file còn có danh sách bẫy riêng: [4.1](4.1-chien-luoc-migration.md#bẫy-thường-gặp), [4.2](4.2-disaster-recovery.md#bẫy-thường-gặp), [4.3](4.3-business-continuity.md#bẫy-thường-gặp).

| # | Bẫy ("nghe đúng nhưng sai vì...") | Học ở |
|---|---|---|
| 1 | Dùng DMS để chuyển cả schema phức tạp. Sai: DMS chỉ tạo bảng và khoá chính; view, stored procedure, trigger cần Schema Conversion/SCT. | [4.1 mục 3](4.1-chien-luoc-migration.md#3-migration-database-và-dữ-liệu-skill-413) |
| 2 | Chọn agentless discovery để thấy tiến trình hoặc server vật lý. Sai: Agentless Collector chỉ cho VM VMware và không nhìn vào bên trong VM. | [4.1 mục 1](4.1-chien-luoc-migration.md#1-discovery-và-portfolio-assessment-skill-411) |
| 3 | Rehost khi đề nhấn "reduce operational overhead", hoặc dùng MGN để đổi engine database. Sai: MGN chép nguyên server, không giảm việc vá/backup và không đổi engine. | [4.1 §2.5](4.1-chien-luoc-migration.md#2-rehosting-aws-transform-mgn-và-aws-transform-skill-412) |
| 4 | Migration Hub/ADS hay AWS Mainframe Modernization là đáp án mặc định cho chương trình mới. Sai: Hub/ADS ngừng 31/03/2027, Mainframe Modernization đóng khách mới; đáp án mới là AWS Transform. | [4.1 §1.3](4.1-chien-luoc-migration.md#1-discovery-và-portfolio-assessment-skill-411), [mục 6](4.1-chien-luoc-migration.md#6-hiện-đại-hoá-workload-legacy-skill-416) |
| 5 | Route 53 weighted để strangler từng đường dẫn. Sai: DNS không định tuyến theo path; dùng ALB rule, API Gateway hoặc CloudFront. | [4.1 mục 5](4.1-chien-luoc-migration.md#5-refactor-microservices-serverless-strangler-fig-skill-415) |
| 6 | Pilot light cho "có thể phục vụ lưu lượng ngay". Sai: đó là warm standby; pilot light phải bật tầng ứng dụng trước. | [4.2 §1.3](4.2-disaster-recovery.md#13-pilot-light-và-warm-standby-khác-nhau-ở-đâu) |
| 7 | Active/active nhưng chỉ có một DB writer. Sai: tầng dữ liệu vẫn active/passive; RPO/RTO bị DB quyết định. Aurora Global cũng không cho RPO 0 khi failover; RPO 0 xuyên Region cần DynamoDB MRSC (đúng 3 Region, hoặc 2 replica + witness). | [4.2 §1.5](4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo) |
| 8 | Sửa bản ghi Route 53 thủ công khi thảm hoạ, hoặc Route 53 failover cho yêu cầu "không phụ thuộc DNS cache/IP tĩnh". Sai: control plane có thể sự cố, TTL làm chậm; dùng ARC routing control hoặc Global Accelerator. | [4.2 §4.2](4.2-disaster-recovery.md#42-route-53-health-check-và-failover), [§4.3](4.2-disaster-recovery.md#43-aws-global-accelerator) |
| 9 | Resilience Hub tự failover hoặc sao chép dữ liệu; dùng DRS cho RDS/Aurora. Sai: Resilience Hub chỉ đánh giá và khuyến nghị; DRS dành cho server, còn DB managed dùng replica hoặc Global Database. | [4.2 mục 3](4.2-disaster-recovery.md#3-đánh-giá-dr-và-quy-trình-phục-hồi-resilience-hub-systems-manager-skill-423) |
| 10 | Quên "thứ phụ" khi failover: ECR image, secret, KMS multi-Region key, ACM cert, AMI, quota và capacity Region DR. Sai: dữ liệu đủ mà pod `ImagePullBackOff` hoặc không đọc được secret. Readiness check đã đóng khách mới (30/04/2026). | [4.2 mục 6](4.2-disaster-recovery.md#6-chiến-lược-multi-cluster-container-eks-và-ecs-skill-426-mới-ở-c03), [§4.4](4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc) |
| 11 | Coi replication là backup. Sai: nhân bản cả xoá nhầm lẫn dữ liệu bị mã hoá; cần backup bất biến tách tài khoản. | [4.3 §4.4](4.3-business-continuity.md#4-bảo-vệ-dữ-liệu-trước-ransomware-và-xoá-nhầm-skill-434) |
| 12 | Governance mode cho "không ai, kể cả root"; Recycle Bin cho chống xoá có chủ đích. Sai: governance gỡ được bằng quyền IAM; Recycle Bin chỉ khôi phục. Cần Compliance (Vault Lock, Object Lock, snapshot lock). Chú ý grace time tối thiểu 3 ngày của Vault Lock và cooling-off 1 đến 72 giờ của snapshot lock. | [4.3 §4.2](4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) |
| 13 | Backup cross-account dùng khoá `aws/backup` hoặc `aws/ebs`; backup chung tài khoản với dữ liệu; backup policy chọn từng ARN. Sai: khoá AWS managed không chia sẻ được (cần CMK); mất tài khoản là mất backup; policy chỉ chọn theo loại hoặc tag. | [4.3 mục 1](4.3-business-continuity.md#1-aws-backup-quản-trị-sao-lưu-tập-trung-và-cross-account-skill-431) |
| 14 | Multi-party approval là cơ chế duyệt mọi thao tác nhạy cảm của Backup. Sai: MPA chỉ dành cho logically air-gapped vault, để phê duyệt việc tạo restore access vault trong tài khoản recovery. | [4.3 §1.4](4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic) |
| 15 | Chạy FIS ở production không có stop condition; EBS coi là chịu lỗi AZ; EC2 auto recovery cho lỗi ứng dụng. Sai: stop condition (CloudWatch alarm) là guardrail bắt buộc; EBS mặc định nằm trong một AZ (trừ khi tạo Multi-AZ volume gp3/io2); auto recovery chỉ xử lý lỗi system status check (host), lỗi OS/ứng dụng cần reboot hoặc ASG. | [4.3 mục 5](4.3-business-continuity.md#5-chaos-engineering-với-aws-fault-injection-service-skill-435), [mục 3](4.3-business-continuity.md#3-kiến-trúc-chịu-lỗi-kỹ-thuật-dư-thừa-fault-tolerance-self-healing-skill-433) |

## 🧩 10 tình huống tổng hợp xuyên task

Mỗi tình huống ghép nhiều task; thử tự giải trước khi đọc phần phân tích.

### TH1. Đóng data center trong 9 tháng, 600 server (4.1 + 1.3)
**Bối cảnh.** Công ty bán lẻ có 600 server (phần lớn VMware, vài chục server vật lý) tại một data center hết hợp đồng thuê sau 9 tháng. Không ai nắm được ứng dụng nào nói chuyện với ứng dụng nào, vài hệ thống kho vận rất nhạy cảm độ trễ. Ban lãnh đạo cần business case trước khi duyệt ngân sách và có Direct Connect 1 Gbps.
**Phân tích.** Business case/TCO → Migration Evaluator. Cần dependency và tiến trình, có server vật lý → discovery bằng agent (hoặc AWS Transform discovery), không chỉ agentless. 9 tháng và quy mô lớn → rehost bằng Transform MGN theo wave, ứng dụng chatty đi cùng wave. Đường truyền hybrid phải đủ tốt trong giai đoạn nửa chuyển.
**Đáp án.** Migration Evaluator cho business case; discovery agent cho server vật lý và nhóm nhạy cảm, agentless cho phần VMware còn lại; dựng wave theo ứng dụng; MGN theo wave (test instance, cutover cuối tuần). Retire/Retain quyết định trước. Học: [4.1 mục 1](4.1-chien-luoc-migration.md#1-discovery-và-portfolio-assessment-skill-411), [mục 2](4.1-chien-luoc-migration.md#2-rehosting-aws-transform-mgn-và-aws-transform-skill-412), [Task 1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md).

### TH2. Oracle sang Aurora PostgreSQL rồi bảo vệ bằng DR đa Region (4.1 + 4.2 + 1.5)
**Bối cảnh.** Oracle 8 TB tại chỗ, nhiều PL/SQL, cần bỏ giấy phép Oracle, downtime cutover tối đa 2 giờ. Sau khi chạy trên AWS hệ thống phải chịu được mất Region với RPO dưới 1 phút và RTO 20 phút, ngân sách vừa phải.
**Phân tích.** Khác engine → Schema Conversion/SCT trước, rồi DMS full load + CDC (bật supplemental logging), cutover khi lag gần 0. DR: RPO dưới 1 phút nghĩa là replication liên tục; RTO 20 phút với chi phí vừa → pilot light (hoặc warm standby nhỏ) với Aurora Global Database. Aurora Global có RPO tính bằng giây nhưng **không phải 0** khi failover.
**Đáp án.** Schema Conversion + DMS full load + CDC; sau đó Aurora Global Database với secondary ở Region DR, tầng ứng dụng bằng IaC (ASG capacity 0 hoặc tối thiểu), Route 53 failover hoặc ARC routing control, ODCR cho capacity. Học: [4.1 §3.4](4.1-chien-luoc-migration.md#3-migration-database-và-dữ-liệu-skill-413), [4.2 §1.5](4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo), [Task 1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database).

### TH3. 60 server tại chỗ cần DR, rồi nhiễm ransomware (4.2 + 4.3)
**Bối cảnh.** 60 server Windows/Linux chạy thanh toán nội bộ. Yêu cầu RPO vài giây, RTO dưới 30 phút; replication không đi qua Internet, không chiếm hết 500 Mbps đang dùng; không muốn 60 EC2 chạy sẵn. Một năm sau, ransomware mã hoá dữ liệu trên server nguồn và replication đã nhân bản dữ liệu đã mã hoá.
**Phân tích.** RPO giây + server tại chỗ + không compute chạy sẵn → Elastic Disaster Recovery, data routing qua private IP trên DX/VPN, bandwidth throttling. Ransomware: replication nhân bản cả dữ liệu hỏng, nhưng DRS giữ **point-in-time snapshot** (10 phút/giờ/ngày, mặc định 7 ngày, chỉnh 1 đến 365 ngày) nên có thể launch recovery instance từ thời điểm **trước** khi bị mã hoá.
**Đáp án.** DRS với agent, staging subnet, private IP routing, throttling; khi ransomware xảy ra, recovery từ PIT trước thời điểm nhiễm. Cân nhắc kéo dài retention PIT và bổ sung AWS Backup bất biến cho dữ liệu quan trọng. Học: [4.2 mục 2](4.2-disaster-recovery.md#2-elastic-disaster-recovery-sao-chép-liên-tục-skill-422), [4.3 mục 4](4.3-business-continuity.md#4-bảo-vệ-dữ-liệu-trước-ransomware-và-xoá-nhầm-skill-434).

### TH4. Failover 40 bước thủ công giữa hai Region (4.2)
**Bối cảnh.** Nền tảng giao dịch gồm Aurora Global Database, DynamoDB global tables, EKS, ALB, Route 53 ở hai Region, nhiều tài khoản. Quy trình failover 40 bước thủ công; cần tự động hoá, có thể kích hoạt bằng CloudWatch alarm, không phụ thuộc Region đang hỏng, và chặn thao tác tắt nhầm cả hai Region.
**Phân tích.** Nhiều dịch vụ, nhiều tài khoản, data plane độc lập → ARC **Region switch** (plan, workflow, execution block, kích hoạt thủ công hoặc bằng alarm). Hàng rào an toàn cho lưu lượng: ARC routing control với safety rule (assertion). Readiness check đã đóng khách mới; Region switch có plan evaluation thay thế. Script Lambda tự dựng có thể chạy trong Region đang hỏng; Resilience Hub không thực thi failover.
**Đáp án.** Region switch plan (promote/switchover Aurora, chỉnh capacity, chuyển lưu lượng), safety rules, diễn tập định kỳ. Học: [4.2 §4.4](4.2-disaster-recovery.md#44-amazon-application-recovery-controller-arc), [§4.5](4.2-disaster-recovery.md#45-arc-region-switch).

### TH5. Admin credential bị chiếm, backup bị xoá (4.3)
**Bối cảnh.** Kẻ tấn công có quyền admin trong tài khoản production, xoá bucket, snapshot và backup vault. Công ty muốn kể cả khi tài khoản production bị chiếm hoàn toàn thì vẫn khôi phục được trong vài giờ, và cần bằng chứng hằng tháng rằng restore chạy.
**Phân tích.** Admin của workload account không được phép phá bản sao cuối: bản sao ở **tài khoản khác**, **bất biến** (logically air-gapped vault có Vault Lock compliance sẵn). Khôi phục nhanh → chia sẻ vault qua RAM cho tài khoản recovery sạch; khi cần, **multi-party approval** để cấp truy cập (chỉ dùng được với vault air-gapped). Bucket quan trọng: Object Lock compliance + versioning. Snapshot ngoài AWS Backup: snapshot lock. Chứng minh: restore testing + Backup Audit Manager.
**Đáp án.** Organizations backup policy → copy sang central account (vault air-gapped) → RAM share tới tài khoản recovery + MPA; Object Lock compliance; snapshot lock; SCP chặn xoá backup; restore testing hàng tháng. Loại: Recycle Bin hay versioning đơn thuần (admin xoá được), replication cùng tài khoản. Học: [4.3 §1.4](4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic), [§4.3](4.3-business-continuity.md#4-bảo-vệ-dữ-liệu-trước-ransomware-và-xoá-nhầm-skill-434).

### TH6. 150 tài khoản, chính sách backup đồng nhất, kiểm toán yêu cầu bằng chứng (4.3 + 2.3 + 3.4)
**Bối cảnh.** Tập đoàn 150 tài khoản trong AWS Organizations. Backup hàng ngày mọi tài nguyên gắn tag `backup=daily` giữ 35 ngày; bản sao hàng tuần sang Region khác và sang tài khoản backup trung tâm giữ 1 năm, không ai xoá trước hạn. Đội bảo mật không muốn nhiều người vào management account. Kiểm toán cần báo cáo tuân thủ.
**Phân tích.** Đồng nhất nhiều tài khoản → **Organizations backup policy** chọn theo tag (không theo ARN), gắn vào OU; không muốn management account → **delegated administrator**; mỗi tài khoản thành viên phải có vault tên khớp policy và IAM role. Bản sao cô lập → copy action cross-account/cross-Region, **CMK** (khoá AWS managed không chia sẻ được). Không xoá trước hạn → Vault Lock compliance (grace time tối thiểu 3 ngày) hoặc vault air-gapped. Chi phí lưu giữ: chuyển cold storage (retention tối thiểu ở tier lạnh) và retention 1 năm cần cân nhắc. Báo cáo → Backup Audit Manager.
**Đáp án.** Cross-account management + delegated admin + backup policy theo tag + copy sang central vault có Vault Lock compliance + Backup Audit Manager. Học: [4.3 mục 1](4.3-business-continuity.md#1-aws-backup-quản-trị-sao-lưu-tập-trung-và-cross-account-skill-431), [Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md) (SCP/RCP chặn xoá vault).

### TH7. Dịch vụ EKS chạy 24/7 chịu mất cả Region (4.2.6 + 4.3)
**Bối cảnh.** Microservice trên EKS ở Region A, dữ liệu ở Aurora và S3, ảnh container ở ECR Region A, secret ở Secrets Manager. Cần chịu mất Region với RTO 15 phút, và cần phục hồi được cả trạng thái cluster nếu cấu hình bị xoá nhầm.
**Phân tích.** Một cluster Multi-AZ vẫn là một blast radius/Region. DR: cluster thứ hai ở Region B (node tối thiểu, Karpenter/HPA scale khi cần), GitOps cho manifest, **ECR replication**, **Secrets Manager multi-Region replication** (và KMS multi-Region key), Aurora Global + S3 CRR, **Global Accelerator** ở phía trước. EBS PV không tự sao chép: dữ liệu bền nên nằm ở dịch vụ ngoài cluster hoặc EFS replication. Xoá nhầm trạng thái cluster → **AWS Backup cho EKS** (composite recovery point), lưu ý backup không gồm ảnh container và hạ tầng cluster.
**Đáp án.** Warm standby EKS hai Region + GitOps + ECR/secret replication + Aurora Global + Global Accelerator; AWS Backup cho EKS để phục hồi trạng thái. Loại: ECS Service Connect xuyên Region (chỉ trong một Region), copy control plane bằng EBS snapshot (do AWS quản lý). Học: [4.2 mục 6](4.2-disaster-recovery.md#6-chiến-lược-multi-cluster-container-eks-và-ecs-skill-426-mới-ở-c03), [§6.4](4.2-disaster-recovery.md#64-aws-backup-cho-eks).

### TH8. Tách monolith bằng strangler fig và chứng minh dịch vụ mới chịu lỗi (4.1 + 4.3)
**Bối cảnh.** Monolith Java trên EC2 sau ALB; muốn chuyển chức năng thanh toán sang Lambda trong 6 tháng không gián đoạn, có thể rollback nhanh. Kiểm toán yêu cầu chứng minh dịch vụ mới chịu được mất một AZ với tỷ lệ lỗi dưới 1%.
**Phân tích.** Không big-bang → strangler fig: ALB path rule hoặc API Gateway định tuyến `/payments/*` sang dịch vụ mới, weighted target group để chuyển dần; DB riêng đồng bộ bằng DMS CDC hoặc sự kiện. Chứng minh chịu lỗi → FIS scenario **AZ Availability: Power Interruption** với stop condition là CloudWatch alarm tỷ lệ lỗi, quan sát bằng Synthetics canary; thiếu capacity thì bổ sung (static stability).
**Đáp án.** ALB path rule + DMS CDC; FIS có steady-state hypothesis và stop condition ở pre-prod rồi production giờ thấp điểm. Loại: Route 53 weighted (không theo path), tắt instance bằng script không guardrail. Học: [4.1 §5.2](4.1-chien-luoc-migration.md#5-refactor-microservices-serverless-strangler-fig-skill-415), [4.3 mục 5](4.3-business-continuity.md#5-chaos-engineering-với-aws-fault-injection-service-skill-435). Lưu ý nhỏ: giới hạn thời gian Lambda hiện là 30 phút cho hàm on-demand (từ 11/2026).

### TH9. Mainframe ngân hàng: modernize rồi lập DR (4.1.6 + 4.2)
**Bối cảnh.** Ngân hàng khu vực có mainframe z/OS (COBOL, CICS, Db2, VSAM), muốn thoát mainframe và giảm phụ thuộc kỹ năng COBOL; chưa từng dùng dịch vụ mainframe của AWS. Sau khi chuyển, hệ thống mới cần RPO vài giây và chịu được mất Region.
**Phân tích.** Thoát COBOL → refactor sang Java bằng **AWS Transform for mainframe** (phân tích, tài liệu hoá, tách miền, refactor, kiểm thử); AWS Mainframe Modernization đã đóng khách mới. Db2/VSAM → Aurora/RDS qua DMS. DR cho hệ thống Java mới: Aurora Global Database + warm standby (RPO giây); nếu đòi RPO 0 xuyên Region phải dùng mô hình đặc biệt (DynamoDB MRSC hoặc Aurora DSQL), không phải Aurora Global.
**Đáp án.** AWS Transform for mainframe + DMS; DR warm standby với Aurora Global Database, cutover theo miền nghiệp vụ. Loại: replatform runtime thương mại (vẫn phụ thuộc COBOL), MGN (không áp dụng mainframe). Học: [4.1 §6.1](4.1-chien-luoc-migration.md#6-hiện-đại-hoá-workload-legacy-skill-416), [4.2 §1.5](4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo).

### TH10. Chứng minh khả năng phục hồi cho kiểm toán (4.2.3 + 4.2.5 + 4.3.2)
**Bối cảnh.** Quy định bắt chứng minh hằng quý: ứng dụng đáp ứng RTO 1 giờ và RPO 5 phút khi mất AZ và mất Region; cơ sở dữ liệu RDS và volume EBS khôi phục được trong 4 giờ; có báo cáo lặp lại được.
**Phân tích.** Đánh giá tĩnh → **Resilience Hub** (resiliency policy cho 4 loại gián đoạn, assessment, drift). Kiểm chứng thực tế → chạy thí nghiệm FIS và SOP mà Resilience Hub gợi ý, đo thời gian thực; diễn tập chuyển lưu lượng (ARC practice runs, Region switch thủ công, traffic dial). Khôi phục dữ liệu → **AWS Backup restore testing** (kèm validation) + Backup Audit Manager control so thời gian restore với mục tiêu. Với DRS: drill không làm gián đoạn replication.
**Đáp án.** Resilience Hub policy + assessment, FIS và SOP được gợi ý, restore testing + Backup Audit Manager, DRS drill nếu có; lưu báo cáo làm bằng chứng. Loại: restore thủ công chụp màn hình, GuardDuty/Config (không đo RTO/RPO). Học: [4.2 mục 3](4.2-disaster-recovery.md#3-đánh-giá-dr-và-quy-trình-phục-hồi-resilience-hub-systems-manager-skill-423), [mục 5](4.2-disaster-recovery.md#5-kiểm-thử-và-xác-thực-dr-skill-425), [4.3 §1.5](4.3-business-continuity.md#15-restore-testing-và-audit-manager).

## 📚 Thứ tự học đề xuất

1. **4.2 §1 và §4** (RTO/RPO, bốn chiến lược, Route 53, Global Accelerator, ARC): nền tảng của cả domain, hay ra đề nhất.
2. **4.3 mục 1 và mục 4** (AWS Backup tập trung, các loại "khoá"): nhiều câu nhất, nhiều chi tiết dễ nhầm.
3. **4.1 mục 1 đến mục 3** (7R, discovery, MGN, DMS, DataSync): cặp "công cụ ↔ loại dữ liệu".
4. **4.2 mục 2 và mục 3** (Elastic Disaster Recovery, Resilience Hub).
5. **4.2 mục 6** (multi-cluster, **mới ở C03**) rồi **4.3 mục 5** (FIS).
6. **4.1 mục 4 đến mục 6** (replatform, strangler fig, mainframe, trạng thái dịch vụ 2026).
7. **4.3 mục 2 và mục 3** (đo RTO, redundancy/self-healing).
8. Làm câu tự luyện cuối từng file; đọc phần "Bẫy thường gặp" ngay trước khi làm.
9. Đối chiếu với [Task 1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md) (Aurora Global, DynamoDB MRSC) và [Task 1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md) (Route 53, Global Accelerator).

## ✅ Checklist trước khi thi Domain 4

- [ ] Nói được RTO, RPO, MTD và vì sao tầng dữ liệu quyết định RPO.
- [ ] Phân biệt bốn chiến lược DR; chọn đúng theo RTO/RPO/chi phí; pilot light (app tắt) khác warm standby (app nhỏ, nhận lưu lượng).
- [ ] Elastic Disaster Recovery: TCP 1500 và 443, staging area, PIT (10 phút/giờ/ngày, mặc định 7 ngày, 1 đến 365), drill, failback; khác MGN (di cư một lần).
- [ ] Aurora Global (tối đa 10 secondary, RPO giây, RTO phút, switchover RPO 0), DynamoDB MRSC (đúng 3 Region hoặc 2 + witness).
- [ ] Route 53 failover phụ thuộc TTL; Global Accelerator không; ARC routing control + safety rules; Region switch; zonal shift/autoshift (ALB, NLB, ASG, EKS); readiness check đóng khách mới.
- [ ] Resilience Hub (policy 4 loại gián đoạn) chỉ đánh giá; FIS và drill mới chứng minh.
- [ ] Multi-cluster EKS/ECS: GitOps, ECR replication, secret/KMS multi-Region, Global Accelerator, EBS PV không tự sao chép, Service Connect không xuyên Region.
- [ ] 7R và công cụ: MGN (server), DMS + Schema Conversion (database), DataSync (file), AWS Transform (discovery, wave, VMware, mainframe, .NET); trạng thái 2026 của Migration Hub, ADS, Fleet Advisor, Mainframe Modernization, Refactor Spaces, MGN agentless.
- [ ] DMS: full load, CDC, yêu cầu logging nguồn; homogeneous (native) so với heterogeneous (Schema Conversion).
- [ ] AWS Backup: Organizations backup policy (tag/loại, không ARN), delegated admin, vault + IAM role ở mỗi tài khoản, CMK cho cross-account, restore testing, Backup Audit Manager.
- [ ] Governance và Compliance: Vault Lock (grace tối thiểu 3 ngày), Object Lock (versioning, variable retention, legal hold), snapshot lock (cooling-off 1 đến 72 giờ, 1 đến 36.500 ngày), Recycle Bin (không ngăn xoá), logically air-gapped vault + RAM + MPA.
- [ ] Redundancy, HA, fault tolerance, self-healing, static stability; EBS mặc định một AZ; EC2 auto recovery cho lỗi host.
- [ ] FIS: experiment template (actions, targets, stop conditions), scenario library (AZ Availability: Power Interruption, Cross-Region: Connectivity...), steady-state hypothesis, blast radius nhỏ.

## 🔗 Tham khảo

- Exam guide SAP-C03, Domain 4: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03-domain4.html
- Chi tiết nguồn AWS docs của từng chủ đề nằm ở mục Tham khảo cuối [4.1](4.1-chien-luoc-migration.md#-tham-khảo), [4.2](4.2-disaster-recovery.md#-tham-khảo), [4.3](4.3-business-continuity.md#-tham-khảo).
- AWS Well-Architected Reliability Pillar, "Disaster Recovery of Workloads on AWS" (nền tảng bốn chiến lược DR).

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
