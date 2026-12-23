// Nghiệm thu bộ tài liệu SAP-C03: độ phủ skill, khuôn PHẦN II, số câu luyện, link gãy, đoạn chép.
// Chạy: node .orchestration/audit.mjs   (từ ROOT)  → in bảng + ghi .orchestration/audit.json
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'raw/exam-guide/sap-c03-structure.json'), 'utf8'));
const DIRS = { 1: 'D1-thiet-ke-kien-truc', 2: 'D2-bao-mat-governance', 3: 'D3-toi-uu-chi-phi', 4: 'D4-resilience-migration', 5: 'D5-van-hanh-tu-dong-hoa' };
const SECTIONS = [/cây quyết định/i, /từ khoá|từ khóa/i, /bẫy/i, /tình huống/i, /câu hỏi tự luyện/i, /checklist/i, /tham khảo/i];

const read = f => fs.readFileSync(f, 'utf8');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.name.startsWith('.') || ['raw', 'crawl', 'node_modules', '_parts', 'trainer'].includes(e.name) ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.md') ? [path.join(d, e.name)] : []);

// ---- shingles of sources that must not be copied
const words = t => t.toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[`*_#>|\[\]()]/g, ' ').split(/\s+/).filter(Boolean);
const N = 12;
const shingles = (t, set = new Set()) => { const w = words(t); for (let i = 0; i + N <= w.length; i++) set.add(w.slice(i, i + N).join(' ')); return set; };
const banned = new Set();
const addDir = d => fs.existsSync(d) && walk(d).forEach(f => shingles(read(f), banned));
addDir(path.join(ROOT, 'raw/github/sudu1994__sap-c03-study-notes/_clean'));
addDir(path.join(ROOT, 'raw/github/Kotori0201__SAP'));
addDir(path.join(ROOT, 'raw/github/Ernyoke__certified-aws-solutions-architect-professional'));
for (const q of ['raw/nxskillup/questions.jsonl', 'raw/aislop/questions.jsonl']) {
  const p = path.join(ROOT, q); if (!fs.existsSync(p)) continue;
  for (const line of read(p).trim().split('\n')) { const r = JSON.parse(line); shingles([r.stem, ...Object.values(r.options || {}), r.explanation || ''].join(' \n '), banned); }
}

const report = { tasks: [], others: [], brokenLinks: [], brokenAnchors: [], totals: {} };
// GitHub-style heading slugs (ignores headings inside ``` fences)
const slugCache = new Map();
function slugs(file) {
  if (slugCache.has(file)) return slugCache.get(file);
  const set = new Set(), seen = {}; let fence = false;
  for (const l of read(file).split('\n')) {
    if (/^\s*(```|~~~)/.test(l)) { fence = !fence; continue; }
    const h = !fence && l.match(/^#{1,6}\s+(.*?)\s*#*\s*$/); if (!h) continue;
    let s = h[1].replace(/<[^>]+>/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '').replace(/\s/g, '-');
    const n = seen[s] = (seen[s] ?? -1) + 1; set.add(n ? `${s}-${n}` : s);
  }
  for (const m of read(file).matchAll(/<a\s+(?:name|id)="([^"]+)"/g)) set.add(m[1].toLowerCase());
  slugCache.set(file, set); return set;
}
let skillsTotal = 0, skillsCovered = 0, qTotal = 0;
for (const d of S.domains) for (const t of d.tasks) {
  const dir = path.join(ROOT, DIRS[d.id]);
  const file = fs.existsSync(dir) ? fs.readdirSync(dir).find(f => f.startsWith(t.id + '-')) : null;
  const ids = t.skills.map((_, i) => `${t.id}.${i + 1}`);
  skillsTotal += ids.length;
  if (!file) { report.tasks.push({ task: t.id, file: null, missingSkills: ids }); continue; }
  const txt = read(path.join(dir, file));
  const missing = ids.filter(id => !new RegExp(`(^|[^\\d.])${id.replace(/\./g, '\\.')}(?![\\d])`).test(txt));
  skillsCovered += ids.length - missing.length;
  const missingSections = SECTIONS.filter(r => !txt.split('\n').some(l => /^#{1,3} /.test(l) && r.test(l))).map(String);
  const qStart = txt.search(/^#{1,3} .*câu hỏi tự luyện/im);
  const qBlock = qStart < 0 ? '' : txt.slice(qStart).split(/<details>/i)[0];
  const qCount = (qBlock.match(/^\s*(\*\*|#{2,4}\s*)(Q(uestion)?\s*|Câu\s*)?\d+[.:)]/gim) || []).length;
  qTotal += qCount;
  report.tasks.push({ task: t.id, file: `${DIRS[d.id]}/${file}`, lines: txt.split('\n').length, missingSkills: missing, missingSections, questions: qCount, hasDetails: /<details>/i.test(txt) });
}
for (const f of walk(ROOT).filter(f => !['STYLE.md', 'PLAN.md'].includes(path.basename(f)))) {
  const txt = read(f), rel = path.relative(ROOT, f).replace(/\\/g, '/');
  for (const m of txt.matchAll(/\]\(([^)#\s]*)(#[^)\s]*)?\)/g)) {
    const target = m[1], anchor = m[2]; if (/^(https?:|mailto:)/.test(target) || (!target && !anchor)) continue;
    const abs = target ? path.resolve(path.dirname(f), decodeURI(target)) : f;
    if (!fs.existsSync(abs)) { report.brokenLinks.push(`${rel} → ${target}`); continue; }
    if (anchor && abs.endsWith('.md') && !slugs(abs).has(decodeURIComponent(anchor.slice(1)).toLowerCase())) report.brokenAnchors.push(`${rel} → ${target}${anchor}`);
  }
  const sh = shingles(txt); let hit = 0; const samples = [];
  for (const s of sh) if (banned.has(s)) { hit++; if (samples.length < 12) samples.push(s); }
  report.others.push({ file: rel, lines: txt.split('\n').length, copiedShingles: hit, samples });
}
report.totals = { skillsCovered, skillsTotal, practiceQuestions: qTotal, files: report.others.length };
fs.writeFileSync(path.join(ROOT, '.orchestration/audit.json'), JSON.stringify(report, null, 2));

console.log(`Skill: ${skillsCovered}/${skillsTotal} · câu luyện ≈ ${qTotal} · file md: ${report.others.length} · link gãy: ${report.brokenLinks.length}`);
for (const t of report.tasks) console.log(`${t.task.padEnd(4)} ${t.file ? `${String(t.lines).padStart(5)} dòng  Q=${String(t.questions).padStart(2)}${t.hasDetails ? '' : ' (thiếu <details>)'}` : 'CHƯA CÓ FILE'}${t.missingSkills.length ? '  thiếu skill: ' + t.missingSkills.join(',') : ''}${t.missingSections?.length ? '  thiếu mục: ' + t.missingSections.join(' ') : ''}`);
const copied = report.others.filter(o => o.copiedShingles > 0);
if (copied.length) { console.log('\nNghi chép (12-gram trùng nguồn cấm):'); copied.forEach(o => console.log(`  ${o.file}: ${o.copiedShingles}  e.g. "${o.samples[0]}"`)); }
if (report.brokenLinks.length) { console.log('\nLink gãy:'); report.brokenLinks.slice(0, 40).forEach(l => console.log('  ' + l)); }
if (report.brokenAnchors.length) { console.log(`\nAnchor gãy (${report.brokenAnchors.length}):`); report.brokenAnchors.slice(0, 60).forEach(l => console.log('  ' + l)); }
