# 🗄️ Tra cứu 03 — Database

> Chọn database theo mẫu truy cập: [1.5 §3.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#32-bảng-chọn-database-bảng-lớn) và [X1 Cây 13](../X-tong-hop/X1-cay-quyet-dinh.md#cây-13--chọn-database). HA và đa Region: [1.5 §4.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#41-bậc-thang-hascale-cho-database-quan-hệ), [X1 Cây 14](../X-tong-hop/X1-cay-quyet-dinh.md#cây-14--ha-và-multi-region-cho-database).

## 1. Bảng chọn nhanh

| Dữ liệu / truy cập | Dịch vụ | Dấu hiệu trong đề |
|---|---|---|
| Quan hệ, giữ nguyên engine thương mại | Amazon RDS | Oracle, SQL Server, Db2 |
| Quan hệ, MySQL/PostgreSQL, cần HA và đọc cao | Amazon Aurora | "failover nhanh", "global", "storage tự tăng" |
| Key-value, quy mô rất lớn, mili giây | Amazon DynamoDB | "serverless", "single-digit millisecond" |
| Cache trong bộ nhớ | Amazon ElastiCache | "giảm tải database", session |
| Bộ nhớ nhưng là database chính | Amazon MemoryDB | "durable in-memory" |
| Document kiểu MongoDB | Amazon DocumentDB | "MongoDB compatible" |
| Đồ thị | Amazon Neptune | mạng xã hội, gian lận, tri thức |
| Wide-column kiểu Cassandra | Amazon Keyspaces | "Cassandra, CQL" |
| Chuỗi thời gian | Amazon Timestream for InfluxDB | telemetry, metric |
| Kho dữ liệu phân tích | Amazon Redshift | xem [08-analytics.md](./08-analytics.md#4-amazon-redshift) |

## 2. Amazon RDS

**Dùng khi:** cần database quan hệ managed với MySQL, MariaDB, PostgreSQL, Oracle, SQL Server hoặc Db2.

| | Multi-AZ instance | Multi-AZ DB cluster | Read replica |
|---|---|---|---|
| Mục đích | HA | HA + đọc | Mở rộng đọc, DR chéo Region |
| Sao chép | Đồng bộ | Bán đồng bộ, 2 reader | Bất đồng bộ |
| Đọc được bản phụ | Không | Có | Có |
| Chuyển đổi | Tự động, thường 60–120 giây | Tự động | Promote thủ công |

| Giới hạn | Giá trị |
|---|---|
| Dung lượng | 64 TiB cho phần lớn instance class (gắn thêm volume thì cao hơn với Oracle, SQL Server) |
| IOPS với io2 Block Express | tới 256.000 |
| Read replica | tới **15** mỗi nguồn. Oracle và SQL Server cũng tới 15, nhưng AWS lưu ý lag khi vượt 5 |
| Backup tự động | 0–35 ngày; Multi-AZ DB cluster 1–35 ngày |
| Stop tạm | tự chạy lại sau 7 ngày |
| IAM authentication | MariaDB, MySQL, PostgreSQL; token sống 15 phút |

- **Mã hoá:** không bật tại chỗ cho instance đang chạy. Tạo instance mới có mã hoá qua blue/green deployment, read replica hoặc restore snapshot. Đã mã hoá thì không tắt được.
- **RDS Proxy:** gộp kết nối cho Lambda và ứng dụng mở nhiều kết nối ngắn.

**Góc SAP:** chia sẻ snapshot mã hoá sang account khác cần customer managed key, không dùng được AWS managed key ([2.2 §1.5](../D2-bao-mat-governance/2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account)).

**Bẫy:** Multi-AZ instance không tăng tốc đọc. Read replica không phải cơ chế failover tự động.

**Đọc sâu:** [1.5 §3.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#33-rds-và-aurora-khác-biệt-đủ-để-quyết-định) · [3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora) · [X3 §13](../X-tong-hop/X3-so-sanh-dich-vu.md#13-rds-multi-az-read-replica-aurora)

## 3. Amazon Aurora

**Dùng khi:** MySQL/PostgreSQL cần HA tốt hơn, nhiều reader, hoặc đa Region.

| Giới hạn | Giá trị |
|---|---|
| Storage | 6 bản trên 3 AZ; tới **256 TiB** với engine mới (Aurora PostgreSQL 17.5+, 16.9+, 15.13+; Aurora MySQL 3.10+), 128 TiB với bản cũ hơn |
| Reader | 15 |
| Global Database | 1 primary + tới **10** Region phụ; trễ thường dưới 1 giây |
| Aurora serverless | **0 – 384 ACU**, bước 0,5; trần tuỳ phiên bản engine; mỗi ACU khoảng 2 GiB RAM; 0 ACU là tự tạm dừng |
| Backtrack (chỉ Aurora MySQL) | tối đa 72 giờ, áp cho cả cluster |

- **Clone** dùng copy-on-write: tạo bản sao production để test gần như không tốn thêm chỗ lúc đầu.
- **I/O-Optimized** bỏ phí I/O, hợp khi I/O chiếm tỉ trọng lớn trong hoá đơn ([3.4 §3.2](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#32-rds-và-aurora)).
- **Aurora DSQL:** SQL phân tán, active-active, thiết kế cho 99,99% một Region và 99,999% đa Region.

**Bẫy**

- "Aurora Serverless v2 không scale về 0" là thông tin cũ.
- Global Database chỉ ghi ở một Region. Cần ghi nhiều Region thì xem Aurora DSQL hoặc DynamoDB global tables ([X3 §12](../X-tong-hop/X3-so-sanh-dich-vu.md#12-aurora-global-dynamodb-global-tables-aurora-dsql)).

**Đọc sâu:** [1.5 §4.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#42-aurora-global-database) · [4.2 §1.5](../D4-resilience-migration/4.2-disaster-recovery.md#15-tầng-dữ-liệu-cơ-chế-sao-chép-và-rpo)

## 4. Amazon DynamoDB

**Dùng khi:** truy cập theo khoá đã biết trước, cần mở rộng ngang không giới hạn, serverless.

| Giới hạn | Giá trị |
|---|---|
| Item | 400 KB |
| Chỉ mục mỗi bảng | 5 LSI (cố định), 20 GSI (nâng được) |
| Streams | giữ 24 giờ |
| PITR | 1–35 ngày, chọn được |

| Capacity mode | Chọn khi |
|---|---|
| On-demand | Tải khó đoán, ứng dụng mới. Trang giá AWS dùng ví dụ us-east-1: $0,625/triệu ghi, $0,125/triệu đọc |
| Provisioned + auto scaling | Tải đều; mua thêm reserved capacity cho phần nền |

**Global tables:** MREC sao chép bất đồng bộ, người ghi sau thắng; MRSC đồng bộ trên đúng 3 Region, RPO 0, không hỗ trợ TTL.

**DAX:** cache micro giây cho đọc **eventually consistent**; ứng dụng chỉ đổi client.

**Góc SAP:** global tables không thay được backup, vì xoá nhầm cũng được nhân bản. Giữ PITR hoặc AWS Backup.

**Bẫy:** LSI chỉ tạo được lúc tạo bảng. DAX không giúp đọc strongly consistent. Các tỉ lệ kiểu "on-demand đắt hơn 5–7 lần" trong ghi chú cũ không kiểm chứng được; so bằng giá hiện hành của Region bạn dùng.

**Đọc sâu:** [1.5 §3.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#34-dynamodb-thiết-kế-theo-mẫu-truy-cập) · [1.5 §4.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#43-dynamodb-global-tables) · [3.4 §3.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#31-dynamodb)

## 5. Amazon ElastiCache, MemoryDB và DAX

| | ElastiCache (Valkey, Redis OSS) | ElastiCache (Memcached) | MemoryDB |
|---|---|---|---|
| Vai trò | Cache, session, leaderboard | Cache đơn giản, đa luồng | Database chính trong bộ nhớ |
| Snapshot | Có | Chỉ bản **serverless** | Xem [X3 §16](../X-tong-hop/X3-so-sanh-dich-vu.md#16-elasticache-memorydb-dax) |
| Đa Region | Global Datastore (Region phụ chỉ đọc) | Không | Xem [X3 §16](../X-tong-hop/X3-so-sanh-dich-vu.md#16-elasticache-memorydb-dax) |

- Engine hiện nay là **Valkey, Redis OSS, Memcached**, có cả dạng serverless lẫn node-based.
- MemoryDB ghi transaction log qua nhiều AZ: đọc micro giây, ghi cỡ mili giây một chữ số.

| Chiến lược | Ưu | Nhược |
|---|---|---|
| Lazy loading (cache-aside) | Chỉ cache thứ được đọc | Lần đầu chậm, dữ liệu có thể cũ |
| Write-through | Cache luôn mới | Ghi chậm hơn, cache cả thứ ít đọc |
| Thêm TTL | Chặn dữ liệu cũ kéo dài | Phải chọn TTL hợp lý |

**Bẫy:** "Memcached không backup được" chỉ đúng với cluster node-based. **Đọc sâu:** [1.5 §6.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#65-elasticache-hay-memorydb-hay-dax)

## 6. Database chuyên dụng

| Dịch vụ | Giới hạn và điểm nhớ |
|---|---|
| **Amazon DocumentDB** | Tới 15 replica; cluster tới 256 TiB (engine 8.0 trở lên, bản cũ 128 TiB); global cluster tới 10 Region phụ; có **DocumentDB serverless** (bước 0,5 DCU) |
| **Amazon Neptune** | Gremlin, openCypher (property graph) và SPARQL (RDF); storage tới 128 TiB; 15 read replica; global database tới 5 Region phụ |
| **Amazon Keyspaces** | Tương thích Cassandra, serverless |
| **Amazon Timestream** | Hệ mới dùng **Timestream for InfluxDB**. Bản LiveAnalytics không nhận khách mới từ 20/06/2025 |
| **Amazon QLDB** | Đã ngừng hỗ trợ (2025); chỉ còn là phương án nhiễu |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [RDS storage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html)
- [RDS quotas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html)
- [RDS SQL Server read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.ReadReplicas.html)
- [RDS failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)
- [RDS Multi-AZ instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)
- [RDS Multi-AZ DB cluster](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html)
- [RDS backup retention](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)
- [RDS stop](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html)
- [RDS IAM authentication](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html)
- [RDS encryption](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)
- [RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html)
- [RDS engines](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html)
- [Aurora limits](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html)
- [Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)
- [Aurora serverless capacity](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html)
- [Aurora Backtrack](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html)
- [Aurora clone](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Clone.html)
- [Aurora DSQL](https://docs.aws.amazon.com/aurora-dsql/latest/userguide/what-is-aurora-dsql.html)
- [DynamoDB constraints](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html)
- [DynamoDB quotas](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ServiceQuotas.html)
- [DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/on-demand/)
- [DynamoDB Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
- [DynamoDB PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.html)
- [Global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html)
- [DAX](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html)
- [ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)
- [ElastiCache backup](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/backups.html)
- [Global Datastore](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Redis-Global-Datastore.html)
- [Caching strategies](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)
- [MemoryDB](https://docs.aws.amazon.com/memorydb/latest/devguide/what-is-memorydb.html)
- [DocumentDB limits](https://docs.aws.amazon.com/documentdb/latest/developerguide/limits.html)
- [DocumentDB serverless](https://docs.aws.amazon.com/documentdb/latest/devguide/docdb-serverless.html)
- [DocumentDB global clusters](https://docs.aws.amazon.com/documentdb/latest/devguide/global-clusters.html)
- [Neptune features](https://aws.amazon.com/neptune/features/)
- [Neptune global database](https://docs.aws.amazon.com/neptune/latest/userguide/neptune-global-database.html)
- [Keyspaces](https://docs.aws.amazon.com/keyspaces/latest/devguide/what-is-keyspaces.html)
- [Timestream](https://aws.amazon.com/timestream/)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
