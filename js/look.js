/* ---------- the platform's look: top bar, home, course page, search, and the frame of a lesson (css/look.css, js/look-data.js) ----------
   app.js still owns the state (shell, openCmd, level, store) and draws the lesson itself; steps.js still cuts it into steps. This file loads last and
   replaces how the pages around them are drawn: goHome, renderMap and backToMap are redrawn here, setShell, render, lpBuild and lpGo are wrapped.
   The old cards, bar and rails stay in the page, hidden: their ids are what app.js reads and writes, and buttons here press them (data-xp).
   Everything a reader sees is their own: nothing here invents progress. Names start with x so they can't meet app.js's. */
const xAll = (s, r = document) => [...r.querySelectorAll(s)];
const xById = id => document.getElementById(id);
const xCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const xPhone = () => matchMedia('(max-width: 820px)').matches;
const xIC = {
  layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>', book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 21a2 2 0 002 0h13M8 7h7"/>', tool: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  chev: '<path d="M6 9l6 6 6-6"/>', left: '<path d="M15 6l-6 6 6 6"/>', right: '<path d="M9 6l6 6-6 6"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', moon: '<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',
  user: '<circle cx="12" cy="8.5" r="4"/><path d="M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  desk: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6"/>', phone: '<rect x="7" y="3" width="10" height="18" rx="2"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  page: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>'
};
const xIcon = (n, s = 20) => '<svg class="x-ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+xIC[n]+'</svg>';
const xLogo = '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" class="x-mk"/><path class="x-mi" d="M8 27V9h7.2a5.3 5.3 0 010 10.6H8m6.6 0L20 27M20 27V9l4.5 8L29 9v18" fill="none" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"/></svg>';

/* ---------- words and numbers ---------- */
const xDig = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const xPl = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? n+' '+few : n+' '+many;
// a language course speaks simple standard Arabic, and so does the frame around it; the rest of the platform is Egyptian
const xMsa = () => !atHome && isLang(shell);
const xW = (eg, ms) => xMsa() ? ms : eg;
const xLes = n => xMsa() ? xPl(n, 'درس واحد', 'درسان', 'دروس', 'درسًا') : xPl(n, 'درس واحد', 'درسين', 'دروس', 'درس');
const xUnits = n => xMsa() ? xPl(n, 'وحدة واحدة', 'وحدتان', 'وحدات', 'وحدة') : xPl(n, 'وحدة واحدة', 'وحدتين', 'وحدات', 'وحدة');
const xProj = n => xMsa() ? xPl(n, 'مشروع واحد', 'مشروعان', 'مشاريع', 'مشروعًا') : xPl(n, 'مشروع واحد', 'مشروعين', 'مشاريع', 'مشروع');
// what a language learner does at the end of a unit is a task (a letter, a dialogue, a recording) or a mock exam (test: 1 in the lessons), never a project
const xTest = n => xMsa() ? xPl(n, 'اختبار واحد', 'اختباران', 'اختبارات', 'اختبارًا') : xPl(n, 'اختبار واحد', 'اختبارين', 'اختبارات', 'اختبار');
const xTask = n => xMsa() ? xPl(n, 'مهمة واحدة', 'مهمتان', 'مهام', 'مهمة') : xPl(n, 'مهمة واحدة', 'مهمتين', 'مهام', 'مهمة');
const xDoes = (k, n, t) => isLang(k) ? [n > t ? xTask(n - t) : '', t ? xTest(t) : ''].filter(Boolean) : n ? [xProj(n)] : [];
const xBare = s => String(s || '').replace(/\[\[|\]\]|\*\*/g, '');
const xAr = s => /[؀-ۿ]/.test(s);
const xBdi = s => '<bdi dir="'+(xAr(s) ? 'rtl' : 'ltr')+'">'+esc(xDig(s))+'</bdi>';
const xUnitName = t => xDig(xBare(t)).replace(/^(HTML|CSS): (الـ )?/, '').replace(/ \([^()]*\)$/, '');
/* one line of a unit's own description: its first full clause, never cut inside a word */
function xClause(t){
  const s = xDig(xBare(t)).trim();
  if (s.length <= 90) return s.replace(/[.،:]$/, '');
  const open = i => (s.slice(0, i).match(/[(«]/g) || []).length === (s.slice(0, i).match(/[)»]/g) || []).length;
  const at = [...s.matchAll(/[:،.؛](?=\s)/g)].map(m => m.index).filter(i => i >= 18 && i <= 90 && open(i)), c = s.search(/:\s/);
  return s.slice(0, at.includes(c) ? c : at.length ? at.pop() : s.lastIndexOf(' ', 90));
}

/* ---------- a course: its name, numbers, sign and cover ---------- */
const xPath = k => LOOK.paths.find(p => p[1].includes(k)) || LOOK.paths[LOOK.paths.length - 1];
const xAbout = k => { const b = document.querySelector('.sw[data-s="'+k+'"] .bot'); return b ? b.textContent.replace(/^مرجع/, '').trim() : ''; };
const xSum = (k, i) => TAB_META[k].u.reduce((n, u) => n + (u[i] || 0), 0);
// done marks, counted once per drawing from the saved keys, so no course has to be loaded for it
function xDoneAll(){
  const n = {};
  store.keys().forEach(k => { if (k.startsWith('done:') && store.get(k) === '1'){ const t = k.split(':')[1]; n[t] = (n[t] || 0) + 1; } });
  Object.keys(n).forEach(k => { if (TAB_META[k]) n[k] = Math.min(n[k], TAB_META[k].n); else delete n[k]; });
  return n;
}
/* the reader's picture or first letter once they signed in; before that the word «ادخل», so the way in is easy to see */
const xFace = () => { const u = sbS && sbS.user; return !u ? (sbUsable() ? '<span class="x-in">ادخل</span>' : xIcon('user', 22)) : u.pic ? '<img src="'+esc(u.pic)+'" alt="" referrerpolicy="no-referrer" width="44" height="44">' : '<b>'+esc((u.name || u.email || '؟').trim()[0].toUpperCase())+'</b>'; };
const xFaceL = () => (!sbS && sbUsable() ? 'ادخل: ' : '')+xW('مذاكرتك وتقدّمك', 'دراستك وتقدّمك');
const xBar = (d, n) => '<span class="x-bar" role="img" aria-label="'+d+' من '+n+' درس"><i style="width:'+(d ? Math.max(1.5, d / n * 100) : 0)+'%"></i></span>';
const xGl = (k, c = '') => '<svg class="x-gl '+c+'" viewBox="0 0 24 24" aria-hidden="true">'+LOOK.gl[k]+'</svg>';
const xMark = (k, s = 44) => '<span class="x-mrk" data-c="'+k+'" style="--ms:'+s+'px" aria-hidden="true">'+xGl(k)+'</span>';
// tools/build.js puts the pictures inside the single file as LOOK.img
const xSrc = f => LOOK.img && LOOK.img[f] || 'img/look/'+f+'.jpg';
const xImg = (f, dark, now) => '<img class="x-l" src="'+xSrc(f)+'" alt=""'+(now ? '' : ' loading="lazy"')+'>'+(dark ? '<img class="x-d" src="'+xSrc(f+'-d')+'" alt=""'+(now ? '' : ' loading="lazy"')+'>' : '');
/* A cover is one object, straight and whole on the course's colour (css/look.css «covers»). Sizes are in cqw, so the same cover works on a card and in the course's header */
function xCover(k){
  const [t, a, b, c] = LOOK.cover[k], hi = s => esc(s).replace(/\{\{(.*?)\}\}/g, '<b>$1</b>');
  const ln = (L, pr = '') => L.map(l => '<p>'+(pr ? '<i class="q">'+esc(pr)+'</i>' : '')+hi(l)+'</p>').join('');
  // the size at which the longest line fits: a mono letter is .6 of it, w is the room in cqw
  const fit = (L, w, max) => ' style="--fs:'+Math.min(max, w / (Math.max(...L.map(l => l.replace(/\{\{|\}\}/g, '').length)) * .605)).toFixed(2)+'cqw"';
  const rows = f => '<span class="xo xo-rw">'+a.map(f).join('')+'</span>';
  switch (t){
    case 'p': return '<span class="xo xo-p">'+xImg(a, 1)+'</span>';
    case 't': return '<span class="xo xo-t"'+fit(b.map(l => a+l), 75, Math.min(4.8, 17 / b.length))+'>'+ln(b, a)+'<u class="cur"></u></span>';
    case 'f': return '<span class="xo xo-f"'+fit(b, 70, Math.min(4.8, 15.4 / b.length))+'><i>'+esc(a)+'</i><span>'+ln(b)+'</span></span>';
    case 'b': return '<span class="xo xo-f nt"><span>'+a.map(x => '<p>'+(x[0] === ' ' ? '   ' : '')+hi(x.trim())+'</p>').join('')+'</span></span>';
    case 'g': return '<svg class="xo xo-g" viewBox="0 0 342 192" fill="none"><path d="M-10 132H352" class="l1"/><path d="M58 132C112 132 96 62 152 62H352" class="l2"/>'+
      a.map(([x, y, h, tag, d]) => '<circle cx="'+x+'" cy="'+y+'" r="11"'+(d ? ' class="o"' : '')+'/><text x="'+x+'" y="'+(y + 31)+'" text-anchor="middle">'+h+'</text>'+(tag ? '<g transform="translate('+x+' '+(y - 31)+')"><rect x="'+(-tag.length * 4.6 - 10)+'" y="-13" width="'+(tag.length * 9.2 + 20)+'" height="26" rx="13"/><text class="tg" y="5" text-anchor="middle">'+tag+'</text></g>' : '')).join('')+'</svg>';
    case 'l': return '<span class="xo xo-l">'+a.map(x => '<p>'+esc(x)+'</p>').join('')+'</span>';
    case 'c': return '<span class="xo xo-c"'+fit(a, 66, 4.8)+'>'+a.map(x => '<span><u>'+xIcon('check', 13)+'</u>'+esc(x)+'</span>').join('')+'</span>';
    case 'x': return '<span class="xo xo-c nu"'+fit(a, 66, 4.8)+'>'+a.map((x, i) => '<span><u>'+(i + 1)+'</u>'+esc(x)+'</span>').join('')+'</span>';
    case 'm': return rows(x => '<span><b>'+x[0]+'</b>'+esc(x[1])+(x[2] ? '<em>'+x[2]+'</em>' : '')+'</span>');
    case 'r': return rows(x => '<span>'+esc(x[0])+'<b class="end">'+esc(x[1])+'</b></span>');
    case 'n': return '<span class="xo xo-n"><i>'+esc(a[0])+'</i><u><i>'+esc(a[1])+'</i></u>'+(b ? '<s>'+b+'</s>' : '')+'</span>';
    case 'd': return '<span class="xo xo-d">'+a.map(x => '<p><span>'+esc(x)+'</span></p>').join('')+'</span>';
    case 'i': return '<span class="xo xo-d ms"'+fit([a], 82, 6)+'><p dir="auto"><span>'+esc(a)+'</span></p><em>'+esc(b)+'</em></span>';
    case 'w': return '<span class="xo xo-w">'+a.map(x => '<p>'+hi(x)+'</p>').join('')+'</span>';
    case 'k': return '<span class="xo xo-k">'+a.map(([ks, w]) => '<span>'+ks.map(x => '<kbd>'+x+'</kbd>').join('')+(w ? '<em>'+esc(w)+'</em>' : '')+'</span>').join('')+'</span>';
    case 'q': return '<span class="xo xo-q"'+fit([a], 76, 4.1)+'><code>'+esc(a)+'</code><table>'+b.map((r, i) => '<tr>'+r.map(x => (i ? '<td>' : '<th>')+esc(x)+(i ? '</td>' : '</th>')).join('')+'</tr>').join('')+'</table></span>';
    case 'a': return '<span class="xo xo-a"'+fit([a], 76, 4.1)+'><code>'+esc(a)+'</code><span>'+b.map((x, i) => '<s'+(i === c ? ' class="on"' : '')+'>'+x+'<i>'+i+'</i></s>').join('')+'</span></span>';
    case 'e': return '<span class="xo xo-e"><svg viewBox="0 0 342 192" fill="none"><path d="M70 48V96H171V144H270"/></svg>'+a.map(x => '<s>'+x+'</s>').join('')+'</span>';
    case 's': return '<span class="xo xo-s">'+a.map(x => '<s>'+esc(x)+'</s>').join('')+'</span>';
    case 'o': return '<span class="xo xo-o"><b>'+esc(a)+'</b><em>'+esc(b)+'</em></span>';
    case 'h': return '<span class="xo xo-h"'+fit([a], 76, 4.1)+'><code>'+esc(a)+'</code>'+b.map(x => '<s style="height:'+x+'%"></s>').join('')+'</span>';
  }
  return '';
}
const xPic = k => '<span class="x-pic" data-c="'+k+'" data-f="'+LOOK.paths.indexOf(xPath(k))+'" aria-hidden="true"><span class="x-win">'+xCover(k)+'</span></span>';
const xCard = k => '<a class="x-card" href="#'+k+'">'+xPic(k)+'<span class="x-cbd">'+xMark(k)+'<span><h3>'+esc(tabName(k))+'</h3><small>'+xLes(TAB_META[k].n)+xDoes(k, xSum(k, 3), xSum(k, 4)).map(x => '، '+x).join('')+'</small></span></span></a>';
const xShot = id => LOOK.shots.find(s => s[0] === id);
const xTile = s => '<button type="button" class="x-tile" data-xview="'+s[0]+'"><span class="x-pg">'+xImg(s[0], s[5])+'</span><b>'+esc(s[4])+'</b></button>';
const xTabsH = (id, list, on) => '<div class="x-tabs" role="tablist" data-xtabs="'+id+'">'+list.map((t, i) => '<button type="button" role="tab" aria-selected="'+(i === on)+'" tabindex="'+(i === on ? 0 : -1)+'" data-i="'+i+'">'+t+'</button>').join('')+'</div>';

/* ---------- top bar, the menu of courses, your own panel ---------- */
const xToday = () => lpNum('lp:xpd:'+day());
const xRing = (size = 36, w = 4) => {
  const r = (size - w) / 2, c = 2 * Math.PI * r, p = Math.min(1, xToday() / LP_GOAL), a = 'cx="'+size / 2+'" cy="'+size / 2+'" r="'+r+'" stroke-width="'+w+'"';
  return '<svg class="x-ring" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" aria-hidden="true"><circle '+a+'/>'+(p ? '<circle class="on" '+a+' stroke-dasharray="'+c * p+' '+c+'" transform="rotate(-90 '+size / 2+' '+size / 2+')"/>' : '')+'</svg>';
};
const xDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
function xThemeIcon(){ xAll('.x-th').forEach(b => { b.innerHTML = xIcon(xDark() ? 'sun' : 'moon', 21); b.setAttribute('aria-label', xDark() ? 'المظهر الفاتح' : 'المظهر الغامق'); }); }
function xTop(){
  const old = xById('x-q'), q = old && /^#search\//.test(location.hash) ? old.value : ''; // the word leaves the box with the search page
  xById('x-top').innerHTML = '<header class="x-tb"><a class="x-brand" href="#home" aria-label="Road maps، الصفحة الرئيسية">'+xLogo+'<span dir="ltr">Road maps</span></a>'+
    '<button class="x-exp" type="button" aria-expanded="false" aria-controls="x-mega">استكشف '+xIcon('chev', 18)+'</button>'+
    '<form class="x-srch" role="search"><span class="x-si">'+xIcon('search')+'</span><input type="search" id="x-q" value="'+esc(q)+'" placeholder="'+xW('دوّر على كورس أو وحدة أو درس', 'ابحث عن دورة أو وحدة أو درس')+'" aria-label="'+xW('دوّر في الكورسات والدروس', 'ابحث في الدورات والدروس')+'" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="x-sug"><div id="x-sug" role="listbox" hidden></div></form>'+
    '<button class="x-tprog" type="button" aria-expanded="false" aria-controls="x-me">'+xRing(34)+'<span class="x-tt"><b>'+xToday()+' من '+LP_GOAL+'</b><small>'+xW('نقط النهارده', 'نقاط اليوم')+'</small></span></button>'+
    '<button class="x-ib x-th" type="button"></button>'+
    '<button class="x-avatar" type="button" aria-label="'+xFaceL()+'" aria-expanded="false" aria-controls="x-me">'+xFace()+'</button></header>'+
    '<div id="x-mega" hidden></div><div id="x-me" hidden><div id="x-meb"></div></div><div class="x-scrim" hidden></div>';
  // js/sync.js fills this box when accounts are on; it lives in the panel instead of the old header
  xById('x-me')[sbS ? 'append' : 'prepend'](xAcct);   // signed out, the way in comes first
  xThemeIcon();
}
let xMp = 0, xMc = 'css', xSel = -1;
const xFirst = (k, n) => TAB_META[k].u.slice(0, n).map((u, i) => '<li><a href="#'+k+'" data-xunit="'+k+'/'+i+'"><span>'+esc(xUnitName(u[0]))+'</span></a></li>').join('');
const xMegaPrev = k => '<b>'+xW('أول وحدات', 'الوحدات الأولى في')+' '+esc(tabName(k))+'</b><ul>'+xFirst(k, 12)+'</ul><a class="x-lk" href="#'+k+'">'+xW('افتح صفحة الكورس', 'افتح صفحة الدورة')+' '+xIcon('left', 18)+'</a>';
function xMega(){
  xById('x-mega').innerHTML = '<div class="x-mg"><ul class="x-m1">'+LOOK.paths.map((p, i) => '<li><button type="button" data-xmp="'+i+'"'+(i === xMp ? ' class="on"' : '')+'>'+p[0]+'</button></li>').join('')+'</ul>'+
    '<ul class="x-m2">'+LOOK.paths[xMp][1].map(c => '<li><a href="#'+c+'" data-xmc="'+c+'"'+(c === xMc ? ' class="on"' : '')+'><span class="x-mn">'+xMark(c, 30)+esc(tabName(c))+'</span><small>'+xLes(TAB_META[c].n)+'</small></a></li>').join('')+'</ul>'+
    '<div class="x-m3">'+xMegaPrev(xMc)+'</div></div>';
}
function xSetMc(k){ xMc = k; xAll('[data-xmc]').forEach(x => x.classList.toggle('on', x.dataset.xmc === k)); xAll('.x-m3').forEach(x => { x.innerHTML = xMegaPrev(k); }); }
function xPop(id, on){
  [['x-mega', '.x-exp'], ['x-me', '.x-avatar,.x-tprog']].forEach(([p, b]) => { const o = on && p === id; xById(p).hidden = !o; xAll(b).forEach(x => x.setAttribute('aria-expanded', o)); });
  document.querySelector('.x-scrim').hidden = !(on && id === 'x-mega');
  if (on && id === 'x-mega') xMega();
  if (on && id === 'x-me') xMeDraw();
}
function xMeDraw(){
  const p = xToday(), st = lpStreak(), D = xDoneAll(), ks = xMine(D).slice(0, 4), dow = (new Date().getDay() + 1) % 7;   // the week starts on Saturday
  const names = xMsa() ? ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'] : ['السبت', 'الأحد', 'الإتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة'];
  const left = LP_GOAL - p, due = +xById('dueN').textContent || 0, weak = +xById('weakN').textContent || 0;
  xById('x-meb').innerHTML = '<a class="x-lk p-mel" href="#me">'+(sbS && sbS.user && sbS.user.name ? esc(sbS.user.name) : xW('ملفك وإنجازاتك', 'ملفك وإنجازاتك'))+xIcon('left', 16)+'</a><div class="x-meh"><span class="x-rb">'+xRing(72, 5)+'<b>'+p+'</b></span><div><b>'+(left <= 0 ? xW('هدف النهارده خلص', 'أكملت هدف اليوم') : xW('باقي '+left+' نقطة على هدف النهارده', 'بقيت '+left+' نقطة على هدف اليوم'))+'</b><p>'+
      (st.n > 1 ? xW('ذاكرت '+xPl(st.n, 'يوم', 'يومين', 'أيام', 'يوم')+' ورا بعض', 'درست '+xPl(st.n, 'يومًا', 'يومين', 'أيام', 'يومًا')+' متتالية') : p+' من '+LP_GOAL+' نقطة')+'</p></div></div>'+
    '<div class="x-week">'+names.map((x, i) => { const on = i <= dow && lpNum('lp:xpd:'+day(i - dow)) > 0; return '<span class="'+(on ? 'on' : '')+(i === dow ? ' now' : '')+'"><i>'+(on ? xIcon('check', 14) : '')+'</i>'+x+'</span>'; }).join('')+'</div>'+
    (ks.length ? '<ul>'+ks.map(k => '<li><a href="#'+k+'"><span>'+esc(tabName(k))+'</span><small>'+(D[k] || 0)+' من '+TAB_META[k].n+'</small>'+xBar(D[k] || 0, TAB_META[k].n)+'</a></li>').join('')+'</ul>' : '<p>'+xW('أول درس تفتحه هيظهر هنا.', 'سيظهر هنا أول درس تفتحه.')+'</p>')+
    (due || weak ? '<div class="x-mrv">'+(due ? '<button type="button" class="x-lk" data-xp="dueBtn">'+xW('عليك مراجعة', 'لديك مراجعة')+' ('+due+')</button>' : '')+(weak ? '<button type="button" class="x-lk" data-xp="weakBtn">'+xW('راجع اللي نسيته', 'راجع ما نسيته')+' ('+weak+')</button>' : '')+'</div>' : '');
}
/* the reader's courses: the one open last, then the ones with most done */
function xMine(D){
  const last = (store.get('last') || '').split('\n')[0], ks = Object.keys(D).sort((a, b) => D[b] - D[a]);
  return [...new Set([...(TAB_META[last] ? [last] : []), ...ks])];
}

/* ---------- home ---------- */
let xHp = 0;
/* one rule for every path: cards first, and the first units fill what is left of the row */
function xPathRow(i){
  const K = LOOK.paths[i][1], k = K[0], free = (4 - K.length % 4) % 4;
  return '<div class="x-grid">'+K.map(xCard).join('')+(free ? '<div class="x-firsts w'+free+'"><h3>أول وحدات '+esc(tabName(k))+'</h3><ul>'+xFirst(k, free === 1 ? 5 : 8)+'</ul></div>' : '')+'</div>'+
    (K.length > 4 ? '<button type="button" class="x-lk x-xm" data-xmore>باقي كورسات '+LOOK.paths[i][0]+'</button>' : '');
}
function xHome(){
  const D = xDoneAll(), [lk, lc] = (store.get('last') || '').split('\n'), has = lc && TAB_META[lk], more = xMine(D).filter(k => !has || k !== lk).slice(0, 3), h = xShot(LOOK.hero);
  xById('x-home').innerHTML = '<section class="x-hero" aria-label="البداية"><div><h1><span>من أول سطر كود لأول مشروع،</span> <em>ومن أول كلمة لأول محادثة</em></h1><p>دروس بالعربي خطوة بخطوة، وكل تمرين ومشروع معاه حله مشروح.</p>'+
      (has ? '<a class="x-btn" href="#'+lk+'/'+encodeURIComponent(lc)+'">كمّل درس '+xBdi(lc)+'</a>' : '<button type="button" class="x-btn" data-xto="x-courses">اختار أول كورس ليك</button>')+'</div>'+
      '<div class="x-hs"><button type="button" class="x-hp" data-xview="'+h[0]+'" aria-label="شوف '+esc(h[4])+'، من مشاريع الكورسات">'+xImg('hero', 1, true)+'</button><span class="x-hc" aria-hidden="true"><i>app.js</i><span><b>const</b> res = <b>await</b> fetch(url);\n<b>const</b> data = <b>await</b> res.json();</span></span><span class="x-hb" aria-hidden="true">How are you?</span></div></section>'+
    (more.length ? '<section class="x-conts" aria-labelledby="x-ch"><h2 id="x-ch">كورساتك التانية</h2>'+more.map(k => '<a class="x-cont" href="#'+k+'">'+xMark(k, 48)+'<span class="x-ctx"><b>'+esc(tabName(k))+'</b><small>'+(D[k] || 0)+' من '+xLes(TAB_META[k].n)+'</small>'+xBar(D[k] || 0, TAB_META[k].n)+'</span>'+xIcon('left')+'</a>').join('')+'</section>' : '')+
    '<section class="x-sec" id="x-courses"><div class="x-shd"><h2>الكورسات</h2>'+xTabsH('path', LOOK.paths.map(p => p[0]), xHp)+'</div><div id="x-row">'+xPathRow(xHp)+'</div></section>'+
    '<section class="x-sec"><div class="x-shd"><h2>صفحات هتبنيها بنفسك</h2></div><div class="x-grid g4">'+LOOK.home.map(id => xTile(xShot(id))).join('')+'</div></section>';
}

/* ---------- search: every course, unit and lesson by name (js/search-index.js, loaded the first time it is needed) ---------- */
let xIdx = null, xIdxP = null;
function xIndex(){
  return xIdxP || (xIdxP = (async () => {
    if (typeof SEARCH_INDEX === 'undefined') await (searchIndexReady = searchIndexReady || addScript('js/search-index.js'));
    xIdx = [];
    Object.keys(TAB_META).forEach(k => {
      const t = tabName(k), m = TAB_META[k];
      xIdx.push({y: 0, k, t, h: '#'+k, q: normAr(xDig(t+' '+k+' '+m.label))});
      m.u.forEach((u, i) => xIdx.push({y: 1, k, i, t: xDig(xBare(u[0])), h: '#'+k, q: normAr(xDig(xBare(u[0])))}));
      (SEARCH_INDEX[k] || []).forEach(([c, d]) => xIdx.push({y: 2, k, t: xDig(c), d: xDig(xBare(d)), h: '#'+k+'/'+encodeURIComponent(c), q: normAr(xDig(c+' '+(d || ''))), qc: normAr(xDig(c))}));
    });
  })().catch(e => { xIdxP = null; searchIndexReady = null; throw e; }));
}
const xNrm = s => normAr(xDig(String(s).trim()));
function xHit(t, q){ const n = normAr(t), i = n.length === t.length ? n.indexOf(q) : -1; return i < 0 || !q ? esc(t) : esc(t.slice(0, i))+'<mark>'+esc(t.slice(i, i + q.length))+'</mark>'+esc(t.slice(i + q.length)); }
const xRow = (x, q) => '<a class="x-sr" role="option" href="'+x.h+'"'+(x.y === 1 ? ' data-xunit="'+x.k+'/'+x.i+'"' : '')+'><span class="x-st"><b dir="'+(xAr(x.t) ? 'rtl' : 'ltr')+'">'+xHit(x.t, q)+'</b>'+(x.d ? '<em>'+xHit(x.d, q)+'</em>' : '')+'</span><small>'+(x.y ? esc(tabName(x.k)) : xW('كورس', 'دورة')+'، '+xLes(TAB_META[x.k].n))+'</small></a>';
const xSg = t => '<p class="x-sg">'+t+'</p>';
async function xSuggest(){
  const box = xById('x-sug'), v = xById('x-q').value, q = xNrm(v);
  xSel = -1; box.hidden = false; xById('x-q').setAttribute('aria-expanded', 'true');
  if (!q){
    const D = xDoneAll(), mine = xMine(D).slice(0, 3);
    box.innerHTML = xSg(xW('جرّب تدوّر على', 'جرّب البحث عن'))+'<div class="x-tries">'+['grep', 'flexbox', 'docker run', 'fetch', 'الصلاحيات', 'rebase'].map(x => '<button type="button" data-xq="'+x+'" dir="auto">'+x+'</button>').join('')+'</div>'+
      (mine.length ? xSg(xW('كورساتك', 'دوراتك'))+mine.map(k => xRow({y: 0, k, t: tabName(k), h: '#'+k}, '')).join('') : '');
    return;
  }
  try { await xIndex(); } catch (e) { box.innerHTML = '<p class="x-none">'+xW('البحث محتاج نت أول مرة بس. وصّل النت وجرّب تاني.', 'يحتاج البحث إلى الإنترنت في المرة الأولى فقط. اتصل ثم أعد المحاولة.')+'</p>'; return; }
  if (xNrm(xById('x-q').value) !== q || !xById('x-sug') || document.activeElement !== xById('x-q')) return;
  const w = q.split(/\s+/), r = xIdx.map(x => { if (!w.every(z => x.q.includes(z))) return null; const b = x.qc || x.q; return {x, p: b === q ? 0 : b.startsWith(q) ? 1 : b.includes(q) ? 2 : 3}; }).filter(Boolean).sort((a, b) => a.p - b.p);
  const g = y => r.filter(z => z.x.y === y).map(z => z.x), c = g(0), u = g(1), l = g(2);
  box.innerHTML = r.length ? (c.length ? xSg(xW('كورسات', 'دورات'))+c.slice(0, 3).map(x => xRow(x, q)).join('') : '')+
    (l.length ? xSg('دروس '+l.length)+l.slice(0, c.length || u.length ? 5 : 8).map(x => xRow(x, q)).join('') : '')+
    (u.length ? xSg('وحدات '+u.length)+u.slice(0, 3).map(x => xRow(x, q)).join('') : '')+
    '<a class="x-sr x-sall" role="option" href="#search/'+encodeURIComponent(v.trim())+'"><span>'+xW('كل النتايج عن', 'كل النتائج عن')+' «<bdi>'+esc(v.trim())+'</bdi>»</span><small>'+xPl(r.length, 'نتيجة واحدة', xW('نتيجتين', 'نتيجتان'), xW('نتايج', 'نتائج'), 'نتيجة')+'</small></a>'
    : '<p class="x-none">'+xW('مفيش نتيجة لـ', 'لا توجد نتائج لـ')+' «'+esc(v)+'». '+xW('جرّب اسم الأمر بالإنجليزي، زي', 'جرّب اسم الأمر بالإنجليزية، مثل')+' <bdi>grep</bdi>.</p>';
}
function xCloseSug(){ const b = xById('x-sug'); if (b && !b.hidden){ b.hidden = true; xById('x-q').setAttribute('aria-expanded', 'false'); } }
/* every result, grouped by course: #search/<words> */
async function xSearch(v){
  const box = xById('x-home'), q = xNrm(v);
  box.innerHTML = '<div class="x-rs"><p class="x-rsn">بيدوّر…</p></div>';
  xById('x-q').value = v;
  try { await xIndex(); } catch (e) { box.innerHTML = '<div class="x-rs"><h1>البحث محتاج نت أول مرة بس</h1><p class="x-rsn">وصّل النت وجرّب تاني.</p></div>'; return; }
  const w = q.split(/\s+/), r = q ? xIdx.filter(x => w.every(z => x.q.includes(z))) : [], by = {};
  r.forEach(x => { const o = by[x.k] = by[x.k] || {k: x.k, c: 0, u: [], l: []}; x.y === 0 ? o.c = 1 : x.y === 1 ? o.u.push(x) : o.l.push(x); });
  const K = Object.values(by).sort((a, b) => b.c - a.c || b.u.length * 3 + b.l.length - a.u.length * 3 - a.l.length);
  const li = x => '<li><a href="'+x.h+'"><b dir="'+(xAr(x.t) ? 'rtl' : 'ltr')+'">'+xHit(x.t, q)+'</b><span>'+xHit(x.d || '', q)+'</span></a></li>';
  box.innerHTML = '<div class="x-rs"><h1>'+(r.length ? xPl(r.length, 'نتيجة واحدة', 'نتيجتين', 'نتايج', 'نتيجة')+' عن' : 'مفيش نتيجة لـ')+' «<bdi>'+esc(v)+'</bdi>»</h1><p class="x-rsn">'+(r.length ? 'في '+xPl(K.length, 'كورس واحد', 'كورسين', 'كورسات', 'كورس')+'. البحث هنا في أسامي الدروس، وجوه كل كورس خانة بتدوّر في الشرح نفسه.' : 'جرّب اسم الأمر بالإنجليزي، زي grep.')+'</p>'+
    K.map(g => { g.l.sort((a, b) => b.qc.includes(q) - a.qc.includes(q)); return '<section class="x-rg"><a class="x-rgp" href="#'+g.k+'">'+xPic(g.k)+'<b>'+esc(tabName(g.k))+'</b><small>'+xLes(TAB_META[g.k].n)+'</small></a><div class="x-rgl">'+
      (g.u.length ? '<h2>وحدات</h2><ul>'+g.u.map(x => '<li><a href="'+x.h+'" data-xunit="'+x.k+'/'+x.i+'">'+xHit(x.t, q)+'</a></li>').join('')+'</ul>' : '')+
      (g.l.length ? '<h2>دروس '+g.l.length+'</h2><ul>'+g.l.slice(0, 8).map(li).join('')+'</ul>'+(g.l.length > 8 ? '<details><summary class="x-lk">باقي الدروس ('+(g.l.length - 8)+')'+xIcon('chev', 18)+'</summary><ul>'+g.l.slice(8).map(li).join('')+'</ul></details>' : '') : '')+
      (!g.u.length && !g.l.length ? '<p>الكورس نفسه بالاسم ده.</p>' : '')+'</div></section>'; }).join('')+'</div>';
}

/* ---------- a page the learner builds, live: the project's own solution in a sandboxed frame ---------- */
function xFindProj(k, ui, name){
  const same = p => xBare(p.t).trim() === name, cat = DATA[k][ui], P = c => (c.projects || []).map((p, j) => ({p, i: DATA[k].indexOf(c), j}));
  return P(cat || {}).find(x => same(x.p)) || DATA[k].flatMap(P).find(x => same(x.p));
}
async function xView(id){
  const s = xShot(id);
  if (!await tabReady(s[1])) return;
  const f = xFindProj(s[1], s[2], s[3]), n = SHOWS.length;
  if (!f) return enterTab(s[1]);
  projShowHTML(f.p);                                     // the same choice of file as the project's own button
  const page = SHOWS[n], ui = f.i;
  if (!page) return xUnit(s[1], ui, s[3]);
  const d = xById('x-view');
  d.innerHTML = '<div class="x-vh"><div><h2>'+esc(xDig(xBare(f.p.t)))+'</h2><p>'+esc(tabName(s[1]))+'، وحدة <button type="button" data-xunit="'+s[1]+'/'+ui+'" data-xproj="'+esc(s[3])+'">'+esc(xUnitName(DATA[s[1]][ui].t))+'</button></p></div>'+
    '<div class="x-seg" role="group" aria-label="عرض الشاشة"><button type="button" class="on" data-xw="">'+xIcon('desk', 18)+' كمبيوتر</button><button type="button" data-xw="390">'+xIcon('phone', 18)+' موبايل</button></div>'+
    '<button type="button" class="x-ib" data-xclose aria-label="اقفل">'+xIcon('x', 22)+'</button></div><div class="x-vb"><iframe title="'+esc(xBare(f.p.t))+'" sandbox="allow-scripts allow-forms"></iframe></div>';
  const fr = d.querySelector('iframe');
  if (page.rx){ fr.className = 'rx'; fr.rxCfg = page.rx; fr.srcdoc = RX_STUB; } else fr.srcdoc = liveFrame(page.code);
  d.showModal();
}

/* ---------- the course page ---------- */
// k the course drawn, open its open units, all every unit listed, back the unit to open next, last the lesson just left, keep redraw the list only
let xC = {k: '', open: new Set(), all: false, back: null, last: null, keep: false};
const xSeq = () => [...DATA[shell]].map((c, i) => [c, i]).sort((a, b) => a[0].l - b[0].l).flatMap(([c, i]) => c.items.map(it => [c, it, i]));
const xIsDone = c => store.get('done:'+shell+':'+c) === '1';
const xLv = {1: 'البداية', 2: 'المتوسط', 3: 'المتقدم'};
function xUnitBody(i, q){
  const cat = DATA[shell][i], nx = xC.next, todo = document.body.classList.contains('todo'), items = cat.items.filter(it => (!q || searchText(shell, it).includes(q)) && (!todo || q || !xIsDone(it[0])));
  const foot = q ? '' : unitFoot(cat, shell+'-c'+i), n = (cat.projects || []).length, about = q ? '' : preHTML(cat.pre)+unitHead(cat);
  return (cat.n && !q ? '<p>'+fmt(cat.n)+'</p>' : '')+
    '<ul class="x-ul">'+items.map(it => { const d = xIsDone(it[0]), now = it[0] === nx; return '<li><a href="#'+encodeURIComponent(shell)+'/'+encodeURIComponent(it[0])+'" data-open="'+esc(it[0])+'"'+(now ? ' class="nx" aria-current="step"' : '')+'><i>'+(d ? xIcon('check', 18) : '')+'</i><span><b>'+xBdi(it[0])+'</b>'+(it[1] ? '<em>'+esc(xDig(it[1]))+'</em>' : '')+'</span></a></li>'; }).join('')+'</ul>'+
    (about ? '<details class="x-more"><summary>'+xW('هتقدر تعمل إيه بعد الوحدة', 'ماذا ستستطيع أن تفعل بعد الوحدة')+' '+xIcon('chev', 18)+'</summary><div class="x-old">'+about+'</div></details>' : '')+
    (foot ? '<details class="x-more x-foot"><summary>'+(n ? (cat.lab ? xW('معمل الوحدة و ', 'تجهيز الوحدة و ') : '')+xDoes(shell, n, cat.projects.filter(p => p.test).length).join(xW(' و ', ' و'))+xW(' بحلولها', ' مع حلولها') : xW('معمل الوحدة', 'تجهيز الوحدة'))+' '+xIcon('chev', 18)+'</summary><div class="x-old">'+foot+'</div></details>' : '');
}
function xUnitRow(i, q){
  const c = DATA[shell][i], n = c.items.length, d = c.items.filter(it => xIsDone(it[0])).length, o = !!q || xC.open.has(i), hits = q ? c.items.filter(it => searchText(shell, it).includes(q)).length : 0;
  return '<li class="x-un'+(d === n ? ' dn' : '')+'" id="'+shell+'-c'+i+'"><h3><button type="button" aria-expanded="'+o+'" data-xu="'+i+'"><i class="x-no" aria-hidden="true">'+(d === n ? xIcon('check', 18) : i + 1)+'</i><b>'+esc(xDig(xBare(c.t)))+'</b>'+
    (q ? '<span>'+xLes(hits)+'</span>' : d === n ? '<span class="dnc">'+xW('خلصت', 'مكتملة')+'</span>' : '<span>'+(d ? d+' من '+xLes(n) : xLes(n))+(c.time ? '، '+esc(xDig(c.time)) : '')+'</span>')+xIcon('chev')+'</button></h3><div class="x-ub"'+(o ? '' : ' hidden')+'>'+(o ? xUnitBody(i, q) : '')+'</div></li>';
}
function xUnitList(q, rawQ){
  const todo = document.body.classList.contains('todo');
  const L = DATA[shell].map((c, i) => [c, i]).sort((a, b) => a[0].l - b[0].l).filter(([c]) => (!level || c.l === level) && (q ? c.items.some(it => searchText(shell, it).includes(q)) : !todo || c.items.some(it => !xIsDone(it[0])))).map(x => x[1]);
  if (!L.length) return q ? '<div class="empty">'+xW('مفيش نتيجة لـ', 'لا توجد نتيجة لـ')+' «'+esc(rawQ)+'» '+xW('في الكورس ده.', 'في هذه الدورة.')+'<span id="elsewhere"></span></div>' : '<p class="empty">'+xW('خلّصت كل اللي هنا.', 'أنهيت كل ما هنا.')+'</p>';
  // a long course opens with its first units and the ones that are open; the rest is one press away
  const cut = !q && !xC.all && L.length > 9, V = cut ? L.filter((i, n) => n < 8 || xC.open.has(i)) : L;
  return '<ul class="x-uns">'+V.map(i => xUnitRow(i, q)).join('')+'</ul>'+(L.length > V.length ? '<button type="button" class="x-lk x-mw" data-xall>'+xW('ورّي باقي الوحدات', 'اعرض باقي الوحدات')+' ('+(L.length - V.length)+')</button>' : '');
}
function xCanList(){
  const D = DATA[shell], pick = LOOK.can[shell] || D.map((c, i) => [c, i]).sort((a, b) => a[0].l - b[0].l).filter(([c]) => c.n).slice(0, 6).map(x => x[1]);
  return pick.filter(i => D[i]).map(i => '<li><a href="#'+shell+'" data-xunit="'+shell+'/'+i+'"><i class="x-cc">'+xIcon('check', 14)+'</i><b>'+esc(xUnitName(D[i].t))+'</b>'+(D[i].n ? '<em>'+esc(xClause(D[i].n))+'</em>' : '')+'</a></li>').join('');
}
const xTool = (id, t, s, on) => '<button type="button" class="x-rt" data-xp="'+id+'"'+(on === undefined ? '' : ' aria-pressed="'+on+'"')+'><b>'+t+'</b><span>'+s+'</span></button>';
function xReview(){
  const has = c => document.body.classList.contains(c), lang = isLang(shell), lv = [...new Set(DATA[shell].map(c => c.l))].sort();
  return '<div class="x-rev">'+(lang ? xTool('prBtn', 'تدرّب على كلمات الدروس', 'ألعاب على كلمات الدروس التي أنهيتها وجملها') : '')+
    xTool('fcBtn', xW('اختبرني', 'اختبر نفسك'), xW('بطاقات سريعة من الكورس، واللي بتنساه بيتكرر أكتر', 'بطاقات سريعة من الدورة، وما تنساه يتكرر أكثر'))+
    xTool('briefBtn', xW('شرح مختصر', 'شرح مختصر'), xW('الدرس في صفحة واحدة: الخلاصة والمثال بس', 'الدرس في صفحة واحدة: الخلاصة والمثال فقط'), has('brief'))+
    (lang ? '' : xTool('quizBtn', 'وضع المراجعة', 'بيخبّي الأمر والشرح، وانت تفتكره من الوصف', has('quiz')))+
    xTool('printBtn', xW('اطبع قايمة الدروس', 'اطبع قائمة الدروس'), xW('أو احفظها PDF', 'أو احفظها PDF'))+'</div>'+
    '<div class="x-exs x-old">'+lv.map(l => examHTML(l)).join('')+'</div>';
}
function xProjs(all){
  const S = LOOK.shots.filter(s => s[1] === shell).slice(0, 4);
  if (S.length) return '<div class="x-grid g4">'+S.map(xTile).join('')+'</div>';
  const big = DATA[shell].flatMap((c, i) => (c.projects || []).filter(p => p.lvl === 'كبير' || p.test).map(p => ({t: xBare(p.t), i, x: p.test}))), V = all ? big : big.slice(0, 8);
  return big.length ? '<ul class="x-pls">'+V.map(p => '<li><button type="button" data-xunit="'+shell+'/'+p.i+'" data-xproj="'+esc(p.t)+'"><i class="x-no" aria-hidden="true">'+(p.i + 1)+'</i><span><b>'+esc(xDig(p.t))+'</b><span>'+(isLang(shell) ? (p.x ? 'اختبار' : 'مهمة')+'، ' : '')+esc(xUnitName(DATA[shell][p.i].t))+'</span></span></button></li>').join('')+'</ul>'+(big.length > V.length ? '<button type="button" class="x-lk x-mw" data-xprojs>'+xW('باقي المشاريع', 'بقية المهام والاختبارات')+' ('+(big.length - V.length)+')</button>' : '') : '';
}
/* the course's cover at its full size, standing on the band; where people talk, a tap plays what they say */
function xScene(k){
  const [t, a] = LOOK.cover[k], V = LOOK.voice[k];
  if (!V) return '<div class="x-scene">'+xPic(k)+'</div>';
  return '<div class="x-scene"><span class="x-pic" data-c="'+k+'"><span class="x-win"><span class="xo xo-d">'+a.map((x, i) => '<p class="say" data-de="'+esc(x)+'" data-v="'+V[i]+'" data-l="'+langCode()+'"><button type="button" class="say-b" aria-label="'+(V.w || 'استمع')+': '+esc(x)+'">'+xIcon('play', 18)+'</button><span lang="'+langCode()+'">'+esc(x)+'</span></p>').join('')+'</span></span></span></div>';
}
function xGo(){
  const D = xSeq(), d = D.filter(x => xIsDone(x[1][0])).length, nx = D.find(x => !xIsDone(x[1][0]));
  return '<div class="x-go">'+(nx ? '<button type="button" class="x-btn" data-open="'+esc(nx[1][0])+'"><span>'+(d ? xW('كمّل', 'تابع') : 'ابدأ بـ')+' '+xBdi(nx[1][0])+'</span></button>'+(nx[1][1] ? '<span>'+esc(xDig(nx[1][1]))+'</span>' : '') : '<b>'+xW('خلّصت الكورس كله.', 'أنهيت الدورة كلها.')+'</b>')+'</div>';
}
function xSide(){
  const D = xSeq(), d = D.filter(x => xIsDone(x[1][0])).length, nx = D.find(x => !xIsDone(x[1][0])), n = D.length;
  return '<div class="x-scard"><h2>'+xW('مكانك في الكورس', 'موقعك في الدورة')+'</h2><p>'+(d ? xW('خلّصت', 'أنهيت')+' <b>'+d+'</b> من '+xLes(n) : xW('لسه مبدأتش: ', 'لم تبدأ بعد: ')+xLes(n)+' '+xW('مستنياك', 'في انتظارك'))+'</p>'+
    '<div class="x-map">'+DATA[shell].map((c, i) => { const m = c.items.length, f = c.items.filter(x => xIsDone(x[0])).length; return '<a href="#'+shell+'" data-xunit="'+shell+'/'+i+'" title="'+esc(xUnitName(c.t))+'" aria-label="'+esc(xUnitName(c.t))+'، '+f+' من '+m+'" style="flex-grow:'+m+'"'+(nx && c.items.includes(nx[1]) ? ' class="on"' : '')+'><i style="width:'+Math.round(f / m * 100)+'%"></i></a>'; }).join('')+'</div>'+
    (nx ? '<button type="button" class="x-nx" data-open="'+esc(nx[1][0])+'"><small>'+(d ? xW('اللي عليه الدور', 'التالي') : xW('أول درس', 'الدرس الأول'))+'</small><b>'+xBdi(nx[1][0])+'</b></button>' : '')+pplRateHTML(shell)+'</div>';
}
function xCourse(){
  const k = shell, D = DATA[k], P = xPath(k), pr = D.reduce((n, c) => n + (c.projects || []).length, 0), lang = isLang(k), projs = xProjs(false), lv = [...new Set(D.map(c => c.l))].sort(), about = xAbout(k);
  const why = typeof TAB_ABOUT !== 'undefined' && TAB_ABOUT[k] ? '<p class="x-abt"><b>'+esc(SHELLS[k].label)+(lang ? ': ' : ' يعني إيه؟ ')+'</b>'+fmt(TAB_ABOUT[k])+'</p>' : '';
  $('#list').innerHTML = '<div class="x x-cp" data-c="'+k+'"><div class="x-cwrap"><header class="x-chead">'+'<nav aria-label="مسار التنقل"><a href="#home">الرئيسية</a>'+xIcon('left', 16)+'<span>'+P[0]+'</span></nav>'+
      '<div class="x-cht1">'+xMark(k, 64)+'<h1>'+esc(tabName(k))+'</h1></div>'+(about ? '<p>'+esc(xDig(about))+'</p>' : '')+
      '<ul class="x-cst"><li>'+xIcon('layers')+xUnits(D.length)+'</li><li>'+xIcon('book')+xLes(D.reduce((n, c) => n + c.items.length, 0))+'</li>'+xDoes(k, pr, xSum(k, 4)).map((x, i) => '<li>'+xIcon(lang ? i ? 'check' : 'list' : 'tool')+x+'</li>').join('')+'</ul>'+xGo()+xScene(k)+'</header>'+
    '<div class="x-cmain"><div class="x-cbar"><div class="x-tabs" role="navigation" aria-label="'+xW('أقسام الصفحة', 'أقسام الصفحة')+'"><button type="button" class="on" data-xto="x-can">'+xW('هتتعلّم إيه', 'ماذا ستتعلّم')+'</button><button type="button" data-xto="x-content">المحتوى</button><button type="button" data-xto="x-rev">'+xW('راجع واختبر نفسك', 'راجع واختبر نفسك')+'</button>'+(projs ? '<button type="button" data-xto="x-proj">'+(lang ? 'المهام والاختبارات' : 'المشاريع')+'</button>' : '')+'</div></div>'+
      '<section id="x-can"><h2>'+xW('هتتعلّم إيه', 'ماذا ستتعلّم')+'</h2>'+why+'<ul class="x-can">'+xCanList()+'</ul></section>'+
      '<section id="x-content"><div class="x-cth"><h2>'+xW('محتوى الكورس', 'محتوى الدورة')+'</h2><label class="x-lbl"><input type="checkbox" id="x-left"'+(document.body.classList.contains('todo') ? ' checked' : '')+'><span>'+xW('اللي فاضل بس', 'ما لم أكمله فقط')+'</span></label>'+
        (lv.length > 1 ? '<div class="x-seg" role="group" aria-label="المستوى">'+[0, ...lv].map(v => '<button type="button" class="lv" data-l="'+v+'" aria-pressed="'+(v === level)+'">'+(v ? xLv[v] || v : 'الكل')+'</button>').join('')+'</div>' : '')+'</div>'+
        '<div class="x-cqs"><span class="x-si">'+xIcon('search')+'</span><input type="search" class="x-cq" id="x-cq" value="'+esc($('#q').value)+'" placeholder="'+xW('دوّر جوه شرح دروس الكورس ده', 'ابحث داخل شرح دروس هذه الدورة')+'" aria-label="'+xW('دوّر جوه شرح دروس الكورس ده', 'ابحث داخل شرح دروس هذه الدورة')+'"></div>'+
        '<div id="x-ulist"></div></section>'+
      '<section id="x-rev"><h2>'+xW('راجع واختبر نفسك', 'راجع واختبر نفسك')+'</h2>'+xReview()+'</section></div>'+
    '<aside class="x-cside" aria-label="'+xW('مكانك في الكورس', 'موقعك في الدورة')+'">'+xSide()+'</aside></div>'+
    (projs ? '<section class="x-sec" id="x-proj"><div class="x-shd"><h2>'+xW('مشاريع هتبنيها', 'مهام واختبارات')+'</h2></div><div id="x-pjs">'+projs+'</div></section>' : '')+'</div>';
  const oc = [...new Set([...P[1], 'css', 'bash', 'js', 'git', 'docker'])].filter(x => x !== k), at = P[1].indexOf(k);
  // the neighbours after this course in its path come first
  const four = [...P[1].slice(at + 1), ...oc].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  xById('x-after').innerHTML = '<section class="x-sec" data-c="'+k+'"><div class="x-shd"><h2>'+xW('كورسات تانية', 'دورات أخرى')+'</h2></div><div class="x-grid x-oc">'+four.map(xCard).join('')+'</div></section>';
  pplStars(k);
}
renderMap = function(q, rawQ){
  LP = null; document.body.classList.remove('lp-on');
  const keep = xC.keep, fresh = xC.k !== shell, was = !fresh && xC.back === null && !q ? xC.last : null, back = xC.back !== null ? xC.back : was || null, nx = xSeq().find(x => !xIsDone(x[1][0]));
  if (fresh) xC = {k: shell, open: new Set(), all: false, back: null, last: null};
  xC.next = nx && nx[1][0];
  if (back !== null){ const i = typeof back === 'number' ? back : DATA[shell].findIndex(c => c.items.some(it => it[0] === back)); if (i >= 0) xC.open.add(i); }
  else if (fresh && !xC.open.size) xC.open.add(nx ? nx[2] : 0);
  xC.back = xC.last = null;
  if (!keep) xTop();
  const page = document.querySelector('#list > .x-cp');
  if (!page || page.dataset.c !== shell || back !== null || !q && !keep) xCourse();
  xC.keep = false;
  xAll('.x-cp .lv').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === level));
  xById('x-ulist').innerHTML = xUnitList(q, rawQ);
  if (q && xById('elsewhere')) searchElsewhere(q);
  $('#toc').hidden = true; $('#lbar').hidden = true;
  document.title = tabName(shell)+' | Road maps';
  // back from a lesson: its row is the one the reader looks for
  const row = was && xAll('#x-ulist [data-open]').find(a => a.dataset.open === was);
  if (row) row.scrollIntoView({block: 'center', inline: 'nearest'});
  xSpy();
};
backToMap = function(to){
  const m = to && /-c(\d+)$/.exec(to), c = openCmd;
  openCmd = null; pushNext = true; xC.back = m ? +m[1] : null; if (!m) xC.last = c;
  render();
  if (m && xById(to)) xById(to).scrollIntoView({block: 'start'});
};
/* open a course on one of its units, and (with a name) on that project inside it */
async function xUnit(k, i, proj){
  if (xById('x-view').open) xById('x-view').close();
  if (!await tabReady(k)) return;
  if (level && DATA[k][i] && DATA[k][i].l !== level){ level = 0; markLevel(); }
  xC.back = i; $('#q').value = ''; pushNext = true;
  if (atHome || shell !== k || openCmd) setShell(k); else render();
  const li = xById(k+'-c'+i);
  if (!li) return;
  const f = proj && li.querySelector('.x-foot');
  if (f){
    f.open = true;
    const p = [...f.querySelectorAll('.projlist > li')].find(x => { const b = x.querySelector(':scope > b'); return b && b.textContent.trim() === proj.trim(); });
    if (p) return p.scrollIntoView({block: 'start'});
  }
  li.scrollIntoView({block: 'start'});
}
/* the tab under the course's name follows the scroll */
function xSpy(){
  const B = xAll('.x-cbar [data-xto]');
  if (!B.length) return;
  let on = B[0];
  B.forEach(b => { const s = xById(b.dataset.xto); if (s && s.getBoundingClientRect().top < 220) on = b; });
  B.forEach(b => b.classList.toggle('on', b === on));
}

/* ---------- footer ---------- */
function xFoot(){
  xById('x-foot').innerHTML = '<div class="x-fb"><a class="x-brand" href="#home">'+xLogo+'<span dir="ltr">Road maps</span></a><p data-ms="دورات البرمجة واللغات من Learn Up.">كورسات البرمجة واللغات من Learn Up.</p><button type="button" class="x-lk" data-xtop data-ms="ارجع إلى الأعلى">ارجع لفوق</button></div>'+
    (pplOn() ? '<p class="p-foot"><button type="button" class="x-lk" data-pmsg="idea" data-ms="أرسل اقتراحًا أو مشكلة">ابعت اقتراح أو مشكلة</button><span data-ms="نعدّ الزوار والدروس برقم عشوائي، من دون اسم أو مكان. ومن يدخل بحسابه يرى صاحب الموقع اسمه وبريده وتقدّمه.">بنعدّ الزوار والدروس برقم عشوائي، من غير اسم ولا مكان. واللي يدخل بحسابه، صاحب الموقع بيشوف اسمه وإيميله وتقدّمه.</span></p>' : '')+
    '<div class="x-fg">'+LOOK.paths.map(p => '<div><h2>'+p[0]+'</h2><ul>'+p[1].map(k => '<li><a href="#'+k+'">'+esc(tabName(k))+'</a></li>').join('')+'</ul></div>').join('')+'</div>';
}

/* ---------- the lesson: the explanation on one side, what you do with your hands on the other ----------
   steps.js calls lookSplit once the article is cut into steps. A programming lesson's exercises (the auto-checked one, the drills, «جرّب») leave the
   line of steps and stay beside the explanation from the first step; in a language lesson each exercise sits beside the text it is about. */
function lookSplit(steps, lang){
  if (!lang){
    if (!steps.some(s => s.kind === 'practice' || s.kind === 'check')) return null;
    const out = ['check', 'practice', 'try'].map(k => steps.find(s => s.kind === k)).filter(Boolean);
    out.forEach(s => steps.splice(steps.indexOf(s), 1));
    return out;
  }
  const name = s => /^القاعدة/.test(s.title) ? 'تدرّب على هذه القاعدة' : /^(استمع|اسمع|المحادثة)/.test(s.title) ? 'تدرّب على ما سمعت' : s.kind === 'words' ? 'تدرّب على الكلمات' : s.kind === 'read' ? 'تدرّب على النص' : 'تدرّب على هذا الجزء';
  let on = null;
  [...steps].forEach(s => {
    if (['hear', 'dictate', 'speak', 'intro', 'sum', 'practice', 'try', 'yt', 'done'].includes(s.kind)){ on = s.kind === 'hear' ? s : null; return; }
    const ex = [...s.el.children].filter(n => n.matches('.de-quiz, .de-order, .de-fill'));
    if (!ex.length){ on = s; return; }
    // nothing but exercises and a line that introduces them: it belongs to the section before it
    const own = ex.length === s.el.children.length || [...s.el.children].every(n => ex.includes(n) || n.tagName === 'P' && n.textContent.length < 160);
    if (own){ if (on){ (on.work = on.work || []).push(s); steps.splice(steps.indexOf(s), 1); } return; }
    const el = document.createElement('section');
    el.append(...ex);
    s.el.classList.remove('lp-'+s.kind); s.kind = /^القاعدة/.test(s.title) ? 'rule' : lpKind(s.el); s.el.classList.add('lp-'+s.kind);
    el.className = 'lp-step lp-fill';
    s.work = [{kind: 'fill', title: name(s), el}];
    on = s;
  });
  return null;
}
const xWork = () => LP.work || LP.steps[LP.at].work || [];
function xPlayer(){
  const {art, steps, cat} = LP, lp = art.querySelector('.lp'), lang = isLang(shell), c = art.dataset.c, it = cat.items.find(x => x[0] === c), top = lp.querySelector('.lp-top'), foot = lp.querySelector('.lp-foot');
  const btn = (cls, ic, t) => '<button type="button" class="x-ib '+cls+'" aria-label="'+t+'" title="'+t+'">'+(ic ? xIcon(ic, 21) : '')+'</button>';
  lp.classList.add('x-lp'); lp.dataset.c = shell;
  // the bar: back to the course, contents, the course's mark, the lesson, today's points, the look, one page
  top.querySelector('.lp-x').innerHTML = xIcon('right', 22);
  top.querySelector('.lp-x').insertAdjacentHTML('afterend', '<button type="button" class="x-con" aria-expanded="false">'+xIcon('list', 20)+'<span>المحتوى</span></button>'+xMark(shell, 34)+
    '<div class="x-ttl"><b'+(lang ? ' lang="'+langCode()+'"' : '')+(/[ء-ي]/.test(c) ? '' : ' dir="ltr"')+'>'+xBdi(c)+'</b>'+(it[1] ? '<span>'+esc(xDig(it[1]))+'</span>' : '')+'</div>');
  top.querySelector('.lp-full').innerHTML = xIcon('page', 21);
  top.querySelector('.lp-full').insertAdjacentHTML('beforebegin', btn('x-th', '', ''));
  foot.querySelector('.lp-back').after(top.querySelector('.lp-n'));
  // the reading pane, the divider, the working pane
  const read = document.createElement('div');
  read.className = 'x-read'; lp.querySelector('.lp-body').before(read); read.append(lp.querySelector('.lp-body'), foot);
  lp.insertAdjacentHTML('beforeend', '<div class="x-div" role="separator" tabindex="0" aria-orientation="vertical" aria-label="'+xW('كبّر الشرح أو التمارين', 'غيّر عرض الشرح والتمارين')+'" aria-valuemin="30" aria-valuemax="70"></div>'+
    '<div class="x-work"><div class="x-tabs x-wt" role="tablist"></div><div class="x-wb"></div></div><div class="x-lsw"><button type="button" data-xside="read">الشرح</button><button type="button" data-xside="work"></button></div><div class="x-lscr"></div>');
  const box = lp.querySelector('.x-wb');
  [...(LP.work || []), ...steps.flatMap(s => s.work || [])].forEach(w => {
    if (lang) w.el.querySelectorAll('.de-words').forEach(lpCards);
    w.el.hidden = true; box.appendChild(w.el);
  });
  // contents: this lesson's steps, its unit's lessons, and the way to the rest of the course
  const side = lp.querySelector('.lp-side');
  side.insertAdjacentHTML('beforeend', '<p class="x-lh"><b>'+esc(xDig(xBare(cat.t)))+'</b><small>'+cat.items.filter(x => xIsDone(x[0])).length+' من '+cat.items.length+'</small></p><ul class="x-lul">'+cat.items.map(x =>
    '<li><button type="button" data-open="'+esc(x[0])+'"'+(x[0] === c ? ' class="on" aria-current="true"' : '')+'><i>'+(xIsDone(x[0]) ? xIcon('check', 18) : '')+'</i><span>'+xBdi(x[0])+'</span></button></li>').join('')+'</ul><button type="button" class="x-lall">'+xW('كل وحدات الكورس', 'كل وحدات الدورة')+'</button>');
  const w = +(store.get('x:split') || 0);
  if (w) xSplit(w, lp);
  xThemeIcon();
  lp.classList.toggle('x-norail', store.get('x:rail') === '0');
  lp.querySelector('.x-con').setAttribute('aria-expanded', xRail());
  LP.side = 'read'; LP.seen = new Set();
  xStep();
}
function xSplit(w, lp = LP.art.querySelector('.lp')){
  w = Math.max(30, Math.min(70, Math.round(w)));
  lp.style.setProperty('--s', w / 100); lp.querySelector('.x-div').setAttribute('aria-valuenow', w);
  return w;
}
function xSide1(side){ LP.side = side; const lp = LP.art.querySelector('.lp'); lp.dataset.side = side; if (side === 'work') LP.seen.add(LP.work ? 'all' : LP.at); xAll('[data-xside]', lp).forEach(b => b.setAttribute('aria-pressed', b.dataset.xside === side)); }
function xWorkTab(i){
  const lp = LP.art.querySelector('.lp'), L = xWork();
  xAll('.x-wb > *', lp).forEach(e => { e.hidden = !L[i] || e !== L[i].el; });
  xAll('.x-wt button', lp).forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  lp.querySelector('.x-wb').scrollTop = 0;
}
/* after every move between steps: the pane beside it, and each pane back at its top */
function xStep(){
  const lp = LP && LP.art.querySelector('.x-lp');
  if (!lp || !lp.querySelector('.x-read')) return;
  const L = xWork(), s = LP.steps[LP.at], under = isLang(shell) && xPhone(), one = !L.length || s.kind === 'done' || under, names = {check: 'تمرين بيتصحح لوحده', practice: 'التمارين', try: 'جرّب على جهازك'};
  lp.classList.toggle('x-one', one);
  // on a phone a section's exercises come right under it
  if (isLang(shell)) L.forEach(w => { const to = under ? s.el : lp.querySelector('.x-wb'); if (w.el.parentNode !== to){ to.appendChild(w.el); w.el.hidden = !under; LP.shown = null; } });
  if (under) L.forEach(w => { w.el.hidden = false; });
  else if (LP.shown !== L){
    LP.shown = L;
    lp.querySelector('.x-wt').innerHTML = L.map((w, i) => '<button type="button" role="tab" data-xwt="'+i+'">'+esc(names[w.kind] || lpMsaS(w.title))+'</button>').join('');
    xWorkTab(0);
  }
  lp.querySelector('[data-xside="work"]').textContent = LP.work ? 'التمارين' : 'التمارين'+(L.length > 1 ? ' ('+L.length+')' : '');
  xSide1('read');
  lp.querySelector('.lp-body').scrollTop = 0;
}
const xWide = () => matchMedia('(min-width: 1241px)').matches, xRail = () => xWide() && store.get('x:rail') !== '0';
function xDrawer(on){ const lp = LP && LP.art.querySelector('.x-lp'); if (!lp) return; lp.classList.toggle('x-open', on); lp.querySelector('.x-con').setAttribute('aria-expanded', on); if (on){ const c = lp.querySelector('.lp-side .on button, .lp-side button.on'); if (c) c.focus({preventScroll: true}); } }

/* ---------- wiring ---------- */
const xAcct = xById('acct');
{
  const ss = setShell, rr = renderReader, r0 = render, gh = goHome, lb = lpBuild, lg = lpGo, xp = lpXP;
  setShell = function(s, cmd){
    if (!xC.stay) $('#q').value = '';
    xC.stay = false;
    document.body.dataset.c = s;
    ss(s, cmd);
    window.scrollTo(0, 0);
  };
  render = function(){
    // a lesson opened by its link can't be hidden by a level chosen earlier
    const cat = !atHome && DATA[shell] && openCmd && catOf(openCmd);
    if (cat && level && cat.l !== level){ level = 0; markLevel(); }
    r0();
  };
  renderReader = function(){
    rr();
    xC.last = openCmd; xC.k = xC.k || shell;
    document.title = xDig(openCmd)+' | '+tabName(shell)+' | Road maps';
    if (!LP) xTop();
  };
  lpBuild = function(){ lb(); if (LP && !LP.art.querySelector('.x-lp')) xPlayer(); };
  lpGo = function(i, quiet){ lg(i, quiet); xStep(); };
  lpXP = function(n, at){ xp(n, at); xAll('.x-tprog').forEach(b => { b.innerHTML = xRing(34)+'<span class="x-tt"><b>'+xToday()+' من '+LP_GOAL+'</b><small>'+xW('نقط النهارده', 'نقاط اليوم')+'</small></span>'; }); };
  goHome = function(){
    const m = /^#search\/(.+)/.exec(location.hash);
    LP = null; xC.last = null; $('#q').value = '';
    document.body.classList.remove('lp-on', 'reading'); delete document.body.dataset.c; delete document.body.dataset.page;
    const pg = /^#(me|admin)$/.exec(location.hash);
    if (pg){ openCmd = null; setHome(true); hashMine = location.hash; xTop(); xHomePage(pg[1]); window.scrollTo(0, 0); return; }
    if (m){ openCmd = null; setHome(true); hashMine = location.hash; xTop(); xSearch(decodeURIComponent(m[1])); window.scrollTo(0, 0); }
    else { gh(); xTop(); xHome(); }
    document.title = 'Road maps: مسارات تعلّم كاملة بالمصري';
  };
  // the older sections under a course: the setup box joins them
  document.querySelector('main.shell').after(xById('tabLab'));
  // the task table and the challenges are long: each is one row until it is opened
  ['compare', 'missions'].forEach(id => { const b = xById(id), d = document.createElement('details'), m = document.createElement('summary'); d.className = 'lab'; m.append(b.querySelector('h2')); d.append(m, ...b.childNodes); b.append(d); });
  // each course's hue, from js/look-data.js
  const st = document.createElement('style');
  st.textContent = Object.entries(LOOK.hue).map(([k, [h, l, c, m, ink]]) => '[data-c='+k+']{--hue:'+h+(l ? ';--ml:'+l : '')+(c ? ';--mc:'+c : '')+(m ? ';--cm:'+m : '')+(ink ? ';--mki:#2b2611' : '')+'}').join('');
  document.head.appendChild(st);
  xFoot();
}

/* ---------- clicks, keys, search box ---------- */
document.addEventListener('click', e => {
  const c = s => e.target.closest(s);
  // a lesson's row is a real link: Ctrl or the middle button opens it in a new tab
  if ((e.ctrlKey || e.metaKey) && c('a[data-open], a[data-xunit]')) return e.stopPropagation();
  if (c('.lv')) xC.keep = true;
  if (c('#elsewhere [data-go]')) xC.stay = true;
  // on a phone the exercises are a screen of their own: «كمّل» passes by them once instead of over them
  if (LP && c('.lp-next') && xPhone() && LP.side === 'read' && xWork().length && LP.steps[LP.at].kind !== 'done' && !LP.seen.has(LP.work ? 'all' : LP.at) && (!LP.work || LP.at === LP.steps.length - 2)){ e.stopPropagation(); xSide1('work'); }
}, true);
document.addEventListener('click', e => {
  const c = s => e.target.closest(s); let b;
  if (b = c('[data-xunit]')){ e.preventDefault(); const [k, i] = b.dataset.xunit.split('/'); xCloseSug(); xPop('x-mega', false); xUnit(k, +i, b.dataset.xproj); return; }
  if (c('.x-exp')) return xPop('x-mega', xById('x-mega').hidden);
  if (c('.x-avatar') || c('.x-tprog')) return xPop('x-me', xById('x-me').hidden);
  if (b = c('[data-xmp]')){ xMp = +b.dataset.xmp; xMc = LOOK.paths[xMp][1][0]; xMega(); xById('x-mega').querySelector('[data-xmp="'+xMp+'"]').focus(); return; }
  if (c('.x-th')){ const t = xDark() ? 'light' : 'dark'; store.set('theme', t); applyTheme(t); xThemeIcon(); return; }
  if (b = c('[data-xq]')){ xById('x-q').value = b.dataset.xq; xById('x-q').focus(); xSuggest(); return; }
  if (c('[data-xtop]')) return window.scrollTo({top: 0, behavior: xCalm() ? 'auto' : 'smooth'});
  if (b = c('[data-xto]')) return xById(b.dataset.xto).scrollIntoView({behavior: xCalm() ? 'auto' : 'smooth', block: 'start'});
  if (c('[data-xmore]')){ xById('x-row').classList.add('all'); xAll('#x-row .x-card')[4].focus(); return; }
  if (b = c('[data-xview]')) return xView(+b.dataset.xview);
  if (c('[data-xclose]') || e.target.id === 'x-view') return xById('x-view').close();
  if (b = c('[data-xw]')){ xAll('[data-xw]').forEach(x => x.classList.toggle('on', x === b)); xById('x-view').querySelector('iframe').style.maxWidth = b.dataset.xw ? b.dataset.xw+'px' : ''; return; }
  if (b = c('[data-xtabs] [role=tab]')) return xTab(b);
  if (b = c('[data-xu]')){
    const i = +b.dataset.xu, o = b.getAttribute('aria-expanded') !== 'true', p = b.closest('.x-un').querySelector('.x-ub'), q = normAr($('#q').value.trim());
    o ? xC.open.add(i) : xC.open.delete(i);
    if (o && !p.innerHTML) p.innerHTML = xUnitBody(i, q);
    b.setAttribute('aria-expanded', o); p.hidden = !o; return;
  }
  if (c('[data-xall]')){ xC.all = true; xById('x-ulist').innerHTML = xUnitList('', ''); return; }
  if (c('[data-xprojs]')){ xById('x-pjs').innerHTML = xProjs(true); return; }
  if (b = c('[data-xp]')){ xPop('x-me', false); xById(b.dataset.xp).click(); const m = {briefBtn: 'brief', quizBtn: 'quiz'}[b.dataset.xp]; if (m) b.setAttribute('aria-pressed', document.body.classList.contains(m)); return; }
  if (c('#x-sug a')) xCloseSug();
  if (c('#x-mega a, #x-me a')){ xPop('x-mega', false); }
  if (c('.x-con') && xWide()){ const on = store.get('x:rail') === '0'; store.set('x:rail', on ? '1' : '0'); c('.x-lp').classList.toggle('x-norail', !on); c('.x-con').setAttribute('aria-expanded', on); return; }
  if (c('.x-con')) return xDrawer(!c('.x-lp').classList.contains('x-open'));
  if (c('.x-lscr') || c('.lp-side [data-step]')) return xDrawer(false);
  if (c('.x-lall')){ xDrawer(false); return openOutline(); }
  if (b = c('[data-xwt]')) return xWorkTab(+b.dataset.xwt);
  if (b = c('[data-xside]')) return xSide1(b.dataset.xside);
});
function xTab(b){
  const t = b.closest('[data-xtabs]');
  xAll('[role=tab]', t).forEach(x => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
  b.focus({preventScroll: true});
  if (t.dataset.xtabs === 'path'){ xHp = +b.dataset.i; xById('x-row').classList.remove('all'); xById('x-row').innerHTML = xPathRow(xHp); }
}
document.addEventListener('change', e => { if (e.target.id === 'x-left'){ xById('todoBtn').click(); xC.keep = true; render(); } });
let xTm, xMt;
document.addEventListener('input', e => {
  if (e.target.id === 'x-q') return void xSuggest();
  if (e.target.id !== 'x-cq') return;
  $('#q').value = e.target.value;
  clearTimeout(xTm); xTm = setTimeout(() => { if (xById('x-cq')){ xC.keep = true; render(); } }, 140);
});
document.addEventListener('submit', e => {
  if (!e.target.closest('.x-srch')) return;
  e.preventDefault();
  const v = xById('x-q').value.trim(), a = xAll('#x-sug .x-sr')[xSel];
  if (!v && !a) return;
  xById('x-q').blur(); xCloseSug();
  if (a) a.click(); else location.hash = '#search/'+encodeURIComponent(v);
});
document.addEventListener('focusin', e => {
  if (e.target.id === 'x-q') xSuggest();
  const a = e.target.closest('[data-xmc]'); if (a && a.dataset.xmc !== xMc) xSetMc(a.dataset.xmc);
});
// the menu follows the mouse, but waits a moment so a diagonal move does not switch it
document.addEventListener('mouseover', e => {
  const a = e.target.closest('[data-xmc], [data-xmp]');
  clearTimeout(xMt);
  if (a) xMt = setTimeout(() => {
    if (a.dataset.xmp !== undefined && +a.dataset.xmp !== xMp){ xMp = +a.dataset.xmp; xMc = LOOK.paths[xMp][1][0]; xMega(); }
    else if (a.dataset.xmc && a.dataset.xmc !== xMc) xSetMc(a.dataset.xmc);
  }, 110);
});
// open panels close as soon as the press or the focus lands outside them
const xAway = t => { if (!t.closest || !xById('x-mega')) return;
  if (!xById('x-mega').hidden && !t.closest('#x-mega, .x-exp')) xPop('x-mega', false);
  if (!xById('x-me').hidden && !t.closest('#x-me, .x-avatar, .x-tprog')) xPop('x-me', false);
  if (!t.closest('.x-srch, [data-xq]')) xCloseSug(); };
document.addEventListener('pointerdown', e => xAway(e.target), true);
document.addEventListener('focusin', e => xAway(e.target), true);
document.addEventListener('keydown', e => {
  const typing = e.target.closest && e.target.closest('input, textarea, select, [contenteditable], dialog[open]'), stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (e.target.id === 'x-q' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')){
    const o = xAll('#x-sug .x-sr'); if (!o.length) return;
    e.preventDefault(); xSel = (xSel + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length; o.forEach((x, i) => x.classList.toggle('on', i === xSel)); o[xSel].scrollIntoView({block: 'nearest'}); return;
  }
  if (e.key === 'Escape'){
    if (LP && LP.art.querySelector('.x-open')){ stop(); xDrawer(false); LP.art.querySelector('.x-con').focus(); return; }
    const m = xById('x-mega') && !xById('x-mega').hidden, u = xById('x-me') && !xById('x-me').hidden;
    if (e.target.id === 'x-q'){ xCloseSug(); e.target.blur(); return stop(); }
    if (m || u){ stop(); xPop('x-mega', false); document.querySelector(m ? '.x-exp' : '.x-avatar').focus(); }
    return;
  }
  if (!typing && (e.code === 'Slash' || e.key === '/' || e.key === 'ظ') && !document.body.classList.contains('lp-on') && !$('#fc').open){ stop(); xById('x-q').focus(); return; }
  const dir = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0, t = e.target.closest && e.target.closest('[role=tab]');
  if (!dir || typing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (t){ const l = xAll('[role=tab]', t.parentNode), n = l[(l.indexOf(t) + dir + l.length) % l.length]; stop(); t.dataset.xwt !== undefined ? (xWorkTab(+n.dataset.xwt), n.focus()) : xTab(n); return; }
  if (e.target.matches && e.target.matches('.x-div')){ stop(); store.set('x:split', String(xSplit((+e.target.getAttribute('aria-valuenow') || 50) + dir * 4))); return; }
  // inside a lesson the arrows move between its steps, never to another lesson
  if (LP && !$('#outline').open){ stop(); lpGo(LP.at + dir); }
}, true);
/* the divider between the two panes */
document.addEventListener('pointerdown', e => {
  const d = e.target.closest('.x-div');
  if (!d || !LP) return;
  const lp = d.closest('.lp'), r = lp.getBoundingClientRect(), rail = xRail() ? 272 : 0, at = x => (r.right - rail - x) / (r.width - rail) * 100;
  let w = 0;
  d.setPointerCapture(e.pointerId); lp.classList.add('x-drag');
  const mv = v => { w = xSplit(at(v.clientX), lp); }, up = () => { d.removeEventListener('pointermove', mv); lp.classList.remove('x-drag'); if (w) store.set('x:split', String(w)); };
  d.addEventListener('pointermove', mv); d.addEventListener('pointerup', up, {once: true}); d.addEventListener('pointercancel', up, {once: true});
});
let xSp = 0;
addEventListener('scroll', () => { if (!xSp) xSp = requestAnimationFrame(() => { xSp = 0; xSpy(); }); }, {passive: true});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', xThemeIcon);
/* on paper a course is its full list of lessons */
addEventListener('beforeprint', () => { if (!atHome && !openCmd && DATA[shell]) xById('x-ulist').innerHTML = '<ul class="x-uns">'+DATA[shell].map((c, i) => { xC.open.add(i); return xUnitRow(i, ''); }).join('')+'</ul>'; });
addEventListener('afterprint', () => { if (!atHome && !openCmd && DATA[shell]){ xC.open = new Set(); xC.keep = true; render(); } });

/* app.js may have drawn the first page before this file loaded: draw it again in the new look */
if (typeof TAB_META[fromHash] === 'undefined' && fromHash === 'search' && fromCmd){ try { history.replaceState(null, '', '#search/'+encodeURIComponent(fromCmd)); } catch (e) {} }
if (/^(me|admin)$/.test(fromHash)){ try { history.replaceState(null, '', '#'+fromHash); } catch (e) {} }
if (atHome) goHome();
else if (DATA[shell] && document.body.dataset.shell === shell && xById('list').innerHTML) setShell(shell, openCmd);
