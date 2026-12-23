# 🤖 Tra cứu 10 — AI/ML

> C03 chỉ còn **Amazon Bedrock** và **Amazon SageMaker AI** trong nhóm AI/ML. Học ở [1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md), [2.5](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md), [3.1 §4.1](../D3-toi-uu-chi-phi/3.1-mo-hinh-gia.md#41-cấu-trúc-chi-phí-genai), [5.3 §5.1](../D5-van-hanh-tu-dong-hoa/5.3-observability.md#51-amazon-bedrock).

## 1. Amazon Bedrock

Gọi foundation model qua API, không quản hạ tầng. Tài liệu SAA cũ hầu như chưa có dịch vụ này, trong khi C03 hỏi nhiều.

| Cần | Đọc |
|---|---|
| Agent, công cụ | [1.2 §2.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md#22-amazon-bedrock-agents-classic-so-với-amazon-bedrock-agentcore) |
| Chọn chế độ dung lượng, giá | [X3 §38](../X-tong-hop/X3-so-sanh-dich-vu.md#38-bedrock-chế-độ-dung-lượng-profile-và-agent) · [X1 Cây 18](../X-tong-hop/X1-cay-quyet-dinh.md#cây-18--bedrock-chế-độ-dung-lượng-và-giá) |
| Guardrails, giám sát con người | [2.5 §1.1](../D2-bao-mat-governance/2.5-bao-mat-ai-co-trach-nhiem.md#11-các-lớp-bảo-vệ-của-amazon-bedrock-guardrails) · [X1 Cây 20](../X-tong-hop/X1-cay-quyet-dinh.md#cây-20--guardrails-agent-và-human-in-the-loop) |
| Vector store cho RAG | [X3 §40](../X-tong-hop/X3-so-sanh-dich-vu.md#40-vector-store-cho-knowledge-bases) |

## 2. Amazon SageMaker AI

Tên cũ: Amazon SageMaker. Dùng khi phải tự huấn luyện, tinh chỉnh hoặc tự host model.

| Kiểu inference | Chọn khi |
|---|---|
| Real-time endpoint | Cần độ trễ thấp, gọi liên tục |
| Serverless Inference | Tải thưa, có lúc không ai gọi |
| Asynchronous Inference | Payload tới 1 GB, xử lý tới 1 giờ, co về 0 instance |
| Batch transform | Chấm điểm cả tập dữ liệu, không cần endpoint |

**Đọc sâu:** [X3 §39](../X-tong-hop/X3-so-sanh-dich-vu.md#39-sagemaker-ai-inference) · [X1 Cây 19](../X-tong-hop/X1-cay-quyet-dinh.md#cây-19--sagemaker-ai-inference-và-rag)

## 3. Dịch vụ AI đóng gói (ngoài phạm vi C03)

Chỉ cần nhận diện để loại hoặc hiểu phương án nhiễu.

| Dịch vụ | Làm gì | Trạng thái |
|---|---|---|
| Amazon Rekognition | Phân tích ảnh, video | |
| Amazon Textract | Đọc chữ, bảng, form từ tài liệu | |
| Amazon Comprehend | Phân tích văn bản (NLP) | |
| Amazon Transcribe | Giọng nói → chữ | |
| Amazon Polly | Chữ → giọng nói | |
| Amazon Translate | Dịch | |
| Amazon Lex | Chatbot | |
| Amazon Personalize | Gợi ý cá nhân hoá | |
| Amazon Kendra | Tìm kiếm doanh nghiệp | **Không nhận khách mới**; AWS gợi ý Bedrock Knowledge Bases |
| Amazon Fraud Detector | Phát hiện gian lận | **Không nhận khách mới** từ 07/11/2025 |
| Amazon Forecast | Dự báo chuỗi thời gian | **Không nhận khách mới** |

## 4. Nhóm khác đã rời phạm vi

| Dịch vụ | Nhận diện |
|---|---|
| Amazon WorkSpaces | Desktop ảo |
| Amazon WorkSpaces Applications (trước là AppStream 2.0) | Stream ứng dụng |
| Amazon Pinpoint | Marketing đa kênh; **ngừng hỗ trợ 30/10/2026** |

Danh sách đầy đủ các dịch vụ bị bỏ: [X6 §4.2](../X-tong-hop/X6-diem-moi-c03.md#42-dịch-vụ-bị-bỏ-khỏi-danh-sách-aws-nêu-rõ).

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)
- [SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)
- [SageMaker AI inference options](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html)
- [Asynchronous Inference](https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html)
- [Rekognition](https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html)
- [Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)
- [Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)
- [Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html)
- [Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)
- [Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)
- [Lex](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)
- [Personalize](https://docs.aws.amazon.com/personalize/latest/dg/what-is-personalize.html)
- [Kendra: đóng khách mới](https://docs.aws.amazon.com/kendra/latest/dg/what-is-kendra.html)
- [Fraud Detector: đóng khách mới](https://docs.aws.amazon.com/frauddetector/latest/ug/what-is-frauddetector.html)
- [Forecast: đóng khách mới](https://docs.aws.amazon.com/forecast/latest/dg/what-is-forecast.html)
- [WorkSpaces](https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html)
- [WorkSpaces Applications](https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html)
- [Pinpoint: ngừng hỗ trợ](https://docs.aws.amazon.com/pinpoint/latest/userguide/welcome.html)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
