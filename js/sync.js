/* Sign in with Google (Supabase Auth) and keep the reader's progress in their account, so it follows them to any device.
   No library: the same four requests @supabase/auth-js makes (checked in its source, 2.120.0): /authorize with a PKCE
   challenge, /token?grant_type=pkce, /token?grant_type=refresh_token, /logout; and the Data API on public.progress
   (supabase/progress.sql: one row per key, each reader sees only their own rows).
   PKCE returns «?code=» in the query, not the «#», so it doesn't fight the page's own «#tab/lesson» links.
   Nothing here touches the network until the reader signs in; the single file (file://) never shows the button. */
const SB = {
  url: 'https://qlrplvwseoptoupipvum.supabase.co',
  key: 'sb_publishable_HoNQp9gv5G3IrvCo73U2Bg_4Dw8qN1R',   // public by design (the browser sends it); the table is guarded by RLS
  on: true,   // when false, only «?login=1» shows the sign-in button, for testing
};
/* the keys that are progress (the rest, theme or the open tab, belong to the device) */
const SYNC_KEYS = /^(done:|note:|fc:|srs:|exam:|chk:|code:|reveal:|work:|pr:|dict:|hear:|read:|drill:|lp:)/;
const SB_LS = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  del: k => { try { localStorage.removeItem(k); } catch (e) {} },
};
const sbUsable = () => /^https?:$/.test(location.protocol) && !!(window.crypto && crypto.subtle) &&
  (SB.on || new URLSearchParams(location.search).has('login') || SB_LS.get('sb:try') === '1');
let sbS = null;   // the session: {access_token, refresh_token, expires_at, user: {id, email, name, pic}}
try { sbS = JSON.parse(SB_LS.get('sb:s') || 'null'); } catch (e) { sbS = null; }
const sbDirty = new Set(JSON.parse(SB_LS.get('sb:dirty') || '[]'));
let sbTimer = 0, sbBusy = false, sbState = '';   // sbState: '' | 'saving' | 'saved' | 'offline' | 'error'

const b64url = a => btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function sbKeep(s){
  const u = s.user || {}, m = u.user_metadata || {};
  sbS = {access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at || Math.floor(Date.now() / 1000) + (s.expires_in || 3600),
    user: u.id ? {id: u.id, email: u.email || '', name: m.full_name || m.name || '', pic: m.avatar_url || m.picture || ''} : (sbS && sbS.user)};
  SB_LS.set('sb:s', JSON.stringify(sbS));
}
function sbForget(){ sbS = null; SB_LS.del('sb:s'); }
async function sbAuth(path, body){
  const r = await fetch(SB.url + '/auth/v1' + path, {method: 'POST', headers: {apikey: SB.key, 'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.msg || j.error_description || j.message || ('HTTP ' + r.status)), {status: r.status});
  return j;
}
/* a fresh access token: refreshed a minute before it runs out. A refresh token the server refuses means signed out
   (the progress stays on the device); no network means try again later */
async function sbToken(){
  if (!sbS) return null;
  if (sbS.expires_at - 60 > Date.now() / 1000) return sbS.access_token;
  try { sbKeep(await sbAuth('/token?grant_type=refresh_token', {refresh_token: sbS.refresh_token})); return sbS.access_token; }
  catch (e) { if (e.status === 400 || e.status === 401) { sbForget(); sbPaint(); } throw e; }
}
async function sbApi(path, opt = {}){
  const t = await sbToken();
  if (!t) throw new Error('signed out');
  const r = await fetch(SB.url + '/rest/v1' + path, {...opt, headers: {apikey: SB.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', ...(opt.headers || {})}});
  if (!r.ok) throw Object.assign(new Error((await r.text()).slice(0, 200)), {status: r.status});
  return r.status === 204 || opt.method === 'DELETE' ? null : r.json().catch(() => null);
}

/* ---------- sign in / out ---------- */
/* Google refuses to sign anyone in inside the small browser of Facebook, Instagram and the like («disallowed_useragent») */
const sbInApp = () => /FBAN|FBAV|FB_IAB|Instagram|Messenger|; wv\)/.test(navigator.userAgent);
async function sbSignIn(){
  if (sbInApp()) return sbFail('Google مش بيسمح بالدخول من المتصفح اللي جوه التطبيقات. افتح الموقع في Chrome أو Safari (من قايمة الـ ⋮ فوق: Open in browser) وجرّب تاني.');
  const v = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const ch = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))));
  sessionStorage.setItem('sb:v', v);
  sessionStorage.setItem('sb:back', location.hash);
  if (new URLSearchParams(location.search).has('login')) SB_LS.set('sb:try', '1');
  location.href = SB.url + '/auth/v1/authorize?provider=google&redirect_to=' + encodeURIComponent(location.origin + location.pathname) +
    '&code_challenge=' + ch + '&code_challenge_method=s256';
}
async function sbSignOut(){
  if (sbDirty.size && !(await sbFlush()) && !confirm('فيه تقدّم لسه متحفظش في حسابك (النت مش شغال؟). لو خرجت دلوقتي هيفضل على الجهاز ده بس. تخرج برضه؟')) return;
  const t = sbS && sbS.access_token;
  sbForget(); sbPaint();
  if (t) fetch(SB.url + '/auth/v1/logout', {method: 'POST', headers: {apikey: SB.key, Authorization: 'Bearer ' + t}}).catch(() => {});
}
/* back from Google: «?code=…» (or «?error=…») in the address. Trade the code for a session, then put the address back */
async function sbReturn(){
  const p = new URLSearchParams(location.search);
  if (!p.has('code') && !p.has('error')) return false;
  const back = sessionStorage.getItem('sb:back') || '', v = sessionStorage.getItem('sb:v');
  sessionStorage.removeItem('sb:v'); sessionStorage.removeItem('sb:back');
  const keep = new URLSearchParams(location.search); ['code', 'error', 'error_code', 'error_description', 'sb_flow_id'].forEach(k => keep.delete(k));
  const clean = () => { history.replaceState(null, '', location.pathname + (keep.toString() ? '?' + keep : '') + back); if (back) dispatchEvent(new HashChangeEvent('hashchange')); };
  if (p.has('error')){ clean(); sbFail(p.get('error') === 'access_denied' ? 'الدخول ماكملش: اتلغى من صفحة Google. جرّب تاني لما تحب.' : 'الدخول ماكملش: ' + (p.get('error_description') || p.get('error'))); return false; }
  try { sbKeep(await sbAuth('/token?grant_type=pkce', {auth_code: p.get('code'), code_verifier: v || ''})); clean(); return true; }
  catch (e) { clean(); sbFail('الدخول ماكملش (' + e.message + '). جرّب تاني.'); return false; }
}

/* ---------- the progress ---------- */
/* every change to a progress key is marked and sent a few seconds later (several clicks → one request). Marked while
   signed out too, once the device belongs to an account: signing back in sends it instead of taking it for «deleted elsewhere» */
function syncMark(k){
  if (!SYNC_KEYS.test(k) || !(sbS || SB_LS.get('sb:owner'))) return;
  sbDirty.add(k); SB_LS.set('sb:dirty', JSON.stringify([...sbDirty]));
  if (sbS){ clearTimeout(sbTimer); sbTimer = setTimeout(sbFlush, 2500); }
}
async function sbFlush(){
  if (!sbS || sbBusy || !sbDirty.size) return !sbDirty.size;
  sbBusy = true; sbSet('saving');
  const keys = [...sbDirty], up = [], gone = [];
  for (const k of keys){ const v = SB_LS.get(k); if (v === null) gone.push(k); else if (k.length <= 200 && v.length <= 20000) up.push({user_id: sbS.user.id, k, v}); }
  try {
    for (let i = 0; i < up.length; i += 500)
      await sbApi('/progress?on_conflict=user_id,k', {method: 'POST', headers: {Prefer: 'resolution=merge-duplicates,return=minimal'}, body: JSON.stringify(up.slice(i, i + 500))});
    for (const k of gone) await sbApi('/progress?k=eq.' + encodeURIComponent(k), {method: 'DELETE'});
    keys.forEach(k => sbDirty.delete(k)); SB_LS.set('sb:dirty', JSON.stringify([...sbDirty]));
    SB_LS.set('sb:at', String(Date.now())); sbSet('saved'); return true;
  } catch (e) { sbSet(navigator.onLine === false || e instanceof TypeError ? 'offline' : 'error'); return false; }
  finally { sbBusy = false; if (sbDirty.size && sbState === 'saved') { clearTimeout(sbTimer); sbTimer = setTimeout(sbFlush, 2500); } }
}
async function sbPull(){
  const rows = [];
  for (let off = 0; ; off += 1000){
    const b = await sbApi('/progress?select=k,v&order=k&limit=1000&offset=' + off);
    rows.push(...b); if (b.length < 1000) return rows;
  }
}
/* after signing in and on every visit: line the device up with the account.
   - progress that belongs to nobody yet (the reader studied before signing in): kept, and added to the account;
   - progress of another account (someone else signed in on this device before): taken off the device, it is in their account;
   - same account: what the account has wins, except changes made here and not sent yet. */
async function sbSync(){
  if (!sbS) return;
  sbSet('saving');
  let rows;
  try { rows = await sbPull(); } catch (e) { sbSet(navigator.onLine === false || e instanceof TypeError ? 'offline' : 'error'); return; }
  const uid = sbS.user.id, owner = SB_LS.get('sb:owner'), local = Object.keys(localStorage).filter(k => SYNC_KEYS.test(k));
  const remote = new Map(rows.map(r => [r.k, r.v]));
  let changed = 0;
  if (owner && owner !== uid){
    const msg = 'الجهاز ده عليه تقدّم حساب تاني اتسجّل هنا قبل كده. هيتشال من الجهاز (هو محفوظ في الحساب ده)، ويتحط مكانه تقدّم حسابك' +
      (sbDirty.size ? '. وفيه ' + sbDirty.size + ' حاجة منه لسه ماتبعتتش للحساب ده وهتضيع' : '') + '. تكمّل؟';
    if (!confirm(msg)){ sbForget(); sbPaint(); return; }
    local.forEach(k => { SB_LS.del(k); changed++; }); sbDirty.clear();
  }
  if (!owner || owner !== uid){
    for (const [k, v] of remote) if (SB_LS.get(k) !== v && (owner || SB_LS.get(k) === null)) { SB_LS.set(k, v); changed++; }
    if (!owner) local.forEach(k => { if (remote.get(k) !== SB_LS.get(k)) sbDirty.add(k); });
  } else {
    for (const [k, v] of remote) if (!sbDirty.has(k) && SB_LS.get(k) !== v) { SB_LS.set(k, v); changed++; }
    local.forEach(k => { if (!remote.has(k) && !sbDirty.has(k)) { SB_LS.del(k); changed++; } });   // removed on another device
  }
  SB_LS.set('sb:owner', uid); SB_LS.set('sb:dirty', JSON.stringify([...sbDirty]));
  await sbFlush();
  if (!sbDirty.size) sbSet('saved');
  // the page drew itself from the old values: draw it again, once
  if (changed && !sessionStorage.getItem('sb:reloaded')){ sessionStorage.setItem('sb:reloaded', '1'); location.reload(); }
  else sessionStorage.removeItem('sb:reloaded');
}

/* ---------- the button and its panel ---------- */
const SB_STATE = {saving: 'بيتحفظ…', saved: 'متحفظ في حسابك', offline: 'من غير نت: هيتحفظ لما النت يرجع', error: 'ماتحفظش، هنجرّب تاني'};
function sbSet(s){ sbState = s; const el = document.querySelector('.acct-st'); if (el) { el.textContent = SB_STATE[s] || ''; el.dataset.s = s; } }
function sbFail(msg){ sbNote(msg, true); if (typeof xPop === 'function') xPop('x-me', true); }   // the note is inside the panel: open it, or nobody sees why
function sbNote(msg, bad){ const el = document.querySelector('.acct-note'); if (el) { el.textContent = msg; el.hidden = !msg; el.classList.toggle('bad', !!bad); } }
const SB_G = '<svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function sbPaint(){
  const box = document.querySelector('#acct');
  if (!box) return;
  // it lives in «مذاكرتك» (the streak, the points and the lessons tried), the card about the reader's progress
  const hs = document.querySelector('.hero .hs'); if (hs && box.parentNode !== hs) hs.appendChild(box);
  box.hidden = false;
  document.body.classList.toggle('has-acct', !!sbS);
  // the button in the header and the reader's own page follow (js/look.js, js/people.js)
  const face = document.querySelector('.x-avatar'); if (face && typeof xFace === 'function'){
    face.innerHTML = xFace(); face.setAttribute('aria-label', xFaceL());
    xById('x-me')[sbS ? 'append' : 'prepend'](box);
  }
  if (atHome && (document.body.dataset.page === 'me' || document.body.dataset.page === 'admin' && !sbS)) xHomePage(document.body.dataset.page);
  if (!sbS){
    box.innerHTML = '<button type="button" class="acct-in">' + SB_G + '<span>ادخل بحساب Google</span></button>' +
      '<p class="acct-why">عشان تقدّمك يتحفظ في حسابك وتكمّل من أي جهاز. من غير دخول بيفضل على الجهاز ده بس. صاحب الموقع بيشوف اسمك وإيميلك والدروس اللي خلّصتها، ومحدش غيره. <a href="privacy.html">الخصوصية</a></p><p class="acct-note" hidden></p>';
    return;
  }
  const u = sbS.user || {}, nm = u.name || u.email || 'حسابك', first = (nm.trim()[0] || '؟').toUpperCase();
  box.innerHTML = '<details class="acct-me"><summary>' + (u.pic ? '<img src="' + esc(u.pic) + '" alt="" referrerpolicy="no-referrer" width="28" height="28">' : '<span class="acct-av">' + esc(first) + '</span>') +
    '<span class="acct-nm">' + esc(nm) + '</span><span class="acct-st" data-s="' + sbState + '">' + (SB_STATE[sbState] || '') + '</span></summary>' +
    '<div class="acct-pop"><p>' + esc(u.email || '') + '</p><p class="acct-why">تقدّمك (الدروس اللي خلّصتها، والبطاقات، والنقط، والملاحظات) بيتحفظ في حسابك أول بأول، وأي جهاز تدخل منه بيكمّل من نفس المكان.</p>' +
    '<button type="button" class="acct-out">اخرج من الحساب</button></div></details><p class="acct-note" hidden></p>';
}
if (typeof document !== 'undefined'){
  document.addEventListener('click', e => {
    if (e.target.closest('.acct-in')) sbSignIn();
    else if (e.target.closest('.acct-out')) sbSignOut();
  });
  addEventListener('online', () => { if (sbS) sbFlush(); });
  addEventListener('pagehide', () => { if (sbS && sbDirty.size) sbFlush(); });
  (async () => {
    if (!sbUsable()) return;
    if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r));
    await new Promise(r => setTimeout(r));   // after steps.js drew «مذاكرتك»
    sbPaint();
    if (await sbReturn()) sbPaint();
    if (sbS) sbSync();
  })();
}
