// Pure parser of the repo's mock exams: practice-exams/mock-NN-{exam.md, answers.txt, giai-thich.md} → bank question
// drafts. No file I/O (scripts/import-mocks.ts does that) so the consistency checks are unit-testable.
import { detectFeatures, detectServices } from './classify.ts';
import { CHOOSE_RE, type QuestionDraft } from './pack-format.ts';
import type { Taxonomy } from '../../shared/types.ts';

export const MOCK_QUESTIONS = 75;
/** 180 minutes / 75 questions: a whole mock ("Theo bộ đề" or "Thi thử") runs exactly as long as the real exam. */
export const SECONDS_PER_QUESTION = 144;

export interface MockSources {
  exam: string;
  answers: string;
  explanations: string;
}

export class MockImportError extends Error {
  readonly problems: string[];
  constructor(id: string, problems: string[]) {
    super(`mock-${id}: ${problems.length} lỗi nhất quán\n${problems.map((p) => `  - ${p}`).join('\n')}`);
    this.name = 'MockImportError';
    this.problems = problems;
  }
}

/** Topic (taxonomy.topics — the "chapter" of the app) of each exam-guide task. */
const TOPIC_BY_TASK: Record<string, string> = {
  '1.1': 'integration', '1.2': 'ml', '1.3': 'networking', '1.4': 'networking', '1.5': 'database',
  '2.1': 'security', '2.2': 'security', '2.3': 'management', '2.4': 'security', '2.5': 'security',
  '3.1': 'cost', '3.2': 'cost', '3.3': 'cost', '3.4': 'cost',
  '4.1': 'migration', '4.2': 'resilience', '4.3': 'resilience',
  '5.1': 'devtools', '5.2': 'devtools', '5.3': 'management', '5.4': 'management',
};

const CHOOSE_COUNT: Record<string, number> = { TWO: 2, THREE: 3, FOUR: 4, '2': 2, '3': 3, '4': 4 };
const letters = (s: string) => [...new Set(s.toUpperCase().match(/[A-H]/g) ?? [])].sort();

interface ExamItem {
  n: number;
  stem: string;
  options: { key: string; text: string }[];
}

function parseExam(text: string, problems: string[]): Map<number, ExamItem> {
  const out = new Map<number, ExamItem>();
  let cur: { n: number; stem: string[]; options: ExamItem['options'] } | undefined;
  const push = () => {
    if (!cur) return;
    if (out.has(cur.n)) problems.push(`câu ${cur.n}: trùng số trong đề`);
    out.set(cur.n, { n: cur.n, stem: cur.stem.join('\n').trim(), options: cur.options });
    cur = undefined;
  };
  for (const line of text.replace(/\r\n?/g, '\n').split('\n')) {
    const q = line.match(/^\*\*(\d+)\.\*\*\s*(.*)$/);
    if (q) {
      push();
      cur = { n: Number(q[1]), stem: [q[2]], options: [] };
      continue;
    }
    if (!cur) continue;
    if (/^(---\s*$|#{1,6}\s)/.test(line)) {
      push();
      continue;
    }
    const o = line.match(/^- ([A-H])\.\s+(.*)$/);
    if (o) cur.options.push({ key: o[1], text: o[2].trim() });
    else if (!cur.options.length) cur.stem.push(line);
    else if (line.trim()) {
      if (/^\s{2,}/.test(line)) cur.options[cur.options.length - 1].text += ` ${line.trim()}`;
      else problems.push(`câu ${cur.n}: dòng lạ sau phương án: "${line.slice(0, 60)}"`);
    }
  }
  push();
  return out;
}

function parseAnswers(text: string, problems: string[]): Map<number, { keys: string[]; reason: string }> {
  const out = new Map<number, { keys: string[]; reason: string }>();
  for (const line of text.replace(/\r\n?/g, '\n').split('\n')) {
    if (!line.trim()) continue;
    const m = line.match(/^(\d+)_([A-H]+)\s*(?:-\s*(.*))?$/);
    if (!m) {
      problems.push(`answers.txt: dòng không đọc được: "${line.slice(0, 60)}"`);
      continue;
    }
    const n = Number(m[1]);
    if (out.has(n)) problems.push(`câu ${n}: hai dòng đáp án`);
    out.set(n, { keys: letters(m[2]), reason: (m[3] ?? '').trim() });
  }
  return out;
}

interface Explanation {
  keys: string[];
  domain?: number;
  task?: string;
  skill?: string;
  concept?: string;
  body: string;
}

function parseExplanations(text: string, problems: string[]): Map<number, Explanation> {
  const out = new Map<number, Explanation>();
  for (const block of text.replace(/\r\n?/g, '\n').split(/^(?=### )/m)) {
    const head = block.match(/^### Câu (\d+)\s*[—–-]\s*Đáp án\s+([A-H](?:(?:\s*,\s*|\s+và\s+|\s+)[A-H])*)\s*\n/);
    if (!head) {
      if (block.startsWith('### ')) problems.push(`giải thích: tiêu đề không đúng dạng "### Câu N — Đáp án X": "${block.split('\n')[0]}"`);
      continue;
    }
    const n = Number(head[1]);
    if (out.has(n)) problems.push(`câu ${n}: hai khối giải thích`);
    const lines = block.slice(head[0].length).split('\n');
    const at = lines.findIndex((l) => /^\*\*Domain /.test(l));
    const label = at >= 0 ? lines[at].match(/^\*\*Domain (\d) · Task (\d\.\d+)(?: \((.*?)\))? · [Ss]kill (\d\.\d+\.\d+)\*\*\s*(.*)$/) : null;
    if (at >= 0) lines.splice(at, 1);
    while (lines.length && (!lines[lines.length - 1].trim() || lines[lines.length - 1].trim() === '---')) lines.pop();
    out.set(n, {
      keys: letters(head[2].replace(/và/g, ',')),
      domain: label ? Number(label[1]) : undefined,
      task: label?.[2],
      skill: label?.[4],
      // "**Domain… · skill x.y.z** (concept)" or "**Domain d · Task d.t (concept) · skill d.t.s**"
      concept: label?.[5].trim().replace(/^\((.*)\)$/, '$1') || label?.[3],
      body: lines.join('\n').trim(),
    });
  }
  return out;
}

/** Links of practice-exams/*.md, rewritten relative to the repo root (the base the app resolves question links from). */
export function rebaseLinks(md: string): string {
  return md.replace(/\]\(([^)\s]+)\)/g, (m, href: string) => {
    if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href)) return m;
    return `](${href.startsWith('../') ? href.slice(3) : `practice-exams/${href.replace(/^\.\//, '')}`})`;
  });
}

/** One Markdown paragraph per line that starts with "**…" (the explanations rely on line breaks the renderer drops). */
export function paragraphs(md: string): string {
  return md.replace(/([^\n])\n(?=\*\*)/g, '$1\n\n');
}

export function parseMock(id: string, src: MockSources, tax: Taxonomy): QuestionDraft[] {
  const problems: string[] = [];
  const exam = parseExam(src.exam, problems);
  const answers = parseAnswers(src.answers, problems);
  const explanations = parseExplanations(src.explanations, problems);
  const numbers = new Set([...exam.keys(), ...answers.keys(), ...explanations.keys(), ...Array.from({ length: MOCK_QUESTIONS }, (_, i) => i + 1)]);
  const drafts: QuestionDraft[] = [];
  for (const n of [...numbers].sort((a, b) => a - b)) {
    const bad = (msg: string) => problems.push(`câu ${n}: ${msg}`);
    if (n < 1 || n > MOCK_QUESTIONS) {
      bad(`số câu ngoài 1–${MOCK_QUESTIONS}`);
      continue;
    }
    const q = exam.get(n);
    const a = answers.get(n);
    const e = explanations.get(n);
    if (!q) bad('thiếu trong đề');
    if (!a) bad('thiếu đáp án (answers.txt)');
    if (!e) bad('thiếu giải thích');
    if (!q || !a || !e) continue;
    const before = problems.length;
    const keys = q.options.map((o) => o.key);
    if (!q.stem) bad('đề trống');
    if (keys.length < 4 || keys.some((k, i) => k !== String.fromCharCode(65 + i))) bad(`phương án phải là A, B, C, D… (có: ${keys.join('') || 'không'})`);
    for (const k of a.keys) if (!keys.includes(k)) bad(`đáp án ${k} không có trong các phương án`);
    const choose = q.stem.match(CHOOSE_RE);
    const want = choose ? CHOOSE_COUNT[choose[1].toUpperCase()] : 1;
    if (a.keys.length !== want) bad(`đề yêu cầu chọn ${want} nhưng đáp án là ${a.keys.join('') || 'trống'}`);
    if (e.keys.join('') !== a.keys.join('')) bad(`đáp án lệch nhau: answers.txt ${a.keys.join('')} · giải thích ${e.keys.join('')}`);
    if (!e.task || !e.skill) bad('thiếu nhãn "**Domain d · Task d.t · skill d.t.s**"');
    const task = e.task ? tax.tasks.find((t) => t.id === e.task) : undefined;
    if (e.task && !task) bad(`task ${e.task} không có trong taxonomy.yaml`);
    if (task && (tax.domains.find((d) => d.id === task.domain)?.code !== `D${e.domain}` || !e.skill!.startsWith(`${e.task}.`))) {
      bad(`nhãn không khớp: Domain ${e.domain} · Task ${e.task} · skill ${e.skill}`);
    }
    if (!e.body) bad('giải thích trống');
    if (problems.length > before || !task) continue;

    const correct = q.options.filter((o) => a.keys.includes(o.key)).map((o) => o.text).join(' ');
    const body = rebaseLinks(paragraphs(e.body));
    const refs = [...new Set([...body.matchAll(/\]\(([^)\s]+\.md(?:#[^)\s]*)?)\)/g)].map((m) => m[1]).filter((h) => !/^[a-z]+:/i.test(h) && !h.includes(',')))];
    drafts.push({
      id: `mock${id}-q${String(n).padStart(2, '0')}`,
      stem: q.stem,
      options: q.options,
      answer: a.keys,
      explanation: `Đáp án ${a.keys.join(', ')}${a.reason ? ` — ${a.reason}` : ''}\n\n**Domain ${e.domain} · Task ${e.task} · skill ${e.skill}**${e.concept ? ` (${e.concept})` : ''}\n\n${body}`,
      domain: task.domain,
      task: task.id,
      topic: TOPIC_BY_TASK[task.id] ?? 'other',
      services: [...new Set([...detectServices(correct, tax), ...detectServices(q.stem, tax)])],
      tags: detectFeatures(`${q.stem} ${correct}`, tax),
      difficulty: a.keys.length > 1 ? 'hard' : 'medium',
      time: SECONDS_PER_QUESTION,
      skills: [`${task.id}.s${e.skill!.split('.')[2]}`],
      concept: e.concept?.replace(/\s+/g, ' '),
      refs,
      source: `practice-exams/mock-${id}-exam.md#Q${n}`,
    });
  }
  if (problems.length) throw new MockImportError(id, problems);
  return drafts;
}
