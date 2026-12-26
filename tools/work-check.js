// بيتأكد إن كل تمرين «حلّها هنا» (حقل work في التمرين) شروطه سليمة، في Chrome حقيقي:
//   - الكود اللي التمرين بيبدأ بيه (work.start) لازم يقع في شرط واحد على الأقل (وإلا التمرين محلول من قبل ما يبدأ)
//   - الحل لازم يعدّي كل الشروط. الحل = work.sol لو مكتوب، وإلا الـ fence رقم work.solAt (الافتراضي 0) من نوع live أو html أو view في sol التمرين
// تمارين React (work.react) بتتفحص بنفس محرك الصفحة (js/react-live.js)، والحل = work.sol أو أول ~~~react (أو رقم solAt) في sol
//   وكل واحد منهم بيثبت إن شروطه بتفرّق: work.bad = [{ code, why }] إجابات غلط لازم كل واحدة تقع في شرط، و work.also = [code] حلول تانية صح لازم تعدّي كلهم
//   node tools/work-check.js <tab> --run    كمان بيشغّل كل صندوق ~~~react في التاب (دروس وحلول ومشاريع) ويقول أنهي واحد وقع، وطبع إيه في الـ console
//                                           والصندوق اللي مكتوب عليه crash (~~~react 170 crash) الغلطة فيه هي الدرس: لازم يقع. أي صندوق عمل غير المكتوب عليه يخلّي الأداة تخرج بـ 1
//   node tools/work-check.js <tab>          (Chrome من CHROME أو من مكانه المعتاد؛ لو مش موجود بيقول ويخرج 0)
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const L = require('./lib.js');
const tab = process.argv[2];
if (!tab) { console.error('اكتب التاب: node tools/work-check.js css'); process.exit(1); }
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && fs.existsSync(p));
const fix = s => String(s).split('$__{').join('$' + '{').split('$__bt').join('\x60').split('$__lt').join('<');
const raw = L.loadRaw({ [tab]: L.tabFiles()[tab] })[tab] || [];
const cases = [], bad = [], reacts = [];
for (const { item } of raw) (item.practice || []).forEach((p, i) => {
  if (!p.work) return;
  const where = `${item.cmd} › تمرين ${i + 1}`;
  let sol = p.work.sol;
  if (p.work.react) {
    if (sol === undefined) sol = [...fix(p.sol || '').matchAll(/^~~~react(?:view)?\b[^\n]*\n([\s\S]*?)^~~~\s*$/gm)].map(m => m[1].replace(/\n$/, ''))[p.work.solAt || 0];
    if (sol === undefined) return bad.push(`${where}: مفيش حل يتفحص (لا work.sol ولا ~~~react في sol)`);
    const o = { file: p.work.file, strict: !!p.work.strict, checks: p.work.checks.map(c => ({ say: fix(c.say), run: fix(c.run) })) };
    const start = fix(p.work.start || ''), add = (code, x) => reacts.push(Object.assign({ where, o, code, from: start }, x)), known = { [start.trim()]: 'هي نفس كود البداية', [fix(sol).trim()]: 'هي نفس الحل' };
    add(start, { start: true }); add(fix(sol), {});
    // the drill's own proof. A copy of the start or of the solution proves nothing new
    const more = (list, name, x) => (list || []).forEach((a, k) => {
      const code = fix(typeof a === 'string' ? a : a.code), n = `${name} رقم ${k + 1}${a.why ? ' («' + fix(a.why) + '»)' : ''}`;
      if (known[code.trim()]) return bad.push(`${where}: ${n} ${known[code.trim()]}، فمبتثبتش حاجة`);
      known[code.trim()] = 'اتكتبت قبل كده'; add(code, Object.assign({ name: n }, x));
    });
    more(p.work.bad, 'الإجابة الغلط', { wrong: true }); more(p.work.also, 'الإجابة الصح التانية', {});
    return;
  }
  if (sol === undefined) {
    const fences = [...fix(p.sol || '').matchAll(/^~~~(?:live|html|view)[^\n]*\n([\s\S]*?)^~~~\s*$/gm)].map(m => m[1].replace(/\n$/, ''));
    sol = fences[p.work.solAt || 0];
  }
  if (sol === undefined) return bad.push(`${where}: مفيش حل يتفحص (لا work.sol ولا fence في sol)`);
  cases.push({ where, start: fix(p.work.start || ''), sol: fix(sol), checks: JSON.parse(fix(JSON.stringify(p.work.checks))) });
});
// --run: every react box of the tab, as the lesson shows it
if (process.argv.includes('--run')) {
  const add = (where, t) => { for (const m of fix(t || '').matchAll(/^~~~(react(?:view)?)\b[ \t]*([^\n]*)\n([\s\S]*?)^~~~\s*$/gm)) reacts.push({ where: `${where} › ~~~${m[1]} ${m[2]}`.trim(), title: m[2], code: m[3].replace(/\n$/, ''), box: true }); };
  for (const { item: it } of raw) { add(it.cmd, [it.desc, it.teach, it.sol, ...Object.values(it.deep || {})].filter(x => typeof x === 'string').join('\n\n')); (it.practice || []).forEach((p, i) => add(`${it.cmd} › تمرين ${i + 1}`, [p.t, p.sol].join('\n\n'))); }
  for (const c of L.loadCats(tab)) (c.projects || []).forEach(p => add(`مشروع «${p.t}»`, (p.ready || '') + '\n\n' + (p.sol || '')));
}
if (!cases.length && !reacts.length && !bad.length) { console.log(`${tab}: مفيش تمارين فيها work`); process.exit(0); }
if (!chrome) { console.log(`${tab}: ${cases.length + reacts.filter(r => r.start).length} تمرين فيه work، و Chrome مش موجود هنا فمتفحصوش`); process.exit(0); }

if (cases.length) checkHTML();
(reacts.length ? checkReact() : Promise.resolve()).then(() => {
  const n = cases.length + reacts.filter(r => r.start).length;
  const boxes = reacts.filter(r => r.box).length, proof = reacts.filter(r => r.name).length;
  console.log(`${tab}: ${n} تمرين «حلّها هنا»${proof ? ` و ${proof} إجابة إثبات` : ''}${boxes ? ` و ${boxes} صندوق` : ''} اتفحص في Chrome، ${bad.length} مشكلة`);
  bad.forEach(b => console.log('  ✗ ' + b));
  process.exit(bad.length ? 1 : 0);
}).catch(e => { console.error('✗ ' + e.message); process.exit(1); });

function checkHTML() {
  // the page uses the site's own functions, cut out of js/app.js, so the check can't drift from what the reader gets
  const app = fs.readFileSync(path.join(L.ROOT, 'js/app.js'), 'utf8');
  const cut = (from, to) => { const a = app.indexOf(from), b = app.indexOf(to, a); if (a < 0 || b < 0) throw new Error('مش لاقي في app.js: ' + from); return app.slice(a, b); };
  const fns = cut('const liveDoc = ', '\n') + '\n' + cut('const workNorm = ', '/* a CSS condition') + cut('function workEval', 'const workMsg = ');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'workcheck-'));
  const page = path.join(dir, 'p.html');
  // every start and solution is rendered in its own frame (CSS conditions read computed styles from it); the frames are made while the page
  // is still parsing, so the page's load event waits for them, and the results are written on load
  fs.writeFileSync(page, '<!doctype html><meta charset="utf-8"><pre id="out"></pre><div id="frames" style="position:absolute;left:-9999px"></div><script>' + fns +
    '\nconst CASES = ' + JSON.stringify(cases).replace(/</g, '\\u003c') + ';\n' +
    'const mk = code => { const f = document.createElement("iframe"); f.style.cssText = "width:800px;height:600px"; f.srcdoc = liveDoc(code); document.getElementById("frames").append(f); return f; };\n' +
    'const FR = CASES.map(c => ({ start: mk(c.start), sol: mk(c.sol) }));\n' +
    'addEventListener("load", () => { document.getElementById("out").textContent = encodeURIComponent(JSON.stringify(CASES.map((c, i) => ({ start: workEval(c.start, c.checks, FR[i].start.contentDocument), sol: workEval(c.sol, c.checks, FR[i].sol.contentDocument) })))); });</script>');
  let dom;
  try { dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom', 'file:///' + page.replace(/\\/g, '/')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 180000, maxBuffer: 1 << 30 }); }
  finally { fs.rmSync(dir, { recursive: true, force: true }); }
  const m = dom.match(/<pre id="out">([^<]*)<\/pre>/);
  if (!m || !m[1]) { console.error('Chrome مرجّعش نتيجة'); process.exit(1); }
  const res = JSON.parse(decodeURIComponent(m[1]));
  res.forEach((r, i) => {
    const c = cases[i];
    if (r.start.every(Boolean)) bad.push(`${c.where}: كود البداية معدّي كل الشروط، فالتمرين محلول من قبل ما يبدأ`);
    r.sol.forEach((ok, j) => { if (!ok) bad.push(`${c.where}: الحل واقع في الشرط «${c.checks[j].say}»`); });
  });
}

/* React: a small page that loads js/react-live.js itself, served from the repo on a free local port (the vendor files need http), and several frames at a time:
   ten boxes, which mostly wait for their own timers, and four drills, which work all the time in one process, so more of them only makes their timers late. They sit on top of each other because Chrome stops the animation frames of one that is off the screen.
   The page sends the results back with a POST, since its frames work with real timers and --dump-dom doesn't wait for them */
function checkReact() {
  const http = require('http'), { spawn } = require('child_process');
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'workcheck-'));
  const run = async cases => {
    const wrap = document.createElement('div'); wrap.className = 'live'; document.body.append(wrap);
    const out = [];
    const one = c => new Promise(done => {
      const log = [], f = document.createElement('iframe'), o = c.box ? Object.assign(rxTitle(c.title), { code: c.code }) : Object.assign({}, c.o, { code: rxFull(c.code, c.from || ''), src: c.code });
      f.className = 'rx' + (c.box ? '' : ' rx-probe'); f.setAttribute('sandbox', 'allow-scripts allow-forms'); f.style.cssText = 'position:absolute;top:0;left:0;width:800px;height:500px;border:0'; f.rxCfg = o;
      const end = r => { clearTimeout(tm); removeEventListener('message', hear); f.remove(); done(r); };
      const tm = setTimeout(() => end({ hang: true, ok: [], why: [], log }), 60000);
      // a box is watched for a second after its first picture: enough for its effects and first timers
      const hear = e => { if (e.source !== f.contentWindow || e.data.rx === 'hi') return; if (e.data.log) log.push(...e.data.log.map(l => (l.k === 'log' ? '' : l.k + ': ') + l.t)); if (e.data.bad) f.rxBad = true; if (c.box && e.data.ready) setTimeout(() => end({ bad: !!f.rxBad, want: o.crash, log }), 1000); };
      addEventListener('message', hear);
      f.rxDone = r => end(r);
      f.srcdoc = RX_STUB; wrap.append(f);
    });
    for (const [box, many] of [[false, 4], [true, 10]]){
      const todo = cases.map((c, i) => i).filter(i => !!cases[i].box === box);
      await Promise.all(Array.from({ length: many }, async () => { while (todo.length){ const i = todo.shift(); out[i] = await one(cases[i]); } }));
    }
    await fetch('/done', { method: 'POST', body: JSON.stringify(out) });
  };
  const html = '<!doctype html><meta charset="utf-8"><body><script src="/js/react-live.js"></script><script>(' + run + ')(' + JSON.stringify(reacts).replace(/</g, '\\u003c') + ').catch(e => fetch("/done", { method: "POST", body: JSON.stringify({ error: String(e && e.stack || e) }) }))</script>';
  return new Promise((res, rej) => {
    let child;
    const srv = http.createServer((q, a) => {
      if (q.method === 'POST') { let b = ''; q.on('data', d => b += d).on('end', () => { a.end(); finish(null, JSON.parse(b)); }); return; }
      if (q.url === '/') return a.writeHead(200, { 'content-type': 'text/html' }), a.end(html);
      const f = path.join(L.ROOT, path.normalize(q.url.split('?')[0]));
      if (!/^\/(js\/react-live\.js|vendor\/react\/\w+\.js)$/.test(q.url) || !fs.existsSync(f)) return a.writeHead(404), a.end();
      a.writeHead(200, { 'content-type': 'text/javascript' }); fs.createReadStream(f).pipe(a);
    });
    const tm = setTimeout(() => finish(new Error('Chrome مرجّعش نتيجة')), 60000 + reacts.length * 10000);
    const finish = (e, r) => {
      clearTimeout(tm); srv.close(); srv.closeAllConnections();
      child.once('exit', () => { try { fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {} ; if (e) rej(e); else if (r.error) rej(new Error(r.error)); else { report(r); res(); } });
      child.kill();
    };
    srv.listen(+process.env.PORT || 0, '127.0.0.1', () => {
      child = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--user-data-dir=' + prof, 'http://127.0.0.1:' + srv.address().port + '/'], { stdio: 'ignore' });
      child.on('error', e => { clearTimeout(tm); srv.close(); rej(e); });
    });
  });
  function report(res) {
    res.forEach((r, i) => {
      const c = reacts[i];
      if (c.box) {
        const no = r.hang ? 'مخلصش في دقيقة' : r.bad === r.want ? '' : r.want ? 'مكتوب عليه crash وموقعش' : 'وقع (لو ده المقصود اكتب crash بعد الارتفاع)';
        if (no) bad.push(c.where + ': ' + no);
        return console.log((no ? '  ✗ ' + no + ': ' : r.want ? '  ✓ وقع زي المطلوب: ' : '  ✓ ') + c.where + r.log.slice(0, 12).concat(r.log.length > 12 ? ['… (' + r.log.length + ' سطر)'] : []).map(l => '\n      ' + l.split('\n').join('\n      ')).join(''));
      }
      if (r.hang) return bad.push(`${c.where}: ${c.name || (c.start ? 'كود البداية' : 'الحل')} مخلصش في دقيقة`);
      if (c.wrong) {
        if (r.ok.every(Boolean)) bad.push(`${c.where}: ${c.name} عدّت كل الشروط: ${c.o.checks.map(k => '«' + k.say + '»').join(' و ')}. فيه شرط ناقص أو ضعيف`);
        // a typo in the wrong answer would fail every condition and prove nothing about them
        else if (r.why.every(w => /^SyntaxError/.test(w))) bad.push(`${c.where}: ${c.name} فيها غلطة كتابة، فوقعت من غير ما الشروط تتجرّب (${r.why[0]})`);
        return;
      }
      if (c.start) { if (r.ok.every(Boolean)) bad.push(`${c.where}: كود البداية معدّي كل الشروط، فالتمرين محلول من قبل ما يبدأ`); }
      else r.ok.forEach((ok, j) => { if (!ok) bad.push(`${c.where}: ${c.name ? c.name + ' واقعة' : 'الحل واقع'} في الشرط «${c.o.checks[j].say}»${r.why[j] ? ' (' + r.why[j].split('\n')[0] + ')' : ''}`); });
    });
  }
}
