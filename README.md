# 🎓 AWS Solutions Architect – Professional (SAP-C03): Tài liệu ôn thi

Bộ tài liệu tiếng Việt ôn thi **AWS Certified Solutions Architect – Professional, phiên bản SAP-C03** (thi từ 17/11/2026). Bộ được chia đúng theo **5 domain và 21 task** của exam guide chính thức, phủ đủ **115/115 skill**. Mỗi task có đề luyện tự viết, kèm giải thích cho từng phương án.

Bộ này cùng tinh thần với bộ SAA-C03 (`aws-saa-c03-main`): học theo tình huống, có cây quyết định, bảng từ khoá đề → đáp án, phần bẫy và checklist. Mức độ được nâng lên Professional: multi-account, multi-Region, hybrid, đánh đổi giữa nhiều ràng buộc, và các mảng mới của C03 (GenAI/agent, lakehouse, mật mã hậu lượng tử, DevSecOps, observability, chaos engineering).

## 🚀 Bắt đầu từ đâu

1. **[00-tong-quan-sap-c03.md](00-tong-quan-sap-c03.md)**: format đề (75 câu, 180 phút, đỗ ở **750/1000**), 5 domain, lộ trình 8 tuần hoặc 4 tuần, checklist ngày thi.
2. **[X-tong-hop/X6-diem-moi-c03.md](X-tong-hop/X6-diem-moi-c03.md)**: những gì mới so với SAP-C02. Đọc kỹ nếu trước đây bạn đã học C02.
3. Học lần lượt từng domain: mở `00-tong-quan-domain.md` của domain đó trước, rồi học từng file task.
4. Ôn nước rút với thư mục **[X-tong-hop/](X-tong-hop/)**.

Mục lục đầy đủ, số dòng, số câu luyện và độ phủ skill của từng file nằm ở **[SUMMARY.md](SUMMARY.md)**.

## 🗂️ Cấu trúc

| Thư mục / file | Nội dung | Trọng số |
|---|---|---|
| [D1-thiet-ke-kien-truc/](D1-thiet-ke-kien-truc/00-tong-quan-domain.md) | Architecture Design and Implementation Built for the Cloud: cloud-native, AI/ML, hybrid, mạng, dữ liệu | 25% |
| [D2-bao-mat-governance/](D2-bao-mat-governance/00-tong-quan-domain.md) | Security, Compliance, and Governance: identity, mã hoá, đa tài khoản, tuân thủ, AI có trách nhiệm | 25% |
| [D3-toi-uu-chi-phi/](D3-toi-uu-chi-phi/00-tong-quan-domain.md) | Cost-Optimized Architecture Design: mô hình giá, chi phí truyền dữ liệu, phân bổ chi phí, chi phí lưu trữ | 15% |
| [D4-resilience-migration/](D4-resilience-migration/00-tong-quan-domain.md) | Resilience, Migration, and Business Continuity: migration, DR, business continuity | 15% |
| [D5-van-hanh-tu-dong-hoa/](D5-van-hanh-tu-dong-hoa/00-tong-quan-domain.md) | Operational Excellence and Automation: IaC, CI/CD và DevSecOps, observability, tự động hoá vận hành | 20% |
| [X-tong-hop/](X-tong-hop/) | X1 cây quyết định · X2 từ khoá đề · X3 so sánh dịch vụ · X4 bẫy · X5 số liệu và giới hạn · X6 điểm mới C03 · X7 thuật ngữ · X8 chiến lược làm bài | — |
| [tra-cuu/](tra-cuu/README.md) | Tra cứu nhanh từng dịch vụ: bảng A–Z, khi nào dùng, giới hạn, bẫy, link sang phần đọc sâu; kèm bảng kiến thức SAA cũ cần sửa | — |
| [practice-exams/](practice-exams/) | Đề thi thử 75 câu, chia theo trọng số C03, tự viết, có giải thích tiếng Việt: [mock-01](practice-exams/mock-01-exam.md) · [mock-02](practice-exams/mock-02-exam.md) · [mock-03](practice-exams/mock-03-exam.md). Độ phủ theo skill: [do-phu-skill.md](practice-exams/do-phu-skill.md) | — |

### App luyện thi

`trainer/` là app chạy trên máy, nạp sẵn 225 câu của ba đề thi thử: `cd trainer && ./start.sh`, rồi mở http://localhost:3013 (cần Node ≥ 22.18). Sau khi sửa hoặc thêm đề, chạy `npm run import`. Chi tiết: [trainer/README.md](trainer/README.md).

### Khuôn mỗi file task

```
Bảng skill (mã x.y.z, nguyên văn exam guide, đánh dấu skill mới ở C03) → Bức tranh tổng quan
PHẦN I  — Kiến thức: mỗi skill có ít nhất một mục (cơ chế, giới hạn, mẫu kiến trúc, so sánh)
PHẦN II — Ôn thi: cây quyết định · từ khoá → đáp án · bẫy · tình huống mẫu · câu tự luyện (tiếng Anh) + giải thích · checklist · tham khảo
```

## 📖 Cách học hiệu quả

- **Đọc theo skill, không theo dịch vụ.** Đề SAP hỏi "chọn kiến trúc nào cho ràng buộc X, Y, Z". Bảng skill ở đầu mỗi file cho biết bạn đang học để trả lời loại câu nào.
- **Làm câu tự luyện trước khi mở đáp án.** Đáp án nằm trong khối `<details>`. Câu sai nào thì quay lại mục tương ứng trong PHẦN I.
- **Câu dài.** Đọc qualifier ("LEAST operational overhead", "MOST cost-effective"…) trước, rồi gạch các ràng buộc. Xem [X8](X-tong-hop/X8-chien-luoc-lam-bai.md).
- **Ngân hàng câu C02 bạn đã có** (NxSkillUp 616 câu, chỉ lưu cục bộ và không có trong repo công khai này vì có bản quyền) vẫn dùng tốt cho phần lõi. Cách gắn nhãn sang domain C03 ở [00-tong-quan §8](00-tong-quan-sap-c03.md).
- **AWS thay đổi liên tục.** Ví dụ: timeout của Lambda on-demand tăng từ 15 lên 30 phút vào 11/2026, sau khi exam guide được viết. Mục "số liệu thay đổi gần đây" ở [X5](X-tong-hop/X5-so-lieu-gioi-han.md) và [X6](X-tong-hop/X6-diem-moi-c03.md) hướng dẫn cách suy luận khi đề và docs mới nhất có thể lệch nhau.

## 🔍 Nguồn và độ tin cậy

- **Khung:** exam guide SAP-C03 chính thức (docs.aws.amazon.com, truy xuất 22/12/2026). Bản gốc và bản JSON nằm trong `raw/exam-guide/`.
- **Nội dung:** viết mới bằng tiếng Việt, dữ kiện kiểm chứng bằng tài liệu AWS. Mỗi domain đã qua một lượt soát độc lập; nhật ký sửa nằm trong [.orchestration/status.md](.orchestration/status.md).
- **Phỏng theo có ghi nguồn:** một phần nội dung phỏng theo nguồn CC BY 4.0 (adavoudi/aws-sap, savemycert), được ghi trong mục Tham khảo của từng file.
- **Không sao chép:** không chép từ repo không có giấy phép, cũng không chép từ ngân hàng câu đã crawl. Script `.orchestration/audit.mjs` kiểm tra điều này bằng cách so trùng cụm 12 từ.
- **Chỗ chưa chắc:** các dữ kiện chưa xác minh được đều đánh dấu *"(kiểm lại: …)"* ngay trong bài.

## 🛠️ Bảo trì

- Kiểm tra độ phủ, link gãy và đoạn chép: `node .orchestration/audit.mjs`
- Quy ước viết: [STYLE.md](STYLE.md) · Kế hoạch và phân công: [PLAN.md](PLAN.md)
- Ghép đề thi thử từ `practice-exams/_parts/`: `node .orchestration/merge-mocks.mjs` · Độ phủ skill của đề: `node .orchestration/coverage.mjs` · Sinh lại mục lục: `node .orchestration/summary.mjs`
- Trạng thái bàn giao: [HANDOFF.md](HANDOFF.md)

---
*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
