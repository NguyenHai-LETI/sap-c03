// Ghép practice-exams/_parts/mock-0N{a,b,c…}-* thành đề hoàn chỉnh + kiểm tra số câu / đáp án / phân bố.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = path.join(ROOT, 'practice-exams'), PARTS = path.join(P, '_parts');
const rd = f => fs.readFileSync(path.join(PARTS, f), 'utf8').replace(/\r\n/g, '\n').trim();
const DOM = n => n <= 19 ? 'D1' : n <= 38 ? 'D2' : n <= 49 ? 'D3' : n <= 60 ? 'D4' : 'D5';

const partFiles = fs.existsSync(PARTS) ? fs.readdirSync(PARTS) : [];
const ids = [...new Set(partFiles.map(f => f.match(/^mock-(\d+)[a-z]-/)?.[1]).filter(Boolean))].sort();
if (!ids.length) console.log('Không có phần nào để ghép trong practice-exams/_parts/');
for (const id of ids) {
  const letters_ = [...new Set(partFiles.map(f => f.match(new RegExp(`^mock-${id}([a-z])-`))?.[1]).filter(Boolean))].sort();
  const joinParts = (s, sep) => letters_.map(h => rd(`mock-${id}${h}-${s}`)).join(sep);
  const need = letters_.flatMap(h => ['exam.md', 'answers.txt', 'giai-thich.md'].map(s => `mock-${id}${h}-${s}`));
  const missing = need.filter(f => !fs.existsSync(path.join(PARTS, f)));
  if (missing.length) { console.log(`mock-${id}: thiếu ${missing.join(', ')}`); continue; }

  const exam = joinParts('exam.md', '\n\n');
  const answers = joinParts('answers.txt', '\n').split('\n').filter(l => l.trim());
  const qNums = [...exam.matchAll(/^\*\*(\d+)\.\*\*/gm)].map(m => +m[1]);
  const aMap = Object.fromEntries(answers.map(l => { const m = l.match(/^(\d+)_([A-F]+)/); return m ? [+m[1], m[2]] : [null, null]; }).filter(([k]) => k));
  const problems = [];
  for (let n = 1; n <= 75; n++) { if (!qNums.includes(n)) problems.push(`thiếu câu ${n}`); if (!aMap[n]) problems.push(`thiếu đáp án ${n}`); }
  if (qNums.length !== 75) problems.push(`số câu = ${qNums.length}`);
  const letters = {}, multi = Object.values(aMap).filter(a => a.length > 1).length;
  Object.values(aMap).forEach(a => [...a].forEach(c => letters[c] = (letters[c] || 0) + 1));

  if (problems.length) { console.log(`mock-${id}: CHƯA GHÉP — ${problems.slice(0, 6).join('; ')}${problems.length > 6 ? ' …' : ''}`); continue; }
  const head = `# 🧪 SAP-C03 Mock Exam ${id} — 75 câu\n\n**75 questions · 180 minutes · English** · Đáp án: \`mock-${id}-answers.txt\` · Giải thích tiếng Việt: [mock-${id}-giai-thich.md](mock-${id}-giai-thich.md)\n\nPhân bổ theo trọng số SAP-C03: **D1** Q1–19 · **D2** Q20–38 · **D3** Q39–49 · **D4** Q50–60 · **D5** Q61–75 (khi thi thật, câu được trộn ngẫu nhiên).\nQuy ước: \`(Choose TWO.)\` = multiple-response. Đáp án dạng \`1_C\`, nhiều đáp án \`7_BD\`.\n\n> Câu hỏi tự viết cho bộ tài liệu này, không lấy từ đề thật hay ngân hàng câu thương mại. Điểm đỗ tham khảo: ≈ 72%+ (thi thật đỗ ở 750/1000 thang điểm quy đổi).\n\n---\n\n`;
  fs.writeFileSync(path.join(P, `mock-${id}-exam.md`), head + exam + '\n');
  fs.writeFileSync(path.join(P, `mock-${id}-answers.txt`), answers.join('\n') + '\n');
  const gHead = `# 📝 Giải thích — SAP-C03 Mock Exam ${id}\n\nĐề: [mock-${id}-exam.md](mock-${id}-exam.md). Mỗi câu ghi domain · task · skill được kiểm tra, vì sao đúng, vì sao từng phương án nhiễu sai, và link tới mục học tương ứng.\n\n---\n\n`;
  fs.writeFileSync(path.join(P, `mock-${id}-giai-thich.md`), gHead + joinParts('giai-thich.md', '\n\n') + '\n');
  const perDom = {}; qNums.forEach(n => perDom[DOM(n)] = (perDom[DOM(n)] || 0) + 1);
  console.log(`mock-${id}: ${qNums.length} câu · multi ${multi} · chữ cái ${JSON.stringify(letters)} · domain ${JSON.stringify(perDom)}${problems.length ? ' · VẤN ĐỀ: ' + problems.join('; ') : ' · OK'}`);
}
