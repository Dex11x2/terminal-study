// English A1 syllabus, built item by item from published references (ROADMAP rules 1 and 5).
// The Council of Europe's «Breakthrough» specification (A1) says which speech acts, notions and themes an A1 speaker needs;
// the three A1 exams for adults (Pearson, LanguageCert, Trinity) say what is tested; their handbooks and the British
// Council / EAQUALS Core Inventory give the grammar; the Oxford 3000 gives the A1 words; the CEFR gives the skills.
//   node tools/syllabus-gen/en-a1.js    -> syllabus/en-a1.json (the syllabus) and syllabus/en-a1.md (to read and review)
// Needs (in .cache/en/, git-ignored; how to get them: tools/lang/README.md):
//   ox-a1.txt            the A1 part of «The Oxford 3000 by CEFR level» (pdftotext -raw), one entry per line
//   src/cefr-desc.json   the CEFR descriptor spreadsheet as JSON (tools/de/xlsx-rows.py)
// The references are «all rights reserved»: the repo keeps headings, levels, pages, headwords and our own Arabic summaries.
const fs = require('fs');
const AR = require('./de-a1-ar');
const D = require('./en-a1-data');

const slug = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const items = [], ids = new Set();
const push = it => { if (ids.has(it.id)) throw new Error('duplicate id ' + it.id); ids.add(it.id); items.push(it); };

for (const [ex, E] of Object.entries(D.EXAMS)) for (const [id, group, t, ar, page, ref] of E.parts)
  push({ id: `exam:${ex}-${id}`, kind: 'exam', exam: ex, group, t, ar, ref: { ...(ref || E.ref), ...(page ? { page } : {}) } });
for (const [kind, inv] of [['act', D.ACTS], ['notion', D.NOTIONS], ['theme', D.THEMES]])
  for (const [g, [page, ...list]] of Object.entries(inv)) for (const t of list)
    push({ id: `${kind}:${slug(g + ' ' + t)}`, kind, group: g, t, ref: { ...(g === 'Language and school' ? D.LCW : D.BRK), page } });
const GREF = { c: D.COR, l: D.LCW, t: D.TRI, b: D.BRK, o: D.OXF };
for (const [g, list] of Object.entries(D.GRAMMAR)) for (const [t, src] of list)
  push({ id: 'grammar:' + slug(g + ' ' + t), kind: 'grammar', group: g, t, src: [...src].map(c => GREF[c].t.split(/[:(]/)[0].trim()), ref: { ...GREF[src[0]] } });
for (const [g, list] of Object.entries(D.GROUPS)) for (const t of list) push({ id: 'group:' + slug(g + ' ' + t), kind: 'group', group: g, t, ref: { ...D.COR } });
D.PRON.forEach((t, i) => push({ id: 'pron:' + (i + 1), kind: 'pron', group: 'Pronunciation', t, ref: { ...D.TRI, page: 20 } }));

// the CEFR: every A1 descriptor (the Arabic summaries are shared with the German course: the descriptors name no language)
const cefr = JSON.parse(fs.readFileSync('.cache/en/src/cefr-desc.json', 'utf8')).English.slice(1);
for (const r of cefr.filter(r => r[5] === 'A1' && !/^Signing/.test(r[1]) && !/^No descriptors/i.test(r[6]))) {
  if (!AR.CEFR[r[0]]) throw new Error('CEFR row ' + r[0] + ' has no Arabic summary');
  push({ id: 'cefr:' + r[0], kind: 'cefr', group: r[2] || r[1], sub: r[3] || null, t: r[4], ar: AR.CEFR[r[0]].replace('بالألماني', 'بالإنجليزي').replace('Haus/house', 'hotel وtaxi وbanana'), ref: { ...D.CEFRREF, row: +r[0] } });
}

// the Oxford 3000, A1. Two entries are broken over two lines («light (from the sun/a lamp) n.,» + «adj.»), and a digit
// marks homographs («can1», «close1»)
const lines = [];
for (const l of fs.readFileSync('.cache/en/ox-a1.txt', 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean)) {
  if (/^(adj\.|number)$/.test(l)) lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '') + ' ' + l; else lines.push(l);
}
const P = '(?:(?:in)?definite article|(?:auxiliary|modal) v\\.|infinitive marker|number|exclam\\.|n\\.|v\\.|adj\\.|adv\\.|prep\\.|pron\\.|det\\.|conj\\.)';
const POS = new RegExp(`\\s+(${P}(?:[,/\\s]+${P})*)$`);
for (const l of lines) {
  const m = l.match(POS); if (!m) throw new Error('no part of speech: ' + l);
  const head = l.slice(0, m.index), gloss = (head.match(/\(([^)]*)\)/) || [])[1];
  const w = head.replace(/\s*\([^)]*\)/, '').replace(/(\D)\d$/, '$1').trim();
  if (w === 'an') continue;                                        // printed twice («a, an» and «an»)
  const base = 'word:' + (w === 'I' ? 'i-pronoun' : slug(w)); let id = base;
  for (let n = 2; ids.has(id); n++) id = base + '-' + n;           // «like» the preposition and «like» the verb
  push({ id, kind: 'word', w, t: w + (gloss ? ` (${gloss})` : ''), pos: m[1], ref: { ...D.OXF } });
}
const have = new Set(items.filter(i => i.kind === 'word').map(i => i.t.toLowerCase())), dropped = [];
for (const [g, list] of Object.entries(D.EXTRA)) for (const t of list) {
  if (have.has(t.toLowerCase())) { dropped.push(t); continue; }
  have.add(t.toLowerCase());
  push({ id: 'word:x-' + slug(t), kind: 'word', w: t.replace(/\s*\([^)]*\)/, ''), t, extra: g, ref: { ...D.BRK } });
}

const SOURCES = [D.BRK, D.PEA, D.LCW, D.LCS, D.TRI, D.COR, D.OXF, D.CEFRREF];
fs.writeFileSync('syllabus/en-a1.json', JSON.stringify({
  course: 'en-a1', title: 'English A1 (Breakthrough)', generated: 'tools/syllabus-gen/en-a1.js', sources: SOURCES,
  note: 'British English is the base (all three A1 exams are British); American words and spellings are taught next to it where they differ.', items }, null, 1) + '\n');

// ---------- the review page ----------
const KIND = { exam: 'الامتحانات', act: 'الأفعال الكلامية', notion: 'المفاهيم العامة', theme: 'المواضيع', grammar: 'القواعد', group: 'مجموعات الكلمات', pron: 'النطق', cefr: 'المهارات: جمل A1 في CEFR', word: 'الكلمات' };
const SRC = { exam: 'Pearson و LanguageCert و Trinity', act: 'Breakthrough (مجلس أوروبا)', notion: 'Breakthrough', theme: 'Breakthrough و LanguageCert', grammar: 'Core Inventory و LanguageCert و Trinity و Breakthrough', group: 'Core Inventory و LanguageCert', pron: 'Trinity و LanguageCert، وصعوبات العرب من عندنا', cefr: 'CEFR Companion volume 2020', word: 'Oxford 3000 (A1)، والزيادة من Breakthrough' };
const of = k => items.filter(i => i.kind === k), by = (l, f) => l.reduce((g, i) => ((g[f(i)] = g[f(i)] || []).push(i), g), {});
const ox = of('word').filter(i => !i.extra), ex = of('word').filter(i => i.extra);
let md = `# منهج الإنجليزي A1

اتولّد بـ \`node tools/syllabus-gen/en-a1.js\`، متعدّلوش بإيدك.

**إزاي اتبنى:** مواصفة Breakthrough بتاعة مجلس أوروبا (A1) بتقول اللي المتكلم محتاجه: يعمل إيه بالكلام، وعن إيه. التلات امتحانات الرسمية للكبار في A1 بتقول إيه اللي بيتمتحن. القواعد اتحاد قوايمهم مع Core Inventory بتاع British Council. الكلمات من Oxford 3000. والمهارات من CEFR.

| الجزء | عدد البنود | المرجع |
|---|---|---|
${Object.keys(KIND).map(k => `| ${KIND[k]} | ${of(k).length}${k === 'word' ? ` (${ox.length} من Oxford و ${ex.length} زيادة)` : ''} | ${SRC[k]} |`).join('\n')}
| **المجموع** | **${items.length}** | |

**اللهجة:** بريطاني هو الأساس (التلات امتحانات بريطانيين)، والكلمة الأمريكاني جنبه لما تختلف.

**مستبعد بسبب:** جمل لغة الإشارة في CEFR (الكورس للمنطوق والمكتوب)، و GESE Grade 1 (قبل A1)، و Cambridge A1 Movers (امتحان أطفال).

${SOURCES.map(s => `- [${s.t}](${s.url})`).join('\n')}
`;
for (const k of Object.keys(KIND)) {
  md += `\n## ${KIND[k]}\n\n`;
  if (k === 'exam') for (const [e, E] of Object.entries(D.EXAMS)) md += `### ${E.name}\n\n` + of(k).filter(i => i.exam === e).map(i => `- **${i.t}**${i.ref.page ? ` (ص ${i.ref.page})` : ''}: ${i.ar}`).join('\n') + '\n\n';
  else if (k === 'cefr') for (const [g, l] of Object.entries(by(of(k), i => i.group))) md += `### ${g}\n\n` + Object.entries(by(l, i => i.t)).map(([t, x]) => `- **${t}:** ` + x.map(i => `${i.ar} _(${i.ref.row})_`).join('؛ ')).join('\n') + '\n\n';
  else if (k === 'word') md += `### Oxford 3000، مستوى A1\n\n${ox.map(i => i.t).join('، ')}\n\n### زيادة من Breakthrough\n\n` + Object.entries(by(ex, i => i.extra)).map(([g, l]) => `- **${g}:** ${l.map(i => i.t).join('، ')}`).join('\n') + '\n';
  else md += Object.entries(by(of(k), i => i.group)).map(([g, l]) => `- **${g}:** ${l.map(i => i.t).join('؛ ')}`).join('\n') + '\n';
}
fs.writeFileSync('syllabus/en-a1.md', md.replace(/\n{3,}/g, '\n\n'));
console.log(Object.keys(KIND).map(k => k + ' ' + of(k).length).join(', '), '| total', items.length, '\nalready in the Oxford A1 list:', dropped.join(', '));
