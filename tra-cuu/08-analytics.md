# 📈 Tra cứu 08 — Analytics

> Thiết kế: [1.5 §1.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#11-từ-data-lake-đến-lakehouse) (lakehouse), [1.5 §2.1](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#21-bản-đồ-lựa-chọn) (streaming). Cây chọn: [X1 Cây 15](../X-tong-hop/X1-cay-quyet-dinh.md#cây-15--pipeline-streaming-và-batch), [X1 Cây 16](../X-tong-hop/X1-cay-quyet-dinh.md#cây-16--lakehouse-truy-vấn-và-chia-sẻ-dữ-liệu).

## 1. Amazon Kinesis Data Streams

**Dùng khi:** luồng dữ liệu có thứ tự theo khoá, nhiều consumer, cần đọc lại.

| Giới hạn | Giá trị |
|---|---|
| Mỗi shard | ghi 1 MB/s hoặc 1.000 record/s; đọc 2 MB/s dùng chung |
| Enhanced fan-out | 2 MB/s mỗi shard **cho từng consumer** |
| Record | tới **10 MiB** (đề cũ: 1 MB) |
| Lưu giữ | 24 giờ mặc định, tối đa 365 ngày |
| On-demand | stream mới 4 MB/s ghi, 8 MB/s đọc, tự tăng |

**Bẫy:** Kinesis **không** giao exactly-once; producer và consumer đều có thể retry gây trùng, nên phải xử lý idempotent. Partition key lệch tạo shard nóng.

**Đọc sâu:** [1.1 §1.5](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#15-kinesis-data-streams-log-có-thứ-tự-theo-shard) · [1.5 §2.2](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#22-ingest-và-streaming) · [X3 §15](../X-tong-hop/X3-so-sanh-dich-vu.md#15-kinesis-msk-firehose-flink)

## 2. Các dịch vụ streaming khác

| Dịch vụ | Dùng khi | Nhớ |
|---|---|---|
| **Amazon Data Firehose** (trước là Kinesis Data Firehose) | Đổ luồng vào S3, Redshift, OpenSearch, Iceberg mà không viết consumer | Với một số đích có **zero buffering**, nên "luôn trễ ít nhất 60 giây" là thông tin cũ. Không replay được |
| **Amazon Managed Service for Apache Flink** | Tính theo cửa sổ, join luồng | Thay cho Kinesis Data Analytics. Bản **SQL applications đã ngừng**: không tạo mới từ 15/10/2025 |
| **Amazon MSK** | Đang dùng Kafka, giữ nguyên client | Có MSK Serverless |

## 3. Amazon Athena và AWS Glue

| | Amazon Athena | AWS Glue |
|---|---|---|
| Là gì | SQL serverless trên S3; có cả Spark | ETL serverless và Data Catalog |
| Tính tiền | Theo TB quét | Theo thời gian chạy job |
| Dùng khi | Truy vấn ad hoc, đọc log | Làm sạch, chuyển định dạng, tạo catalog |

- **Giảm phí Athena:** nén, partition và đổi sang định dạng cột như Parquet; AWS nêu mức tiết kiệm tới 90% mỗi truy vấn.
- **Job Glue** chạy tối đa 7 ngày; mặc định dừng sau 480 phút (Glue 5.0 trở lên) hoặc 2.880 phút (bản cũ hơn).

**Đọc sâu:** [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift) · [X3 §14](../X-tong-hop/X3-so-sanh-dich-vu.md#14-athena-redshift-spectrum-redshift-emr)

## 4. Amazon Redshift

**Dùng khi:** kho dữ liệu SQL cho BI, join phức tạp trên khối lượng lớn.

- Loại node khuyên dùng: **RA3** và **RG**, tách compute khỏi managed storage. Docs hiện hành chỉ khuyên hai loại này, không còn khuyên DC2/DS2 như tài liệu cũ.
- **Multi-AZ** cho cluster RA3/RG: chạy compute ở hai AZ, SLA 99,99% (Single-AZ: 99,9%).
- **Redshift Serverless** cho tải không đều. **Spectrum** truy vấn thẳng dữ liệu trên S3.
- **Pause/resume:** lúc tạm dừng chỉ trả tiền storage.
- **Snapshot tự động** khoảng mỗi 8 giờ hoặc mỗi 5 GB thay đổi trên một node.

| Reserved node | Giảm so với on-demand |
|---|---|
| No upfront | khoảng 20% |
| Partial upfront | 41 – 73% tuỳ kỳ hạn |
| All upfront | 42 – 76% tuỳ kỳ hạn |

**Bẫy:** Redshift là OLAP, không thay database giao dịch. **Đọc sâu:** [1.5 §1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#15-athena-hay-redshift-spectrum-hay-redshift)

## 5. Amazon EMR

**Dùng khi:** Spark, Hadoop, Hive với quyền kiểm soát cấu hình, hoặc chuyển cluster Hadoop có sẵn.

| Node | Vai trò | Dùng Spot? |
|---|---|---|
| Primary | Điều phối; có thể chạy 3 primary để HA | Không nên |
| Core | Chạy task và giữ HDFS | Cẩn thận: mất node có thể mất dữ liệu HDFS |
| Task | Chỉ chạy task, không giữ HDFS | **Hợp nhất** |

**Đọc sâu:** [1.5 §2.3](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#23-batch-và-xử-lý-lớn)

## 6. Amazon OpenSearch Service

Tìm kiếm toàn văn và phân tích log, xem bằng **OpenSearch Dashboards** (thay Kibana). **UltraWarm** giữ index chỉ đọc với giá rẻ hơn; lâu hơn nữa thì cold storage. Cũng là vector store cho RAG: [X3 §40](../X-tong-hop/X3-so-sanh-dich-vu.md#40-vector-store-cho-knowledge-bases).

## 7. AWS Lake Formation

Phân quyền tập trung cho data lake tới mức cột, hàng và chia sẻ chéo account, dựa trên Glue Data Catalog. **Đọc sâu:** [1.5 §7.4](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md#74-các-cách-chia-sẻ-dữ-liệu--so-sánh) · [X3 §17](../X-tong-hop/X3-so-sanh-dich-vu.md#17-các-cách-chia-sẻ-dữ-liệu)

## 8. Amazon QuickSight (nay là AWS Quick)

BI và dashboard. Docs hiện gọi sản phẩm là **AWS Quick**, phần BI là **Quick Sight**; đề C03 vẫn ghi QuickSight.

## 9. Đường ống mẫu

| Bài toán | Luồng |
|---|---|
| Thời gian thực | Kinesis Data Streams → Flink hoặc Lambda → DynamoDB/OpenSearch, nhánh Firehose → S3 |
| Theo lô | DMS/DataSync → S3 raw → Glue → S3 curated → Athena/Redshift → QuickSight |

## 10. Chỉ gặp như phương án nhiễu

| Dịch vụ | Trạng thái | Thay bằng |
|---|---|---|
| AWS Data Pipeline | Không nhận khách mới | Glue, Step Functions |
| Kinesis Data Analytics for SQL | Đã ngừng | Managed Service for Apache Flink |

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [Kinesis quotas](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)
- [Kinesis enhanced fan-out](https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html)
- [Kinesis retention](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html)
- [Kinesis: record trùng](https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html)
- [Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html)
- [Firehose buffering](https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html)
- [Firehose delivery](https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html)
- [Kinesis Data Analytics for SQL: ngừng](https://docs.aws.amazon.com/kinesisanalytics/latest/dev/what-is.html)
- [Managed Service for Apache Flink](https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html)
- [MSK Serverless](https://docs.aws.amazon.com/msk/latest/developerguide/serverless.html)
- [Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)
- [Athena pricing](https://aws.amazon.com/athena/pricing/)
- [Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)
- [Glue job timeout](https://docs.aws.amazon.com/glue/latest/dg/add-job.html)
- [Redshift clusters](https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html)
- [Redshift Multi-AZ](https://docs.aws.amazon.com/redshift/latest/mgmt/managing-cluster-multi-az.html)
- [Redshift pause/resume](https://docs.aws.amazon.com/redshift/latest/mgmt/rs-mgmt-pause-resume-cluster.html)
- [Redshift snapshots](https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html)
- [Redshift reserved nodes](https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html)
- [Redshift Spectrum](https://docs.aws.amazon.com/redshift/latest/dg/c-getting-started-using-spectrum.html)
- [EMR node types](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html)
- [OpenSearch Service](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)
- [UltraWarm](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ultrawarm.html)
- [Lake Formation](https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html)
- [AWS Quick](https://docs.aws.amazon.com/quick/latest/userguide/what-is.html)
- [AWS Data Pipeline](https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/what-is-datapipeline.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
