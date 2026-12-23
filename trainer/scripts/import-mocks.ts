// practice-exams/mock-NN-{exam.md, answers.txt, giai-thich.md} → bank/packs/imported/mock-NN.md, and
// raw/exam-guide/sap-c03-structure.json → bank/exam-guide/SAP-C03.yaml.
// Usage: npm run import [-- --dry-run]   (rerun after editing a mock or adding mock-03)
// The practice-exams files are the source of truth: the packs are overwritten. Question ids (mockNN-qMM) are stable, so
// results keep pointing at the same questions. Nothing under raw/ other than the exam guide structure is read.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { BANK_DIR, PACKS_DIR, REPO_DIR, rel } from '../server/config.ts';
import { loadTaxonomy } from '../server/lib/taxonomy.ts';
import { MockImportError, parseMock } from '../server/lib/mock-import.ts';
import { parsePack, serializePack } from '../server/lib/pack-format.ts';
import { stringifyFrontMatter } from '../server/lib/frontmatter.ts';

const DRY = process.argv.includes('--dry-run');
const SRC = path.join(REPO_DIR, 'practice-exams');
const OUT = path.join(PACKS_DIR, 'imported');
const tax = loadTaxonomy();

const ids = [...new Set(fs.readdirSync(SRC).map((f) => f.match(/^mock-(\d+)-(?:exam\.md|answers\.txt|giai-thich\.md)$/)?.[1]).filter((x): x is string => !!x))].sort();
const outputs: { file: string; text: string; count: number }[] = [];
let failed = false;
for (const id of ids) {
  const files = [`mock-${id}-exam.md`, `mock-${id}-answers.txt`, `mock-${id}-giai-thich.md`].map((f) => path.join(SRC, f));
  const missing = files.filter((f) => !fs.existsSync(f));
  if (missing.length) {
    console.log(`… mock-${id}: chưa đủ 3 file (thiếu ${missing.map((f) => path.basename(f)).join(', ')}) — bỏ qua`);
    continue;
  }
  const [exam, answers, explanations] = files.map((f) => fs.readFileSync(f, 'utf8'));
  try {
    const drafts = parseMock(id, { exam, answers, explanations }, tax);
    const file = path.join(OUT, `mock-${id}.md`);
    const text = serializePack(
      { pack: `mock-${id}`, title: `Đề thi thử ${id}`, exam: 'SAP-C03', origin: 'imported', source: `practice-exams/mock-${id}-exam.md` },
      `> Sinh bởi \`npm run import\` từ \`practice-exams/mock-${id}-*\` — sửa ở file nguồn rồi chạy lại, đừng sửa file này.`,
      drafts,
      (d) => stringifyFrontMatter(d),
    );
    // round trip: the generated pack must parse back to the same questions, without errors
    const parsed = parsePack(text, rel(file), tax);
    const errors = parsed.problems.filter((p) => p.level === 'error').map((p) => `${p.qid ?? ''} ${p.message}`);
    for (const d of drafts) {
      const q = parsed.questions.find((x) => x.id === d.id);
      if (!q || q.stem !== d.stem.trim() || q.answer.join('') !== d.answer.join('') || q.options.length !== d.options.length || q.explanation !== d.explanation.trim()) errors.push(`${d.id}: pack đọc lại không khớp nguồn`);
    }
    if (errors.length) throw new MockImportError(id, errors);
    for (const p of parsed.problems) console.log(`⚠️  ${p.qid ?? p.file}: ${p.message}`);
    outputs.push({ file, text, count: drafts.length });
  } catch (e) {
    if (!(e instanceof MockImportError)) throw e;
    console.error(`✗ ${e.message}`);
    failed = true;
  }
}
if (failed) {
  console.error('\nKhông ghi file nào — sửa các file trong practice-exams/ rồi chạy lại.');
  process.exit(1);
}

// exam guide (domains → tasks → skills) for the skill filters and the coverage map
const structureFile = path.join(REPO_DIR, 'raw', 'exam-guide', 'sap-c03-structure.json');
let guideText = '';
if (fs.existsSync(structureFile)) {
  type Structure = {
    exam: { code: string; name: string; question_types: string[] };
    domains: { id: number; name: string; weight: number; tasks: { id: string; title: string; skills: { id: string; text: string }[] }[] }[];
    in_scope_services: Record<string, string[]>;
    out_of_scope_by_category: Record<string, string[]>;
    source_pages: string[];
    retrieved_at: string;
  };
  const s = JSON.parse(fs.readFileSync(structureFile, 'utf8')) as Structure;
  const domainId = (n: number) => tax.domains.find((d) => d.code === `D${n}`)!.id;
  guideText = `# Sinh bởi "npm run import" từ raw/exam-guide/sap-c03-structure.json — không sửa tay.\n${YAML.stringify({
    exam: s.exam.code,
    title: `${s.exam.name} (${s.exam.code})`,
    fetched: s.retrieved_at.slice(0, 10),
    sources: s.source_pages,
    response_types: s.exam.question_types,
    domains: s.domains.map((d) => ({
      id: domainId(d.id),
      title: `Content Domain ${d.id}: ${d.name}`,
      weight: d.weight,
      tasks: d.tasks.map((t) => ({ id: t.id, title: t.title, knowledge: [], skills: t.skills.map((k) => k.text) })),
    })),
    in_scope: s.in_scope_services,
    out_of_scope: s.out_of_scope_by_category,
  }, { lineWidth: 0 })}`;
}

if (!DRY) {
  fs.mkdirSync(OUT, { recursive: true });
  for (const o of outputs) fs.writeFileSync(o.file, o.text);
  if (guideText) {
    fs.mkdirSync(path.join(BANK_DIR, 'exam-guide'), { recursive: true });
    fs.writeFileSync(path.join(BANK_DIR, 'exam-guide', 'SAP-C03.yaml'), guideText);
  }
}
for (const o of outputs) console.log(`✓ ${rel(o.file)}  ${o.count} câu${DRY ? ' (dry run — chưa ghi)' : ''}`);
console.log(`${outputs.length} đề, ${outputs.reduce((n, o) => n + o.count, 0)} câu.`);
