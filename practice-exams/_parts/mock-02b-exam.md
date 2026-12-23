**39.** An insurance company processes 300,000 claims per day with an AWS Step Functions Standard Workflow. Each execution first runs a 12-step validation and enrichment sequence that completes in about 6 seconds in total, then pauses for up to three days until a human adjuster approves or rejects the claim, and finally runs three steps that issue the payment. Every step is idempotent. State-transition charges now dominate the bill. The company must keep the human-approval pause and keep the full execution history of the approval and payment stages for auditors. Which design lowers cost the MOST with the LEAST change?
- A. Convert the entire claims workflow to an Express Workflow and implement the adjuster approval by using a callback task token.
- B. Keep a Standard Workflow as the outer orchestrator for the approval pause and payment steps, and move the 12 short validation and enrichment steps into an Express Workflow that the Standard workflow invokes synchronously as a single task.
- C. Replace the validation and enrichment steps with one AWS Lambda function that polls for the adjuster decision in a loop until the decision arrives.
- D. Keep the Standard Workflow unchanged and purchase a Compute Savings Plan, which discounts Step Functions state transitions.

**40.** A company hosts a document-extraction model on an Amazon SageMaker AI real-time endpoint that runs on a GPU instance 24 hours a day. About 150 scanned document bundles are uploaded per hour during business hours and almost none overnight. Each request references a 80–300 MB payload in Amazon S3 and takes 2 to 5 minutes to process. Users must receive the result within about 10 minutes and are notified by email when it is ready. The endpoint is idle roughly 16 hours a day and cost must be reduced. Which change reduces cost the MOST while meeting the requirements?
- A. Keep the real-time endpoint and purchase a SageMaker AI Savings Plan sized to the current instance hours.
- B. Move the model to a SageMaker Serverless Inference endpoint with the maximum memory configuration.
- C. Deploy the model to an asynchronous inference endpoint, configure auto scaling with a minimum of zero instances based on the backlog per instance, and send results to Amazon S3 with an Amazon SNS notification.
- D. Replace the endpoint with a Batch Transform job that an Amazon EventBridge Scheduler rule starts once per hour for all uploads of the previous hour.

**41.** A company runs 90 microservices on Amazon EKS across three Availability Zones in one Region. The services consume events from an Amazon MSK cluster that has brokers in three AZs and a replication factor of 3, and they call each other synchronously through Kubernetes Services. Cost Explorer shows that the DataTransfer-Regional-Bytes usage type is the fastest-growing line item. The platform must continue to tolerate the loss of one AZ, and consumer ordering semantics must not change. Which approach reduces cost with the LEAST impact on availability?
- A. Configure consumers for follower fetching by setting client.rack to their AZ ID with a rack-aware replica selector on the brokers, and enable topology-aware routing that prefers same-zone endpoints on the chattiest Kubernetes Services.
- B. Use node affinity to schedule all consumer pods and the chattiest services into a single Availability Zone while keeping the MSK brokers in three AZs.
- C. Have consumers connect to the MSK brokers through AWS PrivateLink interface endpoints in each AZ, because traffic through endpoints is not charged for inter-AZ transfer.
- D. Reduce the MSK topic replication factor from 3 to 1 so that data is no longer copied between Availability Zones.

**42.** A company operates 45 VPCs in us-east-1. Each VPC has three NAT gateways (one per AZ) serving its private subnets. Forty of the VPCs send less than 100 GB per month to the internet. Five data-processing VPCs pull about 80 TB per month from Amazon S3 and Amazon DynamoDB through their NAT gateways. NAT gateway charges are the largest networking cost. All VPCs are already attached to an AWS Transit Gateway. The company must keep egress highly available across three AZs and wants centralized egress filtering. Which TWO actions reduce cost the MOST? (Choose TWO.)
- A. Route the internet-bound traffic of the 40 low-volume VPCs through a central egress VPC that has one NAT gateway per AZ and is attached to the existing Transit Gateway, and delete the NAT gateways in those 40 VPCs.
- B. Create a full mesh of VPC peering connections between every VPC and the egress VPC so that spoke VPCs can use the egress VPC's NAT gateways without Transit Gateway data processing charges.
- C. Send the S3 and DynamoDB traffic of the five data-processing VPCs to the central egress VPC as well, so that a single set of NAT gateways handles all traffic.
- D. Add gateway VPC endpoints for Amazon S3 and Amazon DynamoDB to the route tables of the five data-processing VPCs.
- E. Replace the NAT gateways in the five data-processing VPCs with a single NAT instance in one AZ to avoid hourly NAT gateway charges.

**43.** A company's shared-services VPC (10.0.0.0/16) hosts an internal REST API behind a Network Load Balancer. Twelve consumer VPCs in 12 AWS accounts in the same Region call only this API, about 1 TB per month in total. Four consumer VPCs use overlapping CIDR ranges, including 10.0.0.0/16, and cannot be renumbered. Today each consumer VPC has its own Transit Gateway attachment that is used only for this API. The company wants the lowest-cost design that works with overlapping CIDRs and does not expose the API to the internet. Which solution should the solutions architect recommend?
- A. Replace the Transit Gateway attachments with VPC peering connections between the shared-services VPC and each consumer VPC, and add more specific routes for the overlapping ranges.
- B. Keep the Transit Gateway and add a private NAT gateway in each overlapping consumer VPC to translate addresses before traffic reaches the shared-services VPC.
- C. Publish the API through an internet-facing Network Load Balancer and restrict access with security groups that allow only the Elastic IP addresses of the consumers' NAT gateways.
- D. Expose the Network Load Balancer as an AWS PrivateLink endpoint service, create an interface endpoint in two AZs of each consumer VPC, and remove the Transit Gateway attachments.

**44.** A company buys a three-year All Upfront Compute Savings Plan in the management account of its AWS Organization, and Savings Plans discount sharing is enabled. Finance charges each business unit (one member account each) monthly for AWS usage. In the month of purchase, the management account's cost shows a spike equal to the full upfront amount, while in later months the business units that benefit from the plan show lower costs with no plan fee attributed to them. Finance needs a monthly report in which each account's cost includes its share of the Savings Plan fee spread over the term, and wants analysts to query it with SQL by account and cost category. What should the solutions architect do?
- A. Create a Data Exports (CUR 2.0) export in the management account to Amazon S3 and have finance query the amortized cost columns, which spread the plan fee over the term, with Amazon Athena by account and cost category.
- B. Keep the unblended cost view in AWS Cost Explorer and have finance manually reallocate the upfront payment to the business units each month by using a spreadsheet.
- C. Switch the reports to blended costs, which average Reserved Instance and On-Demand rates across the organization.
- D. Turn off Savings Plans discount sharing so that each account's cost includes its own plan fees.

**45.** Six product teams run containerized services on one shared Amazon ECS cluster backed by an Auto Scaling group of EC2 container instances that are bin-packed to keep utilization high. The monthly bill shows only EC2 instance costs, which finance cannot attribute to teams. Each ECS service already carries a Team tag. Finance wants monthly showback of compute cost per team based on the CPU and memory that each team's tasks actually consume, visible in Cost Explorer and queryable in the Cost and Usage Report, while keeping the shared cluster. What should the solutions architect do?
- A. Add a Team tag to the EC2 instances in the Auto Scaling group and activate it as a cost allocation tag.
- B. Create one ECS cluster and one Auto Scaling group per team and tag each Auto Scaling group with the team name.
- C. Enable split cost allocation data for Amazon ECS in Cost Management preferences, include split cost allocation data and resource IDs in a CUR 2.0 export, and activate the Team tag (propagated from the services to the tasks) as a cost allocation tag.
- D. Create a Cost Category with a split charge rule that distributes the total EC2 cost evenly across the six teams.

**46.** Three product teams call the same Anthropic foundation model on Amazon Bedrock from a single AWS account by using on-demand inference. Finance wants (1) billed dollars per team in AWS Cost Explorer each month, and (2) token consumption per product feature (a feature is a team-defined label such as summarize-ticket) at prompt granularity for showback analysis. Which TWO actions meet both requirements? (Choose TWO.)
- A. Tag the foundation model ARN with a Team tag and activate the tag as a cost allocation tag.
- B. Create one application inference profile per team with a Team tag, activate the tag as a cost allocation tag, and have each team invoke the model through its own profile.
- C. Create a Cost Category rule that groups Bedrock charges by the model and provider product attributes.
- D. Use the AWS/Bedrock CloudWatch token metrics for the shared ModelId dimension to compute each team's share of the monthly bill.
- E. Enable model invocation logging to Amazon S3, include the feature label in the requestMetadata of every request, and query token counts by metadata with Amazon Athena.

**47.** A company runs a log-analytics cluster on 12 Amazon EC2 instances. Each instance has a 10 TiB data volume (gp3 with throughput raised to 500 MiB/s) that serves large sequential reads and writes with 1 MiB I/O size and sustains about 300 MiB/s. Latency is not critical, IOPS demand is minimal, and the root volumes are separate. Storage is the main cost driver. Which change lowers cost the MOST while still meeting the throughput requirement?
- A. Replace the data volumes with 10 TiB sc1 (Cold HDD) volumes.
- B. Replace the data volumes with 10 TiB st1 (Throughput Optimized HDD) volumes.
- C. Replace the data volumes with io2 Block Express volumes and provision only the IOPS needed.
- D. Keep the gp3 volumes and purchase a Compute Savings Plan to discount the EBS charges.

**48.** A company protects 300 Amazon EBS volumes (about 1 TB each, roughly 4% daily change) with one AWS Backup rule that creates a daily recovery point and keeps every one in warm storage for 400 days. Compliance requires only (a) daily recovery points for the last 35 days and (b) one recovery point per month for 13 months. Backup storage cost is far above forecast. Which backup plan design meets the requirements at the lowest cost?
- A. Use a single daily rule that moves recovery points to cold storage after 7 days and deletes them after 60 days.
- B. Use a single daily rule with 35-day retention and turn on continuous backup for the volumes to cover the 13-month requirement.
- C. Keep the single daily rule, move recovery points to cold storage after 35 days, and delete them after 400 days.
- D. Use two rules: a daily rule that deletes recovery points after 35 days, and a monthly rule that moves recovery points to cold storage after 30 days and deletes them after 395 days.

**49.** A company uses AWS Backup across 90 accounts in AWS Organizations (20 production accounts in one OU, 70 non-production accounts in another). A single organization backup policy applies to every account: daily backups of EC2/EBS, Amazon RDS, Amazon Aurora and Amazon EFS with 365-day retention, plus a copy action that replicates every recovery point to a vault in a second Region where it inherits the 365-day retention. The disaster recovery plan needs only the most recent 7 days of recovery points in the second Region, and non-production data needs only 14 days of retention. Which TWO changes reduce cost without violating these requirements? (Choose TWO.)
- A. Attach a separate backup policy with 14-day retention to the non-production OU and leave the production OU on the 365-day policy.
- B. Set an explicit lifecycle on the copy action so that recovery points in the second Region are deleted after 7 days.
- C. Move RDS and Aurora recovery points to cold storage after 30 days to benefit from the lower per-GB price.
- D. Enable continuous backup for all supported resources and remove the daily rules, because point-in-time recovery can be kept for any retention period.
- E. Convert the destination vaults to logically air-gapped vaults, which have a lower per-GB storage price.

**50.** A company must exit two data centers within nine months. It runs about 900 VMware vSphere virtual machines whose connectivity is defined by NSX segments and firewall rules. The team has RVTools inventory exports but no dependency data and no wave plan. The company wants native Amazon EC2 instances rather than a VMware environment on AWS, and wants application grouping, a wave plan, translation of the NSX network configuration into VPC constructs, and replication and cutover with as little manual effort as possible. Which solution should the solutions architect recommend?
- A. Use AWS Transform for VMware to import the inventory, group applications and plan waves, translate the network configuration, and run the server rehost that is performed with AWS Transform MGN.
- B. Install the AWS Replication Agent on each virtual machine with AWS Transform MGN alone, and create the VPCs, subnets, and security groups by hand from the NSX configuration.
- C. Deploy Amazon Elastic VMware Service (Amazon EVS) in a VPC and move the virtual machines to it by using vSphere tooling.
- D. Export each virtual machine as an OVA file, import it by using VM Import/Export, and recreate the network configuration by hand.

**51.** A company runs a RabbitMQ broker on premises that serves 35 internal applications written against AMQP 0-9-1 client libraries. During a phased migration, some applications will move to AWS while others stay on premises for 14 more months, and both groups must keep exchanging messages through the same broker over AWS Direct Connect. The company wants no code changes to the client applications, high availability across Availability Zones, and no operating system patching or broker cluster administration. Which solution meets these requirements?
- A. Migrate the queues to Amazon SQS standard queues and Amazon SNS topics and update the applications to use the AWS SDK.
- B. Run a RabbitMQ cluster on Amazon EC2 instances in an Auto Scaling group across three Availability Zones with Amazon EBS volumes.
- C. Create an Amazon MQ for RabbitMQ broker with a multi-AZ cluster deployment in a VPC that is reachable from on premises over Direct Connect, and point the applications to the new broker endpoints.
- D. Create an Amazon MSK cluster and rewrite the applications to produce and consume Apache Kafka topics.

**52.** A company has 120 ASP.NET MVC applications built on .NET Framework 4.8 that run on Windows Server Amazon EC2 instances after an earlier rehost. Windows licensing and patching effort are now the largest costs of these workloads. The source code is in Git repositories. The company wants to run the applications as Linux containers on AWS Fargate (Graviton is acceptable), remove the Windows licenses, and keep manual porting work as small as possible. Which approach should the solutions architect take?
- A. Rehost the instances again by using AWS Transform MGN onto larger Windows Server instance types with License Included.
- B. Use AWS Transform for .NET to analyze and port the repositories to cross-platform .NET, build Linux container images, and deploy them to Amazon ECS on AWS Fargate.
- C. Deploy the existing .NET Framework applications to the Windows platform of AWS Elastic Beanstalk to simplify patching.
- D. Rewrite each application as AWS Lambda functions in Node.js and retire the Windows servers after the rewrite is complete.

**53.** A company will rehost 150 Windows and Linux servers from a colocation facility to Amazon EC2 by using AWS Transform MGN. Security policy prohibits replication traffic from crossing the public internet, and the colocation facility is connected to the VPC by AWS Direct Connect with a private virtual interface. After each server launches, the operations team requires that the AWS Systems Manager Agent be installed and a custom Systems Manager document run automatically, with no manual login. Which TWO actions meet these requirements? (Choose TWO.)
- A. In the replication settings template, enable private IP data routing and place the staging area subnet where the Direct Connect connection terminates, so replication traffic on TCP port 1500 stays on the private connection.
- B. In the launch settings, configure post-launch actions that install the SSM Agent and run the custom Systems Manager document after the test and cutover instances launch.
- C. Use agentless replication through the MGN vCenter Client for the VMware-based servers.
- D. After cutover, do not finalize the cutover so that the staging volumes and replication servers keep running as a rollback copy of the migrated servers.
- E. Export each server as an OVA image and import it by using VM Import/Export, which keeps the traffic on the private connection.

**54.** A company replicates 30 Windows and Linux application servers from us-east-1 to us-west-2 by using AWS Elastic Disaster Recovery with the default point-in-time (PIT) retention policy. Ransomware began encrypting data on the source servers at about 02:00. The security team detected it at 05:00 and confirmed that the servers were healthy until 01:30. The us-east-1 Region is then declared unusable for the application, and the company must recover in us-west-2 with data from before the encryption. Which recovery action should the company take?
- A. Launch recovery instances from the latest replicated state and then use AWS Backup to restore the files from the previous day.
- B. Edit the PIT policy to keep 10-minute snapshots for seven days, and then launch the recovery instances from the 01:30 snapshot.
- C. Start failback to the original source servers in us-east-1, whose disks still contain the unencrypted data from before 02:00.
- D. Launch recovery instances in us-west-2 from a point-in-time snapshot taken before the encryption began, such as the 01:00 hourly point.

**55.** A company runs an active/passive application in us-east-1 and us-west-2 across three AWS accounts. It uses an Amazon Aurora Global Database, a DynamoDB global table, Amazon EKS clusters whose node groups must be scaled up in the standby Region, and Application Load Balancers with Route 53 failover records. Failover today is a 60-step manual runbook that takes 90 minutes. The company wants a tested failover and failback plan made of ordered steps with sequential and parallel blocks, started manually or automatically by a CloudWatch alarm, able to run without depending on the impaired Region, and producing an execution report for auditors. Which solution meets these requirements?
- A. Create an Amazon Application Recovery Controller Region switch plan that has execution blocks for the Aurora global failover, EKS scaling, and Route 53 traffic shifting, and trigger it manually or from a CloudWatch alarm.
- B. Configure Route 53 failover records with health checks on both Regional ALBs and rely on DNS failover to move the application.
- C. Put AWS Global Accelerator in front of both ALBs and set the traffic dial of the us-east-1 endpoint group to zero during a failover.
- D. Build an AWS Step Functions state machine in us-east-1 that runs the 60 steps and is started by an EventBridge rule on the CloudWatch alarm.

**56.** A company runs an Amazon EKS cluster in us-east-1 and builds a second EKS cluster in us-west-2 for active/passive disaster recovery with a 15-minute RTO. Application pods use IAM roles through EKS Pod Identity to reach Amazon DynamoDB global tables and AWS Secrets Manager, and the application is exposed over HTTPS through Application Load Balancers whose listeners use AWS Certificate Manager certificates. Manifests are deployed to both clusters by GitOps. The pods are stateless, and data is in Aurora Global Database. In a DR test, the pods in us-west-2 start but receive AccessDenied on AWS API calls, and the ALB listener creation fails because the certificate cannot be found. Which TWO actions fix these problems? (Choose TWO.)
- A. Add managed node groups located in us-west-2 to the existing us-east-1 cluster so that one control plane serves both Regions.
- B. Reuse the certificate that was requested in us-east-1 on the us-west-2 ALB by referencing its ARN in the listener.
- C. Create the EKS Pod Identity associations (or the IRSA OIDC provider and role trust) for the service accounts in the us-west-2 cluster as well.
- D. Rely on the EBS volumes behind the persistent volume claims to be replicated automatically to us-west-2.
- E. Request or import an ACM certificate in us-west-2 and reference it in the us-west-2 ALB listeners.

**57.** A company's internal HR portal is reachable only from corporate networks over AWS Direct Connect and VPN. It runs active/passive in two Regions behind internal Network Load Balancers and is resolved through an Amazon Route 53 private hosted zone that has primary and secondary failover records. The Route 53 health check that the team created against the primary NLB's private IP address always reports unhealthy, so the secondary Region receives all traffic. The company wants automatic DNS failover to the secondary Region only when the primary Region's targets actually fail. Which solution meets this requirement?
- A. Allow the published Route 53 health checker IP address ranges in the NLB's security group so that the endpoint health check can reach the NLB.
- B. Replace the failover records with weighted records that have a TTL of 0 so that clients always re-resolve the name.
- C. Create a CloudWatch alarm on the primary NLB's unhealthy host count, create a Route 53 health check that monitors the state of that alarm, and associate it with the primary failover record.
- D. Create a calculated health check that combines the existing endpoint health check with a second endpoint health check against the same private IP address.

**58.** A company's CI pipeline creates Amazon EBS snapshots of golden-image build volumes. These snapshots are not managed by AWS Backup. After a security review, the company must ensure that no principal, including an attacker with administrator credentials or the account root user, can delete any of these snapshots for 180 days after creation, while the snapshots remain usable for creating volumes. The pipeline should apply the control at snapshot creation, and the control must become irreversible after a short validation period. Which solution meets these requirements?
- A. Create a Recycle Bin retention rule of 180 days for EBS snapshots and lock the retention rule.
- B. Lock each snapshot in compliance mode for 180 days with a cooling-off period of 24 hours.
- C. Apply a service control policy to the member account that denies ec2:DeleteSnapshot.
- D. Lock each snapshot in governance mode for 180 days and restrict the ec2:UnlockSnapshot permission to the security team.

**59.** A company runs a payments API on Amazon ECS behind an Application Load Balancer, with an Amazon Aurora MySQL cluster that has a writer and a reader in different Availability Zones. The resilience objective is an RTO of 5 minutes for a writer failure. In a pre-production environment the team wants a repeatable test that measures the customer-visible recovery time, including application reconnection and DNS caching effects, and that stops automatically if checkout errors exceed a safe level. Which approach should the team use?
- A. Reboot the writer manually and compute recovery time from the timestamps of the RDS failover started and failover completed events.
- B. Use the estimated RTO that AWS Resilience Hub reports for the application and treat it as the measured value.
- C. Initiate the failover and poll the DB cluster status in the console until the status returns to available.
- D. Run an AWS FIS experiment that uses the Aurora cluster failover action with a CloudWatch alarm on the checkout error rate as the stop condition, and run a CloudWatch Synthetics canary that executes the checkout transaction every minute; measure RTO from the action start to the first successful canary after the failures.

**60.** A company keeps AWS Backup recovery points for its production account in a vault in the same account. The vault is protected by AWS Backup Vault Lock in compliance mode with the grace time expired and a minimum retention of one year. A security assessment for a ransomware scenario assumes that an attacker obtains the root user credentials of the production account and closes the account. The assessment asks for a design change so that the backups survive this scenario with minimal ongoing operations. What should the company do?
- A. Add a copy action to the backup plan that copies recovery points to a logically air-gapped vault in a separate dedicated backup account of the organization, and restrict access to that account.
- B. Increase the Vault Lock minimum retention period from one year to ten years in the production account.
- C. Add a copy action that copies recovery points to a vault in another Region of the same production account.
- D. Enable AWS Backup Audit Manager with a framework that reports on Vault Lock compliance and send the reports to Amazon S3.
