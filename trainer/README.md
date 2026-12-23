# 🎓 SAP-C03 Trainer — luyện thi chạy local

Ứng dụng web chạy trên máy bạn (`127.0.0.1`) để làm các đề thi thử trong `../practice-exams/` và luyện lại câu sai. Được sao chép
từ trainer SAA-C03 rồi chỉnh cho SAP-C03: 75 câu, 180 phút, đỗ 750/1000, 5 domain (19/19/11/11/15 câu), 21 task, 115 skill.

## Chạy

Cần Node.js ≥ 22.18.

```bash
cd trainer
./start.sh          # cài thư viện lần đầu, mở http://localhost:3013  (macOS: double-click start.command; Windows: start.bat)
```

Hoặc chạy tay: `npm ci && npm run build && npm start`. Đổi cổng: `PORT=4000 npm start`.

## Đề thi → ngân hàng câu hỏi

```bash
npm run import      # practice-exams/mock-NN-{exam.md, answers.txt, giai-thich.md} → bank/packs/imported/mock-NN.md
```

- Chạy lại mỗi khi sửa đề hoặc thêm `mock-04`. **Sửa câu hỏi ở `practice-exams/`, đừng sửa file pack** (bị ghi đè). Id câu (`mock01-q05`)
  không đổi nên lịch sử làm bài vẫn khớp.
- Import dừng và không ghi gì nếu: thiếu đề / đáp án / giải thích, đáp án không nằm trong phương án, số đáp án khác `(Choose TWO/THREE.)`,
  `answers.txt` lệch tiêu đề `### Câu N — Đáp án X`, hoặc nhãn `Domain · Task · skill` thiếu / không khớp.
- Đề cương (`bank/exam-guide/SAP-C03.yaml`) sinh từ `raw/exam-guide/sap-c03-structure.json`. Không import câu hỏi nào khác trong `raw/`.
- Phương án A–D của câu đề thi **không bao giờ xáo** (lời giải gọi theo chữ cái). Thứ tự câu thì xáo được.

## Cách dùng chính

| Việc | Ở đâu |
|------|-------|
| Làm nguyên một đề (75 câu, 180′) | Tạo bài test → **Theo bộ đề** → Đề thi thử 01/02/03 |
| Đề trộn 19/19/11/11/15 từ cả 3 đề (10 câu không tính điểm) | Tạo bài test → **Thi thử SAP-C03** |
| Luyện có giải thích ngay, lọc theo domain / task | **Tùy chỉnh** hoặc **Luyện nhanh** |
| Làm lại câu sai, ôn ngắt quãng, điểm yếu | **Làm lại câu sai** · **Ôn tập ngắt quãng** · **Củng cố điểm yếu** |
| Kết quả theo domain / skill, lịch sử | Trang kết quả · **Lịch sử** · **Thống kê** |

Đồng hồ tiếp tục đúng sau khi tải lại trang. Câu nhiều đáp án phải đúng hết mới được điểm. Điểm quy đổi /1000 chỉ là phép nhân tuyến tính
(75 % = 750), AWS không công bố cách quy đổi thật. Phím: `1`–`5` chọn, `←` `→` chuyển câu, `F` cắm cờ, `U` chưa chắc.

## Dữ liệu của bạn

- Kết quả: `results/**/*.md` (một file một bài). Bài đang làm dở: `localStorage` của trình duyệt. Xoá lịch sử = xoá file trong `results/`;
  sao lưu / chuyển máy = chép thư mục `results/` (trang 🧰 Công cụ còn có xuất Anki).
- `results/` (trừ `goal.md`), hồ sơ và ghi chú của AI Coach, `.local/`, `.env` đều bị `.gitignore` chặn — không lên GitHub.

## Chạy trên Render

Web Service, Root Directory `trainer`, Build `npm ci && npm run build`, Start `npm start`. Biến môi trường:

- `TRAINER_PASSWORD` (bắt buộc, từ 12 ký tự): mật khẩu vào app. Chưa đặt thì app khoá hoàn toàn. Đổi mật khẩu = đăng xuất mọi thiết bị.
- `NODE_VERSION` = `24`. `PORT` và `RENDER` do Render tự đặt; nền tảng khác thì thêm `TRAINER_HOSTED=1`.

Trên đó chỉ luyện tập được (không AI, đồng bộ, cài đặt). Gói Free không có ổ đĩa: `results/` mất mỗi lần app ngủ, khởi động lại
hoặc deploy lại; riêng mục tiêu thi (`results/goal.md`) được commit nên luôn có sẵn — sửa ở máy, commit, push. Health check (tuỳ chọn): `/healthz`.

## Khác với trainer SAA

- **Bỏ:** ngân hàng 745 câu SAA và kết quả cũ, đề cương + từ khoá đoán skill của SAA, script `import-practice-exams`, `classify-tasks`,
  `rebalance-answers` (đổi vị trí đáp án sẽ làm sai lời giải), test golden, `PLAN.md`.
- **Tắt mặc định** (bật trong `config.yaml`): đề niêm phong (`exam.sealed_forms: 0`; cả ngân hàng chỉ 225 câu), tự đồng bộ git
  (`sync.*`; nút ⇅ chỉ commit + push `coach/` và `bank/`), tác vụ AI tự chạy. `server.lan_ai` vẫn như bản SAA (`true`): khi bật LAN,
  thiết bị có mã truy cập dùng được AI của bạn — đặt `false` nếu không muốn.
- **Chưa có nội dung:** chế độ 🎧 Nghe và câu hỏi nhanh trong Claude Code cần câu ngắn (đề thi thử toàn câu tình huống dài); chủ đề
  Compute / Storage / Analytics / API trống vì chủ đề suy ra từ task (lọc theo domain / task / dịch vụ vẫn đủ).
- AI Coach, hỏi AI, gia sư… vẫn còn, cần Claude Code đã đăng nhập.

## Lệnh cho người sửa code

```bash
npm run validate          # kiểm tra định dạng ngân hàng (--lint: soát lỗi viết câu)
npm run typecheck && npm test && npm run test:e2e
npm run test:ui           # Playwright (cần Chromium: npx playwright install chromium)
```

Định dạng câu hỏi: [bank/SCHEMA.md](bank/SCHEMA.md). Test logic chung dùng taxonomy giả 4 domain (`tests/fixtures/taxonomy.yaml`); phần
riêng của SAP-C03 ở `tests/sap.test.ts`.
