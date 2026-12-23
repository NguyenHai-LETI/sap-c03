# 🧭 X8 — Chiến lược làm bài SAP-C03

> Cách đọc, phân tích và loại phương án cho câu hỏi kiểu Professional: tình huống dài, bốn đến năm phương án dài ngang nhau, đều "nghe có vẻ đúng". Kèm phân bổ thời gian cho 180 phút/75 câu và bốn câu luyện nguyên bản có hướng dẫn từng bước.
> Quay về [Tổng quan](../00-tong-quan-sap-c03.md) · Phần mới C03: [X6](X6-diem-moi-c03.md) · Bẫy: [X4](X4-bay-thuong-gap.md) · Từ khoá: [X2](X2-tu-khoa-de-thi.md)

## 📋 Mục lục

1. [Giải phẫu một câu SAP dài](#1-giải-phẫu-một-câu-sap-dài)
2. [Thứ tự đọc: bốn bước](#2-thứ-tự-đọc-bốn-bước)
3. [Qualifier quyết định ưu tiên gì](#3-qualifier-quyết-định-ưu-tiên-gì)
4. [Kỹ thuật loại phương án](#4-kỹ-thuật-loại-phương-án)
5. [Câu multiple response](#5-câu-multiple-response)
6. [Phân bổ thời gian cho 180 phút, 75 câu](#6-phân-bổ-thời-gian-cho-180-phút-75-câu)
7. [Khi giả định C02 và tính năng mới xung đột](#7-khi-giả-định-c02-và-tính-năng-mới-xung-đột)
8. [Giữ sức tập trung trong 3 giờ](#8-giữ-sức-tập-trung-trong-3-giờ)
9. [Bốn câu luyện có hướng dẫn từng bước](#9-bốn-câu-luyện-có-hướng-dẫn-từng-bước)
10. [✅ Checklist chiến lược](#10--checklist-chiến-lược)
11. [🔗 Tham khảo](#-tham-khảo)

---

# 1. Giải phẫu một câu SAP dài

Gần như mọi câu SAP có cùng ba tầng. Nhận ra tầng giúp bạn đọc nhanh hơn vì biết đoạn nào chứa thông tin quyết định.

| Tầng | Vị trí | Nội dung | Bạn làm gì |
|---|---|---|---|
| Bối cảnh (context) | 1–2 câu đầu | Công ty làm gì, đang chạy gì, ở đâu (on-premises, một account, 200 account) | Đọc lướt, chỉ lấy "hiện trạng" |
| Ràng buộc (constraints) | Giữa | Con số, quy định, hạn chế kỹ thuật, điều **không được** thay đổi | Đọc kỹ, gạch chân |
| Câu hỏi và qualifier | Câu cuối | "Which solution will … ?" cộng cụm so sánh ("with the LEAST operational overhead") | Đọc **đầu tiên** |

## 1.1 Hai loại ràng buộc

| Loại | Dấu hiệu | Vai trò khi loại phương án |
|---|---|---|
| **Ràng buộc cứng (hard)** | "must", "cannot", "already uses", "regulation requires", con số RTO/RPO, "within 30 days", "no changes to application code", "data must remain in Region X" | Phương án vi phạm bị **loại ngay** |
| **Ràng buộc mềm / qualifier** | "LEAST operational overhead", "MOST cost-effective", "MOST secure" | Dùng để **chọn** giữa các phương án còn lại đều thoả ràng buộc cứng |

Sai lầm kinh điển: chọn phương án rẻ nhất/ít vận hành nhất nhưng vi phạm một ràng buộc cứng nằm ở giữa câu.

## 1.2 Những "tín hiệu" nên gạch chân

| Tín hiệu trong đề | Thường kéo theo |
|---|---|
| Con số: RTO/RPO, TB dữ liệu, Gbps, số account, số Region, số người dùng | Chọn chiến lược DR, phương thức truyền dữ liệu, mô hình scale |
| "Existing", "already", "on-premises", "third-party" | Ràng buộc tích hợp: không bỏ ngay thứ đang có |
| "Regulated", "PCI", "HIPAA", "sovereignty", "must not leave" | Region, mã hoá, kiểm toán, SCP/RCP |
| "Multiple accounts", "organization" | Organizations, RAM, cross-account role, StackSets |
| "Unpredictable", "spiky", "intermittent" | Serverless, on-demand, scale về 0, tránh commit trước |
| "Steady", "24/7", "predictable" | Savings Plans/Reserved, provisioned capacity |
| "Near real time", "streaming" | Kinesis, MSK, không phải batch |
| "Minimal changes to the application" | Rehost/replatform tương thích, không refactor |
| "Without managing servers/infrastructure" | Managed/serverless |

---

# 2. Thứ tự đọc: bốn bước

**Bước 1. Đọc câu cuối trước (10 giây).** Xác định: câu hỏi hỏi gì (chọn kiến trúc? sửa vấn đề? bước tiếp theo?), qualifier là gì, cần chọn một hay nhiều đáp án. Lúc này bạn chưa cần hiểu tình huống.

**Bước 2. Đọc tình huống, gạch chân ràng buộc cứng (30–45 giây).** Viết tắt ra giấy nháp (nếu có) dạng: `DX 1Gbps | 6TB | <20min cutover | no code change | ~300 servers`. Bỏ qua chi tiết "trang trí" (tên công ty, ngành nghề) trừ khi nó gợi quy định.

**Bước 3. Dự đoán đáp án trước khi đọc phương án (10 giây).** Tự nghĩ: "với các ràng buộc này, mình sẽ dùng gì?" (ví dụ "Roles Anywhere", "DMS + CDC"). Dự đoán giúp bạn không bị phương án nhiễu dẫn dắt.

**Bước 4. Đọc từng phương án, đối chiếu từng ràng buộc cứng (45–60 giây).** Loại phương án vi phạm; so sánh phần còn lại bằng qualifier. Nếu còn hai phương án, quay lại "kỹ thuật loại" (§4).

Mẫu giấy nháp cho mỗi câu:

```
Q# | qualifier: ______ | số cần chọn: __
hard: ____ ; ____ ; ____
dự đoán: ____
loại: A(vì…) B(vì…) → còn: __ __ → chọn: __   flag? Y/N
```

> Nếu thi trực tuyến có bảng trắng ảo hoặc giấy nháp được cho phép, dùng nó; nếu không, vẫn luyện kỹ thuật này trong đầu.

---

# 3. Qualifier quyết định ưu tiên gì

Qualifier **không thay thế** ràng buộc cứng; nó phân xử giữa các phương án đều đạt.

| Qualifier | Ưu tiên | Hướng "nghĩ ngay tới" | Cảnh giác |
|---|---|---|---|
| **LEAST operational overhead** | Ít thứ phải vận hành, vá, scale, theo dõi | Dịch vụ managed/serverless, tính năng gốc (native), tích hợp sẵn; ít thành phần | Phương án có "tự viết Lambda để đồng bộ", "chạy trên EC2 tự cài", cron, script |
| **MOST cost-effective** / lowest cost | Rẻ nhất **trong khi vẫn thoả yêu cầu** | Pricing model đúng (Spot cho chịu lỗi, Savings Plans cho nền ổn định), tiering/lifecycle, tránh data transfer thừa (NAT, inter-AZ, inter-Region), scale về 0 | Phương án rẻ nhưng không đạt RTO/RPO hay bảo mật; phương án "rẻ" mà chuyển dữ liệu qua nhiều Region |
| **MOST secure** | Phòng ngừa (preventive), least privilege, không credential dài hạn, mã hoá, cách ly, defense in depth | SCP/RCP, key policy, VPC endpoint policy, Roles Anywhere, Private CA | Phương án **phát hiện** (detective) khi đề đòi phòng ngừa; quyền quá rộng; "công khai rồi lọc" |
| **Minimal downtime** / near-zero downtime | Sao chép liên tục và chuyển đổi nhanh | CDC (DMS), blue/green, canary, Route 53 weighted, replication liên tục | Phương án "dừng hệ thống, sao chép, chạy lại" |
| **Fewest changes** / minimal application changes | Giữ nguyên giao diện, giao thức, code | Rehost, engine tương thích, đổi endpoint, Transform MGN | Phương án refactor/viết lại, đổi API |
| **Highest availability** / most resilient | Không có điểm lỗi đơn, chịu mất AZ/Region | Multi-AZ, multi-Region active-active/warm standby, health check | Đừng nhảy sang multi-Region nếu đề chỉ đòi chịu mất AZ (over-engineering) |
| **Lowest latency** | Gần người dùng/dữ liệu, bỏ hop thừa | CloudFront, Global Accelerator, Local Zones, cache | Cache cho dữ liệu cần nhất quán cao; edge cho phần không cacheable |
| **Most scalable** | Tự co giãn theo tải, không giới hạn cứng | Serverless, DynamoDB on-demand, SQS đệm, Kinesis | Thành phần có giới hạn cố định (một instance, một shard không resharding) |
| **Least development effort** | Dùng tính năng có sẵn, ít code | Dịch vụ tích hợp, console/config, managed connector | Tự dựng pipeline thay vì dùng connector |
| **Meet RTO/RPO of X** | So số với chiến lược DR | Bảng RTO/RPO ↔ backup/restore, pilot light, warm standby, active-active | Chọn chiến lược mạnh hơn mức cần (tốn tiền) hay yếu hơn (không đạt) |
| **Quickest to implement** / **least time** | Phương án gần như cấu hình, không viết kiến trúc mới | Tính năng native, quản lý tập trung (Organizations, Control Tower) | Phương án đòi hỏi di dời, viết lại |

## 3.1 Khi hai qualifier đi cùng

Ví dụ "MOST secure **and** LEAST operational overhead": trước hết loại phương án không an toàn, rồi trong phần còn lại chọn ít vận hành nhất. Thứ tự ưu tiên thường là ràng buộc cứng, rồi tới qualifier đầu tiên, rồi tới qualifier thứ hai.

## 3.2 Hai qualifier hay bị đọc lướt

- **"for the next X months"** hoặc "temporary" thường báo hiệu không nên đầu tư giải pháp lâu dài/đắt.
- **"without affecting existing …"** thường loại phương án sửa đổi cấu hình hiện hữu.

---

# 4. Kỹ thuật loại phương án

## 4.1 So sánh chéo các phương án ("diff")

Với phương án dài, đừng đọc từng cái như văn bản độc lập. Viết nhanh bảng khác biệt:

| | A | B | C | D |
|---|---|---|---|---|
| Dịch vụ chính | DMS + Schema Conversion | Data Pump + DataSync | DMS không chuyển đổi schema | DMS full load |
| Cơ chế đồng bộ liên tục? | Có (CDC) | Không | Có | Không |
| Chuyển đổi code (PL/SQL)? | Có | Không | Không | Không |

Khi các phương án chia sẻ 70% nội dung, **30% khác biệt chính là câu hỏi thật**. Ví dụ bốn phương án đều nói "dùng DMS" nhưng khác nhau ở chỗ có CDC hay không. Khi đó câu đang hỏi về "minimal downtime".

## 4.2 Tìm điểm bất khả thi kỹ thuật

Mỗi câu thường có 1–2 phương án **không thể hoạt động** vì một sự thật kỹ thuật. Một số sự thật hay dùng để loại:

| Sự thật | Phương án bị loại |
|---|---|
| SCP **không cấp quyền**, chỉ giới hạn; không áp lên management account | Phương án "dùng SCP để cho phép X" hoặc "SCP bảo vệ management account" |
| VPC peering **không bắc cầu** (non-transitive) | Phương án đi qua VPC thứ ba để tới VPC thứ tư bằng peering |
| Security group chỉ có luật **allow**; NACL **stateless** | "Dùng security group để chặn IP X" |
| Gateway endpoint của S3 không dùng được từ on-premises qua Direct Connect (cần interface endpoint) | Phương án gateway endpoint cho truy cập từ on-premises |
| Direct Connect **không mã hoá** mặc định | "DX đủ để mã hoá in transit" (cần VPN trên DX, MACsec nếu phù hợp, hoặc TLS ứng dụng) |
| EBS volume mặc định gắn trong **một AZ** | "Gắn volume sang instance ở AZ khác" |
| Kinesis Data Streams chỉ bảo đảm thứ tự **trong một shard** | "Bảo đảm thứ tự toàn cục qua nhiều shard" |
| RDS Multi-AZ (instance deployment) standby **không đọc được** | "Chuyển tải đọc sang standby" (trừ Multi-AZ DB cluster) |
| Aurora Global Database: Region phụ **chỉ đọc** | "Ghi vào cả hai Region" (khác DynamoDB global tables, nhiều Region cùng ghi) |
| DMS không chuyển đổi **schema và code object** khi khác engine | "Chỉ dùng DMS, tự động chuyển PL/SQL" |
| Khoá KMS thuộc **một Region** (trừ multi-Region key) | "Dùng một khoá duy nhất ở mọi Region" |

Bạn không cần thuộc cả bảng; hãy bổ sung bảng của riêng mình từ lỗi khi luyện (xem [X4](X4-bay-thuong-gap.md), [X5](X5-so-lieu-gioi-han.md)).

## 4.3 Thiên hướng "AWS-managed hơn tự quản", và khi nào nó sai

Đề AWS thiên về giải pháp **managed, native, ít code**. Quy tắc tay:

- Có tính năng native làm đúng việc (AWS Backup, Config rules, Control Tower, Lake Formation) thì phương án "tự viết Lambda + cron + script" gần như luôn kém.
- Phương án có **nhiều thành phần hơn mức cần** để làm cùng việc thường là nhiễu.

Ngoại lệ, khi tự quản mới đúng:

| Tình huống | Vì sao tự quản/tuỳ biến thắng |
|---|---|
| Đề yêu cầu phần mềm, OS hoặc giao thức mà dịch vụ managed không hỗ trợ | Ràng buộc cứng |
| Yêu cầu giấy phép (BYOL) hoặc kiểm soát cấp thấp, truy cập OS | Managed không cho |
| Dữ liệu phải ở tại chỗ và độ trễ thấp | Outposts/Local Zones/Anywhere thay vì region |
| Cần HSM dành riêng, khoá do khách hàng nắm hoàn toàn | CloudHSM thay vì KMS thuần |

## 4.4 Cảnh giác over-engineering

Dấu hiệu một phương án "nặng quá":

- Thêm dịch vụ **không liên quan đến ràng buộc** nào trong đề (ví dụ dùng cả Kinesis, Lambda, DynamoDB để làm việc mà S3 event notification đã làm).
- **Multi-Region/active-active** khi đề chỉ yêu cầu chịu mất một AZ hoặc RTO vài giờ.
- Tự quản cụm (ví dụ cài Kafka trên EC2) khi đề không đòi.
- Giải pháp tốn tiền hơn khi qualifier là cost, hoặc phức tạp hơn khi qualifier là operational overhead.

Dấu hiệu ngược lại, "nhẹ quá": phương án bỏ sót một ràng buộc cứng (RPO bằng 0 nhưng dùng backup hằng ngày).

## 4.5 Các mẹo nhỏ khác

- **Từ tuyệt đối** ("always", "all", "never") trong phương án hay báo hiệu sai; nhưng trong đề AWS, chúng không phải luật tuyệt đối.
- **Phương án có hai nửa**: nửa đầu đúng, nửa sau sai. Phải đọc hết câu; một nửa sai là loại cả phương án.
- **Đáp án "dài và chi tiết nhất"** không đảm bảo đúng. Ở SAP các phương án thường dài ngang nhau; đừng chọn theo độ dài.
- **Đúng nhưng không giải quyết câu hỏi**: một phương án có thể đúng về kỹ thuật nhưng giải quyết vấn đề khác với vấn đề đề hỏi. Quay lại câu cuối để đối chiếu.
- **Câu "what should the architect do NEXT / FIRST"**: chọn bước nằm đúng thứ tự trong quy trình (chẩn đoán trước khi sửa, bật log trước khi điều tra).

---

# 5. Câu multiple response

Quy tắc chấm: phải chọn **đủ và đúng** tất cả đáp án mới có điểm; không có điểm từng phần theo exam guide. Không có phạt khi đoán.

## 5.1 Quy trình

1. **Đếm số cần chọn** ("Choose TWO/THREE") ngay từ câu cuối.
2. **Đánh giá từng phương án độc lập đúng/sai** với ràng buộc (đừng so các phương án với nhau như câu một đáp án).
3. **Tìm cặp bổ sung nhau.** Nhiều câu "Choose TWO" thực chất là hai nửa của một giải pháp (ví dụ một phương án phòng ngừa ở tầng tổ chức, một phương án phòng ngừa ở tầng mạng; hoặc "dùng batch cho phần offline" và "dùng cache cho phần online").
4. **Kiểm tra mâu thuẫn:** hai đáp án loại trừ nhau thì không thể cùng đúng; đáp án đúng đi cùng nhau phải **hoà hợp**.
5. **Kiểm tra toàn bộ**: hai đáp án chọn có cùng thoả mọi ràng buộc, và các phần việc đề yêu cầu có được phủ hết không.

## 5.2 Mẹo

- Nếu chắc chắn một đáp án, dùng nó làm điểm tựa: phương án còn lại phải **bổ sung** chứ không trùng lặp.
- Nếu đề yêu cầu hai việc khác nhau (ví dụ "ngăn truy cập từ ngoài tổ chức **và** ngăn dữ liệu rời VPC"), thường mỗi việc một đáp án.
- Không có đáp án nào "đúng một nửa": nếu một phương án chỉ làm đúng một phần việc nhưng còn phương án khác làm đủ, phương án kia mới là đáp án.
- Khi hết cách: chọn theo xác suất. Vì không có phạt, **luôn chọn đủ số lượng**.

---

# 6. Phân bổ thời gian cho 180 phút, 75 câu

## 6.1 Con số cơ bản

- 180 phút / 75 câu = **2,4 phút/câu** trung bình.
- Có 10 câu không tính điểm nhưng không biết là câu nào, nên coi mọi câu là tính điểm.
- Mục tiêu: **lượt 1 hết trong ≤ 145 phút**, dành **≥ 35 phút** cho lượt 2 (câu đã flag và rà soát).

## 6.2 Phân loại câu lúc đọc

| Loại | Nhận biết | Thời gian |
|---|---|---|
| Nhanh | Nhận ra mẫu quen sau khi đọc câu cuối + ràng buộc | 60–90 giây |
| Bình thường | Cần so sánh 2 phương án | 2–2,5 phút |
| Nặng | Tình huống dài, 2 phương án gần giống, hoặc multiple response khó | Tối đa **3,5 phút**, sau đó chọn đáp án tốt nhất, **flag**, đi tiếp |

Nguyên tắc: **đừng bao giờ để một câu ăn quá 4 phút ở lượt 1.** Một câu nặng tốn 6 phút bằng ba câu nhanh.

## 6.3 Mốc kiểm tra tiến độ (lượt 1)

| Thời điểm | Nên ở khoảng câu | Nếu chậm hơn |
|---|---|---|
| 30 phút | 15 | Rút ngắn bước 2, dựa vào dự đoán trước phương án |
| 60 phút | 31 | Flag sớm hơn, giới hạn 3 phút |
| 90 phút | 47 | Cho phép 2 câu nặng trong 5 câu tiếp theo chọn nhanh |
| 120 phút | 62 | Dùng tối đa 2 phút/câu; câu khó chọn ngay và flag |
| 145 phút | 75 | Hết lượt 1; còn ~35 phút |

## 6.4 Hai lượt (two-pass)

**Lượt 1:** đọc theo bốn bước, **luôn chọn một đáp án** cho mọi câu (kể cả câu bạn flag), rồi đi tiếp. Việc này loại rủi ro hết giờ khi còn câu trống (câu trống tính là sai, đoán không phạt).

**Lượt 2:** thứ tự ưu tiên:

1. Câu flag mà bạn đã loại được còn 2 phương án (cơ hội nâng xác suất cao nhất).
2. Câu flag multiple response.
3. Câu flag không biết gì (nếu còn thời gian, chọn theo [X8 §4](#4-kỹ-thuật-loại-phương-án)).
4. Chỉ **đổi** đáp án khi có lý do cụ thể (phát hiện ràng buộc bỏ sót, nhớ ra sự thật kỹ thuật). Không đổi chỉ vì "cảm giác".

Đây là quy tắc thực hành của người viết tài liệu, không phải số liệu của AWS: đổi vì **nhớ ra lý do cụ thể** thì đáng, đổi vì lo lắng thì thường không.

## 6.5 Khi hết thời gian

Còn 5 phút: kiểm tra **không còn câu chưa chọn**. Điền đáp án ngẫu nhiên cho câu trống (cùng một chữ cái cho tất cả câu trống cũng được; không có phạt).

---

# 7. Khi giả định C02 và tính năng mới xung đột

Bạn đang ôn bằng ngân hàng C02 và tài liệu AWS hiện hành; đề thật ở đâu đó giữa hai thứ. Chi tiết các thay đổi đã kiểm chứng ở [X6 §6](X6-diem-moi-c03.md#6-thay-đổi-dịch-vụ-aws-sau-khi-exam-guide-c03-được-viết).

## 7.1 Bốn loại xung đột

| Loại | Ví dụ | Cách xử lý |
|---|---|---|
| Con số/giới hạn đã đổi | Lambda timeout 15 → 30 phút (on-demand event functions, 2026-11) | Xem 7.2 |
| Tên/phạm vi đã đổi | "Application Migration Service" → "Transform MGN"; "Security Hub" → "Security Hub CSPM" | Coi là cùng dịch vụ; đọc kỹ thân đề |
| Dịch vụ đã rời phạm vi | WorkSpaces, Rekognition, Service Catalog, Batch… | Chỉ nhận diện; thường là nhiễu |
| Tính năng mới không có trong ngân hàng C02 | Bedrock, AgentCore, VPC Lattice, Roles Anywhere | Học từ file task; câu C02 sẽ không giúp |

## 7.2 Cách suy luận với con số có thể đã đổi

Ví dụ tình huống (minh hoạ, không phải câu luyện): một tác vụ xử lý ảnh mất khoảng 20 phút/lần, cần "serverless, ít vận hành".

- **Thế giới C02 (15 phút):** Lambda không đủ; đáp án thường là Fargate task hoặc Step Functions chia nhỏ công việc.
- **Thế giới mới (30 phút):** Lambda có thể đủ.

Cách làm:

1. Đọc xem đề **có tự nêu giới hạn** không. Nếu có ("the processing takes up to 40 minutes"), con số đó vượt mọi trần, nên Lambda thuần vẫn loại ở cả hai thế giới.
2. Nhìn các phương án: có phương án đúng ở **cả hai** thế giới không (Fargate/Step Functions)? Nếu có, chọn nó là an toàn nhất, trừ khi qualifier ép chọn phương án đơn giản hơn.
3. Nếu Lambda 30 phút là **cách duy nhất** để thoả "ít vận hành nhất" và cũng là phương án ngắn nhất, đây là câu bạn nên flag và đưa vào lượt 2: xem lại xem đề có chỗ nào ngầm báo "tác vụ dài hơn nữa".
4. Đừng loại thẳng một phương án vì "Lambda tối đa 15 phút" nếu bản thân phương án là phương án hợp lý nhất theo qualifier. Ngược lại, đừng chọn Lambda chỉ vì biết giới hạn mới nếu phương án khác thoả đề rõ ràng hơn.

## 7.3 Nguyên tắc chung

- **Ràng buộc trong đề thắng ký ức của bạn.** Đề nói gì thì tin vậy.
- **Chọn phương án chắc chắn đúng ở nhiều phiên bản kiến thức** nếu có.
- **Tính năng mới thường được "dạy" trong đề:** đề SAP thường mô tả đủ để suy luận; nếu một phương án nhắc một tính năng bạn không nhận ra, đừng vội loại: đọc xem nó có phù hợp ràng buộc không.
- **Nguyên tắc thiết kế (Well-Architected) ổn định hơn số liệu.** Khi bối rối về số liệu, quay lại nguyên tắc: managed, bảo mật theo lớp, chịu lỗi, đo lường.

---

# 8. Giữ sức tập trung trong 3 giờ

| Vấn đề | Biện pháp |
|---|---|
| Mệt mắt do đọc đoạn dài | Sau mỗi ~20 câu, rời mắt khỏi màn hình 20 giây, nhìn xa |
| Dồn năng lượng đầu giờ | Giữ nhịp đều ~2 phút/câu; đừng dùng hết sức cho 20 câu đầu |
| Mất tập trung ở giữa | Mốc kiểm tra §6.3 làm "điểm neo"; uống nước, hít thở sâu 3 lần mỗi ~45 phút |
| Căng thẳng khi gặp câu lạ | Nhớ rằng có 10 câu không tính điểm; flag, chọn tốt nhất, đi tiếp |
| "Spiral" sau câu khó | Sau mỗi câu, **bỏ hẳn** câu đó khỏi đầu; câu kế tiếp là bắt đầu mới |
| Lỗi đọc sót qualifier khi mệt | Luôn đọc câu cuối trước (bước 1); đọc lại qualifier trước khi bấm chọn |
| Lo lắng về điểm | Compensatory scoring: bạn không cần đúng hết từng domain; mục tiêu là tổng đạt 750 |
| Ngồi lâu | Duỗi vai/cổ tại chỗ mỗi 30–40 phút (nếu quy định cho phép) |

Luyện tập: ít nhất một lần làm **đề 75 câu liền mạch 180 phút** trước ngày thi, cùng giờ với giờ thi thật, để biết mình mệt ở khoảng nào và điều chỉnh nhịp.

---

# 9. Bốn câu luyện có hướng dẫn từng bước

Bốn câu dưới đây **tự viết nguyên bản**, mô phỏng độ dài đề SAP. Hãy tự làm theo bốn bước ở §2 (bấm giờ 3 phút mỗi câu) trước khi mở lời giải.

---

### Câu 1 (qualifier: LEAST operational overhead)

A company runs a fleet of 300 on-premises Linux servers that upload nightly backup archives to an Amazon S3 bucket in a single AWS account. Each server currently uses an IAM user whose long-term access key is stored in a configuration file. A security audit requires the company to remove all long-term AWS credentials from the servers within 60 days. The company already operates an internal public key infrastructure (PKI) that issues an X.509 certificate to every server. The servers cannot be migrated to AWS, and the upload application uses the AWS SDK. Which solution will meet these requirements with the LEAST operational overhead?

- **A.** Create an IAM role with the required S3 permissions. Configure IAM Roles Anywhere with a trust anchor that references the company's internal certificate authority, and create a profile for the role. Configure the AWS SDK on each server to obtain temporary credentials by using the credential helper and the server's existing certificate.
- **B.** Create an Amazon Cognito identity pool that allows unauthenticated identities. Configure the servers to request temporary credentials from the identity pool for an IAM role that grants S3 access.
- **C.** Register the servers as managed nodes by using AWS Systems Manager hybrid activations. Update the upload application to read the credentials that Systems Manager provides to the SSM Agent.
- **D.** Keep the IAM user. Deploy an AWS Lambda function that an Amazon EventBridge schedule invokes every 24 hours to rotate the access key and push the new key to each server over SSH.

<details><summary>Lời giải từng bước</summary>

**Bước 1: câu cuối.** "LEAST operational overhead", chọn một đáp án. Đây là câu "ít vận hành nhất" nhưng vẫn phải thoả ràng buộc cứng.

**Bước 2: ràng buộc cứng.** (1) Loại bỏ **mọi credential dài hạn** trên server. (2) Server **ở lại on-premises**. (3) Đã có **PKI nội bộ cấp chứng chỉ X.509 cho từng server**. (4) Ứng dụng dùng **AWS SDK** (nghĩa là có thể dùng credential provider chuẩn). Ghi nháp: `no long-term creds | on-prem | X.509 sẵn | SDK`.

**Bước 3: dự đoán.** Máy ngoài AWS + chứng chỉ X.509 + muốn credential tạm = **IAM Roles Anywhere** (skill 2.1.5, xem [2.1 §5](../D2-bao-mat-governance/2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere)).

**Bước 4: loại.**

- **D loại:** xoay vòng 24 giờ vẫn là **credential dài hạn** (IAM user key), vi phạm yêu cầu kiểm toán; lại thêm Lambda, lịch, SSH tới 300 máy, đây là phương án nhiều vận hành nhất.
- **B loại:** identity pool cho phép **unauthenticated identities** nghĩa là bất kỳ ai gọi được pool đều nhận credential, đây là giảm bảo mật. Hơn nữa cơ chế này không tận dụng chứng chỉ X.509 hiện có.
- **C loại:** hybrid activation cung cấp credential cho **SSM Agent** (vai trò Systems Manager) nhằm quản lý node, không phải cơ chế được thiết kế để ứng dụng khác lấy credential dùng cho S3. Việc "đọc credential của SSM Agent" là hack thiếu hỗ trợ.
- **A đúng:** Roles Anywhere dùng **trust anchor** (CA nội bộ hoặc Private CA) và **profile** để đổi chứng chỉ thành credential tạm qua credential helper, tích hợp trực tiếp với SDK. Công việc: cấu hình một lần ở phía AWS cộng với cấu hình provider trên mỗi server (có thể tự động hoá bằng công cụ quản lý cấu hình sẵn có). Chứng chỉ do PKI hiện có sẵn quản lý vòng đời.

**Bài học:** "no long-term credentials + máy ngoài AWS" = workload identity. Phương án **tuy ít bước nhưng vi phạm ràng buộc cứng** (D, B) bị loại trước khi dùng qualifier.
</details>

---

### Câu 2 (qualifier: MOST cost-effective, Choose TWO)

A company runs a document-processing application on Amazon Bedrock. Every night, a batch job summarizes approximately 2 million archived documents, and the results are needed by 8 AM, so there is no latency requirement during the night. Separately, a customer-facing assistant receives many requests that each begin with the same 6,000-token policy document followed by a short user question. Monthly Bedrock cost has increased sharply. The company wants to reduce cost without changing the foundation model and without reducing output quality. Both workloads use a model that supports all of the features listed in the answer choices. Which combination of actions will reduce cost MOST cost-effectively? (Choose TWO.)

- **A.** Run the nightly summarization job by using Amazon Bedrock batch inference instead of on-demand invocations.
- **B.** Purchase Provisioned Throughput for the model and route both the nightly job and the assistant through it.
- **C.** Enable prompt caching for the assistant so that the repeated policy-document prefix is cached across requests.
- **D.** Fine-tune a smaller custom model on the archived documents and replace the foundation model for both workloads.
- **E.** Configure a cross-Region inference profile for the assistant so that Amazon Bedrock routes each request to the Region with the lowest token price.

<details><summary>Lời giải từng bước</summary>

**Bước 1: câu cuối.** "MOST cost-effective", **Choose TWO**, nên tìm hai hành động bổ sung nhau.

**Bước 2: ràng buộc cứng.** (1) **Không đổi foundation model**, **không giảm chất lượng**. (2) Hai workload khác tính chất: **nightly batch không cần độ trễ**; **assistant có tiền tố 6.000 token lặp lại**. (3) Cả hai model hỗ trợ các tính năng trong phương án (đề đã loại rủi ro "model không hỗ trợ").

**Bước 3: dự đoán.** Workload không cần độ trễ = chế độ **batch** (rẻ hơn on-demand); tiền tố lặp = **prompt caching**. Đây là skill 3.1.4 ([3.1 §4](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#4-tối-ưu-chi-phí-aiml-bedrock-và-sagemaker-ai)): chọn tier dịch vụ, batching, caching.

**Bước 4: loại (đánh giá từng phương án độc lập, §5).**

- **A đúng:** batch inference dành cho tác vụ không cần phản hồi tức thời; giá thấp hơn on-demand với model được hỗ trợ (kiểm tra mức giảm cụ thể trên trang giá Bedrock).
- **C đúng:** prompt caching giảm chi phí và độ trễ khi **tiền tố giống nhau** lặp lại giữa các request, đúng với policy document 6.000 token.
- **B sai:** Provisioned Throughput là cam kết theo thời gian cho công suất cố định, hợp với tải **ổn định, cao**; ở đây một phần là batch ban đêm (phần lớn thời gian nhàn rỗi) nên trả tiền cho công suất không dùng là lãng phí. Nó còn không tận dụng giá batch.
- **D sai:** vi phạm "không đổi foundation model" và "không giảm chất lượng"; fine-tune thuộc phạm vi huấn luyện mô hình, nằm ngoài phạm vi thi và tốn chi phí huấn luyện.
- **E sai:** cross-Region inference giúp tăng độ sẵn sàng/thông lượng khi tải đột biến, **không** phải cơ chế định tuyến theo giá rẻ nhất. Đây là bẫy "nghe hay nhưng sai cơ chế" (và còn ảnh hưởng data residency, xem [3.2 §5](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#5-tối-ưu-chi-phí-truyền-dữ-liệu-cho-aiml-cross-region-inference)).

**Đáp án: A và C.** Mỗi hành động nhắm đúng một workload; đây là mẫu "hai nửa bổ sung" (§5.1, bước 3).
</details>

---

### Câu 3 (qualifier: LEAST application downtime)

A retailer runs a 6 TB Oracle database on premises that supports its order-management system. The company is migrating the database to Amazon Aurora PostgreSQL. A 10 Gbps AWS Direct Connect connection to the company's VPC is already in place. The business can tolerate a cutover window of no more than 20 minutes. The database contains many PL/SQL stored procedures and uses several Oracle-specific data types. Which approach should a solutions architect recommend to migrate the database with the LEAST application downtime?

- **A.** Use AWS DMS Schema Conversion to assess and convert the schema and code objects, and create the target Aurora PostgreSQL cluster. Run an AWS DMS task that performs a full load followed by ongoing change data capture (CDC). Stop the application and cut over when replication lag reaches near zero.
- **B.** Export the database by using Oracle Data Pump, copy the dump files to Amazon S3 by using AWS DataSync, and import the files into Aurora PostgreSQL by using the native PostgreSQL restore utility.
- **C.** Create an AWS DMS task that performs a full load and ongoing replication directly to Aurora PostgreSQL. Rely on AWS DMS to convert the PL/SQL stored procedures and Oracle-specific data types automatically during replication.
- **D.** Stop the application. Use an AWS DMS full-load-only task to copy all tables over Direct Connect, run the converted procedures from a script, and restart the application against Aurora PostgreSQL.

<details><summary>Lời giải từng bước</summary>

**Bước 1: câu cuối.** "LEAST application downtime"; một đáp án.

**Bước 2: ràng buộc cứng.** (1) **Oracle → Aurora PostgreSQL** (khác engine, tức là **heterogeneous**). (2) 6 TB nhưng DX 10 Gbps có sẵn. (3) **Cutover ≤ 20 phút**, nên không thể dừng ứng dụng suốt thời gian chép. (4) **PL/SQL và kiểu dữ liệu Oracle** cần chuyển đổi.

**Bước 3: dự đoán.** Khác engine = phải **chuyển schema/code** (DMS Schema Conversion hoặc SCT) **cộng** sao chép dữ liệu **full load + CDC** để giữ đồng bộ tới lúc cutover (skill 4.1.3, xem [4.1 §3](../D4-resilience-migration/4.1-chien-luoc-migration.md)).

**Bước 4: loại.**

- **B loại (bất khả thi kỹ thuật):** file Data Pump là định dạng riêng của Oracle, không import được vào PostgreSQL bằng công cụ PostgreSQL. Ngoài ra DataSync chép file, không đồng bộ thay đổi liên tục nên downtime dài.
- **C loại (bất khả thi kỹ thuật):** DMS di chuyển **dữ liệu**; nó không tự chuyển đổi stored procedure và code object giữa hai engine khác nhau. Phần này cần schema conversion (DMS Schema Conversion hoặc SCT), thường kèm công sức chỉnh tay cho đối tượng không chuyển tự động.
- **D loại:** full-load-only đòi **dừng ứng dụng** trong suốt thời gian chép 6 TB, vượt xa 20 phút.
- **A đúng:** schema và code được chuyển đổi trước (có báo cáo đánh giá), full load chạy khi ứng dụng vẫn hoạt động, CDC bám theo thay đổi; cutover chỉ cần dừng ứng dụng, chờ lag về gần 0, chuyển endpoint, nằm trong 20 phút.

**Bài học:** khi bốn phương án đều "nhắc DMS", câu hỏi thật nằm ở **có CDC không** (downtime) và **có chuyển đổi schema không** (khác engine). Dùng bảng "diff" ở §4.1.
</details>

---

### Câu 4 (qualifier: preventive controls, Choose TWO)

A company uses AWS Organizations with 120 member accounts. Developers are permitted to manage Amazon S3 bucket policies in their own accounts. A security review found several buckets whose policies grant `s3:GetObject` to principals in AWS accounts outside the organization. The company needs a PREVENTIVE control that remains effective even if a developer writes an overly permissive bucket policy in the future. In addition, workloads that run in the company's corporate VPCs must not be able to copy data to S3 buckets that belong to accounts outside the organization. Which combination of steps will meet these requirements? (Choose TWO.)

- **A.** Attach a resource control policy (RCP) to the organization root that denies S3 actions on resources when the `aws:PrincipalOrgID` condition key does not match the organization ID, with an exception for requests made by AWS service principals.
- **B.** Attach a service control policy (SCP) to the organization root that denies `s3:PutBucketPolicy` for all principals.
- **C.** Enable S3 Block Public Access at the account level in all member accounts.
- **D.** Create S3 gateway VPC endpoints in the corporate VPCs and attach an endpoint policy that allows access only to resources where `aws:ResourceOrgID` equals the organization ID.
- **E.** Enable IAM Access Analyzer with the organization as the zone of trust, and configure Amazon EventBridge to notify the security team whenever an external access finding is created.

<details><summary>Lời giải từng bước</summary>

**Bước 1: câu cuối.** Cần **hai** bước, thiên về **phòng ngừa (preventive)**, tức là qualifier ngầm kiểu "MOST secure".

**Bước 2: ràng buộc cứng.** Hai yêu cầu tách biệt: (1) **chặn principal ngoài tổ chức truy cập dữ liệu** dù bucket policy thế nào (kể cả policy sai trong tương lai). (2) **Chặn workload trong VPC doanh nghiệp ghi dữ liệu sang bucket ngoài tổ chức** (chiều "ra").

**Bước 3: dự đoán.** Đây là hai nửa của **data perimeter** (skill 2.1.4): "chỉ danh tính của tôi truy cập tài nguyên của tôi" bằng **RCP**; "danh tính của tôi chỉ truy cập tài nguyên của tôi" tại mạng bằng **VPC endpoint policy** (xem [2.1 §4](../D2-bao-mat-governance/2.1-identity-federation.md#4-data-perimeter-và-kiểm-chứng-truy-cập-bên-ngoài)).

**Bước 4: loại (đánh giá từng phương án độc lập).**

- **A đúng:** RCP đặt **trần quyền** trên tài nguyên trong tổ chức, bất kể bucket policy. Điều kiện `aws:PrincipalOrgID` chặn principal ngoài tổ chức; ngoại lệ cho service principal của AWS để các dịch vụ AWS (ví dụ ghi log) không bị chặn. Lưu ý: RCP áp dụng cho tài nguyên của member account, không áp dụng cho management account; và RCP hỗ trợ một số dịch vụ cụ thể (S3 nằm trong đó), nên cần kiểm tra danh sách dịch vụ hỗ trợ khi thiết kế thật.
- **D đúng:** endpoint policy với `aws:ResourceOrgID` giới hạn các request đi qua endpoint chỉ tới tài nguyên thuộc tổ chức, chặn đường "copy dữ liệu ra ngoài" từ VPC.
- **B sai:** chặn `PutBucketPolicy` làm hỏng quy trình hợp lệ của developer (đề nói họ được quản lý bucket policy), **không gỡ** các policy đang có, và không giải quyết chiều "ra".
- **C sai:** Block Public Access xử lý quyền **công khai**; một principal ở account ngoài tổ chức được chỉ định cụ thể không phải "public", nên BPA không chặn nó.
- **E sai:** Access Analyzer là **phát hiện (detective)**, không phải phòng ngừa; đề đòi preventive.

**Đáp án: A và D.** Hai đáp án phủ hai yêu cầu khác nhau. Không chồng lấn (§5.2).
</details>

---

# 10. ✅ Checklist chiến lược

- [ ] Thuộc bốn bước đọc: **câu cuối → ràng buộc → dự đoán → loại phương án**.
- [ ] Biết gạch chân ràng buộc cứng; không chọn theo qualifier nếu vi phạm ràng buộc cứng.
- [ ] Biết ý nghĩa ưu tiên của từng qualifier (bảng §3).
- [ ] Biết dùng bảng "diff" khi các phương án dài và giống nhau.
- [ ] Nhận ra phương án over-engineering và phương án "bất khả thi kỹ thuật".
- [ ] Câu multiple response: đếm số cần chọn, đánh giá từng phương án độc lập, tìm cặp bổ sung.
- [ ] Nhịp thời gian: lượt 1 ≤ 145 phút; mốc 30/60/90/120 phút (§6.3); không câu nào quá 4 phút ở lượt 1.
- [ ] Luôn chọn đáp án cho mọi câu; chỉ đổi đáp án khi có lý do cụ thể.
- [ ] Đã làm ít nhất một đề 75 câu liền mạch 180 phút.
- [ ] Biết cách xử lý con số có thể đã đổi (ví dụ Lambda 15 → 30 phút): đề tự nêu ràng buộc thì tin đề.

---

## 🔗 Tham khảo

- Exam guide SAP-C03 (định dạng, câu multiple response, cách chấm điểm): https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
- AWS Well-Architected Framework: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- IAM Roles Anywhere: https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html
- Amazon Bedrock (batch inference, prompt caching, giá): https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html
- AWS DMS Schema Conversion: https://docs.aws.amazon.com/dms/latest/userguide/dms-schema-conversion.html
- Resource control policies (RCP) và data perimeter: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_rcps.html
- Thay đổi dịch vụ sau exam guide: [X6 §6](X6-diem-moi-c03.md#6-thay-đổi-dịch-vụ-aws-sau-khi-exam-guide-c03-được-viết)
- Bốn câu luyện trong tài liệu này là **câu tự viết**, không lấy từ ngân hàng câu hay nguồn không có license.

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
