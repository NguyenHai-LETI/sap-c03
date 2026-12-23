// Sinh SUMMARY.md từ cấu trúc exam guide + kết quả audit (chạy audit.mjs trước).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw/exam-guide/sap-c03-structure.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(ROOT, '.orchestration/audit.json'), 'utf8'));
const DIRS = { 1: 'D1-thiet-ke-kien-truc', 2: 'D2-bao-mat-governance', 3: 'D3-toi-uu-chi-phi', 4: 'D4-resilience-migration', 5: 'D5-van-hanh-tu-dong-hoa' };
const lines = f => fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').length : 0;
const title = f => { const m = fs.readFileSync(path.join(ROOT, f), 'utf8').match(/^# (.+)$/m); return m ? m[1].trim() : f; };
const link = f => `[${f.split('/').pop()}](${encodeURI(f)})`;

let out = `# 📊 SUMMARY — Mục lục bộ tài liệu SAP-C03\n\n*Sinh tự động bởi \`node .orchestration/summary.mjs\` · ${new Date().toLocaleDateString('sv-SE')}*\n\n`;
const t = A.totals;
const newCount = S.domains.flatMap(d => d.tasks.flatMap(x => x.skills)).filter(s => s.new_in_c03).length;
const allMd = A.others.length;
const totalLines = A.others.reduce((s, o) => s + o.lines, 0);
out += `| Chỉ số | Giá trị |\n|---|---|\n| Skill exam guide được phủ | **${t.skillsCovered}/${t.skillsTotal}** (trong đó ${newCount} skill mới ở C03) |\n| Câu tự luyện (tự viết) | **≈ ${t.practiceQuestions}** |\n| File Markdown | ${allMd} (≈ ${totalLines.toLocaleString('en')} dòng) |\n| Link tương đối gãy | ${A.brokenLinks.length} |\n\n`;

out += `## Bắt đầu\n\n- [README.md](README.md) — cách dùng bộ tài liệu\n- [00-tong-quan-sap-c03.md](00-tong-quan-sap-c03.md) — format đề, domain, lộ trình học (${lines('00-tong-quan-sap-c03.md')} dòng)\n\n`;

for (const d of S.domains) {
  const dir = DIRS[d.id];
  out += `## Domain ${d.id} — ${d.name} (${d.weight}%)\n\n`;
  if (fs.existsSync(path.join(ROOT, dir, '00-tong-quan-domain.md'))) out += `Tổng quan domain: [00-tong-quan-domain.md](${dir}/00-tong-quan-domain.md) (${lines(dir + '/00-tong-quan-domain.md')} dòng)\n\n`;
  out += `| Task | File | Skill (mới) | Dòng | Câu luyện |\n|---|---|---|---|---|\n`;
  for (const task of d.tasks) {
    const r = A.tasks.find(x => x.task === task.id) || {};
    const n = task.skills.length, nw = task.skills.filter(s => s.new_in_c03).length;
    out += `| ${task.id} ${task.title} | ${r.file ? link(r.file) : '—'} | ${n - (r.missingSkills?.length || 0)}/${n} (${nw}) | ${r.lines || 0} | ${r.questions || 0} |\n`;
  }
  out += '\n';
}
const X = fs.existsSync(path.join(ROOT, 'X-tong-hop')) ? fs.readdirSync(path.join(ROOT, 'X-tong-hop')).filter(f => f.endsWith('.md')).sort() : [];
out += `## Tổng hợp liên domain (X-tong-hop/)\n\n| File | Nội dung | Dòng |\n|---|---|---|\n`;
for (const f of X) out += `| ${link('X-tong-hop/' + f)} | ${title('X-tong-hop/' + f).replace(/\|/g, '/')} | ${lines('X-tong-hop/' + f)} |\n`;
const TC = fs.existsSync(path.join(ROOT, 'tra-cuu')) ? fs.readdirSync(path.join(ROOT, 'tra-cuu')).filter(f => /^(README|\d.*)\.md$/.test(f)).sort((a, b) => (b === 'README.md') - (a === 'README.md') || a.localeCompare(b)) : [];
if (TC.length) out += `\n## Tra cứu dịch vụ (tra-cuu/)\n\n| File | Nội dung | Dòng |\n|---|---|---|\n`;
for (const f of TC) out += `| ${link('tra-cuu/' + f)} | ${title('tra-cuu/' + f).replace(/\|/g, '/')} | ${lines('tra-cuu/' + f)} |\n`;
const PE = fs.existsSync(path.join(ROOT, 'practice-exams')) ? fs.readdirSync(path.join(ROOT, 'practice-exams')).filter(f => /^mock-\d+-exam\.md$/.test(f)).sort() : [];
out += `\n## Đề thi thử (practice-exams/)\n\n| Đề | Câu | Giải thích |\n|---|---|---|\n`;
for (const f of PE) { const id = f.match(/mock-(\d+)/)[1]; const n = (fs.readFileSync(path.join(ROOT, 'practice-exams', f), 'utf8').match(/^\*\*\d+\.\*\*/gm) || []).length; out += `| ${link('practice-exams/' + f)} | ${n} | [mock-${id}-giai-thich.md](practice-exams/mock-${id}-giai-thich.md) |\n`; }
if (!PE.length) out += `| _(chưa có)_ | | |\n`;
out += `\n## Tài liệu dự án\n\n- [PLAN.md](PLAN.md) — kế hoạch, cấu trúc, ranh giới task\n- [STYLE.md](STYLE.md) — quy ước viết, quy tắc nguồn và bản quyền\n- \`raw/\` — exam guide chính thức, repo tham khảo, ngân hàng câu đã crawl (không đưa vào tài liệu)\n`;
fs.writeFileSync(path.join(ROOT, 'SUMMARY.md'), out);
console.log('SUMMARY.md written,', out.split('\n').length, 'lines');
