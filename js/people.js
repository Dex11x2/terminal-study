/* ---------- people: the reader's own page (#me), ratings, messages to the owner, counting visitors, and the owner's page (#admin) ----------
   #me is built from what is on the device, so it works with no account and with no network. The rest talks to supabase/admin.sql through
   small functions; who may read what is decided there, in Postgres: this file only hides what a visitor has no use for.
   A visitor is a random number kept in their browser. Browsers that ask not to be tracked are not counted, and neither is the owner. */
const PPL = {
  on: false,   // turned on once supabase/admin.sql has run on the project; «?login=1» turns it on before that, for testing
};
const pplOn = () => /^https?:$/.test(location.protocol) && (PPL.on || new URLSearchParams(location.search).has('login') || SB_LS.get('sb:try') === '1');
const pplOwner = () => SB_LS.get('ppl:me') === '1';
function pplVid(){
  let v = SB_LS.get('ppl:vid');
  if (!v){ const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128; v = [...b].map(x => x.toString(16).padStart(2, '0')).join('').replace(/(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-'); SB_LS.set('ppl:vid', v); }
  return v;
}
/* a function of the database: with the reader's own token when they signed in, as a visitor otherwise */
async function pplRpc(name, body = {}, opt = {}){
  let t = null; try { t = await sbToken(); } catch (e) {}
  const r = await fetch(SB.url + '/rest/v1/rpc/' + name, {method: 'POST', ...opt, headers: {apikey: SB.key, 'Content-Type': 'application/json', ...(t ? {Authorization: 'Bearer ' + t} : {})}, body: JSON.stringify(body)});
  const j = await r.json().catch(() => null);
  if (!r.ok) throw Object.assign(new Error(j && j.message || 'HTTP ' + r.status), {status: r.status, code: j && j.code});
  return j;
}

/* ---------- counting: once when the site opens, then once a minute while someone is really there ---------- */
let pplMoved = Date.now(), pplSent = '';
const pplCount = () => pplOn() && !pplOwner() && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1';
function pplBeat(sec){
  if (!pplCount()) return;
  const b = {p_vid: pplVid(), p_sec: sec};
  if (!atHome && TAB_META[shell]){ b.p_tab = shell; b.p_done = Math.min(xDoneAll()[shell] || 0, TAB_META[shell].n); b.p_total = TAB_META[shell].n; if (openCmd) b.p_cmd = openCmd.slice(0, 200); }
  pplSent = shell + openCmd;
  pplRpc('beat', b, {keepalive: true}).catch(() => {});
}
['pointerdown', 'keydown', 'scroll'].forEach(t => addEventListener(t, () => { pplMoved = Date.now(); }, {passive: true, capture: true}));
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - pplMoved > 180000) return;
  // the time spent inside lessons is the reader's own (their page shows it), with or without an account
  if (openCmd) store.set('lp:sec:' + day(), String(lpNum('lp:sec:' + day()) + 60));
  pplBeat(60);
}, 60000);
setTimeout(() => pplBeat(0), 4000);
// a new lesson: tell where the reader is, once they stayed on it a little
setInterval(() => { if (openCmd && document.visibilityState === 'visible' && pplSent !== shell + openCmd) pplBeat(0); }, 15000);

/* ---------- a message to the owner ---------- */
const PPL_KIND = {fix: ['غلطة أو حاجة مش واضحة', 'خطأ أو شيء غير واضح'], idea: ['اقتراح', 'اقتراح'], course: ['كورس عايزه', 'دورة أريدها'], other: ['حاجة تانية', 'شيء آخر']};
function pplMsg(kind = 'idea', tab = '', cmd = ''){
  let d = xById('x-msg');
  if (!d){ d = document.createElement('dialog'); d.id = 'x-msg'; d.className = 'x'; document.body.append(d); }
  const ms = xMsa() ? 1 : 0;
  d.innerHTML = '<form method="dialog"><div class="p-mh"><h2>'+xW('قولّنا', 'أخبرنا')+'</h2><button type="button" class="x-ib" data-pclose aria-label="'+xW('اقفل', 'أغلق')+'">'+xIcon('x', 20)+'</button></div>'+
    '<div class="p-kinds" role="radiogroup" aria-label="'+xW('نوع الرسالة', 'نوع الرسالة')+'">'+Object.entries(PPL_KIND).map(([k, t]) => '<label><input type="radio" name="kind" value="'+k+'"'+(k === kind ? ' checked' : '')+'><span>'+t[ms]+'</span></label>').join('')+'</div>'+
    (cmd ? '<p class="p-at">'+xW('عن درس', 'عن درس')+' <b>'+xBdi(cmd)+'</b>'+xW(' في كورس ', ' في دورة ')+esc(tabName(tab))+'</p>' : '')+
    '<label class="p-f"><span>'+xW('رسالتك', 'رسالتك')+'</span><textarea name="body" rows="5" maxlength="2000" required dir="auto"></textarea></label>'+
    '<label class="p-f"><span>'+xW('إيميلك أو رقمك لو عايز رد (اختياري)', 'بريدك أو رقمك إن أردت ردًّا (اختياري)')+'</span><input name="contact" maxlength="200" dir="auto" autocomplete="email"></label>'+
    '<p class="p-note" role="status"></p><div class="p-act"><button type="submit" class="x-btn">'+xW('ابعت', 'أرسل')+'</button></div></form>';
  d.dataset.tab = tab; d.dataset.cmd = cmd;
  d.oninput = () => { const n = d.querySelector('.p-note'); if (n && n.classList.contains('bad')){ n.textContent = ''; n.className = 'p-note'; } };
  d.showModal(); d.querySelector('textarea').focus();
}
document.addEventListener('submit', async e => {
  const d = e.target.closest('#x-msg'); if (!d) return;
  e.preventDefault();
  const f = new FormData(e.target), n = d.querySelector('.p-note'), b = d.querySelector('[type=submit]'), body = String(f.get('body')).trim();
  n.className = 'p-note';
  if (body.length < 3){ n.textContent = xW('اكتب رسالتك الأول.', 'اكتب رسالتك أولًا.'); n.classList.add('bad'); return; }
  b.disabled = true; n.textContent = xW('بتتبعت…', 'جارٍ الإرسال…');
  try {
    await pplRpc('send_message', {p_vid: pplVid(), p_kind: f.get('kind'), p_body: body, p_tab: d.dataset.tab || null, p_cmd: d.dataset.cmd || null, p_contact: String(f.get('contact')).trim() || null});
    d.querySelector('form').innerHTML = '<div class="p-sent">'+xIcon('check', 34)+'<h2>'+xW('وصلت، شكرًا', 'وصلت رسالتك، شكرًا')+'</h2><p>'+xW('هنقراها ونصلّح اللي محتاج يتصلّح.', 'سنقرؤها ونصلح ما يحتاج إلى إصلاح.')+'</p><button type="button" class="x-btn" data-pclose>'+xW('تمام', 'حسنًا')+'</button></div>';
    d.querySelector('[data-pclose]').focus();
  } catch (x) {
    b.disabled = false; n.classList.add('bad');
    if (x.code === '54000'){ n.innerHTML = xW('وصلنا رسايل كتير النهارده. جرّب بكرة، أو ', 'وصلتنا رسائل كثيرة اليوم. حاول غدًا، أو ')+'<a class="x-lk" target="_blank" rel="noopener" href="'+REPO+'/issues/new?body='+encodeURIComponent(body)+'">'+xW('ابعتها على GitHub', 'أرسلها على GitHub')+'</a>'; return; }
    n.textContent = xW('الرسالة ماتبعتتش. اتأكد من النت وجرّب تاني، كلامك لسه مكتوب.', 'لم تُرسل الرسالة. تأكد من الاتصال وحاول مرة أخرى، وما كتبته ما زال موجودًا.');
  }
});

/* ---------- rating a course: five stars, and a line if they want ---------- */
const xStarP = '<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/>';
const xStar = (on, s = 26) => '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" class="p-st'+(on ? ' on' : '')+'" aria-hidden="true">'+xStarP+'</svg>';
const xStars = (n, s = 16) => '<span class="p-sts" role="img" aria-label="'+n+' من 5">'+[1, 2, 3, 4, 5].map(i => xStar(i <= Math.round(n), s)).join('')+'</span>';
function pplRateHTML(k){
  if (!pplOn()) return '';
  const v = +(SB_LS.get('ppl:rate:'+k) || 0);
  if (!v && !(xDoneAll()[k] > 0)) return '';   // rate it after a first lesson, not before
  return '<div class="p-rate" data-rate="'+k+'"><b>'+(v ? xW('تقييمك للكورس', 'تقييمك للدورة') : xW('إيه رأيك في الكورس؟', 'ما رأيك في الدورة؟'))+'</b><div role="radiogroup" aria-label="'+xW('من نجمة لخمسة', 'من نجمة إلى خمس')+'">'+
    [1, 2, 3, 4, 5].map(i => '<button type="button" role="radio" aria-checked="'+(i === v)+'" aria-label="'+i+' من 5" data-star="'+i+'">'+xStar(i <= v)+'</button>').join('')+'</div><div class="p-rn"></div></div>';
}
async function pplRate(box, v, note){
  const k = box.dataset.rate, n = box.querySelector('.p-rn');
  xAll('[data-star]', box).forEach(b => { b.setAttribute('aria-checked', +b.dataset.star === v); b.firstChild.classList.toggle('on', +b.dataset.star <= v); });
  try {
    await pplRpc('rate', {p_vid: pplVid(), p_tab: k, p_stars: v, p_note: note || null});
    SB_LS.set('ppl:rate:'+k, String(v));
    n.innerHTML = note !== undefined ? '<p>'+xW('وصل رأيك، شكرًا.', 'وصل رأيك، شكرًا.')+'</p>' : '<textarea rows="2" maxlength="1000" dir="auto" aria-label="'+xW('قولّنا ليه', 'أخبرنا لماذا')+'" placeholder="'+(v < 4 ? xW('إيه اللي كان ناقص؟ (اختياري)', 'ما الذي كان ينقص؟ (اختياري)') : xW('إيه أكتر حاجة عجبتك؟ (اختياري)', 'ما أكثر ما أعجبك؟ (اختياري)'))+'"></textarea><button type="button" class="x-lk" data-rnote="'+v+'">'+xW('ابعت', 'أرسل')+'</button>';
  } catch (e) { n.innerHTML = '<p class="bad">'+xW('ماتبعتش. جرّب تاني لما النت يرجع.', 'لم يُرسل. حاول مرة أخرى عند عودة الاتصال.')+'</p>'; }
}
/* the average on the course's header, from the fifth person on (supabase/admin.sql course_stars) */
let pplStarsP = null;
function pplStars(k){
  if (!pplOn()) return;
  pplStarsP = pplStarsP || pplRpc('course_stars').catch(() => []);
  pplStarsP.then(L => { const r = (L || []).find(x => x.tab === k), ul = document.querySelector('.x-cp[data-c="'+k+'"] .x-cst'); if (r && ul && !ul.querySelector('.p-avg')) ul.insertAdjacentHTML('beforeend', '<li class="p-avg">'+xStar(true, 20)+r.stars+' <small>('+r.n+' '+xW('تقييم', 'تقييمًا')+')</small></li>'); });
}

/* ---------- #me: the reader's own page ---------- */
const pplDays = () => store.keys().filter(k => /^lp:xpd:\d{4}-\d\d-\d\d$/.test(k) && +store.get(k) > 0).map(k => k.slice(7)).sort();
function pplBest(D){ let best = 0, n = 0, last = 0; D.forEach(d => { const t = Date.parse(d + 'T12:00:00Z') / 864e5; n = Math.round(t - last) === 1 ? n + 1 : 1; last = t; best = Math.max(best, n); }); return best; }
const pplHours = s => s < 3600 ? [Math.round(s / 60), 'دقيقة جوه الدروس'] : [Math.round(s / 3600), 'ساعة جوه الدروس'];
const pplTime = s => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? xPl(h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة')+(m % 60 ? ' و '+xPl(m % 60, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : '') : xPl(m, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة'); };
const PPL_MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const pplDate = d => { const [y, m, n] = d.slice(0, 10).split('-'); return +n+' '+PPL_MON[m - 1]+(+y === new Date().getFullYear() ? '' : ' '+y); };
/* every day of the last half year as a square, a week a column, darker with more points */
function pplHeat(){
  const dow = (new Date().getDay() + 1) % 7, weeks = xPhone() ? 16 : 26, cells = [], mon = [];
  for (let w = weeks - 1; w >= 0; w--) for (let i = 0; i < 7; i++){
    const off = i - dow - w * 7, d = day(off), p = off > 0 ? -1 : lpNum('lp:xpd:'+d);
    if (i === 0){ const m = d.slice(5, 7), pv = day(off - 7).slice(5, 7); mon.push(m !== pv ? PPL_MON[m - 1] : ''); }
    cells.push(p < 0 ? '<i class="no"></i>' : '<i data-l="'+(p === 0 ? 0 : p < 25 ? 1 : p < 50 ? 2 : p < 100 ? 3 : 4)+'" data-tip="'+pplDate(d)+': '+(p ? p+' نقطة' : 'مفيش')+'"></i>');
  }
  return '<div class="p-heat" style="--w:'+weeks+'"><div class="p-mon">'+mon.map(m => '<span>'+m+'</span>').join('')+'</div><div class="p-cells">'+cells.join('')+'</div></div><p class="p-key">أقل '+[0, 1, 2, 3, 4].map(l => '<i data-l="'+l+'"></i>').join('')+' أكتر</p>';
}
function pplMedals(D, days, best){
  const n = Object.values(D).reduce((a, b) => a + b, 0), full = Object.keys(D).filter(k => D[k] >= TAB_META[k].n).length, xp = lpNum('lp:xp'), langs = ['dea1', 'ena1'].reduce((a, k) => a + (D[k] || 0), 0);
  return [['أول درس', n, 1, 'start'], ['10 دروس', n, 10, 'files'], ['50 درس', n, 50, 'quality'], ['100 درس', n, 100, 'projects'], ['3 أيام ورا بعض', best, 3, 'gha'], ['أسبوع كامل', best, 7, 'diag'], ['شهر مذاكرة', days, 30, 'net'], ['ألف نقطة', xp, 1000, 'ai'], ['10 دروس لغات', langs, 10, 'speak'], ['كورس كامل', full, 1, 'career']];
}
function pplMe(){
  const D = xDoneAll(), ks = xMine(D).filter(k => D[k]), days = pplDays(), best = Math.max(pplBest(days), lpStreak().n || 0), st = lpStreak().n || 0, n = ks.reduce((a, k) => a + D[k], 0);
  const sec = store.keys().filter(k => k.startsWith('lp:sec:')).reduce((a, k) => a + lpNum(k), 0), u = sbS && sbS.user, nm = u && (u.name || u.email) || '', M = pplMedals(D, days.length, best), got = M.filter(m => m[1] >= m[2]).length;
  const [lk, lc] = (store.get('last') || '').split('\n'), go = lc && TAB_META[lk];
  const tile = (v, t) => '<li><b>'+v+'</b><span>'+t+'</span></li>';
  return '<section class="p-band"><div class="p-who">'+(u && u.pic ? '<img src="'+esc(u.pic)+'" alt="" referrerpolicy="no-referrer" width="84" height="84">' : '<span class="p-av">'+(nm ? esc(nm.trim()[0].toUpperCase()) : xIcon('user', 40))+'</span>')+
      '<div><h1>'+(nm ? esc(nm) : 'ملفك')+'</h1><p>'+(days.length ? 'بتذاكر هنا من '+pplDate(days[0]) : 'أول درس تخلّصه هيبدأ رحلتك هنا.')+'</p></div></div>'+
      '<ul class="p-nums">'+tile(n, n === 1 ? 'درس خلص' : 'درس خلّصته')+tile(lpNum('lp:xp'), 'نقطة')+tile(st, st === 1 ? 'يوم' : 'يوم ورا بعض')+tile(days.length, 'يوم مذاكرة')+(sec ? tile(...pplHours(sec)) : '')+'</ul>'+
      '<div class="p-go">'+(go ? '<a class="x-btn" href="#'+lk+'/'+encodeURIComponent(lc)+'">كمّل '+xBdi(lc)+'</a>' : '<a class="x-btn" href="#home">اختار كورس</a>')+'<p>'+(u ? 'تقدّمك محفوظ في حسابك، وبيكمّل معاك على أي جهاز.' : sbUsable() ? 'تقدّمك على الجهاز ده بس. <button type="button" class="acct-in">ادخل بحساب Google</button> عشان يتحفظ.' : 'تقدّمك محفوظ على الجهاز ده.')+'</p></div></section>'+
    '<section class="x-sec"><div class="x-shd"><h2>أيامك</h2>'+(best > 1 ? '<p class="p-sub">أطول مدة ورا بعض: '+xPl(best, 'يوم', 'يومين', 'أيام', 'يوم')+'</p>' : '')+'</div>'+pplHeat()+'</section>'+
    '<section class="x-sec"><div class="x-shd"><h2>كورساتك</h2></div>'+(ks.length ? '<div class="p-crs">'+ks.map(k => '<a href="#'+k+'" class="x-cont" data-c="'+k+'">'+xMark(k, 52)+'<span class="x-ctx"><b>'+esc(tabName(k))+'</b><small>'+D[k]+' من '+xLes(TAB_META[k].n)+'، '+Math.floor(D[k] / TAB_META[k].n * 100)+'٪</small>'+xBar(D[k], TAB_META[k].n)+'</span>'+xIcon('left')+'</a>').join('')+'</div>' : '<p>لسه مفيش. <a class="x-lk" href="#home">شوف الكورسات</a></p>')+'</section>'+
    '<section class="x-sec"><div class="x-shd"><h2>إنجازاتك</h2><p class="p-sub">'+got+' من '+M.length+'</p></div><ul class="p-med">'+M.map(([t, v, max, ic]) => '<li class="'+(v >= max ? 'got' : '')+'" data-c="'+ic+'"><span class="p-mi">'+xGl(ic)+'</span><b>'+t+'</b><small>'+(v >= max ? 'اتحقق' : v+' من '+max)+'</small></li>').join('')+'</ul></section>'+
    (pplOn() ? '<section class="x-sec p-end"><button type="button" class="x-lk" data-pmsg="idea">ابعت اقتراح أو مشكلة</button>'+(pplOwner() ? '<a class="x-lk" href="#admin">صفحة الأدمن</a>' : '')+'<button type="button" class="x-lk p-del" data-pforget>امسح بياناتي من السيرفر</button></section>' : '');
}
async function pplForget(){
  const acc = !!sbS;
  if (!confirm(acc ? 'هيتمسح حسابك وتقدّمك المحفوظ فيه ورسايلك وتقييماتك من السيرفر، ومش هترجع. التقدّم اللي على الجهاز ده هيفضل. تكمّل؟' : 'هتتمسح رسايلك وتقييماتك وعدّاد زياراتك من السيرفر. تقدّمك على الجهاز هيفضل. تكمّل؟')) return;
  try { await pplRpc('forget_me', {p_vid: pplVid(), p_account: acc}); store.keys().filter(k => k.startsWith('ppl:')).forEach(SB_LS.del); if (acc){ sbForget(); SB_LS.del('sb:owner'); sbPaint(); } alert('اتمسحت.'); xHomePage('me'); }
  catch (e) { alert('ماتمسحتش: ' + (e.code ? e.message : 'اتأكد من النت') + '. جرّب تاني.'); }
}

/* ---------- #admin: the owner's page ---------- */
const PPL_ST = {new: 'جديدة', doing: 'شغالين عليها', done: 'خلصت'};
let pplTab = 'new', pplData = null;
const pplPct = (a, b) => b ? Math.round(a / b * 100)+'٪' : '0٪';
const pplGate = (t, b) => '<section class="p-gate"><h1>صفحة الأدمن</h1><p>'+t+'</p>'+(b || '')+'</section>';
async function pplAdmin(){
  const box = xById('x-home'), here = () => location.hash === '#admin' && atHome;
  if (!pplOn()) { box.innerHTML = pplGate('الصفحة دي لسه متفعّلتش على الموقع.'); return; }
  if (!sbS) { box.innerHTML = pplGate('ادخل بحسابك الأول.', '<button type="button" class="acct-in x-btn">ادخل بحساب Google</button>'); return; }
  box.innerHTML = pplGate('بنجيب الأرقام…');
  try {
    if (!await pplRpc('is_admin')) { SB_LS.del('ppl:me'); if (here()) box.innerHTML = pplGate('الحساب ده مش أدمن. الصفحة دي لصاحب الموقع بس.', '<a class="x-btn" href="#home">ارجع للرئيسية</a>'); return; }
    SB_LS.set('ppl:me', '1');
    const [o, msgs, rates, mem, status] = await Promise.all([pplRpc('admin_overview'), pplRpc('admin_messages'), pplRpc('admin_ratings'), pplRpc('admin_members'), fetch('js/status.json').then(r => r.json()).catch(() => null)]);
    pplData = {o, msgs, rates, mem, status};
    if (here()) pplDraw();
  } catch (e) { if (here()) box.innerHTML = pplGate('الأرقام مجتش: ' + esc(e.code === '42501' ? 'الحساب ده مش أدمن' : e.message), '<button type="button" class="x-btn" data-padm>جرّب تاني</button>'); }
}
function pplDraw(){
  const {o, rates, mem, status} = pplData, tile = (v, t, s) => '<li><span>'+t+'</span><b>'+v+'</b>'+(s ? '<small>'+s+'</small>' : '')+'</li>', max = Math.max(1, ...o.days.map(d => d.n)), nice = max <= 5 ? 5 : Math.ceil(max / 10) * 10;
  const nm = k => TAB_META[k] ? tabName(k) : k;
  xById('x-home').innerHTML = '<div class="p-adm"><header class="p-ah"><h1>صفحة الأدمن</h1><p>'+pplDate(o.day)+'</p><button type="button" class="x-lk" data-padm>حدّث الأرقام</button></header>'+
    '<ul class="p-tiles">'+tile(o.today, 'زوار النهارده')+tile(o.week, 'زوار 7 أيام')+tile(o.month, 'زوار 30 يوم', pplPct(o.back, o.month)+' منهم رجعوا يوم تاني')+tile(o.hours, 'ساعة مذاكرة في 30 يوم')+tile(o.members, 'عملوا حساب')+tile(o.stars.n ? o.stars.avg : '—', 'متوسط التقييم', o.stars.n ? o.stars.n+' تقييم' : 'لسه مفيش')+'</ul>'+
    '<section class="p-card"><h2>الزوار كل يوم</h2><div class="p-ch" role="img" aria-label="عدد الزوار في كل يوم من آخر 30 يوم"><span class="p-ax">'+nice+'</span><span class="p-ax mid">'+nice / 2+'</span><div class="p-bars">'+o.days.map(d => '<i data-tip="'+pplDate(d.d)+': '+xPl(d.n, 'زائر واحد', 'زائرين', 'زوار', 'زائر')+'، '+d.m+' دقيقة"><u style="height:'+d.n / nice * 100+'%"></u></i>').join('')+'</div><div class="p-dx"><span>'+pplDate(o.days[0].d)+'</span><span>'+pplDate(o.days[14].d)+'</span><span>النهارده</span></div></div>'+
      '<details class="p-tb"><summary>الأرقام في جدول</summary><table><tr><th>اليوم</th><th>الزوار</th><th>الدقايق</th></tr>'+[...o.days].reverse().map(d => '<tr><td>'+pplDate(d.d)+'</td><td>'+d.n+'</td><td>'+d.m+'</td></tr>').join('')+'</table></details></section>'+
    '<section class="p-card"><h2>بيكمّلوا الكورسات ولا لأ</h2>'+(o.courses.length ? '<div class="p-scr"><table class="p-ct"><tr><th>الكورس</th><th>فتحوه</th><th>خلّصوا درس</th><th>وصلوا للربع</th><th>للنص</th><th>كمّلوه</th><th>شغالين الأسبوع ده</th><th>التقييم</th></tr>'+
      o.courses.map(c => '<tr><td><button type="button" data-pstop="'+esc(c.tab)+'" aria-expanded="false">'+xIcon('chev', 16)+esc(nm(c.tab))+'</button></td><td>'+c.started+'</td>'+[c.one, c.q1, c.half, c.full].map(v => '<td class="p-fn"><span>'+v+'</span><i style="--v:'+v / c.started * 100+'%"></i></td>').join('')+'<td>'+c.active+'</td><td>'+(o.rated[c.tab] ? o.rated[c.tab].avg+' ('+o.rated[c.tab].n+')' : '—')+'</td></tr>').join('')+'</table></div><p class="p-hint">دوس على اسم الكورس تشوف الناس بتقف عند أنهي درس.</p>' : '<p class="p-hint">لسه محدش فتح كورس من ساعة ما العدّ اشتغل.</p>')+'</section>'+
    '<section class="p-card" id="p-msgs"></section>'+
    '<div class="p-two"><section class="p-card"><h2>آراء الناس</h2>'+(rates.length ? '<ul class="p-rl">'+rates.slice(0, 40).map(r => '<li>'+xStars(r.stars)+'<b>'+esc(nm(r.tab))+'</b><small>'+esc(r.who || 'زائر')+'، '+pplDate(r.at)+'</small>'+(r.note ? '<p dir="auto">'+esc(r.note)+'</p>' : '')+'</li>').join('')+'</ul>' : '<p class="p-hint">لسه مفيش تقييمات. زرار التقييم بيظهر للزائر بعد أول درس يخلّصه.</p>')+'</section>'+
    '<section class="p-card"><h2>الكورسات الناقصة</h2>'+pplMissing(status)+'</section></div>'+
    '<section class="p-card"><h2>الأعضاء</h2>'+(mem.length ? '<div class="p-scr"><table><tr><th>الاسم</th><th>دخل أول مرة</th><th>آخر ظهور</th><th>وقت المذاكرة</th><th>دروس خلصت</th><th>كورساته</th></tr>'+mem.map(m => '<tr><td><b>'+esc(m.name || '—')+'</b><small dir="ltr">'+esc(m.email || '')+'</small></td><td>'+pplDate(m.joined)+'</td><td>'+(m.seen ? pplDate(m.seen) : '—')+'</td><td>'+(m.seconds ? pplTime(m.seconds) : '—')+'</td><td>'+m.lessons+'</td><td>'+Object.entries(m.courses || {}).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => '<bdi>'+esc(nm(k))+': '+v+'</bdi>').join('، ')+'</td></tr>').join('')+'</table></div>' : '<p class="p-hint">لسه محدش عمل حساب.</p>')+'</section></div>';
  pplMsgs();
}
function pplMsgs(){
  const L = pplData.msgs, n = s => L.filter(m => m.status === s).length, V = L.filter(m => m.status === pplTab);
  xById('p-msgs').innerHTML = '<h2>الرسايل</h2><div class="p-seg" role="group" aria-label="حالة الرسايل">'+Object.keys(PPL_ST).map(s => '<button type="button" data-pst="'+s+'" aria-pressed="'+(s === pplTab)+'">'+PPL_ST[s]+' ('+n(s)+')</button>').join('')+'</div>'+
    (V.length ? '<ul class="p-ml">'+V.map(m => '<li><div class="p-mt"><b>'+PPL_KIND[m.kind][0]+'</b>'+(m.tab ? '<a href="#'+esc(m.tab)+(m.cmd ? '/'+encodeURIComponent(m.cmd) : '')+'">'+(m.cmd ? xBdi(m.cmd)+'، ' : '')+'<bdi>'+esc(TAB_META[m.tab] ? tabName(m.tab) : m.tab)+'</bdi></a>' : '')+'<small>'+esc(m.who || 'زائر')+'، '+pplDate(m.at)+'</small></div><p dir="auto">'+esc(m.body)+'</p>'+(m.contact ? '<p class="p-ctc">للرد: <bdi>'+esc(m.contact)+'</bdi></p>' : '')+
      '<div class="p-ma">'+Object.keys(PPL_ST).filter(s => s !== m.status).map(s => '<button type="button" class="x-lk" data-pset="'+m.id+'/'+s+'">'+(s === 'new' ? 'رجّعها جديدة' : s === 'doing' ? 'شغال عليها' : 'خلصت')+'</button>').join('')+(m.status === 'done' ? '<button type="button" class="x-lk p-del" data-pset="'+m.id+'/gone">امسحها</button>' : '')+'</div></li>').join('')+'</ul>' : '<p class="p-hint">'+(pplTab === 'new' ? 'مفيش رسايل جديدة.' : 'مفيش حاجة هنا.')+'</p>');
}
/* what is left to write: each course against its official syllabus (js/status.json, made by npm run check) */
function pplMissing(S){
  if (!S) return '<p class="p-hint">الملف مجاش. جرّب تاني لما النت يرجع.</p>';
  const row = (t, a, b) => '<li><span>'+esc(t)+'</span><small>'+a+' من '+b+'</small>'+xBar(a, b)+'</li>', m = S.measured, left = m.filter(x => x[2] < x[3]).sort((a, b) => b[2] / b[3] - a[2] / a[3]), ok = m.filter(x => x[2] >= x[3]), un = Object.keys(TAB_META).filter(k => !m.some(x => x[0] === k));
  return '<h3>ناقصة من المنهج الرسمي</h3>'+(left.length ? '<ul class="p-ms">'+left.map(x => row(TAB_META[x[0]] ? tabName(x[0]) : x[1], x[2], x[3])).join('')+'</ul>' : '<p class="p-hint">مفيش.</p>')+
    '<h3>متغطية 100٪ من المنهج الرسمي ('+ok.length+')</h3><p>'+ok.map(x => '<bdi>'+esc(TAB_META[x[0]] ? tabName(x[0]) : x[1])+'</bdi>').join('، ')+'</p><details><summary>موجودة ولسه متقاستش على منهج رسمي ('+un.length+')</summary><p>'+un.map(k => '<bdi>'+esc(tabName(k))+'</bdi>').join('، ')+'</p></details>';
}
async function pplStop(b){
  const tr = b.closest('tr'), open = b.getAttribute('aria-expanded') === 'true';
  b.setAttribute('aria-expanded', !open);
  if (open) return tr.nextElementSibling.remove();
  tr.insertAdjacentHTML('afterend', '<tr class="p-sr"><td colspan="8">بنجيبها…</td></tr>');
  const td = tr.nextElementSibling.firstChild;
  try { const L = await pplRpc('admin_stops', {p_tab: b.dataset.pstop}); td.innerHTML = L.length ? '<b>وقفوا عند</b><ul>'+L.map(x => '<li><a href="#'+esc(b.dataset.pstop)+'/'+encodeURIComponent(x.cmd)+'">'+xBdi(x.cmd)+'</a> '+xPl(x.n, 'واحد', 'اتنين', 'ناس', 'شخص')+'</li>').join('')+'</ul>' : 'مفيش حد واقف: اللي مكمّلش لسه كان هنا في آخر أسبوع.'; }
  catch (e) { td.textContent = 'مجتش: ' + e.message; }
}

/* the two pages: js/look.js calls this for #me and #admin */
function xHomePage(p){
  xById('x-home').innerHTML = '';
  document.body.dataset.page = p;
  if (p === 'admin') pplAdmin(); else xById('x-home').innerHTML = pplMe();
  document.title = (p === 'admin' ? 'صفحة الأدمن' : 'ملفك')+' | Road maps';
}

document.addEventListener('click', async e => {
  const c = s => e.target.closest(s); let b;
  if (b = c('[data-pmsg]')){ const les = b.dataset.pmsg === 'fix' && openCmd; xPop('x-me', false); return pplMsg(b.dataset.pmsg, atHome ? '' : shell, les ? openCmd : ''); }
  // «قولّنا» at the end of a lesson: a message here, instead of a GitHub issue that needs an account
  if ((b = c('.report a')) && pplOn()){ e.preventDefault(); return pplMsg('fix', shell, openCmd || ''); }
  if (c('[data-pclose]') || e.target.id === 'x-msg') return xById('x-msg').close();
  if (b = c('[data-star]')) return pplRate(b.closest('.p-rate'), +b.dataset.star);
  if (b = c('[data-rnote]')){ const box = b.closest('.p-rate'), t = box.querySelector('textarea').value.trim(); return t ? pplRate(box, +b.dataset.rnote, t) : void (box.querySelector('.p-rn').innerHTML = ''); }
  if (c('[data-pforget]')) return pplForget();
  if (c('[data-padm]')) return pplAdmin();
  if (b = c('[data-pst]')){ pplTab = b.dataset.pst; pplMsgs(); xById('p-msgs').querySelector('[data-pst="'+pplTab+'"]').focus(); return; }
  if (b = c('[data-pstop]')) return pplStop(b);
  if (b = c('[data-pset]')){
    const [id, s] = b.dataset.pset.split('/'), m = pplData.msgs.find(x => x.id === +id);
    if (s === 'gone' && !confirm('الرسالة دي هتتمسح نهائي. تكمّل؟')) return;
    b.disabled = true;
    try { await pplRpc('admin_message_set', {p_id: +id, p_status: s}); if (s === 'gone') pplData.msgs = pplData.msgs.filter(x => x !== m); else m.status = s; pplMsgs(); } catch (x) { b.disabled = false; alert('ماتغيرتش: ' + x.message); }
  }
});

/* what a square or a bar stands for, on hover and on touch */
addEventListener('pointerover', e => {
  const m = e.target.closest && e.target.closest('[data-tip]'); let t = xById('x-tip');
  if (!m){ if (t) t.remove(); return; }
  if (!t){ t = document.createElement('div'); t.id = 'x-tip'; t.setAttribute('role', 'tooltip'); document.body.append(t); }
  t.textContent = m.dataset.tip;
  const r = (m.querySelector('u') || m).getBoundingClientRect(), w = t.offsetWidth;
  t.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))+'px';
  t.style.top = Math.max(8, r.top - t.offsetHeight - 8)+'px';
});
addEventListener('scroll', () => { const t = xById('x-tip'); if (t) t.remove(); }, {passive: true});

/* the end screen of a lesson asks for a rating a few times, until the reader gives one */
const pplFin = lpFinish;
lpFinish = function(){
  pplFin.apply(this, arguments);
  const n = xDoneAll()[shell] || 0, at = LP && LP.art.querySelector('.lp-wunit');
  if (at && !at.parentNode.querySelector('.p-rate') && [3, 10, 25, 60].includes(n) && !SB_LS.get('ppl:rate:'+shell)) at.insertAdjacentHTML('afterend', pplRateHTML(shell));
};
