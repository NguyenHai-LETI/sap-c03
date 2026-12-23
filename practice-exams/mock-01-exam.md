# 🧪 SAP-C03 Mock Exam 01 — 75 câu

**75 questions · 180 minutes · English** · Đáp án: `mock-01-answers.txt` · Giải thích tiếng Việt: [mock-01-giai-thich.md](mock-01-giai-thich.md)

Phân bổ theo trọng số SAP-C03: **D1** Q1–19 · **D2** Q20–38 · **D3** Q39–49 · **D4** Q50–60 · **D5** Q61–75 (khi thi thật, câu được trộn ngẫu nhiên).
Quy ước: `(Choose TWO.)` = multiple-response. Đáp án dạng `1_C`, nhiều đáp án `7_BD`.

> Câu hỏi tự viết cho bộ tài liệu này, không lấy từ đề thật hay ngân hàng câu thương mại. Điểm đỗ tham khảo: ≈ 72%+ (thi thật đỗ ở 750/1000 thang điểm quy đổi).

---

**1.** A payments company runs a mobile wallet backend on AWS. The mobile gateway publishes a `TransferRequested` message for every transfer, and a fleet of workers debits and credits accounts. Transfers for the same wallet must be applied in the order in which they were submitted, but transfers for different wallets must be processed in parallel at roughly 8,000 messages per second. Mobile clients retry a request with the same client-generated idempotency key when they do not receive an acknowledgement, and retries have been observed up to 20 minutes after the original request. Duplicate debits are unacceptable. Which design meets these requirements?

- A. Send messages to an Amazon SQS standard queue with content-based deduplication turned on so that the queue discards retried requests. Run the workers in an Auto Scaling group that scales on the backlog per instance.
- B. Send messages to an Amazon SQS FIFO queue in high throughput mode that uses a single fixed message group ID. Use the idempotency key as the deduplication ID so that FIFO deduplication discards all retried requests.
- C. Send messages to an Amazon SQS FIFO queue in high throughput mode with the wallet ID as the message group ID. Have each worker apply the balance updates and a conditional write of the idempotency key in one Amazon DynamoDB transaction.
- D. Publish messages to an Amazon Kinesis data stream with a random partition key that spreads the load evenly across shards. Have the consumers record the sequence number of each processed record in Amazon DynamoDB and skip any number that they have already seen.

**2.** A gaming company ingests about 40,000 JSON telemetry events per second from game servers through Amazon Kinesis Data Streams. Analysts run ad hoc SQL queries over the last 90 days of data with Amazon Athena. The queries are slow and expensive because each query scans entire days of raw JSON. The data engineering team is small and wants to avoid managing clusters or writing and operating custom ETL code. Analysts can tolerate a few minutes of latency. Which solution will reduce Athena cost and latency with the LEAST operational overhead?

- A. Add an Amazon Data Firehose stream that reads from the Kinesis data stream, converts the records to Apache Parquet by using an AWS Glue Data Catalog table, applies dynamic partitioning on event date and game title, and writes to Amazon S3.
- B. Create an AWS Lambda function with an event source mapping on the stream that batches events and writes each batch as a gzip-compressed JSON file under a date prefix in Amazon S3. Run an AWS Glue crawler every five minutes to keep the table up to date.
- C. Launch an Amazon EMR cluster that runs a Spark Structured Streaming job, which reads from the stream and writes Parquet files that are partitioned by event date and game title to Amazon S3. Use EMR managed scaling to follow the load.
- D. Configure Amazon Data Firehose to deliver the raw JSON to Amazon S3 under a date prefix with a one-minute buffer. Schedule an AWS Glue Spark job every hour that rewrites the previous 90 days of data as Parquet into a second prefix.

**3.** A company has 70 AWS accounts in one organization. Each account runs workloads in us-east-1 and eu-west-1. The security team wants every account to forward its custom application security events to a single central event bus in a dedicated Security account in us-east-1, where rules deliver the events to an Amazon Data Firehose stream and to an incident-response Lambda function. New accounts are created every week, and the team does not want to maintain a list of account IDs. Events produced in eu-west-1 must reach the same central bus. Which combination of steps will meet these requirements? (Choose TWO.)

- A. In each workload account, create a rule on the default bus that targets a custom bus in the same account. Add a second rule on that custom bus that targets the central bus, so that events flow through a chain of buses.
- B. Attach a resource-based policy to the central event bus that allows `events:PutEvents` for principals whose `aws:PrincipalOrgID` condition matches the organization ID.
- C. Create an interface VPC endpoint for Amazon EventBridge in every account, and route all `PutEvents` calls through a Transit Gateway to the Security account.
- D. In the Security account, create a Lambda function that runs every minute, assumes a role in each workload account, and pulls new events from the default bus of that account.
- E. In every workload account and in each of the two Regions, create a rule that matches the security events and uses the ARN of the central bus as its target, together with an IAM role that allows `events:PutEvents` on that bus.

**4.** A company is breaking a monolith into services owned by three product teams, each with its own AWS account. Team A runs services on Amazon ECS with AWS Fargate, Team B runs AWS Lambda functions, and Team C runs pods on Amazon EKS. The accounts were created independently, and two of the VPCs use the same 10.0.0.0/16 CIDR block, so no network connectivity exists between them. The services must call each other by name over HTTPS. The security team requires that each service accepts calls only from specific caller IAM roles, and it wants request-level logs and metrics. The solution must not require re-addressing the VPCs or managing proxy sidecars. Which solution should the solutions architect recommend?

- A. Attach the three VPCs to a Transit Gateway that is shared through AWS RAM, and register every service in an Amazon ECS Service Connect namespace that the accounts share. Use security group rules to limit which callers can reach each service.
- B. Migrate the services to AWS App Mesh in a mesh that is shared across the three accounts. Represent the Lambda functions, ECS tasks, and EKS pods as virtual nodes, and verify callers with mutual TLS between the Envoy proxies.
- C. Put each service behind a Network Load Balancer, publish it as an AWS PrivateLink endpoint service, and create interface endpoints in the consumer VPCs. Implement the caller checks and the request logging in the code of each service.
- D. Create an Amazon VPC Lattice service network, share it through AWS RAM, and associate each VPC with it. Register each service as a Lattice service, and apply IAM auth policies to the service network and to each service.

**5.** An e-commerce company processes order-confirmation tasks with an AWS Lambda function that is invoked from an Amazon SQS standard queue. Each invocation writes to an Amazon Aurora PostgreSQL cluster. During flash sales the backlog grows to several million messages, Lambda scales out quickly, and Aurora CPU saturates, which causes write timeouts. Load tests show that the database stays healthy at about 40 concurrent writers. Messages must not be lost or moved to the dead-letter queue (DLQ) merely because the database is busy, and the team wants the lowest operational overhead. Which solution meets these requirements?

- A. Set the reserved concurrency of the function to 40 and keep a DLQ with `maxReceiveCount` set to 5 on the queue.
- B. Set the maximum concurrency of the function's SQS event source mapping to 40, and leave the queue settings unchanged.
- C. Buy provisioned concurrency of 40 for the function alias and keep the default event source mapping settings.
- D. Increase the visibility timeout of the queue to 12 hours so that messages stay hidden until the database has recovered.

**6.** A B2B SaaS provider runs a pooled multi-tenant application. An Amazon API Gateway REST API fronts Lambda functions that store the data of all tenants in a single Amazon DynamoDB table whose partition keys are prefixed with the tenant ID. Users sign in through an Amazon Cognito user pool that is federated with each customer's identity provider. A penetration test showed that a bug in application code could let an authenticated user of one tenant read the items of another tenant. The provider wants a control that keeps working even if the application code filters data incorrectly, without moving to one table per tenant. Which combination of changes will meet these requirements? (Choose TWO.)

- A. Add a pre token generation Lambda trigger to the user pool that writes a `tenant_id` claim from a trusted tenant registry, and have the backend derive the tenant only from the verified token.
- B. Add a custom attribute `custom:tenantId` that the app client may write during sign-up, include it in the ID token, and have the backend read the attribute as the tenant ID for each request.
- C. In the backend, assume a role whose policy limits `dynamodb:LeadingKeys` to the tenant ID that is passed as a session tag, and use the temporary credentials for every DynamoDB call.
- D. Create a global secondary index for each tenant, list the index ARNs in the policy of the Lambda execution role, and have the functions query the index of the tenant that is being served.
- E. Enable DynamoDB point-in-time recovery and CloudTrail data events for the table, and raise a CloudWatch alarm for the security team when an item that belongs to another tenant is read.

**7.** A German insurer runs a claims-summarization application in eu-central-1 that calls Amazon Bedrock through an EU geographic inference profile for a foundation model. Policy requires that prompts and responses are never processed outside the European Union. The company wants to keep paying on-demand per-token prices and needs the extra throughput that cross-Region inference provides. The governance team applied an SCP to the application OU that denies all actions when `aws:RequestedRegion` is not eu-central-1. Since then, a growing share of `InvokeModel` calls fail with AccessDenied errors, even though the IAM role allows `bedrock:InvokeModel`. The SCP must continue to block API activity in every Region outside the EU. Which solution restores availability while keeping processing inside the EU?

- A. Call `GetInferenceProfile` to list the destination Regions of the profile, and change the SCP to allow those EU Regions while still denying all Regions outside the EU.
- B. Switch the application to a global inference profile so that Bedrock can route each request to any Region with available capacity, and update the SCP to allow the global requests.
- C. Add `bedrock:InvokeModel` to the `NotAction` list of the SCP so that the action is exempt from the Region condition, and keep the EU inference profile in the application.
- D. Purchase Provisioned Throughput for the model in eu-central-1, and call the provisioned model so that no cross-Region routing occurs and the SCP can stay unchanged.

**8.** A media analytics company hosts a custom computer-vision model on Amazon SageMaker AI. The model needs a GPU. Customers upload video files of up to 600 MB, and the model takes between 5 and 25 minutes to process each file. Uploads arrive in bursts during business hours, and the endpoint is idle most nights and weekends. Results must be returned shortly after each upload, but the application does not need a synchronous response; it must be notified when a result is ready. The company wants to avoid paying for GPU instances while there is no work. Which inference option meets these requirements MOST cost-effectively?

- A. A real-time inference endpoint on GPU instances with target tracking auto scaling and a minimum capacity of one instance.
- B. A Serverless Inference endpoint with 6 GB of memory and provisioned concurrency that is scheduled for business hours.
- C. A batch transform job on GPU instances that an Amazon EventBridge schedule starts once every hour to process the files uploaded to Amazon S3.
- D. An asynchronous inference endpoint that scales to zero instances when its queue is empty, with Amazon SNS completion notifications.

**9.** A legal-technology company must generate summaries and classification labels for about 3 million archived contracts by using a foundation model on Amazon Bedrock. The input documents are already stored in Amazon S3. The job runs once per quarter, results are needed within 24 hours, and no user waits for individual responses. The model does not need to be customized, and the company wants the lowest possible cost. Which approach is MOST cost-effective?

- A. Purchase Provisioned Throughput for the model with a one-month commitment, and send `InvokeModel` requests from a fleet of AWS Fargate tasks that read the contracts from Amazon S3.
- B. Call the Converse API with the priority service tier from a fleet of AWS Fargate tasks so that the work completes as fast as possible, and write the results to Amazon S3.
- C. Split the prompts into JSONL files in Amazon S3, run them as Amazon Bedrock batch inference jobs that write to Amazon S3, and use EventBridge to track completion.
- D. Use on-demand `InvokeModel` calls with cross-Region inference, and parallelize the requests over the S3 objects with an AWS Step Functions Distributed Map state.

**10.** A retailer is connecting two on-premises data centers to 35 VPCs in 12 AWS accounts in us-east-1. The VPCs are attached to a Transit Gateway that is owned by the network account. The workloads need a design that survives the loss of an entire AWS Direct Connect location and meets a 99.99% availability objective. The security team also requires that traffic automatically falls back to an encrypted path if all Direct Connect paths fail, without any manual route changes. Which design meets these requirements?

- A. Order a link aggregation group (LAG) of four 10 Gbps dedicated connections at a single Direct Connect location. Attach a private virtual interface directly to the Transit Gateway, and add a BGP-based Site-to-Site VPN to the Transit Gateway as backup.
- B. Order two dedicated connections on separate devices at each of two Direct Connect locations. Use transit virtual interfaces to a Direct Connect gateway that is associated with the Transit Gateway, and add a BGP-based Site-to-Site VPN that advertises the same prefixes.
- C. Order two dedicated connections at each of two Direct Connect locations, create a public virtual interface on each, and build IPsec VPN tunnels over them to the Transit Gateway. Remove all other connectivity so that every path is encrypted.
- D. Order two dedicated connections at the same Direct Connect location on separate devices and create a transit virtual interface on each. Add a Site-to-Site VPN that advertises more specific prefixes than the Direct Connect paths so that failover is immediate.

**11.** A logistics company runs a Java and .NET fleet-tracking platform whose components exchange messages through Apache ActiveMQ in its own data center, using OpenWire and AMQP 1.0 clients. The company is migrating the application servers to AWS over six months, in waves, and cannot modify the client libraries or the message formats during the migration. Components on premises and components on AWS must keep exchanging messages throughout the migration, and the team wants a managed broker with Multi-AZ availability. Which approach meets these requirements with the LEAST application change?

- A. Create an Amazon MQ for ActiveMQ broker in active/standby mode across two Availability Zones, link it to the on-premises broker as a network of brokers, and move clients in waves.
- B. Replace ActiveMQ with Amazon SQS FIFO queues and Amazon SNS FIFO topics, rewrite the clients to use the AWS SDK, and let on-premises components reach the queues through interface VPC endpoints.
- C. Deploy a Multi-AZ Amazon MSK cluster, use MSK Connect with an ActiveMQ source connector to mirror messages to Kafka topics, and have the migrated AWS workloads consume from those topics with Kafka clients.
- D. Create an Amazon EventBridge event bus and an EventBridge Pipe that reads from the on-premises ActiveMQ broker, and use rules on the bus to route the messages to the migrated components on AWS.

**12.** A semiconductor manufacturer needs to run an inference service that analyzes images from factory-floor cameras and must return a result within 8 ms. A customer contract prohibits storing the images or any block storage volumes outside the factory. The plant has no staff to maintain servers, and the company wants AWS to deliver, install, monitor, and replace the hardware while it keeps using the same EC2 and EKS APIs that it uses in the Region. The plant's WAN link to the Region goes down for several hours a few times per year, and workloads that are already running must continue during those outages. Which solution should the solutions architect choose?

- A. Deploy the workload on Amazon EC2 instances in an AWS Local Zone in the nearest metro area, and connect the plant to the Local Zone with AWS Direct Connect.
- B. Install Amazon EKS Hybrid Nodes on servers that the company buys for the plant, join them to an Amazon EKS cluster in the Region, and keep the images on local disks.
- C. Install an AWS Outposts rack at the plant, run the workload on Amazon EC2 or an Amazon EKS local cluster on the Outpost, and use EBS volumes on the Outpost.
- D. Run Amazon ECS Anywhere on company-owned servers at the plant, register them as external instances with a cluster in the Region, and keep the images on local disks.

**13.** A company operates 60 VPCs in 25 accounts, all attached to a single Transit Gateway in us-east-1 that uses the default route table. Production VPCs must not be able to reach non-production VPCs. Both environments must reach a shared-services VPC (DNS and package mirrors) and the on-premises network over a Direct Connect gateway attachment. New VPCs are onboarded every week, and the network team wants the segmentation to be enforced centrally with the fewest changes per new VPC. Which solution meets these requirements?

- A. In every production VPC, add security group rules that deny the CIDR ranges of the non-production VPCs. Keep the ranges in a managed prefix list that the rules reference, and have the VPC owners add the same rules to each production VPC that is onboarded.
- B. Keep the default route table for all attachments, and add a blackhole static route for each non-production CIDR range so that traffic to those VPCs is dropped. Add another blackhole route for each non-production VPC that is onboarded later.
- C. Replace the Transit Gateway with VPC peering between each spoke VPC and the shared-services VPC. Associate the Direct Connect gateway with a virtual private gateway in the shared-services VPC, and route on-premises traffic from the spokes through that VPC.
- D. Disable default association and propagation. Associate each spoke with a Prod or NonProd route table, and shared services and Direct Connect with a Shared table. Propagate shared services and Direct Connect into Prod and NonProd, and all spokes into Shared.

**14.** A financial services company has 80 VPCs in 30 accounts that are connected through a Transit Gateway. Compliance requires that all outbound internet traffic and all VPC-to-VPC traffic is inspected by a stateful firewall that can allow only approved domain names (based on TLS SNI) and apply intrusion prevention signatures. A central egress VPC with NAT gateways is already attached to the Transit Gateway. The network team is small. It does not want to build, patch, or scale firewall appliances or maintain a dedicated inspection VPC, and it wants one policy that is managed centrally. Which solution meets these requirements with the LEAST operational overhead?

- A. Deploy third-party firewall appliances in an Auto Scaling group behind a Gateway Load Balancer in an inspection VPC, and route traffic from the Transit Gateway through Gateway Load Balancer endpoints in each Availability Zone.
- B. Create an AWS Network Firewall firewall with a stateful domain-list rule group and AWS managed intrusion prevention rules, attach it to the Transit Gateway as a network function attachment, and route the spoke traffic to it.
- C. Configure Amazon Route 53 Resolver DNS Firewall with a domain allow list, associate the rule group with every VPC through AWS Firewall Manager, and add network ACLs that deny all other outbound traffic from the spokes.
- D. Build an inspection VPC with AWS Network Firewall endpoints in each Availability Zone, attach the VPC to the Transit Gateway without appliance mode enabled, and define the domain and intrusion prevention rules in one firewall policy.

**15.** A SaaS provider exposes a REST API and a WebSocket API to enterprise customers. The APIs run behind Application Load Balancers in us-east-1 and eu-west-1 in an active-active configuration. Several customers restrict outbound traffic with firewall rules that allow only a small, fixed set of destination IP addresses, and they will not accept a list of IP ranges that changes. The availability target requires that traffic fails over to the healthy Region within about one minute, regardless of DNS caching in customers' resolvers. Responses are dynamic and cannot be cached. Which solution meets these requirements?

- A. Create an AWS Global Accelerator standard accelerator with a TCP 443 listener and an endpoint group for the ALB in each Region, and give customers its two static IP addresses.
- B. Create Amazon Route 53 latency-based CNAME records for both ALBs with health checks and a TTL of 10 seconds, and give customers the DNS name to use in their firewall rules.
- C. Create an Amazon CloudFront distribution with caching disabled and an origin group that contains both ALBs, and publish the CloudFront IP address ranges to customers.
- D. Assign Elastic IP addresses to a Network Load Balancer in each Region that forwards to the ALB, and use Route 53 failover records with health checks to select the healthy Region.

**16.** A fintech company ingests change data capture (CDC) events from many operational databases into an Amazon S3 data lake. A nightly job rewrites whole Parquet partitions to apply updates and deletes, so the data is stale for most of the day. A new regulation also requires that the records of a customer who asks for erasure are deleted within 72 hours without rewriting the full dataset. Analysts query the data with Amazon Athena and Amazon Redshift. The platform team wants to stop running its own compaction and snapshot-cleanup jobs. Which solution meets these requirements with the LEAST operational overhead?

- A. Keep the Parquet layout in a general purpose bucket, enable S3 Versioning, and tag the objects that contain the records to be erased. Use S3 Lifecycle rules with a tag filter to expire those objects and their noncurrent versions.
- B. Convert the lake to AWS Lake Formation governed tables, use their transaction API to apply the CDC updates and deletes, and rely on the automatic compaction of governed tables to keep the Athena queries efficient.
- C. Load the CDC events into a provisioned Multi-AZ Amazon Redshift cluster, apply the updates and deletes to Redshift tables with `MERGE`, and run a daily `UNLOAD` to Amazon S3 so that the Athena users can query a Parquet copy of the data.
- D. Store the data as Apache Iceberg tables in Amazon S3 Tables, apply the CDC with `MERGE` and `DELETE` through Athena or Spark, and rely on automatic maintenance with snapshot and unreferenced-file retention shortened to meet the deadline.

**17.** An online ticketing company is building the event catalog and seat-hold service for a new platform. Reads and writes are by known key (event ID and seat ID) and need single-digit millisecond latency. Traffic is idle for days and then jumps by 100 times within minutes when popular events go on sale, and the team does not want to plan capacity or manage servers. Business analysts also need near-real-time SQL reporting with joins across the seat data and other datasets, and this reporting workload must not affect the performance of the operational store. Which combination of services meets these requirements? (Choose TWO.)

- A. Amazon DynamoDB in on-demand capacity mode as the operational store for the catalog and seat holds.
- B. Amazon Aurora PostgreSQL with Aurora Auto Scaling read replicas as the operational store.
- C. Amazon ElastiCache for Valkey as the primary data store, with daily snapshots to Amazon S3.
- D. A zero-ETL integration from DynamoDB to Amazon Redshift for the analytics workload.
- E. Amazon QuickSight direct queries that run `Scan` operations against the DynamoDB table during business hours.

**18.** A visual-effects studio renders frames on a cluster of 400 Amazon EC2 compute-optimized Linux instances. The source assets (about 300 TB) are stored in Amazon S3. Each render job reads many large files with high parallel throughput and needs sub-millisecond latency, and it writes the finished frames back to S3. The studio needs the shared file system only for the duration of a project, which lasts several weeks, and wants to minimize storage cost. S3 remains the source of truth, so the file system does not need to provide extra data durability. Which storage design is MOST cost-effective?

- A. Amazon EFS with Elastic throughput and the Standard storage class, mounted on all instances and filled from S3 by AWS DataSync before each job.
- B. An Amazon FSx for NetApp ONTAP Multi-AZ file system with capacity pool tiering, mounted over NFS and filled from S3 by AWS DataSync at the start of the project.
- C. An Amazon FSx for Lustre scratch file system linked to the S3 bucket by a data repository association that lazy-loads files and exports frames to S3.
- D. Amazon EBS io2 Block Express volumes with Multi-Attach enabled across the 400 instances, filled from S3 at the start of the project.

**19.** The central data platform account of a retail group owns an Amazon S3 data lake that is cataloged in the AWS Glue Data Catalog. Fourteen business-unit accounts in the same AWS Organization must query curated tables with Amazon Athena. The tables contain PII columns that only analysts with an approved role in each business unit may see, and the PII columns differ from table to table. The platform team wants to grant access by data classification rather than table by table, does not want to copy data, and wants each business unit to decide which of its own users get access. Which combination of actions meets these requirements? (Choose TWO.)

- A. Create an S3 bucket policy that allows each business-unit account to read the curated prefixes, and use Athena workgroups in each account to hide the PII columns from users without an approved role.
- B. Use scheduled AWS Glue ETL jobs to write a copy of each table with the PII columns masked to an S3 bucket in each business-unit account, and catalog the copies there for Athena.
- C. Register the S3 locations with AWS Lake Formation, assign LF-Tags such as `classification=pii` to databases, tables, and columns, and grant LF-tag expressions to the business-unit accounts or OU through AWS RAM.
- D. Share the Glue Data Catalog with a catalog resource policy that grants `glue:GetTable` to the organization, and filter the PII columns with IAM policies in each business-unit account.
- E. In each business-unit account, create resource links to the shared databases, and have the data lake administrator of that account grant permissions on them to its own IAM principals.

**20.** A company with 140 AWS accounts uses AWS IAM Identity Center with Okta as the external identity provider. Okta provisions users and groups to Identity Center by using SCIM. Exactly one year after the integration was configured, the security team notices that new hires do not appear in Identity Center and that group membership changes made in Okta over the past two weeks are not reflected. Users who already exist can still sign in through the AWS access portal. No changes were made to the SAML application or to any permission set. What is the MOST likely cause, and what should the team do?

- A. The SAML signing certificate in the Okta application has expired. Upload the new metadata file to Identity Center.
- B. The SCIM access token has expired. Generate a new token in Identity Center and update the provisioning configuration in Okta.
- C. Permission sets must be re-provisioned after group changes. Re-provision every permission set to the 140 accounts.
- D. The Identity Center directory is out of sync with AWS Organizations. Run a directory sync from the Organizations console of the management account.

**21.** A software company wants application teams to create the IAM roles for their own Lambda functions and Amazon ECS tasks without raising a ticket. The security team insists that no role created this way can ever have more permissions than a defined baseline (access only to the team's own S3 prefixes and DynamoDB tables, and no IAM or Organizations actions), even if a developer attaches the `AdministratorAccess` managed policy to the role. Developers must not be able to remove or edit the baseline mechanism. Which solution meets these requirements?

- A. Attach an SCP to the OU of the application accounts that allows only Amazon S3 and Amazon DynamoDB actions in place of the default `FullAWSAccess` policy, and let developers create roles and attach any managed policy to them.
- B. Give developers `iam:CreateRole` and `iam:AttachRolePolicy`, keep the role definitions in a Git repository, and use IAM Access Analyzer policy validation in the CI/CD pipeline to reject changes that contain over-permissive policies.
- C. Create a permissions boundary policy for the baseline. Let developers create roles and attach or put role policies only when `iam:PermissionsBoundary` equals its ARN, and explicitly deny removing the boundary or editing the policy.
- D. Require developers to pass a session policy that restricts the session to the baseline permissions every time Lambda or Amazon ECS assumes one of the new roles, and review the role sessions in AWS CloudTrail for exceptions.

**22.** A manufacturer runs 300 on-premises servers that upload production data to Amazon S3 by using IAM user access keys stored in configuration files. The keys have not been rotated in years. The company operates an internal public key infrastructure (a Microsoft enterprise CA) that already issues an X.509 certificate to every server. The security team requires short-lived credentials, per-server attribution in AWS CloudTrail, and no long-term secrets on the servers. The solution must not depend on an AWS Systems Manager hybrid activation. Which combination of steps will meet these requirements? (Choose TWO.)

- A. Rotate the IAM user access keys every 30 days with an AWS Lambda function, store the new keys in AWS Secrets Manager, and have each server copy its key to the configuration file.
- B. Create an IAM Roles Anywhere trust anchor for the internal CA certificate and a profile for an IAM role that trusts `rolesanywhere.amazonaws.com` with conditions on the certificate subject.
- C. Create an Amazon Cognito identity pool that accepts the server certificates as an authentication provider, and have each server exchange its certificate for temporary credentials.
- D. Configure the AWS SDK profile on each server with a `credential_process` that calls `aws_signing_helper` with the certificate and private key of the server.
- E. Register the servers as Systems Manager managed instances through a hybrid activation, and use the temporary credentials of the SSM Agent in the upload scripts.

**23.** A company runs 30 project teams in a single AWS account. The company uses IAM Identity Center with an external identity provider that supplies a `Project` attribute for each user. Today the security team maintains 30 nearly identical permission sets, one per project, with resource ARNs hard-coded to that project's resources. Every resource carries a `Project` tag. The company wants one permission set that lets engineers manage only the resources that are tagged with their own project, and it must prevent engineers from gaining access to other projects by changing tags. Which solution meets these requirements?

- A. Enable attributes for access control and map `Project` to a session tag. In one permission set, allow actions when `aws:ResourceTag/Project` equals `${aws:PrincipalTag/Project}`, and deny changes to the `Project` tag key.
- B. Generate the 30 permission sets from an infrastructure as code template that takes the project name as a parameter, and have a pipeline re-provision all of them whenever a project is added or changes.
- C. Create one permission set, and have the access portal pass a session policy at sign-in that is built from the `Project` attribute and restricts the session to the resources of the engineer's project.
- D. Create one permission set that allows all actions on resources that have a `Project` tag, and use an AWS Config rule with an Amazon SNS topic to alert the security team to cross-project access after the fact.

**24.** A data engineering account (Account B) runs an AWS Glue job that reads objects from an Amazon S3 bucket in the data producer account (Account A). The bucket policy in Account A already allows the Glue job role in Account B to read the objects. The job fails with an AWS KMS access denied error when it reads objects that are encrypted with SSE-KMS by using a customer managed key in Account A. The security team does not want to grant use of the key to more principals than necessary. What should a solutions architect do?

- A. Re-encrypt the objects with the AWS managed key `aws/s3` in Account A, edit the key policy to share that key with Account B, and allow `kms:Decrypt` in the IAM policy of the Glue job role.
- B. Add a statement to the bucket policy in Account A that allows `kms:Decrypt` and `kms:DescribeKey` for the Glue job role, and keep the key policy and the IAM policy of the role unchanged.
- C. Add an IAM policy to the Glue job role in Account B that allows `kms:Decrypt` on the key, and make no change in Account A because the bucket policy already trusts the role.
- D. In Account A, allow the Glue job role to call `kms:Decrypt` and `kms:DescribeKey` in the key policy. In Account B, allow the role `kms:Decrypt` on the full key ARN in an IAM policy.

**25.** A payments processor must generate and store its card-issuing master keys in single-tenant hardware security modules (HSMs) that are validated at FIPS 140-2 Level 3 or FIPS 140-3 Level 3, where only the company's own staff can manage the keys and the HSM users. The application is a Java service that uses the Java Cryptography Extension (JCE) provider interface, and the HSM service must remain available if an Availability Zone fails. The keys do not need to be used by other AWS services. Which solution meets these requirements?

- A. AWS KMS customer managed keys with key policies that restrict administration to the company's staff, and multi-Region keys for availability.
- B. An AWS CloudHSM cluster with at least two HSMs in different Availability Zones, accessed through the JCE provider, with HSM users managed by the company.
- C. An AWS CloudHSM cluster with a single HSM, accessed through the JCE provider, using automatic cluster backups to recover from an Availability Zone failure.
- D. An AWS KMS external key store that is backed by an HSM in the company's data center and accessed through a highly available XKS proxy.

**26.** A healthcare SaaS company encrypts sensitive fields on the client side by using the AWS Encryption SDK with an AWS KMS key before it writes the data to Amazon DynamoDB. The table is replicated between us-east-1 and us-west-2 with global tables for disaster recovery. During DR tests, the company found that fields written in us-east-1 cannot be decrypted in us-west-2 without a call to AWS KMS in us-east-1, which would be unavailable during a real Regional event. The company can use a new KMS key for data that it writes from now on, and a separate project will migrate the existing items. For newly written data, the application in either Region must be able to decrypt it without any cross-Region call and without re-encrypting it after replication. What should the solutions architect do?

- A. Enable automatic rotation on the existing single-Region key, copy the key ARN to the application configuration in us-west-2, and allow the us-west-2 role in the key policy.
- B. Create a separate customer managed key in us-west-2, and run a Lambda function that decrypts new items as they replicate and re-encrypts them under the us-west-2 key.
- C. Create a multi-Region primary key in us-east-1 and replicate it to us-west-2. Encrypt new data with this key, and have the application decrypt with the key in its own Region.
- D. Remove the client-side encryption and rely on DynamoDB server-side encryption with AWS owned keys, which are automatically available in both Regions.

**27.** A company has an existing AWS Organization with 45 accounts that were created manually. The company wants a governed multi-account environment with preventive and detective guardrails and automated account provisioning. The platform team standardizes on Terraform and Git, requires that every new account request goes through a pull request with a reviewable history, and wants account-specific customizations to run automatically after an account is created. The team wants to avoid building the landing zone from scratch. Which solution meets these requirements with the LEAST operational overhead?

- A. Set up AWS Control Tower in the existing organization, enroll the existing accounts, and deploy Account Factory for Terraform (AFT) in a dedicated account, with account requests as Terraform files in Git.
- B. Build a custom landing zone in which AWS CodeBuild jobs apply Terraform files from Git, call the AWS Organizations API to create the accounts, and attach SCPs and AWS Config rules to each OU.
- C. Set up AWS Control Tower, use the built-in Account Factory through the AWS Service Catalog console, and have requesters submit a ticket that the platform team reviews for each new account.
- D. Set up AWS Control Tower and deploy Customizations for AWS Control Tower (CfCT), which creates the accounts from a manifest file in the repository and customizes them by using Terraform modules.

**28.** A network account in an AWS Organization owns a Transit Gateway. More than 120 member accounts, organized in OUs, must be able to attach their VPCs to it. The security team does not want account owners to accept invitations, and accounts that join those OUs later must receive access automatically. Trusted access for AWS RAM was enabled by using the Organizations console, but when the network team creates a resource share, the RAM console does not offer the organization or its OUs as principals. Which combination of actions resolves the problem? (Choose TWO.)

- A. Send a resource share invitation from AWS RAM to every member account, and ask the account owners to accept it in the RAM console.
- B. Attach a resource-based policy to the Transit Gateway that allows access when `aws:PrincipalOrgID` matches the organization ID.
- C. From the management account, enable sharing with AWS Organizations in AWS RAM (`enable-sharing-with-aws-organization`).
- D. Recreate the resource share in the network account, and list the account IDs of all 120 member accounts as the principals.
- E. In the network account, create a resource share for the Transit Gateway with the ARNs of the OUs (or of the organization) as principals.

**29.** A company with 90 accounts in an AWS Organization must continuously verify that Amazon S3 buckets are encrypted and not publicly accessible, and it must automatically remediate non-compliant buckets. The security team needs to see the compliance results in one place. The company wants to avoid using the management account for day-to-day operations, and new accounts must be covered automatically. AWS Config is already enabled in all accounts and Regions in use. Which solution meets these requirements with the LEAST operational overhead?

- A. Create an organization-wide AWS Config aggregator in the management account, deploy the S3 managed rules to the member accounts from the aggregator, and start the automatic remediation of non-compliant buckets from the aggregated view.
- B. Deploy an AWS CloudFormation StackSet from the management account that creates the Config rules and a remediation Lambda function in each account, and trigger it for new accounts with a custom EventBridge rule.
- C. Use AWS CloudTrail Lake queries across the organization to detect bucket policy changes, run a scheduled Lambda function in each account to remediate the buckets, and send the results to a central dashboard.
- D. Make a Security account the delegated administrator for AWS Config, deploy an organization conformance pack with the S3 rules and Systems Manager Automation remediation, and view compliance in an organization aggregator there.

**30.** A company uses AWS Control Tower with OUs named Production and Sandbox. Developers deploy infrastructure to Production through AWS CloudFormation. The security team wants to (1) reject any CloudFormation deployment that would create an unencrypted Amazon EBS volume, by evaluating the template before any resource is provisioned, and (2) find the unencrypted EBS volumes that already exist in the Production OU and show them on the Control Tower dashboard. Which combination of controls should the team enable on the Production OU? (Choose TWO.)

- A. A detective control that blocks the creation of non-compliant resources when it detects them while a stack is being deployed.
- B. A proactive control that evaluates the CloudFormation template for EBS encryption by using CloudFormation Hooks.
- C. A proactive control that scans the existing EBS volumes in the OU and reports non-compliance on the Control Tower dashboard.
- D. A detective control, implemented as an AWS Config rule, that evaluates the EBS volumes that exist in the OU.
- E. An elective guidance control that applies to every OU automatically, so no control has to be enabled.

**31.** A company with 200 accounts in AWS Organizations wants to enable AWS Security Hub CSPM with the CIS AWS Foundations Benchmark in all accounts and in the three Regions it uses. The security team wants a central view of findings and security scores in one Region, automatic enablement for accounts that are created in the future, and one consistent configuration that is managed centrally. AWS Config recording is already enabled in all accounts and Regions. Which approach is recommended with the LEAST operational overhead?

- A. Enable Security Hub CSPM and the CIS standard manually in each account and Region, invite each account as a member of the Security account, and repeat the steps for every new account.
- B. Designate a delegated administrator for Security Hub CSPM, enable cross-Region aggregation to a home Region, and attach a Security Hub CSPM policy that enables the CIS standard to the organization root.
- C. Deploy AWS Config conformance packs for the CIS benchmark in every account and Region, and send the evaluation results to an S3 bucket in the Security account for reporting with Amazon Athena.
- D. Enable Security Hub CSPM and the CIS standard in the management account only, turn on cross-Region aggregation, and rely on the organization trail to collect the findings of the member accounts.

**32.** A healthcare company stores protected health information (PHI) in an Amazon S3 bucket in a workload account of its AWS Organization. Compliance requires that: the security team can see every use of the encryption key and can disable the key instantly; no principal outside the organization can access the data even if a developer misconfigures a bucket policy; and every read of a PHI object is recorded for audits. Which combination of steps will meet these requirements? (Choose THREE.)

- A. Encrypt the objects with SSE-KMS by using a customer managed key whose key policy separates the key administrators from the key users.
- B. Rely on the default SSE-S3 encryption, and enable S3 server access logging on the bucket with a separate log bucket as the target.
- C. Attach a resource control policy (RCP) that denies S3 actions when `aws:PrincipalOrgID` is not the organization ID, excluding AWS service principals.
- D. Attach an SCP to the workload OU that denies `s3:PutBucketPolicy` and `s3:PutBucketAcl` to every principal except the security role.
- E. Enable AWS CloudTrail data events for the bucket and deliver the logs to a bucket in the Log Archive account.

**33.** A bank uses Amazon Bedrock in 12 workload accounts, all in eu-west-1. Regulators require that the full prompts and responses of every model invocation are retained for 7 years in an immutable store that belongs to a central Log Archive account in the same Region, and that the logs show which IAM principal made each call. The bank wants a design that needs the least custom code. What should the solutions architect recommend?

- A. Enable CloudTrail management events in each account. CloudTrail records the full prompts and responses, so deliver them with an organization trail to a Log Archive bucket that has S3 Object Lock enabled.
- B. Enable model invocation logging in each workload account, set the destination to an S3 bucket in the Log Archive account that has S3 Object Lock enabled, and allow Amazon Bedrock in the bucket policy.
- C. Enable model invocation logging in each workload account with a KMS-encrypted S3 destination in the same account. Use same-Region replication to a Log Archive bucket that has S3 Object Lock enabled.
- D. Enable model invocation logging to Amazon CloudWatch Logs in each account, and write a Lambda function that exports the log events every hour to an S3 bucket in the Log Archive account.

**34.** A healthcare technology company is preparing for an external HIPAA and SOC 2 audit. The company has 80 accounts in AWS Organizations and will store PHI in AWS services in all of them. The auditor requests (1) the SOC 2 report of AWS, (2) evidence that the company has a business associate agreement (BAA) with AWS that covers every current and future account, and (3) continuous evidence that the company's own resource configurations meet HIPAA-aligned controls. The company has not used AWS Audit Manager before. Which combination of steps meets these requirements? (Choose TWO.)

- A. From the management account, use AWS Artifact to accept the BAA on behalf of the organization and to download the SOC 2 report.
- B. Use AWS Artifact in each of the 80 accounts to accept the BAA individually, and download the SOC 2 report from each account for the auditor.
- C. Deploy an organization conformance pack from a HIPAA best-practices template, and enable AWS Security Hub CSPM standards for configuration evidence.
- D. Register the Security account as the delegated administrator for AWS Artifact, and use it to accept the BAA and download the SOC 2 report.
- E. Create an AWS Audit Manager assessment from the HIPAA framework in each account, and export the assessment reports for the auditor.

**35.** A broker-dealer must store trade confirmations in Amazon S3 so that nobody, including the root user of the account, can alter or delete them for 7 years. The objects must be encrypted with a customer managed AWS KMS key to support audits, and the data may be accessed only from the company's VPCs through a gateway endpoint. Which configuration meets these requirements?

- A. Turn on S3 Object Lock in compliance mode with a 7-year default retention. Use SSE-KMS with a customer managed key, and add a bucket policy that denies requests from outside the gateway VPC endpoint.
- B. Turn on S3 Object Lock in governance mode with a 7-year default retention, and grant `s3:BypassGovernanceRetention` only to the security role. Use SSE-KMS with a customer managed key and a bucket policy for the gateway VPC endpoint.
- C. Turn on S3 Versioning with MFA Delete, and add a lifecycle rule that moves the objects to S3 Glacier Deep Archive after one day. Use SSE-KMS with a customer managed key and a bucket policy for the gateway VPC endpoint.
- D. Store the data in an S3 Glacier vault that has a Vault Lock policy, which denies archive deletion for 7 years. Encrypt the archives with SSE-S3, and restrict access with a vault access policy.

**36.** A global bank has 60 AWS accounts that call Amazon Bedrock in us-east-1 and eu-central-1. A central AI governance team created a guardrail with content filters, denied topics, and sensitive information filters. The bank requires that this guardrail is applied to every `InvokeModel` and `Converse` call in all 60 accounts, without any change to the developers' application code, and that member accounts cannot weaken it. The governance team wants the LEAST operational overhead. Which solution meets these requirements?

- A. Create an SCP that denies `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream` unless the `bedrock:GuardrailIdentifier` condition key matches the guardrail ARN. Attach it to the organization root, and ask the developers to pass the guardrail ID in their calls.
- B. Run a script that calls `PutEnforcedGuardrailConfiguration` in each of the 60 accounts and in both Regions to turn on account-level enforcement of the guardrail. Schedule the script to run every week so that configuration drift is corrected.
- C. Share the DRAFT version of the guardrail with the organization through a resource-based policy, and set it as the default guardrail of every Bedrock agent. Use an SCP to stop member accounts from changing the configuration of the agents.
- D. In the management account, publish a numbered guardrail version in both Regions, and let the organization's roles call `bedrock:ApplyGuardrail` on it. Enable Bedrock policies in AWS Organizations, and attach one to the root that references the version for each Region.

**37.** A bank is building an AI agent that proposes wire transfers above $50,000 based on customer requests. Each proposed transfer must be approved by a duty manager before it is executed, and managers may take up to three days to respond. The bank needs a durable pause that does not consume compute while it waits, an audit trail of approvals, a safe default (no transfer) when nobody responds within 72 hours, and an approval link that works only for authenticated managers. Which combination of design choices meets these requirements? (Choose TWO.)

- A. Put the task token in an unauthenticated public API Gateway URL in the notification email so that a manager can approve with one click, and have the API call `SendTaskSuccess` with the token.
- B. Use an AWS Step Functions Standard workflow that sends the task token in a notification with `.waitForTaskToken`. Set a 72-hour timeout, and `Catch` `States.Timeout` to reject the transfer.
- C. Use an AWS Step Functions Express workflow with `.waitForTaskToken` so that the workflow is billed only for the duration of the requests, and log the executions to CloudWatch Logs for the audit trail.
- D. Use a Lambda function that polls an Amazon DynamoDB table every minute for the manager's decision, loops until a decision exists or 72 hours have passed, and then records the outcome in the table.
- E. Serve the approval page behind Amazon Cognito or the corporate identity provider. Have it call a Lambda function in the state machine's account that runs `SendTaskSuccess` or `SendTaskFailure`.

**38.** A contact-center company uses Amazon Bedrock to summarize customer calls. The application invokes the models with a guardrail whose sensitive information filter anonymizes email addresses and phone numbers, and the summaries shown to agents contain tags such as `{EMAIL}`. During an audit, the compliance team finds raw email addresses and phone numbers in the Amazon CloudWatch Logs group that receives the Bedrock model invocation logs. The company must keep invocation logging enabled for audit purposes. What explains the finding, and what should the company do?

- A. The guardrail masks only model responses. Extend the sensitive information filter to the input as well, publish a new guardrail version, and use that version in the application so that the logged prompts are masked.
- B. The guardrail version was never published, and the working draft does not mask logs. Create a numbered version, and reference that version in the application's model calls so that masking also applies to the model invocation logs.
- C. Invocation logs keep the original model input even when the guardrail intervenes. Protect the log group with a CloudWatch Logs data protection policy, a customer managed KMS key, strict access, and a set retention period.
- D. The logs are written before the guardrail runs for streaming calls. Switch the application from `ConverseStream` to `Converse` so that the guardrail finishes first and the masked content is logged.

**39.** A media company runs a steady fleet of Amazon EC2 m5 instances that process video around the clock in two Regions. Over the next 12 months the company will move part of the fleet to Graviton-based instances and shift its transcoding tasks from EC2 to AWS Fargate. Usage never falls below 300 vCPUs in any hour but reaches 700 vCPUs for about six hours on weekdays. The company's organization has 40 accounts under consolidated billing, and finance wants one central team to buy all commitments. Which approach provides the LARGEST discount while keeping the commitment usable during the planned changes?
- A. Purchase 3-year EC2 Instance Savings Plans for the m5 family in each Region, sized to the 700 vCPU peak, and purchase additional plans for the new instance families as the migration proceeds.
- B. Purchase 1-year Convertible Reserved Instances for the m5 instances and exchange them for Graviton-based Convertible Reserved Instances as workloads move, while the Fargate tasks run On-Demand.
- C. Purchase a 3-year Compute Savings Plan in the management account with an hourly commitment equal to the lowest sustained hourly spend, and keep the default discount sharing across all accounts.
- D. Purchase a 3-year Compute Savings Plan in the management account with an hourly commitment equal to the average hourly spend of the last 60 days, and add zonal capacity reservations to receive a discount on the peak hours.

**40.** An e-commerce company runs its order API on an Amazon EC2 Auto Scaling group behind an Application Load Balancer, with a target tracking policy on average CPU utilization. Every weekday between 08:00 and 10:00 traffic triples, and new instances need about eight minutes to warm up, so customers see elevated latency during the ramp. Unplanned marketing campaigns occasionally cause additional spikes. Separately, a nightly image-rendering service runs as Amazon ECS tasks on AWS Fargate; the tasks are idempotent, checkpoint progress to Amazon S3, and can tolerate being restarted. The company wants to reduce cost without degrading the customer-facing experience. Which actions should a solutions architect take? (Choose TWO.)
- A. Replace the target tracking policy with scheduled actions only, which hold the group at the weekday peak size from early morning until the end of the business day.
- B. Add scheduled actions that raise the minimum capacity shortly before 08:00 on weekdays and lower it after the peak, and keep target tracking for unplanned spikes.
- C. Move the order API Auto Scaling group to a mixed instances policy that runs entirely on Spot Instances from several instance types and Availability Zones.
- D. Run the rendering service with a capacity provider strategy that keeps a small base on FARGATE and places the remaining tasks on FARGATE_SPOT.
- E. Buy 3-year zonal Standard Reserved Instances in each Availability Zone for the number of order API instances that run at the weekday peak.

**41.** A software vendor distributes installers of 1–4 GB through Amazon CloudFront. The origin is an Application Load Balancer in front of Amazon EC2 instances in us-east-1, and customers are spread across Europe, Asia, and South America. Metrics show a good cache hit ratio at the edge, but the origin still receives many duplicate requests for newly released installers because each regional edge cache fetches the object separately. Origin compute and data-transfer costs are rising. The vendor wants to reduce origin load and cost without changing the application. Which solution is the MOST cost-effective?
- A. Enable Origin Shield in the AWS Region with the lowest latency to the origin, and remove unneeded query strings and headers from the cache key.
- B. Enable Origin Shield on the distribution and choose the AWS Region that is closest to the largest group of customers so that downloads start sooner.
- C. Create a separate CloudFront distribution for each continent and point each one at a regional copy of the origin to keep every cache small.
- D. Change the price class of the distribution to PriceClass_100 so that fewer edge locations request newly released installers from the origin.

**42.** A genomics company keeps 400 TB in an Amazon S3 bucket in us-east-1. Compliance requires a copy of the curated results in eu-west-1. The curated results sit under the curated/ prefix and total 30 TB, and they already exist in the bucket, which has versioning enabled. A recovery point objective of several hours is acceptable, and the copy is rarely read. The company wants to minimize replication cost. Which steps should the solutions architect take? (Choose TWO.)
- A. After the replication rule is created, run a one-time S3 Batch Replication job for the existing curated objects.
- B. Configure a replication rule for the whole bucket and add a lifecycle rule in the destination bucket that expires the non-curated objects after one day.
- C. Enable S3 Replication Time Control on the rule so that replication metrics and the 15-minute SLA are available for the audit.
- D. Configure a Cross-Region Replication rule filtered to the curated/ prefix, with S3 Glacier Instant Retrieval as the destination storage class.
- E. Configure Same-Region Replication into a bucket in a second account and rely on the separate blast radius to satisfy the Region requirement.

**43.** A European insurer built a claims-summarization application on Amazon Bedrock that invokes a foundation model in eu-central-1. During peak hours the application is throttled. GDPR requires that prompts and responses are processed only in EU Regions. The team wants more on-demand throughput without managing a second deployment, and it wants to avoid additional routing charges. Which solution meets these requirements?
- A. Invoke a global cross-Region inference profile for the model, because it is priced lower than the geographic profile and adds no routing charge.
- B. Deploy the application in eu-west-1 as well and, when requests are throttled, call the Bedrock endpoint in the other Region from the primary Region over an internet gateway.
- C. Purchase Provisioned Throughput for the model and associate it with a geographic cross-Region inference profile to absorb the peak traffic.
- D. Invoke the EU geographic cross-Region inference profile, and allow model invocation in all of its destination Regions in the IAM policies and SCPs.

**44.** A company has 120 AWS accounts in AWS Organizations. Each business unit owns several accounts. Shared platform costs for AWS Transit Gateway, NAT gateways, and AWS Support are incurred in a central networking account, where they cannot be tagged. Engineering teams use inconsistent tag keys such as costcenter and CostCenter. Finance wants a monthly showback report by business unit that accounts for 100% of the bill, including credits and the shared platform costs, with the LEAST operational effort. Which solution meets these requirements?
- A. Use an SCP to require a BusinessUnit tag when resources are created, activate the tag as a cost allocation tag, and group the monthly Cost Explorer report by that tag.
- B. Create an AWS Cost Category that maps linked accounts to business units, with a split charge rule that distributes the networking account's costs proportionally.
- C. Activate the AWS-generated aws:createdBy cost allocation tag in the management account, and group the monthly report by the IAM principal that created each resource.
- D. Attach a tag policy that standardizes the CostCenter key and its allowed values, and use the tag policy compliance report to allocate the bill.

**45.** A company uses AWS Organizations and wants to enforce a cost-allocation tagging standard. Requirements: (1) EC2 instances and EBS volumes must not be created unless the request includes a CostCenter tag, and (2) the only accepted CostCenter values come from an approved list, with the key spelled exactly as CostCenter. Existing untagged resources will be handled separately. Which combination of actions meets the requirements? (Choose TWO.)
- A. Deploy an AWS Config required-tags rule with an automatic remediation that adds CostCenter=Unassigned to resources that lack the tag.
- B. Define a tag policy for CostCenter and rely on its compliance report to block the creation of resources that have no tag.
- C. Attach an SCP that denies ec2:RunInstances and ec2:CreateVolume when the aws:RequestTag/CostCenter condition key is null.
- D. Create an IAM permissions boundary for each team that allows any tag value, and review the tag values weekly with Resource Groups.
- E. Attach a tag policy that defines the CostCenter key with the approved values and enable enforcement for the ec2:instance and ec2:volume resource types.

**46.** A SaaS company has development, staging, and production workloads in separate AWS accounts of one organization. Finance wants to (1) be alerted within a day when spend on any team's resources, identified by a cost allocation tag named Team, deviates from its normal pattern, together with the contributing service and account, and (2) automatically stop non-production EC2 instances when the forecasted monthly spend of the development account is expected to reach 90% of its budget. Which solution meets both requirements?
- A. Create AWS Budgets cost budgets with fixed monthly thresholds for each service and each value of the Team tag, and send the notifications to an Amazon SNS topic that publishes to the team's chat channel.
- B. Create a CloudWatch billing alarm on the EstimatedCharges metric in each account, and invoke an AWS Lambda function that stops the non-production instances when the alarm enters the ALARM state.
- C. Create a Cost Anomaly Detection monitor on the Team cost allocation tag with an Amazon SNS alert subscription, and a forecasted-cost budget in the development account with a budget action that stops the instances.
- D. Create a Cost Anomaly Detection monitor on the Team cost allocation tag and a forecasted-cost budget in the management account, and configure the budget action there to stop the EC2 instances in the development account.

**47.** A research institute stores 2 PB of genomic files, each between 100 MB and 5 GB, in Amazon S3 Standard. Some datasets are read daily for several weeks and then are untouched for months; others are suddenly re-analyzed years later. Analysts must be able to read any file within milliseconds at any time. The institute wants to avoid per-GB retrieval fees and does not want to manage lifecycle rules for each dataset. Which storage design is the MOST cost-effective?
- A. Create a lifecycle rule that moves objects to S3 Standard-IA after 30 days and to S3 Glacier Instant Retrieval after 120 days.
- B. Move the objects to S3 Intelligent-Tiering and use only the automatic tiers: Frequent Access, Infrequent Access, and Archive Instant Access.
- C. Move the objects to S3 Intelligent-Tiering and enable the optional Archive Access and Deep Archive Access tiers to maximize the savings.
- D. Use S3 Storage Lens to find cold prefixes each quarter, and transition those prefixes to S3 Glacier Flexible Retrieval with a lifecycle rule.

**48.** A company runs a production Aurora PostgreSQL cluster with one writer and two readers that are busy around the clock. I/O charges make up about 38% of the monthly Aurora bill. A second Aurora MySQL cluster is used only for testing during business hours and sits idle at nights and weekends, when all connections are closed. The company wants the largest cost reduction with minimal application changes and without a long-term commitment to an engine or instance class. Which solution meets these requirements?
- A. Switch the production cluster to Aurora I/O-Optimized, and convert the test cluster to Aurora Serverless v2 with a minimum capacity of 0 ACUs and an auto-pause delay.
- B. Buy 3-year reserved DB instances for the writer and readers of the production cluster, and stop the test cluster manually each evening.
- C. Convert the production cluster to Aurora Serverless v2 with a minimum of 8 ACUs, because Serverless v2 is billed per ACU-second and eliminates I/O charges.
- D. Keep the production cluster on Aurora Standard, add more Aurora Replicas to spread the reads and reduce I/O per instance, and keep the test cluster on provisioned instances.

**49.** A company runs 200 microservices on Amazon EKS and ships container logs to Amazon CloudWatch Logs, about 15 TB each month. Application ERROR logs feed metric filters that drive operational alarms. Verbose DEBUG and access logs, which make up 80% of the volume, are queried only a few times per quarter with CloudWatch Logs Insights during investigations. CloudWatch Logs ingestion is the largest line item on the bill. The company wants to cut cost while keeping the alarms working. Which solution is the MOST cost-effective?
- A. Change the log class of the existing verbose log groups from Standard to Infrequent Access (Essentials), and keep their current names, agent settings, and retention.
- B. Create new log groups in the Infrequent Access (Essentials) class for all container logs, and recreate the ERROR metric filters and alarms on them.
- C. Keep every log group in the Standard class, reduce the retention to one day, and use a subscription filter to archive everything to Amazon S3.
- D. Create new log groups in the Infrequent Access (Essentials) class for the verbose logs, and keep the alarm-driving logs in Standard class log groups.

**50.** A manufacturer plans to migrate about 900 VMware virtual machines, managed by two vCenter servers, and 40 bare-metal Linux servers to AWS. The migration team needs server inventory, utilization, and the network connections between servers so that it can group applications into migration waves. The security team prohibits installing any new software inside the VMware virtual machines but allows software on the bare-metal servers. The company is an existing user of AWS Application Discovery Service and AWS Migration Hub. Which approach meets these requirements?
- A. Install the AWS Application Discovery Agent on every VMware virtual machine and bare-metal server, and group the servers into applications in AWS Migration Hub.
- B. Deploy the Agentless Collector for each vCenter server, install the Discovery Agent on the bare-metal servers, and group the data in the Migration Hub home Region.
- C. Deploy only the Agentless Collector for both vCenter servers, because it also discovers physical servers on the same network by scanning the subnets.
- D. Run the AWS Migration Evaluator collector in the data center to capture the TCP connection data between servers, and import the output into AWS Migration Hub to plan the waves.

**51.** A retailer must migrate a 6 TB Oracle database in its data center to Amazon Aurora PostgreSQL. The application uses many PL/SQL packages and triggers. A 1 Gbps AWS Direct Connect connection is available, and the production cutover window must not exceed two hours. Which steps should the solutions architect take? (Choose TWO.)
- A. Run an AWS DMS full-load-only task over Direct Connect during the cutover window, and rely on DMS to convert the PL/SQL packages and triggers automatically.
- B. Use AWS DMS Schema Conversion or AWS SCT to convert the schema and code objects, and manually fix the items that the assessment report flags.
- C. Export the database with Oracle Data Pump, copy the dump file to Amazon S3 over Direct Connect, and import it into Aurora PostgreSQL with the pg_restore utility.
- D. Enable supplemental logging on the source, run a DMS full load and change data capture (CDC) task, and cut over when the CDC latency is near zero.
- E. Create an Aurora PostgreSQL read replica of the Oracle database over Direct Connect, and promote it when the cutover window starts.

**52.** A logistics company runs a monolithic Java application on Amazon EC2 instances behind an Application Load Balancer. The company cannot freeze releases and wants to modernize incrementally: the search feature moves first to a new AWS Lambda and Amazon OpenSearch Service implementation, followed by other features over the next year. The team must be able to roll back any step quickly and must expose a single hostname to customers throughout the migration. Which approach carries the LEAST risk?
- A. Keep the ALB as a facade, and add path-based listener rules that forward each migrated feature to its new target group, starting with /search/* on Lambda; revert a rule to roll back.
- B. Build the complete new serverless application in parallel and use Amazon Route 53 weighted records to shift all traffic gradually from the monolith to the new application over several weeks.
- C. Containerize the monolith on Amazon ECS with AWS Fargate behind the same ALB first, and rewrite all features as separate services in a single release once the containers are stable.
- D. Use AWS DMS to replicate the monolith's database continuously into a new Amazon DynamoDB table, and change the monolith's search code to query the new table directly.

**53.** A research institute must copy 150 TB of NFS-hosted archive data from its data center to Amazon S3 within eight weeks. A 1 Gbps AWS Direct Connect connection with a private virtual interface is available, but production traffic needs at least 60% of the bandwidth at all times. Files continue to change on the source during the migration, and the institute needs verification that every file arrived intact. Which solution meets these requirements?
- A. Deploy an Amazon S3 File Gateway on premises, mount its file share over NFS on a copy server, and copy the archive onto the share with rsync.
- B. Create an AWS Transfer Family SFTP endpoint backed by Amazon S3, create a user for each research group, and have the groups upload their data over SFTP.
- C. Run aws s3 sync from several servers over the internet connection with maximum parallelism so that the transfer finishes within three weeks.
- D. Deploy an AWS DataSync agent on premises, limit the task to about 400 Mbps over Direct Connect to a DataSync VPC endpoint, and rerun the task until the cutover.

**54.** An insurer runs a claims portal in us-east-1 with an Application Load Balancer, an Auto Scaling group of Amazon EC2 instances, and an Amazon Aurora MySQL cluster. The business requires a recovery time objective of 15 minutes and a recovery point objective of one minute if the Region fails. A test of a pilot light approach that already used a pre-baked AMI showed that launching the application tier from zero and getting it ready to serve still takes about 25 minutes. A short disruption is acceptable, and the company does not need zero downtime. Which disaster recovery design meets the requirements at the LOWEST cost?
- A. Create a pilot light in us-west-2 with an Aurora Global Database secondary cluster and a pre-baked AMI, and raise the Auto Scaling group from zero when a disaster is declared.
- B. Run the full application at production capacity in both Regions behind Amazon Route 53 weighted records, and use an Aurora Global Database with write forwarding.
- C. Run a scaled-down copy of the full stack in us-west-2 with an Aurora Global Database secondary cluster, and scale out the Auto Scaling group when a disaster is declared.
- D. Copy Aurora snapshots and AMIs to us-west-2 on an hourly schedule by using AWS Backup, and restore the database and the application tier when a disaster is declared.

**55.** A financial services company runs a three-tier application whose resources are defined in an AWS CloudFormation stack. The business wants (1) an assessment of whether the current architecture can meet an RTO of 30 minutes and an RPO of 5 minutes for an Availability Zone failure and for a Region failure, with recommendations for closing the gaps, and (2) a documented, executable recovery procedure for promoting the database in the secondary Region that pauses for human approval before the promotion. Which combination of actions meets these requirements? (Choose TWO.)
- A. Import the stack into AWS Resilience Hub, define a resiliency policy with the RTO and RPO targets for each disruption type, and run an assessment.
- B. Run AWS Backup restore testing against the recovery points of the database and use the measured restore duration as the estimate of the application RTO.
- C. Deploy an AWS Config conformance pack for reliability best practices in both Regions, and treat a compliant status as proof that the RTO and RPO targets are met.
- D. Author an AWS Systems Manager Automation runbook with an aws:approve step before the promotion step, and run it with an assumed role during a failover.
- E. Configure AWS Elastic Disaster Recovery to replicate the database and application servers continuously, and launch recovery instances in the secondary Region.

**56.** A healthcare company protects 200 on-premises servers with AWS Elastic Disaster Recovery. Auditors require a quarterly test that proves the applications start in AWS within the 30-minute RTO. The test must not interrupt replication or affect production, must use a recent point-in-time state, and must not leave long-running costs behind. Which approach meets these requirements?
- A. Pause replication on the source servers, launch recovery instances in the production subnets, record the time until the applications start, and resume replication after the audit.
- B. Launch drill instances from a recent point-in-time snapshot into an isolated test subnet, validate the application, record the elapsed time, and terminate the instances.
- C. Run an AWS Resilience Hub assessment of the application each quarter against a 30-minute RTO policy, and submit the estimated RTO from the report as the evidence.
- D. Restore the most recent AWS Backup recovery points of the servers into an isolated test subnet, measure the restore time, and terminate the restored instances.

**57.** A company runs three workloads in us-east-1. Payments requires an RTO of 5 minutes and an RPO of seconds. Reporting requires an RTO of 8 hours and an RPO of 4 hours; restore tests of its database complete in under three hours. Internal tools require an RTO of 3 days and an RPO of 1 day, and all of their infrastructure is defined in AWS CloudFormation templates. The company wants to choose Region-failure disaster recovery strategies that meet each workload's objectives at the LOWEST total cost. Which assignment should a solutions architect recommend?
- A. Payments: pilot light with replicated data and no running compute. Reporting: warm standby at reduced capacity. Internal tools: backup and restore from daily cross-Region copies.
- B. Payments: multi-site active/active at full capacity in both Regions. Reporting: pilot light with a replicated database. Internal tools: warm standby at minimum capacity.
- C. Payments: warm standby. Reporting: pilot light with a continuously replicated database. Internal tools: pilot light, with compute deployed from the CloudFormation templates.
- D. Payments: warm standby. Reporting: backup and restore with cross-Region copies every two hours. Internal tools: backup and restore from daily copies with CloudFormation.

**58.** A company has 150 AWS accounts in AWS Organizations. The security team, which owns a separate account, wants every account that has resources tagged Backup=daily to receive the same backup plan, including accounts created later, managed centrally. It also wants copies stored in a central backup account in a way that credentials stolen from a workload account cannot delete them, and that allows restoring directly from the central account if a workload account is compromised. Which combination of steps meets these requirements? (Choose TWO.)
- A. In each workload account, deploy a CloudFormation stack through a self-managed StackSet that creates a local backup plan for the Backup=daily tag, and review the compliance of each plan quarterly.
- B. Enable cross-account management in AWS Backup, and attach a backup policy that selects resources by the Backup=daily tag to the root or an OU, with a matching vault and IAM role in each account.
- C. Add a copy action to the policy that copies recovery points to a logically air-gapped vault in the central backup account, and share the vault through AWS RAM for restores.
- D. Add a copy action that sends recovery points to an Amazon S3 bucket with S3 Object Lock in the central account by using a custom AWS Lambda function in every account.
- E. Create a backup plan in the management account that lists the resource ARNs of every workload account, and let AWS Backup protect those resources directly in one central vault.

**59.** A payments company runs its API on Amazon ECS on AWS Fargate across three Availability Zones behind an Application Load Balancer, with an Amazon Aurora cluster that has a reader in each Availability Zone. All private subnets send outbound traffic through a single NAT gateway in one Availability Zone. A game-day test that simulated the loss of an Availability Zone caused several minutes of errors: the remaining zones were saturated while ECS launched replacement tasks, and when the NAT gateway's zone failed, tasks in the other zones could not reach the external payment processors. The company wants the service to ride through the loss of one Availability Zone without waiting on scaling or control-plane actions. Which change should a solutions architect make?
- A. Run enough tasks for any two Availability Zones to carry the peak load, and deploy a NAT gateway in each zone with route tables that keep each subnet's traffic in its own zone.
- B. Lower the target value of the ECS target tracking policy, shorten the scale-out cooldown, and raise the maximum task count so that replacement tasks start sooner after the loss of a zone.
- C. Add a deep health check on the ALB that also calls the payment processors and the analytics service, so that unhealthy tasks are removed from rotation faster.
- D. Deploy the same stack in a second Region with an Aurora Global Database, and use Amazon Route 53 weighted records for both Regions, keeping a single NAT gateway in each Region.

**60.** A retailer wants to prove that its checkout service, which runs on Amazon EC2 Auto Scaling groups in three Availability Zones with an Aurora cluster, keeps its error rate below 1% and its p99 latency below 800 ms when one Availability Zone becomes unavailable. The test must start in a pre-production environment that mirrors production, limit the blast radius, stop automatically if the checkout error rate rises above the threshold, and be repeatable from a CI/CD pipeline. Which solution meets these requirements?
- A. Write a script that the pipeline runs to terminate every instance tagged with the target Availability Zone, and ask an engineer to watch a dashboard and cancel the script if errors increase.
- B. Run an AWS Resilience Hub assessment on the application from the pipeline, and treat the estimated RTO and RPO for a zone disruption as evidence that the zone loss is tolerated.
- C. Create an AWS Fault Injection Service experiment template that targets tagged instances in one Availability Zone, with a checkout error-rate alarm as a stop condition, and run it from the pipeline.
- D. Configure Amazon Route 53 health checks to fail artificially for the load balancer nodes of one Availability Zone from a pipeline step, and measure how quickly traffic moves to the other two zones.

**61.** A company created a production VPC, several subnets, three Amazon RDS for PostgreSQL instances, and the related security groups manually in the console over several years. Management wants all of these resources managed with AWS CloudFormation, but the databases hold production data and must not be recreated or experience downtime. The DevOps team wants the LEAST effort to obtain templates. Which approach meets these requirements?
- A. Write a template that declares the same resources with identical names and run create-stack so that CloudFormation adopts the existing resources that have matching physical IDs.
- B. Take snapshots of the three databases, delete the manually created resources in a maintenance window, and deploy new templates that restore the databases from the snapshots.
- C. Create an empty stack and run drift detection on it so that CloudFormation reports the unmanaged resources in the account as drift, and copy the reported properties into the template.
- D. Use the CloudFormation IaC generator to create a template from the existing resources, set a DeletionPolicy on the databases, and import the resources into a new stack.

**62.** A company deploys a customer portal with an AWS CDK pipeline into three accounts. Each deployment creates an Amazon RDS for PostgreSQL database. Requirements: no password may appear in templates, source control, or pipeline variables; the database credentials must rotate automatically every 30 days; and an analytics application in a separate account must be able to read the secret. Which solution meets these requirements with the LEAST operational overhead?
- A. Create an AWS Secrets Manager secret with GenerateSecretString encrypted with the default aws/secretsmanager key, add a rotation schedule that uses a hosted rotation function, and add a resource policy that allows the analytics account to read the secret.
- B. Create a Secrets Manager secret with GenerateSecretString and a customer managed KMS key whose key policy allows the analytics account, add a rotation schedule with a hosted rotation function, and add a resource policy for the analytics role.
- C. Store the password as an AWS Systems Manager Parameter Store SecureString, rotate it with an Amazon EventBridge rule and a custom Lambda function, and share the parameter with the analytics account through AWS RAM.
- D. Pass the password to the stack as a NoEcho parameter that the pipeline reads from an encrypted AWS CodeBuild environment variable, and rotate it by rerunning the pipeline every 30 days.

**63.** A company has 250 accounts organized in OUs of AWS Organizations, and new accounts are added every week. A security baseline made of IAM roles and a set of CloudWatch alarms must be deployed to every member account in four Regions, including accounts created later. The team wants to roll out changes safely: a low-risk pilot Region must be updated first, and the rollout of a Region must stop quickly if stack instances fail. Which combination of actions meets these requirements? (Choose TWO.)
- A. Create a service-managed StackSet with trusted access for AWS Organizations enabled, target the OUs, and turn on automatic deployment.
- B. Create a self-managed StackSet, pre-create the execution role in every account, and turn on automatic deployment so that new accounts receive the stack.
- C. Set operation preferences with sequential Region concurrency, put the pilot Region first in the Region order, and use a low failure tolerance count.
- D. Set the maximum concurrent percentage to 100 with parallel Region concurrency so that the update finishes sooner, and run drift detection afterwards to find failed instances.
- E. Hard-code the IAM role names in the template so that audit tooling can find them, and deploy the template unchanged to all four Regions.

**64.** A company hosts its source code in GitHub Enterprise Cloud. The platform team wants an AWS-native CI/CD pipeline for a containerized service on Amazon ECS. Requirements: the pipeline starts only for pushes to release/* branches that change files under service/; the build runs in private subnets and downloads dependencies from an internal artifact repository; a release manager approves before the production stage; and if the production stage fails, the pipeline automatically redeploys the last successful revision. Which solution meets these requirements with the LEAST custom code?
- A. Create a V1 CodePipeline pipeline with a GitHub source action that uses a personal access token, filter branches with an Amazon EventBridge rule, and add an AWS Lambda action that redeploys the previous revision when a stage fails.
- B. Create a V2 CodePipeline pipeline with an AWS CodeConnections source and push filters on branch and file path, a CodeBuild project in the VPC, a manual approval before production, and a production stage failure condition that rolls back.
- C. Create a CodeBuild project with a GitHub webhook filter that builds and deploys with the AWS CLI from the buildspec, and sends an Amazon SNS email that asks the release manager to rerun the project manually.
- D. Create a V2 pipeline with an Amazon S3 source that a GitHub Actions workflow updates, run CodeBuild without a VPC so that it reaches the artifact repository through its public endpoint, and implement rollback with a CloudFormation stack policy.

**65.** A pipeline in a tooling account deploys AWS CloudFormation stacks to a production account. The pipeline uses the default S3 artifact bucket encryption, and the deploy action fails in the production account with an error that the artifact cannot be decrypted. Which steps should a solutions architect take to fix the problem while following least privilege? (Choose TWO.)
- A. Edit the key policy of the AWS managed key aws/s3 in the tooling account to allow the production account's root principal to use it, and grant that account read access in the artifact bucket policy.
- B. Configure the artifact store to use, by ARN, a customer managed KMS key in the pipeline's Region that allows the pipeline and production roles, and grant the production account access in the bucket policy.
- C. Create an IAM user in the production account with long-term access keys, store them in AWS Secrets Manager in the tooling account, and have a CodeBuild action use them to run the deployment.
- D. Copy the artifacts with an AWS Lambda function in the pipeline into an S3 bucket in the production account that uses the default aws/s3 key, and point the deploy action at that bucket.
- E. Create an IAM role in the production account that trusts the pipeline's service role and allows the deployment, artifact reads, and key decryption, and set it as the roleArn of the deploy action.

**66.** A company runs 40 Amazon EC2 instances in an Auto Scaling group behind an Application Load Balancer. Its current in-place rolling deployment lowers serving capacity during each release, and when a release fails, rollback means redeploying the previous version across the fleet, which takes about 30 minutes. The company wants no loss of capacity during releases, validation tests before customers receive traffic, automatic rollback when a CloudWatch alarm fires, and the ability to return to the old version within minutes for one hour after a release. Which solution meets these requirements?
- A. Use an AWS CodeDeploy in-place deployment with the HalfAtATime configuration, and rely on automatic rollback when the CloudWatch alarm fires to redeploy the last good revision.
- B. Use an AWS CloudFormation UpdatePolicy with AutoScalingRollingUpdate and a MinInstancesInService value equal to the current fleet size, and add the alarm as a stack rollback trigger.
- C. Use an AWS Elastic Beanstalk rolling deployment policy with a batch size of 25 percent and a load balancer health check, and redeploy the previous application version if the alarm fires.
- D. Use a CodeDeploy blue/green deployment for the Auto Scaling group with a BeforeAllowTraffic test hook, rollback on alarm, and a 60-minute termination wait time for the original instances.

**67.** A fintech company serves a payments API through Amazon API Gateway and AWS Lambda functions invoked through the alias live. Each release must send 10% of traffic to the new version for 10 minutes, run an automated smoke test before any traffic shifts, and roll back automatically if the function's Errors alarm goes into ALARM during the shift. The company defines the application with AWS SAM and does not want to build custom traffic-shifting code. Which solution meets these requirements?
- A. Configure DeploymentPreference on the function with the Canary10Percent10Minutes type, a PreTraffic hook function for the smoke test, and the CloudWatch alarms for automatic rollback.
- B. Publish a new version for each release and run a script that updates the weighted routing configuration of the alias to 10 percent, and shifts the remaining traffic manually when the engineer sees no errors.
- C. Configure a CodeDeploy EC2/on-premises deployment group with the OneAtATime configuration that deploys the function package to the Lambda execution environment.
- D. Create a second Lambda function for the new version and use Amazon Route 53 weighted records to send 10 percent of the API calls to the new function for 10 minutes.

**68.** A company operates polyglot microservices on Amazon EKS, Amazon ECS on AWS Fargate, and AWS Lambda across several accounts. The services currently use the AWS X-Ray SDKs and the X-Ray daemon. The company wants vendor-neutral instrumentation so that it can keep sending traces to AWS X-Ray today, add metrics and logs from the same instrumentation, and later add a third-party observability backend by changing configuration rather than application code. Which solution meets these requirements?
- A. Keep the X-Ray SDKs, run the X-Ray daemon as a sidecar or DaemonSet, and call the X-Ray APIs from a custom exporter to forward the traces to the third-party backend later.
- B. Emit all telemetry as embedded metric format log lines to CloudWatch Logs, and reconstruct the traces with CloudWatch Logs Insights queries that correlate entries on request IDs.
- C. Instrument the services with OpenTelemetry, and run the AWS Distro for OpenTelemetry collector with exporters to X-Ray and CloudWatch now and to the third-party backend later.
- D. Deploy a self-managed Jaeger collector on Amazon EC2 and send all traces there with the Jaeger client libraries, forwarding a copy to X-Ray by using an AWS Lambda function.

**69.** A company has 300 accounts in AWS Organizations and runs workloads in four Regions. The security team requires that all application log groups whose names start with /app/ be copied in near real time into a dedicated log-archive account, and new accounts must be included automatically. The logs must be kept immutably for seven years at the lowest storage cost, and they are searched only during rare audits. Which combination of steps meets these requirements? (Choose TWO.)
- A. Create a CloudWatch cross-account observability sink in the log-archive account in each Region, link all member accounts, and use the linked log groups as the archive.
- B. Schedule a daily CreateExportTask in every account and Region to export each /app/ log group to an Amazon S3 bucket with Object Lock in the log-archive account.
- C. Create an organization-level CloudWatch Logs centralization rule that copies the /app/* log groups from all accounts and Regions into the log-archive account.
- D. Deliver the centralized logs through a subscription filter and Amazon Data Firehose to an S3 bucket with Object Lock in compliance mode and a lifecycle rule to S3 Glacier Deep Archive.
- E. Keep the centralized log groups in the Standard class with a customer managed KMS key and a seven-year retention setting, and run Logs Insights queries for audits.

**70.** A support assistant is built on Amazon Bedrock and uses the streaming Converse API. During peak hours some requests fail with throttling errors, and users report slow first responses. Operations wants proactive alarms for throttling and for time to first token. Compliance requires prompts and responses to be retained for 90 days in the same account, encrypted, and searchable at low cost during occasional reviews. Which solution meets these requirements?
- A. Create CloudWatch alarms on the InvocationThrottles and TimeToFirstToken metrics, enable model invocation logging to an Amazon S3 bucket encrypted with AWS KMS, and query the logs with Amazon Athena.
- B. Create an AWS CloudTrail trail that records the Amazon Bedrock runtime API calls in an encrypted Amazon S3 bucket, and use the event records for prompts, responses, and first-token latency.
- C. Rely on the default settings, because Amazon Bedrock stores prompts and responses in CloudWatch Logs automatically, and add an alarm on the Invocations metric to detect throttling.
- D. Create an alarm on the p99 of InvocationLatency to detect slow first tokens and an alarm on a drop in Invocations to detect throttling, and enable invocation logging to a CloudWatch Logs group in another Region.

**71.** A checkout service reports its availability through Amazon CloudWatch Application Signals. Traffic varies enormously: it is heavy during the day, but only a handful of requests arrive overnight. The team defines a 99.9% availability SLO over a rolling 30-day interval (720 hours) in which every customer request must weigh the same in the error budget, whatever the time of day. The team wants an alarm that pages the on-call engineer when the error rate over the last hour is so high that, if it were sustained, the entire 30-day error budget would be exhausted in 50 hours. Which configuration meets the requirements?
- A. Create a period-based SLO with one-minute periods, and create a burn rate alarm with a 60-minute look-back window and a threshold of 14.4.
- B. Create a request-based SLO, and create a burn rate alarm with a 60-minute look-back window and a threshold of 14.4.
- C. Create a request-based SLO, and create a burn rate alarm with a 60-minute look-back window and a threshold of 36.
- D. Create a request-based SLO, and create a CloudWatch alarm that enters ALARM when the hourly availability metric is below 99.9%.

**72.** A company has 120 accounts in AWS Organizations and runs workloads in three Regions. The SRE team wants a single monitoring account from which it can view metrics, run Logs Insights queries, and see X-Ray traces and the service map for all accounts, without duplicating log data. New accounts must be included automatically. Which solution meets these requirements?
- A. Create an organization-level log centralization rule that copies all application log groups into the monitoring account, and build the dashboards on the copied logs.
- B. Create one observability sink in a single Region of the monitoring account, and link every account in all three Regions to that sink by deploying link resources with AWS CloudFormation.
- C. Create an observability sink in the monitoring account in each of the three Regions, and link all accounts for metrics, logs, and traces through organization-wide AWS CloudFormation StackSets.
- D. Create subscription filters in every account that stream the logs to an Amazon Kinesis data stream in the monitoring account, and load the data into Amazon OpenSearch Service for searches and dashboards.

**73.** A company operates workloads in 40 accounts that all use the AWS Basic Support plan. Operations wants (1) a notification when the usage of the On-Demand vCPU quota in any account reaches 80%, so that increases can be requested before Auto Scaling fails, and (2) an automatic run of an AWS Systems Manager Automation runbook when AWS Health announces a scheduled retirement for an Amazon EC2 instance. Which combination of actions meets these requirements? (Choose TWO.)
- A. Create an AWS Budgets usage budget for EC2 running hours in each account with an 80% alert threshold, and send the alerts to an Amazon SNS topic.
- B. Poll the AWS Health API every five minutes with an AWS Lambda function in each account and start the runbook when a retirement event is returned.
- C. Create an Amazon EventBridge rule that matches scheduled-change events from the aws.health source, and use the Automation runbook as the target.
- D. Request the maximum On-Demand vCPU quota in every account in advance through Service Quotas, so that Auto Scaling has headroom and no alarm is needed.
- E. Create a CloudWatch alarm that uses the SERVICE_QUOTA function on the AWS/Usage vCPU metric, with an 80% threshold and an Amazon SNS action.

**74.** A company runs a Java web application on an Auto Scaling group behind an Application Load Balancer. New instances take about twelve minutes to become ready. Every weekday morning the load ramps up between 07:30 and 09:00, and a target tracking policy on average CPU utilization adds instances only after latency has already increased. The pattern has been stable for months, and occasional promotions cause unplanned spikes. The team does not want to maintain cron-based schedules. Which solution improves the morning experience at reasonable cost?
- A. Replace the target tracking policy with a predictive scaling policy, because predictive scaling also scales the group in after the peak.
- B. Lower the target value of the target tracking policy from 60% to 20% CPU utilization so that instances are added earlier.
- C. Add a step scaling policy with a lower alarm threshold and a short cooldown period to add instances more aggressively during the morning.
- D. Add a forecast-and-scale predictive scaling policy with a scheduling buffer time, and keep the target tracking policy for unplanned spikes.

**75.** A company runs 3,000 Amazon EC2 instances (Windows and Linux) in 40 accounts and three Regions. Patching must happen monthly on Sunday between 02:00 and 06:00 local time. No more than 10% of the instances of an application may be patched at once, the rollout must stop if more than 5% of the patch operations fail, and the company needs a compliance report of patch status. The team wants the LEAST operational overhead. Which solution meets these requirements?
- A. Deploy Patch Manager baselines and maintenance windows per application and time zone with CloudFormation StackSets, patch with 10% MaxConcurrency and 5% MaxErrors, and collect compliance with a resource data sync.
- B. Enable Amazon Inspector across the organization from a delegated administrator account, use its findings to apply the missing patches automatically, and export the findings as the monthly compliance report.
- C. Use Amazon EventBridge Scheduler to invoke an AWS Lambda function in each account that runs AWS-RunPatchBaseline through Run Command on all tagged instances at the same time in the Sunday window.
- D. Configure unattended upgrades and Windows automatic updates through user data so that each instance patches itself during the Sunday window, and send the update logs to Amazon CloudWatch Logs.
