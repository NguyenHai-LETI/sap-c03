# 🌐 Tra cứu 04 — Mạng và phân phối nội dung

> Thiết kế đa VPC, inspection, IPv6: [1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md). Hybrid: [1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md). Chi phí mạng: [3.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md). Cây chọn: [X1 Cây 9](../X-tong-hop/X1-cay-quyet-dinh.md#cây-9--nối-nhiều-vpc-và-vpc-có-cidr-chồng-lấn), [X1 Cây 11](../X-tong-hop/X1-cay-quyet-dinh.md#cây-11--định-tuyến-lưu-lượng-toàn-cầu).

## 1. Amazon VPC

**Dùng khi:** mọi thứ chạy trong mạng riêng trên AWS.

| Thành phần | Vai trò | Nhớ |
|---|---|---|
| Subnet | Dải IP trong **một AZ** | /28 đến /16; mất **5 IP** mỗi subnet (4 đầu, 1 cuối) |
| Internet gateway | Ra vào Internet | Mỗi VPC một cái |
| NAT gateway | Subnet private đi ra IPv4 | Xem mục 2 |
| Egress-only IGW | Chỉ đi ra, cho IPv6 | IPv6 không dùng NAT để che địa chỉ |
| Security group | Stateful, gắn ENI, chỉ có allow | 60 rule mỗi chiều, 5 SG mỗi ENI (mặc định) |
| Network ACL | Stateless, gắn subnet, có deny | 20 rule mỗi chiều (mặc định, nâng được) |
| VPC Flow Logs | Metadata của luồng IP | Gửi tới CloudWatch Logs, S3 hoặc Data Firehose |

**Bẫy:** NACL stateless nên phải mở cả ephemeral port chiều về. Flow Logs không chứa nội dung gói tin.

**Đọc sâu:** [1.4 §2.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#21-nguyên-tắc-subnet-và-cidr) · [1.4 §3.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#31-security-group-và-network-acl) · [X3 §5](../X-tong-hop/X3-so-sanh-dich-vu.md#5-security-group-nacl-waf-network-firewall-gwlb)

## 2. NAT gateway

| Giới hạn | Giá trị |
|---|---|
| Băng thông | 5 Gbps, tự tăng tới 100 Gbps |
| Kết nối | 55.000 đồng thời tới một đích, cho mỗi địa chỉ IPv4 |

- **Zonal NAT gateway:** đặt mỗi AZ một cái để chịu mất AZ và tránh phí chéo AZ.
- **Regional NAT gateway** (mới): tự mở rộng qua nhiều AZ. Câu hỏi cũ chưa biết tới lựa chọn này.

**Góc SAP:** gom egress về một VPC qua Transit Gateway để kiểm soát tập trung, nhưng cộng thêm phí xử lý của TGW. So chi phí ở [3.2 §2.4](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#24-nat-gateway-thiết-kế-tiết-kiệm).

## 3. VPC endpoint và AWS PrivateLink

| | Gateway endpoint | Interface endpoint |
|---|---|---|
| Dịch vụ | Chỉ **S3 và DynamoDB** | Hầu hết dịch vụ AWS, SaaS, dịch vụ của bạn sau NLB |
| Cơ chế | Route table | ENI với IP riêng |
| Phí | Miễn phí | Theo giờ và GB |
| Gọi từ on-prem, qua TGW, từ VPC peer ở Region khác | **Không** | Được |

**Bẫy:** đề nói "từ on-prem qua Direct Connect vào S3 bằng đường riêng" thì gateway endpoint sai. **Đọc sâu:** [1.4 §1.4](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#14-aws-privatelink) · [3.2 §4.3](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#43-privatelink-và-tập-trung-endpoint) · [2.1 §4.3](../D2-bao-mat-governance/2.1-identity-federation.md#43-vpc-endpoint-policy)

## 4. Kết nối VPC với VPC

| | VPC peering | Transit Gateway |
|---|---|---|
| Bắc cầu | **Không** | Có |
| Quy mô | Vài VPC | 5.000 attachment |
| Băng thông | Không có điểm nghẽn riêng | tới 100 Gbps mỗi AZ mỗi attachment |
| Tham chiếu SG của bên kia | Được, cùng Region | Xem [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| MTU | 9.001 cùng Region, 8.500 liên Region | Xem [1.4 §1.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#13-transit-gateway-tgw) |
| Phí | Không phí tạo; trong cùng AZ miễn phí, chéo AZ/Region có phí | Attachment-giờ + GB |

Hai công cụ còn lại là **AWS Cloud WAN** và **Amazon VPC Lattice**: xem bảng đầy đủ ở [X3 §1](../X-tong-hop/X3-so-sanh-dich-vu.md#1-nối-vpc-peering-tgw-privatelink-vpc-lattice-cloud-wan). CIDR chồng lấn: [1.4 §1.6](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#16-giải-quyết-cidr-chồng-lấn-hay-gặp-khi-sáp-nhập).

## 5. AWS Direct Connect và VPN

| | Site-to-Site VPN | Direct Connect | Client VPN |
|---|---|---|---|
| Dùng cho | Nối data center nhanh, làm dự phòng | Băng thông lớn, độ trễ ổn định | Người dùng từ xa (client OpenVPN) |
| Băng thông | 1,25 Gbps mỗi tunnel; tunnel băng thông lớn 5 Gbps | Dedicated 1/10/100/400 Gbps; hosted 50 Mbps – **25 Gbps** | — |
| Mã hoá | IPsec | Không có sẵn: thêm MACsec hoặc VPN chạy trên DX | TLS |
| Thời gian dựng | Nhanh | Lâu, phải kéo cáp | Nhanh |

**Góc SAP:** một đường DX là single point of failure. Muốn SLA cao nhất: nhiều kết nối ở hai DX location; muốn rẻ: DX chính, VPN dự phòng.

**Đọc sâu:** [1.3 §1.3](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#13-mô-hình-dự-phòng-direct-connect-resiliency-toolkit) · [1.3 §1.6](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#16-mã-hoá-lưu-lượng-trên-direct-connect) · [X3 §3](../X-tong-hop/X3-so-sanh-dich-vu.md#3-direct-connect-và-vpn) · [X1 Cây 8](../X-tong-hop/X1-cay-quyet-dinh.md#cây-8--kết-nối-hybrid-direct-connect-và-vpn)

## 6. Elastic Load Balancing

| | ALB | NLB | GWLB |
|---|---|---|---|
| Lớp | 7 | 4 | 3 (gateway) + 4 |
| Giao thức | HTTP, HTTPS, gRPC, WebSocket | TCP, UDP, TLS, **QUIC** | IP, đóng gói GENEVE cổng 6081 |
| Target | Instance, IP, Lambda | Instance, IP, **ALB** | Instance, IP (appliance) |
| IP tĩnh | Không | Có, gán được Elastic IP mỗi subnet | Không áp dụng |
| Security group | Có | Có | Xem [1.4 §3.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb) |
| Cross-zone | Luôn bật ở mức load balancer, **tắt được ở target group** | Mặc định tắt | Mặc định tắt |

- **Deregistration delay** mặc định 300 giây; giảm xuống nếu request ngắn để deploy nhanh hơn.
- Thuật toán ALB: round robin (mặc định), least outstanding requests, weighted random.
- Classic Load Balancer là thế hệ cũ, chỉ gặp trong bài toán migration.

**Mẫu hay ra đề:** cần IP tĩnh **và** định tuyến theo path thì đặt **NLB trước ALB**, hoặc dùng Global Accelerator trước ALB.

**Bẫy:** AWS WAF không gắn vào NLB. ALB không có IP cố định, đừng allowlist IP của nó.

**Đọc sâu:** [1.1 §10.1](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#101-chọn-cửa-vào-theo-mẫu-sử-dụng) · [X3 §6](../X-tong-hop/X3-so-sanh-dich-vu.md#6-alb-nlb-gwlb-api-gateway-cloudfront)

## 7. Amazon Route 53

| Policy | Chọn khi |
|---|---|
| Simple | Một đích; không gắn health check |
| Weighted | Canary, chia tỉ lệ |
| Latency | Đưa người dùng tới Region nhanh nhất |
| Failover | Active-passive |
| Geolocation | Theo vị trí người dùng, yêu cầu pháp lý hoặc ngôn ngữ |
| Geoproximity | Theo khoảng cách, chỉnh được bằng bias (−99 đến +99) |
| Multivalue answer | Trả tới 8 bản ghi khoẻ mạnh; không thay load balancer |

- **Alias** đặt được ở zone apex và miễn phí truy vấn tới tài nguyên AWS; **CNAME** không đặt ở apex và có tính phí.
- **Health check** theo endpoint, theo CloudWatch alarm (kiểm tra gián tiếp tài nguyên private), hoặc gộp nhiều check (calculated).

**Bẫy:** "geoproximity bắt buộc dùng Traffic Flow" là thông tin cũ: nay tạo được bằng record thường, chỉ phần bản đồ trực quan mới cần Traffic Flow. Latency không thay được geolocation khi đề đòi tuân thủ pháp lý.

**Đọc sâu:** [1.4 §5.1](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#51-route-53-routing-policies) · [1.3 §4.1](../D1-thiet-ke-kien-truc/1.3-hybrid-cloud.md#41-cơ-chế-nền) · [4.2 §4.2](../D4-resilience-migration/4.2-disaster-recovery.md#42-route-53-health-check-và-failover)

## 8. Amazon CloudFront

**Dùng khi:** phân phối nội dung HTTP có cache, che origin, chạy logic ở biên.

| Giới hạn | Giá trị |
|---|---|
| File lớn nhất được cache | 50 GB |
| Mỗi distribution | 150 Gbps, 250.000 request/giây (nâng được) |

- **OAC** khoá bucket S3 chỉ cho CloudFront đọc; OAI là cách cũ, AWS không khuyên dùng.
- **VPC origins:** origin là ALB, NLB hoặc EC2 trong **private subnet**, không cần IP public. Ghi chú "custom origin bắt buộc public" đã lỗi thời.
- Chứng chỉ ACM cho CloudFront phải ở **us-east-1**.
- **Signed URL** cho từng file; **signed cookies** cho nhiều file hoặc khi không muốn đổi URL.

**Đọc sâu:** [1.1 §11.2](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#112-so-sánh) · [3.2 §1.2](../D3-toi-uu-chi-phi/3.2-chi-phi-truyen-du-lieu-mang.md#12-tối-đa-hoá-cache-hit-ratio-đòn-bẩy-chi-phí-số-1) · [X3 §7](../X-tong-hop/X3-so-sanh-dich-vu.md#7-cloudfront-functions-và-lambdaedge)

## 9. AWS Global Accelerator

**Dùng khi:** cần IP tĩnh toàn cầu, failover nhanh không phụ thuộc DNS, hoặc giao thức TCP/UDP không phải HTTP.

Cấp 2 IPv4 tĩnh dạng anycast (thêm 2 IPv6 nếu dual-stack). Trang sản phẩm nói cải thiện hiệu năng "tới 60%"; coi đây là số tiếp thị, không phải tiêu chí chọn. So với CloudFront: Global Accelerator **không cache**. **Đọc sâu:** [1.4 §5.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#53-aws-global-accelerator-ga) · [X3 §4](../X-tong-hop/X3-so-sanh-dich-vu.md#4-route-53-global-accelerator-cloudfront)

## 10. Các mẫu kiến trúc mạng hay gặp

| Yêu cầu | Mẫu |
|---|---|
| Web 3 tầng HA | Route 53 → CloudFront + WAF → ALB (public, nhiều AZ) → EC2/ECS (private) → database Multi-AZ |
| Hybrid nhiều VPC | Data center → DX gateway → transit VIF → Transit Gateway → các VPC, VPN làm dự phòng |
| Kiểm tra traffic tập trung | VPC → TGW (appliance mode) → inspection VPC với Network Firewall hoặc GWLB |
| Dịch vụ cho nhiều khách, CIDR trùng | NLB + PrivateLink endpoint service |

**Đọc sâu:** [1.4 §3.2](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#32-aws-network-firewall) · [1.4 §3.3](../D1-thiet-ke-kien-truc/1.4-kien-truc-mang.md#33-gateway-load-balancer-gwlb) · [X1 Cây 10](../X-tong-hop/X1-cay-quyet-dinh.md#cây-10--kiểm-tra-lọc-traffic-và-ipv6)

## 🔗 Tham khảo

Các trang dưới đây đã được mở và đối chiếu ngày 2026-12-23. Con số không có link riêng lấy từ [X5](../X-tong-hop/X5-so-lieu-gioi-han.md) hoặc file D/X được dẫn ngay tại mục đó.

- [VPC quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html)
- [Subnet sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)
- [Security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)
- [Egress-only internet gateway](https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html)
- [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)
- [NAT gateway basics](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)
- [Regional NAT gateway](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html)
- [Gateway endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)
- [Endpoints cho S3](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html)
- [VPC peering basics](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)
- [VPC peering pricing](https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html)
- [Transit Gateway quotas](https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html)
- [Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)
- [DX hosted connection](https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted_connection.html)
- [Site-to-Site VPN quotas](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html)
- [Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html)
- [So sánh ELB](https://aws.amazon.com/elasticloadbalancing/features/)
- [Cross-zone load balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
- [ALB target group attributes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html)
- [NLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html)
- [NLB target groups](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html)
- [NLB: giao thức](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html)
- [NLB security groups](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html)
- [GWLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)
- [Route 53 simple routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-simple.html)
- [Route 53 geoproximity](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html)
- [Route 53 multivalue](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-multivalue.html)
- [Alias và CNAME](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html)
- [Route 53 health checks](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html)
- [CloudFront quotas](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html)
- [CloudFront VPC origins](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html)
- [CloudFront OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
- [Signed URL và cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html)
- [ACM với CloudFront](https://docs.aws.amazon.com/acm/latest/userguide/acm-services.html)
- [AWS WAF: tài nguyên hỗ trợ](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html)
- [Global Accelerator](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html)
- [Global Accelerator product page](https://aws.amazon.com/global-accelerator/)

*Cập nhật: 2026-12-23 · Theo exam guide SAP-C03 (truy xuất 2026-12-22)*
