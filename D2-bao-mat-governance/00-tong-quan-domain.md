# 🧭 Tổng quan Domain 2 — Security, Compliance, and Governance (25%)

> Domain 2 · Trọng số **25%** (khoảng **16 trên 65** câu tính điểm) · 5 task, 24 skill · Điểm đỗ SAP-C03 = 750/1000. Quay lại [tổng quan kỳ thi](../00-tong-quan-sap-c03.md).

File này là **bản đồ** của cả domain: đọc trước để biết học gì, theo thứ tự nào, và các chủ đề nối với nhau ra sao. Kiến thức chi tiết nằm ở 5 file task; ở đây chỉ tóm tắt và dẫn link.

## 1. Domain này kiểm tra điều gì

Domain 2 không hỏi "bật tính năng X ở đâu". Đề SAP hỏi: **với một tổ chức nhiều account, nhiều ràng buộc (quy định, tối thiểu đặc quyền, vận hành ít nhất), chọn lớp kiểm soát nào ở đúng tầng nào**. Có ba tầng tư duy lặp lại xuyên suốt:

1. **Ai được làm gì** (identity): federation, role, policy, boundary, session, workload identity (Task 2.1).
2. **Dữ liệu được bảo vệ ra sao** (cryptography): khoá, chứng chỉ, HSM, hậu lượng tử (Task 2.2).
3. **Tổ chức ép luật thế nào ở quy mô lớn** (governance và compliance): Organizations, SCP/RCP, logging tập trung, residency, bằng chứng kiểm toán, và từ C03 là **AI có trách nhiệm** (Task 2.3, 2.4, 2.5).

```mermaid
flowchart LR
    ID["2.1 Identity<br/>ai được làm gì"] --> GOV["2.3 Governance<br/>trần quyền, log, cấu hình"]
    KEY["2.2 Encryption<br/>khoá, chứng chỉ, HSM"] --> COMP["2.4 Compliance<br/>residency, bằng chứng, threat model"]
    GOV --> COMP
    ID --> AI["2.5 AI có trách nhiệm<br/>guardrail, access, HITL"]
    GOV --> AI
    KEY --> COMP
    COMP --> AI
```

Điểm mới của C03 so với C02 (theo [exam guide](../raw/exam-guide/sap-c03-structure.json)): EKS Pod Identity (2.1.2), IAM Roles Anywhere (2.1.5), post-quantum (2.2.4), data residency (2.4.4), Artifact/evidence (2.4.5), threat modeling (2.4.6), và **cả Task 2.5** (Bedrock Guardrails, AgentCore Identity, human oversight bằng Step Functions).

## 2. Bản đồ task → file → skill → dịch vụ chính

| Task | File | Skill | Dịch vụ và khái niệm cốt lõi |
|---|---|---|---|
| 2.1 Identity security | [2.1-identity-federation.md](./2.1-identity-federation.md) | 2.1.1 federation chuẩn (SAML, OIDC, SCIM); 2.1.2 authN/authZ cho ứng dụng; 2.1.3 least privilege, cross-account, credentials tạm; 2.1.4 data perimeter và external access validation; 2.1.5 workload identity hybrid/multi-cloud | IAM Identity Center, Cognito (user pool/identity pool), Verified Permissions, EKS Pod Identity và IRSA, STS, permissions boundary, session policy, ABAC, ExternalId, Access Analyzer, VPC endpoint policy, Verified Access, IAM Roles Anywhere |
| 2.2 Encryption và key management | [2.2-ma-hoa-quan-ly-khoa.md](./2.2-ma-hoa-quan-ly-khoa.md) | 2.2.1 at rest với CMK và rotation; 2.2.2 in transit (TLS 1.3, ACM, Private CA); 2.2.3 HSM chuyên dụng; 2.2.4 chiến lược hậu lượng tử | KMS (key policy, grants, MRK, import, custom key store, XKS), ACM, AWS Private CA, CloudHSM, ML-KEM, ML-DSA, hybrid TLS |
| 2.3 Multi-account governance | [2.3-governance-da-tai-khoan.md](./2.3-governance-da-tai-khoan.md) | 2.3.1 cấu trúc tổ chức, landing zone; 2.3.2 logging và cấu hình tập trung (cả AI); 2.3.3 chia sẻ tài nguyên; 2.3.4 SCP và RCP; 2.3.5 giám sát tuân thủ tự động; 2.3.6 quét lỗ hổng và vá | Organizations, OU, Control Tower (landing zone 4.0), Account Factory, AFT, CloudTrail org trail, Config aggregator và conformance pack, Security Hub CSPM, Security Lake, RAM, Transit Gateway, SCP, RCP, declarative policy, Inspector, Patch Manager |
| 2.4 Compliance | [2.4-tuan-thu-compliance.md](./2.4-tuan-thu-compliance.md) | 2.4.1 data protection; 2.4.2 data sovereignty; 2.4.3 audit trail (cả AI); 2.4.4 data residency; 2.4.5 bằng chứng và báo cáo; 2.4.6 risk assessment, threat modeling | Region deny (SCP/Control Tower), Macie, CloudTrail, Bedrock invocation logging và cross-Region inference, Artifact, Config conformance pack, Audit Manager (bảo trì), STRIDE |
| 2.5 AI có trách nhiệm | [2.5-bao-mat-ai-co-trach-nhiem.md](./2.5-bao-mat-ai-co-trach-nhiem.md) | 2.5.1 lọc nội dung, compliance cho GenAI; 2.5.2 access control cho GenAI và agent; 2.5.3 human oversight, approval | Bedrock Guardrails (và enforcement ba tầng), AgentCore Identity, Gateway, Policy, return of control, user confirmation, Step Functions `.waitForTaskToken` |

Phân công nội dung để tránh trùng lặp: IAM policy evaluation và cross-account nằm ở 2.1; Organizations, SCP, RCP, Control Tower nằm ở 2.3; Bedrock, AgentCore và RAG nằm ở [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md) (Task 2.5 chỉ lo guardrail, identity, HITL); Lake Formation và Clean Rooms nằm ở [Task 1.5](../D1-thiet-ke-kien-truc/1.5-du-lieu-luu-tru-database.md).

## 3. Các vùng quyết định hay ra đề nhất

Mỗi dòng là một "cặp/bộ ba dễ nhầm" mà đề thường dựng thành tình huống. Cột phải là chỗ học sâu.

| # | Quyết định cần phân biệt | Tín hiệu trong đề | Học ở |
|---|---|---|---|
| 1 | Identity Center vs IAM SAML/OIDC vs Cognito | nhân viên nhiều account, SSO, offboarding; hay khách hàng/ứng dụng consumer | [2.1 §1.1](./2.1-identity-federation.md#11-ba-cách-đưa-nhân-viên-vào-aws--chọn-thế-nào), [§2.1](./2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) |
| 2 | Cognito user pool vs identity pool | "JWT/đăng nhập" vs "credentials AWS tạm" | [2.1 §2.1](./2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất) |
| 3 | EKS Pod Identity vs IRSA | Fargate, cross-account, nhiều cluster, EKS Anywhere | [2.1 §2.4](./2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) |
| 4 | Assume role vs resource-based policy; ExternalId | bên thứ ba, confused deputy, cần giữ quyền gốc | [2.1 §3.2](./2.1-identity-federation.md#32-cross-account-assume-role-hay-resource-based-policy), [§3.3](./2.1-identity-federation.md#33-external-id-và-confused-deputy) |
| 5 | Boundary vs SCP vs RCP vs session policy vs VPC endpoint policy | "ủy quyền cho dev tự tạo role", "chặn truy cập từ ngoài org" | [2.1 §3.4](./2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn), [2.3 §5](./2.3-governance-da-tai-khoan.md#5-thực-thi-chính-sách-scp-rcp-và-các-policy-type-khác) |
| 6 | Key policy vs IAM policy vs grant; KMS xuyên account | snapshot/AMI mã hoá chia sẻ, key AWS managed không chia sẻ được | [2.2 §1.4](./2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá), [§1.5](./2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account) |
| 7 | MRK vs khoá riêng từng Region; custom key store vs XKS vs CloudHSM | DR đa Region, "khách giữ khoá ngoài AWS", FIPS 140-2 L3 | [2.2 §1.3](./2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk), [§1.7](./2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store), [§3](./2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) |
| 8 | ACM vs Private CA; vị trí cert cho CloudFront | cert nội bộ, mTLS, thiết bị; cert cho CloudFront phải ở us-east-1 | [2.2 §2](./2.2-ma-hoa-quan-ly-khoa.md#2-mã-hoá-in-transit-tls-13-acm-và-aws-private-ca) |
| 9 | Hậu lượng tử: ML-KEM (trao đổi khoá) vs ML-DSA (chữ ký); "harvest now, decrypt later" | dữ liệu sống lâu, ký số dài hạn | [2.2 §4](./2.2-ma-hoa-quan-ly-khoa.md#4-mật-mã-hậu-lượng-tử-post-quantum-cryptography) |
| 10 | Control Tower vs Organizations thuần; preventive vs detective; AFT | "tự động tạo account", "baseline cho 100 account" | [2.3 §2](./2.3-governance-da-tai-khoan.md#2-aws-control-tower-landing-zone-controls-account-factory-aft) |
| 11 | Org trail vs trail từng account; Config aggregator vs conformance pack; Security Hub CSPM vs Security Lake | "tập trung log", "kiểm tra tuân thủ liên tục", "chuẩn hoá OCSF" | [2.3 §3](./2.3-governance-da-tai-khoan.md#3-logging-và-quản-lý-cấu-hình-tập-trung), [§6](./2.3-governance-da-tai-khoan.md#6-giám-sát-tuân-thủ-tự-động-aws-config-và-security-hub-cspm) |
| 12 | Data residency vs sovereignty vs protection; Region deny và những chỗ "rò rỉ" | "dữ liệu không được rời EU", CRR, CloudFront, CRIS | [2.4 §2.1](./2.4-tuan-thu-compliance.md#21-phân-biệt-các-khái-niệm), [§4](./2.4-tuan-thu-compliance.md#4-data-residency-và-region-deny) |
| 13 | Artifact vs Config vs Audit Manager | "báo cáo của AWS" (Artifact) vs "bằng chứng cấu hình của tôi" | [2.4 §5](./2.4-tuan-thu-compliance.md#5-thu-thập-bằng-chứng-tuân-thủ-và-báo-cáo) |
| 14 | Guardrail: áp dụng trong request vs ép bằng IAM vs ép toàn account/org | "không được bỏ qua guardrail", "mọi account phải dùng" | [2.5 §1.6](./2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng), [§1.7](./2.5-bao-mat-ai-co-trach-nhiem.md#17-organization-level-enforcement-guardrail-do-management-account-quản-lý) |
| 15 | AgentCore Gateway/Policy vs IAM; HITL bằng Step Functions vs return of control vs user confirmation | "agent gọi tool nhạy cảm", "cần người duyệt" | [2.5 §2](./2.5-bao-mat-ai-co-trach-nhiem.md#2-kiểm-soát-truy-cập-cho-ai-sinh-tạo-và-agent-skill-252), [§3.4](./2.5-bao-mat-ai-co-trach-nhiem.md#34-chọn-cơ-chế) |

## 4. Mẹo chung của domain

### 4.1 Đọc câu hỏi về đánh giá policy

Nhớ một công thức, áp cho mọi câu ([2.1 §3.1](./2.1-identity-federation.md#31-công-thức-đánh-giá-policy-nhớ-để-suy-luận-mọi-câu)):

- **Explicit Deny thắng tất cả.** Tìm Deny trước (SCP, RCP, boundary, session policy, key policy, bucket policy, endpoint policy).
- **SCP, RCP, permissions boundary, session policy là trần quyền (ceiling), không cấp quyền.** Quyền thực tế = giao của các trần *và* một Allow ở đâu đó.
- **Cross-account cần cả hai phía**: identity policy ở account gọi *và* resource policy/trust ở account đích (trừ khi dùng assume role, khi đó principal hành động bằng quyền của role).
- **SCP không áp dụng cho management account, service-linked role, và principal ngoài tổ chức**. **RCP là thứ chặn truy cập từ principal ngoài org vào tài nguyên của bạn**, nhưng không áp cho service-linked role, và chỉ hỗ trợ một danh sách dịch vụ nhất định.
- **Điều kiện `aws:PrincipalOrgID` trong Deny** cần ngoại lệ cho dịch vụ AWS (`aws:PrincipalIsAWSService`, `aws:SourceOrgID`) nếu không sẽ chặn log delivery.
- Khi đề nói "quyền thực tế", hãy lập bảng ngắn: identity policy, boundary, SCP, session policy, resource policy; đánh dấu Allow/Deny/không nhắc tới; rồi áp luật.

### 4.2 Chọn đáp án khi có nhiều lựa chọn "đúng về kỹ thuật"

1. **Tìm từ khoá giới hạn**: LEAST operational overhead, MOST secure, "without changing application code", "all current and future accounts". Phương án ép được ở tầng tổ chức (SCP, Control Tower control, org trail, delegated admin) thường thắng phương án cấu hình từng account.
2. **Phòng ngừa hay phát hiện?** "Prevent/block/deny" nghĩa là SCP, RCP, IAM Deny, guardrail enforced. "Detect/audit/report" nghĩa là Config, Security Hub, Access Analyzer, Artifact. Đáp án chỉ phát hiện sẽ sai khi đề đòi chặn.
3. **Credentials tạm thay vì khoá dài hạn** gần như luôn đúng: role, STS, Roles Anywhere, OIDC federation, Pod Identity. Access key trong code/secret file là đáp án nhiễu.
4. **Dịch vụ managed/native thắng tự dựng** (Identity Center thay vì dựng IdP, KMS thay vì tự quản khoá) trừ khi đề có ràng buộc pháp lý buộc HSM đơn thuê bao hay khoá ngoài AWS.
5. **Ràng buộc pháp lý quyết định kiến trúc**: "khách hàng phải kiểm soát khoá và có thể thu hồi" → XKS hoặc CloudHSM custom key store; "single-tenant HSM, FIPS 140-2 Level 3" → CloudHSM; "không rời Region" → Region deny cộng chặn các đường sao chép.
6. **Dịch vụ đã đóng hoặc đổi tên**: dùng "AWS Security Hub CSPM" cho kiểm tra cấu hình; Audit Manager và CloudTrail Lake đã đóng với khách hàng mới (xem [2.4 §5.3](./2.4-tuan-thu-compliance.md#53-phía-khách-hàng-thu-thập-tự-động-hoá-và-báo-cáo) và [2.3 §3.2](./2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake)); đáp án mới nhất thường xoay quanh Config conformance pack, Security Lake, Athena. Khi đề cũ-mới lẫn lộn, ưu tiên thứ còn nhận khách mới.
7. **Chuyển giao quyền theo phân quyền ngay từ gốc**: delegated administrator cho dịch vụ bảo mật, management account chỉ để billing và tổ chức.

### 4.3 Chọn đúng "tầng" cho từng loại kiểm soát

| Cần | Tầng đúng | Đừng nhầm với |
|---|---|---|
| Chặn mọi principal trong org làm việc X | SCP | boundary (chỉ áp cho user/role được gắn) |
| Chặn principal ngoài org truy cập tài nguyên của tôi | RCP, resource policy, endpoint policy | SCP (không áp cho principal ngoài) |
| Ủy quyền cho nhóm dev tự tạo role mà không leo thang | permissions boundary (kèm điều kiện bắt buộc gắn boundary) | SCP |
| Thu hẹp quyền của phiên tạm | session policy | boundary |
| Ép cấu hình (ví dụ cấm public S3 ở mọi account) | declarative policy, Control Tower control | Config rule (chỉ phát hiện, trừ khi có remediation) |
| Bằng chứng tuân thủ của AWS | Artifact | Config (cấu hình của bạn) |
| Ép guardrail GenAI cho toàn org | Bedrock policy trong Organizations (kèm IAM condition) | chỉ tạo guardrail rồi dặn dev gọi |

## 5. Top 15 bẫy xuyên domain

Mỗi bẫy có link tới phần học sâu. Các bẫy riêng cho từng task nằm ở mục "Bẫy thường gặp" của file đó.

1. **Nghĩ SCP cấp quyền.** SCP chỉ giới hạn; không có Allow trong identity policy thì vẫn bị từ chối, và SCP không áp cho management account. ([2.3 §5.2](./2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá), [2.1 Bẫy](./2.1-identity-federation.md#bẫy-thường-gặp))
2. **Dùng SCP để chặn truy cập từ bên ngoài org vào bucket.** SCP không áp cho principal ngoài org; cần RCP hoặc resource policy với `aws:PrincipalOrgID`. ([2.3 §5.3](./2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên), [2.1 §4.2](./2.1-identity-federation.md#42-hai-điều-kiện-cổ-điển))
3. **Deny theo `aws:PrincipalOrgID` làm hỏng log delivery** vì quên dịch vụ AWS. ([2.1 §4.2](./2.1-identity-federation.md#42-hai-điều-kiện-cổ-điển))
4. **Permissions boundary cấp quyền.** Chỉ là trần; cần identity policy cho phép. ([2.1 §3.4](./2.1-identity-federation.md#34-permissions-boundary--ủy-quyền-an-toàn))
5. **Role chaining kéo dài phiên.** Chuỗi role giới hạn phiên 1 giờ; đề đòi phiên 12 giờ qua chaining là sai. ([2.1 §3.5](./2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời))
6. **Pod Identity "luôn thay thế" IRSA.** Không dùng được trên Fargate, Windows, Outposts, EKS Anywhere; cross-account cần `targetRoleArn`. ([2.1 §2.4](./2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa))
7. **Cognito identity pool dùng để đăng nhập; user pool trả credentials AWS.** Cả hai đều sai. ([2.1 §2.1](./2.1-identity-federation.md#21-cognito-user-pool-vs-identity-pool-cặp-hay-bị-nhầm-nhất))
8. **Chia sẻ snapshot/AMI mã hoá bằng khoá AWS managed.** Không chia sẻ được; cần CMK với key policy cho account đích. ([2.2 §1.5](./2.2-ma-hoa-quan-ly-khoa.md#15-kms-xuyên-account))
9. **Nghĩ rotation tự động đổi ID khoá hay mã hoá lại dữ liệu cũ.** Rotation giữ nguyên key ID/ARN, key material cũ vẫn giải mã được dữ liệu cũ; khoá import và custom key store có quy tắc rotation riêng. ([2.2 §1.6](./2.2-ma-hoa-quan-ly-khoa.md#16-rotation--theo-docs-aws))
10. **Multi-Region key là "một khoá nhân bản chạy tự động xuyên Region".** MRK là các khoá liên quan cùng key material nhưng độc lập về policy, và dữ liệu vẫn được mã hoá/giải mã cục bộ ở từng Region. ([2.2 §1.3](./2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk))
11. **Chứng chỉ ACM cho CloudFront đặt ở Region đang chạy workload.** Cert phía viewer của CloudFront phải ở us-east-1. ([2.2 §2.1](./2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm))
12. **Nhầm ML-KEM và ML-DSA.** ML-KEM là trao đổi/đóng gói khoá (chống harvest now decrypt later); ML-DSA là chữ ký. ([2.2 §4.3](./2.2-ma-hoa-quan-ly-khoa.md#43-chọn-thành-phần-pq-theo-bài-toán))
13. **Tin Control Tower data residency control chặn được mọi đường rò.** Nhóm control này không có control chặn S3 CRR; cần SCP tự viết, và Region deny chưa che CloudFront/Route 53/IAM (dịch vụ global). ([2.4 §4.2](./2.4-tuan-thu-compliance.md#42-control-tower-data-residency-controls), [§4.3](./2.4-tuan-thu-compliance.md#43-rò-rỉ-residency-danh-sách-kiểm-tra-theo-tính-năng))
14. **Gọi Bedrock InvokeModel là data event trong CloudTrail.** `InvokeModel`, `Converse` và bản streaming là **management event**; data event gồm ApplyGuardrail, InvokeAgent, Retrieve, InvokeFlow, async invoke... ([2.3 §3.5](./2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi), [2.4 §3.2](./2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai))
15. **Guardrail "đã gắn" nghĩa là đã được ép.** Chỉ condition `bedrock:GuardrailIdentifier` và Bedrock policy/enforced guardrail mới ép được; dev vẫn gọi được model không guardrail nếu không có ép. Ngoài ra RetrieveAndGenerate/InvokeAgent không tương thích với cách ép IAM này, và Step Functions callback token phải gửi từ cùng account. ([2.5 §1.6](./2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng), [§3.2](./2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken))

## 6. Mười tình huống tích hợp (nhiều task)

Mỗi tình huống ghép nhiều task như đề SAP thật. Đọc bối cảnh, tự trả lời trước, rồi so với phân tích.

### TH1. Mở rộng nhân viên sang 200 account, offboarding trong vài phút (2.1 + 2.3)
**Bối cảnh:** tập đoàn dùng Microsoft Entra ID, 200 account, mỗi nhóm có quyền khác nhau; kiểm toán yêu cầu mọi thay đổi nhân sự có hiệu lực trong 15 phút và không còn IAM user.
**Phân tích:** nhiều account và SSO → IAM Identity Center organization instance, delegated administrator để quản lý ngoài management account; SCIM đẩy user/group từ Entra (và theo dõi hạn token SCIM 1 năm); permission set gán theo nhóm; SCP chặn tạo IAM user và access key để không lách. Phiên có thời hạn ngắn trong permission set.
**Đáp án:** Identity Center + SCIM + permission set theo nhóm + SCP cấm `iam:CreateUser`/`CreateAccessKey` (trừ break-glass).
**Học:** [2.1 §1.2–1.3](./2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm), [2.3 §5.2](./2.3-governance-da-tai-khoan.md#52-scp-cách-đánh-giá).

### TH2. Công ty SaaS multi-tenant cần cách ly tenant (2.1 + 2.2)
**Bối cảnh:** SaaS trên EKS, hàng nghìn tenant; mỗi tenant dữ liệu trong DynamoDB, yêu cầu một tenant không bao giờ đọc được dữ liệu tenant khác, kể cả khi ứng dụng có lỗi; ít vận hành nhất.
**Phân tích:** cách ly tầng quyền bằng ABAC với session tag (`tenant_id`) truyền khi assume role (STS `AssumeRole` kèm tag từ ứng dụng; Pod Identity chỉ tự gắn tag về cluster/namespace/service account, không có tag tenant); dữ liệu mã hoá bằng KMS với grant/điều kiện encryption context theo tenant nếu cần cách ly mạnh hơn; Verified Permissions (Cedar) cho phân quyền tầng ứng dụng.
**Đáp án:** ABAC trên session tag + (khi cần) encryption context hoặc khoá theo tenant, không tạo role riêng cho từng tenant.
**Học:** [2.1 §3.6](./2.1-identity-federation.md#36-abac-với-session-tag), [§2.3](./2.1-identity-federation.md#23-phân-quyền-chi-tiết-trong-ứng-dụng-amazon-verified-permissions), [2.2 §1.4](./2.2-ma-hoa-quan-ly-khoa.md#14-key-policy-iam-policy-grants--ai-được-dùng-khoá).

### TH3. Data perimeter cho tổ chức 40 account (2.1 + 2.3)
**Bối cảnh:** chỉ principal trong org mới truy cập S3/KMS của org; workload chỉ được truy cập tài nguyên của org từ VPC; dịch vụ AWS vẫn phải ghi log.
**Phân tích:** ba vòng: danh tính (SCP `aws:ResourceOrgID` giới hạn nơi principal của mình truy cập), tài nguyên (RCP `aws:PrincipalOrgID` có ngoại lệ dịch vụ AWS), mạng (VPC endpoint policy). Access Analyzer kiểm tra truy cập bên ngoài và giám sát chéo.
**Đáp án:** SCP + RCP + VPC endpoint policy, Access Analyzer ở cấp org để xác thực.
**Học:** [2.1 §4](./2.1-identity-federation.md#4-data-perimeter-và-kiểm-chứng-truy-cập-bên-ngoài), [2.3 §5.3](./2.3-governance-da-tai-khoan.md#53-rcp-trần-quyền-cho-tài-nguyên).

### TH4. Ngân hàng EU: dữ liệu không rời EU, khoá do khách kiểm soát (2.2 + 2.3 + 2.4)
**Bối cảnh:** ngân hàng dùng nhiều account, dữ liệu khách hàng phải ở eu-central-1 và eu-west-1; yêu cầu pháp lý đòi khoá mã hoá do ngân hàng nắm và có thể thu hồi ngay; kiểm toán yêu cầu bằng chứng liên tục.
**Phân tích:** residency: Region deny bằng SCP (nhớ `NotAction` cho dịch vụ global) hoặc Control Tower Region deny; bổ sung SCP chặn S3 CRR ra ngoài vì Control Tower không có control này. Khoá: XKS (khoá nằm ở HSM ngân hàng ngoài AWS) hoặc CloudHSM custom key store nếu chấp nhận HSM trong AWS. Bằng chứng: Config conformance pack theo tiêu chuẩn, org trail, Artifact cho báo cáo AWS.
**Đáp án:** Region deny + SCP chặn replication + XKS + conformance pack/org trail + Artifact.
**Học:** [2.4 §4](./2.4-tuan-thu-compliance.md#4-data-residency-và-region-deny), [2.2 §1.7](./2.2-ma-hoa-quan-ly-khoa.md#17-key-material-import-custom-key-store-external-key-store), [2.3 §6](./2.3-governance-da-tai-khoan.md#6-giám-sát-tuân-thủ-tự-động-aws-config-và-security-hub-cspm).

### TH5. DR đa Region cho dữ liệu mã hoá (2.2 + 2.4)
**Bối cảnh:** dữ liệu S3 và DynamoDB mã hoá bằng CMK, cần DR sang Region thứ hai mà ứng dụng không phải mã hoá lại; chính sách yêu cầu cả hai Region nằm trong phạm vi cho phép.
**Phân tích:** MRK cho phép cùng key ID ở hai Region, giải mã cục bộ ở Region đích; S3 CRR hoặc DynamoDB global table; Region deny phải cho phép cả hai Region; chú ý xung đột residency vs độ bền.
**Đáp án:** MRK primary/replica + CRR/global table, Region deny gồm cả Region DR.
**Học:** [2.2 §1.3](./2.2-ma-hoa-quan-ly-khoa.md#13-multi-region-keys-mrk), [2.4 §4.5](./2.4-tuan-thu-compliance.md#45-residency-và-độ-bền-dr-xung-đột-cần-cân-bằng).

### TH6. PKI nội bộ cho thiết bị và dịch vụ (2.2 + 2.1)
**Bối cảnh:** 50.000 thiết bị/dịch vụ nội bộ cần chứng chỉ riêng; một số server on-prem cần gọi AWS API không dùng access key; quy định yêu cầu khoá CA nằm trong HSM đạt chuẩn.
**Phân tích:** AWS Private CA cấp chứng chỉ riêng (CA gốc offline hoặc subordinate); server on-prem dùng IAM Roles Anywhere với trust anchor là Private CA; CloudHSM nếu quy định bắt buộc HSM đơn thuê bao cho khoá CA (xem lại tình huống mẫu của 2.2); ACM cho cert công khai gắn ELB/CloudFront.
**Đáp án:** Private CA + Roles Anywhere (trust anchor), không phát access key.
**Học:** [2.2 §2.2](./2.2-ma-hoa-quan-ly-khoa.md#22-aws-private-ca), [2.1 §5](./2.1-identity-federation.md#5-workload-identity-cho-hybrid--multi-cloud-iam-roles-anywhere).

### TH7. Landing zone mới cho công ty tài chính (2.3 + 2.4)
**Bối cảnh:** dựng môi trường mới, mỗi dự án một account, tự động hoá cấp account, log tập trung bất biến, cấm Region ngoài danh sách, bằng chứng cho PCI DSS.
**Phân tích:** Control Tower landing zone 4.0 (Account Factory, AFT cho IaC pipeline), org trail về log archive account (S3 Object Lock, bucket policy chặn xoá), Config aggregator và conformance pack, Security Hub CSPM với delegated administrator, Region deny qua Control Tower. Artifact cho báo cáo PCI của AWS; phần của khách hàng là bằng chứng Config.
**Đáp án:** Control Tower + AFT + org trail + Config conformance pack + Security Hub CSPM + Region deny.
**Học:** [2.3 §2](./2.3-governance-da-tai-khoan.md#2-aws-control-tower-landing-zone-controls-account-factory-aft), [§3](./2.3-governance-da-tai-khoan.md#3-logging-và-quản-lý-cấu-hình-tập-trung), [2.4 §5](./2.4-tuan-thu-compliance.md#5-thu-thập-bằng-chứng-tuân-thủ-và-báo-cáo).

### TH8. Bảo vệ SCP khỏi bị gỡ và ép guardrail GenAI toàn org (2.3 + 2.5)
**Bối cảnh:** nhiều đội dùng Bedrock; yêu cầu: mọi lệnh gọi model phải đi qua guardrail của đội bảo mật, không đội nào được tắt hay bỏ qua; ít vận hành nhất.
**Phân tích:** ba tầng ép: dev tự gắn (không ép), condition `bedrock:GuardrailIdentifier` trong IAM/SCP (ép ở request, hạn chế với RetrieveAndGenerate/InvokeAgent), và Bedrock policy trong Organizations (ép cấp account/org, declarative). Kết hợp SCP chặn sửa/xoá guardrail và policy của đội bảo mật.
**Đáp án:** Bedrock policy ở management/OU + SCP bảo vệ guardrail + condition `bedrock:GuardrailIdentifier` cho đường IAM.
**Học:** [2.5 §1.6–1.7](./2.5-bao-mat-ai-co-trach-nhiem.md#16-ép-buộc-guardrail-enforcement--ba-tầng), [2.3 §5.4](./2.3-governance-da-tai-khoan.md#54-bảo-vệ-các-guardrail).

### TH9. Agent GenAI gọi hệ thống thanh toán, cần người duyệt (2.1 + 2.5)
**Bối cảnh:** agent hỗ trợ khách hàng có thể hoàn tiền; giao dịch trên một ngưỡng cần nhân viên duyệt; agent chạy thay mặt người dùng đã đăng nhập (OIDC); kiểm toán cần biết ai duyệt, lúc nào.
**Phân tích:** danh tính người dùng chuyển cho agent qua AgentCore Identity (OAuth, token vault); tool nhạy cảm qua AgentCore Gateway kèm Policy (Cedar) để giới hạn theo tham số; phê duyệt: nếu luồng nằm ngoài Bedrock Agents, dùng Step Functions Standard `.waitForTaskToken` (tối đa 1 năm, token gửi từ cùng account); nếu trong Bedrock Agents, user confirmation hoặc return of control. Log qua CloudTrail và invocation logging.
**Đáp án:** AgentCore Identity + Gateway/Policy + Step Functions callback (hoặc user confirmation/return of control tuỳ nơi chạy), có audit trail.
**Học:** [2.5 §2.2–2.3](./2.5-bao-mat-ai-co-trach-nhiem.md#22-amazon-bedrock-agentcore-identity), [§3](./2.5-bao-mat-ai-co-trach-nhiem.md#3-giám-sát-của-con-người-và-quy-trình-phê-duyệt-skill-253), [2.1 §2.2](./2.1-identity-federation.md#22-oauth-20--oidc-chọn-luồng-grant-nào).

### TH10. Bảo hiểm EU dùng GenAI: residency, audit và threat model (2.3 + 2.4 + 2.5)
**Bối cảnh:** hãng bảo hiểm ở EU dùng Bedrock để tóm tắt hồ sơ; hồ sơ chứa PII; dữ liệu và suy luận không được ra ngoài EU; phải lưu bằng chứng mọi lệnh gọi model trong 7 năm; cần đánh giá rủi ro GenAI trước khi lên production.
**Phân tích:** residency: chọn inference profile theo địa lý EU (SCP phải cho phép mọi Region đích trong profile; profile toàn cầu sẽ ra ngoài EU); guardrail che PII; log: invocation logging ra S3/CloudWatch trong log archive account, CloudTrail (nhớ InvokeModel là management event, ApplyGuardrail là data event); threat modeling bằng STRIDE kèm rủi ro riêng của GenAI (prompt injection, rò rỉ).
**Đáp án:** EU geographic inference profile + SCP cho phép Region đích + Guardrails (PII) + invocation logging tập trung + STRIDE/GenAI threat model.
**Học:** [2.4 §4.4](./2.4-tuan-thu-compliance.md#44-bedrock-cross-region-inference-và-data-residency), [§3.2](./2.4-tuan-thu-compliance.md#32-audit-trail-cho-dịch-vụ-ai), [2.3 §3.5](./2.3-governance-da-tai-khoan.md#35-log-của-mô-hình-ai-model-invocation-và-phản-hồi), [2.5 §1.4](./2.5-bao-mat-ai-co-trach-nhiem.md#14-pii-block-hay-mask-và-những-chỗ-không-được-che), [2.4 §6](./2.4-tuan-thu-compliance.md#6-đánh-giá-rủi-ro-và-threat-modeling).

## 7. Thứ tự học đề xuất

Thứ tự theo phụ thuộc kiến thức (không theo số task):

1. **[2.1 §3](./2.1-identity-federation.md#3-least-privilege-cross-account-và-thông-tin-đăng-nhập-tạm-thời)** trước: công thức đánh giá policy là nền cho mọi thứ.
2. **[2.1 §1, §2, §4, §5](./2.1-identity-federation.md)**: federation, Cognito, Pod Identity, data perimeter, Roles Anywhere.
3. **[2.2](./2.2-ma-hoa-quan-ly-khoa.md)**: KMS trước (key policy, xuyên account, MRK), rồi ACM/Private CA, CloudHSM, PQC.
4. **[2.3 §1–2, §5](./2.3-governance-da-tai-khoan.md)**: Organizations, Control Tower, SCP/RCP. Học kỹ §5 vì nó nối với 2.1 §4.
5. **[2.3 §3, §4, §6, §7](./2.3-governance-da-tai-khoan.md)**: logging, RAM, giám sát tuân thủ, vá.
6. **[2.4](./2.4-tuan-thu-compliance.md)**: dùng kiến thức 2.2–2.3 để ghép thành giải pháp residency, sovereignty, bằng chứng.
7. **[2.5](./2.5-bao-mat-ai-co-trach-nhiem.md)**: học sau cùng; cần SCP, KMS, logging, và Bedrock cơ bản ở [Task 1.2](../D1-thiet-ke-kien-truc/1.2-tich-hop-ai-ml.md).
8. Cuối cùng làm lại phần **Cây quyết định, Bẫy, Câu hỏi tự luyện** của 5 file, rồi đọc lại mục 5 và 6 ở đây.

Ước lượng thời gian: 2.1 và 2.3 mỗi file nặng nhất (nhiều khái niệm), 2.2 và 2.4 vừa, 2.5 ngắn nhưng mới, dễ bị hỏi mẹo.

## 8. Số liệu cần thuộc

Các con số dưới đây đã đối chiếu docs AWS (12/2026); chi tiết và nguồn ở file task tương ứng.

| Hạng mục | Giá trị | Học ở |
|---|---|---|
| Phiên STS qua `AssumeRole` (và SAML/Web identity) | 15 phút đến thời hạn tối đa của role (1–12 giờ), mặc định 1 giờ | [2.1 §3.5](./2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời) |
| Role chaining | phiên tối đa 1 giờ | [2.1 §3.5](./2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời) |
| `GetSessionToken`/`GetFederationToken` (IAM user) | 15 phút đến 36 giờ; root user 1 giờ | [2.1 §3.5](./2.1-identity-federation.md#35-session-policy-và-thông-tin-đăng-nhập-tạm-thời) |
| Permission set của Identity Center | phiên 1–12 giờ, mặc định 1 giờ | [2.1 §1.2](./2.1-identity-federation.md#12-iam-identity-center--các-khái-niệm-phải-nắm) |
| Token SCIM | hết hạn sau 1 năm, hết hạn thì đồng bộ dừng | [2.1 §1.3](./2.1-identity-federation.md#13-scim-và-nguồn-danh-tính-ngoài) |
| Pod Identity | 5.000 association mỗi cluster; không chạy trên Fargate, Windows, Outposts, EKS Anywhere | [2.1 §2.4](./2.1-identity-federation.md#24-phân-quyền-cho-workload-trên-kubernetes-eks-pod-identity-vs-irsa) |
| Cert ACM dùng cho CloudFront | phải ở us-east-1 | [2.2 §2.1](./2.2-ma-hoa-quan-ly-khoa.md#21-aws-certificate-manager-acm) |
| CloudHSM | cụm nên có HSM ở nhiều AZ; tài liệu best practice khuyến nghị dư 1 HSM và tối thiểu 3 HSM để bảo đảm độ bền khoá mới tạo | [2.2 §3](./2.2-ma-hoa-quan-ly-khoa.md#3-hsm-chuyên-dụng-aws-cloudhsm) |
| Config | 50 conformance pack, 130 rule mỗi pack, 1.000 rule mỗi Region mỗi account (không tăng được) | [2.3 §6.1](./2.3-governance-da-tai-khoan.md#61-aws-config-rules) |
| Step Functions `.waitForTaskToken` | chỉ Standard workflow, chờ tối đa 1 năm | [2.5 §3.2](./2.5-bao-mat-ai-co-trach-nhiem.md#32-aws-step-functions--callback-pattern-waitfortasktoken) |
| Mốc thời gian | Control Tower landing zone 4.0: 17/11/2025; Security Hub mới GA: 2/12/2025; Audit Manager đóng cho account mới: 30/4/2026; CloudTrail Lake đóng cho khách mới: 31/5/2026; AFT chỉ còn plan-only: 16/9/2026 | [2.3 §2.1](./2.3-governance-da-tai-khoan.md#21-landing-zone-thiết-kế-cổ-điển-và-landing-zone-40), [§3.2](./2.3-governance-da-tai-khoan.md#32-cloudtrail-organization-trail-và-cloudtrail-lake) |

## 9. Checklist tổng hợp trước khi thi Domain 2

Mỗi file task còn checklist chi tiết ở cuối. Đây là bản rút gọn để tự kiểm tra nhanh.

**Identity (2.1)**
- [ ] Phân biệt được Identity Center, IAM SAML/OIDC, Cognito và chọn đúng theo đối tượng, số account.
- [ ] Giải thích user pool vs identity pool; Pod Identity vs IRSA (và các nền tảng không hỗ trợ).
- [ ] Tính được quyền thực tế từ identity policy, boundary, SCP, session policy, resource policy.
- [ ] Biết giới hạn thời gian phiên STS và role chaining 1 giờ.
- [ ] Vẽ được data perimeter: SCP + RCP + VPC endpoint policy, và ngoại lệ cho dịch vụ AWS.
- [ ] Biết khi nào dùng Roles Anywhere, Access Analyzer, Verified Access.

**Encryption (2.2)**
- [ ] Viết/đọc key policy, hiểu vì sao key AWS managed không chia sẻ xuyên account.
- [ ] Nắm rotation (tự động, theo yêu cầu, khoá import), MRK, custom key store, XKS, CloudHSM.
- [ ] ACM vs Private CA; cert CloudFront ở us-east-1; TLS 1.3 và security policy.
- [ ] Phân biệt ML-KEM và ML-DSA, lộ trình hybrid.

**Governance (2.3)**
- [ ] Thiết kế OU theo nhu cầu policy; Control Tower landing zone 4.0, AFT.
- [ ] Org trail, Config aggregator, conformance pack, Security Hub CSPM, Security Lake.
- [ ] SCP, RCP, declarative policy, Bedrock policy; ngoại lệ không bị SCP ràng buộc.
- [ ] RAM, Inspector, Patch Manager; biết Bedrock InvokeModel là management event.

**Compliance (2.4)**
- [ ] Phân biệt residency, sovereignty, protection; dựng Region deny đúng `NotAction`.
- [ ] Liệt kê các đường "rò rỉ" residency (CRR, CloudFront, CRIS, backup, log).
- [ ] Artifact vs Config vs Audit Manager (đã đóng với khách mới); STRIDE ánh xạ control.

**AI có trách nhiệm (2.5)**
- [ ] Guardrail: các lớp bảo vệ, PII block vs mask, enforcement ba tầng, hạn chế của IAM condition.
- [ ] AgentCore Identity/Gateway/Policy; HITL bằng Step Functions callback, return of control, user confirmation.

## 10. Ghi chú về độ mới của thông tin

Các thay đổi 2025–2026 mà đề có thể phản ánh, đã đối chiếu docs AWS khi viết (chi tiết và nguồn ở mục Tham khảo từng file): Control Tower landing zone 4.0 (11/2025); AWS Security Hub bản mới (12/2025) tách khỏi "Security Hub CSPM"; SCP hỗ trợ ARN và điều kiện trong Allow (9/2025); CloudTrail Lake đóng với khách mới từ 31/5/2026; Audit Manager đóng với account mới từ 30/4/2026; Pod Identity cross-account bằng `targetRoleArn` (6/2025); AWS European Sovereign Cloud GA (1/2026). Khi tài liệu AWS và đề cũ mâu thuẫn, ưu tiên tài liệu AWS hiện hành, và ghi chú "Kiểm lại" trong từng file đánh dấu chỗ còn không chắc chắn.

---
*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
