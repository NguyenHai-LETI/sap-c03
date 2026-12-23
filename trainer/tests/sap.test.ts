// SAP-C03 specifics, against the app's own bank/taxonomy.yaml (the other unit tests use an SAA-shaped fixture):
// the mock-exam import and its consistency checks, fixed A–D letters, the 19/19/11/11/15 mix, the exam numbers, and the
// real imported bank. Everything is read-only. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadTaxonomy } from '../server/lib/taxonomy.ts';
import { loadBank } from '../server/lib/bank.ts';
import { domainQuotas } from '../server/lib/select.ts';
import { MockImportError, paragraphs, parseMock, rebaseLinks } from '../server/lib/mock-import.ts';
import { EXAM_DOMAIN_WEIGHTS, keepsLetters } from '../shared/filters.ts';
import { computeTimeLimit } from '../shared/timing.ts';
import { isCorrect, scaledScore } from '../shared/scoring.ts';

const tax = loadTaxonomy();

// ── exam shape ──────────────────────────────────────────────────────────────

test('exam: 75 questions, 180 minutes, pass 750/1000; 5 domains, 21 tasks; a mock is 19/19/11/11/15', () => {
  assert.deepEqual([tax.exam.code, tax.exam.questions, tax.exam.duration_min, tax.exam.pass_scaled], ['SAP-C03', 75, 180, 750]);
  assert.deepEqual(tax.domains.map((d) => [d.code, d.weight]), [['D1', 25], ['D2', 25], ['D3', 15], ['D4', 15], ['D5', 20]]);
  assert.equal(tax.tasks.length, 21);
  assert.deepEqual(EXAM_DOMAIN_WEIGHTS, tax.domains.map((d) => ({ id: d.id, weight: d.weight })), 'shared default weights = taxonomy');
  assert.deepEqual([...domainQuotas(75, tax.domains).values()], [19, 19, 11, 11, 15]);
  assert.equal(computeTimeLimit(0, 75, 'official', undefined, tax.timing), 180 * 60);
  assert.equal(computeTimeLimit(0, 75, 'official', undefined, tax.timing, { esl: true }), 210 * 60);
});

test('scoring: multiple response is all-or-nothing, 75 % = 750', () => {
  assert.equal(isCorrect(['A', 'C'], ['C', 'A']), true);
  assert.equal(isCorrect(['A'], ['A', 'C']), false);
  assert.equal(isCorrect(['A', 'B', 'C'], ['A', 'C']), false);
  assert.equal(scaledScore(75), tax.exam.pass_scaled);
});

// ── mock import ─────────────────────────────────────────────────────────────

type Patch = { exam?: (s: string) => string; answers?: (s: string) => string; explanations?: (s: string) => string };

/** 75 questions; question 2 is multiple response. */
function mock(patch: Patch = {}) {
  const ns = Array.from({ length: 75 }, (_, i) => i + 1);
  const exam = '# Đề\n\n' + ns.map((n) => {
    const multi = n === 2;
    return [`**${n}.** A company stores objects in Amazon S3. Which option meets the requirement${multi ? '? (Choose TWO.)' : '?'}`, '', ...'ABCDE'.slice(0, multi ? 5 : 4).split('').map((k) => `- ${k}. Option ${k} of question ${n}`), ''].join('\n');
  }).join('\n');
  const answers = ns.map((n) => `${n}_${n === 2 ? 'BD' : 'C'} - because`).join('\n');
  const explanations = '# Giải thích\n\n' + ns.map((n) => `### Câu ${n} — Đáp án ${n === 2 ? 'B và D' : 'C'}\n\n**Domain 1 · Task 1.1 · skill 1.1.2** (stateless)\n\n**Vì sao đúng:** C fits. [Đọc](../D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#x)\n\n---\n`).join('\n');
  return { exam: (patch.exam ?? String)(exam), answers: (patch.answers ?? String)(answers), explanations: (patch.explanations ?? String)(explanations) };
}

test('import: a consistent mock becomes 75 questions with fixed letters, 144 s each, domain/task/skill', () => {
  const drafts = parseMock('09', mock(), tax);
  assert.equal(drafts.length, 75);
  const q = drafts[1];
  assert.deepEqual([q.id, q.answer, q.options.map((o) => o.key).join(''), q.time, q.domain, q.task, q.skills], ['mock09-q02', ['B', 'D'], 'ABCDE', 144, 'design', '1.1', ['1.1.s2']]);
  assert.equal(q.source, 'practice-exams/mock-09-exam.md#Q2');
  assert.equal(keepsLetters(q), true);
  assert.equal(keepsLetters({ source: 'trainer/inbox/notes.md' }), false);
  assert.match(q.explanation, /^Đáp án B, D — because\n/);
  assert.deepEqual(q.refs, ['D1-thiet-ke-kien-truc/1.1-kien-truc-cloud-native.md#x']);
});

test('import: every inconsistency is named and nothing is returned', () => {
  const cases: [string, Patch, RegExp][] = [
    ['missing answer', { answers: (s) => s.replace('3_C - because', '') }, /câu 3: thiếu đáp án/],
    ['key outside the options', { answers: (s) => s.replace('3_C -', '3_E -'), explanations: (s) => s.replace('Câu 3 — Đáp án C', 'Câu 3 — Đáp án E') }, /câu 3: đáp án E không có trong các phương án/],
    ['Choose TWO with one key', { answers: (s) => s.replace('2_BD -', '2_B -'), explanations: (s) => s.replace('Đáp án B và D', 'Đáp án B') }, /câu 2: đề yêu cầu chọn 2 nhưng đáp án là B/],
    ['answers.txt ≠ explanation', { explanations: (s) => s.replace('Câu 4 — Đáp án C', 'Câu 4 — Đáp án A') }, /câu 4: đáp án lệch nhau: answers\.txt C · giải thích A/],
    ['missing explanation', { explanations: (s) => s.replace('### Câu 5 —', '## Câu 5 —') }, /câu 5: thiếu giải thích/],
    ['missing question', { exam: (s) => s.replace('**75.**', 'x75.') }, /câu 75: thiếu trong đề/],
    ['label and task disagree', { explanations: (s) => s.replace('Domain 1', 'Domain 3') }, /câu 1: nhãn không khớp/],
  ];
  for (const [name, patch, message] of cases) {
    assert.throws(() => parseMock('09', mock(patch), tax), (e: Error) => e instanceof MockImportError && e.problems.some((p) => message.test(p)), name);
  }
});

test('import helpers: links are rebased to the repo root, bold lines become paragraphs', () => {
  assert.equal(rebaseLinks('[a](../D1-x/y.md#z) [b](mock-01-exam.md) [c](https://aws.amazon.com/) [d](#here)'), '[a](D1-x/y.md#z) [b](practice-exams/mock-01-exam.md) [c](https://aws.amazon.com/) [d](#here)');
  assert.equal(paragraphs('**A** one\n**B** two'), '**A** one\n\n**B** two');
});

// ── the imported bank ───────────────────────────────────────────────────────

test('the imported bank: every mock is 75 questions in the 19/19/11/11/15 mix, letters fixed, no bank errors', () => {
  const bank = loadBank();
  assert.deepEqual(bank.problems.filter((p) => p.level === 'error'), []);
  const mocks = new Map<string, Record<string, number>>();
  for (const q of bank.questions.filter((x) => keepsLetters(x))) {
    const m = mocks.get(q.pack) ?? {};
    m[q.domain] = (m[q.domain] ?? 0) + 1;
    mocks.set(q.pack, m);
  }
  assert.ok(mocks.size >= 3, `${mocks.size} mocks`);
  for (const [pack, m] of mocks) assert.deepEqual(m, { design: 19, secure: 19, cost: 11, resilient: 11, operations: 15 }, pack);
});
