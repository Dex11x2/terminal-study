// English A1 syllabus, built item by item from published references (ROADMAP rules 1 and 5).
// The Council of Europe's «Breakthrough» specification (A1) says which speech acts, notions and themes an A1 speaker needs;
// the three A1 exams for adults (Pearson, LanguageCert, Trinity) say what is tested; their handbooks and the British
// Council / EAQUALS Core Inventory give the grammar; the Oxford 3000 gives the A1 words; the CEFR gives the skills.
//   node tools/syllabus-gen/en-a1.js    -> syllabus/en-a1.json (the syllabus) and syllabus/en-a1.md (to read and review)
// Needs (in .cache/en/, git-ignored; how to get them: tools/lang/README.md):
//   ox-a1.txt            the A1 part of «The Oxford 3000 by CEFR level» (pdftotext -raw), one entry per line
//   src/cefr-desc.json   the CEFR descriptor spreadsheet as JSON (tools/de/xlsx-rows.py)
// The references are «all rights reserved»: the repo keeps headings, levels, pages, headwords and our own Arabic summaries.
const AR = require('./de-a1-ar');
const D = require('./en-a1-data');

require('./en')(D, {
  course: 'en-a1', level: 'A1', title: 'English A1 (Breakthrough)', heading: 'منهج الإنجليزي A1', levels: ['A1'], oxford: '.cache/en/ox-a1.txt',
  note: 'British English is the base (all three A1 exams are British); American words and spellings are taught next to it where they differ.',
  // the Arabic summaries are shared with the German course
  cefrAr: Object.fromEntries(Object.entries(AR.CEFR).map(([k, v]) => [k, v.replace('بالألماني', 'بالإنجليزي').replace('Haus/house', 'hotel وtaxi وbanana')])),
  themeRef: g => g === 'Language and school' ? D.LCW : D.BRK,
  grammarRefs: { c: D.COR, l: D.LCW, t: D.TRI, b: D.BRK, o: D.OXF }, pronRef: { ...D.TRI, page: 20 }, extraRef: D.BRK,
  sources: [D.BRK, D.PEA, D.LCW, D.LCS, D.TRI, D.COR, D.OXF, D.CEFRREF],
  src: { exam: 'Pearson و LanguageCert و Trinity', act: 'Breakthrough (مجلس أوروبا)', notion: 'Breakthrough', theme: 'Breakthrough و LanguageCert', grammar: 'Core Inventory و LanguageCert و Trinity و Breakthrough', group: 'Core Inventory و LanguageCert', pron: 'Trinity و LanguageCert، وصعوبات العرب من عندنا', cefr: 'CEFR Companion volume 2020', word: 'Oxford 3000 (A1)، والزيادة من Breakthrough' },
  extraTitle: 'زيادة من Breakthrough',
  how: "مواصفة Breakthrough بتاعة مجلس أوروبا (A1) بتقول اللي المتكلم محتاجه: يعمل إيه بالكلام، وعن إيه. التلات امتحانات الرسمية للكبار في A1 بتقول إيه اللي بيتمتحن. القواعد اتحاد قوايمهم مع Core Inventory بتاع British Council. الكلمات من Oxford 3000. والمهارات من CEFR.",
  accent: "بريطاني هو الأساس (التلات امتحانات بريطانيين)، والكلمة الأمريكاني جنبه لما تختلف.",
  left: "جمل لغة الإشارة في CEFR (الكورس للمنطوق والمكتوب)، و GESE Grade 1 (قبل A1)، و Cambridge A1 Movers (امتحان أطفال).",
});
