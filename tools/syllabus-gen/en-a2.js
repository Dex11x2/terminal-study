// English A2 syllabus, built item by item from published references (ROADMAP rules 1 and 5).
// The Council of Europe's «Waystage» specification (A2) says which speech acts, notions and themes an A2 speaker needs; the
// four A2 exams for adults (Cambridge A2 Key, Pearson Level 1, LanguageCert Access, Trinity Grades 3 and 4) say what is tested;
// their handbooks and the British Council / EAQUALS Core Inventory give the grammar; the Oxford 3000 and the A2 Key
// vocabulary list give the words; the CEFR gives the skills.
//   node tools/syllabus-gen/en-a2.js    -> syllabus/en-a2.json (the syllabus) and syllabus/en-a2.md (to read and review)
// Needs (in .cache/en/, git-ignored; how to get them: tools/lang/README.md):
//   ox-a2.txt            the A2 part of «The Oxford 3000 by CEFR level» (pdftotext -raw), one entry per line
//   src/cefr-desc.json   the CEFR descriptor spreadsheet as JSON (tools/de/xlsx-rows.py)
// The references are «all rights reserved»: the repo keeps headings, levels, pages, headwords and our own Arabic summaries.
const D = require('./en-a2-data');
// the A1 course comes first: a word it teaches is not repeated here, except where A2 means something else by it
const A1 = require('../../syllabus/en-a1.json').items.filter(i => i.kind === 'word');
const KEEP = ['fair'];                                             // A1: fair hair; A2: just

require('./en')(D, {
  course: 'en-a2', level: 'A2', title: 'English A2 (Waystage)', heading: 'منهج الإنجليزي A2', levels: ['A2', 'A2+'], oxford: '.cache/en/ox-a2.txt',
  note: 'British English is the base; American words and spellings are taught next to it where they differ. Words the A1 course already teaches are left out.',
  cefrAr: require('./en-a2-ar'),
  themeRef: g => g === 'Technology' ? D.KEY : D.WAY,
  grammarRefs: { c: D.COR, l: D.LCW, k: D.KEY, t: D.TRI, s: D.TR3, w: D.WAY }, pronRef: { ...D.TRI, page: 9 }, extraRef: D.KEV,
  taught: A1.flatMap(i => [i.t.toLowerCase(), i.w.toLowerCase()]), extraOfA1: new Set(A1.filter(i => i.extra).map(i => i.w.toLowerCase())), keep: new Set(KEEP),
  sources: [D.WAY, D.KEY, D.KEV, D.PEA, D.LCW, D.LCS, D.TRI, D.TR3, D.COR, D.OXF, D.CEFRREF],
  src: { exam: 'Cambridge A2 Key و Pearson و LanguageCert و Trinity', act: 'Waystage و A2 Key و LanguageCert', notion: 'Waystage', theme: 'Waystage و A2 Key', grammar: 'A2 Key و Core Inventory و LanguageCert و Trinity و Waystage', group: 'A2 Key و Core Inventory', pron: 'Trinity و LanguageCert، وصعوبات العرب من عندنا', cefr: 'CEFR Companion volume 2020', word: 'Oxford 3000 (A2)، والزيادة من قايمة A2 Key و Waystage' },
  extraTitle: 'زيادة من قايمة A2 Key و Waystage',
  how: 'مواصفة Waystage بتاعة مجلس أوروبا (A2) بتقول اللي المتكلم محتاجه: يعمل إيه بالكلام، وعن إيه. الامتحانات الرسمية الأربعة للكبار في A2 بتقول إيه اللي بيتمتحن. القواعد اتحاد قوايمهم مع Core Inventory بتاع British Council. الكلمات من Oxford 3000 ومن قايمة كلمات A2 Key، من غير اللي كورس A1 علّمه. والمهارات من CEFR (A2 و A2+).',
  accent: 'بريطاني هو الأساس، والكلمة الأمريكاني جنبه لما تختلف. الامتحانات الأربعة بتقبل الاتنين لو ثبتّ على واحد.',
  left: 'جمل لغة الإشارة في CEFR (الكورس للمنطوق والمكتوب)، و A2 Key for Schools (نفس الامتحان بمواضيع مدرسة)، و A2 Flyers (امتحان أطفال).',
});
