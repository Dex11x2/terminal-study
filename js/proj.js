/* A project as a real folder: its tree with what every folder is for, its files to download, and the finished site to browse page by page.
   Project fields: tree (text, below), site: 1 (the solution is a site of plain files: every page opens in the preview), pic (img/proj/<pic>.jpg). README «مشروع له بنية» */

/* ---------- the files a project's text holds: every fence whose title is a file name (.gitignore too; a name with a space goes in quotes: ~~~svg "logo final.svg") ---------- */
function projFiles(text){
  const out = {};
  for (const m of String(text || '').matchAll(/^~~~\w+[ \t]+(?:\d+[ \t]+){0,2}("[^"\n]+\.\w+"|(?:[\w.-]+\/)*[\w.-]*\.\w+)[ \t]*\n([\s\S]*?)^~~~[ \t]*$/gm)) out[m[1].replace(/"/g, '')] = m[2];
  return out;
}

/* a project that goes on (cont) in the folder of the ones before it: their files are in that folder too, and the last version of a file is the one that counts */
function dirText(cat, p){
  const c = cat || typeof DATA !== 'undefined' && Object.values(DATA).flat().find(u => (u.projects || []).includes(p)), all = c ? c.projects : [p], i = all.indexOf(p);
  return all.filter((x, j) => x === p || p.cont && j < i && x.dir === p.dir).map(x => (x.ready || '')+'\n'+(x.sol || '')).join('\n');
}
const dirFiles = (cat, p) => projFiles(dirText(cat, p));
// while a solution is drawn, its ~~~live and ~~~view pages find the project's css and pictures (withFiles)
let FILES = null;
const inFiles = (files, draw) => { const was = FILES; FILES = files || null; try { return draw(); } finally { FILES = was; } };
function withFiles(code, name){
  if (!FILES || !/<html[\s>]/i.test(code)) return code;
  const at = (String(name).match(/[\w.-]+(?:\/[\w.-]+)*\.html/) || ['index.html'])[0];
  return sitePage(Object.assign({}, FILES, {[at]: code}), at);
}

/* ---------- the tree ----------
   tree: one line per file or folder, two spaces deeper for what is inside: «name | what it is for | why it is there (optional)». A folder's name ends with / */
const TREE_NOTE = {
  'index.html': 'الصفحة الرئيسية: السيرفر والمتصفح بيدوّروا على الاسم ده الأول', 'thanks.html': 'الصفحة اللي بتظهر بعد إرسال الفورم', 'about.html': 'صفحة «عننا»', 'contact.html': 'صفحة التواصل',
  'css/': 'ملفات الشكل', 'styles/': 'ملفات الشكل', 'js/': 'الكود اللي بيشتغل في المتصفح', 'images/': 'الصور', 'img/': 'الصور', 'media/': 'الصوت والفيديو والكابشن', 'fonts/': 'ملفات الخطوط', 'assets/': 'كل ملف مش كود: صور وخطوط وأيقونات',
  'data/': 'البيانات اللي الصفحة بتقراها', 'src/': 'الكود اللي بتكتبه بإيدك', 'public/': 'ملفات بتتنسخ زي ما هي من غير ما أداة البناء تلمسها', 'dist/': 'الناتج اللي بيترفع. بيتولّد، فمتعدّلش فيه', 'lib/': 'دوال بتستخدمها كذا حتة', 'utils/': 'دوال صغيرة عامة',
  'components/': 'أجزاء الشاشة اللي بتتكرر', 'pages/': 'صفحات الموقع', 'tests/': 'الاختبارات', 'test/': 'الاختبارات', 'server/': 'كود السيرفر', 'bin/': 'نقطة تشغيل الأداة من الترمنال', 'tools/': 'سكربتات بتساعدك في الشغل ومش جزء من الموقع', 'posts/': 'المقالات، كل واحد في صفحة',
  'blog/': 'المدونة وصفحاتها', 'samples/': 'ملفات للتجربة', 'fixtures/': 'بيانات ثابتة للاختبارات', 'shared/': 'كود بيستخدمه المتصفح والسيرفر', '.github/': 'إعدادات GitHub', 'workflows/': 'اللي GitHub بيشغّله لوحده مع كل push',
  'package.json': 'اسم المشروع وأوامره والمكتبات اللي محتاجها', '.gitignore': 'اللي Git ميحفظوش', 'README.md': 'أول حاجة يقراها اللي يفتح المشروع: ده إيه، ويتشغّل إزاي', 'vite.config.js': 'إعدادات Vite', 'vite.config.ts': 'إعدادات Vite', 'tsconfig.json': 'إعدادات TypeScript',
  'eslint.config.js': 'قواعد فحص الكود', 'style.css': 'شكل الصفحة', 'styles.css': 'شكل الصفحة', 'app.js': 'الكود الأساسي للصفحة', 'main.js': 'أول ملف كود بيشتغل', 'main.jsx': 'أول ملف كود بيشتغل', 'main.tsx': 'أول ملف كود بيشتغل', 'server.js': 'السيرفر', 'server.mjs': 'السيرفر',
  'App.tsx': 'الـ component الأب: بيجمّع الشاشة', 'App.jsx': 'الـ component الأب: بيجمّع الشاشة', 'App.css': 'شكل التطبيق', 'site.css': 'شكل الموقع كله', 'base.css': 'القواعد العامة اللي كل صفحة بتبدأ منها', 'theme.js': 'التبديل بين الفاتح والغامق', 'i18n.js': 'تبديل اللغة',
  'store.js': 'بيانات التطبيق وكل تغيير فيها', 'state.js': 'بيانات التطبيق وكل تغيير فيها', 'storage.js': 'الحفظ في المتصفح والقراية منه', 'render.js': 'بيرسم البيانات على الصفحة', 'view.js': 'بيرسم البيانات على الصفحة', 'api.js': 'كل كلام مع السيرفر في ملف واحد', 'errors.js': 'أنواع الأخطاء بتاعة المشروع', 'validate.js': 'فحص اللي اليوزر كتبه',
  'nav.js': 'قايمة الموبايل', 'sw.js': 'الـ service worker: بيشغّل الموقع من غير نت', 'cli.js': 'بيقرا أوامر الترمنال ويشغّل الأداة', 'cli.mjs': 'بيقرا أوامر الترمنال ويشغّل الأداة', 'index.js': 'مدخل المكتبة: اللي برّه بيستورد منه', 'demo.js': 'مثال تشغيل', 'demo.mjs': 'مثال تشغيل', 'demo.sh': 'أوامر التجربة', 'test.js': 'الاختبارات', 'test.sh': 'الاختبارات',
  'measure.mjs': 'بيقيس الصفحة في متصفح حقيقي', 'serve.mjs': 'سيرفر محلي صغير للتجربة', 'build.mjs': 'بيولّد الصفحات النهائية', 'check.mjs': 'بيفحص الناتج', 'fake-fetch.js': 'fetch مزيّف للاختبارات', 'setup.ts': 'بيتشغّل قبل الاختبارات', 'vitest.config.js': 'إعدادات الاختبارات', 'vitest.config.ts': 'إعدادات الاختبارات',
  'compose.yaml': 'الـ containers اللي المشروع بيقوم بيها', 'Dockerfile': 'خطوات بناء الـ image', 'default.conf': 'إعدادات nginx', 'setup.sql': 'الجداول والبيانات الأولى', 'products.json': 'بيانات المنتجات', 'scripts/': 'سكربتات بتساعدك في الشغل', 'e2e/': 'اختبارات بتفتح التطبيق في متصفح حقيقي', 'ui/': 'عناصر الشكل العامة: زراير وحقول', 'en/': 'النسخة الإنجليزي', 'ar/': 'النسخة العربي',
  'tokens.css': 'الألوان والمقاسات في مكان واحد', 'reset.css': 'بيمسح فروق المتصفحات', 'print.css': 'شكل الصفحة على الورق'
};
const treeNote = n => TREE_NOTE[n] || (/\.(test|spec)\.\w+$/.test(n) ? 'اختبارات «'+n.replace(/\.(test|spec)(\.\w+)$/, '$2')+'»' : '');
function parseTree(t){
  const root = {kids: []}, at = [root];
  for (const l of String(t).split('\n')){
    if (!l.trim()) continue;
    const d = Math.floor(l.match(/^ */)[0].length / 2), [name, what, why] = l.split('|').map(x => x.trim()), n = {name, what: what || treeNote(name), why, kids: []};
    (at[Math.min(d, at.length - 1)] || root).kids.push(n);
    at.length = Math.min(d, at.length - 1) + 1; at.push(n);
  }
  return root.kids;
}
// no tree written: the one the solution's file names make. One or two files side by side need no map
function filesTree(dir, names){
  if (names.length < 3 && !names.some(n => n.includes('/'))) return [];
  const root = {kids: []};
  for (const f of names){
    let at = root; const p = f.split('/');
    p.forEach((s, i) => { const name = i < p.length - 1 ? s+'/' : s; let k = at.kids.find(x => x.name === name); if (!k){ k = {name, what: treeNote(name), kids: []}; at.kids.push(k); } at = k; });
  }
  const sort = l => { l.sort((a, b) => /\/$/.test(b.name) - /\/$/.test(a.name)); l.forEach(k => sort(k.kids)); return l; };
  return dir ? [{name: dir+'/', what: 'فولدر المشروع: كل حاجة تخصّه جواه', kids: sort(root.kids)}] : sort(root.kids);
}
// a fence may say more than the name: «server.mjs (الجزء الجديد)» is that file too
const treeNames = t => [...new Set([...t.matchAll(/^~~~\w+[ \t]+(?:\d+[ \t]+){0,2}([\w.-]+(?:\/[\w.-]+)*\.\w+)(?:[ \t]+\([^\n]*\))?[ \t]*$/gm)].map(m => m[1]))];
const TREE_IC = {
  dir: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h4l2 2h7A1.5 1.5 0 0 1 18 7.5V15a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 15z" fill="currentColor"/></svg>',
  file: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 2.5h6.5L16 7v10.5H5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.5 2.5V7H16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
};
const treeKind = n => /\/$/.test(n) ? 'dir' : (n.match(/\.(\w+)$/) || [, 'x'])[1];
function treeRows(kids){
  return '<ul class="pt">'+kids.map(k => {
    const dir = /\/$/.test(k.name);
    const row = '<span class="tr-n" dir="ltr">'+TREE_IC[dir ? 'dir' : 'file']+'<code>'+esc(k.name)+'</code></span>'+
      '<span class="tr-t">'+(k.what ? '<span>'+fmt(k.what)+'</span>' : '')+(k.why ? '<small><b>ليه:</b> '+fmt(k.why)+'</small>' : '')+'</span>';
    return '<li data-k="'+esc(treeKind(k.name))+'">'+(dir && k.kids.length ? '<details open><summary class="tr">'+row+'</summary>'+treeRows(k.kids)+'</details>' : '<div class="tr">'+row+'</div>')+'</li>';
  }).join('')+'</ul>';
}
const treeHTML = kids => '<div class="ptree">'+treeRows(kids)+'</div>';
/* under the task: what the folder looks like when the project is done. A tree somebody wrote is open, one made from the file names waits to be opened */
function projTreeHTML(p, cat){
  const own = p.tree ? parseTree(p.tree) : null, kids = own || filesTree(p.dir, treeNames(dirText(cat, p)));
  if (!kids.length) return '';
  return '<details class="psol pstart ptree-b"'+(own ? ' open' : '')+'><summary>بنية المشروع: كل فولدر فيه إيه'+(own ? ' وليه' : '')+'</summary><div class="psol-b">'+treeHTML(kids)+'</div></details>';
}

/* ---------- the finished site, browsed: every page of a site: 1 project, its links and forms working, inside one sandboxed page ---------- */
const uri64 = (s, type) => 'data:'+type+';base64,'+btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const relPath = (from, to) => { const p = from.split('/').slice(0, -1); for (const s of to.split('/')) s === '..' ? p.pop() : s !== '.' && s !== '' && p.push(s); return p.join('/'); };
/* what a page inside the sandbox lacks, so a project's own script runs as it does from a real server: localStorage, the address and its ?query, pushState.
   Runs inside the page (its source is put in the <head>). SITE_CTX comes from the site viewer: the address and what was stored; a single preview has none and keeps things to itself */
function siteShim(){
  const c = window.SITE_CTX || {}, tell = m => c.url !== undefined && parent.postMessage(m, '*');
  let url = new URL(c.url || 'index.html', 'http://localhost/'), state = null;
  const box = (name, data) => { const s = {getItem: k => Object.hasOwn(data, k) ? data[k] : null, setItem: (k, v) => { data[k] = String(v); tell({siteStore: name, data}); }, removeItem: k => { delete data[k]; tell({siteStore: name, data}); },
    clear: () => { for (const k in data) delete data[k]; tell({siteStore: name, data}); }, key: i => Object.keys(data)[i] ?? null, get length(){ return Object.keys(data).length; }};
    try { Object.defineProperty(window, name, {value: s, configurable: true}); } catch(e){} };
  box('localStorage', c.localStorage || {}); box('sessionStorage', c.sessionStorage || {});
  const move = kind => (s, t, u) => { state = s; if (u !== undefined && u !== null){ url = new URL(u, url); tell({[kind]: url.pathname.slice(1)+url.search+url.hash}); } };
  history.pushState = move('sitePush'); history.replaceState = move('siteReplace');
  try { Object.defineProperty(history, 'state', {get: () => state, configurable: true}); } catch(e){}
  const go = u => tell({siteGo: String(u)});
  window.SITE_LOC = {get search(){ return url.search; }, set search(v){ go('?'+String(v).replace(/^\?/, '')); }, get href(){ return url.href; }, set href(v){ go(v); }, get pathname(){ return url.pathname; }, get origin(){ return url.origin; }, get host(){ return url.host; }, get hostname(){ return url.hostname; }, get protocol(){ return url.protocol; },
    get hash(){ return location.hash; }, set hash(v){ location.hash = v; }, assign: go, replace: go, reload: () => go(url.pathname.slice(1)+url.search), toString: () => url.href};
}
const SITE_SHIM = '<!--site-ctx--><script>('+siteShim+')()<\/script>';
const siteJs = code => code.replace(/(?<![\w$.'"`-])(?:window\.|document\.)?location\b(?!\s*[:'"-])/g, 'SITE_LOC').replace(/<\/script/g, '<\\/script');
function sitePage(files, page){
  const uri = (from, u) => { const f = relPath(from, u); return /\.svg$/.test(f) && files[f] ? uri64(files[f], 'image/svg+xml') : u; };
  const css = f => files[f].replace(/url\((["']?)([^"')]+)\1\)/g, (x, q, v) => 'url("'+uri(f, v)+'")');
  // a <link id> can be pointed at another file by the project's script (link.href = 'css/modern.css'): its <style> answers the same way
  const swap = (l, u) => { const id = (/\sid="([^"]*)"/.exec(l) || [])[1]; if (!id) return '';
    const all = Object.fromEntries(Object.keys(files).filter(f => /\.css$/.test(f)).map(f => [f, css(f)]));
    return '<script>(function(s,m,h){Object.defineProperty(s,"href",{get:function(){return h},set:function(v){var c=m[String(v).replace(/^(\\.\\.?\\/)+/,"")];h=String(v);if(c!==undefined)s.textContent=c}})})(document.getElementById('+JSON.stringify(id)+'),'+JSON.stringify(all).replace(/</g, '\\u003c')+','+JSON.stringify(u)+')<\/script>'; };
  const late = [];   // defer: runs after the page is read, in order, and every script sees the consts of the ones before it
  const html = files[page]
    .replace(/(<script\b(?![^>]*\ssrc=)(?![^>]*\stype="application)[^>]*>)([\s\S]*?)<\/script>/g, (l, a, code) => a+siteJs(code)+'<\/script>')
    .replace(/<link\b[^>]*rel="stylesheet"[^>]*href="([^":]+)"[^>]*>/g, (l, u) => { const f = relPath(page, u); return files[f] === undefined ? l : '<style'+(/\smedia="[^"]*"/.exec(l) || [''])[0]+(/\sid="[^"]*"/.exec(l) || [''])[0]+'>'+css(f)+'</style>'+swap(l, u); })
    .replace(/<script\b([^>]*)\ssrc="([^":]+)"([^>]*)><\/script>/g, (l, a, u) => { const f = relPath(page, u); if (files[f] === undefined) return l; const at = l.slice(0, l.indexOf('>')), mod = /type="module"/.test(at), s = '<script>'+(mod ? '{' : '')+siteJs(files[f])+(mod ? '\n}' : '\n')+'<\/script>'; if (mod || /\s(?:defer|async)\b/.test(at)){ late.push(s); return ''; } return s; })
    .replace(/(\s(?:src|href)=")([^":#]+\.svg)"/g, (x, a, u) => a+uri(page, u)+'"')
    .replace(/(\ssrcset=")([^"]+)"/g, (x, a, set) => a+set.split(/,\s+/).map(c => c.trim().replace(/^\S+/, u => uri(page, u))).join(', ')+'"');
  const all = late.length ? /<\/body>/.test(html) ? html.replace(/<\/body>/, () => late.join('')+'</body>') : html+late.join('') : html;
  return /<script/.test(all) ? all.replace(/<head[^>]*>/, m => m+SITE_SHIM) : all;
}
// inside each page: a click on a link of the site, or a form that is sent, asks the shell for the next page
// (and history.back(), and tells what a mailto: or tel: would open)
const SITE_NAV = '<script>(function(){function go(u){parent.postMessage(/^\\w+:/.test(u)?{siteSay:u}:{siteGo:u},"*")}history.back=function(){parent.postMessage({siteBack:1},"*")};addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]"),h=a&&a.getAttribute("href");if(!h||e.defaultPrevented||/^(#|https?:|data:|javascript:)/.test(h))return;e.preventDefault();go(h)});addEventListener("submit",function(e){var b=e.submitter,at=function(n){return b&&b.getAttribute("form"+n)||e.target.getAttribute(n)||""},m=at("method").toLowerCase()||"get",to=at("action");if(e.defaultPrevented||m==="dialog")return;e.preventDefault();var q=new URLSearchParams(new FormData(e.target,b&&b.name?b:undefined)).toString();go(to+(m==="get"&&q&&!/^mailto:/.test(to)?"?"+q:""))})})()<\/script>';
function siteShell(files, name){
  const pages = {};
  for (const f in files) if (/\.html$/.test(f)) pages[f] = liveDoc(sitePage(files, f)) + LIVE_HASH + SITE_NAV;
  const start = pages['index.html'] ? 'index.html' : Object.keys(pages)[0];
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+
    'html,body{height:100%;margin:0}body{display:flex;flex-direction:column;font:14px/1.5 "Segoe UI",system-ui,sans-serif;background:#e8eaed;color:#30343a}'+
    '#bar{display:flex;align-items:center;gap:8px;padding:7px 10px;direction:ltr}#bar button{width:34px;height:34px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;font:18px/1 sans-serif}#bar button:hover:enabled{background:#d5d8dd}#bar button:disabled{opacity:.35;cursor:default}'+
    '#bar button:focus-visible{outline:3px solid #2456c7}#u{flex:1;min-width:0;padding:6px 14px;border-radius:17px;background:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:Consolas,monospace;font-size:13px}iframe{flex:1;width:100%;border:0;background:#fff}'+
    '</style></head><body><div id="bar"><button id="b" type="button" aria-label="ارجع" disabled>&#8592;</button><button id="h" type="button" aria-label="الصفحة الرئيسية">&#8962;</button><span id="u" role="status"></span></div><iframe id="f" sandbox="allow-scripts allow-forms" title="'+esc(name)+'"></iframe>'+
    '<script>(function(){var P='+JSON.stringify(pages).replace(/</g, '\\u003c')+',H=[],M={},S='+JSON.stringify(start)+',D='+JSON.stringify(name)+',f=document.getElementById("f"),b=document.getElementById("b");'+
    'function abs(u){var c=(H[H.length-1]||S).split("?")[0].split("#")[0];if(!u||u[0]==="?")return c+u;var p=u[0]==="/"?[]:c.split("/").slice(0,-1);u.split(/[?#]/)[0].split("/").forEach(function(s){s===".."?p.pop():s&&s!=="."&&p.push(s)});return p.join("/")+(/\\/$/.test(u.split(/[?#]/)[0])||!p.length?(p.length?"/":"")+"index.html":"")+u.slice(u.split(/[?#]/)[0].length)}'+
    'function show(){var u=H[H.length-1],k=u.split(/[?#]/)[0],id=u.split("#")[1];document.getElementById("u").textContent=D+"/"+u;b.disabled=H.length<2;f.srcdoc=P[k]?P[k].replace("<!--site-ctx-->",function(){return "<scr"+"ipt>SITE_CTX="+JSON.stringify({url:u,localStorage:M.localStorage,sessionStorage:M.sessionStorage}).replace(/</g,"\\\\u003c")+"</scr"+"ipt>"})+(id?"<scr"+"ipt>addEventListener(\\"load\\",function(){location.hash="+JSON.stringify(id).replace(/</g,"\\\\u003c")+"})</scr"+"ipt>":""):"<!doctype html><html lang=ar dir=rtl><body style=\\"font:18px/1.8 sans-serif;padding:40px\\"><h1>404</h1><p>مفيش ملف اسمه <bdi>"+k.replace(/</g,"&lt;")+"</bdi> في المشروع.</p>"}'+
    'function back(){if(H.length>1){H.pop();show()}}addEventListener("message",function(e){var d=e.source===f.contentWindow&&e.data;if(!d)return;if(d.siteBack)back();else if(d.siteStore)M[d.siteStore]=d.data;else if(typeof d.sitePush==="string"||typeof d.siteReplace==="string"){if(typeof d.sitePush==="string")H.push(d.sitePush);else H[H.length-1]=d.siteReplace;b.disabled=H.length<2;document.getElementById("u").textContent=D+"/"+H[H.length-1]}else if(typeof d.siteSay==="string")document.getElementById("u").textContent=(/^mailto/.test(d.siteSay)?"هنا بيتفتح برنامج الإيميل: ":"هنا بيتفتح: ")+d.siteSay;else if(typeof d.siteGo==="string"){H.push(abs(d.siteGo));show()}});b.onclick=back;document.getElementById("h").onclick=function(){H.push(S);show()};H.push(S);show()})()<\/script></body></html>';
}

/* ---------- the ready files as one zip: the folder comes out of it with every file in its place ---------- */
function zipFiles(files){
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0;
  const T = Array.from({length: 256}, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
  const crc = b => { let c = -1; for (const x of b) c = T[(c ^ x) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; };
  const head = (sig, mid, n, d, more) => { const v = new DataView(new ArrayBuffer(mid.length * 2 + 4)); v.setUint32(0, sig, true); mid.forEach((x, i) => v.setUint16(4 + i * 2, x, true)); return [new Uint8Array(v.buffer), ...(more || [])]; };
  const w = x => [x & 65535, x >>> 16];
  for (const name in files){
    // 0x0800: the name is UTF-8. 0x5B99: 25 December 2025, a date every unzip accepts
    const n = enc.encode(name), d = enc.encode(files[name]), c = crc(d), f = [20, 0x0800, 0, 0, 0x5B99, ...w(c), ...w(d.length), ...w(d.length), n.length, 0];
    parts.push(...head(0x04034b50, f), n, d);
    dir.push(...head(0x02014b50, [20, ...f, 0, 0, 0, 0, 0, ...w(at)]), n);
    at += 30 + n.length + d.length;
  }
  const size = dir.reduce((s, x) => s + x.length, 0), k = Object.keys(files).length;
  return new Blob([...parts, ...dir, ...head(0x06054b50, [0, 0, k, k, ...w(size), ...w(at), 0])], {type: 'application/zip'});
}
const ZIPS = [];
function projZipHTML(p){
  const f = projFiles(p.ready), n = Object.keys(f).length;
  if (!p.dir || !n) return '';
  ZIPS.push({dir: p.dir, files: f});
  return '<button type="button" class="show-open zip-b" data-zip="'+(ZIPS.length - 1)+'">نزّل الملفات الجاهزة (zip، '+(n === 2 ? 'ملفين' : n.toLocaleString('ar-EG')+(n > 10 ? ' ملف' : ' ملفات'))+')</button>';
}
if (typeof document !== 'undefined') document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-zip]');
  if (!b) return;
  const z = ZIPS[+b.dataset.zip], a = document.createElement('a');
  a.href = URL.createObjectURL(zipFiles(Object.fromEntries(Object.entries(z.files).map(([k, v]) => [z.dir+'/'+k, v]))));
  a.download = z.dir+'.zip'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});
/* the finished site's picture, and the button that opens it to be used */
const projPicHTML = (p, i, say) => '<div class="ppic">'+(p.pic ? '<img src="'+(typeof LOOK !== 'undefined' && LOOK.img && LOOK.img['proj/'+p.pic] || 'img/proj/'+p.pic+'.jpg')+'" alt="الشكل النهائي: '+esc(xBare(p.t))+'" width="1200" height="760" loading="lazy">' : '')+
  '<button type="button" class="show-open" data-show="'+i+'">'+(say || 'افتح الموقع وهو شغال، صفحة صفحة')+' <span aria-hidden="true">↗</span></button></div>';
