# 📦 Tra cứu 02 — Lưu trữ

> Thiết kế theo mẫu truy cập: [1.5 §5.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#51-chọn-loại-lưu-trữ). Chi phí và lifecycle: [3.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md). Bảo vệ dữ liệu: [4.3](../D4-resilience-migration/4.3-business-continuity.md).

## 1. Amazon S3

**Dùng khi:** object, data lake, backup, web tĩnh, log. Không dùng làm ổ đĩa hay file system chia sẻ.

**Cơ chế chính**

- Nhất quán mạnh (strong consistency) cho đọc sau ghi. Không cần đặt prefix ngẫu nhiên như lời khuyên cũ.
- **Mã hoá mặc định SSE-S3** cho mọi object mới từ 05/01/2023; object cũ phải chạy S3 Batch Operations để mã hoá lại. **SSE-C bị tắt mặc định** với bucket mới từ 04/2026.
- **ACL bị tắt mặc định** (Object Ownership: bucket owner enforced). Phân quyền bằng bucket policy, IAM và access point.
- **Versioning:** xoá object chỉ thêm delete marker. Đã bật thì chỉ tạm dừng (suspend), không quay về trạng thái chưa bật.

| Giới hạn | Giá trị |
|---|---|
| Object lớn nhất | **48,8 TiB** (đề cũ: 5 TB) |
| Multipart | tới 10.000 part, mỗi part 5 MiB – 5 GiB; nên dùng từ khoảng 100 MB |
| Tốc độ mỗi prefix | 3.500 ghi/giây, **11.000** đọc/giây (đề cũ: 5.500 đọc) |
| Presigned URL | tối đa 7 ngày (CLI/SDK), 12 giờ nếu tạo từ console; ký bằng credential tạm thì hết hạn theo credential |

### 1.1 Storage class

| Class | Khả dụng thiết kế | AZ | Lưu tối thiểu | Tính tối thiểu/object |
|---|---|---|---|---|
| Standard | 99,99% | ≥ 3 | Không | Không |
| Intelligent-Tiering | 99,9% | ≥ 3 | Không | Không (dưới 128 KB không được theo dõi) |
| Standard-IA | 99,9% | ≥ 3 | 30 ngày | 128 KB |
| One Zone-IA | 99,5% | 1 | 30 ngày | 128 KB |
| Express One Zone | 99,95% | 1 | Không (theo bảng docs hiện hành) | Không |
| Glacier Instant Retrieval | 99,9% | ≥ 3 | 90 ngày | 128 KB |
| Glacier Flexible Retrieval | 99,99% sau khi restore | ≥ 3 | 90 ngày | — |
| Glacier Deep Archive | 99,99% sau khi restore | ≥ 3 | 180 ngày | — |

Độ bền thiết kế của các class trên đều là 11 số 9. One Zone-IA không chịu được mất AZ.

| Lấy lại từ Glacier | Expedited | Standard | Bulk |
|---|---|---|---|
| Flexible Retrieval | 1–5 phút | 3–5 giờ | 5–12 giờ (miễn phí) |
| Deep Archive | Không có | trong 12 giờ | trong 48 giờ |

**Lifecycle** chạy một chiều theo kiểu thác nước: Standard → Standard-IA → Intelligent-Tiering → One Zone-IA → Glacier. Object dưới 128 KB mặc định không được chuyển.

### 1.2 Tính năng hay ra đề

| Tính năng | Dùng khi | Nhớ |
|---|---|---|
| Replication (CRR/SRR) | DR, tuân thủ, gom log | Chỉ object mới; object cũ dùng **S3 Batch Replication** |
| Replication Time Control | Cần cam kết thời gian | 99,99% object trong 15 phút, có SLA |
| Object Lock | WORM | Cần versioning. **Compliance:** root cũng không xoá được. **Governance:** người có quyền đặc biệt gỡ được. **Legal hold:** không có ngày hết hạn |
| Transfer Acceleration | Upload từ xa về một bucket | Đi qua edge location của CloudFront |
| S3 Select | — | **Không nhận khách mới**; dùng Athena hoặc lọc phía client |

**Góc SAP:** chặn truy cập ngoài tổ chức bằng RCP và VPC endpoint policy thay vì sửa từng bucket ([2.1 §4.1](../D2-bao-mat-governance/2.1-identity-federation.md#41-khái-niệm), [2.3 §5.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên)). Chi phí nhân bản đa Region: [3.2 §3.1](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#31-s3-cross-region-replication-crr).

**Bẫy:** Object Lock khoá **version**, không ngăn tạo version mới hay thêm delete marker. Đưa object nhỏ vào Glacier có thể đắt hơn để yên.

**Đọc sâu:** [1.5 §5.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#52-s3--thiết-kế-theo-mẫu-truy-cập) · [3.4 §1.3](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#13-s3-lifecycle-các-ràng-buộc-hay-ra-đề) · [4.3 §4.2](../D4-resilience-migration/4.3-business-continuity.md#42-bốn-cơ-chế-khoá-cần-phân-biệt-tuyệt-đối) · [X3 §19](../X-tong-hop/X3-so-sanh-dich-vu.md#19-các-s3-storage-class)

## 2. Amazon EBS

**Dùng khi:** ổ đĩa khối cho EC2, database tự quản.

| | gp3 | gp2 | io2 Block Express | st1 | sc1 |
|---|---|---|---|---|---|
| IOPS tối đa | **80.000** | 16.000 | 256.000 | 500 | 250 |
| Throughput (MiB/s) | **2.000** | 250 | 4.000 | 500 | 250 |
| Dung lượng tối đa | **64 TiB** | 16 TiB | 64 TiB | 16 TiB | 16 TiB |
| Độ bền | 99,8–99,9% | 99,8–99,9% | 99,999% | 99,8–99,9% | 99,8–99,9% |
| Làm boot volume | Có | Có | Có | Không | Không |

- **Multi-Attach** (io1/io2): tới 16 instance Nitro **trong cùng AZ**; cần file system hiểu cluster.
- **Multi-AZ volume** (mới, gp3 và io2): nhân bản đồng bộ sang AZ thứ hai, RPO 0, thiết kế chuyển trong dưới 10 giây ở 99% trường hợp. Bản standby **không đọc ghi được** cho tới khi failover, và không dùng chung với Multi-Attach. Chỉ bật lúc tạo volume; volume cũ phải đi qua snapshot.
- **Snapshot** là incremental. **Snapshot Archive** rẻ hơn tới 75%, giữ tối thiểu 90 ngày và lưu thành bản full.

**So với láng giềng:** nhiều instance ở nhiều AZ cùng đọc ghi thì chọn EFS hoặc FSx, không phải EBS.

**Góc SAP:** Multi-AZ volume bảo vệ khỏi mất AZ, không bảo vệ khỏi xoá nhầm hay mất Region; vẫn cần snapshot chép sang Region và account khác ([4.3 §1.3](../D4-resilience-migration/4.3-business-continuity.md#13-cross-account-và-cross-region-copy)).

**Bẫy**

- "Cần hơn 16.000 IOPS thì phải dùng io2" là quy tắc cũ. Nay gp3 lên tới 80.000; chọn io2 vì độ bền, độ trễ dưới mili giây ổn định hoặc Multi-Attach.
- Câu hỏi viết trước khi có Multi-AZ volume coi EBS chỉ nằm trong một AZ. Nếu phương án không nhắc "Multi-AZ volume", cứ suy luận theo cách cũ.

**Đọc sâu:** [3.4 §2.1](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#21-các-loại-volume-theo-docs-ebs-hiện-hành) · [3.4 §2.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#24-snapshot-và-dọn-rác-ebs) · [1.5 §5.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#53-ebs)

## 3. Instance store

NVMe gắn trực tiếp vào máy vật lý, giá đã nằm trong instance. Mất khi stop, terminate hoặc hỏng phần cứng. Hợp với cache, buffer, scratch, hay dữ liệu đã nhân bản ở tầng ứng dụng.

## 4. Amazon EFS

**Dùng khi:** file system NFS cho nhiều máy Linux, container, Lambda ở nhiều AZ.

| Cấu hình | Đọc IOPS tối đa | Ghi IOPS tối đa |
|---|---|---|
| Regional, Elastic throughput | 900.000 – 2.500.000 | 500.000 |
| Regional, Provisioned | 55.000 | 25.000 |
| Regional, Bursting | 35.000 | 7.000 |

- Mức mặc định của Elastic thấp hơn trần trên; cần thì xin nâng quota.
- **General Purpose** là chế độ AWS khuyên dùng. Max I/O thuộc thế hệ trước, độ trễ cao hơn.
- Lớp lưu: Standard, Infrequent Access (vài lần mỗi quý), **Archive** (vài lần mỗi năm, cần Elastic throughput).
- **One Zone** rẻ hơn nhưng mất AZ là mất dữ liệu.

**Bẫy:** EFS không phục vụ SMB; Windows cần FSx. **Đọc sâu:** [1.5 §5.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#54-efs) · [3.4 §1.4](../D3-toi-uu-chi-phi/3.4-chi-phi-luu-tru-database.md#14-efs-lifecycle-theo-docs)

## 5. Amazon FSx

| | Windows File Server | Lustre | NetApp ONTAP | OpenZFS |
|---|---|---|---|---|
| Giao thức | SMB | Lustre (Linux) | NFS, SMB, iSCSI, NVMe | NFS v3–v4.2 |
| Chọn khi | Ứng dụng Windows, AD | HPC, ML, render; nối S3 | Thay NetApp on-prem, đa giao thức, SnapMirror | Chuyển ZFS/NFS, clone nhanh |
| Throughput tối đa | 12–20 GB/s | 1.000 GB/s | 72–80 GB/s | 10–21 GB/s |
| Dung lượng tối đa | 64 TiB | Nhiều PB | Hàng chục PB | 512 TiB |

**Góc SAP:** ONTAP là câu trả lời khi đề có cả Linux lẫn Windows dùng chung dữ liệu, hoặc cần SnapMirror cho DR từ on-prem. **Đọc sâu:** [1.5 §5.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#55-fsx--bốn-biến-thể)

## 6. AWS Backup

Quản lý sao lưu tập trung cho nhiều dịch vụ, nhiều account và Region. Khôi phục theo thời điểm (PITR) tối đa 35 ngày.

**Vault Lock:** ở chế độ compliance, sau thời gian ân hạn thì không ai đổi hay xoá được, kể cả AWS. **Đọc sâu:** [4.3 §1.1](../D4-resilience-migration/4.3-business-continuity.md#11-mô-hình-cốt-lõi) · [4.3 §1.4](../D4-resilience-migration/4.3-business-continuity.md#14-logically-air-gapped-vault-vault-cách-ly-logic) · [X3 §31](../X-tong-hop/X3-so-sanh-dich-vu.md#31-object-lock-vault-lock-snapshot-lock-recycle-bin)

## 7. Lưu trữ hybrid và truyền dữ liệu

Storage Gateway, DataSync, Transfer Family và Snow Family nằm ở [09-migration.md](./09-migration.md).

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [S3 multipart và kích thước object](https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html)
- [S3 hiệu năng](https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html)
- [S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
- [S3 lifecycle transitions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html)
- [Glacier retrieval options](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html)
- [S3 mã hoá mặc định](https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-encryption-faq.html)
- [SSE-C bị tắt mặc định](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html)
- [S3 Object Ownership](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html)
- [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)
- [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)
- [S3 Replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html)
- [Presigned URL](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html)
- [S3 Select](https://docs.aws.amazon.com/AmazonS3/latest/userguide/selecting-content-from-objects.html)
- [EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)
- [EBS Multi-AZ volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html)
- [EBS Multi-Attach](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html)
- [EBS Snapshots Archive](https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive.html)
- [Snapshot Archive pricing](https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-archive-pricing.html)
- [EFS performance](https://docs.aws.amazon.com/efs/latest/ug/performance.html)
- [EFS features](https://docs.aws.amazon.com/efs/latest/ug/features.html)
- [Chọn FSx](https://aws.amazon.com/fsx/when-to-choose-fsx/)
- [FSx for ONTAP](https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html)
- [FSx for OpenZFS](https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/what-is-fsx.html)
- [FSx for Lustre](https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html)
- [FSx for Windows](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html)
- [AWS Backup Vault Lock](https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html)
- [AWS Backup PITR](https://docs.aws.amazon.com/aws-backup/latest/devguide/point-in-time-recovery.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
