// بيولّد js/status.json: كل كورس متقاس على منهجه الرسمي، متغطي منه كام بند من كام. صفحة الأدمن (js/people.js) بتقراه عشان تقول الناقص.
// tools/check.js بيناديه من tools/meta.js مع js/meta.js. بيقرا التقارير المكتوبة (syllabus/<tab>.md و syllabus/*-coverage.md) ومش بيعيد القياس: القياس بياخد دقيقتين.
const fs = require('fs'), path = require('path');
const SYL = path.join(__dirname, '..', 'syllabus');
const LANGS = [['dea1', 'ألماني A1', 'de-a1'], ['ena1', 'English A1', 'en-a1'], ['ena2', 'English A2', 'en-a2']];
function render(DATA) {
  const measured = [], read = f => fs.existsSync(path.join(SYL, f)) ? fs.readFileSync(path.join(SYL, f), 'utf8') : '';
  for (const k of Object.keys(DATA)) {
    const m = /^# .*?: (\d+) من (\d+) بند متغطي/.exec(read(k + '.md'));
    if (m) measured.push([k, k, +m[1], +m[2]]);
  }
  for (const [tab, name, code] of LANGS) {
    // | النوع | متغطي | ناقص | مستبعد أو لسه درسه متكتبش | النسبة |
    const t = read(code + '-coverage.md'), later = t.includes('لسه درسه متكتبش');
    let ok = 0, all = 0;
    for (const m of t.matchAll(/^\| [^|]+ \| (\d+)[^|]* \| (\d+)[^|]* \| (\d+) \|/gm)) { ok += +m[1]; all += +m[1] + +m[2] + (later ? +m[3] : 0); }
    if (all) measured.push([tab, name, ok, all]);
  }
  return JSON.stringify({ measured }) + '\n';
}
module.exports = { render };
