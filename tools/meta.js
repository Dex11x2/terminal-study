// بيولّد js/meta.js (أسامي التابات وعدد دروسها ووحداتها، للصفحة الرئيسية وصفحة البحث) و js/search-index.js (أسامي الدروس وعناوينها، للبحث في باقي التابات).
// الصفحة بقت بتحمّل ملفات التاب لما يتفتح، فالاتنين دول هما اللي بيخلّوها تعرف باقي التابات من غير ما تحمّلها.
// ومعاهم js/status.json (tools/status.js): كل كورس متغطي منه كام بند من منهجه، لصفحة الأدمن.
// tools/check.js بيناديه: بيكتبهم لو اتغيروا، وفي CI بيفشل لو حد نسي يرفعهم.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), CLIPS = require('./lang/audio.js');
const META = path.join(ROOT, 'js', 'meta.js'), INDEX = path.join(ROOT, 'js', 'search-index.js'), STATUS = path.join(ROOT, 'js', 'status.json');

const clean = t => String(t).replace(/\[\[|\]\]|\*\*/g, '').trim();
function render(DATA, SHELLS) {
  const meta = {}, index = {};
  for (const k of Object.keys(DATA)) {
    meta[k] = { label: SHELLS[k].label, prompt: SHELLS[k].prompt, n: DATA[k].reduce((a, c) => a + c.items.length, 0),
      // u: the units in DATA order (the order of SEARCH_INDEX and of the ids <tab>-c<i>): [title, level, lessons, projects, and in a language course how many of them are mock exams]
      u: DATA[k].map(c => [clean(c.t), c.l, c.items.length, (c.projects || []).length, ...((c.projects || []).some(p => p.test) ? [c.projects.filter(p => p.test).length] : [])]) };
    index[k] = DATA[k].flatMap(c => c.items.map(it => [it[0], it[1] || '']));
  }
  // the clips that have a slow recording too, per language. The courses are recorded in both speeds, so only the clips without a slow one are
  // named: the home page loads this file, and 9000 names are 100 KB
  const slow = [];
  for (const code of CLIPS.codes()) {
    const c = CLIPS.clips(code);
    if (c.slow.size) slow.push(code + ': {not: new Set(' + JSON.stringify([...c.normal].filter(h => !c.slow.has(h)).sort()) + ')}');
  }
  return {
    meta: '// اتولّد بـ tools/meta.js من ملفات التابات، متعدلوش بإيدك\nconst TAB_META = ' + JSON.stringify(meta) + ';\n' +
      'const LANG_SLOW = {' + slow.join(', ') + '};\n',
    index: '// اتولّد بـ tools/meta.js من ملفات التابات، متعدلوش بإيدك\nconst SEARCH_INDEX = ' + JSON.stringify(index) + ';\n',
  };
}

// writes both files when they changed; on CI a stale file is an error instead
function sync(DATA, SHELLS) {
  const { meta, index } = render(DATA, SHELLS), stale = [];
  for (const [f, text] of [[META, meta], [INDEX, index], [STATUS, require('./status.js').render(DATA)]]) {
    const old = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
    if (old === text) continue;
    stale.push(path.relative(ROOT, f));
    if (!process.env.CI) fs.writeFileSync(f, text);
  }
  return stale;
}

module.exports = { render, sync };
