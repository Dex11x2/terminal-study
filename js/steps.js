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
  quiz: ['اختر الإجابة الصحيحة', 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
  order: ['رتّب الكلمات', 'M3 6h7M3 12h11M3 18h5M17 8l3-3 3 3M20 5v14'],
  fill: ['أكمل الجمل', 'M4 20h16M6 16l9-9 3 3-9 9H6v-3z'],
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
  english: ['talk', 'pen'], speak: ['talk', 'mic'], career: ['talk', 'brief'], interview: ['talk', 'chat'], dea1: ['lang', ':DE'], ena1: ['lang', ':EN'],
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
  if (has('.de-order') && !has('.tbl')) return 'order';
  if (has('.de-quiz') && !has('.tbl')) return 'quiz';
  if (has('.de-fill') && !has('.tbl')) return 'fill';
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
  // the course's own drawing opens the lesson, as it opens the course
  if (LP_ART[shell]) intro.insertAdjacentHTML('afterbegin', '<span class="lp-art" aria-hidden="true"><svg viewBox="0 0 240 150" style="direction:ltr">'+LP_ART[shell]+'</svg></span>');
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
  // js/look.js takes the exercises out of the line of steps and puts them beside the explanation (steps is changed in place)
  const work = typeof lookSplit === 'function' ? lookSplit(steps, lang) : null;
  // the steps ahead, as a list on the first screen
  if (steps.length > 1) intro.insertAdjacentHTML('beforeend', '<div class="lp-plan"><h4>في الدرس ده</h4><ol>'+steps.slice(1).map(s =>
    '<li class="lpk-'+s.kind+'"><span class="lp-pi">'+lpIcon(s.kind, 16)+'</span>'+esc(s.title)+'</li>').join('')+'</ol></div>');
  // 5. the finish: the lesson is marked done when you get here; the references, your note and «قولّنا» stay at the bottom
  const seq = lessonSeq(), at = seq.findIndex(x => x[1][0] === c), next = seq[at+1];
  const nameAttr = lang ? ' lang="'+langCode()+'" dir="ltr"' : ' dir="ltr"';
  const fin = mk('done', 'خلّصت الدرس', []);
  fin.innerHTML = '<div class="lp-win"><div class="lp-cup">'+lpIcon('done', 56)+'</div><h3>عاش! خلّصت الدرس</h3>'+
    '<p class="lp-wde"'+nameAttr+'>'+esc(c)+'</p><div class="lp-wstats"></div><div class="lp-wunit"></div>'+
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
  if (lang) lpMsa(lp, fin, intro);
  steps.forEach(s => {
    if (s.kind !== 'intro' && s.kind !== 'done') s.el.insertAdjacentHTML('afterbegin', '<div class="lp-sh"><span class="lp-k">'+lpIcon(s.kind)+'</span><div><small>'+(s.kind === 'try' && !lang ? 'جرّب' : lang ? lpMsaS(LP_KIND[s.kind][0]) : LP_KIND[s.kind][0])+'</small><h3>'+esc(s.title)+'</h3></div></div>');
    s.el.hidden = true;
    lp.querySelector('.lp-body').appendChild(s.el);
  });
  if (lang) steps.forEach(st => st.el.querySelectorAll('.de-words').forEach(lpCards));
  if (!lang) intro.insertAdjacentHTML('afterbegin', '<span class="lp-emb">'+lpMark(shell, 30)+'</span>');
  art.prepend(lp);
  art.classList.toggle('lp-arn', !lang && lpAr(c));
  // a language unit keeps its own colour; a coding course wears its own colour everywhere
  art.style.setProperty('--u', lang ? 'var(--u'+(DATA[shell].indexOf(cat) % 12)+')' : 'var(--cc)');
  if (!lang) art.style.setProperty('--ut', 'var(--cct)');
  document.body.classList.add('lp-on');
  lpBarH();
  LP = {art, key, steps, at: 0, cat, idx, work};
  // a place saved past the last step before the finish goes back to that step, never to the finish (which marks the lesson done)
  lpGo(Math.max(0, Math.min(+(store.get('lp:at:'+key) || 0), steps.length - 2)), true);
}
/* Language courses speak simple Modern Standard Arabic (the owner, 21 Dec: «خلينا ماشين ع اللغة العربية الفصحي عموما ف اللغات»);
   the player's own words are shared with the programming courses, which stay Egyptian, so a language lesson swaps them here.
   Only whole strings in the player's frame change, never the lesson's text. */
const LP_MSA = {
  'اسمع': 'استمع', 'اسمع وجاوب': 'استمع وأجب', 'اقرا وجاوب': 'اقرأ وأجب', 'اسمع واكتب': 'استمع واكتب', 'قول بصوتك': 'قلها بصوتك',
  'اعرف': 'تعرّف', 'تمرّن': 'تدرّب', 'تمرين بيتصحح لوحده': 'تمرين يُصحَّح تلقائيًا', 'بيتصحح لوحده': 'يُصحَّح تلقائيًا',
  'الخلاصة والغلطات الشائعة': 'الخلاصة والأخطاء الشائعة', 'في الدرس ده': 'في هذا الدرس', 'خلّصت الدرس': 'أنهيت الدرس',
  'خلّصت': 'أنهيت', 'عاش! خلّصت الدرس': 'أحسنت! أنهيت الدرس', 'الوحدة الجاية': 'الوحدة التالية', 'الدرس الجاي': 'الدرس التالي',
  'ارجع لخريطة الوحدة': 'ارجع إلى خريطة الوحدة', 'المراجع وملاحظتك': 'المراجع وملاحظاتك', 'ارجع للخريطة': 'ارجع إلى الخريطة',
  'نقط النهارده': 'نقاط اليوم', 'نقطة النهارده': 'نقطة اليوم', 'يوم ورا بعض': 'يومًا متتاليًا', 'كمّل': 'تابِع', 'البداية': 'البداية'
};
const lpMsaS = t => LP_MSA[t.trim()] || t;
function lpMsa(...roots){
  const sel = '.lp-top, .lp-foot, .lp-side li, .lp-plan, .lp-win, .lp-more > summary';
  roots.forEach(r => [...(r.matches(sel) ? [r] : []), ...r.querySelectorAll(sel)].forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());){
      const t = n.nodeValue.trim(), c = t.replace(/:$/, '');
      if (LP_MSA[t]) n.nodeValue = n.nodeValue.replace(t, LP_MSA[t]);
      else if (c !== t && LP_MSA[c]) n.nodeValue = n.nodeValue.replace(c, LP_MSA[c]);
    }
    [el, ...el.querySelectorAll('[aria-label], [title]')].forEach(x => ['aria-label', 'title'].forEach(a => { const v = x.getAttribute(a); if (v && LP_MSA[v]) x.setAttribute(a, LP_MSA[v]); }));
  }));
}
/* a word box in the player: one card at a time (big, with its sound), then the game made from the cards.
   «كل الكروت» shows the list as before. The owner (21 Dec): «طول الوقت بدوس نيكست نيكست» and twenty cards in one list. */
function lpCards(box){
  const ul = box.querySelector('.de-wl'), cards = ul ? [...ul.children] : [];
  if (cards.length < 2 || box.querySelector('.wc-nav')) return;
  ul.classList.add('wc-one');
  const game = box.querySelector('.wg-box');
  if (game) game.hidden = true;
  box.insertAdjacentHTML('beforeend', '<div class="wc-nav"><button type="button" class="wc-b wc-prev" aria-label="البطاقة السابقة">'+lpSvg('M9 18l6-6-6-6', 18)+'</button>'+
    '<span class="wc-n" aria-live="polite"></span><button type="button" class="wc-b wc-next">'+lpSvg('M15 18l-6-6 6-6', 18)+'<span>البطاقة التالية</span></button>'+
    '<button type="button" class="wc-all">كل البطاقات</button></div>');
  if (game) box.appendChild(game);
  box.dataset.i = 0;
  lpCard1(box);
}
function lpCard1(box, d = 0){
  const cards = [...box.querySelector('.de-wl').children], n = cards.length;
  let i = Math.max(0, Math.min(n - 1, +box.dataset.i + d));
  box.dataset.i = i;
  cards.forEach((c, j) => c.classList.toggle('wc-cur', j === i));
  box.querySelector('.wc-n').textContent = AR(i + 1)+' من '+AR(n);
  box.querySelector('.wc-prev').disabled = i === 0;
  const last = i === n - 1, next = box.querySelector('.wc-next');
  next.querySelector('span').textContent = last ? 'اختبر نفسك' : 'البطاقة التالية';
  if (d && typeof deSay === 'function'){ const s = cards[i].querySelector('.de-wd .say'); if (s) deSay(s.dataset.de, s.dataset.v, false, null, s.dataset.l || 'de'); }
}
/* Language courses speak simple Modern Standard Arabic (the owner, 21 Dec: «خلينا ماشين ع اللغة العربية الفصحي عموما ف اللغات»);
   the player's own words are shared with the programming courses, which stay Egyptian, so a language lesson swaps them here.
   Only whole strings in the player's frame change, never the lesson's text. */
const LP_MSA = {
  'اسمع': 'استمع', 'اسمع وجاوب': 'استمع وأجب', 'اقرا وجاوب': 'اقرأ وأجب', 'اسمع واكتب': 'استمع واكتب', 'قول بصوتك': 'قلها بصوتك',
  'اعرف': 'تعرّف', 'تمرّن': 'تدرّب', 'تمرين بيتصحح لوحده': 'تمرين يُصحَّح تلقائيًا', 'بيتصحح لوحده': 'يُصحَّح تلقائيًا',
  'الخلاصة والغلطات الشائعة': 'الخلاصة والأخطاء الشائعة', 'في الدرس ده': 'في هذا الدرس', 'خلّصت الدرس': 'أنهيت الدرس',
  'خلّصت': 'أنهيت', 'عاش! خلّصت الدرس': 'أحسنت! أنهيت الدرس', 'الوحدة الجاية': 'الوحدة التالية', 'الدرس الجاي': 'الدرس التالي',
  'ارجع لخريطة الوحدة': 'ارجع إلى خريطة الوحدة', 'المراجع وملاحظتك': 'المراجع وملاحظاتك', 'ارجع للخريطة': 'ارجع إلى الخريطة',
  'نقط النهارده': 'نقاط اليوم', 'كمّل': 'تابِع', 'البداية': 'البداية'
};
const lpMsaS = t => LP_MSA[t.trim()] || t;
function lpMsa(...roots){
  const sel = '.lp-top, .lp-foot, .lp-side li, .lp-plan, .lp-win, .lp-more > summary';
  roots.forEach(r => [...(r.matches(sel) ? [r] : []), ...r.querySelectorAll(sel)].forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());){
      const t = n.nodeValue.trim(), c = t.replace(/:$/, '');
      if (LP_MSA[t]) n.nodeValue = n.nodeValue.replace(t, LP_MSA[t]);
      else if (c !== t && LP_MSA[c]) n.nodeValue = n.nodeValue.replace(c, LP_MSA[c]);
    }
    [el, ...el.querySelectorAll('[aria-label], [title]')].forEach(x => ['aria-label', 'title'].forEach(a => { const v = x.getAttribute(a); if (v && LP_MSA[v]) x.setAttribute(a, LP_MSA[v]); }));
  }));
}
/* a word box in the player: one card at a time (big, with its sound), then the game made from the cards.
   «كل الكروت» shows the list as before. The owner (21 Dec): «طول الوقت بدوس نيكست نيكست» and twenty cards in one list. */
function lpCards(box){
  const ul = box.querySelector('.de-wl'), cards = ul ? [...ul.children] : [];
  if (cards.length < 2 || box.querySelector('.wc-nav')) return;
  ul.classList.add('wc-one');
  const game = box.querySelector('.wg-box');
  if (game) game.hidden = true;
  box.insertAdjacentHTML('beforeend', '<div class="wc-nav"><button type="button" class="wc-b wc-prev" aria-label="البطاقة السابقة">'+lpSvg('M9 18l6-6-6-6', 18)+'</button>'+
    '<span class="wc-n" aria-live="polite"></span><button type="button" class="wc-b wc-next">'+lpSvg('M15 18l-6-6 6-6', 18)+'<span>البطاقة التالية</span></button>'+
    '<button type="button" class="wc-all">كل البطاقات</button></div>');
  if (game) box.appendChild(game);
  box.dataset.i = 0;
  lpCard1(box);
}
function lpCard1(box, d = 0){
  const cards = [...box.querySelector('.de-wl').children], n = cards.length;
  let i = Math.max(0, Math.min(n - 1, +box.dataset.i + d));
  box.dataset.i = i;
  cards.forEach((c, j) => c.classList.toggle('wc-cur', j === i));
  box.querySelector('.wc-n').textContent = AR(i + 1)+' من '+AR(n);
  box.querySelector('.wc-prev').disabled = i === 0;
  const last = i === n - 1, next = box.querySelector('.wc-next');
  next.querySelector('span').textContent = last ? 'اختبر نفسك' : 'البطاقة التالية';
  if (d && typeof deSay === 'function'){ const s = cards[i].querySelector('.de-wd .say'); if (s) deSay(s.dataset.de, s.dataset.v, false, null, s.dataset.l || 'de'); }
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
  nx.querySelector('span').textContent = isLang(shell) ? (i === 0 ? 'ابدأ الدرس' : i === n - 2 ? 'أنهِ الدرس' : 'تابِع') : i === 0 ? 'ابدأ الدرس' : i === n - 2 ? 'خلّص الدرس' : 'كمّل';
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
  if (isLang(shell)) lpMsa(art.querySelector('.lp-win'));   // the numbers are written after the player was put in standard Arabic
  // where this leaves you in the unit
  const cat = catOf(art.dataset.c), dn = cat ? cat.items.filter(x => store.get('done:'+shell+':'+x[0]) === '1').length : 0;
  if (cat) art.querySelector('.lp-wunit').innerHTML = '<span>'+esc(cat.t)+'</span><b>'+AR(dn)+' من '+AR(cat.items.length)+'</b><i><u style="width:'+(dn / cat.items.length * 100)+'%"></u></i>';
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
      const exam = /^(Prüfung|Modelltest|Exam|Mock exam)/.test(c), at = +(store.get('lp:at:'+shell+':'+c) || 0);
      return '<li class="lpn'+(d ? ' is-done' : '')+(now ? ' is-now' : '')+(exam ? ' is-exam' : '')+'">'+
        '<button type="button" class="lpn-b" data-open="'+esc(c)+'" aria-label="الدرس '+AR(n)+': '+esc(c)+(d ? ' (خلّصته)' : now ? ' (الدرس الجاي)' : '')+'">'+
        (d ? '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : exam ? lpIcon('done', 28) : '<b>'+AR(n)+'</b>')+'</button>'+
        (now ? '<span class="lpn-now">'+(at ? (isLang(shell) ? 'تابِع من مكانك' : 'كمّل من مكانك') : 'ابدأ هنا')+'</span>' : '')+
        '<span class="lpn-t"><span class="lpn-de" lang="'+langCode()+'" dir="ltr">'+esc(c)+'</span><span class="lpn-ar">'+esc(t || '')+'</span></span></li>';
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
    '<div class="lps-c lps-fire'+(st.n ? ' on' : '')+'"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><b>'+AR(st.n || 0)+'</b><span>'+(st.n === 1 ? 'يوم' : isLang(shell) ? 'أيام متتالية' : 'أيام ورا بعض')+'</span></div>'+
    '<div class="lps-c lps-goal" style="--p:'+pct+'%"><span class="lps-ring"><b>'+AR(today)+'</b></span><span>من '+AR(LP_GOAL)+(isLang(shell) ? ' نقطة اليوم' : ' نقطة النهارده')+'</span></div>'+
    '<div class="lps-c"><b>'+AR(done)+'<small>/'+AR(total)+'</small></b><span>درس خلّصته</span></div>'+
    (next ? '<button type="button" class="lps-go" data-open="'+esc(next[1][0])+'"><small>'+(done ? 'كمّل' : 'ابدأ')+'</small><b'+(lang ? ' lang="'+langCode()+'" dir="ltr"' : lpAr(next[1][0]) ? ' class="ar"' : ' dir="ltr"')+'>'+esc(next[1][0])+'</b></button>' : '')+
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
 "ena1": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"52\" y=\"30\" width=\"136\" height=\"96\" rx=\"12\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"52\" y=\"24\" width=\"136\" height=\"94\" rx=\"12\" fill=\"#c8102e\"/><path d=\"M62 34h94v24H62zM62 76h94v22H62z\" fill=\"#dbeafe\"/><path d=\"M84 34v24M108 34v24M132 34v24M84 76v22M108 76v22M132 76v22\" stroke=\"#c8102e\" stroke-width=\"4\"/><path d=\"M162 34h26v24h-26zM164 74h18v40h-18z\" fill=\"#dbeafe\"/><path d=\"M52 67h136\" stroke=\"#fde68a\" stroke-width=\"5\"/><circle cx=\"84\" cy=\"120\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"84\" cy=\"120\" r=\"5\" fill=\"#94a3b8\"/><circle cx=\"150\" cy=\"120\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"150\" cy=\"120\" r=\"5\" fill=\"#94a3b8\"/>",
 "dea1": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"56\" y=\"118\" width=\"116\" height=\"9\" rx=\"3\" fill=\"#b8975a\"/><rect x=\"63\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"81.4\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"99.8\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"118.19999999999999\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"136.6\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"155\" y=\"70\" width=\"10\" height=\"48\" rx=\"2\" fill=\"#ecd9a8\"/><rect x=\"54\" y=\"56\" width=\"120\" height=\"15\" rx=\"3\" fill=\"#ecd9a8\"/><rect x=\"58\" y=\"50\" width=\"112\" height=\"7\" rx=\"2\" fill=\"#b8975a\"/><rect x=\"86\" y=\"38\" width=\"56\" height=\"13\" rx=\"2\" fill=\"#ecd9a8\"/><path d=\"M103 38l11-15 11 15z\" fill=\"#b8975a\"/><path d=\"M192 44v82\" stroke=\"#475569\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><path d=\"M194 44h36v10h-36z\" fill=\"#111827\"/><path d=\"M194 54h36v10h-36z\" fill=\"#dd0000\"/><path d=\"M194 64h36v10h-36z\" fill=\"#ffce00\"/><path d=\"M40 46l-5 14 18-14z\" fill=\"#fff\"/><rect x=\"14\" y=\"14\" width=\"80\" height=\"34\" rx=\"13\" fill=\"#fff\"/><text x=\"54\" y=\"37\" text-anchor=\"middle\" font-size=\"17\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#4338ca\">Hallo!</text>",
 "bash": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v10H40z\" fill=\"#334155\"/><circle cx=\"55\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"68\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"81\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"53\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">ls -la</tspan></text><text x=\"53\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">grep -r \"todo\"</tspan></text><text x=\"53\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#4ade80\">▌</tspan></text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#4ade80\"/>",
 "zsh": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v10H40z\" fill=\"#334155\"/><circle cx=\"55\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"68\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"81\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"53\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#f472b6\">❯ </tspan><tspan fill=\"#e2e8f0\">cd ~/app</tspan></text><text x=\"53\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#f472b6\">❯ </tspan><tspan fill=\"#e2e8f0\">git st</tspan></text><text x=\"53\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#f472b6\">  </tspan><tspan fill=\"#64748b\">git status</tspan></text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#f472b6\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "ps": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#012456\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v10H40z\" fill=\"#1e3a8a\"/><circle cx=\"55\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"68\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"81\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"53\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#93c5fd\">PS&gt; </tspan><tspan fill=\"#e2e8f0\">Get-Process</tspan></text><text x=\"53\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#93c5fd\">PS&gt; </tspan><tspan fill=\"#fde047\">| Sort CPU</tspan></text><text x=\"53\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#93c5fd\">PS&gt; </tspan><tspan fill=\"#fff\">▌</tspan></text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#93c5fd\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "cmd": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#0c0c0c\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v10H40z\" fill=\"#27272a\"/><circle cx=\"55\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"68\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"81\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"53\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#d4d4d8\">C:\\&gt; </tspan><tspan fill=\"#e2e8f0\">dir</tspan></text><text x=\"53\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#d4d4d8\">C:\\&gt; </tspan><tspan fill=\"#e2e8f0\">cd lab</tspan></text><text x=\"53\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#d4d4d8\">C:\\lab&gt; </tspan><tspan fill=\"#fff\">▌</tspan></text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#d4d4d8\"/>",
 "wsl": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"28\" y=\"26\" width=\"150\" height=\"92\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"28\" y=\"20\" width=\"150\" height=\"92\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M28 34a14 14 0 0 1 14-14h122a14 14 0 0 1 14 14v10H28z\" fill=\"#334155\"/><circle cx=\"43\" cy=\"32\" r=\"4\" fill=\"#f87171\"/><circle cx=\"56\" cy=\"32\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"69\" cy=\"32\" r=\"4\" fill=\"#34d399\"/><text x=\"41\" y=\"66\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">you@PC:~$ </tspan><tspan fill=\"#e2e8f0\">wsl -l</tspan></text><text x=\"41\" y=\"87\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">  </tspan><tspan fill=\"#4ade80\">Ubuntu  ✓</tspan></text><rect x=\"150\" y=\"74\" width=\"66\" height=\"58\" rx=\"12\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"150\" y=\"68\" width=\"66\" height=\"58\" rx=\"12\" fill=\"#2563eb\"/><path d=\"M165 83h16v12h-16zM185 83h16v12h-16zM165 99h16v12h-16zM185 99h16v12h-16z\" fill=\"#fff\"/><path transform=\"translate(212 30) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "tools": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"28\" y=\"30\" width=\"150\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"28\" y=\"24\" width=\"150\" height=\"104\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M28 38a14 14 0 0 1 14-14h122a14 14 0 0 1 14 14v10H28z\" fill=\"#334155\"/><circle cx=\"43\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"56\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"69\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"41\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">curl … | jq</tspan></text><text x=\"41\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">htop</tspan></text><text x=\"41\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">tmux new</tspan></text><g transform=\"translate(184 92) rotate(40)\"><rect x=\"-7\" y=\"-6\" width=\"14\" height=\"52\" rx=\"7\" fill=\"#f59e0b\"/><path d=\"M-18-30a20 20 0 1 0 36 0h-8v14h-20v-14z\" fill=\"#f59e0b\"/></g><path transform=\"translate(210 28) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "sshc": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"28\" y=\"28\" width=\"138\" height=\"84\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"28\" y=\"22\" width=\"138\" height=\"84\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M28 36a14 14 0 0 1 14-14h110a14 14 0 0 1 14 14v10H28z\" fill=\"#334155\"/><circle cx=\"43\" cy=\"34\" r=\"4\" fill=\"#f87171\"/><circle cx=\"56\" cy=\"34\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"69\" cy=\"34\" r=\"4\" fill=\"#34d399\"/><text x=\"41\" y=\"68\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">ssh web1</tspan></text><text x=\"41\" y=\"89\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">web1:~$ </tspan><tspan fill=\"#fff\">▌</tspan></text><g transform=\"translate(160 106)\"><circle cx=\"0\" cy=\"0\" r=\"20\" fill=\"#fbbf24\"/><circle cx=\"-5\" cy=\"0\" r=\"7\" fill=\"#fff\"/><rect x=\"16\" y=\"-5\" width=\"42\" height=\"10\" rx=\"5\" fill=\"#fbbf24\"/><rect x=\"38\" y=\"2\" width=\"7\" height=\"13\" rx=\"2\" fill=\"#fbbf24\"/><rect x=\"49\" y=\"2\" width=\"7\" height=\"10\" rx=\"2\" fill=\"#fbbf24\"/></g><path transform=\"translate(206 30) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#4ade80\"/>",
 "vps": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"30\" y=\"28\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"30\" y=\"24\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"45\" cy=\"38\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"58\" y=\"35\" width=\"56\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"30\" y=\"62\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"30\" y=\"58\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"45\" cy=\"72\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"58\" y=\"69\" width=\"56\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"30\" y=\"96\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"30\" y=\"92\" width=\"96\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"45\" cy=\"106\" r=\"4.5\" fill=\"#fbbf24\"/><rect x=\"58\" y=\"103\" width=\"56\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"108\" y=\"62\" width=\"108\" height=\"76\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"108\" y=\"56\" width=\"108\" height=\"76\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M108 70a14 14 0 0 1 14-14h80a14 14 0 0 1 14 14v10H108z\" fill=\"#334155\"/><circle cx=\"123\" cy=\"68\" r=\"4\" fill=\"#f87171\"/><circle cx=\"136\" cy=\"68\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"149\" cy=\"68\" r=\"4\" fill=\"#34d399\"/><text x=\"121\" y=\"102\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">ssh vps</tspan></text><text x=\"121\" y=\"123\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">~$ </tspan><tspan fill=\"#e2e8f0\">pm2 ls</tspan></text><path transform=\"translate(210 30) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "real": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"134\" y=\"32\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"134\" y=\"28\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"149\" cy=\"42\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"162\" y=\"39\" width=\"38\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"134\" y=\"66\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"134\" y=\"62\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"149\" cy=\"76\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"162\" y=\"73\" width=\"38\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"134\" y=\"100\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"134\" y=\"96\" width=\"78\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"149\" cy=\"110\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"162\" y=\"107\" width=\"38\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><g transform=\"translate(72 72) rotate(35)\"><path d=\"M0-44c14 12 18 34 12 56h-24c-6-22-2-44 12-56z\" fill=\"#fff\"/><circle cx=\"0\" cy=\"-14\" r=\"7\" fill=\"#38bdf8\"/><path d=\"M-12 2l-12 16 12-4zM12 2l12 16-12-4z\" fill=\"#ef4444\"/><path d=\"M-7 14h14l-7 20z\" fill=\"#f59e0b\"/></g><rect x=\"24\" y=\"112\" width=\"70\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"59\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >deploy</text><path transform=\"translate(214 20) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "diag": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"24\" y=\"30\" width=\"150\" height=\"104\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"24\" y=\"24\" width=\"150\" height=\"104\" rx=\"14\" fill=\"#1e293b\"/><path d=\"M24 38a14 14 0 0 1 14-14h122a14 14 0 0 1 14 14v10H24z\" fill=\"#334155\"/><circle cx=\"39\" cy=\"36\" r=\"4\" fill=\"#f87171\"/><circle cx=\"52\" cy=\"36\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"65\" cy=\"36\" r=\"4\" fill=\"#34d399\"/><text x=\"37\" y=\"70\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">tail -f app.log</tspan></text><text x=\"37\" y=\"91\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">  </tspan><tspan fill=\"#f87171\">ERROR 502</tspan></text><text x=\"37\" y=\"112\" font-size=\"13\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" xml:space=\"preserve\"><tspan fill=\"#4ade80\">$ </tspan><tspan fill=\"#e2e8f0\">ss -ltnp</tspan></text><circle cx=\"178\" cy=\"92\" r=\"26\" fill=\"#fff\"/><circle cx=\"178\" cy=\"92\" r=\"26\" fill=\"none\" stroke=\"#475569\" stroke-width=\"7\"/><path d=\"M197 112l18 18\" stroke=\"#475569\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M162 94h8l5-12 7 22 5-10h8\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path transform=\"translate(212 28) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "ts": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#3178c6\"/><text x=\"120\" y=\"88.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >TS</text><text x=\"40\" y=\"96\" text-anchor=\"middle\" font-size=\"56\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&lt;</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"56\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&gt;</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#3178c6\"/>",
 "python": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#3776ab\"/><text x=\"120\" y=\"88.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ffd43b\" >Py</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&gt;&gt;&gt;</text><rect x=\"178\" y=\"58\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#ffd43b\"/><rect x=\"190\" y=\"76\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#3776ab\"/><rect x=\"190\" y=\"94\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#ffd43b\"/><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#ffd43b\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#3776ab\"/>",
 "go": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#00add8\"/><text x=\"120\" y=\"88.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >GO</text><path d=\"M22 60h34M14 76h42M26 92h30\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\".7\"/><text x=\"200\" y=\"92\" text-anchor=\"middle\" font-size=\"40\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">{}</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#00add8\"/>",
 "php": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><ellipse cx=\"120\" cy=\"84\" rx=\"62\" ry=\"40\" fill=\"#0f172a\" opacity=\".3\"/><ellipse cx=\"120\" cy=\"76\" rx=\"62\" ry=\"40\" fill=\"#777bb4\"/><text x=\"120\" y=\"89\" text-anchor=\"middle\" font-size=\"38\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >php</text><text x=\"30\" y=\"92\" text-anchor=\"middle\" font-size=\"30\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&lt;?</text><text x=\"212\" y=\"92\" text-anchor=\"middle\" font-size=\"30\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">?&gt;</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 34) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#777bb4\"/>",
 "cpp": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#00599c\"/><text x=\"120\" y=\"84.24\" text-anchor=\"middle\" font-size=\"34\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >C++</text><text x=\"40\" y=\"96\" text-anchor=\"middle\" font-size=\"50\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">#</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"50\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">;</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#00599c\"/>",
 "kotlin": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"34\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"34\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"39\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"58\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><rect x=\"46\" y=\"46\" width=\"42\" height=\"9\" rx=\"4.5\" fill=\"#7f52ff\"/><rect x=\"46\" y=\"62\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"76\" width=\"38\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"94\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#7f52ff\"/><rect x=\"118\" y=\"42\" width=\"84\" height=\"84\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"118\" y=\"34\" width=\"84\" height=\"84\" rx=\"20\" fill=\"#7f52ff\"/><text x=\"160\" y=\"92.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >Kt</text><path transform=\"translate(214 24) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#f97316\"/><path transform=\"translate(22 130) scale(0.6)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#7f52ff\"/>",
 "swift": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"34\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"34\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"39\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"58\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><rect x=\"46\" y=\"46\" width=\"42\" height=\"9\" rx=\"4.5\" fill=\"#f05138\"/><rect x=\"46\" y=\"62\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"76\" width=\"38\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"94\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#f05138\"/><rect x=\"118\" y=\"42\" width=\"84\" height=\"84\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"118\" y=\"34\" width=\"84\" height=\"84\" rx=\"20\" fill=\"#f05138\"/><text x=\"160\" y=\"92.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >Sw</text><path transform=\"translate(214 24) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(22 130) scale(0.6)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#f05138\"/>",
 "dotnet": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#512bd4\"/><text x=\"120\" y=\"81.72\" text-anchor=\"middle\" font-size=\"27\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >.NET</text><text x=\"40\" y=\"90\" text-anchor=\"middle\" font-size=\"32\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">C#</text><text x=\"200\" y=\"90\" text-anchor=\"middle\" font-size=\"28\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">{ }</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#a78bfa\"/>",
 "spring": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><circle cx=\"120\" cy=\"82\" r=\"50\" fill=\"#0f172a\" opacity=\".3\"/><circle cx=\"120\" cy=\"75\" r=\"50\" fill=\"#6db33f\"/><path d=\"M96 96c-4-30 20-48 52-46-2 30-18 50-46 48\" fill=\"#fff\"/><path d=\"M92 104c8-18 22-30 40-38\" fill=\"none\" stroke=\"#6db33f\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"34\" y=\"90\" text-anchor=\"middle\" font-size=\"40\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">@</text><rect x=\"166\" y=\"96\" width=\"60\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"196\" y=\"113\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#3f7d1f\" >Bean</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#6db33f\"/>",
 "node": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M120 22l46 26v54l-46 26-46-26V48z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 7)\"/><path d=\"M120 22l46 26v54l-46 26-46-26V48z\" fill=\"#3c873a\"/><text x=\"120\" y=\"85\" text-anchor=\"middle\" font-size=\"25\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >node</text><text x=\"36\" y=\"92\" text-anchor=\"middle\" font-size=\"36\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">()</text><text x=\"204\" y=\"92\" text-anchor=\"middle\" font-size=\"32\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">=&gt;</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 34) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#3c873a\"/>",
 "vue": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><path d=\"M84 58h18l18 30 18-30h18l-36 60z\" fill=\"#41b883\"/><path d=\"M102 58h10l8 14 8-14h10l-18 30z\" fill=\"#35495e\"/><text x=\"22\" y=\"96\" text-anchor=\"middle\" font-size=\"34\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&lt;</text><text x=\"220\" y=\"96\" text-anchor=\"middle\" font-size=\"34\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&gt;</text><path transform=\"translate(214 26) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#41b883\"/><path transform=\"translate(26 40) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "angular": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M120 20l52 18-8 66-44 26-44-26-8-66z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 7)\"/><path d=\"M120 20l52 18-8 66-44 26-44-26-8-66z\" fill=\"#dd0031\"/><path d=\"M120 20v110l44-26 8-66z\" fill=\"#c3002f\"/><text x=\"120\" y=\"98\" text-anchor=\"middle\" font-size=\"60\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >A</text><text x=\"40\" y=\"96\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&lt;</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">&gt;</text><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#dd0031\"/>",
 "next": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><rect x=\"52\" y=\"54\" width=\"136\" height=\"64\" rx=\"9\" fill=\"#0f172a\"/><text x=\"120\" y=\"96\" text-anchor=\"middle\" font-size=\"30\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >NEXT</text><rect x=\"150\" y=\"10\" width=\"66\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"183\" y=\"27\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#0f172a\" >SSR</text><path transform=\"translate(26 44) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(216 122) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#38bdf8\"/>",
 "flutter": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"45\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"64\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><rect x=\"45\" y=\"30\" width=\"56\" height=\"20\" fill=\"#0ea5e9\"/><rect x=\"52\" y=\"58\" width=\"42\" height=\"26\" rx=\"7\" fill=\"#bae6fd\"/><rect x=\"52\" y=\"92\" width=\"42\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"52\" y=\"104\" width=\"28\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><circle cx=\"90\" cy=\"118\" r=\"8\" fill=\"#0ea5e9\"/><g transform=\"translate(126 34)\"><path d=\"M40 0h24L20 44 8 32z\" fill=\"#38bdf8\"/><path d=\"M40 44h24L40 68H16l12-12z\" fill=\"#0ea5e9\"/><path d=\"M28 56l12 12H16z\" fill=\"#0369a1\"/></g><path transform=\"translate(214 26) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(22 130) scale(0.6)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#38bdf8\"/>",
 "rn": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"40\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"45\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"64\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><g fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"3\"><ellipse cx=\"73\" cy=\"76\" rx=\"22\" ry=\"9\"/><ellipse cx=\"73\" cy=\"76\" rx=\"22\" ry=\"9\" transform=\"rotate(60 73 76)\"/><ellipse cx=\"73\" cy=\"76\" rx=\"22\" ry=\"9\" transform=\"rotate(120 73 76)\"/></g><circle cx=\"73\" cy=\"76\" r=\"4.5\" fill=\"#06b6d4\"/><rect x=\"134\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"134\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"139\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"158\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><rect x=\"146\" y=\"40\" width=\"42\" height=\"24\" rx=\"7\" fill=\"#a5f3fc\"/><rect x=\"146\" y=\"72\" width=\"42\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"146\" y=\"84\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"146\" y=\"100\" width=\"42\" height=\"16\" rx=\"8\" fill=\"#06b6d4\"/><path transform=\"translate(220 26) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(22 130) scale(0.6)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#22d3ee\"/>",
 "apps": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"30\" y=\"24\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"30\" y=\"18\" width=\"66\" height=\"116\" rx=\"14\" fill=\"#1e293b\"/><rect x=\"35\" y=\"30\" width=\"56\" height=\"92\" rx=\"6\" fill=\"#fff\"/><rect x=\"54\" y=\"22.5\" width=\"18\" height=\"4\" rx=\"2\" fill=\"#64748b\"/><rect x=\"42\" y=\"46\" width=\"42\" height=\"9\" rx=\"4.5\" fill=\"#6366f1\"/><rect x=\"42\" y=\"62\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"42\" y=\"76\" width=\"38\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"42\" y=\"94\" width=\"42\" height=\"18\" rx=\"9\" fill=\"#6366f1\"/><rect x=\"106\" y=\"50\" width=\"104\" height=\"80\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"106\" y=\"44\" width=\"104\" height=\"80\" rx=\"14\" fill=\"#fff\"/><path d=\"M106 58a14 14 0 0 1 14-14h76a14 14 0 0 1 14 14v8H106z\" fill=\"#e2e8f0\"/><circle cx=\"120\" cy=\"55\" r=\"4\" fill=\"#f87171\"/><circle cx=\"133\" cy=\"55\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"146\" cy=\"55\" r=\"4\" fill=\"#34d399\"/><rect x=\"116\" y=\"74\" width=\"30\" height=\"40\" rx=\"6\" fill=\"#c7d2fe\"/><rect x=\"152\" y=\"76\" width=\"46\" height=\"8\" rx=\"4\" fill=\"#6366f1\"/><rect x=\"152\" y=\"92\" width=\"36\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><rect x=\"152\" y=\"104\" width=\"42\" height=\"7\" rx=\"3.5\" fill=\"#cbd5e1\"/><path transform=\"translate(214 26) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "web": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><circle cx=\"120\" cy=\"88\" r=\"30\" fill=\"#dbeafe\"/><g fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"><circle cx=\"120\" cy=\"88\" r=\"30\"/><ellipse cx=\"120\" cy=\"88\" rx=\"13\" ry=\"30\"/><path d=\"M90 88h60M95 73h50M95 103h50\"/></g><rect x=\"100\" y=\"29\" width=\"86\" height=\"12\" rx=\"6\" fill=\"#fff\"/><rect x=\"10\" y=\"100\" width=\"62\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"41\" y=\"117\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ea580c\" >HTML</text><rect x=\"172\" y=\"100\" width=\"58\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"201\" y=\"117\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#2563eb\" >DOM</text><path transform=\"translate(214 28) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "net": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><g stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M120 76L56 40M120 76l66-34M120 76l-62 40M120 76l64 40\"/></g><circle cx=\"56\" cy=\"40\" r=\"15\" fill=\"#38bdf8\"/><circle cx=\"56\" cy=\"40\" r=\"6\" fill=\"#fff\"/><circle cx=\"186\" cy=\"42\" r=\"15\" fill=\"#a78bfa\"/><circle cx=\"186\" cy=\"42\" r=\"6\" fill=\"#fff\"/><circle cx=\"58\" cy=\"116\" r=\"15\" fill=\"#4ade80\"/><circle cx=\"58\" cy=\"116\" r=\"6\" fill=\"#fff\"/><circle cx=\"184\" cy=\"116\" r=\"15\" fill=\"#fb923c\"/><circle cx=\"184\" cy=\"116\" r=\"6\" fill=\"#fff\"/><circle cx=\"120\" cy=\"82\" r=\"26\" fill=\"#0f172a\" opacity=\".3\"/><circle cx=\"120\" cy=\"76\" r=\"26\" fill=\"#1e293b\"/><text x=\"120\" y=\"83\" text-anchor=\"middle\" font-size=\"20\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >IP</text><path transform=\"translate(120 22) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "nginx": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M120 22l46 26v54l-46 26-46-26V48z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 7)\"/><path d=\"M120 22l46 26v54l-46 26-46-26V48z\" fill=\"#009639\"/><text x=\"120\" y=\"94.72\" text-anchor=\"middle\" font-size=\"52\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >N</text><path d=\"M14 76H62m-12-10 12 10 -12 10\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M176 76h14c12 0 10-30 28-30M190 76c12 0 10 30 28 30M190 76h28\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/><path transform=\"translate(34 36) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "docker": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M30 86h156c6 0 12-4 16-10l8-2c-4-4-10-4-14-2-2-6-6-10-12-12-4 6-4 14-2 18-2 2-6 2-10 2H30c0 26 20 44 52 44 40 0 62-16 76-38z\" fill=\"#0f172a\" opacity=\".25\" transform=\"translate(0 6)\"/><path d=\"M30 86h156c6 0 12-4 16-10l8-2c-4-4-10-4-14-2-2-6-6-10-12-12-4 6-4 14-2 18-2 2-6 2-10 2H30c0 26 20 44 52 44 40 0 62-16 76-38z\" fill=\"#2496ed\"/><rect x=\"46\" y=\"66\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\"/><rect x=\"64\" y=\"66\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#bae6fd\"/><rect x=\"82\" y=\"66\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\"/><rect x=\"100\" y=\"66\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#bae6fd\"/><rect x=\"118\" y=\"66\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\"/><rect x=\"64\" y=\"48\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#bae6fd\"/><rect x=\"82\" y=\"48\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\"/><rect x=\"100\" y=\"48\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#bae6fd\"/><rect x=\"100\" y=\"30\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\"/><circle cx=\"150\" cy=\"100\" r=\"3.5\" fill=\"#fff\"/><path transform=\"translate(208 30) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 40) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#38bdf8\"/>",
 "cloud": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M66 110a28 28 0 0 1 4-56 40 40 0 0 1 76-8 32 32 0 0 1 30 64z\" fill=\"#0f172a\" opacity=\".25\" transform=\"translate(0 7)\"/><path d=\"M66 110a28 28 0 0 1 4-56 40 40 0 0 1 76-8 32 32 0 0 1 30 64z\" fill=\"#fff\"/><rect x=\"84\" y=\"62\" width=\"72\" height=\"16\" rx=\"6\" fill=\"#334155\"/><circle cx=\"94\" cy=\"70\" r=\"3.5\" fill=\"#4ade80\"/><rect x=\"84\" y=\"82\" width=\"72\" height=\"16\" rx=\"6\" fill=\"#334155\"/><circle cx=\"94\" cy=\"90\" r=\"3.5\" fill=\"#fbbf24\"/><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#38bdf8\"/>",
 "gha": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M62 76h36M134 76h36\" stroke=\"#64748b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"76\" r=\"20\" fill=\"#16a34a\"/><path d=\"M37 76l6.4 6.800000000000001 12 -12.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.6000000000000005\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"116\" cy=\"76\" r=\"20\" fill=\"#16a34a\"/><path d=\"M107 76l6.4 6.800000000000001 12 -12.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5.6000000000000005\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"186\" cy=\"76\" r=\"20\" fill=\"#f59e0b\"/><path d=\"M186 64v13l9 6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"21\" y=\"104\" width=\"50\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"46\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >test</text><rect x=\"89\" y=\"104\" width=\"54\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"116\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >build</text><rect x=\"156\" y=\"104\" width=\"60\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"186\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#b45309\" >deploy</text><rect x=\"80\" y=\"20\" width=\"80\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"120\" y=\"37\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >on: push</text><path transform=\"translate(212 34) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "sec": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M120 20l50 16v36c0 30-20 50-50 62-30-12-50-32-50-62V36z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 7)\"/><path d=\"M120 20l50 16v36c0 30-20 50-50 62-30-12-50-32-50-62V36z\" fill=\"#2563eb\"/><path d=\"M120 20v114c30-12 50-32 50-62V36z\" fill=\"#1d4ed8\"/><rect x=\"100\" y=\"70\" width=\"40\" height=\"32\" rx=\"8\" fill=\"#fff\"/><path d=\"M108 70v-9a12 12 0 0 1 24 0v9\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\"/><circle cx=\"120\" cy=\"84\" r=\"5\" fill=\"#1d4ed8\"/><rect x=\"118\" y=\"85\" width=\"4\" height=\"10\" rx=\"2\" fill=\"#1d4ed8\"/><path transform=\"translate(208 28) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#60a5fa\"/>",
 "pg": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M76 40v72a44 10 0 0 0 88 0v-72z\" fill=\"#336791\"/><ellipse cx=\"120\" cy=\"40\" rx=\"44\" ry=\"10\" fill=\"#5b8fc0\"/><path d=\"M76 64a44 10 0 0 0 88 0M76 88a44 10 0 0 0 88 0\" fill=\"none\" stroke=\"#5b8fc0\" stroke-width=\"3\"/><rect x=\"18\" y=\"22\" width=\"76\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"56\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#336791\" >SELECT</text><rect x=\"160\" y=\"106\" width=\"60\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"190\" y=\"123\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#336791\" >JOIN</text><path transform=\"translate(210 30) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 116) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#5b8fc0\"/>",
 "mongo": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M52 44a10 10 0 0 1 10-10h32l20 20v56a10 10 0 0 1-10 10h-42a10 10 0 0 1-10-10z\" fill=\"#fff\"/><path d=\"M94 34v12a8 8 0 0 0 8 8h12z\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"86\" width=\"50\" height=\"22\" rx=\"7\" fill=\"#13aa52\"/><text x=\"83\" y=\"102\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >{ }</text><path d=\"M126 44a10 10 0 0 1 10-10h32l20 20v56a10 10 0 0 1-10 10h-42a10 10 0 0 1-10-10z\" fill=\"#fff\"/><path d=\"M168 34v12a8 8 0 0 0 8 8h12z\" fill=\"#cbd5e1\"/><rect x=\"132\" y=\"86\" width=\"50\" height=\"22\" rx=\"7\" fill=\"#13aa52\"/><text x=\"157\" y=\"102\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >JSON</text><rect x=\"60\" y=\"58\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><rect x=\"60\" y=\"70\" width=\"24\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><rect x=\"134\" y=\"62\" width=\"24\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><rect x=\"134\" y=\"74\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><path transform=\"translate(212 28) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(28 116) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#13aa52\"/>",
 "data": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M30 46v62a33 10 0 0 0 66 0v-62z\" fill=\"#0f766e\"/><ellipse cx=\"63\" cy=\"46\" rx=\"33\" ry=\"10\" fill=\"#2dd4bf\"/><path d=\"M30 66.66666666666667a33 10 0 0 0 66 0M30 87.33333333333334a33 10 0 0 0 66 0\" fill=\"none\" stroke=\"#2dd4bf\" stroke-width=\"3\"/><path d=\"M104 82H134m-12-10 12 10 -12 10\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"142\" y=\"42\" width=\"68\" height=\"80\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"142\" y=\"36\" width=\"68\" height=\"80\" rx=\"14\" fill=\"#fff\"/><path d=\"M142 50a14 14 0 0 1 14-14h40a14 14 0 0 1 14 14v8H142z\" fill=\"#e2e8f0\"/><circle cx=\"156\" cy=\"47\" r=\"4\" fill=\"#f87171\"/><circle cx=\"169\" cy=\"47\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"182\" cy=\"47\" r=\"4\" fill=\"#34d399\"/><path d=\"M148 62h56M148 78h56M148 94h56M166 50v60M186 50v60\" stroke=\"#cbd5e1\" stroke-width=\"2.5\"/><rect x=\"148\" y=\"50\" width=\"56\" height=\"12\" fill=\"#99f6e4\"/><path transform=\"translate(214 22) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 28) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#2dd4bf\"/>",
 "pydata": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><rect x=\"58\" y=\"96\" width=\"16\" height=\"22\" rx=\"4\" fill=\"#3776ab\"/><rect x=\"82\" y=\"80\" width=\"16\" height=\"38\" rx=\"4\" fill=\"#ffd43b\"/><rect x=\"106\" y=\"68\" width=\"16\" height=\"50\" rx=\"4\" fill=\"#3776ab\"/><rect x=\"130\" y=\"86\" width=\"16\" height=\"32\" rx=\"4\" fill=\"#ffd43b\"/><rect x=\"154\" y=\"60\" width=\"16\" height=\"58\" rx=\"4\" fill=\"#3776ab\"/><path d=\"M58 84l32-18 24-10 24 14 34-26\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"150\" y=\"8\" width=\"72\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"186\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#3776ab\" >pandas</text><path transform=\"translate(24 40) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#ffd43b\"/>",
 "pyapi": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"20\" y=\"42\" width=\"76\" height=\"76\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"20\" y=\"34\" width=\"76\" height=\"76\" rx=\"20\" fill=\"#3776ab\"/><text x=\"58\" y=\"88.56\" text-anchor=\"middle\" font-size=\"46\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ffd43b\" >Py</text><path d=\"M104 62H140m-12-10 12 10 -12 10\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M140 92H104m12-10 -12 10 12 10\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"150\" y=\"32\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"150\" y=\"28\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"165\" cy=\"42\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"178\" y=\"39\" width=\"30\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"150\" y=\"66\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"150\" y=\"62\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"165\" cy=\"76\" r=\"4.5\" fill=\"#4ade80\"/><rect x=\"178\" y=\"73\" width=\"30\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><rect x=\"150\" y=\"100\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#0f172a\" opacity=\".2\"/><rect x=\"150\" y=\"96\" width=\"70\" height=\"28\" rx=\"9\" fill=\"#334155\"/><circle cx=\"165\" cy=\"110\" r=\"4.5\" fill=\"#fbbf24\"/><rect x=\"178\" y=\"107\" width=\"30\" height=\"6\" rx=\"3\" fill=\"#64748b\"/><path transform=\"translate(122 28) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "apis": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"24\" y=\"52\" width=\"74\" height=\"54\" rx=\"14\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"24\" y=\"46\" width=\"74\" height=\"54\" rx=\"14\" fill=\"#7c3aed\"/><rect x=\"98\" y=\"58\" width=\"16\" height=\"9\" rx=\"3\" fill=\"#7c3aed\"/><rect x=\"98\" y=\"79\" width=\"16\" height=\"9\" rx=\"3\" fill=\"#7c3aed\"/><rect x=\"142\" y=\"52\" width=\"74\" height=\"54\" rx=\"14\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"142\" y=\"46\" width=\"74\" height=\"54\" rx=\"14\" fill=\"#f59e0b\"/><rect x=\"126\" y=\"56\" width=\"18\" height=\"13\" rx=\"3\" fill=\"#b45309\"/><rect x=\"126\" y=\"77\" width=\"18\" height=\"13\" rx=\"3\" fill=\"#b45309\"/><text x=\"61\" y=\"80\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >app</text><text x=\"181\" y=\"80\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >API</text><rect x=\"88\" y=\"114\" width=\"64\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"120\" y=\"131\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#7c3aed\" >token</text><path transform=\"translate(120 28) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "ai": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"74\" y=\"34\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"74\" y=\"26\" width=\"92\" height=\"92\" rx=\"20\" fill=\"#7c3aed\"/><rect x=\"62\" y=\"46\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"166\" y=\"46\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"62\" y=\"62\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"166\" y=\"62\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"62\" y=\"78\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"166\" y=\"78\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"62\" y=\"94\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><rect x=\"166\" y=\"94\" width=\"12\" height=\"6\" rx=\"3\" fill=\"#a78bfa\"/><path transform=\"translate(120 72) scale(2.6)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fff\"/><path transform=\"translate(148 46) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fde047\"/><path transform=\"translate(210 30) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 118) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#a78bfa\"/>",
 "arch": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"92\" y=\"25\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"92\" y=\"20\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#6366f1\"/><text x=\"120\" y=\"44\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >UI</text><rect x=\"28\" y=\"97\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"28\" y=\"92\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#0ea5e9\"/><text x=\"56\" y=\"116\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >API</text><rect x=\"156\" y=\"97\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"156\" y=\"92\" width=\"56\" height=\"36\" rx=\"11\" fill=\"#16a34a\"/><text x=\"184\" y=\"116\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >DB</text><path d=\"M104 62L72 88M136 62l32 26M90 110h60\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><path transform=\"translate(208 30) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 40) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#6366f1\"/>",
 "dsa": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><g stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M120 38L78 78M120 38l42 40M78 78l-24 36M78 78l22 36M162 78l-20 36M162 78l24 36\"/></g><circle cx=\"120\" cy=\"38\" r=\"16\" fill=\"#f97316\"/><text x=\"120\" y=\"43.76\" text-anchor=\"middle\" font-size=\"15.2\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >8</text><circle cx=\"78\" cy=\"78\" r=\"14\" fill=\"#6366f1\"/><text x=\"78\" y=\"83.04\" text-anchor=\"middle\" font-size=\"13.299999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >3</text><circle cx=\"162\" cy=\"78\" r=\"14\" fill=\"#6366f1\"/><text x=\"162\" y=\"83.04\" text-anchor=\"middle\" font-size=\"13.299999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >12</text><circle cx=\"54\" cy=\"114\" r=\"12\" fill=\"#16a34a\"/><text x=\"54\" y=\"118.32\" text-anchor=\"middle\" font-size=\"11.399999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >1</text><circle cx=\"100\" cy=\"114\" r=\"12\" fill=\"#16a34a\"/><text x=\"100\" y=\"118.32\" text-anchor=\"middle\" font-size=\"11.399999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >5</text><circle cx=\"142\" cy=\"114\" r=\"12\" fill=\"#16a34a\"/><text x=\"142\" y=\"118.32\" text-anchor=\"middle\" font-size=\"11.399999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >9</text><circle cx=\"186\" cy=\"114\" r=\"12\" fill=\"#16a34a\"/><text x=\"186\" y=\"118.32\" text-anchor=\"middle\" font-size=\"11.399999999999999\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >15</text><text x=\"202\" y=\"44\" text-anchor=\"middle\" font-size=\"15\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"currentColor\" opacity=\".75\">O(n)</text><path transform=\"translate(30 36) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "sweng": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(0 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(45 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(90 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(135 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(180 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(225 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(270 96 70)\"/><rect x=\"90.28\" y=\"36.199999999999996\" width=\"11.44\" height=\"13\" rx=\"2.6\" fill=\"#475569\" transform=\"rotate(315 96 70)\"/><circle cx=\"96\" cy=\"70\" r=\"26\" fill=\"#475569\"/><circle cx=\"96\" cy=\"70\" r=\"10.92\" fill=\"#fff\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(0 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(45 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(90 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(135 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(180 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(225 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(270 152 98)\"/><rect x=\"147.82\" y=\"73.3\" width=\"8.36\" height=\"9.5\" rx=\"1.9000000000000001\" fill=\"#f97316\" transform=\"rotate(315 152 98)\"/><circle cx=\"152\" cy=\"98\" r=\"19\" fill=\"#f97316\"/><circle cx=\"152\" cy=\"98\" r=\"7.9799999999999995\" fill=\"#fff\"/><rect x=\"146\" y=\"22\" width=\"72\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"182\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#475569\" >review</text><rect x=\"18\" y=\"112\" width=\"66\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"51\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ea580c\" >sprint</text><path transform=\"translate(30 34) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "quality": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"40\" y=\"30\" width=\"160\" height=\"106\" rx=\"14\" fill=\"currentColor\" opacity=\".3\"/><rect x=\"40\" y=\"24\" width=\"160\" height=\"106\" rx=\"14\" fill=\"#fff\"/><path d=\"M40 38a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v8H40z\" fill=\"#e2e8f0\"/><circle cx=\"54\" cy=\"35\" r=\"4\" fill=\"#f87171\"/><circle cx=\"67\" cy=\"35\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"80\" cy=\"35\" r=\"4\" fill=\"#34d399\"/><circle cx=\"64\" cy=\"62\" r=\"8\" fill=\"#16a34a\"/><path d=\"M60.4 62l2.56 2.72 4.8 -4.96\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"80\" y=\"58\" width=\"92\" height=\"8\" rx=\"4\" fill=\"#cbd5e1\"/><circle cx=\"64\" cy=\"84\" r=\"8\" fill=\"#16a34a\"/><path d=\"M60.4 84l2.56 2.72 4.8 -4.96\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.24\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"80\" y=\"80\" width=\"70\" height=\"8\" rx=\"4\" fill=\"#cbd5e1\"/><circle cx=\"64\" cy=\"106\" r=\"8\" fill=\"#ef4444\"/><path d=\"M60.8 102.8l6.4 6.4m0 -6.4l-6.4 6.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.24\" stroke-linecap=\"round\"/><rect x=\"80\" y=\"102\" width=\"84\" height=\"8\" rx=\"4\" fill=\"#fecaca\"/><rect x=\"148\" y=\"8\" width=\"74\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"185\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >tests</text><path transform=\"translate(26 40) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(216 122) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#4ade80\"/>",
 "re": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"30\" y=\"50\" width=\"180\" height=\"56\" rx=\"16\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"30\" y=\"44\" width=\"180\" height=\"56\" rx=\"16\" fill=\"#1e293b\"/><text x=\"120\" y=\"82\" text-anchor=\"middle\" font-size=\"27\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\"><tspan fill=\"#f472b6\">/</tspan><tspan fill=\"#fde047\">^</tspan><tspan fill=\"#7dd3fc\">\\d</tspan><tspan fill=\"#4ade80\">+</tspan><tspan fill=\"#e2e8f0\">.</tspan><tspan fill=\"#c4b5fd\">*</tspan><tspan fill=\"#fde047\">$</tspan><tspan fill=\"#f472b6\">/</tspan></text><rect x=\"40\" y=\"114\" width=\"64\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"72\" y=\"131\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >match</text><rect x=\"138\" y=\"12\" width=\"70\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"173\" y=\"29\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#be185d\" >regex</text><path transform=\"translate(210 124) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(30 28) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#f472b6\"/>",
 "symbols": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"23\" y=\"33\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"23\" y=\"28\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"41\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#f97316\" >~</text><rect x=\"67\" y=\"33\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"67\" y=\"28\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"85\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#6366f1\" >|</text><rect x=\"107\" y=\"33\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"107\" y=\"28\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"125\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#16a34a\" >&amp;</text><rect x=\"149\" y=\"33\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"149\" y=\"28\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"167\" y=\"56\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#e11d48\" >$</text><rect x=\"43\" y=\"87\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"43\" y=\"82\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"61\" y=\"110\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#0ea5e9\" >&gt;</text><rect x=\"87\" y=\"87\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"87\" y=\"82\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"105\" y=\"110\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#a855f7\" >*</text><rect x=\"129\" y=\"87\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"129\" y=\"82\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"147\" y=\"110\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#f59e0b\" >#</text><rect x=\"171\" y=\"87\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"171\" y=\"82\" width=\"36\" height=\"40\" rx=\"10\" fill=\"#fff\"/><text x=\"189\" y=\"110\" text-anchor=\"middle\" font-size=\"24\" font-family=\"ui-monospace,Consolas,monospace\" font-weight=\"700\" fill=\"#14b8a6\" >@</text><path transform=\"translate(212 28) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "glossary": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M34 40c26-8 60-8 86 4 26-12 60-12 86-4v80c-26-8-60-8-86 4-26-12-60-12-86-4z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 6)\"/><path d=\"M34 40c26-8 60-8 86 4v80c-26-12-60-12-86-4z\" fill=\"#fff\"/><path d=\"M206 40c-26-8-60-8-86 4v80c26-12 60-12 86-4z\" fill=\"#f1f5f9\"/><text x=\"76\" y=\"74\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#6366f1\" >API</text><rect x=\"50\" y=\"86\" width=\"52\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><rect x=\"50\" y=\"98\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><text x=\"164\" y=\"74\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#ea580c\" >CLI</text><rect x=\"138\" y=\"86\" width=\"52\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><rect x=\"138\" y=\"98\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#cbd5e1\"/><path transform=\"translate(214 22) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "files": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M26 58a10 10 0 0 1 10-10h34l12 12h56a10 10 0 0 1 10 10v54a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10z\" fill=\"#0f172a\" opacity=\".3\" transform=\"translate(0 6)\"/><path d=\"M26 58a10 10 0 0 1 10-10h34l12 12h56a10 10 0 0 1 10 10v54a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10z\" fill=\"#f59e0b\"/><path d=\"M26 76h122v48a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10z\" fill=\"#fbbf24\"/><path d=\"M126 24a10 10 0 0 1 10-10h24l20 20v40a10 10 0 0 1-10 10h-34a10 10 0 0 1-10-10z\" fill=\"#fff\"/><path d=\"M160 14v12a8 8 0 0 0 8 8h12z\" fill=\"#cbd5e1\"/><rect x=\"132\" y=\"50\" width=\"42\" height=\"22\" rx=\"7\" fill=\"#2563eb\"/><text x=\"153\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >.json</text><path d=\"M164 64a10 10 0 0 1 10-10h24l20 20v40a10 10 0 0 1-10 10h-34a10 10 0 0 1-10-10z\" fill=\"#fff\"/><path d=\"M198 54v12a8 8 0 0 0 8 8h12z\" fill=\"#cbd5e1\"/><rect x=\"170\" y=\"90\" width=\"42\" height=\"22\" rx=\"7\" fill=\"#16a34a\"/><text x=\"191\" y=\"106\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >.csv</text><path transform=\"translate(30 30) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "os": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"24\" y=\"46\" width=\"192\" height=\"76\" rx=\"14\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"24\" y=\"40\" width=\"192\" height=\"76\" rx=\"14\" fill=\"#e2e8f0\"/><rect x=\"36\" y=\"55\" width=\"50\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"36\" y=\"52\" width=\"50\" height=\"24\" rx=\"6\" fill=\"#6366f1\"/><text x=\"61\" y=\"68.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >Ctrl</text><rect x=\"92\" y=\"55\" width=\"40\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"92\" y=\"52\" width=\"40\" height=\"24\" rx=\"6\" fill=\"#fff\"/><text x=\"112\" y=\"68.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >Alt</text><rect x=\"138\" y=\"55\" width=\"66\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"138\" y=\"52\" width=\"66\" height=\"24\" rx=\"6\" fill=\"#fff\"/><text x=\"171\" y=\"68.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >Tab</text><rect x=\"36\" y=\"87\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"36\" y=\"84\" width=\"34\" height=\"24\" rx=\"6\" fill=\"#fff\"/><text x=\"53\" y=\"100.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >Fn</text><rect x=\"76\" y=\"87\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"76\" y=\"84\" width=\"60\" height=\"24\" rx=\"6\" fill=\"#fff\"/><text x=\"106\" y=\"100.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >Shift</text><rect x=\"142\" y=\"87\" width=\"28\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"142\" y=\"84\" width=\"28\" height=\"24\" rx=\"6\" fill=\"#f97316\"/><text x=\"156\" y=\"100.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >C</text><rect x=\"176\" y=\"87\" width=\"28\" height=\"24\" rx=\"6\" fill=\"#94a3b8\"/><rect x=\"176\" y=\"84\" width=\"28\" height=\"24\" rx=\"6\" fill=\"#fff\"/><text x=\"190\" y=\"100.5\" text-anchor=\"middle\" font-size=\"11.5\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#334155\" >V</text><rect x=\"80\" y=\"8\" width=\"80\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"120\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#4338ca\" >Ctrl + C</text><path transform=\"translate(214 24) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "vscode": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"34\" y=\"30\" width=\"172\" height=\"106\" rx=\"14\" fill=\"#0f172a\" opacity=\".25\"/><rect x=\"34\" y=\"24\" width=\"172\" height=\"106\" rx=\"14\" fill=\"#1e1e2e\"/><path d=\"M34 38a14 14 0 0 1 14-14h14v106H48a14 14 0 0 1-14-14z\" fill=\"#2d2d44\"/><rect x=\"62\" y=\"24\" width=\"38\" height=\"106\" fill=\"#262637\"/><rect x=\"42\" y=\"40\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#38bdf8\"/><rect x=\"42\" y=\"58\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#64748b\"/><rect x=\"42\" y=\"76\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#64748b\"/><rect x=\"68\" y=\"44\" width=\"26\" height=\"5\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"68\" y=\"56\" width=\"20\" height=\"5\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"68\" y=\"68\" width=\"24\" height=\"5\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"68\" y=\"80\" width=\"16\" height=\"5\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"108\" y=\"46\" width=\"40\" height=\"7\" rx=\"3.5\" fill=\"#c084fc\"/><rect x=\"152\" y=\"46\" width=\"30\" height=\"7\" rx=\"3.5\" fill=\"#7dd3fc\"/><rect x=\"116\" y=\"62\" width=\"54\" height=\"7\" rx=\"3.5\" fill=\"#fde047\"/><rect x=\"116\" y=\"78\" width=\"34\" height=\"7\" rx=\"3.5\" fill=\"#4ade80\"/><rect x=\"154\" y=\"78\" width=\"26\" height=\"7\" rx=\"3.5\" fill=\"#f472b6\"/><rect x=\"108\" y=\"94\" width=\"22\" height=\"7\" rx=\"3.5\" fill=\"#c084fc\"/><path d=\"M34 116h172v0a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14z\" fill=\"#007acc\"/><path transform=\"translate(216 20) scale(0.9)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#38bdf8\"/><path transform=\"translate(22 114) scale(0.7)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "career": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"70\" y=\"58\" width=\"116\" height=\"74\" rx=\"14\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"70\" y=\"52\" width=\"116\" height=\"74\" rx=\"14\" fill=\"#92400e\"/><path d=\"M108 52v-8a10 10 0 0 1 10-10h20a10 10 0 0 1 10 10v8\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"8\"/><path d=\"M70 82h116\" stroke=\"#78350f\" stroke-width=\"6\"/><rect x=\"116\" y=\"74\" width=\"24\" height=\"18\" rx=\"5\" fill=\"#fbbf24\"/><path d=\"M18 40a10 10 0 0 1 10-10h18l20 20v34a10 10 0 0 1-10 10h-28a10 10 0 0 1-10-10z\" fill=\"#fff\"/><path d=\"M46 30v12a8 8 0 0 0 8 8h12z\" fill=\"#cbd5e1\"/><rect x=\"24\" y=\"60\" width=\"36\" height=\"22\" rx=\"7\" fill=\"#2563eb\"/><text x=\"42\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >CV</text><rect x=\"160\" y=\"14\" width=\"64\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"192\" y=\"31\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >offer</text><path transform=\"translate(210 122) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "interview": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M40 62l-6 14 20-14z\" fill=\"#fff\"/><rect x=\"24\" y=\"22\" width=\"112\" height=\"42\" rx=\"13\" fill=\"#fff\"/><text x=\"80\" y=\"49.84\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#4338ca\" >Why …?</text><path d=\"M200 120l6 14-20-14z\" fill=\"#4f46e5\"/><rect x=\"104\" y=\"80\" width=\"112\" height=\"42\" rx=\"13\" fill=\"#4f46e5\"/><text x=\"160\" y=\"107.48\" text-anchor=\"middle\" font-size=\"18\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >Because</text><circle cx=\"196\" cy=\"40\" r=\"13\" fill=\"#16a34a\"/><path d=\"M190.15 40l4.16 4.42 7.8 -8.06\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.6400000000000006\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path transform=\"translate(40 112) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "english": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><path d=\"M38 62l-6 14 20-14z\" fill=\"#fff\"/><rect x=\"22\" y=\"22\" width=\"104\" height=\"42\" rx=\"13\" fill=\"#fff\"/><text x=\"74\" y=\"49.84\" text-anchor=\"middle\" font-size=\"19\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#1d4ed8\" >Hello!</text><path d=\"M202 120l6 14-20-14z\" fill=\"#1d4ed8\"/><rect x=\"112\" y=\"80\" width=\"106\" height=\"42\" rx=\"13\" fill=\"#1d4ed8\"/><text x=\"165\" y=\"107.48\" text-anchor=\"middle\" font-size=\"18\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#fff\" >deploy</text><g transform=\"translate(150 20)\"><rect width=\"60\" height=\"40\" rx=\"7\" fill=\"#1e3a8a\"/><path d=\"M4 3l52 34M56 3L4 37\" stroke=\"#fff\" stroke-width=\"6\"/><path d=\"M30 0v40M0 20h60\" stroke=\"#fff\" stroke-width=\"11\"/><path d=\"M30 0v40M0 20h60\" stroke=\"#dc2626\" stroke-width=\"5\"/></g><path transform=\"translate(40 112) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "speak": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><rect x=\"98\" y=\"26\" width=\"44\" height=\"72\" rx=\"22\" fill=\"#0f172a\" opacity=\".3\"/><rect x=\"98\" y=\"20\" width=\"44\" height=\"72\" rx=\"22\" fill=\"#e11d48\"/><path d=\"M106 44h28M106 56h28M106 68h28\" stroke=\"#fda4af\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M84 70a36 36 0 0 0 72 0M120 106v20M98 128h44\" fill=\"none\" stroke=\"#475569\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M172 46c10 10 10 30 0 40M186 36c18 18 18 42 0 60M68 46c-10 10-10 30 0 40M54 36c-18 18-18 42 0 60\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".7\"/><path transform=\"translate(212 22) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/>",
 "projects": "<ellipse cx=\"120\" cy=\"86\" rx=\"106\" ry=\"56\" fill=\"currentColor\" opacity=\".16\"/><g transform=\"translate(120 74) rotate(35)\"><path d=\"M0-58c18 16 22 44 14 70h-28c-8-26-4-54 14-70z\" fill=\"#fff\"/><path d=\"M0-58c18 16 22 44 14 70H0z\" fill=\"#e2e8f0\"/><circle cx=\"0\" cy=\"-20\" r=\"9\" fill=\"#38bdf8\"/><circle cx=\"0\" cy=\"-20\" r=\"9\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><path d=\"M-14 0l-16 22 16-6zM14 0l16 22-16-6z\" fill=\"#ef4444\"/><path d=\"M-9 14h18l-9 28z\" fill=\"#f59e0b\"/></g><rect x=\"20\" y=\"24\" width=\"62\" height=\"24\" rx=\"12\" fill=\"#fff\"/><text x=\"51\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" font-family=\"Lexend,Arial,sans-serif\" font-weight=\"700\" fill=\"#16a34a\" >v1.0</text><circle cx=\"196\" cy=\"110\" r=\"13\" fill=\"#16a34a\"/><path d=\"M190.15 110l4.16 4.42 7.8 -8.06\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.6400000000000006\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path transform=\"translate(206 30) scale(1)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#fbbf24\"/><path transform=\"translate(40 118) scale(0.8)\" d=\"M0-10c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z\" fill=\"#f97316\"/>"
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
    if (top && LP_ART[k]) top.insertAdjacentHTML('afterbegin', '<span class="sw-art" aria-hidden="true"><svg viewBox="0 0 240 150" style="direction:ltr">'+LP_ART[k]+'</svg></span>');
    const bot = b.querySelector('.bot'); if (bot && !b.title) b.title = bot.textContent.replace(/^مرجع/, '').trim();
  });
}
function lpHomeStats(){
  const hh = document.querySelector('.hero .hh');
  if (!hh) return;
  let box = document.querySelector('.hero .hs');
  const today = lpNum('lp:xpd:'+day()), st = lpStreak(), pct = Math.min(100, today / LP_GOAL * 100);
  const html = '<div class="hs-c lps-fire'+(st.n ? ' on' : '')+'"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><b>'+AR(st.n || 0)+'</b><span>'+(st.n === 1 ? 'يوم مذاكرة' : isLang(shell) ? 'أيام متتالية' : 'أيام ورا بعض')+'</span></div>'+
    '<div class="hs-c lps-goal" style="--p:'+pct+'%"><span class="lps-ring"><b>'+AR(today)+'</b></span><span>من '+AR(LP_GOAL)+(isLang(shell) ? ' نقطة اليوم' : ' نقطة النهارده')+'</span></div>'+
    '<div class="hs-c"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>'+AR(lpNum('lp:xp'))+'</b><span>نقطة كلها</span></div>';
  if (!box){
    hh.insertAdjacentHTML('afterend', '<div class="hs" aria-label="مذاكرتك"><div class="hs-n"></div><div class="hs-c hs-all"><span class="hs-all-t"></span><span class="hs-bar"><i></i></span></div></div>');
    box = document.querySelector('.hero .hs');
    // the count of lessons tried (the page keeps #totalDone and #totalAll up to date) moves here, with a bar
    const all = box.querySelector('.hs-all-t'), cnt = document.querySelector('.topline > span');
    if (cnt){ while (cnt.firstChild) all.appendChild(cnt.firstChild); cnt.remove(); }
    const num = id => +(document.getElementById(id) || {textContent: '0'}).textContent.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) || 0;
    const bar = () => box.querySelector('.hs-bar i').style.width = (num('totalAll') ? Math.min(100, num('totalDone') / num('totalAll') * 100) : 0)+'%';
    const td = document.getElementById('totalDone');
    if (td && typeof MutationObserver !== 'undefined') new MutationObserver(bar).observe(td.parentNode, {childList: true, subtree: true, characterData: true});
    bar();
  }
  box.querySelector('.hs-n').innerHTML = html;
  // the hero button: where you stopped, or the first lesson
  const go = document.getElementById('heroGo');
  if (go){
    const [ls, lc] = (store.get('last') || '').split('\n'), has = lc && TAB_META[ls];
    go.dataset.s = has ? ls : 'start'; go.dataset.c = has ? lc : '';
    go.querySelector('.hh-go-k').textContent = has ? 'كمّل من حيث وقفت' : 'ابدأ من هنا';
    go.querySelector('.hh-go-t').textContent = has ? tabName(ls)+' › '+lc : 'أول كورس: الترمنال من الصفر';
    if (!go.dataset.on){ go.dataset.on = '1'; go.addEventListener('click', () => enterTab(go.dataset.s, go.dataset.c || undefined)); }
  }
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
      d.innerHTML = '<summary>'+(lang ? 'عن هذه الوحدة: ماذا ستتعلّم وماذا ستستطيع أن تفعل' : 'عن القسم ده: هتتعلّم إيه وهتقدر تعمل إيه')+'</summary>';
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
  const wb = t.closest('.wc-b, .wc-all');
  if (wb){
    const box = wb.closest('.de-words'), game = box.querySelector('.wg-box'), cards = box.querySelector('.de-wl');
    if (wb.classList.contains('wc-all')){ const all = cards.classList.toggle('wc-one'); wb.textContent = all ? 'كل البطاقات' : 'بطاقة بطاقة'; if (game && !all) game.hidden = false; return; }
    const n = cards.children.length;
    if (wb.classList.contains('wc-next') && +box.dataset.i === n - 1){ if (game){ game.hidden = false; game.scrollIntoView({block: 'nearest', behavior: 'smooth'}); } return; }
    return lpCard1(box, wb.classList.contains('wc-next') ? 1 : -1);
  }
  const ho = t.closest('.hq-o');
  if (ho && ho.classList.contains('right')) return lpAnswer(ho.closest('.hq').dataset.k, ho);
  const ot = t.closest('.ord-t');
  if (ot){ const li = ot.closest('.ord'); setTimeout(() => { if (li && li.classList.contains('ok')) lpAnswer(li.dataset.k, ot); }); }
  const fg = t.closest('.fl-go');
  if (fg){ const li = fg.closest('.fl'); if (li.classList.contains('ok')) lpAnswer(li.dataset.k, fg); }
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
