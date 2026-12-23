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
