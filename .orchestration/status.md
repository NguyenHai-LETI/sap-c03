# Trạng thái điều phối (người điều phối tự cập nhật)

Người dùng treo máy đến sáng 2026-12-24 và yêu cầu làm XONG bộ tài liệu SAP-C03 theo PLAN.md, không chờ duyệt giữa chừng.
Quy tắc: mọi worker dùng model sonnet và chạy nền; tối đa 5 worker cùng lúc; người điều phối chỉ lập plan, nghiệm thu và giao sửa.

## Wave 1
| Worker | File | Trạng thái |
|---|---|---|
| W1 | 1.1 | XONG (1075 dòng, 9 câu) |
| W2 | 1.2 + 2.5 | XONG (485 + 450 dòng, 16 câu) |
| W3 | 1.3 + 1.4 | XONG (724 + 753 dòng, 20 câu) |
| W5 | 2.1 + 2.2 | XONG (615 + 459 dòng, 15 câu) |
| W6 | 2.3 + 2.4 | XONG (758 + 569 dòng, 17 câu) |
| W4 | 1.5 | XONG (934 dòng, 9 câu) |
| W7 | 3.1–3.4 | XONG (487+474+441+512 dòng, 39 câu) |
| W8 | 4.1–4.3 | XONG (659 + 612 + 692 dòng, 28 câu) |
| W9 | 5.1 + 5.2 | XONG (634 + 717 dòng, 17 câu) |
| W10 | 5.3 + 5.4 | XONG (696 + 698 dòng, 17 câu) |

## Wave 2 (Wave 1 XONG: 21/21 file)
R1 XONG · R5 XONG · R2 XONG (00-tong-quan D2, 252 dòng) · R4 XONG (00-tong-quan D4, 230 dòng) · R3 XONG (00-tong-quan D3, 355 dòng) · X-b1 XONG · X-a XONG (X1 816 · X2 530 · X3 672 · X4 238 dòng) · X-b2 XONG (X5 408 dòng, X7 393 dòng)

## Wave 3: người điều phối
`node .orchestration/audit.mjs` → README, SUMMARY → giao sửa chỗ thiếu → báo cáo cuối (REPORT.md)

## Cần kiểm lại ở Wave 2 (ghi chú của người điều phối)
- 1.1: W1 ghi "Lambda timeout now 30 minutes". Nghi sai vì giới hạn chuẩn là 15 phút (900 s), có thể W1 nhầm với durable functions. W1 còn ghi "CloudFront Functions cho phép 1 network call" và các con số viết theo trí nhớ (API GW 29 s/10 MB, ALB idle 60 s), cần kiểm bằng docs.
- 1.1: W1 chỉ ra JSON đánh 7 skill mới ở task 1.1 chứ không phải 6, nên tổng skill mới cần đếm lại theo JSON.
- 1.2/2.5: `bedrock:GuardrailIdentifier` và cờ user-confirmation của Bedrock Agents chưa được xác minh đầy đủ.
- 2.1/2.2: chưa kiểm bằng docs: CloudHSM ≥2 HSM, role chaining 1 h, quy tắc ACM cho CloudFront ở us-east-1.
- 2.3/2.4: SCP Allow theo ARN cụ thể (docs mâu thuẫn); quota Config 50 conformance pack/org và 130 rule/pack; Bedrock InvokeModel là management hay data event; trạng thái CloudTrail Lake và Audit Manager đóng với khách mới (ghi rõ "kiểm lại").
- 1.3/1.4: các giá trị BGP community 7224:7100/7200/7300, mặc định 50 peering/VPC và 5 CIDR/VPC, phí IPv4 public, khác biệt giữa IPAM Free và Advanced đều chưa xác minh. W3 dùng "§n" thay vì anchor trong bảng skill (chấp nhận được).
- 5.1/5.2: viết theo trí nhớ, chưa kiểm docs: chính sách deploy của Beanstalk, thứ tự hook CodeDeploy, Lambda code signing, giới hạn kích thước Secrets Manager/Parameter Store, cửa sổ 180 phút của rollback trigger, StackSets service-managed không deploy vào management account.
- ĐÃ XÁC MINH: Lambda timeout = 30 phút cho on-demand function từ 11/2026 (What's New 2026/11). Đề thi có thể vẫn giả định 15 phút, X6 sẽ ghi chú điều này. Ở bước nghiệm thu cuối, grep "15 phút" trong mọi file để thêm sắc thái.
- Kiểm toán 02:47: 21/21 file task, 115/115 skill, ~187 câu luyện.
- Người điều phối đã sửa 1.5 §5.3: gp3 tối đa 80.000 IOPS / 2.000 MiB/s (trước ghi 16.000 / 1.000).

## Phần thưởng (thêm lúc 02:56 vì còn thời gian): 2 đề thi thử 75 câu theo trọng số C03
Mỗi đề: D1 19 câu, D2 19, D3 11, D4 11, D5 15. Mỗi đề chia 2 worker: phần a (D1 và D2, câu 1–38) và phần b (D3–D5, câu 39–75).
Thư mục practice-exams/_parts/ → người điều phối ghép thành mock-0N-exam.md, mock-0N-answers.txt, mock-0N-giai-thich.md
M2a XONG · M1a, M1b, M2b đang chạy · gộp bằng: node .orchestration/merge-mocks.mjs
- Người điều phối đã đổi 'Audit Manager' thành 'Backup Audit Manager' trong 4.3 và tổng quan D4 (tách khỏi dịch vụ AWS Audit Manager đã đóng với khách mới). Việc còn lại ở bước cuối: chuẩn hoá CRLF→LF cho mọi file md.

## 2026-12-23 ~03:30: dừng vì hết hạn mức sub-agent (reset 05:30). Người dùng yêu cầu push lên GitHub và viết prompt tiếp quản.
- mock-01: ghép xong 75 câu (D1 19 · D2 19 · D3 11 · D4 11 · D5 15; 20 câu multi; A21 B21 C24 D22 E8). Chưa được soát độc lập.
- mock-02: có câu 1–60 trong _parts; còn thiếu câu 61–75 (D5). Xem HANDOFF.md.
- Repo công khai github.com/NguyenHai-LETI/sap-c03: loại trừ raw/nxskillup, raw/aislop, crawl/ (gồm .profile-nx), raw/github/*/ (xem .gitignore).

## 2026-12-23: hoàn tất đề 02 và soát độc lập cả 2 đề
- Viết 15 câu 61–75 (D5) cho đề 02: 5.1 ×3, 5.2 ×4, 5.3 ×5, 5.4 ×3; 4 câu nhiều đáp án. Đã ghép mock-02 đủ 75 câu (D1 19 · D2 19 · D3 11 · D4 11 · D5 15) và xoá `practice-exams/_parts/mock-02*`.
- Soát: 6 agent giải mù (chỉ được giao đề, ghi đáp án ra file rồi mới mở đáp án), không agent nào soát câu do chính mình viết. Khớp đáp án: mock-01 75/75, mock-02 75/75; không phải đổi đáp án nào.
- Sửa 26 câu vì mơ hồ hoặc sai dữ kiện (mock-01: 15, mock-02: 11). Mức độ: ambiguous = có thể biện luận cho phương án khác hoặc đáp án vướng ràng buộc; fact = sai dữ kiện; minor = bổ sung sắc thái.

### mock-01
- **Câu 9** (minor): Một batch job bị giới hạn số record (mặc định 100.000, tăng được) nên 3 triệu hợp đồng không thể gói trong "một job"; đã đổi C thành nhiều job. Nguồn: https://docs.aws.amazon.com/general/latest/gr/bedrock.html
- **Câu 10** (ambiguous): Phương án B không nói mỗi location có mấy kết nối, trong khi SLA 99,99% đòi ít nhất 4 kết nối trên 2 location (mỗi nơi 2); đã nêu rõ 2 kết nối mỗi location. Nguồn: https://aws.amazon.com/directconnect/sla/
- **Câu 16** (fact): S3 Tables mặc định giữ snapshot 120 giờ (và giữ object noncurrent thêm 10 ngày), nên chỉ dựa vào bảo trì mặc định thì không xoá thật trong 72 giờ; đã thêm yêu cầu rút ngắn retention vào D và giải thích. Nguồn: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html
- **Câu 17** (minor): DynamoDB on-demand chỉ đáp ứng tức thì tới gấp đôi đỉnh trước đó, có thể throttle khi tăng 100 lần trong vài phút; đã sửa dòng đáp án và giải thích (pre-warm bằng warm throughput). Nguồn: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html
- **Câu 26** (ambiguous): Đề yêu cầu "không mã hoá lại" cho cả dữ liệu đã mã hoá bằng single-Region key, nhưng KMS không cho chuyển key đó thành multi-Region key nên không phương án nào đáp ứng được. Đã giới hạn yêu cầu vào dữ liệu ghi mới. Nguồn: https://docs.aws.amazon.com/kms/latest/developerguide/mrk-how-it-works.html
- **Câu 36** (minor): Guardrail là tài nguyên theo Region và Bedrock policy khai báo ARN:version riêng cho từng Region; phương án D viết như chỉ có một version chung. Nguồn: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_bedrock_syntax.html
- **Câu 38** (fact): Tài liệu chỉ nói model invocation log luôn giữ input gốc chưa che; khẳng định log giữ cả completion chưa che là không đúng với tài liệu. Nguồn: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
- **Câu 49** (ambiguous): Phương án D bỏ log DEBUG ngay tại nguồn trong khi đề nói log DEBUG vẫn được truy vấn khi điều tra, nên đáp án đúng vi phạm yêu cầu. Đã bỏ chi tiết lọc DEBUG. Nguồn: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch_Logs_Log_Classes.html
- **Câu 50** (minor): Application Discovery Service đã đóng với khách hàng mới từ 07/11/2025, đề thiếu dữ kiện công ty đã được dùng dịch vụ. Nguồn: https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html
- **Câu 54** (ambiguous): Phương án A (pilot light + AMI pre-baked) có thể được biện luận là rút được thời gian "launching and configuring" 25 phút xuống dưới 15 phút. Stem nay nói rõ phép thử đã dùng AMI pre-baked. Nguồn: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
- **Câu 65** (fact): Không phương án nào nhắc bucket policy của artifact bucket, trong khi đây là bước bắt buộc cho cross-account (quyền phía role ở account đích là chưa đủ). Đã thêm vào phương án B và giải thích. Nguồn: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html
- **Câu 68** (fact): Giải thích ghi X-Ray SDK/daemon "kết thúc hỗ trợ 25/02/2027", nhưng trang timeline hiện hành của AWS chỉ ghi maintenance mode từ 25/02/2026 với End date là N/A (mốc 2027 chỉ còn trong mục Document History cũ hơn). Đã bỏ mốc 2027. Nguồn: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
- **Câu 70** (minor): Bổ sung sắc thái theo docs: request bị từ chối do vượt service quota được tính vào InvocationClientErrors chứ không vào InvocationThrottles. Đáp án không đổi. Nguồn: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html
- **Câu 71** (ambiguous): Với lưu lượng biến động, period-based (phương án A) có thể biện luận được vì error budget theo thời gian khớp đúng "2% trong 1 giờ", còn request-based chỉ là ước lượng. Stem nay yêu cầu mỗi request có trọng số như nhau và diễn đạt ngưỡng cảnh báo theo tốc độ cạn budget trong 50 giờ. Nguồn: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- **Câu 75** (fact): Phương án A trộn patch policy của Quick Setup (chạy bằng State Manager association) với maintenance windows. Đã đổi sang triển khai baseline và maintenance window bằng CloudFormation StackSets, giữ nguyên đáp án. Nguồn: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-policies.html

### mock-02
- **Câu 4** (minor): Yêu cầu xoá untagged ở mọi repository nhưng phương án đúng chỉ xử lý repository được tạo ở eu-west-1; bổ sung dữ kiện repository ở us-east-1 đã có rule. Nguồn: https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-creation-templates.html
- **Câu 23** (ambiguous): Đáp án B cũ dựa vào việc assume role trực tiếp từ instance profile được phiên 4 giờ; credentials của instance profile cũng là phiên của một role, tài liệu IAM diễn đạt ngoại lệ này không rõ ràng và nhiều nguồn cho rằng vẫn bị trần 1 giờ, nên có thể không phương án nào đúng. Đổi B thành giữ chaining và để SDK tự làm mới phiên 1 giờ. Nguồn: https://docs.aws.amazon.com/sdkref/latest/guide/feature-assume-role-credentials.html
- **Câu 24** (minor): Lời giải thích ngụ ý general-purpose CA bắt buộc phải có CRL/OCSP, trong khi thu hồi là tuỳ chọn; chỉnh lại lý do loại B. Nguồn: https://docs.aws.amazon.com/privateca/latest/userguide/short-lived-certificates.html
- **Câu 36** (fact): Đề yêu cầu code agent không nhìn thấy token bên thứ ba, nhưng với AgentCore Identity code agent vẫn nhận access token (@requires_access_token). Đổi yêu cầu thành: code agent và database ứng dụng không xử lý/lưu refresh token và client secret. Nguồn: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-authentication.html
- **Câu 40** (fact): Đề mô tả SageMaker real-time endpoint xử lý mỗi request 2–5 phút, điều không thể vì real-time giới hạn 60 giây. Đổi hiện trạng thành API tự dựng trên các instance EC2 GPU và sửa phương án A tương ứng; đáp án không đổi. Nguồn: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
- **Câu 45** (fact): Đề và giải thích nói split cost allocation data xem được trong Cost Explorer, nhưng tài liệu AWS ghi rõ dữ liệu này không có trong Cost Explorer, chỉ có trong CUR/CUR 2.0. Nguồn: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
- **Câu 49** (ambiguous): Phương án A gắn thêm một backup policy riêng vào OU trong khi policy chung vẫn áp dụng; do kế thừa/gộp, account non-prod sẽ có cả hai plan và không giảm chi phí. Sửa A thành thay policy chung bằng hai policy theo OU. Nguồn: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup_syntax.html
- **Câu 58** (fact): Giải thích phương án A nói có thể xoá vĩnh viễn snapshot trong Recycle Bin, nhưng tài liệu AWS ghi không thể xoá tay tài nguyên khỏi Recycle Bin. Viết lại lý do A sai. Nguồn: https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin-factors.html
- **Câu 65** (fact): Một job RAG evaluation không đo được đủ ba metric: context coverage chỉ có ở job retrieve-only, faithfulness và correctness chỉ có ở job retrieve-and-generate. Sửa phương án D thành nhiều job và nói rõ trong giải thích. Nguồn: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
- **Câu 68** (minor): Nhiều team tạo cluster nên phải đặt account setting mặc định (`put-account-setting-default`); đặt cho riêng một principal là chưa đủ. Đã sửa phương án A, D và giải thích. Nguồn: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_PutAccountSettingDefault.html
- **Câu 75** (ambiguous): Instance đã trượt ALB health check không còn nhận request, nên không phương án nào giữ được đủ capacity như đề yêu cầu. Đổi tình huống thành instance còn phục vụ nhưng bị custom health check đánh dấu unhealthy. Nguồn: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-maintenance-policy-overview-and-considerations.html

### Sửa kèm trong tài liệu học (phát hiện khi soát đề)
- X-Ray SDK/daemon: bỏ mốc "hết hỗ trợ 25/02/2027" ở 5.3, tổng quan D5, X4, X5, X7. Trang timeline hiện hành chỉ ghi maintenance mode từ 25/02/2026, End date N/A. Nguồn: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
- Recycle Bin (4.3 §4.4 và mục Bẫy): không xoá tay được tài nguyên đã ở trong Recycle Bin; rủi ro là rule không khoá bị gỡ trước khi xoá snapshot. Volume chỉ giữ 1–7 ngày. Nguồn: https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin-factors.html

### Chưa xác minh dứt điểm
- 2.1 §3.2 (mẹo "assume trực tiếp role đích để có phiên dài hơn 1 giờ"): với principal là EC2 instance role, docs IAM nói trần 1 giờ không áp dụng nhưng nhiều nguồn ngoài nói ngược lại. Câu 23 mock-02 đã viết lại để không phụ thuộc điểm này.

## 2026-12-23: plan tiếp theo, đợt 1 và 2
- **Đợt 1 (dọn điểm treo):** đối chiếu docs AWS cho mọi chỗ "kiểm lại" trong 1.5, 2.1, 3.1–3.4, 4.2, 4.3, 5.2, X6, X7; bổ sung 1.3 (Outposts mất service link), 1.4 (CloudFront và WebSocket), 2.2 (chi phí short-lived CA).
- Kiểm 32 mục trong hai đề mà lượt soát trước chưa mở docs: không sai đáp án nào. Sửa stem hoặc phương án của 9 câu: mock-01 câu 1, 12, 14; mock-02 câu 24, 44, 50, 55, 66, 73. Một số câu khác chỉ sửa giải thích.
- **Đợt 2 (đo độ phủ):** chuẩn hoá nhãn skill của mock-01; thêm `.orchestration/coverage.mjs` và `practice-exams/do-phu-skill.md`. Hai đề đầu phủ 114/115 skill (thiếu 1.1.11).
- Còn chưa dứt điểm vì docs không nói rõ: role chaining với EC2 instance role (2.1); rollback theo alarm trong lúc chờ terminate của CodeDeploy (mock-01 câu 66); guardrail cấp tổ chức với `RetrieveAndGenerate`/agent (mock-02 câu 38); Guard Hook gọi HTTP API (mock-02 câu 61, suy luận từ mô tả của Guard).

## 2026-12-23: đợt 3, đề thi thử 03
- 75 câu mới (D1 19 · D2 19 · D3 11 · D4 11 · D5 15; 19 câu nhiều đáp án), 4 agent viết, 4 agent khác giải mù: khớp 75/75.
- Sửa sau soát: câu 11 (GraphRAG giới hạn số file mỗi data source nên giảm quy mô trong đề), câu 9 (bổ sung giải thích về thời gian sống của AgentCore Runtime).
- Bổ sung tài liệu học theo docs AWS: Route 53 private endpoint health check (1.4, 4.2, X1, X2), Lake Formation hybrid access mode (1.5), ML-DSA trong Private CA (2.2), Control Tower với account có sẵn Config và chia sẻ Parameter Store (2.3), IAM outbound identity federation (2.1), EFS Archive và Flow Logs trên Nitro (3.4), durability của ElastiCache for Valkey (4.1).
- `audit.mjs` bỏ qua thư mục `trainer/` (dữ liệu của app dùng kiểu link riêng).

## 2026-12-23: thư mục tra-cuu/ từ bộ ghi chú SAA cũ
11 file: README (bảng A–Z) và 10 file theo nhóm dịch vụ. Nguồn là ghi chú SAA-C03 cá nhân của chủ repo (thư mục `aws-co3-documents`), chỉ đọc. `summary.mjs` thêm khối liệt kê tra-cuu/.

### Nguồn → đích
| File nguồn | Đích |
|---|---|
| 01, C; phần compute của 14, K, L, M, P, Q, R, T; Outposts trong 13 | 01-compute |
| 02, D; phần storage của 14, Q, R, T; AWS Backup trong 13 | 02-luu-tru |
| 03, E, F; phần database của 14, P, Q, R, T | 03-database |
| 04; phần mạng của 14, P, Q, R, T | 04-mang |
| 05, B, B2; phần bảo mật của K, Q, T | 05-bao-mat-truy-cap |
| 06, 08, A; CloudWatch/CloudTrail/Config trong 05; phần quản trị của Q | 06-quan-tri-van-hanh |
| 07, 11; phần messaging của Q, P; EventBridge Scheduler trong 13 | 07-tich-hop-api |
| 09; phần analytics của Q, P; Lake Formation trong B2 | 08-analytics |
| 10; DMS trong 03/E; DataSync, Storage Gateway, Snow trong 02/D; phần migration của Q, P | 09-migration |
| 12; WorkSpaces/AppStream trong 13, Pinpoint trong 11 | 10-ai-ml (chủ yếu là phương án nhiễu) |
| 00 | Bỏ: định dạng đề và mẹo thi của SAA |
| K, L, M (phần từ khoá, cây chọn) | Không lặp lại: X1, X2, X4 đã phủ |
| R (bảng benchmark), T (bước thực hành CLI), P (ví dụ hoá đơn tháng, tỉ lệ cache hit) | Bỏ: số không có nguồn hoặc thao tác cơ bản |
| README, SUMMARY nguồn; S-practice-exam, practice-exams/, trainer/, claude-cert/, highlight/ | Bỏ: mục lục hoặc ngoài phạm vi yêu cầu |

### Lỗi nguồn đã sửa (39 mục)
| Chỗ (file nguồn) | Cũ | Mới | Nguồn |
|---|---|---|---|
| Lambda timeout (01) | 15 phút | 30 phút | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| RI (01) | giảm 40–60% | tới 72% (Standard), 66% (Convertible) | https://aws.amazon.com/ec2/pricing/reserved-instances/ |
| Lambda payload async (R) | 256 KB | 1 MB | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| Object S3 lớn nhất (02) | 5 TB | 48,8 TiB | https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html |
| S3 đọc mỗi prefix (02, D, Q) | 5.500/s | 11.000/s | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html |
| EBS gp3 (02, D, Q) | trần 16.000 IOPS, vượt thì io2 | 80.000 IOPS, 2.000 MiB/s, 64 TiB | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html |
| EBS io2 trong bảng (02) | 64.000 IOPS, 1.000 MB/s | 256.000 IOPS, 4.000 MiB/s | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html |
| EFS Max I/O (02, D, R) | khuyên dùng cho big data | thế hệ trước, AWS khuyên General Purpose | https://docs.aws.amazon.com/efs/latest/ug/performance.html |
| EFS IOPS (Q) | 500.000 | đọc tới 900.000–2.500.000, ghi 500.000 (Elastic) | https://docs.aws.amazon.com/efs/latest/ug/performance.html |
| FSx throughput (D, Q) | Windows 2, ONTAP 2, OpenZFS 1 GB/s | Windows 12–20, ONTAP 72–80, OpenZFS 10–21 GB/s | https://aws.amazon.com/fsx/when-to-choose-fsx/ |
| RDS backup (03) | 1–35 ngày | 0–35 ngày (0 là tắt) | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html |
| Aurora storage (03, E) | 128 TB | 256 TiB với engine mới | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html |
| Aurora Global Database (03, E, F) | 5 Region phụ | 10 Region phụ | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html |
| Aurora Serverless v2 (F) | tối thiểu 0,5 ACU, không về 0; v1 mới về 0 | 0–384 ACU theo engine, tự tạm dừng được | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html |
| DynamoDB PITR (03) | 35 ngày cố định | chọn 1–35 ngày | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.html |
| DocumentDB (F) | 64 TB | 128 TiB, hoặc 256 TiB từ engine 8.0 | https://docs.aws.amazon.com/documentdb/latest/developerguide/limits.html |
| ElastiCache (03) | chỉ Redis và Memcached | thêm Valkey; có serverless | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html |
| Timestream (03) | lựa chọn chung cho time-series | LiveAnalytics có thông báo kết thúc hỗ trợ; dùng InfluxDB | https://aws.amazon.com/timestream/ |
| Redshift node (03, E) | DC2, DS2 | RA3, RG | https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html |
| DX hosted connection (04) | tối đa 10 Gbps | tối đa 25 Gbps | https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html |
| ALB cross-zone (Q) | luôn bật | tắt được ở target group | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| Geoproximity (04) | bắt buộc Traffic Flow | tạo được bằng record thường | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html |
| CloudFront custom origin (04) | phải public | VPC origins cho private subnet | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html |
| KMS (Q) | FIPS 140-2 Level 2; cần Level 3 thì CloudHSM | FIPS 140-3 Level 3 | https://aws.amazon.com/kms/features/ |
| KMS request quota (B) | 5.500–30.000/s | 10.000–100.000/s tuỳ Region | https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html |
| Shield (05) | DDoS Response Team (DRT) | Shield Response Team (SRT) | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html |
| Simple AD (05, B2) | lựa chọn AD nhỏ, rẻ | không nhận khách mới | https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html |
| Trusted Advisor (06) | Basic/Developer 7 core checks; Business/Enterprise đủ | 56 check cho mọi gói; Business Support+ trở lên đủ 482 | https://aws.amazon.com/premiumsupport/technology/trusted-advisor/ |
| CodeGuru (08) | công cụ review đang dùng | Reviewer không tạo liên kết mới từ 07/11/2025 | https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/welcome.html |
| Message SQS, SNS, EventBridge (Q) | 256 KB | SQS 1 MiB; SNS 256 KiB, nâng tới 1 MiB; PutEvents 1 MB | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-putevents.html |
| SNS ordering (Q) | không có | FIFO topic có thứ tự | https://docs.aws.amazon.com/sns/latest/dg/fifo-topic-message-ordering.html |
| EventBridge ordering (14, Q) | không có | Custom Event Bus mới có FIFO theo event group | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html |
| Kinesis (Q) | exactly-once; record 1 MB | có thể trùng; record 10 MiB | https://docs.aws.amazon.com/streams/latest/dev/kinesis-record-processor-duplicates.html |
| Firehose (Q) | trễ tối thiểu 60 giây | có zero buffering cho một số đích | https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html |
| Kinesis Data Analytics (09) | SQL trên stream | bản SQL đã ngừng; dùng Managed Service for Apache Flink | https://docs.aws.amazon.com/kinesisanalytics/latest/dev/what-is.html |
| Kibana (09) | giao diện của OpenSearch | OpenSearch Dashboards | https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html |
| Snowball Edge (02) | đáp án cho dữ liệu lớn | không nhận khách mới, hết hỗ trợ 31/12/2026 | https://aws.amazon.com/snowball/ |
| Amazon Forecast (12) | lựa chọn cho dự báo | không nhận khách mới | https://docs.aws.amazon.com/forecast/latest/dg/what-is-forecast.html |
| Pinpoint (11) | dịch vụ marketing đang dùng | ngừng hỗ trợ 30/10/2026 | https://docs.aws.amazon.com/pinpoint/latest/userguide/welcome.html |

### Bỏ vì không kiểm chứng được
- Độ trễ mili giây của ALB/NLB; toàn bộ bảng benchmark, cold start, QPS trong R; phép tính credit của T3.
- Aurora "5x MySQL/3x PostgreSQL"; Redshift và DataSync "10x"; tỉ lệ giá on-demand so với provisioned và mức giảm reserved capacity của DynamoDB.
- Giá EFS, FSx, Athena mỗi TB, VPC peering (trang giá không hiển thị số khi tải bằng curl); "tiết kiệm 90%" của EFS.
- Thời gian restore EBS Snapshot Archive 24–72 giờ; spread placement group 7 instance mỗi AZ.

### Mâu thuẫn với file D/X (đã xử lý, xem mục "sửa D/X theo docs AWS" bên dưới; riêng S3 Express One Zone còn treo)
- **Object S3 lớn nhất:** X5 §4 và 1.5 §5.2 ghi 5 TB; docs ghi 48,8 TiB. https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html
- **Aurora storage:** X5 §5 và 1.5 §3.3 ghi 128 TiB; docs ghi tới 256 TiB theo engine. https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html
- **EBS chỉ nằm trong một AZ** (1.5, 4.3, X2, X3 §18, X4, X8, tổng quan D4): nay có Multi-AZ volume cho gp3 và io2; riêng 3.4 đã nhắc. https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html
- **EventBridge không bảo đảm thứ tự** (1.1, X3 §10): chỉ còn đúng với bus Classic. https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-ordering.html
- **Read replica của SQL Server/Oracle là 5** (X5 §5): docs ghi tới 15, lag có thể tăng khi vượt 5. https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.ReadReplicas.html
- **Outposts server** (1.3 §5.1) vẫn được khuyên cho điểm nhỏ: AWS đã ngừng bán. https://docs.aws.amazon.com/outposts/latest/server-userguide/what-is-outposts.html
- **S3 Express One Zone lưu tối thiểu 1 giờ** (3.4, X3 §19, X5, X7): bảng storage class hiện ghi "None"; trang giá không nêu. Chưa dứt điểm. https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
- **Thiếu sắc thái:** SSE-C tắt mặc định với bucket mới (2.2); Memcached serverless có snapshot (X3 §16); WAF gắn được thêm AgentCore Gateway và Amplify (1.4, X3 §5).

## 2026-12-23: đợt 4, app luyện thi
- `trainer/`: clone từ trainer SAA, đổi sang SAP-C03 (5 domain, 21 task, 75 câu/180 phút), bỏ toàn bộ ngân hàng câu SAA. 225 câu nạp từ `practice-exams/mock-0N-*` bằng `npm run import`.
- Kiểm tra: typecheck sạch, unit test 446 đạt / 0 lỗi / 1 bỏ qua; agent báo thêm e2e 216 đạt / 0 lỗi / 2 bỏ qua và 39/39 bước trên Chromium. Chưa thử Safari, Firefox hay điện thoại qua LAN.
- **Phát hiện, chưa sửa:** ở câu một đáp án, phương án đúng là phương án dài nhất trong 49/55 câu của đề 01 và 39/56 câu của đề 02 (đề 03: 22/56), nên có thể đoán đáp án theo độ dài.

## 2026-12-23: sửa D/X theo docs AWS
- Đã mở trang docs cho từng điểm rồi sửa: object S3 48,8 TiB; Aurora 256 TiB; EBS Multi-AZ volume; EventBridge Custom Event Bus có FIFO; read replica Oracle/SQL Server 15; Outposts server ngừng bán; SSE-C tắt mặc định; Memcached Serverless có snapshot; WAF gắn được Amplify Hosting và AgentCore Gateway. URL ở X5 §13 và ở mục mâu thuẫn phía trên.
- File đã sửa: 1.1, 1.3, 1.4, 1.5, 2.2, 4.3, tổng quan D4, X2, X3, X4, X5, X8, tra-cuu/01.
- Rà ba đề thi thử theo từ khoá của các điểm trên: không thấy câu nào có đáp án phụ thuộc số liệu cũ, không sửa đề.
- Còn treo: thời gian lưu tối thiểu của S3 Express One Zone. Chưa sửa: 1.3 §5.1 ghi snapshot EBS trên Outpost đi về Region, thiếu lựa chọn local snapshot khi Outpost có S3 (https://docs.aws.amazon.com/ebs/latest/userguide/snapshots-outposts.html).

## 2026-12-23: cân độ dài phương án đề 01 và 02
- Vấn đề (phát hiện ở đợt 4): ở câu một đáp án, phương án đúng là dài nhất trong 49/55 câu (đề 01) và 39/56 câu (đề 02).
- Đã viết lại phương án của 123 câu (đề 01: 66, đề 02: 57); không đổi stem, thứ tự phương án hay đáp án. Nay còn 12/55 và 9/56.
- 4 agent viết, 4 agent khác giải mù các câu đã sửa: khớp 123/123.
- Sửa dữ kiện kèm theo: đề 01 câu 13, 15, 36, 53, 70; đề 02 câu 6 (AppSync Events nhận từ EventBridge qua API destination), 11 (public DNS fallback của Route 53), 35, 37, 41 (PrivateLink không còn phí inter-AZ), 48 (AWS Backup chỉ chuyển EBS sang cold với lịch hằng tháng trở lên), 53, 59, 60.
- 1.3 §5.1: bổ sung EBS local snapshots trên Outposts.
