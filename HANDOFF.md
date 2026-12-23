# HANDOFF — Phần việc còn dang dở (2026-12-23 ~03:30)

## Đã xong

- **21/21 file task**, 5 tổng quan domain, 8 file `X-tong-hop/`, `00-tong-quan-sap-c03.md`, README, SUMMARY.
- Phủ đủ **115/115 skill** của exam guide SAP-C03, khoảng **187 câu tự luyện**. Mỗi domain đã qua một lượt soát dữ kiện bằng docs AWS; nhật ký nằm ở `.orchestration/status.md`.
- Link và anchor: **0 gãy**, theo `node .orchestration/audit.mjs`.
- **Đề thi thử 01** (75 câu) đã ghép xong: `practice-exams/mock-01-*`.

## Còn dang dở

1. **Đề thi thử 02, câu 61–75 (Domain 5, 15 câu).** Câu 1–60 đã có trong `practice-exams/_parts/mock-02a-*` (câu 1–38) và `mock-02b-*` (câu 39–60). Worker bị dừng giữa chừng vì hết hạn mức sử dụng.
2. Ghép đề 02, chạy nghiệm thu, sinh lại SUMMARY.
3. **Soát độc lập đáp án của cả 2 đề.** Phần này chưa có ai soát: các worker viết đề dừng trước bước tự kiểm. Cách soát: giải mù từng câu (không nhìn đáp án), so với đáp án đã ghi, câu nào lệch thì kiểm bằng docs AWS rồi sửa đề, đáp án hoặc giải thích.
4. Commit và push.

## Lưu ý cho máy khác

- `raw/nxskillup`, `raw/aislop`, các repo clone trong `raw/github/*/` và `crawl/` **không có trong repo**: chúng có bản quyền hoặc chứa thông tin đăng nhập. Vì vậy `audit.mjs` trên máy khác sẽ không so trùng được với các ngân hàng câu đó (nó tự bỏ qua), nhưng vẫn kiểm độ phủ skill, link và anchor. Lượt so trùng đầy đủ sẽ chạy lại trên máy gốc.
- Nếu cần nguồn CC BY để phỏng theo: `git clone --depth 1 https://github.com/adavoudi/aws-sap raw/github/adavoudi__aws-sap` và `https://github.com/savemycert/sap-c03-study-guide`.
- Bộ SAA dùng làm mẫu văn phong nằm ở `github.com/NguyenHai-LETI/aws-co3-documents`. Clone nó vào thư mục `../aws-saa-c03-main`, đặt cạnh repo này (không bắt buộc).

---

## PROMPT cho phiên AI ở máy khác

Dán nguyên khối dưới đây vào Claude Code, mở tại thư mục cha nơi bạn muốn clone repo:

```text
Tiếp quản dự án bộ tài liệu ôn thi AWS SAP-C03 (tiếng Việt). Repo: https://github.com/NguyenHai-LETI/sap-c03.git

0. Clone repo (nếu chưa có) rồi cd vào đó. Đọc HANDOFF.md, PLAN.md, STYLE.md (đặc biệt §3: quy tắc nguồn và bản quyền), và .orchestration/status.md.
   Kiểm tra node: chạy `node .orchestration/audit.mjs`. Kết quả phải là Skill 115/115, 0 link gãy, 0 anchor gãy.

1. Viết nốt đề thi thử 02, câu 61–75 (Domain 5 "Operational Excellence and Automation"), nối vào 3 file:
   practice-exams/_parts/mock-02b-exam.md, mock-02b-answers.txt, mock-02b-giai-thich.md
   - Mở các file đó trước để theo đúng định dạng câu 39–60. Đề: `**N.** <stem>` + các dòng `- A. …`. Đáp án: `N_X - <lý do 1 dòng tiếng Anh>`. Giải thích: `### Câu N — Đáp án X` + "D5 · task · skill" + vì sao đúng + vì sao từng phương án nhiễu sai + link tương đối tới mục học, ví dụ `../D5-van-hanh-tu-dong-hoa/5.3-observability.md#anchor`. Anchor phải có thật.
   - Phân bổ 15 câu: 5.1 ×3, 5.2 ×4, 5.3 ×5, 5.4 ×3. Ưu tiên skill mang số CHẴN của mỗi task (x.y.2, x.y.4…), lấy theo raw/exam-guide/sap-c03-structure.json.
   - Chất lượng mức SAP: tình huống 4–9 câu, nhiều ràng buộc, qualifier rõ ràng; 4 phương án (5 phương án nếu Choose TWO/THREE), dài ngắn tương đương; khoảng 25% câu nhiều đáp án; đáp án đúng rải đều A–D.
   - Lấy dữ kiện từ các file trong D5-van-hanh-tu-dong-hoa/ (đã được soát). Kiểm chứng mọi điều khác bằng docs.aws.amazon.com / aws.amazon.com.
   - KHÔNG dùng lại câu tự luyện có sẵn trong các file tài liệu, và không trùng ý với practice-exams/mock-01-exam.md câu 61–75. Đề viết tiếng Anh, giải thích tiếng Việt.

2. Chạy `node .orchestration/merge-mocks.mjs`. Phải thấy dòng "mock-02: 75 câu … OK" với domain {D1:19, D2:19, D3:11, D4:11, D5:15}.

3. Soát độc lập cả mock-01 và mock-02. Nếu được, chia việc cho sub-agent, mỗi agent khoảng 25 câu:
   giải từng câu khi CHƯA xem file answers, rồi so với practice-exams/mock-0N-answers.txt. Câu nào lệch hoặc mơ hồ thì kiểm bằng docs AWS, rồi sửa stem, phương án, đáp án hoặc giải thích trong file đã ghép (mock-0N-exam.md, -answers.txt, -giai-thich.md) để mỗi câu chỉ còn đúng một đáp án hợp lý.
   Ghi lại danh sách câu đã sửa vào .orchestration/status.md.

4. Chạy `node .orchestration/audit.mjs` (0 link/anchor gãy) và `node .orchestration/summary.mjs`.
   Cập nhật README.md (dòng practice-exams: bỏ chữ "đang viết dở", thêm link mock-02) và HANDOFF.md (đánh dấu đã xong).
   Xoá practice-exams/_parts/mock-02* sau khi ghép thành công.

5. Commit lên nhánh main với message tiếng Việt ngắn gọn rồi `git push`.
   Không commit raw/nxskillup, raw/aislop, crawl/, raw/github/*/ (.gitignore đã chặn sẵn, đừng gỡ).

Báo cáo cuối: số câu đã viết, số câu đã sửa sau khi soát (kèm lý do), kết quả audit, hash commit.
```
