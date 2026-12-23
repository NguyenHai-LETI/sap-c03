// Bank operations behind the /trainer-coverage skill: coverage vs the exam guide, ENRICH batches by id. Run: npm test
// Everything works on temp files; the real bank is only read.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fixtureTaxonomy } from './helpers/fixture-tax.ts';
import { parsePack } from '../server/lib/pack-format.ts';
import { computeCoverage, coverageMarkdown } from '../server/lib/coverage.ts';
import { selectBatch } from '../server/lib/enrich.ts';
import type { BankState } from '../server/lib/bank.ts';

const tax = fixtureTaxonomy();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'trainer-bank-ops-'));
after(() => fs.rmSync(tmp, { recursive: true, force: true }));

// ── coverage + ENRICH by id ─────────────────────────────────────────────────

function bankOf(blocks: string[]): BankState {
  const text = `---\npack: t-pack\ntitle: T\norigin: manual\n---\n\n# T\n\n${blocks.join('\n---\n\n')}`;
  const { questions } = parsePack(text, 'bank/packs/manual/t.md', tax);
  return { version: 't', taxonomy: tax, packs: [], questions, byId: new Map(questions.map((q) => [q.id, q])), problems: [] };
}

const block = (id: string, domain: string, task: string, services: string, stem: string, status = 'active') =>
  [
    `## Q ${id}`,
    `- domain: ${domain}`,
    `- task: ${task}`,
    '- topic: database',
    `- services: ${services}`,
    '- difficulty: medium',
    '- time: 60',
    ...(status === 'active' ? [] : [`- status: ${status}`]),
    '',
    stem,
    '',
    '- A. Use the first managed option for this workload',
    '- B. Use the second managed option for this workload',
    '- C. Use the third managed option for this workload',
    '- D. Use the fourth managed option for this workload',
    '',
    '**Answer:** A',
    '',
    '**Explanation:** The first option fits; the others miss one requirement each.',
    '',
  ].join('\n');

test('coverage: domain share vs exam weight, thin tasks, services without questions, qualifier misfits', () => {
  const bank = bankOf([
    block('c1', 'cost', '4.1', 'S3', 'Which storage class is the MOST cost-effective for rarely read logs?'),
    block('r1', 'resilient', '2.2', 'RDS', 'Which design keeps the database available after an AZ failure at the LOWEST cost?'),
    block('s1', 'secure', '1.1', 'IAM', 'How should developers get temporary access to production accounts?'),
    block('p1', 'design', '3.4', 'CloudFront', 'How can a global audience get lower latency for static files?'),
    block('p2', 'design', '3.4', 'CloudFront', 'How can video segments load faster for viewers abroad?'),
    block('x1', 'cost', '4.3', 'DynamoDB', 'Which capacity mode is cheapest for spiky traffic?', 'retired'),
  ]);
  const c = computeCoverage(bank, '2026-10-17');
  assert.equal(c.total, 5, 'retired questions do not count');
  const d = Object.fromEntries(c.domains.map((x) => [x.id, x]));
  assert.equal(d.secure.count, 1);
  assert.equal(d.secure.missing, 1, '1 of 5 = 20 % < 30 %: one more secure question reaches the weight');
  assert.equal(d.design.share, 40);
  assert.equal(d.design.missing, 0);
  const t = Object.fromEntries(c.tasks.map((x) => [x.id, x]));
  assert.equal(t['2.1'].thin, true);
  assert.equal(t['2.2'].thin, false);
  assert.equal(t['3.4'].count, 2);
  assert.ok(c.services.none.database.includes('MemoryDB'));
  assert.ok(!Object.values(c.services.none).flat().includes('RDS'));
  assert.deepEqual(
    c.misfits.map((m) => [m.id, m.from, m.to]),
    [['r1', 'resilient', 'cost']],
  );
  const md = coverageMarkdown(c);
  assert.match(md, /\| D1 Kiến trúc bảo mật \| 30% \| 1 \| 20% \| thiếu ~1 câu \|/);
  assert.match(md, /`r1` \| D2 → D4 \| LOWEST cost/);

  // ENRICH batch restricted to the suspected misfits
  assert.deepEqual(
    selectBatch(bank, new Map(), { ids: ['r1', 'p1', 'nope'] }).map((i) => i.q.id).sort(),
    ['p1', 'r1'],
  );
});

test('[v5] coverage: misfits held back in a sealed form are never listed; the exam-guide section uses the official bullets', () => {
  const bank = bankOf([
    block('c1', 'cost', '4.1', 'S3', 'Which storage class is the MOST cost-effective for rarely read logs?'),
    block('r1', 'resilient', '2.2', 'RDS', 'Which design keeps the database available after an AZ failure at the LOWEST cost?'),
    block('r2', 'resilient', '2.2', 'RDS', 'Which backup approach restores the database fastest at the LOWEST cost?'),
  ]);
  const c = computeCoverage(bank, '2026-10-21', { sealed: new Set(['r2']) });
  assert.deepEqual(c.misfits.map((m) => m.id), ['r1']);
  assert.equal(c.misfitsTotal, 1);
  assert.equal(c.sealedHidden, 1);
  const md = coverageMarkdown(c);
  assert.doesNotMatch(md, /`r2`/, 'a sealed id never appears in the synced report');
  assert.match(md, /1 câu đang niêm phong không được liệt kê/);
  assert.ok(c.guide && c.guide.bullets >= 100, 'official guide loaded');
  assert.match(md, /## 5\. Đề cương chính thức/);
  assert.equal(computeCoverage(bank, '2026-10-21', { sealed: new Set(), guide: false }).guide, undefined);
});
