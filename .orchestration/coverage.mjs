// Đếm số câu trong các đề thi thử theo từng skill (đọc nhãn "skill x.y.z" ở dòng Domain của mỗi giải thích).
// Chạy: node .orchestration/coverage.mjs   → in tóm tắt + ghi practice-exams/do-phu-skill.md
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = path.join(ROOT, 'practice-exams');
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw/exam-guide/sap-c03-structure.json'), 'utf8'));
const ids = fs.readdirSync(P).map(f => f.match(/^mock-(\d+)-giai-thich\.md$/)?.[1]).filter(Boolean).sort();
const hits = {}, unlabeled = [];
for (const id of ids) for (const b of fs.readFileSync(path.join(P, `mock-${id}-giai-thich.md`), 'utf8').split(/(?=^### Câu \d+)/m)) {
  const n = b.match(/^### Câu (\d+)/)?.[1]; if (!n) continue;
  const skill = b.match(/^\*\*Domain \d.*?skill (\d\.\d\.\d+)/im)?.[1];
  if (!skill) { unlabeled.push(`mock-${id} câu ${n}`); continue; }
  ((hits[skill] ??= {})[id] ??= []).push(+n);
}
const all = S.domains.flatMap(d => d.tasks.flatMap(t => t.skills.map((s, i) => ({ id: `${t.id}.${i + 1}`, isNew: !!s.new_in_c03 }))));
const unknown = Object.keys(hits).filter(k => !all.some(s => s.id === k));
const missing = all.filter(s => !hits[s.id]);
let out = `# 🎯 Độ phủ skill của các đề thi thử\n\n*Sinh tự động bởi \`node .orchestration/coverage.mjs\`. Số trong ô là số thứ tự câu.*\n\nPhủ **${all.length - missing.length}/${all.length}** skill (skill mới ở C03: **${all.filter(s => s.isNew && hits[s.id]).length}/${all.filter(s => s.isNew).length}**).\n\n| Skill | Mới | ${ids.map(i => `Đề ${i}`).join(' | ')} | Tổng |\n|---|---|${ids.map(() => '---|').join('')}---|\n`;
for (const s of all) { const h = hits[s.id] || {}; out += `| ${s.id} | ${s.isNew ? '🆕' : ''} | ${ids.map(i => (h[i] || []).join(', ') || '—').join(' | ')} | ${Object.values(h).flat().length} |\n`; }
fs.writeFileSync(path.join(P, 'do-phu-skill.md'), out);
console.log(`Đề: ${ids.join(', ')} · phủ ${all.length - missing.length}/${all.length} skill · chưa hỏi: ${missing.map(s => s.id + (s.isNew ? '*' : '')).join(', ') || 'không'}`);
if (unlabeled.length) console.log('Thiếu nhãn: ' + unlabeled.join(', '));
if (unknown.length) console.log('Nhãn không có trong exam guide: ' + unknown.join(', '));
