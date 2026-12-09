/* ---------- the language courses as an app: a lesson in small steps, a path of lessons, points and a streak ----------
   The owner (9 Dec): «الدرس طويل وتقيل… عاوز الشكل يكون فعليا محفز للمذاكره والاجتهاد».
   - A lesson (body.lang, one lesson open) becomes a player: one section of its teach per screen, a progress bar, «كمّل» at the bottom,
     then «الخلاصة» (deep), «تمرّن» (the drills), «دورك» (try) and a finish screen that marks the lesson done.
     Nothing is re-rendered: the article app.js drew is cut into steps, so every button in it (sound, dictation, answers) works as before.
     «الدرس كله» (☰) shows the old one-page lesson, and the choice is remembered (lpFull).
   - The unit map is a path of round lesson nodes (done, the next one, the rest), with a strip of points, streak and today's goal on top.
   - Points (XP): +5 the first time a step is reached, +10 a right answer (listening, reading, dictation) the first time, +30 a finished lesson.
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
  sum: ['الخلاصة', 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'],
  practice: ['تمرّن', 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  try: ['دورك', 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0'],
  done: ['خلّصت', 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3']
};
const lpIcon = (k, s = 22) => '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+LP_KIND[k][1]+'"/></svg>';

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
const lpOn = () => isLang(shell) && store.get('lpFull') !== '1';
let LP = null;   // {art, key, steps: [{kind, title, el}], at}
function lpKind(el){
  const has = s => el.querySelector(s);
  if (has('.de-words')) return 'words';
  if (has('.de-dict')) return 'dictate';
  if (has('.de-speak')) return 'speak';
  if (has('.de-read')) return 'read';
  if (has('.de-hear')) return 'hear';
  if (has('.de-yt')) return 'yt';
  if (has('.tbl')) return 'rule';
  if (has('.de-say')) return 'de';
  return 'info';
}
function lpBuild(){
  const art = $('#list .reader article.cmd');
  if (!art || art.querySelector('.lp')) return;
  const c = art.dataset.c, key = shell+':'+c, cat = catOf(c), idx = cat.items.findIndex(x => x[0] === c);
  const kids = [...art.children], pick = s => kids.filter(n => n.matches(s));
  const steps = [], mk = (kind, title, nodes) => {
    const el = document.createElement('section');
    el.className = 'lp-step lp-'+kind;
    nodes.forEach(n => el.appendChild(n));
    steps.push({kind, title, el});
    return el;
  };
  // 1. the start: the lesson's name, what it trains, what you need first, the summary, and the steps ahead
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
    const kind = lpKind(box);
    mk(kind, p.h ? p.h.textContent : LP_KIND[kind][0], [...box.childNodes]);
  });
  // the steps ahead, as a list on the first screen
  if (parts.length) intro.insertAdjacentHTML('beforeend', '<div class="lp-plan"><h4>في الدرس ده</h4><ol>'+steps.slice(1).map(s =>
    '<li class="lpk-'+s.kind+'"><span class="lp-pi">'+lpIcon(s.kind, 16)+'</span>'+esc(s.title)+'</li>').join('')+'</ol></div>');
  // 3. what to remember, the drills, your task
  pick('.deep, .use').length && mk('sum', 'الخلاصة والغلطات الشائعة', pick('.deep, .use'));
  pick('.practice').length && mk('practice', 'تمرّن', pick('.practice'));
  const tryBox = art.querySelector(':scope > .try');
  if (tryBox) mk('try', 'دورك', [tryBox]);
  // 4. the finish: the lesson is marked done when you get here; the references, your note and «قولّنا» stay at the bottom
  const seq = lessonSeq(), at = seq.findIndex(x => x[1][0] === c), next = seq[at+1];
  const fin = mk('done', 'خلّصت الدرس', []);
  fin.innerHTML = '<div class="lp-win"><div class="lp-cup">'+lpIcon('done', 56)+'</div><h3>عاش! خلّصت الدرس</h3>'+
    '<p class="lp-wde" lang="de" dir="ltr">'+esc(c)+'</p><div class="lp-wstats"></div>'+
    (next ? '<button type="button" class="lp-go" data-open="'+esc(next[1][0])+'">'+(next[0] !== cat ? 'الوحدة الجاية' : 'الدرس الجاي')+': <span lang="de" dir="ltr">'+esc(next[1][0])+'</span></button>' : '')+
    '<button type="button" class="lp-go lp-sec" data-map="1">ارجع لخريطة الوحدة</button></div>';
  const more = document.createElement('details');
  more.className = 'lp-more';
  more.innerHTML = '<summary>المراجع وملاحظتك</summary>';
  pick('.chk, .trysol, .notes, .refs, .report').forEach(n => more.appendChild(n));
  fin.appendChild(more);
  // what is left (the hidden «اكشف» button, empty boxes) stays in the article, out of sight
  const lp = document.createElement('div');
  lp.className = 'lp';
  lp.innerHTML = '<div class="lp-top"><button type="button" class="lp-x" data-map="1" aria-label="ارجع لخريطة الوحدة" title="ارجع لخريطة الوحدة">✕</button>'+
    '<div class="lp-bar" role="progressbar" aria-label="التقدّم في الدرس" aria-valuemin="0" aria-valuemax="'+steps.length+'"><i></i></div>'+
    '<span class="lp-n"></span><span class="lp-xp" title="نقط النهارده"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>'+AR(lpNum('lp:xpd:'+day()))+'</b></span>'+
    '<button type="button" class="lp-full" aria-label="الدرس كله في صفحة واحدة" title="الدرس كله في صفحة واحدة">☰</button></div>'+
    // on a wide screen the steps are listed beside the lesson: where you are, what you passed, and a click jumps there
    '<nav class="lp-side" aria-label="خطوات الدرس"><p class="lp-side-h" lang="de" dir="ltr">'+esc(c)+'</p><ol>'+steps.map((s, i) =>
      '<li class="lpk-'+s.kind+'"><button type="button" data-step="'+i+'"><span class="lp-pi">'+lpIcon(s.kind, 15)+'</span><span>'+esc(s.kind === 'intro' ? 'البداية' : s.title)+'</span></button></li>').join('')+'</ol></nav>'+
    '<div class="lp-body"></div>'+
    '<div class="lp-foot"><button type="button" class="lp-back">رجوع</button><button type="button" class="lp-next">كمّل</button></div>';
  steps.forEach(s => {
    if (s.kind !== 'intro' && s.kind !== 'done') s.el.insertAdjacentHTML('afterbegin', '<div class="lp-sh"><span class="lp-k">'+lpIcon(s.kind)+'</span><div><small>'+LP_KIND[s.kind][0]+'</small><h3>'+esc(s.title)+'</h3></div></div>');
    s.el.hidden = true;
    lp.querySelector('.lp-body').appendChild(s.el);
  });
  art.prepend(lp);
  art.style.setProperty('--u', 'var(--u'+(DATA[shell].indexOf(cat) % 12)+')');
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
  lp.querySelector('.lp-bar i').style.width = (i / (n - 1) * 100)+'%';
  lp.querySelector('.lp-bar').setAttribute('aria-valuenow', i + 1);
  lp.querySelector('.lp-n').textContent = AR(i + 1)+' من '+AR(n);
  lp.querySelector('.lp-back').hidden = i === 0;
  const nx = lp.querySelector('.lp-next');
  nx.hidden = s.kind === 'done';
  nx.textContent = i === 0 ? 'ابدأ الدرس' : i === n - 2 ? 'خلّص الدرس' : 'كمّل';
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
  LP = null;
  document.body.classList.remove('lp-on');
  render();
  $('#list').scrollIntoView({block: 'start', inline: 'nearest'});
}

/* ---------- the unit map as a path ---------- */
function lpPath(cat, items){
  const ci = cat.i != null ? cat.i : DATA[shell].indexOf(cat), seq = lessonSeq(), next = seq.find(x => store.get('done:'+shell+':'+x[1][0]) !== '1');
  const done = cat.items.filter(it => store.get('done:'+shell+':'+it[0]) === '1').length;
  return '<div class="lpu" style="--u:var(--u'+(ci % 12)+')"><div class="lpu-bar"><i style="width:'+(done / cat.items.length * 100)+'%"></i></div><span class="lpu-n">'+AR(done)+' من '+AR(cat.items.length)+'</span></div>'+
    '<ol class="lpath" style="--u:var(--u'+(ci % 12)+')">'+items.map(it => {
      const [c, t] = it, n = cat.items.indexOf(it) + 1, d = store.get('done:'+shell+':'+c) === '1', now = next && next[1] === it;
      const exam = /^(Prüfung|Modelltest)/.test(c), at = +(store.get('lp:at:'+shell+':'+c) || 0);
      return '<li class="lpn'+(d ? ' is-done' : '')+(now ? ' is-now' : '')+(exam ? ' is-exam' : '')+'">'+
        '<button type="button" class="lpn-b" data-open="'+esc(c)+'" aria-label="الدرس '+AR(n)+': '+esc(c)+(d ? ' (خلّصته)' : now ? ' (الدرس الجاي)' : '')+'">'+
        (d ? '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : exam ? lpIcon('done', 28) : '<b>'+AR(n)+'</b>')+'</button>'+
        (now ? '<span class="lpn-now">'+(at ? 'كمّل من مكانك' : 'ابدأ هنا')+'</span>' : '')+
        '<span class="lpn-t"><span class="lpn-de" lang="de" dir="ltr">'+esc(c)+'</span><span class="lpn-ar">'+esc(t || '')+'</span></span></li>';
    }).join('')+'</ol>';
}
function lpStats(){
  const today = lpNum('lp:xpd:'+day()), st = lpStreak(), pct = Math.min(100, today / LP_GOAL * 100);
  let total = 0, done = 0;
  DATA[shell].forEach(c => c.items.forEach(it => { total++; if (store.get('done:'+shell+':'+it[0]) === '1') done++; }));
  const next = lessonSeq().find(x => store.get('done:'+shell+':'+x[1][0]) !== '1');
  return '<div class="lps">'+
    '<div class="lps-c lps-fire'+(st.n ? ' on' : '')+'"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z"/></svg><b>'+AR(st.n || 0)+'</b><span>'+(st.n === 1 ? 'يوم' : 'أيام ورا بعض')+'</span></div>'+
    '<div class="lps-c lps-goal" style="--p:'+pct+'%"><span class="lps-ring"><b>'+AR(today)+'</b></span><span>من '+AR(LP_GOAL)+' نقطة النهارده</span></div>'+
    '<div class="lps-c"><b>'+AR(done)+'<small>/'+AR(total)+'</small></b><span>درس خلّصته</span></div>'+
    (next ? '<button type="button" class="lps-go" data-open="'+esc(next[1][0])+'"><small>'+(done ? 'كمّل' : 'ابدأ')+'</small><b lang="de" dir="ltr">'+esc(next[1][0])+'</b></button>' : '')+
  '</div>';
}

/* ---------- wiring: app.js draws, this file reshapes when the tab is a language course ---------- */
if (typeof renderReader === 'function'){
  const rr = renderReader, rm = renderMap, mt = mapTable;
  renderReader = function(){ LP = null; document.body.classList.remove('lp-on'); rr(); if (lpOn()) lpBuild(); else if (isLang(shell)) lpFullBtn(); };
  renderMap = function(q, rawQ){
    LP = null; document.body.classList.remove('lp-on'); rm(q, rawQ);
    if (!isLang(shell)) return;
    if (!q) $('#list').insertAdjacentHTML('afterbegin', lpStats());
    // each unit keeps its colour wherever it is drawn: the header here, the path, the lesson player
    document.querySelectorAll('#list section.cat').forEach(s => {
      s.style.setProperty('--uc', 'var(--u'+(+s.id.split('-c').pop() % 12)+')');
      // the path comes first, right under the unit's name; what the unit is about and its goals fold into «عن الوحدة دي»
      const h = s.querySelector(':scope > h3'), about = [...s.querySelectorAll(':scope > .cat-note, :scope > .pre, :scope > .unit-two:not(.uf)')];
      if (!h || !about.length) return;
      const d = document.createElement('details');
      d.className = 'lpu-about';
      d.innerHTML = '<summary>عن الوحدة دي: هتتعلّم إيه وهتقدر تعمل إيه</summary>';
      about.forEach(n => d.appendChild(n));
      const path = s.querySelector(':scope > .lpath');
      (path || h).after(d);
    });
  };
  const bm = backToMap;
  backToMap = function(to){
    const c = openCmd; bm(to);
    const b = !to && c && isLang(shell) && [...document.querySelectorAll('#list .lpn-b')].find(x => x.dataset.open === c);
    if (b) b.scrollIntoView({block: 'center', inline: 'nearest'});
  };
  mapTable = function(cat, items){ return isLang(shell) ? lpPath(cat, items) : mt(cat, items); };
}
/* the player's bar sits right under the page's sticky bar, whose height changes with the screen */
function lpBarH(){ const b = document.querySelector('.bar'); document.documentElement.style.setProperty('--barH', (b && b.offsetHeight || 0)+'px'); }
if (typeof window !== 'undefined') addEventListener('resize', () => { if (LP) lpBarH(); });
function lpFullBtn(){
  const art = $('#list .reader article.cmd');
  if (art) art.insertAdjacentHTML('afterbegin', '<button type="button" class="lp-steps-btn">اعرض الدرس خطوة بخطوة</button>');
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
