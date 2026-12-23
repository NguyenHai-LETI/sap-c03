**1.** A retailer runs a legacy Java web application on EC2 instances in an Auto Scaling group that sits behind an ALB. Shopping-cart state is held in each instance's memory with ALB stickiness enabled, and customers' product-return photos are written to the instance's local disk and collected by a nightly batch job. During scale-in events and Spot interruptions, customers lose their carts and photos disappear before the batch job runs. The company wants the application tier to be fully stateless so that any instance can be terminated at any time without data loss, while keeping code changes small. Which combination of changes meets these requirements? (Choose TWO.)
- A. Store sessions in an Amazon ElastiCache (Valkey) replication group with Multi-AZ automatic failover, and set a TTL on each session key.
- B. Increase the ALB stickiness duration to seven days and set the maximum deregistration delay so that instances can finish serving their sessions before termination.
- C. Have the browser upload photos directly to an Amazon S3 bucket by using presigned URLs issued by the application, and store only the object keys in the application database.
- D. Attach a shared Amazon EBS io2 volume with Multi-Attach to all instances and write both session files and uploaded photos to it.
- E. Write uploads to the instance store and run a cron job every minute that copies new files to Amazon S3.

**2.** An insurance company uses an AWS Step Functions Standard workflow to settle claims. After submitting a claim to a partner, the workflow loops through a Wait state (60 seconds), a Lambda status check, and a Choice state until the partner publishes a settlement file to Amazon S3, which can take from a few hours to 30 days. Long-running executions now fail because the execution history exceeds the maximum number of events. The payment step that follows the loop is not idempotent, so the workflow must stay a Standard workflow. Processing must start within two minutes after the file arrives. Which redesign meets these requirements with the LEAST change to the workflow?
- A. Convert the workflow to an Express workflow so that execution history is not limited by event count, and keep the polling loop.
- B. Replace the loop with a Task state that uses the .waitForTaskToken integration pattern, store the task token in Amazon DynamoDB, and have an S3 event-triggered Lambda function call SendTaskSuccess with the token when the file arrives.
- C. Increase the Wait state to 30 minutes so that the loop generates fewer history events over 30 days.
- D. Ask AWS Support to raise the maximum execution history size quota for the account so that the existing loop can run for 30 days.

**3.** A media company runs 25 microservices on self-managed Kubernetes. The services are packaged as Helm charts, use custom resource definitions, and rely on a log-collection DaemonSet that must run on every node. The platform team is small and wants to stop patching, scaling, and replacing worker nodes. It must keep the Kubernetes API and reuse the existing manifests without rewriting them. Which solution is the MOST operationally efficient?
- A. Create an Amazon EKS cluster and run every namespace on AWS Fargate by using Fargate profiles.
- B. Rewrite the services as Amazon ECS services on AWS Fargate, convert each Helm chart to a task definition, and replace the DaemonSet with a sidecar container.
- C. Create an Amazon EKS cluster with EKS Auto Mode enabled and deploy the existing Helm charts, including the DaemonSet.
- D. Create an Amazon EKS cluster with managed node groups in three Availability Zones, run Cluster Autoscaler, and use AWS Systems Manager Patch Manager to patch the nodes.

**4.** A financial services company keeps container images in a central Amazon ECR private registry in us-east-1. Workloads in 40 accounts also run in eu-west-1 and must pull images from a registry in that Region to reduce latency and cross-Region data transfer. Security requires continuous detection of vulnerabilities in both operating system packages and application language packages, including CVEs published after an image was pushed. Storage governance requires deleting untagged images after seven days in every repository, including those created automatically in eu-west-1. Which combination of steps meets these requirements? (Choose TWO.)
- A. Enable basic scanning with scan on push, and run an Amazon EventBridge scheduled rule that calls StartImageScan for every image each night.
- B. Enable enhanced scanning with Amazon Inspector at the registry level and turn on continuous scanning for the repositories.
- C. Configure cross-Region replication to eu-west-1 and rely on the lifecycle policy of each source repository, which ECR replicates to the destination repository automatically.
- D. Configure private image replication to eu-west-1 and define a repository creation template that contains the seven-day lifecycle rule for untagged images.
- E. Ask each workload account to build and push its own copy of every image to a private repository in eu-west-1.

**5.** A company runs 14 microservices on an Amazon EKS cluster that uses AWS Fargate for all pods. Each team's Kubernetes Ingress resource is annotated to create its own Application Load Balancer through the AWS Load Balancer Controller, which has produced 14 ALBs with a high monthly cost. During rolling updates, clients also receive intermittent 502 errors because old pods are deregistered before the new pods are marked healthy in the ALB target groups. The company wants to fix both problems without changing the application code. Which combination of actions should the solutions architect take? (Choose TWO.)
- A. Add the same IngressGroup name annotation to the Ingress resources so that the controller merges them into a single ALB.
- B. Change each Service to type LoadBalancer so that every service gets its own Network Load Balancer, and remove the Ingress resources.
- C. Increase the ALB idle timeout to 4,000 seconds so that connections to old pods are not dropped during updates.
- D. Enable pod readiness gates for target group health in the application namespaces so that a new pod is considered ready only after the load balancer reports it healthy.
- E. Change the target type of the Ingress resources to instance so that traffic reaches pods through NodePort and kube-proxy.

**6.** A sports-betting company broadcasts live odds to 150,000 concurrent browser clients organized into about 2,000 match channels. Today it uses an Amazon API Gateway WebSocket API: a $connect Lambda function stores connection IDs in DynamoDB, and a fan-out Lambda function reads all connection IDs for a match and calls the @connections API once per client. At peak, a single fan-out takes tens of seconds, and the team spends significant effort on connection housekeeping. Odds updates are produced by services that publish to an Amazon EventBridge event bus. Clients only subscribe, and users sign in with an Amazon Cognito user pool. Which re-architecture reduces fan-out latency and operational overhead the MOST?
- A. Increase the provisioned concurrency of the fan-out Lambda function and partition the DynamoDB connection table by match ID.
- B. Publish odds to an Amazon SNS topic per match and have each browser subscribe to its topic by using an HTTPS endpoint.
- C. Use Amazon ElastiCache (Valkey) pub/sub behind WebSocket servers on Amazon ECS with an Application Load Balancer, and store subscriptions in the cache.
- D. Create an AWS AppSync Events API with a channel namespace for matches, route EventBridge events to the API as a target, and have browsers subscribe over WebSocket by using the Cognito user pool for authorization.

**7.** A bank is building a customer-service AI agent with the LangGraph framework. The agent must call 40 internal REST APIs that are already described by OpenAPI specifications and owned by several teams in different AWS accounts. The tool catalog will grow to hundreds of tools, so the agent's prompt must not enumerate every tool. Security requires that a rule such as "refunds above $500 are never executed without approval" is enforced even if the model is manipulated by prompt injection, and each user session must run in its own isolated compute environment. Which architecture meets these requirements?
- A. Host the agent on Amazon Bedrock AgentCore Runtime, register the APIs as OpenAPI targets in AgentCore Gateway so that the agent discovers tools through semantic search, and enforce the refund rule with AgentCore Policy at the Gateway.
- B. Create an Amazon Bedrock Agents (classic) agent with one action group per API and write the refund rule into the agent instructions.
- C. Run the agent on AWS Fargate, place all 40 tool schemas in the system prompt, and add an Amazon Bedrock guardrail with a denied topic for refunds above $500.
- D. Host the agent on AgentCore Runtime, expose the APIs through a custom MCP server on Amazon EC2, and enforce the refund rule with an instruction in the system prompt.

**8.** A manufacturer is building an Amazon Bedrock knowledge base with a customer-managed vector store over 60,000 maintenance manuals stored in Amazon S3. Technicians often search for exact part numbers such as "XJ-4471-B", but retrieval frequently misses the manual that contains the code. When the right passage is found, the generated answer lacks the procedure steps that immediately precede and follow the matched text. Which changes address both problems? (Choose TWO.)
- A. Switch the vector store to Amazon S3 Vectors so that hybrid search is available for part-number queries.
- B. Use Amazon OpenSearch Serverless as the vector store and configure the retrieval to use hybrid search.
- C. Reduce the chunk size to a fixed 50 tokens with no overlap so that matched passages are more precise.
- D. Increase numberOfResults from 5 to 100 and keep semantic search as the search type.
- E. Configure hierarchical chunking so that small child chunks are matched and larger parent chunks are passed to the model.

**9.** A video-analytics company hosts a computer-vision model that requires a GPU. Customers upload video files of 300 to 800 MB, and the model needs 10 to 25 minutes per file. Requests arrive in unpredictable bursts during working hours, and nothing arrives overnight. Customers accept results within about 45 minutes and want a notification when results are ready. The company wants to avoid paying for idle GPU instances. Which Amazon SageMaker AI design is the MOST cost-effective?
- A. Deploy a real-time endpoint on GPU instances with target tracking auto scaling and a minimum capacity of one instance.
- B. Deploy a Serverless Inference endpoint with the maximum memory configuration and invoke it synchronously from the upload workflow.
- C. Schedule a batch transform job every hour that processes all videos uploaded during the previous hour.
- D. Deploy an asynchronous inference endpoint on GPU instances that reads inputs from and writes outputs to Amazon S3, publishes completion to Amazon SNS, and scales to zero instances when the queue is empty.

**10.** A manufacturer runs a 15 TB SQL Server database on VMware that stores its data on iSCSI volumes. The plant's production system needs low-latency access to the entire dataset, and the company cannot accept reads that miss a local cache and travel over the WAN link to AWS. The company also wants regular point-in-time copies in AWS that it can restore as Amazon EBS volumes in a recovery VPC, with minimal change to the on-premises environment. Which solution meets these requirements?
- A. Deploy an Amazon S3 File Gateway, move the database files to an NFS share, and enable S3 Versioning on the bucket.
- B. Deploy an AWS Storage Gateway Volume Gateway in stored volume mode, present the volumes to the database servers over iSCSI, and schedule snapshots to AWS.
- C. Deploy an AWS Storage Gateway Volume Gateway in cached volume mode with a cache sized to the working set, and schedule snapshots to AWS.
- D. Deploy an AWS Storage Gateway Tape Gateway and have the backup software write nightly full backups to virtual tapes.

**11.** A company hosts public content in an Amazon Route 53 public hosted zone named example.com, which contains records for www.example.com, shop.example.com, and status.example.com. To make shop.example.com resolve to an internal Network Load Balancer for clients inside a VPC, an engineer created a private hosted zone named example.com, associated it with the VPC, and added only a shop record. Since then, EC2 instances in the VPC cannot resolve www.example.com or status.example.com, although the internet still resolves them correctly. The company wants instances in the VPC to keep resolving shop.example.com to the internal load balancer and to resolve all other names publicly, with the LEAST ongoing operational effort. What should the solutions architect do?
- A. Copy the www and status records into the private hosted zone and update both zones whenever those records change.
- B. Disassociate the private hosted zone from the VPC and add an /etc/hosts entry for shop.example.com on each instance by using user data.
- C. Replace the private hosted zone with one named shop.example.com, associate it with the VPC, and keep the record for the internal load balancer in it.
- D. Create a Route 53 Resolver outbound endpoint with a forwarding rule for example.com that targets the VPC resolver address.

**12.** A utilities company operates 300 bare-metal servers in its own data centers that already run Kubernetes workloads. It wants a single Amazon EKS-managed Kubernetes control plane that also manages those on-premises servers as worker nodes, so that platform engineers use the same cluster operations as for cloud clusters. The company does not want to buy new hardware or operate the control plane itself. Two redundant AWS Direct Connect connections provide stable, private connectivity to the Region. Which solution meets these requirements?
- A. Use Amazon EKS Hybrid Nodes to join the on-premises servers to an EKS cluster whose control plane runs in the Region.
- B. Deploy Amazon EKS Anywhere on the existing servers and operate the cluster's control plane locally.
- C. Install AWS Outposts racks in the data centers and run Amazon EKS worker nodes on them.
- D. Register the servers with Amazon ECS Anywhere and run the workloads as ECS tasks with the EXTERNAL launch type.

**13.** A company with 120 AWS accounts across three Regions has had several outages caused by overlapping VPC CIDR ranges that were chosen manually by application teams. The central network team wants new VPC CIDRs to be allocated automatically without overlaps, wants application teams to be unable to create a VPC with a self-chosen CIDR, and wants an inventory of all CIDR usage and compliance. Which solution meets these requirements?
- A. Maintain a shared spreadsheet of allocated CIDRs and require teams to request a range through a Service Catalog product, which uses a Lambda function to update the spreadsheet.
- B. Use the free tier of Amazon VPC IP Address Manager (IPAM) in the network account, share the top-level pool with the organization by using AWS RAM, and ask teams to select the pool when they create VPCs.
- C. Create an AWS Config organizational custom rule that detects overlapping CIDRs and invokes a Lambda function to delete the offending VPC.
- D. Use IPAM with the advanced tier, integrated with AWS Organizations with a delegated administrator, create regional and environment pools, share the pools through AWS RAM, and attach an SCP that denies creating a VPC unless an IPAM pool is specified.

**14.** A company is launching a new fleet of microservices on Nitro-based EC2 instances in IPv6-only private subnets of a dual-stack VPC to eliminate public IPv4 address charges. The services must call a third-party payment API that publishes only IPv4 (A) records. Each Availability Zone has a NAT gateway in a public subnet that has an IPv4 CIDR block. Which combination of steps allows the instances to reach the API? (Choose TWO.)
- A. Create an egress-only internet gateway and add a 0.0.0.0/0 route that targets it in the private subnet route tables.
- B. Enable DNS64 on the IPv6-only subnets.
- C. Assign an Elastic IP address to each instance so that it can reach the API directly over IPv4.
- D. Add a route for 64:ff9b::/96 that targets the NAT gateway in the same Availability Zone to the private subnet route tables.
- E. Associate a secondary IPv4 CIDR block with the private subnets and add a default IPv4 route to the NAT gateway.

**15.** An Amazon EKS cluster in a VPC with CIDR 10.20.0.0/16 uses the Amazon VPC CNI and runs out of pod IP addresses because each private subnet is a /24 and cannot be resized. The company's entire 10.0.0.0/8 space is already allocated across accounts and on premises, so no additional RFC 1918 range can be used. Pods only communicate with services inside the VPC and with other networks through source NAT on the node. The cluster cannot be recreated, and the on-premises integrations are IPv4-only. What should the solutions architect do?
- A. Modify the existing subnets to /20 CIDR blocks so that each node can allocate more pod IP addresses.
- B. Migrate the workloads to a new IPv6-only EKS cluster and use DNS64 to reach the IPv4-only on-premises systems.
- C. Associate a secondary CIDR block from 100.64.0.0/10 with the VPC, create new subnets from it in each Availability Zone, and enable VPC CNI custom networking with an ENIConfig for each AZ.
- D. Replace the worker nodes with larger instance types that support more elastic network interfaces per node.

**16.** An ad-tech company is migrating an on-premises Apache Kafka deployment used by 30 producer and consumer applications that rely on Kafka client libraries and Kafka Connect. Traffic is highly unpredictable: it can rise 20-fold within minutes during campaigns and is nearly idle at night. The team does not want to size brokers or rebalance partitions. Applications must keep using the Kafka protocol with minimal code changes, and IAM-based authentication is acceptable. Which solution meets these requirements?
- A. Rewrite the applications to use Amazon Kinesis Data Streams in on-demand mode with the Kinesis Client Library.
- B. Use Amazon MSK Serverless and update the clients to authenticate with IAM.
- C. Use Amazon MSK Provisioned with Kafka ACLs and enable broker storage auto scaling.
- D. Replace the Kafka cluster with Amazon Data Firehose delivery streams that write to Amazon S3.

**17.** A company runs a billing system on Amazon Aurora MySQL Global Database with the primary cluster in us-east-1 and secondary clusters in eu-west-1 and ap-southeast-1. Auditors require a quarterly exercise that moves the writer role to eu-west-1 for several hours and then back to us-east-1, with zero data loss and without changing the number of clusters or Regions in the global database. The application connects through the global writer endpoint. Which approach should the solutions architect use?
- A. Perform a global database switchover to the eu-west-1 cluster, and perform another switchover back to us-east-1 after the exercise.
- B. Perform a managed failover to the eu-west-1 cluster with data loss allowed, and fail back the same way after the exercise.
- C. Remove the eu-west-1 cluster from the global database to promote it to a standalone cluster, and create a new secondary cluster in us-east-1 after the exercise.
- D. Create a cross-Region read replica of the primary in eu-west-1 and promote it, then repoint the application to the new writer.

**18.** An e-commerce company stores its product catalog and inventory in a single Amazon DynamoDB table. During flash sales, a few hot catalog items generate most of the reads, and the company needs microsecond read latency for them. Catalog reads can be eventually consistent, but inventory-count reads must be strongly consistent. The team wants to avoid writing cache-management logic and can only change the DynamoDB client used by the application. Which solution meets these requirements?
- A. Place an Amazon ElastiCache (Valkey) cluster in front of the table and implement a cache-aside pattern with TTLs in the application.
- B. Use Amazon MemoryDB as a cache in front of the table and write product data to both MemoryDB and DynamoDB from the application.
- C. Deploy a DynamoDB Accelerator (DAX) cluster, use the DAX client for catalog reads, and keep issuing strongly consistent reads for inventory counts, which DAX passes through to DynamoDB.
- D. Deploy a DAX cluster and set ConsistentRead to true on all reads so that DAX caches both the catalog and the inventory results.

**19.** A genomics company stores 400 TB of sequencing data in Amazon S3. Each day a pipeline starts 500 EC2 instances for about six hours. The instances need a POSIX file system that delivers very high aggregate throughput to the shared dataset, and results must return to Amazon S3. The file system is not needed between runs, and the company wants the LOWEST cost for this pattern. Which solution meets these requirements?
- A. Create an Amazon EFS file system in Elastic throughput mode and copy the dataset to it before each run.
- B. Create an Amazon FSx for OpenZFS file system with Multi-AZ deployment and copy the dataset to it before each run.
- C. Create a persistent Amazon FSx for Lustre file system linked to the S3 bucket and keep it running between runs.
- D. Create a scratch Amazon FSx for Lustre file system linked to the S3 bucket for each run and export the results to S3 before deleting it.

**20.** A company is building a mobile app for field technicians and an API for partner systems. Technicians sign in through the company's SAML identity provider by using an Amazon Cognito user pool. After sign-in, the app must upload inspection videos directly to Amazon S3 with temporary AWS credentials that restrict each technician to a personal prefix. Separately, back-end systems of partner companies, with no human user present, must call a REST API behind Amazon API Gateway by presenting access tokens that carry scopes such as read:inspections or write:inspections. Which combination of steps meets these requirements? (Choose TWO.)
- A. Create an IAM user for each partner system, issue long-term access keys, and use an API Gateway resource policy that lists the partners' IAM user ARNs.
- B. Configure the mobile app to use the implicit grant flow of the user pool and send the resulting access token to Amazon S3 in the Authorization header.
- C. Add an Amazon Cognito identity pool that trusts the user pool, and attach to the authenticated role an IAM policy that scopes S3 access to a prefix built from the ${cognito-identity.amazonaws.com:sub} policy variable.
- D. Enable unauthenticated guest access in the identity pool and restrict S3 access with a bucket policy condition on the technician's device ID.
- E. Define a resource server with custom scopes in the user pool, create one app client per partner that uses the client credentials grant, and use a Cognito authorizer on the API methods to validate the scopes.

**21.** A company has 90 AWS accounts in an organization and uses six AWS Regions. The security team must (1) be notified whenever any S3 bucket policy, IAM role trust policy, or KMS key policy in the organization grants access to a principal outside the organization, and (2) block infrastructure-as-code changes that would introduce such access before they are deployed through the CI/CD pipeline. Which combination of steps meets these requirements? (Choose TWO.)
- A. Create an IAM Access Analyzer external access analyzer with the organization as the zone of trust in every Region that is in use, from the delegated administrator account, and route the findings to Amazon EventBridge for notification.
- B. Create a single external access analyzer in us-east-1 with the organization as the zone of trust, because findings are aggregated for all Regions automatically.
- C. Create an unused access analyzer for the organization and send its findings to the security team.
- D. Attach an SCP to the organization root that denies s3:PutBucketPolicy, iam:UpdateAssumeRolePolicy, and kms:PutKeyPolicy in all accounts.
- E. Add IAM Access Analyzer custom policy checks, such as CheckNoNewAccess against the approved version of each policy, as a pipeline stage that fails the deployment when new access is detected.

**22.** A company runs 60 on-premises Linux servers that upload nightly exports to Amazon S3 by using IAM user access keys stored in configuration files. The security team wants to eliminate long-term credentials. The company already operates an internal certificate authority (CA) that issues an X.509 certificate to every server. When a server is decommissioned or compromised, the CA revokes its certificate, and AWS must then stop issuing credentials to that server. Which approach satisfies these requirements while requiring the LEAST ongoing administration?
- A. Create an IAM Roles Anywhere trust anchor that references the internal CA, a profile that maps to an IAM role with s3:PutObject permission, and a role trust policy that conditions on the certificate attributes. Configure the servers to use the AWS signing helper as a credential process, and import the CA's certificate revocation list into the trust anchor.
- B. Create an IAM Roles Anywhere trust anchor that references the internal CA and configure it to query the CA's OCSP responder on each session request so that revoked certificates are rejected.
- C. Register the servers with AWS Systems Manager hybrid activations and have the export applications call Amazon S3 by using the credentials that the SSM Agent obtains for the managed instance.
- D. Store the IAM user access keys in AWS Secrets Manager, rotate them every 24 hours with a rotation function, and distribute the new keys to the servers over SSH.

**23.** A data-migration job runs on an Amazon EC2 instance in a tooling account and uses the instance profile role. The job calls sts:AssumeRole to assume a hub role in a shared account, and then uses the hub role's credentials to assume a migration role in each of 12 target accounts. Each migration role has a maximum session duration of 6 hours. The job needs about 4 hours per account, but the AssumeRole call for the migration role with DurationSeconds set to 14400 fails. The security team does not allow long-term credentials. What should the solutions architect change?
- A. Increase the maximum session duration of the hub role to 12 hours so that the chained call can request a longer session.
- B. Update the trust policy of each migration role to trust the instance profile role, and have the job assume each migration role directly from the instance role with DurationSeconds set to 14400.
- C. Have the job call GetSessionToken with DurationSeconds set to 14400 by using the hub role's credentials, and use the returned credentials in the target accounts.
- D. Pass a session policy in the AssumeRole call to extend the session duration beyond the role-chaining limit.

**24.** A company runs an Amazon EKS platform where pods use mutual TLS for service-to-service traffic. The security policy requires each workload certificate to be valid for no more than three days, and thousands of certificates are issued and replaced every day. The certificates are for internal DNS names and are not presented to browsers. The company wants to avoid operating revocation infrastructure and to keep CA costs as low as possible. Which solution meets these requirements?
- A. Request ACM exportable public certificates for the company's domain and export them to the pods.
- B. Create an AWS Private CA in general-purpose mode, issue certificates with a three-day validity, and publish a certificate revocation list to Amazon S3.
- C. Create an AWS Private CA subordinate CA in short-lived certificate mode and issue certificates with a three-day validity.
- D. Buy certificates from a commercial CA, import them into AWS Certificate Manager, and mount them into the pods through Kubernetes secrets.

**25.** A medical-device manufacturer signs firmware images with keys whose signatures must remain verifiable and unforgeable for 15 years. Its customer-facing API behind an Application Load Balancer carries sensitive patient telemetry that must be protected against harvest-now-decrypt-later attacks, and some older clients support only TLS 1.2. Data at rest is stored in Amazon S3 with SSE-KMS using symmetric keys. Which combination of actions addresses the quantum-computing risk? (Choose TWO.)
- A. Rotate all symmetric KMS keys every 30 days and re-encrypt the S3 objects, because AES-256-GCM is vulnerable to quantum attacks.
- B. Create KMS asymmetric keys with an ML-KEM key spec and configure the S3 buckets to use them for SSE-KMS.
- C. Create an AWS KMS key with an ML-DSA key spec and use it to sign the firmware images.
- D. Select an ALB security policy that supports TLS 1.3 with hybrid post-quantum key exchange for the API listeners, and let clients that only support TLS 1.2 keep using classical key exchange.
- E. Restrict the ALB listeners to a TLS 1.2-only security policy so that clients cannot downgrade the key exchange.

**26.** A payments company must keep the keys that protect cardholder data in single-tenant, FIPS 140 level 3 hardware security modules (HSMs) that it controls exclusively. The data is stored in Amazon S3 and on Amazon EBS volumes and is accessed through AWS services that integrate with AWS KMS. Auditors also want key-usage events recorded in AWS CloudTrail. The design must survive the loss of an Availability Zone. Which solution meets these requirements?
- A. Create AWS KMS customer managed keys with imported key material and enable key deletion protection.
- B. Create an AWS CloudHSM cluster with a single HSM, and encrypt the data in the application with PKCS#11 before uploading it to Amazon S3.
- C. Create an AWS KMS external key store that points to an on-premises HSM and use its keys for S3 and EBS encryption.
- D. Create an AWS CloudHSM cluster with two HSMs in different Availability Zones, register it as an AWS KMS custom key store, and create the KMS keys in that key store for S3 and EBS encryption.

**27.** A company with 70 accounts in AWS Organizations must retain all management events from every account and Region for seven years, plus S3 data events for 12 regulated buckets. Auditors require that application-account administrators cannot disable or alter the logging, that tampering with log files is detectable, and that investigators can query the logs with SQL. The company prefers a solution that is based on Amazon S3 and Amazon Athena. Which solution meets these requirements?
- A. Create a multi-Region organization trail from the management account or a delegated administrator, deliver it to an S3 bucket in a Log Archive account with SSE-KMS, log file integrity validation, and S3 Object Lock, add data event selectors for the 12 buckets, and query the logs with Athena.
- B. Use AWS CloudFormation StackSets to create a trail in each member account that delivers to a central S3 bucket, and grant application administrators read-only access to the trails.
- C. Rely on CloudTrail Event history in each account and export it to Amazon S3 every 90 days by using a scheduled Lambda function.
- D. Enable AWS Config in each account and use its configuration history as the record of API activity, delivered to a central S3 bucket.

**28.** An organization uses the default FullAWSAccess SCP at the root and on every OU. A security engineer attached a new SCP that allows only Amazon EC2, Amazon S3, and IAM actions to the Sandbox OU in order to implement an allow list of approved services. Sandbox users can still create AWS Lambda functions. The engineer must enforce the allow list for the Sandbox accounts without affecting any other OU. What should the engineer do?
- A. Remove the FullAWSAccess SCP from the organization root so that only the allow-list SCP grants access.
- B. Detach the FullAWSAccess SCP from the Sandbox OU, leave the allow-list SCP attached to that OU, and keep FullAWSAccess at the root and on the other OUs.
- C. Move the allow-list SCP to the organization root so that it applies to every OU and account.
- D. Attach an IAM permissions boundary that allows only EC2, S3, and IAM actions to every IAM role in the Sandbox accounts.

**29.** A company shares data with external partners through Amazon S3 buckets and Amazon SQS queues in 50 member accounts. Partner principals in other AWS organizations access these resources through resource-based policies. A new compliance rule requires that all access to these resources, including access by principals outside the organization, use TLS, and that application teams cannot bypass the rule by editing their own resource policies. SCPs are already in use. Which solution enforces the TLS rule?
- A. Attach an SCP to the root that denies S3 and SQS actions when aws:SecureTransport is false.
- B. Deploy the AWS Config rule s3-bucket-ssl-requests-only with automatic remediation to every account.
- C. Use CloudFormation StackSets to deploy a bucket policy that denies non-TLS requests to every existing bucket.
- D. Attach a resource control policy (RCP) to the root or OUs that denies the S3 and SQS actions for all principals when aws:SecureTransport is false.

**30.** A company with 60 accounts and three Regions enabled the Host Management configuration of AWS Systems Manager Quick Setup for the whole organization, expecting security patches to be installed monthly. Months later, Patch Manager compliance reports show many instances with missing approved patches, and no patches were ever installed. The company wants approved patches installed monthly under a custom patch baseline across all accounts and Regions, with minimal per-account effort and a single schedule. Which solution meets these requirements?
- A. Create a maintenance window with a Run Command task for AWS-RunPatchBaseline in Install mode in every account and every Region.
- B. Reconfigure the Host Management Quick Setup so that its patching operation installs patches instead of scanning.
- C. Create a Patch Manager patch policy through Quick Setup that targets the organization and the three Regions, uses the custom baseline, and runs on a schedule with the Scan and install operation.
- D. Enable Amazon Inspector for the organization and configure it to remediate the vulnerabilities that it finds.

**31.** A company has 80 accounts in AWS Organizations. The security team already created an organization aggregator for AWS Config in the Security Tooling account and can see configuration data there. It must now enforce a set of CIS-aligned Config rules in every account and in every Region in use, automatically remediate public S3 buckets by running an AWS Systems Manager Automation runbook, include new accounts automatically, and minimize per-account setup. Which solution meets these requirements?
- A. From the Security Tooling account, registered as a delegated administrator for AWS Config, deploy an organization conformance pack that includes the remediation action to the target Regions, and make sure that configuration recorders are enabled in the member accounts.
- B. Add the Config rules to the aggregator so that it pushes the rule evaluations down to the member accounts.
- C. Use CloudFormation StackSets with self-managed permissions to deploy the Config rules and the remediation to a list of account IDs that the team maintains.
- D. Enable AWS Security Hub CSPM cross-Region aggregation, which deploys the required Config rules to all member accounts automatically.

**32.** A European government agency is moving citizen-services workloads to AWS. Legislation requires that the infrastructure be operated independently, only by EU-resident personnel under EU legal jurisdiction, with all customer data, metadata, and operations kept in the EU and operationally independent from other AWS Regions. The agency already uses customer managed KMS keys in eu-central-1 and an SCP that denies all other Regions. Which action best meets the requirement?
- A. Keep the workloads in eu-central-1, enable the AWS Control Tower data residency controls on the OU, and move the KMS keys to an external key store.
- B. Deploy the workloads in the AWS European Sovereign Cloud.
- C. Install AWS Outposts racks in the agency's EU data centers and run the workloads there, managed through an existing commercial Region.
- D. Deploy the workloads in the AWS GovCloud (US) partition and restrict operator access with IAM policies.

**33.** A company processes personal data of EU residents, and its policy requires that the data never be processed outside the EU. An SCP in the AI account allows only eu-central-1 and eu-west-1 through aws:RequestedRegion. The application calls an Amazon Bedrock foundation model through an EU geographic inference profile, but the calls now fail with AccessDenied errors. The model is available in the account only through that inference profile. Which solution restores access while meeting the residency requirement?
- A. Switch to a global inference profile and add "unspecified" to the Regions allowed by the SCP.
- B. Remove the Region-deny SCP from the AI account, because cross-Region inference requests are not evaluated against SCPs.
- C. Keep using the EU geographic inference profile and update the SCP to allow every EU destination Region that the profile can route to.
- D. Call the model directly in eu-central-1 with a foundation model ID instead of the inference profile, and keep the SCP unchanged.

**34.** A threat-modeling workshop for an internal contract-approval workflow produced two findings. First, a compromised operator could modify stored contract PDFs without detection (tampering). Second, an approver could later deny having approved a payment (repudiation). The team must select controls that directly address these two threats with the LEAST additional operational overhead. Which combination of controls should the team choose? (Choose TWO.)
- A. Place AWS Shield Advanced and AWS WAF rate-based rules in front of the approval application.
- B. Enable S3 Versioning and S3 Object Lock in compliance mode on the contracts bucket, and sign the digest of each approved contract with an AWS KMS asymmetric key.
- C. Require multi-factor authentication for all operators through AWS IAM Identity Center.
- D. Enable Amazon GuardDuty in every account and send its findings to AWS Security Hub.
- E. Deliver an organization CloudTrail trail with log file integrity validation to a bucket in a separate Log Archive account that uses S3 Object Lock, and record every approval action as an API call by the approver's federated role.

**35.** A healthcare company in Germany uses Amazon Bedrock from eu-central-1 through an EU geographic inference profile in 12 accounts. Auditors require, for seven years, (1) which IAM principal invoked which model, (2) the full prompt and response text, kept immutable, and (3) evidence of which Region processed each request. Which solution meets these requirements?
- A. Enable CloudTrail data events for InvokeModel in an organization trail, because the event records contain the prompt and response text.
- B. Enable model invocation logging in each account with a single S3 bucket in the Log Archive account as the destination.
- C. Enable model invocation logging to Amazon CloudWatch Logs in each account with a seven-year retention period, and use the log groups as the only audit source.
- D. Enable model invocation logging in each account to an S3 bucket in the same account and Region, replicate it within the Region to a Log Archive bucket with S3 Object Lock, and use the organization trail events in the source Region, which include the inference Region, for the principal and processing-Region evidence.

**36.** A company hosts an internal assistant on Amazon Bedrock AgentCore Runtime. Employees authenticate with the company's OIDC identity provider (Okta). The agent must read each employee's Google Calendar, acting on behalf of that employee only after the employee consents. Security requires that only callers presenting a valid token from Okta can invoke the agent, and that third-party OAuth tokens are not visible to the agent's code or stored in the application's own database. Which design meets these requirements?
- A. Configure the Runtime with a JWT authorizer that uses the Okta discovery URL and allowed audience, and use an AgentCore Identity outbound OAuth credential provider for Google with the authorization code (3LO) flow, with tokens kept in the token vault encrypted by a KMS key.
- B. Keep the Runtime on IAM SigV4 inbound authentication, and have the web front end pass the employee's e-mail address in the user-ID header so that the agent can request Google tokens for that user.
- C. Use an OAuth client credentials (2LO) flow with a single shared Google service account, and give the agent code the client secret through an environment variable.
- D. Store each employee's Google OAuth tokens in Amazon DynamoDB, encrypted with a KMS key, and let the agent code read and refresh them.

**37.** A finance company uses an AI agent that proposes supplier payments. Payments above a threshold must be approved by a human in a separate finance account before execution. Approval may take up to five days, and the request must be rejected automatically if no decision arrives within seven days. All decisions must be auditable, and the approved payment action must run only once. The payment step is not idempotent. Which solution meets these requirements?
- A. Use an AWS Step Functions Express workflow with a .waitForTaskToken task and publish the task token to the approver.
- B. Use a Step Functions Standard workflow with a .waitForTaskToken task that has a seven-day timeout and a Catch for States.Timeout that routes to the rejection path, and have an API and Lambda function in the account of the state machine receive the approver's decision and call SendTaskSuccess or SendTaskFailure.
- C. Use a Step Functions Standard workflow with a .waitForTaskToken task, and have the finance account's approval application call SendTaskSuccess directly with its own credentials.
- D. Send an approval e-mail, wait seven days in a Wait state, and then read the decision from an Amazon DynamoDB table before running the payment.

**38.** A company uses Amazon Bedrock in 60 accounts of an AWS Organizations organization. Applications call models through InvokeModel and Converse, and also through Knowledge Base RetrieveAndGenerate and agents. The company must ensure that every model invocation in all accounts is evaluated by an approved guardrail that applies content filters and PII masking, without requiring developers to change their code. Guardrail versions must not be modifiable by member accounts. Which combination of steps meets these requirements? (Choose TWO.)
- A. In the management account, create the guardrail in each Region where Bedrock is used, publish a numbered version, and attach a resource-based policy that allows bedrock:ApplyGuardrail for the organization.
- B. Enable the Amazon Bedrock policy type in AWS Organizations and attach a Bedrock policy that references the guardrail ARN and version to the organization root.
- C. Attach an SCP to the root that denies InvokeModel and Converse unless the bedrock:GuardrailIdentifier condition key matches the approved guardrail.
- D. Add Automated Reasoning checks to the guardrail so that the organization policy can verify answers against company rules.
- E. Call PutEnforcedGuardrailConfiguration in the management account to enforce the guardrail in all member accounts.
