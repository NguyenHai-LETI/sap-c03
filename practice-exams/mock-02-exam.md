# 🧪 SAP-C03 Mock Exam 02 — 75 câu

**75 questions · 180 minutes · English** · Đáp án: `mock-02-answers.txt` · Giải thích tiếng Việt: [mock-02-giai-thich.md](mock-02-giai-thich.md)

Phân bổ theo trọng số SAP-C03: **D1** Q1–19 · **D2** Q20–38 · **D3** Q39–49 · **D4** Q50–60 · **D5** Q61–75 (khi thi thật, câu được trộn ngẫu nhiên).
Quy ước: `(Choose TWO.)` = multiple-response. Đáp án dạng `1_C`, nhiều đáp án `7_BD`.

> Câu hỏi tự viết cho bộ tài liệu này, không lấy từ đề thật hay ngân hàng câu thương mại. Điểm đỗ tham khảo: ≈ 72%+ (thi thật đỗ ở 750/1000 thang điểm quy đổi).

---

**1.** A retailer runs a legacy Java web application on EC2 instances in an Auto Scaling group that sits behind an ALB. Shopping-cart state is held in each instance's memory with ALB stickiness enabled, and customers' product-return photos are written to the instance's local disk and collected by a nightly batch job. During scale-in events and Spot interruptions, customers lose their carts and photos disappear before the batch job runs. The company wants the application tier to be fully stateless so that any instance can be terminated at any time without data loss, while keeping code changes small. Which combination of changes meets these requirements? (Choose TWO.)
- A. Store sessions in an Amazon ElastiCache (Valkey) replication group with Multi-AZ automatic failover, and set a TTL on each session key.
- B. Increase the ALB stickiness duration to seven days and set the maximum deregistration delay so that instances can finish serving their sessions before termination.
- C. Have the browser upload photos directly to an Amazon S3 bucket by using presigned URLs issued by the application, and store only the object keys in the application database.
- D. Attach a shared Amazon EBS io2 volume with Multi-Attach to all instances in the Auto Scaling group, and write both the session files and the uploaded photos to that volume.
- E. Write uploads to the instance store volume, and run a cron job every minute on each instance that copies new files to an Amazon S3 bucket.

**2.** An insurance company uses an AWS Step Functions Standard workflow to settle claims. After submitting a claim to a partner, the workflow loops through a Wait state (60 seconds), a Lambda status check, and a Choice state until the partner publishes a settlement file to Amazon S3, which can take from a few hours to 30 days. Long-running executions now fail because the execution history exceeds the maximum number of events. The payment step that follows the loop is not idempotent, so the workflow must stay a Standard workflow. Processing must start within two minutes after the file arrives. Which redesign meets these requirements with the LEAST change to the workflow?
- A. Convert the workflow to an Express workflow that writes its execution history to Amazon CloudWatch Logs instead of counting events against a quota, and keep the polling loop.
- B. Replace the loop with a .waitForTaskToken task, store the token in Amazon DynamoDB, and have an S3 event-triggered Lambda function call SendTaskSuccess when the file arrives.
- C. Increase the Wait state from 60 seconds to 30 minutes, and keep the Lambda status check and the Choice state, so that the loop generates fewer history events over 30 days.
- D. Open an AWS Support case to raise the maximum execution history size quota for the account, so that the existing polling loop can run for up to 30 days without failing.

**3.** A media company runs 25 microservices on self-managed Kubernetes. The services are packaged as Helm charts, use custom resource definitions, and rely on a log-collection DaemonSet that must run on every node. The platform team is small and wants to stop patching, scaling, and replacing worker nodes. It must keep the Kubernetes API and reuse the existing manifests without rewriting them. Which solution is the MOST operationally efficient?
- A. Create an Amazon EKS cluster, define AWS Fargate profiles that match every namespace, and deploy the existing Helm charts to Fargate, including the DaemonSet.
- B. Rewrite the services as Amazon ECS services on AWS Fargate, convert each Helm chart to a task definition, and replace the DaemonSet with a sidecar container.
- C. Create an Amazon EKS cluster with EKS Auto Mode enabled, and deploy the existing Helm charts, custom resource definitions, and DaemonSet to it.
- D. Create an Amazon EKS cluster with managed node groups in three Availability Zones, run Cluster Autoscaler, and use AWS Systems Manager Patch Manager to patch the nodes.

**4.** A financial services company keeps container images in a central Amazon ECR private registry in us-east-1. Workloads in 40 accounts also run in eu-west-1 and must pull images from a registry in that Region to reduce latency and cross-Region data transfer. Security requires continuous detection of vulnerabilities in both operating system packages and application language packages, including CVEs published after an image was pushed. Storage governance requires deleting untagged images after seven days in every repository, including those created automatically in eu-west-1. The existing repositories in us-east-1 already have this lifecycle rule. Which combination of steps meets these requirements? (Choose TWO.)
- A. Enable basic scanning with scan on push, and run an Amazon EventBridge scheduled rule that calls StartImageScan for every image each night.
- B. Enable enhanced scanning with Amazon Inspector at the registry level and turn on continuous scanning for the repositories.
- C. Configure cross-Region replication to eu-west-1 and rely on the lifecycle policy of each source repository, which ECR replicates to the destination repository automatically.
- D. Configure private image replication to eu-west-1 and define a repository creation template that contains the seven-day lifecycle rule for untagged images.
- E. Ask each workload account to build every image in its own pipeline and push a copy to a private ECR repository that the account owns in eu-west-1.

**5.** A company runs 14 microservices on an Amazon EKS cluster that uses AWS Fargate for all pods. Each team's Kubernetes Ingress resource is annotated to create its own Application Load Balancer through the AWS Load Balancer Controller, which has produced 14 ALBs with a high monthly cost. During rolling updates, clients also receive intermittent 502 errors because old pods are deregistered before the new pods are marked healthy in the ALB target groups. The company wants to fix both problems without changing the application code. Which combination of actions should the solutions architect take? (Choose TWO.)
- A. Add the same IngressGroup name annotation to the Ingress resources so that the controller merges them into a single ALB.
- B. Change each Service to type LoadBalancer so that every service gets its own Network Load Balancer, and remove the Ingress resources.
- C. Increase the idle timeout on the ALBs from 60 to 4,000 seconds so that client connections to old pods are not dropped while a rolling update is in progress.
- D. Enable pod readiness gates in the application namespaces so that a new pod is considered ready only after the ALB target group reports it healthy.
- E. Change the target type annotation of the Ingress resources from ip to instance so that traffic reaches the pods through a NodePort and kube-proxy.

**6.** A sports-betting company broadcasts live odds to 150,000 concurrent browser clients organized into about 2,000 match channels. Today it uses an Amazon API Gateway WebSocket API: a $connect Lambda function stores connection IDs in DynamoDB, and a fan-out Lambda function reads all connection IDs for a match and calls the @connections API once per client. At peak, a single fan-out takes tens of seconds, and the team spends significant effort on connection housekeeping. Odds updates are produced by services that publish to an Amazon EventBridge event bus. Clients only subscribe, and users sign in with an Amazon Cognito user pool. Which re-architecture reduces fan-out latency and operational overhead the MOST?
- A. Increase the provisioned concurrency of the fan-out Lambda function, partition the DynamoDB connection table by match ID, and call the @connections API in parallel for each partition.
- B. Publish odds to one Amazon SNS topic per match, and have each browser subscribe to its topic as an HTTPS endpoint after the user signs in with the Cognito user pool.
- C. Run WebSocket servers on Amazon ECS behind an Application Load Balancer, deliver odds to them through Amazon ElastiCache (Valkey) pub/sub, and store the client subscriptions in the cache.
- D. Create an AWS AppSync Events API with a channel namespace for matches, send the events to it through an EventBridge API destination, and have browsers subscribe over WebSocket with Cognito user pool authorization.

**7.** A bank is building a customer-service AI agent with the LangGraph framework. The agent must call 40 internal REST APIs that are already described by OpenAPI specifications and owned by several teams in different AWS accounts. The tool catalog will grow to hundreds of tools, so the agent's prompt must not enumerate every tool. Security requires that a rule such as "refunds above $500 are never executed without approval" is enforced even if the model is manipulated by prompt injection, and each user session must run in its own isolated compute environment. Which architecture meets these requirements?
- A. Host the agent on AgentCore Runtime, register the APIs as OpenAPI targets in AgentCore Gateway with semantic tool search, and enforce the refund rule with AgentCore Policy at the Gateway.
- B. Create an Amazon Bedrock Agents (classic) agent with one action group per API that reuses the existing OpenAPI schemas, and write the refund rule into the agent instructions.
- C. Run the agent on AWS Fargate, place all 40 tool schemas in the system prompt, and add an Amazon Bedrock guardrail with a denied topic for refunds above $500 to each model call.
- D. Host the agent on AgentCore Runtime, expose the APIs as tools through a custom MCP server on Amazon EC2 behind an internal ALB, and enforce the refund rule with an instruction in the system prompt.

**8.** A manufacturer is building an Amazon Bedrock knowledge base with a customer-managed vector store over 60,000 maintenance manuals stored in Amazon S3. Technicians often search for exact part numbers such as "XJ-4471-B", but retrieval frequently misses the manual that contains the code. When the right passage is found, the generated answer lacks the procedure steps that immediately precede and follow the matched text. Which changes address both problems? (Choose TWO.)
- A. Switch the vector store to Amazon S3 Vectors so that hybrid search is available for part-number queries.
- B. Use Amazon OpenSearch Serverless as the vector store and configure the retrieval to use hybrid search.
- C. Reduce the chunk size to a fixed 50 tokens with no overlap so that each matched passage is more precise and centered on the part number.
- D. Increase numberOfResults from 5 to 100 so that more candidate passages reach the model, and keep semantic search as the search type.
- E. Configure hierarchical chunking so that small child chunks are matched and larger parent chunks are passed to the model.

**9.** A video-analytics company hosts a computer-vision model that requires a GPU. Customers upload video files of 300 to 800 MB, and the model needs 10 to 25 minutes per file. Requests arrive in unpredictable bursts during working hours, and nothing arrives overnight. Customers accept results within about 45 minutes and want a notification when results are ready. The company wants to avoid paying for idle GPU instances. Which Amazon SageMaker AI design is the MOST cost-effective?
- A. Deploy a real-time endpoint on GPU instances with target tracking auto scaling and a minimum capacity of one instance, and have the calling application publish results to Amazon SNS.
- B. Deploy a Serverless Inference endpoint with the maximum memory configuration, invoke it synchronously from the upload workflow, and publish the result to Amazon SNS.
- C. Schedule an hourly batch transform job on GPU instances that processes all videos uploaded to Amazon S3 during the previous hour, and publish job completion to Amazon SNS.
- D. Deploy an asynchronous inference endpoint on GPU instances that uses Amazon S3 for input and output, notifies through Amazon SNS, and scales to zero when the queue is empty.

**10.** A manufacturer runs a 15 TB SQL Server database on VMware that stores its data on iSCSI volumes. The plant's production system needs low-latency access to the entire dataset, and the company cannot accept reads that miss a local cache and travel over the WAN link to AWS. The company also wants regular point-in-time copies in AWS that it can restore as Amazon EBS volumes in a recovery VPC, with minimal change to the on-premises environment. Which solution meets these requirements?
- A. Deploy an Amazon S3 File Gateway on the VMware hosts, move the database files to an NFS file share, and enable S3 Versioning on the bucket for point-in-time copies.
- B. Deploy an AWS Storage Gateway Volume Gateway in stored volume mode, present the volumes to the database servers over iSCSI, and schedule snapshots to AWS.
- C. Deploy an AWS Storage Gateway Volume Gateway in cached volume mode with a cache sized to the working set, present the volumes over iSCSI, and schedule snapshots to AWS.
- D. Deploy an AWS Storage Gateway Tape Gateway on the VMware hosts, and have the backup software write nightly full backups of the database to virtual tapes.

**11.** A company hosts public content in an Amazon Route 53 public hosted zone named example.com, which contains records for www.example.com, shop.example.com, and status.example.com. To make shop.example.com resolve to an internal Network Load Balancer for clients inside a VPC, an engineer created a private hosted zone named example.com, associated it with the VPC, and added only a shop record. Since then, EC2 instances in the VPC cannot resolve www.example.com or status.example.com, although the internet still resolves them correctly. The company wants instances in the VPC to keep resolving shop.example.com to the internal load balancer and to resolve all other names publicly, with the LEAST ongoing operational effort. What should the solutions architect do?
- A. Keep the private hosted zone, copy the www and status records from the public hosted zone into it, and update both zones whenever those records change.
- B. Disassociate the private hosted zone from the VPC and add an /etc/hosts entry for shop.example.com on each instance by using user data.
- C. Replace the private hosted zone with one named shop.example.com, associate it with the VPC, and keep the record for the internal load balancer in it.
- D. Create a Route 53 Resolver outbound endpoint in the VPC with a forwarding rule for example.com that targets the VPC resolver address, and keep the private hosted zone.

**12.** A utilities company operates 300 bare-metal servers in its own data centers that already run Kubernetes workloads. It wants a single Amazon EKS-managed Kubernetes control plane that also manages those on-premises servers as worker nodes, so that platform engineers use the same cluster operations as for cloud clusters. The company does not want to buy new hardware or operate the control plane itself. Two redundant AWS Direct Connect connections provide stable, private connectivity to the Region. Which solution meets these requirements?
- A. Use Amazon EKS Hybrid Nodes to join the on-premises servers as worker nodes to an EKS cluster whose control plane runs in the Region.
- B. Deploy Amazon EKS Anywhere on the existing servers, and have the platform engineers operate the cluster's control plane in the data centers.
- C. Install AWS Outposts racks in the data centers, and run Amazon EKS worker nodes on them that join a cluster whose control plane runs in the Region.
- D. Register the servers with Amazon ECS Anywhere by installing the SSM Agent and the ECS agent, and run the workloads as ECS tasks with the EXTERNAL launch type.

**13.** A company with 120 AWS accounts across three Regions has had several outages caused by overlapping VPC CIDR ranges that were chosen manually by application teams. The central network team wants new VPC CIDRs to be allocated automatically without overlaps, wants application teams to be unable to create a VPC with a self-chosen CIDR, and wants an inventory of all CIDR usage and compliance. Which solution meets these requirements?
- A. Maintain a shared spreadsheet of allocated CIDRs and require teams to request a range through a Service Catalog product, which uses a Lambda function to update the spreadsheet.
- B. Use the free tier of Amazon VPC IP Address Manager (IPAM) in the network account, share the top-level pool with the organization by using AWS RAM, and ask teams to select the pool when they create VPCs.
- C. Create an AWS Config organization custom rule that detects VPCs with overlapping CIDRs in all three Regions, and invoke a Lambda function that deletes each offending VPC and notifies its owner.
- D. Use advanced-tier IPAM with a delegated administrator, create regional and environment pools, share them through AWS RAM, and attach an SCP that denies creating a VPC without an IPAM pool.

**14.** A company is launching a new fleet of microservices on Nitro-based EC2 instances in IPv6-only private subnets of a dual-stack VPC to eliminate public IPv4 address charges. The services must call a third-party payment API that publishes only IPv4 (A) records. Each Availability Zone has a NAT gateway in a public subnet that has an IPv4 CIDR block. Which combination of steps allows the instances to reach the API? (Choose TWO.)
- A. Create an egress-only internet gateway and add a 0.0.0.0/0 route that targets it in the private subnet route tables.
- B. Enable DNS64 on the IPv6-only subnets so that the VPC resolver synthesizes AAAA records for the API's IPv4-only name.
- C. Assign an Elastic IP address to the primary network interface of each instance so that it can reach the API directly over IPv4.
- D. Add a route for 64:ff9b::/96 that targets the NAT gateway in the same Availability Zone to the private subnet route tables.
- E. Associate a secondary IPv4 CIDR block with the private subnets and add a default IPv4 route to the NAT gateway.

**15.** An Amazon EKS cluster in a VPC with CIDR 10.20.0.0/16 uses the Amazon VPC CNI and runs out of pod IP addresses because each private subnet is a /24 and cannot be resized. The company's entire 10.0.0.0/8 space is already allocated across accounts and on premises, so no additional RFC 1918 range can be used. Pods only communicate with services inside the VPC and with other networks through source NAT on the node. The cluster cannot be recreated, and the on-premises integrations are IPv4-only. What should the solutions architect do?
- A. Modify the existing private subnets from /24 to /20 CIDR blocks, and enable prefix delegation in the VPC CNI so that each node can allocate more pod IP addresses.
- B. Migrate the workloads to a new IPv6-only EKS cluster, and use DNS64 with NAT64 on a NAT gateway so that pods can reach the IPv4-only on-premises systems.
- C. Associate a secondary CIDR block from 100.64.0.0/10 with the VPC, create a subnet from it in each AZ, and enable VPC CNI custom networking with an ENIConfig for each AZ.
- D. Replace the worker nodes with larger instance types that support more elastic network interfaces and more IP addresses per interface, so that each node can run more pods.

**16.** An ad-tech company is migrating an on-premises Apache Kafka deployment used by 30 producer and consumer applications that rely on Kafka client libraries and Kafka Connect. Traffic is highly unpredictable: it can rise 20-fold within minutes during campaigns and is nearly idle at night. The team does not want to size brokers or rebalance partitions. Applications must keep using the Kafka protocol with minimal code changes, and IAM-based authentication is acceptable. Which solution meets these requirements?
- A. Rewrite the applications to use Amazon Kinesis Data Streams in on-demand mode with the Kinesis Client Library.
- B. Use Amazon MSK Serverless, keep the Kafka client libraries, and update the client configuration to authenticate with IAM.
- C. Use Amazon MSK Provisioned with Kafka ACLs, size the brokers for the campaign peak, and enable broker storage auto scaling.
- D. Replace the Kafka cluster with Amazon Data Firehose streams that receive records from the producers and deliver them to Amazon S3 for the consumers.

**17.** A company runs a billing system on Amazon Aurora MySQL Global Database with the primary cluster in us-east-1 and secondary clusters in eu-west-1 and ap-southeast-1. Auditors require a quarterly exercise that moves the writer role to eu-west-1 for several hours and then back to us-east-1, with zero data loss and without changing the number of clusters or Regions in the global database. The application connects through the global writer endpoint. Which approach should the solutions architect use?
- A. Perform a global database switchover to the eu-west-1 cluster, and perform another switchover back to us-east-1 after the exercise.
- B. Perform a managed failover to the eu-west-1 cluster with data loss allowed, and fail back the same way after the exercise.
- C. Remove the eu-west-1 cluster from the global database to promote it to a standalone cluster, and create a new secondary cluster in us-east-1 after the exercise.
- D. Create a cross-Region read replica of the primary in eu-west-1 and promote it, then repoint the application to the new writer.

**18.** An e-commerce company stores its product catalog and inventory in a single Amazon DynamoDB table. During flash sales, a few hot catalog items generate most of the reads, and the company needs microsecond read latency for them. Catalog reads can be eventually consistent, but inventory-count reads must be strongly consistent. The team wants to avoid writing cache-management logic and can only change the DynamoDB client used by the application. Which solution meets these requirements?
- A. Place an Amazon ElastiCache (Valkey) cluster in front of the table, implement a cache-aside pattern with TTLs in the application, and read inventory counts from DynamoDB.
- B. Use Amazon MemoryDB as a cache in front of the table, write product data to both MemoryDB and DynamoDB from the application, and read catalog items from MemoryDB.
- C. Deploy a DynamoDB Accelerator (DAX) cluster, use the DAX client for catalog reads, and keep strongly consistent reads for inventory counts, which DAX passes through to DynamoDB.
- D. Deploy a DynamoDB Accelerator (DAX) cluster, use the DAX client for all reads, and set ConsistentRead to true on them so that DAX caches both the catalog and the inventory results.

**19.** A genomics company stores 400 TB of sequencing data in Amazon S3. Each day a pipeline starts 500 EC2 instances for about six hours. The instances need a POSIX file system that delivers very high aggregate throughput to the shared dataset, and results must return to Amazon S3. The file system is not needed between runs, and the company wants the LOWEST cost for this pattern. Which solution meets these requirements?
- A. Create an Amazon EFS file system in Elastic throughput mode, copy the dataset to it before each run, and copy the results back to Amazon S3 afterward.
- B. Create a Multi-AZ Amazon FSx for OpenZFS file system, copy the dataset to it over NFS before each run, and copy the results back to Amazon S3 afterward.
- C. Create a persistent Amazon FSx for Lustre file system linked to the S3 bucket, export the results to S3, and keep the file system running between runs.
- D. Create a scratch Amazon FSx for Lustre file system linked to the S3 bucket for each run and export the results to S3 before deleting it.

**20.** A company is building a mobile app for field technicians and an API for partner systems. Technicians sign in through the company's SAML identity provider by using an Amazon Cognito user pool. After sign-in, the app must upload inspection videos directly to Amazon S3 with temporary AWS credentials that restrict each technician to a personal prefix. Separately, back-end systems of partner companies, with no human user present, must call a REST API behind Amazon API Gateway by presenting access tokens that carry scopes such as read:inspections or write:inspections. Which combination of steps meets these requirements? (Choose TWO.)
- A. Create an IAM user for each partner system, issue long-term access keys, and use an API Gateway resource policy that lists the IAM user ARNs allowed to call each method.
- B. Configure the mobile app to use the implicit grant flow of the user pool and send the resulting access token to Amazon S3 in the Authorization header.
- C. Add an Amazon Cognito identity pool that trusts the user pool, and scope the authenticated role's S3 access to a prefix with the ${cognito-identity.amazonaws.com:sub} variable.
- D. Enable unauthenticated guest access in the identity pool, and restrict S3 access with a bucket policy condition that matches each prefix to the technician's device ID.
- E. Define a resource server with custom scopes in the user pool, give each partner an app client that uses the client credentials grant, and check scopes with a Cognito authorizer.

**21.** A company has 90 AWS accounts in an organization and uses six AWS Regions. The security team must (1) be notified whenever any S3 bucket policy, IAM role trust policy, or KMS key policy in the organization grants access to a principal outside the organization, and (2) block infrastructure-as-code changes that would introduce such access before they are deployed through the CI/CD pipeline. Which combination of steps meets these requirements? (Choose TWO.)
- A. From the delegated administrator account, create an IAM Access Analyzer external access analyzer for the organization in every Region in use, and route findings to Amazon EventBridge.
- B. Create a single external access analyzer in us-east-1 with the organization as the zone of trust, because findings are aggregated for all Regions automatically.
- C. From the delegated administrator account, create an IAM Access Analyzer unused access analyzer for the organization, and route its findings to the security team through Amazon EventBridge.
- D. Attach an SCP to the organization root that denies s3:PutBucketPolicy, iam:UpdateAssumeRolePolicy, and kms:PutKeyPolicy in all accounts.
- E. Add a pipeline stage that runs IAM Access Analyzer custom policy checks, such as CheckNoNewAccess, and fails the deployment when a policy grants new access.

**22.** A company runs 60 on-premises Linux servers that upload nightly exports to Amazon S3 by using IAM user access keys stored in configuration files. The security team wants to eliminate long-term credentials. The company already operates an internal certificate authority (CA) that issues an X.509 certificate to every server. When a server is decommissioned or compromised, the CA revokes its certificate, and AWS must then stop issuing credentials to that server. Which approach satisfies these requirements while requiring the LEAST ongoing administration?
- A. Create an IAM Roles Anywhere trust anchor for the internal CA and a profile for a role with s3:PutObject permission, use the AWS signing helper on the servers, and import the CA's certificate revocation list.
- B. Create an IAM Roles Anywhere trust anchor for the internal CA, use the AWS signing helper on the servers, and configure the trust anchor to query the CA's OCSP responder so that revoked certificates are rejected.
- C. Register the servers with AWS Systems Manager hybrid activations and have the export applications call Amazon S3 by using the credentials that the SSM Agent obtains for the managed instance.
- D. Store the IAM user access keys in AWS Secrets Manager, rotate them every 24 hours with a Lambda rotation function, and distribute the new keys to the configuration files on the servers over SSH.

**23.** A data-migration job runs on an Amazon EC2 instance in a tooling account and uses the instance profile role. The job calls sts:AssumeRole to assume a hub role in a shared account, and then uses the hub role's credentials to assume a migration role in each of 12 target accounts. Each migration role has a maximum session duration of 6 hours. The job needs about 4 hours per account, but the AssumeRole call for the migration role with DurationSeconds set to 14400 fails. The security team does not allow long-term credentials. What should the solutions architect change?
- A. Increase the maximum session duration of the hub role in the shared account to 12 hours so that the chained AssumeRole call can request a 4-hour migration role session.
- B. Keep the role chain, and have the job use an AWS SDK assume-role credential provider that automatically refreshes one-hour migration role sessions.
- C. Have the job call GetSessionToken with DurationSeconds set to 14400 by using the hub role's credentials, and use the returned credentials in the target accounts.
- D. Pass a session policy in the AssumeRole call for the migration role, together with DurationSeconds, so that the session duration can extend to the required 4 hours.

**24.** A company runs an Amazon EKS platform where pods use mutual TLS for service-to-service traffic. The security policy requires each workload certificate to be valid for no more than three days, and about 1,000 certificates are issued and replaced every day. The certificates are for internal DNS names and are not presented to browsers. The company wants to avoid operating revocation infrastructure and to keep CA costs as low as possible. Which solution meets these requirements?
- A. Request exportable public certificates from AWS Certificate Manager (ACM) for the company's domain, export them with their private keys, and mount them into the pods.
- B. Create an AWS Private CA in general-purpose mode, issue certificates with a three-day validity, and publish a certificate revocation list to Amazon S3.
- C. Create an AWS Private CA subordinate CA in short-lived certificate mode, and issue a certificate with a three-day validity to each workload.
- D. Buy certificates from a commercial CA, import them into AWS Certificate Manager, and mount them into the pods through Kubernetes secrets.

**25.** A medical-device manufacturer signs firmware images with keys whose signatures must remain verifiable and unforgeable for 15 years. Its customer-facing API behind an Application Load Balancer carries sensitive patient telemetry that must be protected against harvest-now-decrypt-later attacks, and some older clients support only TLS 1.2. Data at rest is stored in Amazon S3 with SSE-KMS using symmetric keys. Which combination of actions addresses the quantum-computing risk? (Choose TWO.)
- A. Rotate all symmetric KMS keys every 30 days and re-encrypt the S3 objects, because AES-256-GCM is vulnerable to quantum attacks.
- B. Create KMS asymmetric keys with an ML-KEM key spec and configure the S3 buckets to use them for SSE-KMS.
- C. Create an AWS KMS asymmetric key with an ML-DSA key spec, and use it to sign the firmware images.
- D. Select an ALB security policy that supports TLS 1.3 with hybrid post-quantum key exchange for the listeners and still accepts TLS 1.2 clients.
- E. Restrict the ALB listeners to a TLS 1.2-only security policy so that clients cannot downgrade the key exchange.

**26.** A payments company must keep the keys that protect cardholder data in single-tenant, FIPS 140 level 3 hardware security modules (HSMs) that it controls exclusively. The data is stored in Amazon S3 and on Amazon EBS volumes and is accessed through AWS services that integrate with AWS KMS. Auditors also want key-usage events recorded in AWS CloudTrail. The design must survive the loss of an Availability Zone. Which solution meets these requirements?
- A. Create AWS KMS customer managed keys with key material imported from the company's own HSM, limit key administrators in the key policies, and use the keys for S3 and EBS encryption.
- B. Create an AWS CloudHSM cluster with a single HSM, and encrypt the data in the application with the PKCS #11 library before writing it to Amazon S3 and the EBS volumes.
- C. Create an AWS KMS external key store that points to a single on-premises HSM through an external key store proxy, and use its keys for S3 and EBS encryption.
- D. Create an AWS CloudHSM cluster with two HSMs in different Availability Zones, register it as an AWS KMS custom key store, and use KMS keys from it for S3 and EBS encryption.

**27.** A company with 70 accounts in AWS Organizations must retain all management events from every account and Region for seven years, plus S3 data events for 12 regulated buckets. Auditors require that application-account administrators cannot disable or alter the logging, that tampering with log files is detectable, and that investigators can query the logs with SQL. The company prefers a solution that is based on Amazon S3 and Amazon Athena. Which solution meets these requirements?
- A. Create a multi-Region organization trail with S3 data events for the 12 buckets, deliver it to an SSE-KMS encrypted Log Archive bucket with log file integrity validation and S3 Object Lock, and query it with Athena.
- B. Use AWS CloudFormation StackSets to create a multi-Region trail in each member account that delivers to a central S3 bucket, grant application administrators read-only access to the trails, and query the logs with Athena.
- C. Rely on CloudTrail Event history in each account, export it to a central Amazon S3 bucket every 90 days by using a scheduled Lambda function in each Region, and query the exported files with Athena.
- D. Enable AWS Config in every account and Region, deliver its configuration history to a central S3 bucket with S3 Object Lock as the record of API activity, and query the history with Athena.

**28.** An organization uses the default FullAWSAccess SCP at the root and on every OU. A security engineer attached a new SCP that allows only Amazon EC2, Amazon S3, and IAM actions to the Sandbox OU in order to implement an allow list of approved services. Sandbox users can still create AWS Lambda functions. The engineer must enforce the allow list for the Sandbox accounts without affecting any other OU. What should the engineer do?
- A. Remove the FullAWSAccess SCP from the organization root and keep it on the other OUs, so that the allow-list SCP is the one that grants access to the Sandbox OU.
- B. Detach the FullAWSAccess SCP from the Sandbox OU, leave the allow-list SCP attached there, and keep FullAWSAccess at the root and on the other OUs.
- C. Move the allow-list SCP to the organization root in place of FullAWSAccess, so that every OU and account inherits the same list of approved services.
- D. Attach an IAM permissions boundary that allows only Amazon EC2, Amazon S3, and IAM actions to every IAM role in each of the Sandbox accounts.

**29.** A company shares data with external partners through Amazon S3 buckets and Amazon SQS queues in 50 member accounts. Partner principals in other AWS organizations access these resources through resource-based policies. A new compliance rule requires that all access to these resources, including access by principals outside the organization, use TLS, and that application teams cannot bypass the rule by editing their own resource policies. SCPs are already in use. Which solution enforces the TLS rule?
- A. Attach an SCP to the organization root that denies S3 and SQS actions for every IAM user and role when aws:SecureTransport is false.
- B. Deploy the AWS Config managed rule s3-bucket-ssl-requests-only to every account, with automatic remediation that adds a TLS statement to the bucket policy.
- C. Use CloudFormation StackSets to deploy a bucket policy that denies non-TLS requests to every existing bucket, and run drift detection on the stacks each day.
- D. Attach a resource control policy (RCP) to the organization root that denies S3 and SQS actions for all principals when aws:SecureTransport is false.

**30.** A company with 60 accounts and three Regions enabled the Host Management configuration of AWS Systems Manager Quick Setup for the whole organization, expecting security patches to be installed monthly. Months later, Patch Manager compliance reports show many instances with missing approved patches, and no patches were ever installed. The company wants approved patches installed monthly under a custom patch baseline across all accounts and Regions, with minimal per-account effort and a single schedule. Which solution meets these requirements?
- A. Create a monthly maintenance window with a Run Command task that runs AWS-RunPatchBaseline in Install mode, and repeat the setup in every account and every Region.
- B. Edit the Host Management configuration in Quick Setup so that its patching operation installs missing patches monthly instead of scanning, and select the custom baseline.
- C. Create a Patch Manager patch policy through Quick Setup for the organization and the three Regions that uses the custom baseline and schedules the Scan and install operation.
- D. Enable Amazon Inspector for the organization in all three Regions, and configure it to install the approved patches that remediate the vulnerabilities that it finds.

**31.** A company has 80 accounts in AWS Organizations. The security team already created an organization aggregator for AWS Config in the Security Tooling account and can see configuration data there. It must now enforce a set of CIS-aligned Config rules in every account and in every Region in use, automatically remediate public S3 buckets by running an AWS Systems Manager Automation runbook, include new accounts automatically, and minimize per-account setup. Which solution meets these requirements?
- A. Register Security Tooling as a delegated administrator for AWS Config, deploy an organization conformance pack with the remediation action to each Region, and enable recorders in the member accounts.
- B. Add the Config rules and the remediation action to the organization aggregator in the Security Tooling account, so that it pushes the rule evaluations down to every member account and Region.
- C. Use CloudFormation StackSets with self-managed permissions to deploy the Config rules and the remediation action to each Region for a list of account IDs that the team maintains.
- D. Enable AWS Security Hub CSPM cross-Region aggregation and the CIS standard in Security Tooling, so that it deploys the Config rules and the runbook to all member accounts automatically.

**32.** A European government agency is moving citizen-services workloads to AWS. Legislation requires that the infrastructure be operated independently, only by EU-resident personnel under EU legal jurisdiction, with all customer data, metadata, and operations kept in the EU and operationally independent from other AWS Regions. The agency already uses customer managed KMS keys in eu-central-1 and an SCP that denies all other Regions. Which action best meets the requirement?
- A. Keep the workloads in eu-central-1, enable the AWS Control Tower data residency controls on the OU, and move the KMS keys to an external key store.
- B. Deploy the workloads in the AWS European Sovereign Cloud, by using new accounts in its separate partition with its own IAM identities.
- C. Install AWS Outposts racks in the agency's EU data centers and run the workloads there, managed through an existing commercial Region.
- D. Deploy the workloads in the AWS GovCloud (US) partition with customer managed KMS keys, and restrict operator access with IAM policies.

**33.** A company processes personal data of EU residents, and its policy requires that the data never be processed outside the EU. An SCP in the AI account allows only eu-central-1 and eu-west-1 through aws:RequestedRegion. The application calls an Amazon Bedrock foundation model through an EU geographic inference profile, but the calls now fail with AccessDenied errors. The model is available in the account only through that inference profile. Which solution restores access while meeting the residency requirement?
- A. Switch to a global inference profile for the model, and add "unspecified" to the aws:RequestedRegion values that the SCP allows.
- B. Remove the Region-deny SCP from the AI account, because cross-Region inference requests are not evaluated against SCPs.
- C. Keep the EU geographic inference profile, and update the SCP to allow every EU destination Region that the profile can route to.
- D. Call the model directly in eu-central-1 with a foundation model ID instead of the inference profile, and keep the SCP unchanged.

**34.** A threat-modeling workshop for an internal contract-approval workflow produced two findings. First, a compromised operator could modify stored contract PDFs without detection (tampering). Second, an approver could later deny having approved a payment (repudiation). The team must select controls that directly address these two threats with the LEAST additional operational overhead. Which combination of controls should the team choose? (Choose TWO.)
- A. Place AWS Shield Advanced and AWS WAF rate-based rules in front of the approval application, and send the WAF logs to a bucket in a separate Log Archive account.
- B. Enable S3 Versioning and S3 Object Lock in compliance mode on the contracts bucket, and sign each approved contract's digest with an AWS KMS asymmetric key.
- C. Require multi-factor authentication for all operators through AWS IAM Identity Center, and limit the sessions of their permission sets to one hour.
- D. Enable Amazon GuardDuty with S3 Protection in every account, and send its findings to AWS Security Hub in a central security account for the team to triage.
- E. Deliver an organization CloudTrail trail with log file validation to an S3 Object Lock bucket in Log Archive, and record each approval as an API call by the approver's federated role.

**35.** A healthcare company in Germany uses Amazon Bedrock from eu-central-1 through an EU geographic inference profile in 12 accounts. Auditors require, for seven years, (1) which IAM principal invoked which model, (2) the full prompt and response text, kept immutable, and (3) evidence of which Region processed each request. Which solution meets these requirements?
- A. Record InvokeModel calls in an organization CloudTrail trail, deliver it to a Log Archive bucket with S3 Object Lock, and use the event records as the source of the prompt and response text and the Region.
- B. Enable model invocation logging in each account with one S3 bucket in the Log Archive account as the direct destination, protect it with S3 Object Lock, and use the organization trail for principal and Region evidence.
- C. Enable model invocation logging to Amazon CloudWatch Logs in each account with a seven-year retention period, restrict log deletion with IAM policies, and use the log groups as the only audit source.
- D. Enable model invocation logging to an S3 bucket in the same account and Region, replicate it within the Region to a Log Archive bucket with S3 Object Lock, and use organization trail events for principal and inference Region.

**36.** A company hosts an internal assistant on Amazon Bedrock AgentCore Runtime. Employees authenticate with the company's OIDC identity provider (Okta). The agent must read each employee's Google Calendar, acting on behalf of that employee only after the employee consents. Security requires that only callers presenting a valid token from Okta can invoke the agent, and that Google refresh tokens and the OAuth client secret are never handled by the agent's code or stored in the application's own database. Which design meets these requirements?
- A. Configure the Runtime with a JWT authorizer for the Okta discovery URL and audience, and use AgentCore Identity with the authorization code (3LO) flow for Google, which keeps tokens in its token vault.
- B. Keep the Runtime on IAM SigV4 inbound authentication, and have the web front end pass the employee's e-mail address in the user-ID header so that the agent can request Google tokens for that user.
- C. Configure the Runtime with a JWT authorizer for Okta, use an OAuth client credentials (2LO) flow with one shared Google service account, and pass the client secret to the agent code in an environment variable.
- D. Configure the Runtime with a JWT authorizer for Okta, store each employee's Google OAuth tokens in Amazon DynamoDB, encrypted with a KMS key, and let the agent code read and refresh them.

**37.** A finance company uses an AI agent that proposes supplier payments. Payments above a threshold must be approved by a human in a separate finance account before execution. Approval may take up to five days, and the request must be rejected automatically if no decision arrives within seven days. All decisions must be auditable, and the approved payment action must run only once. The payment step is not idempotent. Which solution meets these requirements?
- A. Use an AWS Step Functions Express workflow with a .waitForTaskToken task that publishes the task token to the approver, and have a Lambda function in the same account call SendTaskSuccess with the decision.
- B. Use a Step Functions Standard workflow with a .waitForTaskToken task that times out to a rejection path after seven days, and have an API and Lambda function in the workflow's account send the decision to the task.
- C. Use a Step Functions Standard workflow with a .waitForTaskToken task that has a seven-day timeout, and have the finance account's approval application call SendTaskSuccess directly with its own credentials.
- D. Use a Step Functions Standard workflow that sends an approval e-mail, waits seven days in a Wait state, and then runs the payment unless an Amazon DynamoDB table contains a rejection.

**38.** A company uses Amazon Bedrock in 60 accounts of an AWS Organizations organization. Applications call models through InvokeModel and Converse, and also through Knowledge Base RetrieveAndGenerate and agents. The company must ensure that every model invocation in all accounts is evaluated by an approved guardrail that applies content filters and PII masking, without requiring developers to change their code. Guardrail versions must not be modifiable by member accounts. Which combination of steps meets these requirements? (Choose TWO.)
- A. In the management account, create the guardrail in each Region in use, publish a numbered version, and attach a resource-based policy that allows bedrock:ApplyGuardrail for the organization.
- B. Enable the Amazon Bedrock policy type in AWS Organizations and attach a Bedrock policy that references the guardrail ARN and version to the organization root.
- C. Attach an SCP to the organization root that denies InvokeModel and Converse unless the bedrock:GuardrailIdentifier condition key matches the approved guardrail version.
- D. Add Automated Reasoning checks to the approved guardrail in each Region, and publish a numbered version so that the organization policy can verify answers against company rules.
- E. Call PutEnforcedGuardrailConfiguration once in the management account with the approved guardrail version so that it is enforced for InvokeModel and Converse in all member accounts.

**39.** An insurance company processes 300,000 claims per day with an AWS Step Functions Standard Workflow. Each execution first runs a 12-step validation and enrichment sequence that completes in about 6 seconds in total, then pauses for up to three days until a human adjuster approves or rejects the claim, and finally runs three steps that issue the payment. Every step is idempotent. State-transition charges now dominate the bill. The company must keep the human-approval pause and keep the full execution history of the approval and payment stages for auditors. Which design lowers cost the MOST with the LEAST change?
- A. Convert the entire workflow to an Express Workflow, implement the adjuster approval with a callback task token, and send execution logs to Amazon CloudWatch Logs for the auditors.
- B. Keep the Standard Workflow for the approval pause and payment steps, and move the 12 validation and enrichment steps into an Express Workflow that it invokes synchronously as one task.
- C. Replace the validation and enrichment steps with one AWS Lambda function that runs them in sequence and then polls for the adjuster decision in a loop until the decision arrives.
- D. Keep the Standard Workflow unchanged, and purchase a three-year Compute Savings Plan in the management account with a commitment sized to the current spend on Step Functions state transitions.

**40.** A company hosts a document-extraction model behind a custom HTTP API on a group of Amazon EC2 GPU instances that run 24 hours a day. About 150 scanned document bundles are uploaded per hour during business hours and almost none overnight. Each request references a 80–300 MB payload in Amazon S3 and takes 2 to 5 minutes to process. Users must receive the result within about 10 minutes and are notified by email when it is ready. The instances are idle roughly 16 hours a day and cost must be reduced. Which change reduces cost the MOST while meeting the requirements?
- A. Keep the model on the EC2 GPU instances, and purchase a three-year Compute Savings Plan with a commitment sized to the current number of instance hours.
- B. Move the model to a SageMaker AI Serverless Inference endpoint with the maximum memory configuration, and set a maximum concurrency that covers the business-hours peak.
- C. Deploy the model to a SageMaker AI asynchronous inference endpoint that scales to zero instances when the backlog is empty, and send completion notifications through Amazon SNS.
- D. Replace the instances with a SageMaker AI batch transform job that an Amazon EventBridge Scheduler schedule starts once per hour to process all bundles uploaded in the previous hour.

**41.** A company runs 90 microservices on Amazon EKS across three Availability Zones in one Region. The services consume events from an Amazon MSK cluster that has brokers in three AZs and a replication factor of 3, and they call each other synchronously through Kubernetes Services. Cost Explorer shows that the DataTransfer-Regional-Bytes usage type is the fastest-growing line item. The platform must continue to tolerate the loss of one AZ, and consumer ordering semantics must not change. Which approach reduces cost with the LEAST impact on availability?
- A. Set client.rack on the consumers and a rack-aware replica selector on the brokers for follower fetching, and enable topology-aware routing on the chattiest Kubernetes Services.
- B. Use node affinity to schedule all consumer pods and the chattiest services into a single Availability Zone, while keeping the MSK brokers and the topic replicas spread across three AZs.
- C. Have consumers connect to the MSK brokers through AWS PrivateLink interface endpoints in each AZ, because endpoints have no hourly charge and no data processing charge.
- D. Reduce the replication factor of the MSK topics from 3 to 1 and set min.insync.replicas to 1, so that data is no longer copied between brokers in different Availability Zones.

**42.** A company operates 45 VPCs in us-east-1. Each VPC has three NAT gateways (one per AZ) serving its private subnets. Forty of the VPCs send less than 100 GB per month to the internet. Five data-processing VPCs pull about 80 TB per month from Amazon S3 and Amazon DynamoDB through their NAT gateways. NAT gateway charges are the largest networking cost. All VPCs are already attached to an AWS Transit Gateway. The company must keep egress highly available across three AZs and wants centralized egress filtering. Which TWO actions reduce cost the MOST? (Choose TWO.)
- A. Route the internet-bound traffic of the 40 low-volume VPCs through the Transit Gateway to a central egress VPC with one NAT gateway per AZ, and delete the NAT gateways in those VPCs.
- B. Create a full mesh of VPC peering connections between every VPC and the egress VPC so that spoke VPCs can use the egress VPC's NAT gateways without Transit Gateway data processing charges.
- C. Send the S3 and DynamoDB traffic of the five data-processing VPCs to the central egress VPC as well, so that a single set of NAT gateways handles all traffic.
- D. Add gateway VPC endpoints for Amazon S3 and Amazon DynamoDB to the five data-processing VPCs, and associate them with the route tables of the private subnets.
- E. Replace the NAT gateways in the five data-processing VPCs with a single large NAT instance in one AZ to avoid the hourly NAT gateway charges.

**43.** A company's shared-services VPC (10.0.0.0/16) hosts an internal REST API behind a Network Load Balancer. Twelve consumer VPCs in 12 AWS accounts in the same Region call only this API, about 1 TB per month in total. Four consumer VPCs use overlapping CIDR ranges, including 10.0.0.0/16, and cannot be renumbered. Today each consumer VPC has its own Transit Gateway attachment that is used only for this API. The company wants the lowest-cost design that works with overlapping CIDRs and does not expose the API to the internet. Which solution should the solutions architect recommend?
- A. Replace the Transit Gateway attachments with VPC peering connections between the shared-services VPC and each consumer VPC, and add more specific routes for the overlapping ranges.
- B. Keep the Transit Gateway and add a private NAT gateway in each overlapping consumer VPC to translate addresses before traffic reaches the shared-services VPC.
- C. Publish the API through an internet-facing Network Load Balancer and restrict access with security groups that allow only the Elastic IP addresses of the consumers' NAT gateways.
- D. Expose the Network Load Balancer as an AWS PrivateLink endpoint service, create an interface endpoint in two AZs of each consumer VPC, and remove the Transit Gateway attachments.

**44.** A company buys a three-year All Upfront Compute Savings Plan in the management account of its AWS Organization, and Savings Plans discount sharing is enabled. Finance charges each business unit (one member account each) monthly for AWS usage. In the month of purchase, the management account's cost shows a spike equal to the full upfront amount, while in later months the business units that benefit from the plan show lower costs with no plan fee attributed to them. Finance needs a monthly report in which each account's cost includes its share of the Savings Plan fee spread over the term, and wants analysts to query it with SQL by account and cost category. What should the solutions architect do?
- A. Create a CUR 2.0 data export to Amazon S3 in the management account, and have analysts use Amazon Athena to query the Savings Plans effective cost columns by account and cost category.
- B. Keep the unblended cost view in AWS Cost Explorer, and have finance manually reallocate the upfront payment to the business units each month by using a spreadsheet of their usage.
- C. Create a CUR 2.0 data export in the management account, and have analysts use Amazon Athena to query the blended cost columns, which average Reserved Instance and On-Demand rates across accounts.
- D. Turn off Savings Plans discount sharing in the billing preferences of the management account, so that each account's cost in the monthly report includes its own plan fees.

**45.** Six product teams run containerized services on one shared Amazon ECS cluster backed by an Auto Scaling group of EC2 container instances that are bin-packed to keep utilization high. The monthly bill shows only EC2 instance costs, which finance cannot attribute to teams. Each ECS service already carries a Team tag. Finance wants monthly showback of compute cost per team based on the CPU and memory that each team's tasks actually consume, reported in the Cost and Usage Report so that analysts can query it, while keeping the shared cluster. What should the solutions architect do?
- A. Add a Team tag to the EC2 instances through the launch template of the Auto Scaling group, activate it as a cost allocation tag, and query the EC2 cost by tag in a CUR 2.0 export.
- B. Create one ECS cluster and one Auto Scaling group per team, tag the instances of each group with the team name, and query the EC2 cost by tag in a CUR 2.0 export.
- C. Enable split cost allocation data for Amazon ECS, include it in a CUR 2.0 export, and activate the Team tag, propagated from the services to their tasks, as a cost allocation tag.
- D. Create a Cost Category with one value per team, and add a split charge rule that distributes the total EC2 cost of the shared cluster evenly across the six teams.

**46.** Three product teams call the same Anthropic foundation model on Amazon Bedrock from a single AWS account by using on-demand inference. Finance wants (1) billed dollars per team in AWS Cost Explorer each month, and (2) token consumption per product feature (a feature is a team-defined label such as summarize-ticket) at prompt granularity for showback analysis. Which TWO actions meet both requirements? (Choose TWO.)
- A. Add a Team tag to the foundation model that the three teams share, activate the tag as a cost allocation tag, and group the Amazon Bedrock charges by that tag in AWS Cost Explorer.
- B. Create an application inference profile with a Team tag for each team, activate the tag as a cost allocation tag, and have each team invoke the model through its own profile.
- C. Create a Cost Category rule that groups the Amazon Bedrock charges by the model and provider product attributes, and use the category as a filter in AWS Cost Explorer.
- D. Use the Amazon CloudWatch token metrics in the AWS/Bedrock namespace for the shared ModelId dimension to calculate each team's share of the monthly Bedrock bill.
- E. Enable model invocation logging to Amazon S3, include the feature label in the requestMetadata of every request, and query token counts by metadata with Amazon Athena.

**47.** A company runs a log-analytics cluster on 12 Amazon EC2 instances. Each instance has a 10 TiB data volume (gp3 with throughput raised to 500 MiB/s) that serves large sequential reads and writes with 1 MiB I/O size and sustains about 300 MiB/s. Latency is not critical, IOPS demand is minimal, and the root volumes are separate. Storage is the main cost driver. Which change lowers cost the MOST while still meeting the throughput requirement?
- A. Replace the data volumes with 10 TiB sc1 (Cold HDD) volumes at the lowest price per GB.
- B. Replace the data volumes with 10 TiB st1 (Throughput Optimized HDD) volumes.
- C. Replace the data volumes with io2 Block Express volumes and provision only the IOPS needed.
- D. Keep the gp3 volumes and purchase a Compute Savings Plan to discount the EBS charges.

**48.** A company protects 300 Amazon EBS volumes (about 1 TB each, roughly 4% daily change) with one AWS Backup rule that creates a daily recovery point and keeps every one in warm storage for 400 days. Compliance requires only (a) daily recovery points for the last 35 days and (b) one recovery point per month for 13 months. Backup storage cost is far above forecast. Which backup plan design meets the requirements at the lowest cost?
- A. Use a single daily rule that moves recovery points to cold storage after 7 days and deletes them after 60 days, so that only a few recent points stay in warm storage.
- B. Use a single daily rule that deletes recovery points after 35 days, and turn on continuous backup for the volumes so that point-in-time recovery covers the 13-month requirement.
- C. Keep the single daily rule, but move recovery points to cold storage after 35 days and delete them after 400 days, so that older points are billed at the cold storage price.
- D. Use a daily rule that deletes recovery points after 35 days, and a monthly rule that moves recovery points to cold storage after 30 days and deletes them after 395 days.

**49.** A company uses AWS Backup across 90 accounts in AWS Organizations (20 production accounts in one OU, 70 non-production accounts in another). A single organization backup policy applies to every account: daily backups of EC2/EBS, Amazon RDS, Amazon Aurora and Amazon EFS with 365-day retention, plus a copy action that replicates every recovery point to a vault in a second Region where it inherits the 365-day retention. The disaster recovery plan needs only the most recent 7 days of recovery points in the second Region, and non-production data needs only 14 days of retention. Which TWO changes reduce cost without violating these requirements? (Choose TWO.)
- A. Replace the single policy with one backup policy per OU, with 14-day retention for the non-production accounts and 365-day retention for the production accounts.
- B. Set an explicit lifecycle on the copy action so that recovery points in the second Region are deleted after 7 days instead of inheriting the 365-day retention.
- C. Move the Amazon RDS and Amazon Aurora recovery points to cold storage after 30 days, and delete them after 365 days, to benefit from the lower per-GB price of that tier.
- D. Enable continuous backup for all supported resources and remove the daily rules, because point-in-time recovery can be kept for any retention period.
- E. Convert the destination vaults in the second Region to logically air-gapped vaults, which have a lower per-GB storage price than standard backup vaults.

**50.** A company must exit two data centers within nine months. It runs about 900 VMware vSphere virtual machines whose connectivity is defined by NSX segments and firewall rules. The team has RVTools inventory exports but no dependency data and no wave plan. The company wants native Amazon EC2 instances rather than a VMware environment on AWS, and wants application grouping, a wave plan, translation of the NSX network configuration into VPC constructs, and replication and cutover with as little manual effort as possible. Which solution should the solutions architect recommend?
- A. Use AWS Transform for VMware to group applications and plan waves, translate an NSX configuration export into VPC constructs, and run the rehost with AWS Transform MGN.
- B. Install the AWS Replication Agent on each virtual machine with AWS Transform MGN alone, and create the VPCs, subnets, and security groups by hand from the NSX configuration.
- C. Deploy Amazon Elastic VMware Service (Amazon EVS) in a VPC, extend the on-premises NSX segments to it with VMware HCX, and move the virtual machines in waves with HCX.
- D. Export each virtual machine as an OVA file to Amazon S3, import it as an AMI by using VM Import/Export, and recreate the subnets and security groups by hand.

**51.** A company runs a RabbitMQ broker on premises that serves 35 internal applications written against AMQP 0-9-1 client libraries. During a phased migration, some applications will move to AWS while others stay on premises for 14 more months, and both groups must keep exchanging messages through the same broker over AWS Direct Connect. The company wants no code changes to the client applications, high availability across Availability Zones, and no operating system patching or broker cluster administration. Which solution meets these requirements?
- A. Replace the broker with Amazon SQS standard queues and Amazon SNS topics reached through interface endpoints over Direct Connect, and update the applications to use the AWS SDK.
- B. Run a RabbitMQ cluster with quorum queues on Amazon EC2 instances in an Auto Scaling group across three Availability Zones, and store the messages on Amazon EBS volumes.
- C. Create an Amazon MQ for RabbitMQ multi-AZ cluster deployment in a VPC that is reachable over Direct Connect, and point the applications to the new broker endpoint.
- D. Create an Amazon MSK cluster across three Availability Zones, and rewrite the applications to produce and consume Apache Kafka topics over Direct Connect.

**52.** A company has 120 ASP.NET MVC applications built on .NET Framework 4.8 that run on Windows Server Amazon EC2 instances after an earlier rehost. Windows licensing and patching effort are now the largest costs of these workloads. The source code is in Git repositories. The company wants to run the applications as Linux containers on AWS Fargate (Graviton is acceptable), remove the Windows licenses, and keep manual porting work as small as possible. Which approach should the solutions architect take?
- A. Rehost the instances again by using AWS Transform MGN onto larger Windows Server instance types with License Included, and patch them with Systems Manager Patch Manager.
- B. Use AWS Transform for .NET to port the repositories to cross-platform .NET, build Linux container images, and deploy them to Amazon ECS on AWS Fargate.
- C. Deploy the existing .NET Framework applications to the Windows Server platform of AWS Elastic Beanstalk, and use managed platform updates to reduce the patching effort.
- D. Rewrite each application as AWS Lambda functions in Node.js behind Amazon API Gateway, and retire the Windows servers after each rewrite is complete.

**53.** A company will rehost 150 Windows and Linux servers from a colocation facility to Amazon EC2 by using AWS Transform MGN. Security policy prohibits replication traffic from crossing the public internet, and the colocation facility is connected to the VPC by AWS Direct Connect with a private virtual interface. After each server launches, the operations team requires that the AWS Systems Manager Agent be installed and a custom Systems Manager document run automatically, with no manual login. Which TWO actions meet these requirements? (Choose TWO.)
- A. In the replication settings template, turn on private IP data routing, and choose a staging area subnet that the source servers can reach over the Direct Connect connection.
- B. In the launch settings, configure post-launch actions that install the SSM Agent and run the custom Systems Manager document after the instances launch.
- C. Deploy the MGN vCenter Client in the colocation facility, and use agentless snapshot-based replication for the servers that run as VMware virtual machines.
- D. After cutover, do not finalize the cutover, so that the staging volumes and replication servers in the staging area subnet keep running as a rollback copy of the migrated servers.
- E. Export each server as an OVA image to Amazon S3 over the private connection, import it by using VM Import/Export, and launch EC2 instances from the resulting AMIs.

**54.** A company replicates 30 Windows and Linux application servers from us-east-1 to us-west-2 by using AWS Elastic Disaster Recovery with the default point-in-time (PIT) retention policy. Ransomware began encrypting data on the source servers at about 02:00. The security team detected it at 05:00 and confirmed that the servers were healthy until 01:30. The us-east-1 Region is then declared unusable for the application, and the company must recover in us-west-2 with data from before the encryption. Which recovery action should the company take?
- A. Launch recovery instances from the latest replicated state and then use AWS Backup to restore the files from the previous day.
- B. Edit the PIT policy to keep 10-minute snapshots for seven days, and then launch the recovery instances from the 01:30 snapshot.
- C. Start failback to the original source servers in us-east-1, whose disks still contain the unencrypted data from before 02:00.
- D. Launch recovery instances in us-west-2 from a point-in-time snapshot taken before the encryption began, such as the 01:00 point.

**55.** A company runs an active/passive application in us-east-1 and us-west-2 across three AWS accounts. It uses an Amazon Aurora Global Database, a DynamoDB global table, Amazon EKS clusters whose pods must be scaled up in the standby Region, and Application Load Balancers with Route 53 failover records. Failover today is a 60-step manual runbook that takes 90 minutes. The company wants a tested failover and failback plan made of ordered steps with sequential and parallel blocks, started manually or automatically by a CloudWatch alarm, able to run without depending on the impaired Region, and producing an execution report for auditors. Which solution meets these requirements?
- A. Create an Amazon Application Recovery Controller (ARC) Region switch plan with execution blocks for Aurora, EKS scaling, and Route 53, started manually or by a CloudWatch alarm.
- B. Associate Route 53 health checks with the failover records of the ALBs in both Regions, use a 10-second request interval, and rely on DNS failover to move the application.
- C. Put AWS Global Accelerator in front of the ALBs in both Regions, and set the traffic dial of the us-east-1 endpoint group to zero when the CloudWatch alarm reports a failure.
- D. Build an AWS Step Functions state machine in us-east-1 that runs the 60 steps in sequential and parallel branches and is started by an EventBridge rule on the CloudWatch alarm.

**56.** A company runs an Amazon EKS cluster in us-east-1 and builds a second EKS cluster in us-west-2 for active/passive disaster recovery with a 15-minute RTO. Application pods use IAM roles through EKS Pod Identity to reach Amazon DynamoDB global tables and AWS Secrets Manager, and the application is exposed over HTTPS through Application Load Balancers whose listeners use AWS Certificate Manager certificates. Manifests are deployed to both clusters by GitOps. The pods are stateless, and data is in Aurora Global Database. In a DR test, the pods in us-west-2 start but receive AccessDenied on AWS API calls, and the ALB listener creation fails because the certificate cannot be found. Which TWO actions fix these problems? (Choose TWO.)
- A. Add managed node groups located in us-west-2 to the existing us-east-1 cluster so that one control plane serves both Regions.
- B. Reuse the certificate that was requested in us-east-1 on the us-west-2 ALB by referencing its ARN in the listener.
- C. Create the EKS Pod Identity associations (or the IRSA OIDC provider and role trust) for the service accounts in the us-west-2 cluster as well.
- D. Rely on the EBS volumes behind the persistent volume claims to be replicated automatically to us-west-2.
- E. Request or import an ACM certificate in us-west-2 and reference it in the us-west-2 ALB listeners.

**57.** A company's internal HR portal is reachable only from corporate networks over AWS Direct Connect and VPN. It runs active/passive in two Regions behind internal Network Load Balancers and is resolved through an Amazon Route 53 private hosted zone that has primary and secondary failover records. The Route 53 health check that the team created against the primary NLB's private IP address always reports unhealthy, so the secondary Region receives all traffic. The company wants automatic DNS failover to the secondary Region only when the primary Region's targets actually fail. Which solution meets this requirement?
- A. Allow the published Route 53 health checker IP address ranges in the NLB's security group so that the endpoint health check can reach the NLB.
- B. Replace the failover records with weighted records that have a TTL of 0 and give all the weight to the primary NLB, so that clients always re-resolve the name.
- C. Create a Route 53 health check that monitors a CloudWatch alarm on the primary NLB's unhealthy host count, and associate it with the primary failover record.
- D. Create a calculated health check that combines the existing endpoint health check with a second endpoint health check against the same private IP address.

**58.** A company's CI pipeline creates Amazon EBS snapshots of golden-image build volumes. These snapshots are not managed by AWS Backup. After a security review, the company must ensure that no principal, including an attacker with administrator credentials or the account root user, can delete any of these snapshots for 180 days after creation, while the snapshots remain usable for creating volumes. The pipeline should apply the control at snapshot creation, and the control must become irreversible after a short validation period. Which solution meets these requirements?
- A. Create a Recycle Bin retention rule of 180 days for EBS snapshots and lock the retention rule.
- B. Lock each snapshot in compliance mode for 180 days with a cooling-off period of 24 hours.
- C. Apply a service control policy to the member account that denies ec2:DeleteSnapshot.
- D. Lock each snapshot in governance mode for 180 days and restrict the ec2:UnlockSnapshot permission to the security team.

**59.** A company runs a payments API on Amazon ECS behind an Application Load Balancer, with an Amazon Aurora MySQL cluster that has a writer and a reader in different Availability Zones. The resilience objective is an RTO of 5 minutes for a writer failure. In a pre-production environment the team wants a repeatable test that measures the customer-visible recovery time, including application reconnection and DNS caching effects, and that stops automatically if checkout errors exceed a safe level. Which approach should the team use?
- A. Fail over the cluster manually with the AWS CLI, and compute the recovery time from the timestamps of the Amazon RDS events that report failover started and completed.
- B. Import the application into AWS Resilience Hub, run an assessment against its resiliency policy, and treat the estimated RTO for an Availability Zone disruption as the measured value.
- C. Initiate a failover in the Amazon RDS console, and poll the DB cluster status until it returns to available while an engineer watches the checkout error rate.
- D. Run an AWS FIS Aurora failover experiment with a checkout error alarm as the stop condition, and time recovery with a CloudWatch Synthetics canary that runs the checkout transaction.

**60.** A company keeps AWS Backup recovery points for its production account in a vault in the same account. The vault is protected by AWS Backup Vault Lock in compliance mode with the grace time expired and a minimum retention of one year. A security assessment for a ransomware scenario assumes that an attacker obtains the root user credentials of the production account and closes the account. The assessment asks for a design change so that the backups survive this scenario with minimal ongoing operations. What should the company do?
- A. Add a copy action to the backup plan that copies recovery points to a logically air-gapped vault in a dedicated backup account with restricted access.
- B. Increase the retention period in the backup plan from one year to ten years, and deny backup:DeleteRecoveryPoint for all principals in the vault access policy.
- C. Add a copy action that copies recovery points to a vault in another Region of the same production account, and lock that vault in compliance mode as well.
- D. Enable AWS Backup Audit Manager with a framework that reports on Vault Lock compliance, and send the daily reports to an Amazon S3 bucket for the security team.

**61.** A company has 60 accounts in AWS Organizations, and teams deploy AWS CloudFormation stacks from the console, the AWS CLI, and several different pipelines. A new policy states that an internet-facing load balancer may be created only if the company's change management system, which exposes an HTTPS API, holds an approved record for the application. The check must run before the resource is provisioned, no matter who deploys the stack. For the first month, violations must be reported without blocking deployments, and after that they must be blocked. Which solution meets these requirements?
- A. Write a CloudFormation Guard Hook with rules stored in Amazon S3 that look up the change record for each load balancer, and activate it in every account with the failure mode set to WARN and later FAIL.
- B. Add a Lambda-backed custom resource to the standard load balancer template that calls the change management API, logs a warning during the first month, and returns FAILED afterwards.
- C. Create a CloudFormation Lambda Hook for load balancer resources that calls the API, activate it in all accounts and Regions with StackSets in WARN mode, and later switch it to FAIL.
- D. Create an AWS Config custom rule that calls the change management API for each new load balancer, send findings to Amazon SNS for the first month, and then enable automatic remediation that deletes violators.

**62.** A company uses a service-managed AWS CloudFormation StackSet, administered from a delegated administrator account, to deploy a baseline of log buckets and IAM roles to the Workloads OU. Automatic deployment is enabled, and new accounts in the OU must keep receiving the baseline automatically. When an account was recently moved to the Suspended OU, which the StackSet does not target, its baseline resources were deleted, and auditors require that they be preserved in such cases. Auditors also found that the management account has no baseline and require it to be covered. Which combination of actions meets these requirements? (Choose TWO.)
- A. Add the organization root to the StackSet deployment targets so that the management account and accounts in every OU receive and keep a stack instance.
- B. Change the automatic deployment settings of the StackSet so that stacks are retained when an account is removed from a target OU.
- C. Replace the StackSet with a self-managed StackSet that lists every member account ID and the management account ID as its deployment targets.
- D. Deploy the same template to the management account as a separate stack, or with a separate self-managed StackSet that targets that account.
- E. Move the management account into the Workloads OU so that the existing StackSet creates a stack instance in it during the next automatic deployment.

**63.** A company's order platform is defined in a single AWS CloudFormation stack that is close to the limit on resources per stack. A new data team must take ownership of the Amazon DynamoDB tables and Amazon S3 buckets in a separate stack. The resources hold production data and must not be replaced or interrupted, the stack has no stack policy, and the change advisory board wants to review the effect of the move before it happens. Which approach meets these requirements with the LEAST manual effort?
- A. Move the table and bucket definitions into a new child template, add it to the parent as a nested stack, and review a change set of the parent stack before executing it.
- B. Edit the templates to move the definitions into a new data stack, create a stack refactor, review the generated preview of actions, and then execute the refactor.
- C. Set DeletionPolicy to Retain on the resources, remove them from the stack with an update, and then import each of them into a new stack by supplying its identifier.
- D. Create the new data stack with the same physical resource names, review its change set, execute it, and then delete the old definitions from the original stack.

**64.** A company deploys zip-based AWS Lambda functions from a central pipeline to 20 workload accounts, where developers also have permission to create and update functions for troubleshooting. The security team requires that only packages built and signed by the pipeline can be deployed and that tampered or unsigned packages are rejected at deployment time. Developers must not be able to get around the control by creating a new function or by weakening the settings. Which combination of actions meets these requirements? (Choose TWO.)
- A. Sign each package in the pipeline with an AWS Signer signing profile, and attach to the functions a code signing configuration that allows that profile and uses the Enforce policy.
- B. Enable Amazon Inspector Lambda code scanning in every account so that packages with critical findings or an unknown origin are blocked before the deployment completes.
- C. Attach to the functions a code signing configuration that uses the Warn policy, and create a CloudWatch alarm that notifies the security team about signature validation failures.
- D. Apply an SCP that denies function creation without the approved code signing configuration and denies changing or removing that configuration except by the pipeline roles.
- E. Record a SHA-256 hash of each package as a function tag in the pipeline, and use an Amazon EventBridge rule with a Lambda function to compare hashes after every update.

**65.** A company runs a Retrieval Augmented Generation application on Amazon EKS that uses its own vector database and a large language model hosted outside Amazon Bedrock. Before each release is promoted, the pipeline must measure whether answers are faithful to the retrieved passages, whether the retrieved context covers the expected answer, and whether answers are correct. The company will not move the retrieval layer or the model, and it wants the LEAST custom scoring code. Which solution meets these requirements?
- A. Load the documents into an Amazon Bedrock knowledge base and run a retrieve-and-generate evaluation job against it with a Bedrock model before each promotion.
- B. Have the pipeline collect the application's answers and run an Amazon Bedrock model evaluation job with programmatic accuracy and toxicity metrics as the quality gate.
- C. Call the ApplyGuardrail API with contextual grounding checks on each test answer, and fail the pipeline when the number of blocked answers exceeds a threshold.
- D. Have the pipeline export prompts, outputs, retrieved passages, and reference answers to Amazon S3, and run Bedrock RAG evaluation jobs on this inference data.

**66.** An online store has already deployed a new recommendation algorithm to its Amazon ECS service, but the code path is inactive. The product team wants to enable it for a gradually increasing percentage of the running tasks over two hours without building or deploying a new task definition. If the checkout error alarm fires during the rollout, the change must be reverted automatically, and operators must be able to turn the feature off quickly at any later time. Which solution meets these requirements with the LEAST custom code?
- A. Roll out an AWS AppConfig feature flag with a gradual deployment strategy and a rollback alarm, and read it through the AppConfig Agent sidecar that already runs in the tasks.
- B. Store the rollout percentage in Systems Manager Parameter Store, and use an AWS Step Functions workflow that raises the value in steps and restores it when the alarm fires.
- C. Store the flag in an environment variable of the ECS task definition, and use a blue/green deployment with a canary traffic shift and a CloudWatch alarm for rollback.
- D. Keep the flag in an Amazon DynamoDB table, and use an Amazon EventBridge rule with a Lambda function that sets the percentage on a schedule and resets it on alarm.

**67.** A company has an AWS CodePipeline pipeline in us-east-1 that builds a release package once and deploys it with AWS CloudFormation in us-east-1. The company now needs a deploy stage for eu-west-1 in the same account. Auditors require that both Regions receive exactly the artifact that was built and tested, and that artifacts at rest are encrypted with customer managed AWS KMS keys in the Region where they are stored. Which solution meets these requirements with the LEAST operational overhead?
- A. Create a second pipeline in eu-west-1 that uses the same source repository and buildspec, and start it from an Amazon EventBridge rule when the first pipeline succeeds.
- B. Set the Region of the new deploy action to eu-west-1, and grant the CloudFormation role access to the existing artifact bucket and KMS key in us-east-1.
- C. Add an artifact store for eu-west-1 with an S3 bucket and a KMS key in that Region to the pipeline, and set the Region of the new deploy action to eu-west-1.
- D. Turn on S3 Cross-Region Replication from the artifact bucket to a bucket in eu-west-1, and set the new action's template location to the replicated objects.

**68.** A company runs 40 Amazon ECS clusters with AWS Fargate tasks in one Region, and new clusters are created often by several teams. Operators need curated dashboards with CPU, memory, and network metrics at the task and container level for all current and future clusters. Application teams must not change their task definitions. Which solution meets these requirements with the LEAST operational overhead?
- A. Set the default containerInsights account setting to enhanced, which turns on the detailed metrics for every current and future cluster in the Region.
- B. Turn on standard Container Insights for each existing cluster, and add a CloudFormation template parameter that enables it on new clusters.
- C. Add the CloudWatch agent as a sidecar container to a shared task definition template and publish container metrics by using embedded metric format.
- D. Set the default containerInsights account setting to enhanced, and update the cluster settings of each existing cluster to use enhanced observability.

**69.** A payments service has eight CloudWatch alarms on errors, latency, and saturation, each of which pages the on-call engineer through Amazon SNS. A single incident usually produces several pages, and every 10-minute deployment causes short alarm spikes that also page. The team wants one page per incident and no pages during deployments, while each alarm stays visible on dashboards. The deployment pipeline can publish a custom metric when a deployment starts and ends. Which solution meets these requirements?
- A. Have the pipeline call DisableAlarmActions for the eight alarms before each deployment and EnableAlarmActions after it, and keep the SNS action on every alarm.
- B. Remove the actions from the eight alarms, create a composite alarm that uses OR across them with the SNS action, and add a deployment alarm as its actions suppressor.
- C. Remove the actions from the eight alarms, create a composite alarm that uses AND across them with the SNS action, and add a deployment alarm to the same rule with NOT.
- D. Increase the evaluation periods of all eight alarms to cover 15 minutes, and send the notifications to an SQS queue that a Lambda function deduplicates before paging.

**70.** A company monitors an internal web application behind an internal Application Load Balancer with an Amazon CloudWatch Synthetics canary that runs in private subnets of the application VPC. The VPC has DNS resolution and DNS hostnames enabled, and security policy forbids internet gateways and NAT gateways in it. The canary's security group can reach the load balancer, but the canary runs fail because results cannot be published. Which combination of actions fixes the problem while meeting the policy? (Choose TWO.)
- A. Move the canary to public subnets of a new VPC that has an internet gateway, and expose the application through an internet-facing Application Load Balancer.
- B. Create an interface VPC endpoint for CloudWatch monitoring in the VPC so that the canary can publish its metrics over a private connection.
- C. Create interface VPC endpoints for CloudWatch Synthetics and AWS Lambda so that the canary can report its run status to the control plane privately.
- D. Assign a public IP address to the network interfaces that the canary uses, and add a default route from the private subnets to the virtual private gateway.
- E. Create a gateway VPC endpoint for Amazon S3 and associate it with the route tables of the canary subnets so that the canary can upload its artifacts.

**71.** A company runs applications on Amazon EKS with both EC2 nodes and Fargate profiles, and the applications expose Prometheus metrics. A self-managed Prometheus server with Grafana often runs out of disk space, and its scrapers need frequent tuning. The team wants to keep its PromQL alerting rules and Grafana dashboards and does not want to operate scrapers or metric storage. Which solution meets these requirements?
- A. Send metrics with an Amazon Managed Service for Prometheus managed collector to a workspace, load the alerting rules into it, and visualize with Amazon Managed Grafana.
- B. Enable Container Insights with enhanced observability on the cluster, rebuild the dashboards in CloudWatch, and convert each alerting rule into a CloudWatch metric alarm.
- C. Keep the Prometheus server, move it to a larger instance with an io2 volume, and add a Thanos sidecar that uploads older metric blocks to Amazon S3 for retention.
- D. Deploy the AWS Distro for OpenTelemetry collector as a DaemonSet that remote-writes to an Amazon Managed Service for Prometheus workspace, with Amazon Managed Grafana.

**72.** A retailer publishes an orders-per-minute custom metric to Amazon CloudWatch. Order volume has strong daily and weekly patterns and grows steadily over the year. The operations team must be alerted when orders fall well below what is normal for that time, including when the publishing service fails and sends no data at all. The team does not want to maintain thresholds manually. Which alarm configuration meets these requirements?
- A. A static-threshold alarm that enters ALARM when the sum of orders is lower than the lowest value seen last month, with missing data treated as breaching.
- B. An anomaly detection alarm that enters ALARM when the metric is below the expected band, with missing data treated as not breaching.
- C. An anomaly detection alarm that enters ALARM when the metric is below the expected band, with missing data treated as breaching.
- D. A composite alarm over separate day and night static-threshold alarms, with missing data ignored so that the current state is kept.

**73.** An AWS Lambda function processes messages from an Amazon SQS queue, its only event source, and calls a partner API that accepts at most 20 concurrent requests. To protect the partner, the team set the function's reserved concurrency to 20. After large batch uploads, the function is throttled heavily and many valid messages end up in the dead-letter queue. The team must keep the partner limit, stop the throttling-driven dead-lettering, and avoid code changes. What should a solutions architect do?
- A. Keep the reserved concurrency at 20, and increase the batch size and the batch window of the event source mapping so that the function is invoked less often.
- B. Replace the reserved concurrency with 20 units of provisioned concurrency so that the function has exactly 20 warm execution environments available for the queue.
- C. Keep the reserved concurrency at 20, and raise the queue's visibility timeout and maxReceiveCount so that throttled messages are retried many more times.
- D. Set maximum concurrency to 20 on the event source mapping, and keep the function's reserved concurrency equal to or higher than that value.

**74.** An AWS Lambda function processes clickstream records from an Amazon Kinesis data stream. Occasionally one malformed record makes the function throw an error, and the affected shard then stops advancing for hours while the same batch is retried. The company requires that processing continue past bad records, that already successful records be retried as little as possible, and that the full content of failed records be kept for later analysis, even after the stream's retention period. Which combination of actions meets these requirements? (Choose TWO.)
- A. Turn on ReportBatchItemFailures for the event source mapping, and change the function to return the sequence number of the record that failed.
- B. Increase the number of shards and set the parallelization factor to 10 so that a bad record delays only a small part of the incoming traffic.
- C. Set a retry limit, turn on BisectBatchOnFunctionError, and configure an Amazon S3 bucket as the on-failure destination of the event source mapping.
- D. Set a retry limit, and configure an Amazon SQS queue as the on-failure destination of the event source mapping to store each discarded record.
- E. Configure an Amazon SQS dead-letter queue on the function itself so that Lambda moves each record that causes an error into that queue.

**75.** A web application runs on an Auto Scaling group of four instances behind an Application Load Balancer, and each new instance needs eight minutes to become ready. A monitoring script detects a slow memory leak and marks the affected instance unhealthy while it is still serving requests; the group then terminates it first, and latency breaches the objective while the replacement starts. The same happens during the weekly instance refresh. The company wants full serving capacity during these replacements without paying for extra instances the rest of the time. Which solution meets these requirements?
- A. Raise the minimum and desired capacity of the group to six instances so that four healthy instances remain whenever one or two are being replaced.
- B. Add an instance maintenance policy that launches before terminating, with minimum healthy 100% and maximum above 100%, and set the default instance warmup.
- C. Increase the health check grace period to 15 minutes, so that unhealthy instances are kept in service until a replacement instance has had time to start.
- D. Add a termination lifecycle hook with a 10-minute timeout, so that each unhealthy instance keeps serving requests while the group launches its replacement.
