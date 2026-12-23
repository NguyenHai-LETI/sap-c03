// Short practice drills for the e2e sandbox. The imported bank is only long mock-exam questions, so the features built on
// short questions (listen, micro) and on sibling clusters (ref.for) need a small pack of their own.
import fs from 'node:fs';
import path from 'node:path';

const DRILLS: [stem: string, options: string[], domain: string, topic: string][] = [
  ['Which service decouples a producer from a consumer with a durable queue?', ['Amazon SQS', 'Amazon SNS', 'Amazon Route 53', 'AWS Config'], 'design', 'integration'],
  ['Which service publishes one message to many subscribers at once?', ['Amazon SNS', 'Amazon SQS', 'Amazon EBS', 'AWS Glue'], 'design', 'integration'],
  ['Which feature blocks an action in every member account of an organization?', ['Service control policy', 'Security group', 'Route table', 'Launch template'], 'secure', 'security'],
  ['Which service stores and rotates database passwords automatically?', ['AWS Secrets Manager', 'Amazon Inspector', 'AWS Trusted Advisor', 'Amazon Athena'], 'secure', 'security'],
  ['Which purchase option suits an interruptible batch job at the lowest price?', ['Spot Instances', 'On-Demand Instances', 'Dedicated Hosts', 'Capacity Reservations'], 'cost', 'compute'],
  ['Which storage class moves objects between tiers when access changes?', ['S3 Intelligent-Tiering', 'S3 Standard', 'Amazon EFS One Zone', 'Amazon EBS gp3'], 'cost', 'storage'],
  ['Which RDS option fails over automatically to another Availability Zone?', ['Multi-AZ deployment', 'Manual snapshot', 'Parameter group', 'Performance Insights'], 'resilient', 'database'],
  ['Which Route 53 policy sends users to a standby Region when health checks fail?', ['Failover routing', 'Simple routing', 'Weighted routing', 'Geolocation routing'], 'resilient', 'networking'],
  ['Which service runs a runbook against many instances without SSH?', ['Systems Manager Automation', 'Amazon Macie', 'AWS Artifact', 'Amazon Polly'], 'operations', 'management'],
  ['Which service records every API call made in an account?', ['AWS CloudTrail', 'Amazon CloudFront', 'AWS Batch', 'Amazon Neptune'], 'operations', 'management'],
];

/** Writes bank/packs/manual/e2e-drills.md into a sandbox data dir. drill-02 is a variant of drill-01 (one sibling cluster). */
export function addDrills(home: string): string[] {
  const ids = DRILLS.map((_, i) => `e2e-drill-${String(i + 1).padStart(2, '0')}`);
  const blocks = DRILLS.map(([stem, options, domain, topic], i) =>
    [
      `## Q ${ids[i]}`,
      `- domain: ${domain}`,
      `- topic: ${topic}`,
      '- difficulty: easy',
      '- time: 45',
      ...(i === 1 ? [`- variant_of: ${ids[0]}`] : []),
      '',
      stem,
      '',
      ...options.map((o, k) => `- ${'ABCD'[k]}. ${o}`),
      '',
      '**Answer:** A',
      '',
      '**Explanation:** The first service does exactly this job; each of the other three is built for something else.',
      '',
    ].join('\n'),
  );
  const dir = path.join(home, 'bank', 'packs', 'manual');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'e2e-drills.md'), `---\npack: e2e-drills\ntitle: E2E drills\norigin: manual\n---\n\n# E2E drills\n\n${blocks.join('\n---\n\n')}`);
  return ids;
}
