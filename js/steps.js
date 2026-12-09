/* ---------- every course as an app: a lesson in small steps, a map of lessons, points and a streak, and each course its own face ----------
   The owner (9 Dec): «الدرس طويل وتقيل… عاوز الشكل يكون فعليا محفز للمذاكره والاجتهاد», then «طبق الشكل ده على باقي الكورسات
   بس خلي كل كورس مميز ف شكل او طابع خاص بيه… وخلي كل الايقونات والاشكال… بشكل منظم ومتساوي».
   - A lesson becomes a player: one section of its teach per screen, a progress bar, «كمّل» and «رجوع» at the bottom, then the example,
     «الخلاصة» (deep), «تمرّن» (the drills), the auto-checked exercise, «جرّب»/«دورك» and a finish screen that marks the lesson done.
     Nothing is re-rendered: the article app.js drew is cut into steps, so every button in it (copy, run, sound, answers) works as before.
     «الدرس كله» (☰) shows the old one-page lesson, and the choice is remembered (lpFull). The review modes («شرح مختصر»، «وضع المراجعة»)
     are one-page modes, so they show the page too.
   - The map: a header with the course's face and today's strip (streak, goal, lessons done, continue); a language unit is a path
     of round nodes, a coding unit a grid of equal lesson tiles (done, the next one, the rest).
   - Each course has a face (LP_COURSE): its colour (--a-<tab> in css), a family pattern, and an icon or a monogram, the same on
     its home card, its map header, its lesson player and the bar.
   - Points (XP): +5 the first time a step is reached, +10 a right answer the first time, +30 a finished lesson.
     A day with points keeps the streak going. Everything is in store (localStorage), like the rest of the progress. */
const LP_GOAL = 50;
const LP_KIND = {
  intro: ['ابدأ', 'M4 22V4a1 1 0 0 1 1-1h11l-2 4 2 4H5'],
  de: ['اسمع', 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z'],
  words: ['كلمات جديدة', 'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z'],
  rule: ['القاعدة', 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z'],
  hear: ['اسمع وجاوب', 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z'],
  read: ['اقرا وجاوب', 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8'],
  dictate: ['اسمع واكتب', 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'],
  speak: ['قول بصوتك', 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3'],
  yt: ['فيديو', 'M5 3l14 9-14 9z'],
  info: ['اعرف', 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01'],
  code: ['بالكود', 'M16 18l6-6-6-6M8 6l-6 6 6 6'],
  view: ['شوف النتيجة', 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  table: ['جدول', 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18'],
  example: ['المثال', 'M4 17l6-6-6-6M12 19h8'],
  sum: ['الخلاصة', 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
  practice: ['تمرّن', 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  check: ['بيتصحح لوحده', 'M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z'],
  try: ['دورك', 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0'],
  done: ['خلّصت', 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3']
};
const lpSvg = (d, s = 22) => '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const lpIcon = (k, s = 22) => lpSvg(LP_KIND[k][1], s);

/* ---------- each course's face ----------
   family → the pattern behind its colour (css [data-fam]); icon → a drawn sign, or a monogram for a programming language */
const LP_IC = {
  terminal: 'M4 17l6-6-6-6M12 19h8',
  flag: LP_KIND.intro[1],
  window: 'M3 4h18v16H3zM3 9h18M7 6.5h.01M10 6.5h.01',
  keys: 'M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8',
  code: LP_KIND.code[1],
  wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  hash: 'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM20 17v5H6.5A2.5 2.5 0 0 1 4 19.5',
  pen: LP_KIND.dictate[1],
  chat: LP_KIND.de[1],
  layout: 'M3 3h18v18H3zM3 9h18M9 21V9',
  plug: 'M12 22v-5M9 8V2M15 8V2M18 8v4a6 6 0 0 1-12 0V8z',
  phone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  db: 'M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6',
  chart: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  graph: 'M5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v4M5 17v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2',
  layers: 'M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  spark: 'M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2zM19 3v4M21 5h-4',
  badge: LP_KIND.check[1],
  trophy: LP_KIND.done[1],
  cloud: 'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z',
  server: 'M4 3h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM4 13h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1zM7 7h.01M7 17h.01',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h6M18 9v6a4 4 0 0 1-4 4H8',
  box: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  cycle: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  pulse: 'M22 12h-4l-3 9L9 3l-3 9H2',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4',
  branch: 'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9',
  folder: 'M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  brief: 'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M3 13h18',
  mic: LP_KIND.speak[1]
};
// tab: [family, icon name or ':monogram']
const LP_COURSE = {
  start: ['term', 'flag'], bash: ['term', 'terminal'], ps: ['term', ':PS'], cmd: ['term', ':C:\\'], zsh: ['term', ':%'], wsl: ['term', 'window'],
  tools: ['term', 'wrench'], os: ['term', 'keys'], vscode: ['term', 'code'], sshc: ['term', 'key'],
  files: ['ref', 'file'], symbols: ['ref', 'hash'], glossary: ['ref', 'book'],
  english: ['talk', 'pen'], speak: ['talk', 'mic'], career: ['talk', 'brief'], interview: ['talk', 'chat'], dea1: ['lang', ':DE'],
  css: ['web', 'layout'], web: ['web', 'window'], js: ['web', ':JS'], ts: ['web', ':TS'], react: ['web', ':⚛'], next: ['web', ':N'], vue: ['web', ':V'], angular: ['web', ':A'],
  api: ['code', 'plug'], node: ['code', 'leaf'], python: ['code', ':Py'], pyapi: ['code', ':Py'], php: ['code', ':php'], go: ['code', ':Go'], cpp: ['code', ':C++'],
  dotnet: ['code', ':C#'], spring: ['code', ':Jv'], kotlin: ['mobile', ':Kt'], swift: ['mobile', ':Sw'], flutter: ['mobile', ':Fl'], rn: ['mobile', ':RN'], apps: ['mobile', 'phone'], re: ['mobile', 'search'],
  data: ['data', 'db'], pg: ['data', 'db'], mongo: ['data', 'leaf'], pydata: ['data', 'chart'], dsa: ['data', 'graph'],
  sweng: ['eng', 'layers'], apis: ['eng', 'plug'], arch: ['eng', 'route'], ai: ['eng', 'spark'], quality: ['eng', 'badge'], projects: ['eng', 'trophy'],
  git: ['ops', 'branch'], vps: ['ops', 'server'], nginx: ['ops', 'globe'], docker: ['ops', 'box'], gha: ['ops', 'cycle'], cloud: ['ops', 'cloud'],
  diag: ['ops', 'pulse'], sec: ['ops', 'shield'], net: ['ops', 'globe'], real: ['ops', 'folder']
};
const lpAr = s => /[؀-ۿ]/.test(s);   // a lesson named in Arabic is not set in the code font
const lpFam = k => (LP_COURSE[k] || ['code'])[0];
/* the course's sign at a size: a drawn icon, or its monogram in the code font (JS, Py, C#…) */
function lpMark(k, s = 26){
  const ic = (LP_COURSE[k] || ['', 'code'])[1];
  return ic[0] === ':' ? '<span class="lp-mono" style="--s:'+s+'px" dir="ltr">'+esc(ic.slice(1))+'</span>' : lpSvg(LP_IC[ic] || LP_IC.code, s);
}
/* what the home card says about the course: its line of code and its family's heading */
function lpCard(k){
  const b = typeof document !== 'undefined' && document.querySelector('.sw[data-s="'+k+'"]');
  if (!b) return {snip: '', fam: '', about: ''};
  const sec = b.closest('.sw-sec'), road = b.closest('.road');
  const fam = sec ? sec.querySelector('.sw-h').textContent : road ? road.querySelector('.road-h').textContent.replace(/^[^:]*:\s*/, '') : '';
  const bot = b.querySelector('.bot');
  return {snip: (b.dataset.snip || (b.querySelector('.top span') || {}).textContent || '').trim(), fam, about: bot ? bot.textContent.replace(/^مرجع/, '').trim() : ''};
}

/* ---------- points and streak ---------- */
const lpNum = k => +(store.get(k) || 0);
function lpStreak(){
  let s; try { s = JSON.parse(store.get('lp:streak')) || {}; } catch (e){ s = {}; }
  // a streak whose last day is before yesterday is over: it shows 0 until the next point
  return s.last === day() || s.last === day(-1) ? s : {last: s.last, n: 0};
}
function lpXP(n, at){
  if (!n) return;
  store.set('lp:xp', String(lpNum('lp:xp') + n));
  store.set('lp:xpd:'+day(), String(lpNum('lp:xpd:'+day()) + n));
  const s = lpStreak();
  if (s.last !== day()) store.set('lp:streak', JSON.stringify({last: day(), n: (s.last === day(-1) ? s.n : 0) + 1}));
  const chip = document.querySelector('.lp-xp b');
  if (chip){
    chip.textContent = AR(lpNum('lp:xpd:'+day()));
    const fx = document.createElement('span');
    fx.className = 'lp-fx'; fx.textContent = '+'+AR(n);
    (at && at.isConnected ? at : chip.parentElement).appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
  }
}
/* the right answer the first time it is given: points (lang.js marks it in the page and in store first) */
function lpAnswer(k, at){ if (!k || store.get('lp:got:'+k) === '1') return; store.set('lp:got:'+k, '1'); lpXP(10, at); }

/* ---------- the player ---------- */
const lpOn = () => store.get('lpFull') !== '1' && !document.body.classList.contains('quiz') && !document.body.classList.contains('brief');
let LP = null;   // {art, key, steps: [{kind, title, el}], at}
function lpKind(el){
  const has = s => el.querySelector(s);
  if (has('.de-words')) return 'words';
  if (has('.de-dict')) return 'dictate';
  if (has('.de-speak')) return 'speak';
  if (has('.de-read')) return 'read';
  if (has('.de-hear')) return 'hear';
  if (has('.de-yt')) return 'yt';
  if (has('.de-say')) return has('.tbl') ? 'rule' : 'de';
  if (has('.tbl')) return isLang(shell) ? 'rule' : 'table';
  if (has('.live, .show')) return 'view';
  if (has('.term, pre')) return 'code';
  return 'info';
}
function lpBuild(){
  const art = $('#list .reader article.cmd');
  if (!art || art.querySelector('.lp')) return;
  const lang = isLang(shell), c = art.dataset.c, key = shell+':'+c, cat = catOf(c), idx = cat.items.findIndex(x => x[0] === c);
  const kids = [...art.children], pick = s => kids.filter(n => n.matches(s));
  const steps = [], mk = (kind, title, nodes) => {
    const el = document.createElement('section');
    el.className = 'lp-step lp-'+kind;
    nodes.forEach(n => el.appendChild(n));
    steps.push({kind, title, el});
    return el;
  };
  // 1. the start: the lesson's name, what it trains, what you need first, the summary, and the steps ahead
  const head = art.querySelector(':scope > .cmd-h');
  if (head && !head.querySelector('.lnum')) head.insertAdjacentHTML('afterbegin', '<span class="lnum">الدرس '+AR(idx + 1)+' من '+AR(cat.items.length)+'</span>');
  const teach = art.querySelector(':scope > details.teach');
  const intro = mk('intro', '', [...pick('.cmd-h, .skills, .pre, .nm, .desc')]);
  // 2. the teach, one ## section a step (the text before the first ## joins the first step)
  const parts = [];
  if (teach) [...teach.children].forEach(n => {
    if (n.tagName === 'SUMMARY') return;
    if (n.tagName === 'H4' || !parts.length) parts.push({h: n.tagName === 'H4' ? n : null, nodes: []});
    if (n.tagName !== 'H4') parts[parts.length-1].nodes.push(n);
  });
  parts.forEach(p => {
    const box = document.createElement('div');
    p.nodes.forEach(n => box.appendChild(n));
    if (!box.childNodes.length) return;
    const kind = lpKind(box);
    mk(kind, p.h ? p.h.textContent : LP_KIND[kind][0], [...box.childNodes]);
  });
  // 3. the lesson's example, what each line does, and how it differs on a Mac
  const ex = pick('.term, .live, .show, .bd, .osnote');
  if (ex.length) mk('example', ex.some(n => n.matches('.bd')) ? 'المثال وفكّه سطر سطر' : 'المثال', ex);
  // 4. what to remember, the drills, the auto-checked exercise, your task and its solution
  pick('.deep, .use').length && mk('sum', 'الخلاصة والغلطات الشائعة', pick('.deep, .use'));
  pick('.practice').length && mk('practice', 'تمرّن', pick('.practice'));
  pick('.chk').length && mk('check', 'تمرين بيتصحح لوحده', pick('.chk'));
  const tryBox = art.querySelector(':scope > .try');
  if (tryBox) mk('try', lang ? 'دورك' : shell === 'glossary' ? 'الشرح الكامل' : 'جرّب بإيدك', [tryBox, ...pick('.trysol')]);
  // the steps ahead, as a list on the first screen
  if (steps.length > 1) intro.insertAdjacentHTML('beforeend', '<div class="lp-plan"><h4>في الدرس ده</h4><ol>'+steps.slice(1).map(s =>
    '<li class="lpk-'+s.kind+'"><span class="lp-pi">'+lpIcon(s.kind, 16)+'</span>'+esc(s.title)+'</li>').join('')+'</ol></div>');
  // 5. the finish: the lesson is marked done when you get here; the references, your note and «قولّنا» stay at the bottom
  const seq = lessonSeq(), at = seq.findIndex(x => x[1][0] === c), next = seq[at+1];
  const nameAttr = lang ? ' lang="de" dir="ltr"' : ' dir="ltr"';
  const fin = mk('done', 'خلّصت الدرس', []);
  fin.innerHTML = '<div class="lp-win"><div class="lp-cup">'+lpIcon('done', 56)+'</div><h3>عاش! خلّصت الدرس</h3>'+
    '<p class="lp-wde"'+nameAttr+'>'+esc(c)+'</p><div class="lp-wstats"></div>'+
    (next ? '<button type="button" class="lp-go" data-open="'+esc(next[1][0])+'">'+(next[0] !== cat ? (lang ? 'الوحدة الجاية' : 'القسم الجاي') : 'الدرس الجاي')+': <span'+nameAttr+'>'+esc(next[1][0])+'</span></button>' : '')+
    '<button type="button" class="lp-go lp-sec" data-map="1">'+(lang ? 'ارجع لخريطة الوحدة' : 'ارجع لخريطة الكورس')+'</button></div>';
  const more = document.createElement('details');
  more.className = 'lp-more';
  more.innerHTML = '<summary>المراجع وملاحظتك</summary>';
  pick('.notes, .refs, .report').forEach(n => more.appendChild(n));
  fin.appendChild(more);
  // what is left (the hidden «اكشف» button, empty boxes) stays in the article, out of sight
  const lp = document.createElement('div');
  lp.className = 'lp';
  lp.dataset.fam = lpFam(shell);
  lp.innerHTML = '<div class="lp-top"><button type="button" class="lp-x" data-map="1" aria-label="ارجع للخريطة" title="ارجع للخريطة">'+lpSvg('M18 6L6 18M6 6l12 12', 20)+'</button>'+
    '<div class="lp-bar" role="progressbar" aria-label="التقدّم في الدرس" aria-valuemin="0" aria-valuemax="'+steps.length+'"><i></i></div>'+
    '<span class="lp-n"></span><span class="lp-xp" title="نقط النهارده"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>'+AR(lpNum('lp:xpd:'+day()))+'</b></span>'+
    '<button type="button" class="lp-full" aria-label="الدرس كله في صفحة واحدة" title="الدرس كله في صفحة واحدة">'+lpSvg('M4 6h16M4 12h16M4 18h16', 20)+'</button></div>'+
    // on a wide screen the steps are listed beside the lesson: where you are, what you passed, and a click jumps there
    '<nav class="lp-side" aria-label="خطوات الدرس"><div class="lp-side-c"><span class="lp-side-ic">'+lpMark(shell, 18)+'</span><span>'+esc(tabName(shell))+'</span></div>'+
    '<p class="lp-side-h"'+nameAttr+'>'+esc(c)+'</p><ol>'+steps.map((s, i) =>
      '<li class="lpk-'+s.kind+'"><button type="button" data-step="'+i+'"><span class="lp-pi">'+lpIcon(s.kind, 15)+'</span><span>'+esc(s.kind === 'intro' ? 'البداية' : s.title)+'</span></button></li>').join('')+'</ol></nav>'+
    '<div class="lp-body"></div>'+
    '<div class="lp-foot"><button type="button" class="lp-back">'+lpSvg('M9 18l6-6-6-6', 20)+'<span>رجوع</span></button><button type="button" class="lp-next"><span>كمّل</span>'+lpSvg('M15 18l-6-6 6-6', 20)+'</button></div>';
  steps.forEach(s => {
    if (s.kind !== 'intro' && s.kind !== 'done') s.el.insertAdjacentHTML('afterbegin', '<div class="lp-sh"><span class="lp-k">'+lpIcon(s.kind)+'</span><div><small>'+(s.kind === 'try' && !lang ? 'جرّب' : LP_KIND[s.kind][0])+'</small><h3>'+esc(s.title)+'</h3></div></div>');
    s.el.hidden = true;
    lp.querySelector('.lp-body').appendChild(s.el);
  });
  if (!lang) intro.insertAdjacentHTML('afterbegin', '<span class="lp-emb">'+lpMark(shell, 30)+'</span>');
  art.prepend(lp);
  art.classList.toggle('lp-arn', !lang && lpAr(c));
  // a language unit keeps its own colour; a coding course wears its own colour everywhere
  art.style.setProperty('--u', lang ? 'var(--u'+(DATA[shell].indexOf(cat) % 12)+')' : 'var(--cc)');
  if (!lang) art.style.setProperty('--ut', 'var(--cct)');
  document.body.classList.add('lp-on');
  lpBarH();
  LP = {art, key, steps, at: 0, cat, idx};
  const saved = +(store.get('lp:at:'+key) || 0);
  lpGo(saved > 0 && saved < steps.length - 1 ? saved : 0, true);
}
function lpGo(i, quiet){
  if (!LP) return;
  const {steps, key} = LP, n = steps.length;
  i = Math.max(0, Math.min(n - 1, i));
  steps.forEach((s, j) => { s.el.hidden = j !== i; });
  LP.at = i;
  const lp = LP.art.querySelector('.lp'), s = steps[i];
  lp.dataset.kind = s.kind;
  const max = Math.max(i, lpNum('lp:max:'+key));
  lp.querySelectorAll('.lp-side li').forEach((li, j) => { li.classList.toggle('on', j === i); li.classList.toggle('seen', j <= max); });
  const on = lp.querySelector('.lp-side li.on'), side = lp.querySelector('.lp-side');
  if (on && side.scrollHeight > side.clientHeight) side.scrollTop = on.offsetTop - side.clientHeight / 2;
  lp.querySelector('.lp-bar i').style.width = (n > 1 ? i / (n - 1) * 100 : 100)+'%';
  lp.querySelector('.lp-bar').setAttribute('aria-valuenow', i + 1);
  lp.querySelector('.lp-n').textContent = AR(i + 1)+' من '+AR(n);
  lp.querySelector('.lp-back').hidden = i === 0;
  const nx = lp.querySelector('.lp-next');
  nx.hidden = s.kind === 'done';
  nx.querySelector('span').textContent = i === 0 ? 'ابدأ الدرس' : i === n - 2 ? 'خلّص الدرس' : 'كمّل';
  if (s.kind !== 'done') store.set('lp:at:'+key, String(i));
  // points the first time a step is reached
  if (i > lpNum('lp:max:'+key)){ store.set('lp:max:'+key, String(i)); lpXP(5); }
  if (s.kind === 'done') lpFinish();
  if (!quiet){
    lp.scrollIntoView({block: 'start', inline: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    s.el.classList.remove('lp-in'); void s.el.offsetWidth; s.el.classList.add('lp-in');
  }
}
function lpFinish(){
  const {art, key, steps} = LP, cb = art.querySelector('input[type=checkbox][data-k]');
  const first = store.get('lp:fin:'+key) !== '1';
  if (cb && !cb.checked){ cb.checked = true; cb.dispatchEvent(new Event('change', {bubbles: true})); }
  if (first){ store.set('lp:fin:'+key, '1'); lpXP(30); }
  store.set('lp:at:'+key, '0');
  const words = art.querySelectorAll('.de-wi').length, st = lpStreak();
  art.querySelector('.lp-wstats').innerHTML =
    '<div><b>'+AR(lpNum('lp:xpd:'+day()))+'</b><span>نقطة النهارده</span></div>'+
    '<div><b>'+AR(st.n || 1)+'</b><span>'+(st.n > 1 ? 'يوم ورا بعض' : 'يوم')+'</span></div>'+
    '<div><b>'+AR(words || steps.length - 2)+'</b><span>'+(words ? 'كلمة جديدة' : 'خطوة')+'</span></div>';
  if (first && !matchMedia('(prefers-reduced-motion: reduce)').matches) lpConfetti(art.querySelector('.lp-win'));
}
function lpConfetti(box){
  const colors = ['#f2b705', '#c8102e', '#22a06b', '#2f80ed', '#8b5cf6', '#f2994a'];
  for (let i = 0; i < 36; i++){
    const p = document.createElement('i');
    p.className = 'lp-cf';
    p.style.cssText = 'left:'+(Math.random() * 100)+'%;background:'+colors[i % colors.length]+';animation-delay:'+(Math.random() * .4)+'s;--dx:'+(Math.random() * 120 - 60)+'px;--r:'+(Math.random() * 720 - 360)+'deg';
    box.appendChild(p);
    setTimeout(() => p.remove(), 2200);
  }
}
function lpFullToggle(full){
  store.set('lpFull', full ? '1' : '0');
  if (!full){
    // back to steps: the one-page review modes step aside
    ['quiz', 'brief'].forEach(m => { document.body.classList.remove(m); store.set(m, '0'); const b = $('#'+m+'Btn'); if (b) b.setAttribute('aria-pressed', 'false'); });
  }
  LP = null;
  document.body.classList.remove('lp-on');
  render();
  $('#list').scrollIntoView({block: 'start', inline: 'nearest'});
}

/* ---------- the map ---------- */
const lpDone = c => store.get('done:'+shell+':'+c) === '1';
const lpNext = () => lessonSeq().find(x => !lpDone(x[1][0]));
function lpUnitBar(cat, u){
  const done = cat.items.filter(it => lpDone(it[0])).length;
  return '<div class="lpu" style="--u:'+u+'"><div class="lpu-bar"><i style="width:'+(done / cat.items.length * 100)+'%"></i></div><span class="lpu-n">'+AR(done)+' من '+AR(cat.items.length)+'</span></div>';
}
/* a language unit: a winding path of round nodes */
function lpPath(cat, items){
  const ci = cat.i != null ? cat.i : DATA[shell].indexOf(cat), next = lpNext(), u = 'var(--u'+(ci % 12)+')';
  return lpUnitBar(cat, u)+
    '<ol class="lpath" style="--u:'+u+'">'+items.map(it => {
      const [c, t] = it, n = cat.items.indexOf(it) + 1, d = lpDone(c), now = next && next[1] === it;
      const exam = /^(Prüfung|Modelltest)/.test(c), at = +(store.get('lp:at:'+shell+':'+c) || 0);
      return '<li class="lpn'+(d ? ' is-done' : '')+(now ? ' is-now' : '')+(exam ? ' is-exam' : '')+'">'+
        '<button type="button" class="lpn-b" data-open="'+esc(c)+'" aria-label="الدرس '+AR(n)+': '+esc(c)+(d ? ' (خلّصته)' : now ? ' (الدرس الجاي)' : '')+'">'+
        (d ? '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : exam ? lpIcon('done', 28) : '<b>'+AR(n)+'</b>')+'</button>'+
        (now ? '<span class="lpn-now">'+(at ? 'كمّل من مكانك' : 'ابدأ هنا')+'</span>' : '')+
        '<span class="lpn-t"><span class="lpn-de" lang="de" dir="ltr">'+esc(c)+'</span><span class="lpn-ar">'+esc(t || '')+'</span></span></li>';
    }).join('')+'</ol>';
}
/* a coding unit: equal tiles, each a numbered node, the lesson's name and title, and what you learn in it */
function lpTiles(cat, items){
  const next = lpNext();
  return lpUnitBar(cat, 'var(--cc)')+
    '<ol class="lpt-grid">'+items.map(it => {
      const [c, t, d0] = it, n = cat.items.indexOf(it) + 1, d = lpDone(c), now = next && next[1] === it;
      const learn = (CARD[shell+'|'+c] || {}).learn || sumOf(d0), at = +(store.get('lp:at:'+shell+':'+c) || 0);
      return '<li class="lpt'+(d ? ' is-done' : '')+(now ? ' is-now' : '')+'"><button type="button" class="lpt-b" data-open="'+esc(c)+'" aria-label="الدرس '+AR(n)+': '+esc(c)+(d ? ' (خلّصته)' : now ? ' (الدرس الجاي)' : '')+'">'+
        '<span class="lpt-n">'+(d ? '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : AR(n))+'</span>'+
        '<span class="lpt-t"><span class="lpt-c'+(lpAr(c) ? ' ar" dir="rtl"' : '" dir="ltr"')+'>'+esc(c)+'</span>'+(t ? '<span class="lpt-ti">'+esc(t)+'</span>' : '')+
        (learn ? '<span class="lpt-l">'+fmt(learn)+'</span>' : '')+'</span>'+
        (now ? '<span class="lpt-now">'+(at ? 'كمّل من مكانك' : 'ابدأ هنا')+'</span>' : '')+'</button></li>';
    }).join('')+'</ol>';
}
/* today's strip: streak, today's goal, lessons done in this course, and the next lesson */
function lpStats(){
  const today = lpNum('lp:xpd:'+day()), st = lpStreak(), pct = Math.min(100, today / LP_GOAL * 100);
  let total = 0, done = 0;
  DATA[shell].forEach(c => c.items.forEach(it => { total++; if (lpDone(it[0])) done++; }));
  const next = lpNext(), lang = isLang(shell);
  return '<div class="lps">'+
    '<div class="lps-c lps-fire'+(st.n ? ' on' : '')+'"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><b>'+AR(st.n || 0)+'</b><span>'+(st.n === 1 ? 'يوم' : 'أيام ورا بعض')+'</span></div>'+
    '<div class="lps-c lps-goal" style="--p:'+pct+'%"><span class="lps-ring"><b>'+AR(today)+'</b></span><span>من '+AR(LP_GOAL)+' نقطة النهارده</span></div>'+
    '<div class="lps-c"><b>'+AR(done)+'<small>/'+AR(total)+'</small></b><span>درس خلّصته</span></div>'+
    (next ? '<button type="button" class="lps-go" data-open="'+esc(next[1][0])+'"><small>'+(done ? 'كمّل' : 'ابدأ')+'</small><b'+(lang ? ' lang="de" dir="ltr"' : lpAr(next[1][0]) ? ' class="ar"' : ' dir="ltr"')+'>'+esc(next[1][0])+'</b></button>' : '')+
  '</div>';
}
/* the course's header on its map: its sign, family, name, line of code, and how far you got */
function lpHead(){
  let total = 0, done = 0;
  DATA[shell].forEach(c => c.items.forEach(it => { total++; if (lpDone(it[0])) done++; }));
  const card = lpCard(shell), pct = total ? Math.round(done / total * 100) : 0;
  return '<div class="ch" data-fam="'+lpFam(shell)+'"><span class="ch-art" aria-hidden="true">'+lpMark(shell, 150)+'</span>'+
    (LP_ART[shell] ? '<span class="ch-draw" aria-hidden="true"><svg viewBox="0 0 240 150" style="direction:ltr">'+LP_ART[shell]+'</svg></span>' : '<span class="ch-ic">'+lpMark(shell, 34)+'</span>')+
    '<div class="ch-t">'+(card.fam ? '<small>'+esc(card.fam)+'</small>' : '')+'<h2>'+esc(tabName(shell))+'</h2>'+
    (card.snip ? '<code class="ch-snip" dir="ltr">'+esc(card.snip)+'</code>' : '')+(card.about ? '<p>'+esc(card.about)+'</p>' : '')+'</div>'+
    '<div class="ch-p" style="--p:'+pct+'%"><span class="ch-ring"><b>'+AR(pct)+'٪</b></span><span>'+AR(done)+' من '+AR(total)+' درس</span></div></div>';
}

/* the coloured drawing on a path card of the home page: the thing the course is about (a terminal, a page layout, a branch,
   the Brandenburg Gate with a flag…). viewBox 240×150; currentColor is the course colour */
const LP_ART = {
 "start": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"52\" y=\"32\" width=\"136\" height=\"98\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"52\" y=\"26\" width=\"136\" height=\"98\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M52 40a14 14 0 0 1 14-14h108a14 14 0 0 1 14 14v10H52z\" fill=\"#334155\"/><circle cx=\"67\" cy=\"38\" r=\"4\" fill=\"#f87171\"/><circle cx=\"80\" cy=\"38\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"93\" cy=\"38\" r=\"4\" fill=\"#34d399\"/><path d=\"M70 68l15 11-15 11\" fill=\"none\" stroke=\"#4ade80\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"94\" y=\"86\" width=\"28\" height=\"6\" rx=\"3\" fill=\"#e2e8f0\"/><rect x=\"70\" y=\"104\" width=\"62\" height=\"5\" rx=\"2.5\" fill=\"#475569\"/><path transform=\"translate(204 30) scale(1.1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(34 112) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#4ade80\"/>",
 "css": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><rect x=\"52\" y=\"56\" width=\"52\" height=\"62\" rx=\"9\" fill=\"#ec4899\"/><rect x=\"112\" y=\"56\" width=\"76\" height=\"26\" rx=\"9\" fill=\"#8b5cf6\"/><rect x=\"112\" y=\"90\" width=\"34\" height=\"28\" rx=\"9\" fill=\"#f59e0b\"/><rect x=\"154\" y=\"90\" width=\"34\" height=\"28\" rx=\"9\" fill=\"#14b8a6\"/><path transform=\"translate(214 26) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#ec4899\"/><path transform=\"translate(26 60) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "js": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#a16207\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#facc15\"/><text x=\"156\" y=\"106\" text-anchor=\"end\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#1f2937\">JS</text><text x=\"44\" y=\"96\" text-anchor=\"middle\" font-size=\"62\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">{</text><text x=\"196\" y=\"96\" text-anchor=\"middle\" font-size=\"62\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">}</text><path transform=\"translate(206 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(32 30) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#facc15\"/>",
 "git": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M46 106h148\" fill=\"none\" stroke=\"#475569\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M84 106c26 0 20-58 48-58h10c28 0 22 58 48 58\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"9\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"106\" r=\"14\" fill=\"#475569\"/><circle cx=\"46\" cy=\"106\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"84\" cy=\"106\" r=\"14\" fill=\"#475569\"/><circle cx=\"84\" cy=\"106\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"137\" cy=\"48\" r=\"14\" fill=\"#f97316\"/><circle cx=\"137\" cy=\"48\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"190\" cy=\"106\" r=\"14\" fill=\"#16a34a\"/><circle cx=\"190\" cy=\"106\" r=\"5.5\" fill=\"#fff\"/><rect x=\"150\" y=\"18\" width=\"62\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"181\" y=\"35\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ea580c\">feature</text><path transform=\"translate(30 44) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "react": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><circle cx=\"120\" cy=\"82\" r=\"54\" fill=\"#020617\" opacity=\".2\"/><circle cx=\"120\" cy=\"76\" r=\"54\" fill=\"#0f172a\"/><g fill=\"none\" stroke=\"#22d3ee\" stroke-width=\"5\"><ellipse cx=\"120\" cy=\"76\" rx=\"44\" ry=\"17\"/><ellipse cx=\"120\" cy=\"76\" rx=\"44\" ry=\"17\" transform=\"rotate(60 120 76)\"/><ellipse cx=\"120\" cy=\"76\" rx=\"44\" ry=\"17\" transform=\"rotate(120 120 76)\"/></g><circle cx=\"120\" cy=\"76\" r=\"8\" fill=\"#22d3ee\"/><path transform=\"translate(202 34) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#22d3ee\"/><path transform=\"translate(34 112) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "api": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"128\" y=\"32\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"128\" y=\"28\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"143\" cy=\"42\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"156\" y=\"39\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"128\" y=\"66\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"128\" y=\"62\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"143\" cy=\"76\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"156\" y=\"73\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"128\" y=\"100\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"128\" y=\"96\" width=\"74\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"143\" cy=\"110\" r=\"4.5\" fill=\"#fbbf24\"/><rect x=\"156\" y=\"107\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"34\" y=\"30\" width=\"62\" height=\"32\" rx=\"11\" fill=\"#fff\"/><text x=\"65\" y=\"52\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ea580c\">GET</text><path d=\"M38 82h68m-13-10 13 10-13 10\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M106 112H38m13-10-13 10 13 10\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
 "dea1": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"56\" y=\"118\" width=\"116\" height=\"9\" rx=\"3\" fill=\"#b8975a\"/><rect x=\"63\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"81.4\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"99.8\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"118.19999999999999\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"136.6\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"155\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"54\" y=\"56\" width=\"120\" height=\"15\" rx=\"3\" fill=\"#ecd9a8\"/><rect x=\"58\" y=\"50\" width=\"112\" height=\"7\" rx=\"2\" fill=\"#b8975a\"/><rect x=\"86\" y=\"38\" width=\"56\" height=\"13\" rx=\"2\" fill=\"#ecd9a8\"/><path d=\"M103 38l11-15 11 15z\" fill=\"#b8975a\"/><path d=\"M192 44v82\" stroke=\"#475569\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M194 44h36v10h-36z\" fill=\"#111827\"/><path d=\"M194 54h36v10h-36z\" fill=\"#dd0000\"/><path d=\"M194 64h36v10h-36z\" fill=\"#ffce00\"/><path d=\"M40 46l-5 14 18-14z\" fill=\"#fff\"/><rect x=\"14\" y=\"14\" width=\"80\" height=\"34\" rx=\"13\" fill=\"#fff\"/><text x=\"54\" y=\"37\" text-anchor=\"middle\" font-size=\"17\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#4338ca\">Hallo!</text>"
};
/* ---------- the home page: every card the same shape, with its course's sign; today's strip on top ---------- */
function lpHomeDeck(){
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.sw[data-s]').forEach(b => {
    const k = b.dataset.s;
    if (b.querySelector('.sw-ic')) return;
    b.dataset.fam = lpFam(k);
    b.style.setProperty('--cc0', 'var(--a-'+k+', #475569)');
    const top = b.querySelector('.top'), sp = top && top.querySelector('span');
    if (sp) b.dataset.snip = sp.textContent.trim();
    if (top) top.insertAdjacentHTML('afterbegin', '<span class="sw-ic">'+lpMark(k, 24)+'</span>');
    if (top && LP_ART[k] && b.closest('.road')) top.insertAdjacentHTML('afterbegin', '<span class="sw-art" aria-hidden="true"><svg viewBox="0 0 240 150" style="direction:ltr">'+LP_ART[k]+'</svg></span>');
    const bot = b.querySelector('.bot'); if (bot && !b.title) b.title = bot.textContent.replace(/^مرجع/, '').trim();
  });
}
function lpHomeStats(){
  const box = document.querySelector('.hero .hs');
  const today = lpNum('lp:xpd:'+day()), st = lpStreak(), pct = Math.min(100, today / LP_GOAL * 100);
  const html = '<div class="hs-c lps-fire'+(st.n ? ' on' : '')+'"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><b>'+AR(st.n || 0)+'</b><span>'+(st.n === 1 ? 'يوم مذاكرة' : 'أيام ورا بعض')+'</span></div>'+
    '<div class="hs-c lps-goal" style="--p:'+pct+'%"><span class="lps-ring"><b>'+AR(today)+'</b></span><span>من '+AR(LP_GOAL)+' نقطة النهارده</span></div>'+
    '<div class="hs-c"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>'+AR(lpNum('lp:xp'))+'</b><span>نقطة كلها</span></div>';
  if (box) box.innerHTML = html;
  else { const lead = document.querySelector('.hero p.lead'); if (lead) lead.insertAdjacentHTML('afterend', '<div class="hs" aria-label="مذاكرتك">'+html+'</div>'); }
}
/* the bar's tool buttons, each with its own sign at the same size */
const LP_TOOLS = {prBtn: 'practice', fcBtn: 'check', examBtn: 'done', todoBtn: 'M3 6h18M7 12h10M10 18h4', briefBtn: 'M4 6h16M4 12h10M4 18h7', quizBtn: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z'};
function lpBarDeck(){
  if (typeof document === 'undefined') return;
  Object.entries(LP_TOOLS).forEach(([id, k]) => { const b = document.getElementById(id); if (b && !b.querySelector('svg')) b.insertAdjacentHTML('afterbegin', LP_KIND[k] ? lpIcon(k, 16) : lpSvg(k, 16)); });
  const hb = document.getElementById('homeBtn');
  if (hb && !hb.querySelector('svg')){ hb.textContent = 'كل الكورسات'; hb.insertAdjacentHTML('afterbegin', lpSvg('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', 16)); }
  const prog = document.querySelector('.bar .prog');
  if (prog && !document.getElementById('barIc')) prog.insertAdjacentHTML('afterbegin', '<span class="bar-ic" id="barIc"></span>');
}
function lpFace(){
  // the open course's colour and family, for the bar, the map and the player
  document.body.dataset.fam = lpFam(shell);
  document.body.style.setProperty('--cc0', 'var(--a-'+shell+', #475569)');
  const ic = document.getElementById('barIc');
  if (ic) ic.innerHTML = lpMark(shell, 16);
}

/* ---------- wiring: app.js draws, this file reshapes ---------- */
if (typeof renderReader === 'function'){
  const rr = renderReader, rm = renderMap, mt = mapTable, ss = setShell, gh = goHome;
  renderReader = function(){ LP = null; document.body.classList.remove('lp-on'); rr(); if (lpOn()) lpBuild(); else lpFullBtn(); };
  renderMap = function(q, rawQ){
    LP = null; document.body.classList.remove('lp-on'); rm(q, rawQ);
    const lang = isLang(shell);
    if (!q) $('#list').insertAdjacentHTML('afterbegin', lpHead()+lpStats());
    document.querySelectorAll('#list section.cat').forEach(s => {
      // a language unit keeps its colour wherever it is drawn: the header here, the path, the lesson player
      if (lang) s.style.setProperty('--uc', 'var(--u'+(+s.id.split('-c').pop() % 12)+')');
      // the lessons come first, right under the unit's name; what the unit is about and its goals fold into «عن الوحدة دي»
      const h = s.querySelector(':scope > h3'), about = [...s.querySelectorAll(':scope > .cat-note, :scope > .pre, :scope > .unit-two:not(.uf)')];
      if (h && !h.querySelector('.cat-n')) h.insertAdjacentHTML('afterbegin', '<span class="cat-n">'+AR(+s.id.split('-c').pop() + 1)+'</span>');
      if (!h || !about.length) return;
      const d = document.createElement('details');
      d.className = 'lpu-about';
      d.innerHTML = '<summary>'+(lang ? 'عن الوحدة دي: هتتعلّم إيه وهتقدر تعمل إيه' : 'عن القسم ده: هتتعلّم إيه وهتقدر تعمل إيه')+'</summary>';
      about.forEach(n => d.appendChild(n));
      const path = s.querySelector(':scope > .lpath, :scope > .lpt-grid');
      (path || h).after(d);
    });
  };
  const bm = backToMap;
  backToMap = function(to){
    const c = openCmd; bm(to);
    const b = !to && c && [...document.querySelectorAll('#list .lpn-b, #list .lpt-b')].find(x => x.dataset.open === c);
    if (b) b.scrollIntoView({block: 'center', inline: 'nearest'});
  };
  mapTable = function(cat, items){ return isLang(shell) ? lpPath(cat, items) : lpTiles(cat, items); };
  setShell = function(s, cmd){ ss(s, cmd); lpFace(); };
  goHome = function(){ gh(); lpHomeStats(); };
  lpHomeDeck(); lpBarDeck(); lpHomeStats();
  if (DATA[shell]) lpFace();
}
/* the player's bar sits right under the page's sticky bar, whose height changes with the screen */
function lpBarH(){ const b = document.querySelector('.bar'); document.documentElement.style.setProperty('--barH', (b && b.offsetHeight || 0)+'px'); }
if (typeof window !== 'undefined') addEventListener('resize', () => { if (LP) lpBarH(); });
function lpFullBtn(){
  const art = $('#list .reader article.cmd');
  if (art) art.insertAdjacentHTML('afterbegin', '<button type="button" class="lp-steps-btn">'+lpIcon('intro', 18)+'<span>اعرض الدرس خطوة بخطوة</span></button>');
}
if (typeof document !== 'undefined'){
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.lp-steps-btn')) return lpFullToggle(false);
  if (!LP) return;
  if (t.closest('.lp-next')) return lpGo(LP.at + 1);
  if (t.closest('.lp-back')) return lpGo(LP.at - 1);
  if (t.closest('.lp-full')) return lpFullToggle(true);
  const sb = t.closest('.lp-side [data-step]');
  if (sb) return lpGo(+sb.dataset.step);
  const ho = t.closest('.hq-o');
  if (ho && ho.classList.contains('right')) return lpAnswer(ho.closest('.hq').dataset.k, ho);
  const dg = t.closest('.dict-go');
  if (dg){ const li = dg.closest('.dict'); if (li.classList.contains('ok')) lpAnswer(li.dataset.k, dg); }
});
document.addEventListener('keydown', e => {
  if (!LP || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable], dialog[open]')){
    // Enter in a dictation field checks it in lang.js first; the points follow
    if (e.key === 'Enter' && e.target.matches('.dict input')) setTimeout(() => { const li = e.target.closest('.dict'); if (li.classList.contains('ok')) lpAnswer(li.dataset.k); });
    return;
  }
  // right-to-left: the left arrow goes forward
  if (e.key === 'ArrowLeft'){ e.preventDefault(); lpGo(LP.at + 1); }
  else if (e.key === 'ArrowRight'){ e.preventDefault(); lpGo(LP.at - 1); }
});
}
