// Measures a language course against its syllabus (ROADMAP rule 1) and its plan (syllabus/<course>-map.js), and briefs whoever
// writes a unit. German A1 has its own older tool (tools/de/syllabus.js); every course since English A1 uses this one.
//   node tools/lang/syllabus.js en-a1              summary per kind, and the problems
//   node tools/lang/syllabus.js en-a1 --unit 3     the brief of unit 3: its lessons, the words each must give a card, its items
//   node tools/lang/syllabus.js en-a1 --words [3]  foreign words in the lines (of unit 3) that a tap gives no meaning for
//   node tools/lang/syllabus.js en-a1 --lint [3]   what each written lesson lacks (cards, sound, dictation, drills, pre, ref…)
//   node tools/lang/syllabus.js en-a1 --find "re"  which lessons hold this evidence
//   node tools/lang/syllabus.js en-a1 --write      writes syllabus/en-a1-coverage.md
// A word is covered by a ~~~words card: in the lesson the plan gives it to, or (if the word has one meaning in the syllabus) in
// any lesson. Every other item is covered only when its lesson really holds the evidence (a case-insensitive regex in the map).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const course = process.argv[2], arg = k => { const i = process.argv.indexOf(k); return i < 0 ? null : process.argv[i + 1] || true; };
if (!course || !fs.existsSync(path.join(ROOT, 'syllabus', course + '-map.js'))) { console.error('usage: node tools/lang/syllabus.js <course> [--unit N | --words [N] | --lint [N] | --find re | --write]'); process.exit(1); }
const SYL = require(path.join(ROOT, 'syllabus', course + '.json')), MAP = require(path.join(ROOT, 'syllabus', course + '-map.js'));
const TAB = MAP.tab;

// the lessons, read the way the page reads them: the tab's files in index.html order
const files = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(new RegExp(`src="(js/tabs/${TAB}/[^"]+)"`, 'g'))].map(m => m[1]);
const cats = [];
const ctx = { R: String.raw, TAB: (k, d) => cats.push(...d.categories), MORE: (k, l) => cats.push(...l) };
for (const f of files) if (fs.existsSync(path.join(ROOT, f))) vm.runInNewContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const lessons = new Map();
for (const c of cats) for (const it of c.items) lessons.set(it.cmd, { it, cat: c, text: JSON.stringify(it) });
// the plan: 3.2 → the lesson's name
const plan = MAP.units.map(([t, l, ls]) => ({ t, l, ls: ls.map(([cmd, ar, w]) => ({ cmd, ar, words: w.replace(/\{[^}]*\}/g, '').split(/\s+/).filter(Boolean) })) }));
const at = key => { if (key[0] === 'u') { const c = cats.find(c => c.t === plan[key.slice(1) - 1].t); return c && { text: JSON.stringify(c) }; } const [u, n] = key.split('.'); return lessons.get(plan[u - 1].ls[n - 1].cmd); };
const keyOf = {}; plan.forEach((u, i) => u.ls.forEach((l, j) => { for (const w of l.words) keyOf['word:' + w] = (i + 1) + '.' + (j + 1); }));
const all = SYL.items;
{ // the plan holds every word once, and nothing else
  const ids = new Set(all.filter(i => i.kind === 'word').map(i => i.id)), seen = new Set(), bad = [];
  for (const u of plan) for (const l of u.ls) for (const w of l.words) { if (!ids.has('word:' + w)) bad.push('not in the syllabus: ' + w); if (seen.has(w)) bad.push('twice: ' + w); seen.add(w); }
  for (const id of ids) if (!seen.has(id.slice(5))) bad.push('in no lesson: ' + id.slice(5));
  if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
}

/* ---------- cards ---------- */
const low = s => s.replace(/’/g, "'").toLowerCase().trim();
const lemmas = w => low(w).replace(/\s*\([^)]*\)/g, '').replace(/[.…!?]/g, '').split(/\s*[,/]\s*/).map(p => p.replace(/^(a|an|the|to)\s+(?=\S)/, '').trim()).filter(Boolean);
const fences = (t, re) => [...String(t || '').matchAll(/^~~~(\w+)([^\n]*)\n([\s\S]*?)^~~~[ \t]*$/gm)].filter(m => re.test(m[1])).map(m => ({ kind: m[1], head: m[2].trim(), lines: m[3].split('\n').map(l => l.trim()).filter(Boolean) }));
const cardsOf = it => fences(it.teach, /^words$/).flatMap(f => f.lines.map(l => l.split(' | ')));
const cardAt = new Map();   // lemma → [lesson names]
for (const [cmd, { it }] of lessons) for (const [w] of cardsOf(it)) for (const k of low(w) === 'a, an' ? ['a, an', 'a', 'an'] : lemmas(w)) cardAt.set(k, [...(cardAt.get(k) || []), cmd]);
const count = {}; for (const i of all) if (i.kind === 'word') count[low(i.w)] = (count[low(i.w)] || 0) + 1;

const where = new Map();
for (const raw of MAP.lines.split('\n')) { const l = raw.trim(); if (!l || l[0] === '#') continue; const [id, k, ...ev] = l.split(' | '); if (where.has(id)) console.error('mapped twice: ' + id); where.set(id, { key: k, ev: ev.join(' | ').trim() }); }
for (const id of where.keys()) if (!all.some(i => i.id === id)) console.error('not in the syllabus: ' + id);

const rows = all.map(i => {
  const r = { id: i.id, kind: i.kind, t: i.t, ar: i.ar || '', group: i.group || '' };
  if (i.kind === 'word') {
    r.key = keyOf[i.id]; const have = cardAt.get(low(i.w)) || cardAt.get(low(i.w).replace(/\s*\(.*/, '')) || [], home = plan[r.key.split('.')[0] - 1].ls[r.key.split('.')[1] - 1].cmd;
    r.status = have.includes(home) || (have.length && count[low(i.w)] === 1) ? 'ok' : lessons.has(home) ? 'missing' : 'planned';
    return r;
  }
  const w = where.get(i.id); if (!w) return { ...r, status: 'unmapped' };
  r.key = w.key; r.ev = w.ev;
  if (w.key === 'skip') return { ...r, status: 'skip' };
  const l = at(w.key);
  r.status = !l ? 'planned' : !w.ev ? 'no evidence' : new RegExp(w.ev, 'iu').test(l.text) ? 'ok' : 'missing';
  return r;
});

/* ---------- the modes ---------- */
const unitOf = cmd => plan.findIndex(u => u.ls.some(l => l.cmd === cmd)) + 1;
const inUnit = n => cmd => n === true || n === null || unitOf(cmd) === +n;
if (arg('--find')) { const re = new RegExp(arg('--find'), 'giu'); for (const [cmd, l] of lessons) { const n = (l.text.match(re) || []).length; if (n) console.log(String(n).padStart(4), cmd); } process.exit(0); }
if (arg('--unit')) {
  const n = +arg('--unit'), u = plan[n - 1], T = new Map(all.map(i => [i.id, i]));
  console.log(`Unit ${n}: ${u.t}  (level ${u.l})`);
  u.ls.forEach((l, j) => {
    const k = n + '.' + (j + 1), its = rows.filter(r => r.kind !== 'word' && r.key === k);
    console.log(`\n${k}  "${l.cmd}"  —  ${l.ar}${lessons.has(l.cmd) ? '  [written]' : ''}`);
    if (l.words.length) console.log('  cards: ' + l.words.map(w => { const i = T.get('word:' + w), r = rows.find(x => x.id === i.id); return i.t + (i.pos ? ' [' + i.pos.replace(/\./g, '') + ']' : '') + (r.status === 'ok' ? ' ✓' : ''); }).join('; '));
    for (const r of its) console.log(`  ${r.status === 'ok' ? '✓' : '-'} ${r.id} :: ${r.t}${r.ar ? ' — ' + r.ar : ''}`);
  });
  process.exit(0);
}
if (process.argv.includes('--words')) {
  // the page's own lookup, so «no meaning» here is exactly what a reader's tap would show
  const L = { console, module: {} };
  const WORDS = { [TAB]: [] }; for (const [cmd, { it }] of lessons) for (const [w, ar, ex] of cardsOf(it)) if (!WORDS[TAB].some(x => x.w === w.trim())) WORDS[TAB].push({ w: w.trim(), ar, ex, lesson: cmd });
  L.WORDS = WORDS; L.shell = TAB;
  // the cards of the courses before this one (js/tabs/<TAB>/words-<earlier>.js), as the page has them
  for (const f of fs.readdirSync(path.join(ROOT, 'js/tabs', TAB)).filter(f => /^words-.+\.js$/.test(f))) vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/tabs', TAB, f), 'utf8').replace(/globalThis/g, 'this'), L);
  vm.runInNewContext(['lang.js', 'lang-en.js'].map(f => fs.readFileSync(path.join(ROOT, 'js', f), 'utf8')).join('\n') + '\n;this.look = (t, i, p) => langOf().resolve(shell, t, i, p); this.forms = enForms;', L);
  const ok = inUnit(arg('--words')), none = new Map(); let n = 0;
  for (const [cmd, { it, cat }] of lessons) if (ok(cmd)) {
    const last = cat.items[cat.items.length - 1] === it, texts = [it.teach, ...(it.practice || []).map(p => p.sol), ...(last ? (cat.projects || []).map(p => p.sol) : [])];
    for (const t of texts) for (const f of fences(t, /^(en|speak|hear|read|dictate|words)$/)) for (let l of f.lines) {
      l = f.kind === 'words' ? l.split(' | ')[2] || '' : l.split(' || ')[0].replace(/^[?-] /, '').replace(/^[A-Z]\w*:\s/, '').split(' => ')[0];
      l = l.replace(/^[mf]:\s/, '').replace(/\S*@\S*|www\.\S*|https?:\S*/g, ' ');
      if (/^(?:\S{1,2}, )+\S{1,3}\.?$/.test(l)) continue;                      // spelled letters
      let prev = '', start = true;
      for (const m of l.matchAll(/[A-Za-z]+(?:['’][A-Za-z]*)*|[.!?:]/g)) {
        if (/^[.!?:]$/.test(m[0])) { start = true; prev = ''; continue; }
        n++;
        if (m[0].length > 1 && !L.look(m[0], start, prev)) none.set(m[0].toLowerCase(), (none.get(m[0].toLowerCase()) || new Set()).add(cmd));
        prev = m[0]; start = false;
      }
    }
  }
  // a word whose card comes in a lesson not written yet isn't a gap: it gets its meaning when that lesson is written
  const later = new Map();
  for (const i of all) if (i.kind === 'word') {
    const [u, k] = keyOf[i.id].split('.'); if (lessons.has(plan[u - 1].ls[k - 1].cmd)) continue;
    for (const x of low(i.w).replace(/\s*\(.*/, '').split(/\s*[,/]\s*|\s+/)) if (x) for (const f of L.forms(x)) if (!later.has(f)) later.set(f, keyOf[i.id]);
  }
  const planned = w => later.get(w) || later.get(w.replace(/'(s|m|re|ve|ll|d)$/, '')), gap = [...none].sort().filter(([w]) => !planned(w)), soon = [...none.keys()].filter(planned);
  for (const [w, s] of gap) console.log(w.padEnd(16) + [...s].slice(0, 3).join(' · '));
  console.log(`${n} words read, ${gap.length} different ones with no meaning${soon.length ? `; ${soon.length} more whose card comes later: ` + soon.map(w => w + ' ' + planned(w)).join(', ') : ''}`);
  process.exit(0);
}
if (process.argv.includes('--lint')) {
  const ok = inUnit(arg('--lint')); let bad = 0;
  for (const [cmd, { it, cat }] of lessons) if (ok(cmd)) {
    const exam = /^(Exam|Mock exam)/.test(cmd), ref = /at a glance|British or American/.test(cmd), p = [], has = re => fences(it.teach, re).length, n = (it.practice || []).length;
    if (!it.desc || !it.try || !it.title) p.push('desc/try/title');
    for (const k of ['why', 'how', 'when', 'mistakes']) if (!it.deep || !it.deep[k]) p.push('deep.' + k);
    if (!ref && !has(/^en$/)) p.push('no dialogue or lines');
    if (!ref && !has(/^speak$/)) p.push('no ~~~speak');
    if (!ref && !exam && !has(/^dictate$/)) p.push('no ~~~dictate');
    if (!ref && !has(/^(hear|read)$/) && !(it.practice || []).some(x => /^~~~(hear|read)/m.test(x.sol || ''))) p.push('no ~~~hear or ~~~read');
    if (n < 5) p.push(n + ' drills');
    if ((it.practice || []).some(x => !x.sol || !x.done)) p.push('a drill with no sol/done');
    if (!it.ref || !it.ref.length) p.push('no ref');
    const teach = String(it.teach || '');
    if (teach.length < 5000) p.push('short teach (' + teach.length + ')');
    for (const f of fences(teach, /^words$/)) for (const l of f.lines) if (l.split(' | ').length !== 4) p.push('card: ' + l.slice(0, 40));
    const all = JSON.stringify([it, cat.items[0] === it ? cat.projects : 0]), bold = all.match(/\[\[[^\]]*\*\*[^\]]*\]\]/g), bare = all.match(/[^"\\|]+ \|\| \([٠-٩]\)(?=\\n)/g);
    if (bold) p.push('** inside [[ ]] prints as asterisks: ' + bold.slice(0, 3).join(' '));
    if (bare) p.push(bare.length + ' lines with a number and no translation: ' + bare[0]);
    if (p.length) { bad++; console.log(cmd + ': ' + p.join('، ')); }
    if (cat.items[0] === it) {
      const lv = {}; for (const x of cat.projects || []) { lv[x.lvl] = (lv[x.lvl] || 0) + 1; if (!x.sol || !x.done || !x.what) console.log(cat.t + ': project «' + x.t + '» lacks sol/done/what'); }
      const want = { 'صغير': 2, 'متوسط': 2, 'كبير': 1, 'فكرة': 1 }, miss = Object.keys(want).filter(k => (lv[k] || 0) < want[k]);
      if (miss.length) console.log(cat.t + ': projects missing ' + miss.join('، '));
      for (const k of ['n', 'goal', 'time', 'pre']) if (!cat[k] && !(k === 'pre' && unitOf(cmd) === 1)) console.log(cat.t + ': no ' + k);
      const pl = plan[unitOf(cmd) - 1]; if (pl) pl.ls.forEach((l, j) => { if (!lessons.has(l.cmd)) console.log(cat.t + ': not written: ' + l.cmd); else if (cat.items[j] && cat.items[j].cmd !== l.cmd) console.log(cat.t + ': order differs at ' + l.cmd); });
    }
  }
  console.log(bad ? bad + ' lessons with something missing' : 'every written lesson is complete');
  process.exit(0);
}

const KINDS = { exam: 'أجزاء الامتحانات', act: 'الأفعال الكلامية', notion: 'المفاهيم', theme: 'المواضيع', grammar: 'القواعد', group: 'مجموعات الكلمات', pron: 'النطق', cefr: 'جمل CEFR', word: 'الكلمات' };
const out = [`# قياس ${SYL.title} على المنهج\n`, `اتعمل بـ \`node tools/lang/syllabus.js ${course} --write\`. الكلمة متغطية لما ليها كارت، وأي بند تاني لما درسه فيه الدليل المكتوب في \`syllabus/${course}-map.js\`.\n`, '| النوع | متغطي | ناقص | لسه درسه متكتبش | النسبة |', '|---|---|---|---|---|'];
let C = 0, T = 0;
for (const k of Object.keys(KINDS)) {
  const rs = rows.filter(r => r.kind === k && r.status !== 'skip'); if (!rs.length) continue;
  const c = s => rs.filter(r => s.includes(r.status)).length, ok = c(['ok']);
  out.push(`| ${KINDS[k]} | ${ok} | ${c(['missing', 'no evidence', 'unmapped'])} | ${c(['planned'])} | ${Math.floor(ok / rs.length * 100)}٪ |`); C += ok; T += rs.length;
}
out.push(`| **الكل** | **${C}** | | | **${Math.floor(C / T * 100)}٪** من ${T} |\n`);
const miss = rows.filter(r => ['missing', 'no evidence', 'unmapped'].includes(r.status));
for (const k of Object.keys(KINDS)) { const rs = miss.filter(r => r.kind === k); if (rs.length) { out.push(`## ناقص: ${KINDS[k]} (${rs.length})\n`); out.push(k === 'word' ? rs.map(r => r.t + ' (' + r.key + ')').join('، ') + '\n' : rs.map(r => `- ${r.key || '؟'} \`${r.id}\` ${r.t}${r.status === 'no evidence' ? ' — من غير دليل' : r.ev ? ' — الدليل «' + r.ev + '» مش موجود' : ''}`).join('\n') + '\n'); } }
if (process.argv.includes('--write')) { fs.writeFileSync(path.join(ROOT, 'syllabus', course + '-coverage.md'), out.join('\n') + '\n'); console.log('wrote syllabus/' + course + '-coverage.md'); }
console.log(out.join('\n'));
