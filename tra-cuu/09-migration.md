# 🚚 Tra cứu 09 — Migration và truyền dữ liệu

> Chiến lược và quy trình: [4.1](../D4-resilience-migration/4.1-chien-luoc-migration.md). DR: [4.2](../D4-resilience-migration/4.2-disaster-recovery.md). Đồng bộ hybrid: [1.3 §2.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#21-bốn-công-cụ-bốn-vai-trò).

## 1. Chọn chiến lược: 7R

Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor. Nếu gặp danh sách "6R" thì đó là bản chưa có **Relocate**. Cách chọn: [4.1 §1.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#12-bảy-chiến-lược-7r) và [X1 Cây 30](../X-tong-hop/X1-cay-quyet-dinh.md#cây-30--chiến-lược-migration-7r).

## 2. Chọn công cụ

| Chuyển cái gì | Công cụ |
|---|---|
| Server nguyên trạng | **AWS Transform MGN** |
| Database | **AWS DMS**, thêm Schema Conversion nếu đổi engine |
| File, object qua mạng | **AWS DataSync** |
| Đối tác vẫn gửi file qua SFTP | **AWS Transfer Family** |
| Ứng dụng on-prem vẫn cần NFS, SMB, iSCSI | **AWS Storage Gateway** |
| Khối lượng quá lớn so với đường truyền | **AWS Data Transfer Terminal**: mang ổ đĩa tới điểm của AWS |
| Lập business case | Migration Evaluator |

## 3. AWS Transform MGN

Tên cũ: AWS Application Migration Service. Sao chép liên tục ở mức block, dựng máy test rồi cutover.

- Miễn phí **90 ngày (2.160 giờ)** đầu cho mỗi server; sau đó $0,042/giờ/server. EC2 và EBS phát sinh vẫn tính tiền.

**Bẫy:** MGN để **chuyển một lần**; cần DR lâu dài thì dùng AWS Elastic Disaster Recovery ([4.2 §2.4](../D4-resilience-migration/4.2-disaster-recovery.md#24-so-sánh-drs-với-các-lựa-chọn-gần-giống)). **Đọc sâu:** [4.1 §2.2](../D4-resilience-migration/4.1-chien-luoc-migration.md#22-luồng-hoạt-động)

## 4. AWS DMS

| Mục | Điểm nhớ |
|---|---|
| Kiểu chạy | Full load, CDC, hoặc full load + CDC để giảm downtime |
| Cùng engine | Không cần chuyển schema |
| Khác engine | **DMS Schema Conversion** (chạy trên AWS) hoặc AWS SCT (cài máy) |
| Nguồn không chỉ là SQL | Có MongoDB, DocumentDB, S3… |
| Vận hành | Replication instance (bật Multi-AZ cho CDC dài ngày) hoặc **DMS Serverless** |

**Đọc sâu:** [4.1 §3.1](../D4-resilience-migration/4.1-chien-luoc-migration.md#31-dms-kiến-trúc) · [4.1 §3.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#33-schema-conversion-dms-schema-conversion-và-sct) · [X1 Cây 31](../X-tong-hop/X1-cay-quyet-dinh.md#cây-31--di-chuyển-database-và-dữ-liệu)

## 5. AWS DataSync

- Copy từ NFS, SMB, HDFS, object storage, kể cả cloud khác, vào S3, EFS, FSx. Có mã hoá và kiểm tra toàn vẹn.
- Một task Basic mode giữa on-prem và AWS xử lý tới 50 triệu file, object hoặc thư mục; giữa các storage của AWS là 25 triệu.
- Tính tiền theo GB đã copy.

**Bẫy:** DataSync không chuyển database đang chạy. **Đọc sâu:** [4.1 §3.5](../D4-resilience-migration/4.1-chien-luoc-migration.md#35-datasync-và-các-cách-truyền-dữ-liệu-fileobject) · [4.1 §3.6](../D4-resilience-migration/4.1-chien-luoc-migration.md#36-bảng-thời-gian-truyền-để-ước-lượng-dung-lượng-thập-phân-giả-sử-dùng-80-đường-truyền)

## 6. AWS Storage Gateway

| Loại | Giao thức | Dùng khi |
|---|---|---|
| S3 File Gateway | NFS, SMB | File on-prem, lưu thành object S3 |
| Volume Gateway | iSCSI | **Cached:** dữ liệu chính ở AWS, giữ phần nóng tại chỗ. **Stored:** dữ liệu chính tại chỗ, snapshot lên AWS |
| Tape Gateway | iSCSI VTL | Thay thư viện băng từ |
| FSx File Gateway | SMB | **Không nhận khách mới** |

**Đọc sâu:** [1.3 §2.5](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#25-so-sánh-nhanh-để-loại-phương-án) · [X3 §8](../X-tong-hop/X3-so-sanh-dich-vu.md#8-datasync-storage-gateway-transfer-family)

## 7. AWS Transfer Family

SFTP, FTPS, FTP, AS2 và truyền qua trình duyệt; đích là S3 hoặc EFS. Đặt endpoint trong VPC kèm Elastic IP khi đối tác cần allowlist IP cố định.

## 8. Chỉ gặp như phương án nhiễu

| Dịch vụ | Trạng thái |
|---|---|
| **AWS Snow Family** | *Ngoài phạm vi C03.* Snowball Edge không nhận khách mới và **hết hỗ trợ ở các Region thương mại ngày 31/12/2026**. Đề cũ dùng nó cho hàng chục TB trở lên với mạng yếu |
| Migration Hub, Application Discovery Service | Không nhận khách mới từ 07/11/2025; xem [4.1 §1.3](../D4-resilience-migration/4.1-chien-luoc-migration.md#13-các-công-cụ-discovery-và-assessment) |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [7R](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
- [AWS Transform MGN](https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html)
- [MGN pricing](https://aws.amazon.com/application-migration-service/pricing/)
- [AWS DMS](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)
- [DMS Serverless](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Serverless.html)
- [DMS sources](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.html)
- [DMS best practices](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html)
- [AWS SCT](https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html)
- [DataSync](https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html)
- [DataSync quotas](https://docs.aws.amazon.com/datasync/latest/userguide/datasync-limits.html)
- [DataSync pricing](https://aws.amazon.com/datasync/pricing/)
- [Volume Gateway](https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html)
- [FSx File Gateway: đóng khách mới](https://docs.aws.amazon.com/filegateway/latest/filefsxw/what-is-file-fsxw.html)
- [Transfer Family](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)
- [Transfer Family trong VPC](https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html)
- [Data Transfer Terminal](https://aws.amazon.com/data-transfer-terminal/)
- [Migration Evaluator](https://aws.amazon.com/migration-evaluator/)
- [Snowball: hết hỗ trợ](https://aws.amazon.com/snowball/)
- [Snowball Edge: đóng khách mới](https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
