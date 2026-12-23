# STYLE — Quy ước viết bộ tài liệu SAP-C03

Mọi worker đọc file này trước khi viết. Mẫu tham khảo văn phong: `../aws-saa-c03-main/B2-phan-quyen-truy-cap.md`, thuộc bộ SAA (repo `github.com/NguyenHai-LETI/aws-co3-documents`, clone đặt cạnh repo này) (cấu trúc PHẦN, cây quyết định, từ khoá → đáp án, bẫy, checklist) và `01-compute-services.md` (bảng, emoji tiêu đề).

## 1. Ngôn ngữ

- Tiếng Việt tự nhiên, không dịch máy. Giữ nguyên tiếng Anh cho: tên dịch vụ, tên tính năng, tên API/console, từ khoá đề thi ("MOST cost-effective", "LEAST operational overhead").
- Thuật ngữ lần đầu xuất hiện: `tiếng Việt (English)`, ví dụ "khoá do khách hàng quản lý (customer managed key)".
- Câu hỏi luyện tập viết bằng **tiếng Anh** (giống đề thật), phần phân tích/giải thích bằng tiếng Việt.

## 2. Khuôn một file task (`D<n>/<n>.<m>-<slug>.md`)

```
# <emoji> Task <n>.<m> — <Tên task tiếng Việt>
> Domain <n>: <tên> (<weight>%) · Exam guide: "<task statement gốc tiếng Anh>"

## 📋 Skill trong exam guide
| Mã | Skill (nguyên văn tiếng Anh) | Mới ở C03? | Mục trong file |
(liệt kê ĐỦ mọi skill của task, mã dạng 1.1.1, 1.1.2… theo thứ tự trong raw/exam-guide/sap-c03-structure.json)

## 🗺️ Bức tranh tổng quan
(1 đoạn + 1 sơ đồ Mermaid tổng thể)

# PHẦN I — KIẾN THỨC
## 1. <chủ đề ứng với skill x.y.1> …  (mỗi skill ≥ 1 mục; gộp skill gần nhau được, nhưng bảng trên phải chỉ đúng mục)
  - Khái niệm & cách hoạt động (đủ sâu cho mức Professional: cơ chế, giới hạn, tương tác giữa dịch vụ, multi-account/multi-Region)
  - Số liệu/giới hạn quan trọng (bảng)
  - Mẫu kiến trúc (Mermaid hoặc ASCII khi có ích)
  - So sánh với lựa chọn gần giống (bảng "khi nào dùng / không dùng")

# PHẦN II — ÔN THI
## Cây quyết định        (dạng cây text hoặc Mermaid flowchart)
## Từ khoá đề → đáp án   (bảng: cụm từ trong đề | nghĩ ngay tới | vì sao)
## Bẫy thường gặp         (≥ 8 bẫy: "Nghe có vẻ đúng nhưng sai vì…")
## Tình huống mẫu         (3–5 tình huống kiểu SAP: bối cảnh nhiều ràng buộc → phân tích từng ràng buộc → lời giải → vì sao các phương án khác loại)
## Câu hỏi tự luyện       (6–10 câu tiếng Anh, 4–5 phương án, có câu "Choose TWO"; độ dài và độ khó như đề SAP thật: tình huống 4–8 câu, phương án dài tương đương nhau)
<details><summary>Đáp án & giải thích</summary> … từng câu: đáp án, vì sao đúng, vì sao từng phương án nhiễu sai … </details>
## ✅ Checklist trước khi thi
## 🔗 Tham khảo            (link docs.aws.amazon.com / aws.amazon.com đã dùng; nguồn CC BY ghi rõ ở đây)
```

Độ dài mục tiêu: 500–1200 dòng một file task (task nhiều skill thì dài hơn). Ưu tiên chiều sâu và tính chính xác hơn độ dài.

## 3. Nguồn và quy tắc bản quyền (BẮT BUỘC)

| Nguồn | Đường dẫn | Được làm gì |
|---|---|---|
| Exam guide C03 chính thức | `raw/exam-guide/sap-c03-exam-guide.md`, `sap-c03-structure.json`, `c02-vs-c03.md` | Khung chuẩn: skill nào phải phủ. Trích nguyên văn bullet skill. |
| Tài liệu AWS | docs.aws.amazon.com, aws.amazon.com (WebFetch/WebSearch) | **Nguồn sự thật chính.** Kiểm chứng mọi tính năng mới 2024–2026 và mọi con số/giới hạn trước khi viết. |
| Bộ SAA của chính người dùng | `../aws-saa-c03-main/*.md` | Được tái sử dụng/viết lại tự do (tài liệu của người dùng), nhưng phải nâng lên mức Professional. |
| savemycert (CC BY 4.0) | `raw/github/savemycert__sap-c03-study-guide/` | Được phỏng theo, **ghi nguồn** ở mục Tham khảo. |
| adavoudi/aws-sap (CC BY 4.0 — kiểm tra LICENSE) | `raw/github/adavoudi__aws-sap/docs/` | Được phỏng theo, **ghi nguồn**. Nội dung C02 — kiểm tra lại cho C03. |
| sudu1994 (KHÔNG có license) | `raw/github/sudu1994__sap-c03-study-notes/_clean/` | **Chỉ đọc để đối chiếu độ phủ / phát hiện chủ đề sót.** Không chép, không diễn đạt lại từng đoạn. |
| Kotori0201/SAP (KHÔNG license, tiếng Việt, có C03) | `raw/github/Kotori0201__SAP/` | Chỉ đối chiếu độ phủ và thuật ngữ tiếng Việt. Không chép. Có lỗi đã biết, ví dụ "Lambda 1.769 MB ≈ 2 vCPU" là sai vì thực tế là 1 vCPU. |
| Ernyoke (KHÔNG license, SAP-C01, dựa trên khoá trả phí), emmanuel…, danieljzhang | `raw/github/…` (xem `*.inventory.md`) | Chỉ tham khảo. Ernyoke có nội dung lỗi thời (QLDB, OpsWorks…). |
| Ngân hàng câu đã crawl | `raw/nxskillup/questions.jsonl`, `raw/aislop/questions.jsonl` | **Chỉ để nhận diện chủ đề/bẫy hay ra đề** (grep theo từ khoá). KHÔNG chép đề, phương án hay lời giải vào tài liệu. Câu hỏi tự luyện phải là câu tự viết mới. |

Lưu ý sự kiện dễ sai (kiểm tra bằng docs AWS trước khi viết):
- Điểm đỗ SAP-C03 = **750** (không phải 720). 75 câu (65 tính điểm + 10 không tính), 180 phút.
- Tên mới: "AWS Transform MGN (previously AWS Application Migration Service)", "AWS Security Hub CSPM", "Amazon SageMaker AI". Dùng đúng tên trong exam guide C03.
- Dịch vụ đã bỏ khỏi phạm vi C03 (IoT, WorkSpaces, AppStream, Rekognition/Textract/Lex…, Snow Family, Macie, Detective…: xem `c02-vs-c03.md`) — chỉ nhắc khi cần làm phương án nhiễu, ghi rõ "ngoài phạm vi C03".
- Không bịa con số. Không chắc → kiểm tra docs; vẫn không chắc → bỏ con số, viết định tính.

## 4. Định dạng

- Markdown chuẩn GitHub; Mermaid trong ```mermaid; bảng thay cho danh sách dài khi so sánh.
- Tiêu đề có số thứ tự; emoji chỉ ở tiêu đề cấp 1–2 như bộ SAA, không lạm dụng.
- Liên kết chéo bằng đường dẫn tương đối, ví dụ `[Task 2.3](../D2-bao-mat-governance/2.3-governance-da-tai-khoan.md#...)`. Không viết lặp chi tiết đã có ở task khác — viết tóm tắt 2–3 dòng rồi trỏ link.
- Không dùng HTML ngoài `<details>/<summary>`.
- Ghi chú cuối file: `*Cập nhật: <yyyy-mm-dd> · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*`.
