// The shared half of the English syllabus generators: en-a1.js, en-a2.js give the inventories and the settings (C), this writes
// syllabus/<course>.json and syllabus/<course>.md. Run the course's own file, not this one.
const fs = require('fs');

module.exports = (D, C) => {
const slug = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const items = [], ids = new Set();
const push = it => { if (ids.has(it.id)) throw new Error('duplicate id ' + it.id); ids.add(it.id); items.push(it); };

for (const [ex, E] of Object.entries(D.EXAMS)) for (const [id, group, t, ar, page, ref] of E.parts)
  push({ id: `exam:${ex}-${id}`, kind: 'exam', exam: ex, group, t, ar, ref: { ...(ref || E.ref), ...(page ? { page } : {}) } });
for (const [kind, inv] of [['act', D.ACTS], ['notion', D.NOTIONS], ['theme', D.THEMES]])
  for (const [g, [page, ...list]] of Object.entries(inv)) for (const t of list)
    push({ id: `${kind}:${slug(g + ' ' + t)}`, kind, group: g, t, ref: { ...(C.themeRef(g)), page } });
for (const [g, list] of Object.entries(D.GRAMMAR)) for (const [t, src] of list)
  push({ id: 'grammar:' + slug(g + ' ' + t), kind: 'grammar', group: g, t, src: [...src].map(c => C.grammarRefs[c].t.split(/[:(]/)[0].trim()), ref: { ...C.grammarRefs[src[0]] } });
for (const [g, list] of Object.entries(D.GROUPS)) for (const t of list) push({ id: 'group:' + slug(g + ' ' + t), kind: 'group', group: g, t, ref: { ...D.COR } });
D.PRON.forEach((t, i) => push({ id: 'pron:' + (i + 1), kind: 'pron', group: 'Pronunciation', t, ref: { ...C.pronRef } }));

// the CEFR: every descriptor of the level (our Arabic summaries are by row: the descriptors name no language)
const cefr = JSON.parse(fs.readFileSync('.cache/en/src/cefr-desc.json', 'utf8')).English.slice(1);
for (const r of cefr.filter(r => C.levels.includes(r[5]) && !/^Signing/.test(r[1]) && !/^No descriptors/i.test(r[6]))) {
  if (!C.cefrAr[r[0]]) throw new Error('CEFR row ' + r[0] + ' has no Arabic summary');
  push({ id: 'cefr:' + r[0], kind: 'cefr', group: r[2] || r[1], sub: r[3] || null, t: r[4], ar: C.cefrAr[r[0]], ref: { ...D.CEFRREF, row: +r[0] } });
}

// the Oxford 3000, this level's part. Two entries are broken over two lines («light (from the sun/a lamp) n.,» + «adj.»), and a digit
// marks homographs («can1», «close1»). One entry spells its noun «noun.» («per cent noun., adj./adv.»)
const lines = [], before = [];
for (const l of fs.readFileSync(C.oxford, 'utf8').split(/\r?\n/).map(s => s.trim().replace(/ noun\.,/, ' n.,')).filter(Boolean)) {
  if (/^(adj\.|number)$/.test(l)) lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '') + ' ' + l; else lines.push(l);
}
const P = '(?:(?:in)?definite article|(?:auxiliary|modal) v\\.|infinitive marker|number|exclam\\.|n\\.|v\\.|adj\\.|adv\\.|prep\\.|pron\\.|det\\.|conj\\.)';
const POS = new RegExp(`\\s+(${P}(?:[,/\\s]+${P})*)$`);
for (const l of lines) {
  const m = l.match(POS); if (!m) throw new Error('no part of speech: ' + l);
  const head = l.slice(0, m.index), gloss = (head.match(/\(([^)]*)\)/) || [])[1];
  const w = head.replace(/\s*\([^)]*\)/, '').replace(/(\D)\d$/, '$1').trim();
  if (w === 'an') continue;                                        // printed twice («a, an» and «an»)
  if (C.extraOfA1 && C.extraOfA1.has(w.toLowerCase()) && !C.keep.has(w)) { before.push(w); continue; }   // an extra word of the A1 course
  const base = 'word:' + (w === 'I' ? 'i-pronoun' : slug(w)); let id = base;
  for (let n = 2; ids.has(id); n++) id = base + '-' + n;           // «like» the preposition and «like» the verb
  push({ id, kind: 'word', w, t: w + (gloss ? ` (${gloss})` : ''), pos: m[1], ref: { ...D.OXF } });
}
// the extra words, without those the Oxford list has or an earlier course taught
const have = new Set([...items.filter(i => i.kind === 'word').map(i => i.t.toLowerCase()), ...(C.taught || [])]), dropped = [];
for (const [g, list] of Object.entries(D.EXTRA)) for (const t of list) {
  if (have.has(t.toLowerCase())) { dropped.push(t); continue; }
  have.add(t.toLowerCase());
  push({ id: 'word:x-' + slug(t), kind: 'word', w: t.replace(/\s*\([^)]*\)/, ''), t, extra: g, ref: { ...C.extraRef } });
}

const SOURCES = C.sources;
fs.writeFileSync(`syllabus/${C.course}.json`, JSON.stringify({
  course: C.course, title: C.title, generated: `tools/syllabus-gen/${C.course}.js`, sources: SOURCES,
  note: C.note, items }, null, 1) + '\n');


// ---------- the review page ----------
const KIND = { exam: 'الامتحانات', act: 'الأفعال الكلامية', notion: 'المفاهيم العامة', theme: 'المواضيع', grammar: 'القواعد', group: 'مجموعات الكلمات', pron: 'النطق', cefr: 'المهارات: جمل A1 في CEFR', word: 'الكلمات' };
const SRC = C.src;
const of = k => items.filter(i => i.kind === k), by = (l, f) => l.reduce((g, i) => ((g[f(i)] = g[f(i)] || []).push(i), g), {});
const ox = of('word').filter(i => !i.extra), ex = of('word').filter(i => i.extra);
let md = `# ${C.heading}

اتولّد بـ \`node tools/syllabus-gen/${C.course}.js\`، متعدّلوش بإيدك.

**إزاي اتبنى:** ${C.how}

| الجزء | عدد البنود | المرجع |
|---|---|---|
${Object.keys(KIND).map(k => `| ${KIND[k]} | ${of(k).length}${k === 'word' ? ` (${ox.length} من Oxford و ${ex.length} زيادة)` : ''} | ${SRC[k]} |`).join('\n')}
| **المجموع** | **${items.length}** | |

**اللهجة:** ${C.accent}

**مستبعد بسبب:** ${C.left}

${SOURCES.map(s => `- [${s.t}](${s.url})`).join('\n')}
${before.length ? `
**كلمات في القايمة واتعلّمت في الكورس اللي قبله:** ${before.join('، ')}
` : ''}`;
for (const k of Object.keys(KIND)) {
  md += `\n## ${KIND[k]}\n\n`;
  if (k === 'exam') for (const [e, E] of Object.entries(D.EXAMS)) md += `### ${E.name}\n\n` + of(k).filter(i => i.exam === e).map(i => `- **${i.t}**${i.ref.page ? ` (ص ${i.ref.page})` : ''}: ${i.ar}`).join('\n') + '\n\n';
  else if (k === 'cefr') for (const [g, l] of Object.entries(by(of(k), i => i.group))) md += `### ${g}\n\n` + Object.entries(by(l, i => i.t)).map(([t, x]) => `- **${t}:** ` + x.map(i => `${i.ar} _(${i.ref.row})_`).join('؛ ')).join('\n') + '\n\n';
  else if (k === 'word') md += `### Oxford 3000، مستوى ${C.level}\n\n${ox.map(i => i.t).join('، ')}\n\n### ${C.extraTitle}\n\n` + Object.entries(by(ex, i => i.extra)).map(([g, l]) => `- **${g}:** ${l.map(i => i.t).join('، ')}`).join('\n') + '\n';
  else md += Object.entries(by(of(k), i => i.group)).map(([g, l]) => `- **${g}:** ${l.map(i => i.t).join('؛ ')}`).join('\n') + '\n';
}
fs.writeFileSync(`syllabus/${C.course}.md`, md.replace(/\n{3,}/g, '\n\n'));
console.log(Object.keys(KIND).map(k => k + ' ' + of(k).length).join(', '), '| total', items.length, '\nleft out, taught already:', [...before, ...dropped].join(', '));
};
