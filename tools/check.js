// فحص المحتوى قبل الحفظ أو الرفع:  node tools/check.js
// بيقرا نفس الملفات اللي index.html بيحمّلها (من غير app.js) ويدوّر على الأخطاء الشائعة.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(f => !/(app|look|people)\.js$/.test(f)); // these need the page
// afterEvaluate: the promises of runJsCheck settle inside runInContext, so its timeout also stops a test that never ends
const ctx = vm.createContext({ console }, { microtaskMode: 'afterEvaluate' });
const tabOrigin = {};
// the owner's real machine data (computer name, user name, ISP addresses) must never reach a lesson.
// The words live in .private-words (git-ignored, one regex per line), so this file doesn't publish them.
const privFile = path.join(ROOT, '.private-words');
const priv = fs.existsSync(privFile) ? fs.readFileSync(privFile, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => new RegExp(l, 'i')) : [];
for (const f of files) {
  const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const re of priv) {
    const m = re.exec(code);
    if (m) { console.error(`✗ ${f}:${code.slice(0, m.index).split('\n').length}: فيه داتا حقيقية من جهاز صاحب المشروع («${m[0]}»). استخدم اسم مخترع`); process.exitCode = 1; }
  }
  // an invisible BOM or zero-width space in a lesson shows as nothing on the page; write it as the text ﻿ instead
  // (built from char codes: some tools turn a typed escape back into the real character)
  for (const [ch, name] of [[String.fromCharCode(0xFEFF), 'BOM (U+FEFF)'], [String.fromCharCode(0x200B), 'zero-width space (U+200B)']]) {
    const at = code.indexOf(ch);
    if (at >= 0) { console.error(`✗ ${f}:${code.slice(0, at).split('\n').length}: فيه حرف ${name} مخفي. اكتبه نص (backslash و ufeff) لو الدرس بيشرحه`); process.exitCode = 1; }
  }
  try { vm.runInContext(code, ctx, { filename: f }); }
  catch (e) { console.error('✗ ' + f + ': الملف فيه غلطة JavaScript ومش هيتقري:\n  ' + e.message); process.exit(1); }
}
// tools/build.js puts every script inside the single file, where the words of a closing tag in a string end the script: write <\\/script>.
// It used to be found only in GitHub Actions, after the push
for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js')))
  if (/<\/script/i.test(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'))) { console.error('✗ js/' + f + ': فيه </script> جوه الكود، هيكسر الملف الواحد: اكتبها <\\/script>'); process.exit(1); }
for (const f of ["js/app.js", "js/look.js", "js/people.js"]) {
  try { new vm.Script(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f }); }
  catch (e) { console.error('✗ ' + f + ': الملف فيه غلطة JavaScript ومش هيتقري:\n  ' + e.message); process.exit(1); }
}
const { DATA, DEEP, BREAK, SOL, CMP, MISSIONS, CHECK, TEACH, PRACTICE, CI, PRE, REF, CARD } = vm.runInContext('({DATA, DEEP, BREAK, SOL, CMP, MISSIONS, CHECK, TEACH, PRACTICE, CI, PRE, REF, CARD})', ctx);

const errors = [], warnings = [], LANG = vm.runInContext('LANG_TABS', ctx);
const err = (where, msg) => errors.push(where + ': ' + msg);
const warn = (where, msg) => warnings.push(where + ': ' + msg);
// every course has its own colour, sign and cover, and stands in a path (js/look-data.js); every picture named there exists
{
  const { LOOK, TAB_META } = vm.runInContext('({LOOK, TAB_META})', ctx), inPath = LOOK.paths.flatMap(p => p[1]);
  for (const k of Object.keys(DATA)) {
    for (const part of ['hue', 'gl', 'cover']) if (!LOOK[part][k]) err('js/look-data.js', 'الكورس «' + k + '» مالوش ' + part);
    if (!inPath.includes(k)) err('js/look-data.js', 'الكورس «' + k + '» مش موجود في أي مسار في LOOK.paths');
  }
  for (const s of LOOK.shots) if (!fs.existsSync(path.join(ROOT, 'img', 'look', s[0] + '.jpg'))) err('js/look-data.js', 'صورة ناقصة: img/look/' + s[0] + '.jpg');
}
const FLAGS = [undefined, 'danger', 'script', 'keys', 'term', 'console'];
const exampleLines = ex => ex.split('\n').filter(l => l.trim() && !/^\s*(#(?!(?:include|define|pragma|ifdef|ifndef|endif)\b|[A-Za-z_$][\w$]*\s*[=;(])|\/\/|REM\b)/.test(l)); // #name = ... is a JS private field, not a comment
// في اللغات دي # مش تعليق (في C و C++ بيبقى أمر preprocessor)، فلو المثال فيه «# 1. شرح» الطالب هينسخ كود مش بيتعمله compile
const HASH_FREE = ['cpp', 'go', 'kotlin', 'swift', 'js', 'ts', 'react', 'next', 'angular', 'spring', 'dotnet', 'rn', 'flutter', 'php', 'css'];
const HASH_STRICT = ['cpp', 'go', 'kotlin', 'swift'];
const hashComment = (tab, ex, flag) => {
  if (!ex || !HASH_FREE.includes(tab) || !/\bscript\b/.test(flag || '')) return null;
  const numbered = ex.split('\n').find(l => /^\s*#\s*\d+[.)]\s/.test(l));
  if (numbered) return numbered.trim();
  // Dockerfile و shell و YAML و Python و .env بيستخدموا # بجد
  if (!HASH_STRICT.includes(tab) || /^\s*(FROM|RUN|COPY|CMD|ENTRYPOINT|def |\$ |[\w.-]+:(\s|$)|[A-Z_]+=)/m.test(ex)) return null;
  const l = ex.split('\n').find(l => /^\s*#\s/.test(l));
  return l ? l.trim() : null;
};
// ~~~react / ~~~reactview: [height] [phone height] [strict] [crash] [title]. A box left open swallows the rest of the lesson, and a word nobody knows
// («Strict», «dark») would quietly become the title
const fences = (where, s) => {
  if (typeof s !== 'string' || !s.includes('~~~react')) return;
  let open = '', files = [];
  for (const l of s.split('\n')) {
    if (open) { if (/^~~~\s*$/.test(l)) open = ''; else if (/^\/\/\/\//.test(l) && !/^\/\/\/\/[ \t]+([\w./-]+\.([jt]sx?|css|svg|json)|index\.html)([ \t]+helper)?[ \t]*$/.test(l)) err(where, `سطر الملف «${l}» مش مفهوم: اكتبه //// Card.jsx (الامتدادات: jsx tsx js ts css svg json، و index.html)`); continue; }
    const m = l.match(/^~~~(\w*)[ \t]*(.*)$/);
    if (!m || !m[1]) continue;
    open = l;
    if (!/^react/.test(m[1])) continue;
    const t = m[2].trim().replace(/^(\d+)([ \t]+\d+)?(?=\s|$)/, h => { if (h.trim().split(/\s+/).some(n => n < 60 || n > 900)) err(where, `ارتفاع غريب في «${l}»: بالبيكسل، من 60 لـ 900`); return ''; }).trim(), rest = t.replace(/^((strict|crash)(\s+|$))+/, '');
    if (!['react', 'reactview'].includes(m[1])) err(where, `صندوق مش معروف: «${l}». المتاح ~~~react و ~~~reactview`);
    else if (/(^|\s)(strict|crash)$/i.test(rest)) err(where, `«${l}»: strict و crash بييجوا قبل العنوان، وبحروف صغيرة`);
    else if (/^[a-z][a-z\d \t]*$/.test(rest) || /^(strict|strct|stric|srict|stirct|strickt|strictmode|crash|crashes|crashed|crach|crsh)(?=\s|$)/i.test(rest)) err(where, `كلمة مش معروفة بعد ~~~${m[1]}: «${rest.split(/\s/)[0]}». المسموح: ارتفاع، ارتفاع الموبايل، strict، crash (الصندوق ده بيقع بقصد)، وبعدهم العنوان (اسم ملف، أو كلام فيه عربي أو حرف كبير)`);
  }
  if (open) err(where, `صندوق «${open}» مش مقفول بـ ~~~`);
};
// code inside ~~~ fences is shown as is (مش بيتفسر)، فالعد بيتم على الكلام اللي حواليه بس
// a ~~~ box ends at the first line that is only ~~~, so a file that has its own ~~~name boxes is shown cut into pieces
const nested = (where, s) => { fences(where, s); let open = false; for (const l of typeof s === 'string' ? s.split('\n') : []) { if (!open) open = l.startsWith('~~~'); else if (/^~~~\s*$/.test(l)) open = false; else if (/^~~~\w/.test(l)) return err(where, `صندوق ~~~ جوه صندوق («${l}»): الكود هيتقطع على الصفحة. استخدم علامة تانية زي :::`); } };
const noFence = s => typeof s === 'string' ? s.replace(/^~~~[^\n]*\n[\s\S]*?^~~~\s*$/gm, '') : s;
const brackets = (where, s, shown = true) => {
  if (typeof s !== 'string') return;
  const o = (s.match(/\[\[/g) || []).length, c = (s.match(/\]\]/g) || []).length;
  if (o !== c) err(where, `عدد [[ (${o}) مش زي عدد ]] (${c})`);
  if (/\[\[[^\]]*\n[^\]]*\]\]/.test(s)) err(where, '[[...]] مينفعش يعدّي على أكتر من سطر');
  // the page pairs [[ ]] with the same regex as fmt in app.js: whatever is left over shows on the page as raw brackets
  // (code that itself holds [[ or ]], like a[b[0]] or [[ -f x ]]: write it in a ~~~ fence or rephrase)
  else if (o === c && shown) for (const line of s.split('\n')) {
    const left = line.replace(/\[\[(.+?\]*)\]\]/g, '');
    if (/\[\[|\]\]/.test(left)) { err(where, '[[ ]] مش متقفلة صح، هتبان على الصفحة: «' + line.trim().slice(0, 80) + '»'); break; }
  }
  if (s.includes('$__{')) err(where, '$__{ فضلت زي ما هي');
  if (s.includes("$__bt")) err(where, "$__bt فضلت زي ما هي");
};

// pre («قبل ما تبدأ»): every target is "tab" or "tab/cmd" (or {to, why}) and has to exist, or the link opens nothing
const checkPre = (where, list) => {
  if (list === undefined) return;
  if (!Array.isArray(list)) return err(where, 'pre لازم يبقى array');
  list.forEach(p => {
    const to = typeof p === 'string' ? p : p && p.to;
    if (typeof to !== 'string') return err(where, 'pre: كل عنصر "tab/cmd" أو {to, why}');
    const i = to.indexOf('/'), t = i < 0 ? to : to.slice(0, i), c = i < 0 ? '' : to.slice(i + 1);
    if (!DATA[t]) err(where, `pre: مفيش تاب اسمه «${t}»`);
    else if (c && !DATA[t].some(x => x.items.some(it => it[0] === c))) err(where, `pre: مفيش درس «${c}» في ${t}`);
    if (p && p.why) brackets(where + ' (pre)', p.why);
  });
};
let total = 0;
for (const tab in DATA) {
  const seen = new Set();
  DATA[tab].forEach(cat => {
    if (![1, 2, 3].includes(cat.l)) err(`${tab} › ${cat.t}`, 'المستوى (l) لازم يبقى 1 أو 2 أو 3');
    checkPre(`${tab} › ${cat.t}`, cat.pre);
    (cat.projects || []).forEach(p => {
      if (!p.t) err(`${tab} › ${cat.t}`, 'مشروع من غير t');
      // dir: the project's folder name, typed in a terminal and later part of a URL
      if (p.dir !== undefined && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.dir)) err(`${tab} › ${cat.t} › ${p.t}`, 'dir لازم يبقى حروف إنجليزي صغيرة وأرقام وشرطة بس (my-page)');
      if (p.lvl && !['صغير', 'متوسط', 'كبير', 'فكرة'].includes(p.lvl)) err(`${tab} › ${cat.t} › ${p.t}`, 'lvl لازم يبقى صغير أو متوسط أو كبير أو فكرة');
      if (p.test !== undefined && (p.test !== 1 || !LANG.includes(tab))) err(`${tab} › ${cat.t} › ${p.t}`, 'test: 1 لاختبارات كورسات اللغات بس');
      if (LANG.includes(tab) && !p.test && /^(محاكاة|امتحان) /.test(p.t) && !/من صنعك/.test(p.t)) err(`${tab} › ${cat.t} › ${p.t}`, 'محاكاة امتحان من غير test: 1');
      ['t', 'what', 'done', 'ext'].forEach(k => brackets(`${tab} › ${cat.t} › مشروع «${p.t}» (${k})`, p[k]));
      if (p.ready !== undefined) { brackets(`${tab} › ${cat.t} › مشروع «${p.t}» (ready)`, noFence(p.ready)); fences(`${tab} › ${cat.t} › مشروع «${p.t}» (ready)`, p.ready); }
      if (p.sol !== undefined) { brackets(`${tab} › ${cat.t} › مشروع «${p.t}» (sol)`, noFence(p.sol)); fences(`${tab} › ${cat.t} › مشروع «${p.t}»`, p.sol); }
    });
    cat.items.forEach(it => {
      const ci = CI[`${tab}|${it[0]}`];
      if (ci) (Array.isArray(ci) ? ci : [ci]).forEach((c, i) => {
        const w = `${tab} › ${it[0]} › ci ${i + 1}`;
        if (!Array.isArray(c.os) || !c.os.length || c.os.some(o => !['ubuntu', 'macos', 'windows'].includes(o))) err(w, 'os لازم يبقى array من ubuntu و macos و windows');
        if (!['bash', 'zsh', 'sh', 'pwsh', 'powershell', 'cmd', 'node', 'python'].includes(c.sh)) err(w, 'sh مش معروف: ' + c.sh);
        if ((c.sh === 'powershell' || c.sh === 'cmd') && c.os.some(o => o !== 'windows')) err(w, c.sh + ' على windows بس');
        if (typeof c.run !== 'string' || !c.run.trim()) err(w, 'run لازم يبقى نص');
        if (!Array.isArray(c.expect) || !c.expect.length) err(w, 'expect لازم يبقى array فيه نص واحد على الأقل');
      });
    });
    cat.items.forEach(it => {
      const pr = PRACTICE[`${tab}|${it[0]}`];
      if (!pr) return;
      if (!Array.isArray(pr)) return err(`${tab} › ${it[0]}`, 'practice لازم يبقى array');
      pr.forEach((p, i) => {
        if (!p.t) err(`${tab} › ${it[0]}`, `تمرين ${i + 1} من غير t`);
        if (p.lvl && !['سريع', 'تطبيق', 'تحدي'].includes(p.lvl)) err(`${tab} › ${it[0]}`, `تمرين ${i + 1}: lvl لازم يبقى سريع أو تطبيق أو تحدي`);
        ['t', 'done'].forEach(k => brackets(`${tab} › ${it[0]} › تمرين ${i + 1} (${k})`, p[k]));
        if (p.sol !== undefined) brackets(`${tab} › ${it[0]} › تمرين ${i + 1} (sol)`, noFence(p.sol));
        // work («حلّها هنا»): every condition says what it checks and has something to check
        if (p.work !== undefined) {
          const ww = `${tab} › ${it[0]} › تمرين ${i + 1} (work)`;
          if (!p.work || !Array.isArray(p.work.checks) || !p.work.checks.length) err(ww, 'work محتاج checks فيها شرط واحد على الأقل');
          else if (p.work.react) {
            // a React drill: every condition is code that runs in the frame (js/react-live.js), and there is a solution to prove it with
            p.work.checks.forEach(c => {
              if (!c.say) err(ww, 'شرط من غير say'); else brackets(ww, c.say);
              if (typeof c.run !== 'string' || !/\breturn\b/.test(c.run)) return err(ww, 'شرط React محتاج run فيه return: «' + c.say + '»');
              try { new (async () => {}).constructor(c.run); } catch (e) { err(ww, 'run فيه غلطة كتابة («' + c.say + '»): ' + e.message); }
            });
            // the drill proves its own conditions (tools/work-check.js runs them): wrong answers that must fail, and another right one that must pass
            const wrong = p.work.bad, also = p.work.also, isCode = s => typeof s === 'string' && s.trim();
            if (!Array.isArray(wrong) || wrong.length < 2) err(ww, 'تمرين React محتاج bad: إجابتين غلط على الأقل [{ code, why }]، الغلطات اللي القارئ هيعملها فعلًا');
            else wrong.forEach((b, k) => { if (!b || !isCode(b.code) || !isCode(b.why)) err(ww, `bad رقم ${k + 1} محتاج code و why (الغلطة فين)`); });
            if (!Array.isArray(also) || !also.length) err(ww, 'تمرين React محتاج also: حل تاني صح على الأقل [code]، مكتوب بطريقة غير طريقة الحل');
            else if (!also.every(isCode)) err(ww, 'also لازم تبقى كود (نص): also: [R`…`]');
            if (p.work.sol === undefined && !/^~~~react/m.test(p.sol || '')) err(ww, 'تمرين React من غير حل يتفحص: صندوق ~~~react في sol، أو work.sol');
          }
          else p.work.checks.forEach(c => { if (!c.say) err(ww, 'شرط من غير say'); else brackets(ww, c.say); if (c.q === undefined && c.src === undefined && c.nosrc === undefined) err(ww, 'شرط من غير q ولا src ولا nosrc: «' + c.say + '»'); });
          if (p.work.start !== undefined && typeof p.work.start !== 'string') err(ww, 'start لازم يبقى نص');
        }
      });
    });
    cat.items.forEach(it => {
      total++;
      const [cmd, title, desc, ex, tr, flag] = it, w = `${tab} › ${cmd}`;
      if (!cmd) { err(`${tab} › ${cat.t}`, 'درس من غير cmd'); return; }
      // learn and out go through fmt(), which needs a string: an array there breaks the whole unit page
      const card = CARD[tab + '|' + cmd] || {};
      ['learn', 'out'].forEach(k => { if (card[k] !== undefined && typeof card[k] !== 'string') err(w, k + ' لازم يبقى نص مش array (صفحة الوحدة كلها بتقع)'); });
      [desc, ...Object.values(DEEP[tab + '|' + cmd] || {})].forEach(s => fences(w, s));
      [TEACH[tab + '|' + cmd], (SOL[tab + '|' + cmd] || {}).text, ...(PRACTICE[tab + '|' + cmd] || []).flatMap(p => [p.t, p.sol])].forEach(s => nested(w, s));
      if (seen.has(cmd)) err(w, 'الاسم ده متكرر في نفس التاب (التقدم هيتلخبط)');
      checkPre(w, PRE[tab + '|' + cmd]);
      const rf = REF[tab + '|' + cmd];
      if (rf !== undefined && (!Array.isArray(rf) || rf.some(x => !x || !x.t || !String(x.url || '').startsWith('https://')))) err(w, 'ref لازم يبقى array من {t, url} والـ url يبدأ بـ https://');
      seen.add(cmd);
      if (!title) warn(w, 'مفيش title (هيظهر فاضي في «اختبرني»)');
      if (!tr) warn(w, 'مفيش try');
      if (flag !== undefined && !String(flag).split(' ').every(f => FLAGS.includes(f))) err(w, `flag غير معروف: ${flag}`);
      // title and example are shown as written (no [[ ]] pairing); desc and try go through fmt
      brackets(w, title, false); brackets(w, ex, false); brackets(w, noFence(desc)); brackets(w, tr);
      const hc = hashComment(tab, ex, flag) || hashComment(tab, (SOL[tab + '|' + cmd] || {}).code, 'script');
      if (hc) err(w, `تعليق بـ # في كود مش بيفهمه: «${hc.slice(0, 50)}». استخدم // (الطالب هينسخ المثال ويشغّله)`);
      const d = DEEP[tab + '|' + cmd];
      if (d) ['why', 'how', 'when', 'mistakes'].forEach(k => { if (!d[k]) warn(w, `deep ناقصه ${k}`); brackets(w + ' (deep)', noFence(d[k])); });
      const sol = SOL[tab + '|' + cmd];
      const te = TEACH[tab + '|' + cmd];
      if (te !== undefined) { if (typeof te !== 'string' || !te.trim()) err(w, 'teach لازم يبقى نص'); else { brackets(w + ' (teach)', noFence(te)); if ((te.match(/^~~~/gm) || []).length % 2) err(w, 'teach: ~~~ مش مقفول'); } }
      if (sol) { if (typeof sol.text !== 'string' || !sol.text.trim()) err(w, 'sol لازم يبقى نص'); brackets(w + ' (sol)', noFence(sol.text)); if (sol.code !== undefined && typeof sol.code !== 'string') err(w, 'solCode لازم يبقى نص'); }
      const b = BREAK[tab + '|' + cmd];
      if (b) {
        b.forEach(s => brackets(w + ' (lines)', s));
        if (!ex) err(w, 'فيه lines بس مفيش example');
        else if (!/\bkeys\b/.test(flag || '') && exampleLines(ex).length !== b.length)
          err(w, `المثال فيه ${exampleLines(ex).length} سطر، و lines فيها ${b.length} شرح`);
      }
    });
  });
}

// روابط القاموس: «bash المستوى ٢: [[grep]]» لازم تشاور على درس موجود
const TAB_NAMES = { 'Vue': 'vue', 'Python للبيانات': 'pydata', 'الشبكات بعمق': 'net', 'bash': 'bash', 'VPS': 'vps', 'Git': 'git', 'Node': 'node', 'PostgreSQL': 'pg', 'Docker': 'docker', 'GitHub Actions': 'gha', 'Nginx': 'nginx', 'التشخيص': 'diag', 'المتصفح': 'web', 'الأمان': 'sec', 'WSL': 'wsl', 'ابدأ من هنا': 'start', 'PowerShell': 'ps', 'CMD': 'cmd', 'zsh': 'zsh', 'ssh config': 'sshc', 'فحص الكود': 'quality', 'MongoDB': 'mongo', 'Python': 'python', 'Desktop و Mobile': 'apps', 'من مشاريعي': 'real', 'اختصارات النظام': 'os', 'VS Code': 'vscode', 'JavaScript': 'js', 'TypeScript': 'ts', 'HTML و CSS': 'css', 'React': 'react', 'Next.js': 'next', 'Backend بـ Node': 'api', 'SQL و Prisma': 'data', 'Python و FastAPI': 'pyapi', 'PHP و MySQL': 'php', 'Flutter و Dart': 'flutter', 'الذكاء الاصطناعي': 'ai', 'بناء مشروع كامل': 'arch', 'الانترفيو': 'interview', 'DSA': 'dsa', 'هندسة البرمجيات': 'sweng', 'APIs متقدمة': 'apis', 'Cloud و DevOps': 'cloud', 'المشاريع': 'projects', 'الشغل والكارير': 'career', 'إنجليزي للمبرمج: قراية وكتابة': 'english', 'إنجليزي للمبرمج: كلام وانترفيو': 'speak', 'C# و .NET': 'dotnet', 'Angular': 'angular', 'Java و Spring Boot': 'spring', 'React Native و Expo': 'rn', 'C و C++': 'cpp', 'Kotlin و Android': 'kotlin', 'Swift و iOS': 'swift', 'Go (Golang)': 'go', 'الرموز': 'symbols', 'الملفات وامتداداتها': 'files' };
if (DATA.glossary) DATA.glossary.forEach(cat => cat.items.forEach(it => {
  const ref = it[4] || '', m = ref.match(/^(.*?)(?: المستوى [١٢٣123])?(?:: \[\[(.+)\]\])?$/);
  const tab = m && TAB_NAMES[m[1]];
  if (!tab) return err(`glossary › ${it[0]}`, `اسم التاب في المرجع مش معروف: «${ref}»`);
  if (m[2] && !DATA[tab].some(c => c.items.some(x => x[0] === m[2]))) err(`glossary › ${it[0]}`, `المرجع بيشاور على درس مش موجود: «${ref}»`);
}));

// language tabs: every spoken line (~~~de / ~~~en, ~~~words, ~~~dictate, ~~~speak, the sound of ~~~hear) needs its mp3: the owner's
// recording (node tools/de/de.js export --missing --lang <code>, then split and import). LANG_DRAFT=en: a course still being written
// on its own branch counts its missing lines in one note instead; CI never sets it, so main can't take a line without sound.
// WAITING: lines on the live site without a recording, read by the browser's voice. Lower the number as they get recorded, delete the entry at 0,
// and never raise it. (26 Dec 2026: 1061 became 0, every German line is recorded in both speeds.)
const DRAFT = (process.env.LANG_DRAFT || '').split(','), silent = {}, WAITING = {};
// New recordings don't go into git: a language's clips are judged by the committed list audio/<code>.txt (tools/lang/audio.js), here and in
// GitHub Actions alike. A folder that says something else gets a warning: the list is what the hosting is promised to have. (German's older
// clips are in git, so every checkout has a part of its folder: there only a clip the list doesn't know is worth a warning.)
const CLIPS = require('./lang/audio.js'), clipsOf = {};
const unheard = require('./de/de.js').sounded().filter(l => !CLIPS.has(clipsOf[l.code] = clipsOf[l.code] || CLIPS.clips(l.code), l.file));
for (const code of CLIPS.codes()) {
  const d = CLIPS.drift(code);
  if (d) warn('audio/' + code + '.txt', `القايمة مش زي فولدر audio/${code}: ${d.extra.length} مقطع في الفولدر ومش في القايمة، و ${d.missing.length} في القايمة ومش في الفولدر (زي ${[...d.extra, ...d.missing].slice(0, 3).join(' و ')}). لو الفولدر هو الكامل: node tools/de/de.js manifest --lang ${code}`);
  if (!CLIPS.manifest(code)) err('audio/' + code, `مفيش قايمة مقاطع، و GitHub Actions مش هيشوف الصوت: node tools/de/de.js manifest --lang ${code}`);
}
const waits = code => new Set(unheard.filter(l => l.code === code).map(l => l.file)).size <= (WAITING[code] || 0);
for (const l of unheard) {
  if (DRAFT.includes(l.code) || waits(l.code)) silent[l.code] = (silent[l.code] || new Set()).add(l.file);
  else err(`${l.at}`, `مفيش صوت للسطر «${l.text}» (${l.file}): node tools/de/de.js export --missing --lang ${l.code}، والتسجيل، وبعده import`);
}
for (const [code, set] of Object.entries(silent)) console.log(`صوت ${code}: ${set.size} ملف لسه متسجّلش`);
let oldSol = 0;
// ~~~words: word | meaning | example | the example's translation (the reader reads the example and has to understand it)
for (const dir of fs.readdirSync(path.join(ROOT, 'js', 'tabs'))) {
  const d = path.join(ROOT, 'js', 'tabs', dir);
  if (!fs.statSync(d).isDirectory()) continue;
  const seen = new Map(); // a ~~~fill / ~~~order / ~~~quiz line is its saved-answer key (js/lang.js): the same line twice in a tab opens solved
  for (const f of fs.readdirSync(d).filter(x => x.endsWith('.js'))) {
    const L = fs.readFileSync(path.join(d, f), 'utf8').split('\n'); let kind = null, late = false, q = null;
    const qz = () => { if (q){ const key = 'quiz:'+q.qt+'|'+q.opts.join('|'); if (seen.has(key)) err(q.at, `نفس سؤال «اختار» بنفس الاختيارات متكرر في التاب (أول مرة في ${seen.get(key)})، وده مفتاح حفظ الإجابة فالتاني هيفتح محلول`); else seen.set(key, q.at); } if (q && (q.n < 2 || q.ok !== 1)) err(q.at, `سؤال «اختار» لازم يبقى فيه اختيارين أو أكتر وواحد بس عليه « *» (فيه ${q.n} اختيار و ${q.ok} صح)`); q = null; };
    L.forEach((l, i) => {
      const k = l.match(/^(?:.*`)?~~~(de|en|dictate|hear|read|speak|words|quiz|order|fill)\b/); // a fence can open right after the template's backtick (sol: R`~~~en)
      if (k) { qz(); kind = k[1] === 'en' ? 'de' : k[1]; late = !l.startsWith('~~~'); return; }
      if (kind && /^~~~(?![A-Za-z])/.test(l)) { qz(); kind = null; return; }
      // ~~~quiz: every «? question» has 2+ options and exactly one « *»; ~~~order: «piece / piece || عربي»; ~~~fill: «… [answer] … || عربي»
      if (kind === 'quiz' && l.trim().startsWith('? ')) { qz(); q = {at: `js/tabs/${dir}/${f}:${i + 1}`, n: 0, ok: 0, qt: l.trim().slice(2).split(' || ')[0].trim(), opts: []}; }
      if (kind === 'quiz' && q && l.trim().startsWith('- ')) { q.n++; q.opts.push(l.trim().slice(2).split(' || ')[0].replace(/ \*$/, '').trim()); if (/ \*( \|\||$)/.test(l.trim())) q.ok++; }
      if (kind === 'fill' && l.trim() && !(/\[[^\]\/]+(\/[^\]\/]+)*\]/.test(l) && l.includes(' || '))) err(`js/tabs/${dir}/${f}:${i + 1}`, `سطر «أكمل» لازم يبقى «جملة فيها [الإجابة] || المعنى»: «${l.trim()}»`);
      if (['fill', 'order'].includes(kind) && l.trim()){
        const key = kind+':'+l.split(' || ')[0].trim(), at0 = `js/tabs/${dir}/${f}:${i + 1}`;
        if (seen.has(key)) err(at0, `نفس سطر التمرين متكرر في التاب (أول مرة في ${seen.get(key)})، وده مفتاح حفظ الإجابة فالتاني هيفتح محلول: غيّر واحد منهم: «${l.trim()}»`); else seen.set(key, at0);
      }
      if (kind === 'order' && l.trim() && !(l.includes(' / ') && l.includes(' || '))) err(`js/tabs/${dir}/${f}:${i + 1}`, `سطر «رتّب» لازم يبقى «كلمة / كلمة || المعنى»: «${l.trim()}»`);
      const at = `js/tabs/${dir}/${f}:${i + 1}`;
      if (kind === 'words' && l.trim() && l.split(' | ').length < 4) err(at, `كارت الكلمة ناقصه ترجمة المثال (العمود الرابع): «${l.trim()}»`);
      // ~~~de lines, the sound and questions of ~~~hear, the text and questions of ~~~read: «German || عربي»
      // (answer options «- …» and spelled letters «A, B, C» / «N, O, Punkt, at» need none)
      if (['de', 'hear', 'read'].includes(kind) && l.trim() && !l.includes('||') && !/^- /.test(l) && !/^(?:[A-ZÄÖÜ]|ß|Punkt|at|dot)(?:, (?:[A-ZÄÖÜ]|ß|Punkt|at|dot))*$/.test(l.trim())) {
        if (dir === 'dea1' && late) oldSol++; // the German solutions the lint used to skip (2026-12-20, queued in PLAN.md)
        else err(at, `جملة من غير ترجمة: ضيف « || الترجمة» في آخرها: «${l.trim()}»`);
      }
      // an answer option «- German * || عربي» (js/lang.js shows it once the reader answers); none for A–D, numbers, times, prices,
      // links, spelled names, and Richtig/Falsch/Ja/Nein, True/False/Yes/No (the page gives their meaning itself, LANGS.<code>.fixed)
      if (['hear', 'read'].includes(kind) && /^- /.test(l) && !l.includes(' || ')) {
        const t = l.slice(2).replace(/ \*$/, '').trim();
        if (!/^([A-Fa-f]|\d+|[A-ZÄÖÜ]\d*|Richtig|Falsch|Ja|Nein|True|False|Yes|No)$/.test(t) && !/^[£$€]?[\d:.,–\- ]+( Uhr| €| Euro| am| pm| ?p)?$/.test(t) && !/^([a-z]: )?www\./.test(t) && !/^[A-ZÄÖÜ](-[A-ZÄÖÜ])+$/.test(t))
          err(at, `اختيار من غير ترجمة: اكتبه «- الاختيار || الترجمة» (و « *» بعد الاختيار لو هو الصح): «${l.trim()}»`);
      }
    });
  }
}
if (oldSol) console.log(`ألماني: ${oldSol} سطر في الحلول لسه من غير ترجمة (في PLAN.md)`);
CMP.forEach((r, i) => { if (r.length !== 4) err(`CMP صف ${i + 1}`, 'لازم ٤ خانات: المهمة و bash و PowerShell و CMD'); });
MISSIONS.forEach((m, i) => { if (!m.t || !m.d || !m.s) err(`تحدي ${i + 1}`, 'ناقصه t أو d أو s'); });

// التمارين اللي بتتصحح لوحدها (check): الشكل صح، والحل المرجعي (solution) بيعدّي اختباراته
const CHECK_KEYS = { js: ['lang', 'starter', 'tests', 'solution'], sql: ['lang', 'starter', 'setup', 'expect', 'expectSql', 'solution', 'ordered'] };
const str = v => typeof v === 'string' && v.trim() !== '';
const checks = [];
for (const id in CHECK) {
  const ch = CHECK[id], w = id.replace('|', ' › ') + ' (check)';
  if (!ch || typeof ch !== 'object' || !CHECK_KEYS[ch.lang]) { err(w, 'check لازم يبقى { lang: "js" أو "sql", ... }'); continue; }
  Object.keys(ch).filter(k => !CHECK_KEYS[ch.lang].includes(k)).forEach(k => err(w, `مفتاح مش معروف: ${k} (المسموح: ${CHECK_KEYS[ch.lang].join(' ')})`));
  if (ch.starter !== undefined && typeof ch.starter !== 'string') err(w, 'starter لازم يبقى نص');
  if (ch.lang === 'js') {
    if (!str(ch.tests)) err(w, 'tests لازم يبقى نص فيه test(...)');
    if (!str(ch.solution)) err(w, 'solution (الحل المرجعي، مش بيظهر) لازم يبقى نص عشان الفحص يتأكد إن الاختبارات بتعدّي');
  } else {
    if (!str(ch.setup)) err(w, 'setup لازم يبقى نص فيه CREATE TABLE و INSERT');
    if ((ch.expect === undefined) === (ch.expectSql === undefined)) err(w, 'لازم واحد بس من expect (الصفوف) أو expectSql (استعلام مرجعي)');
    if (ch.expect !== undefined && !(Array.isArray(ch.expect) && ch.expect.every(r => Array.isArray(r) && r.every(v => v === null || ['string', 'number', 'boolean'].includes(typeof v)))))
      err(w, 'expect لازم يبقى مصفوفة صفوف، وكل صف مصفوفة قيم: [[1, "Sara"], [2, "Ali"]]');
    if (ch.expectSql !== undefined && !str(ch.expectSql)) err(w, 'expectSql لازم يبقى نص');
    if (ch.expect !== undefined && !str(ch.solution)) err(w, 'مع expect لازم solution (استعلام مرجعي مش بيظهر) عشان الفحص يتأكد إن الصفوف صح');
    if (ch.solution !== undefined && !str(ch.solution)) err(w, 'solution لازم يبقى نص');
    if (ch.ordered !== undefined && typeof ch.ordered !== 'boolean') err(w, 'ordered لازم true أو false');
  }
  checks.push([id, w, ch]);
}

// a test that leaves a rejected promise unhandled shouldn't crash the whole check; report it and fail
process.on('unhandledRejection', e => { console.error('✗ promise اترفض من غير catch في اختبار: ' + (e && e.message || e)); process.exitCode = 1; });
(async () => {
  const js = checks.filter(([, , ch]) => ch.lang === 'js' && str(ch.tests) && str(ch.solution));
  const runJs = (code, tests) => {
    Object.assign(ctx, { __code: code, __tests: tests, __r: null });
    vm.runInContext('runJsCheck(__code, __tests).then(r => { __r = r; })', ctx, { timeout: 3000 });
    if (!ctx.__r) throw new Error('الاختبارات مستنية timer أو I/O، والفحص بيدعم الكود اللي بيخلص من غير انتظار بس');
    return ctx.__r;
  };
  for (const [, w, ch] of js) {
    try {
      const r = await runJs(ch.solution, ch.tests), bad = r.results.filter(x => !x.ok);
      if (r.error) err(w, 'الحل المرجعي: ' + r.error);
      else bad.forEach(x => err(w, `الحل المرجعي مش بيعدّي «${x.name}»: ${x.msg}`));
      const s = await runJs(ch.starter || '', ch.tests);
      if (!s.error && s.results.length && s.results.every(x => x.ok)) warn(w, 'كود البداية (starter) بيعدّي كل الاختبارات من غير ما الطالب يعمل حاجة');
    } catch (e) { err(w, 'الحل المرجعي مخلصش في ٣ ثواني أو وقع: ' + e.message); }
  }
  // SQL: نفس PGlite اللي الصفحة بتستخدمه (vendor/pglite) بيشتغل في node كمان
  const sql = checks.filter(([, , ch]) => ch.lang === 'sql' && str(ch.setup) && (str(ch.solution) || str(ch.expectSql)));
  let sqlNote = '';
  if (sql.length) {
    let db;
    try {
      const zlib = require('zlib'), V = path.join(ROOT, 'vendor', 'pglite'), gz = f => zlib.gunzipSync(fs.readFileSync(path.join(V, f)));
      const { PGlite } = await import(require('url').pathToFileURL(path.join(V, 'index.js')).href);
      db = await PGlite.create({ pgliteWasmModule: await WebAssembly.compile(gz('pglite.wasm.gz')), initdbWasmModule: await WebAssembly.compile(gz('initdb.wasm.gz')), fsBundle: new Blob([gz('pglite.data.gz')]) });
    } catch (e) { sqlNote = ` (تمارين SQL متفحصتش: PGlite مشتغلش في node: ${e.message})`; }
    if (db) {
      // نفس اللي js/sql-worker.js بيعمله: قاعدة نضيفة، setup، وبعدين الاستعلام
      const run = async (setup, q) => {
        await db.exec('ROLLBACK').catch(() => {});
        await db.exec('RESET ALL; DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public; SET search_path TO public;');
        await db.exec(setup);
        const last = [...await db.exec(q, { rowMode: 'array' })].reverse().find(r => r.fields && r.fields.length);
        return last ? last.rows : [];
      };
      for (const [, w, ch] of sql) {
        try {
          const ref = ch.expectSql !== undefined ? ch.expectSql : ch.solution;
          const exp = ch.expect !== undefined ? ch.expect : await run(ch.setup, ref);
          if (str(ch.solution)) { const d = ctx.sqlDiff(await run(ch.setup, ch.solution), exp, ch.ordered); if (d) err(w, 'الحل المرجعي مش بيطلّع الناتج المتوقع: ' + d); }
          if (str(ch.starter)) { const s = await run(ch.setup, ch.starter).catch(() => null); if (s && !ctx.sqlDiff(s, exp, ch.ordered)) warn(w, 'كود البداية (starter) بيطلّع الناتج المتوقع من غير ما الطالب يعمل حاجة'); }
        } catch (e) { err(w, 'PostgreSQL رجّع error في setup أو الحل المرجعي: ' + e.message); }
      }
      await db.close();
    }
  }

  warnings.forEach(x => console.log('! ' + x));
  errors.forEach(x => console.log('✗ ' + x));
  console.log(`\n${Object.keys(DATA).length} تاب، ${total} درس، ${MISSIONS.length} تحدي، ${checks.length} تمرين بيتصحح لوحده | ${errors.length} خطأ، ${warnings.length} تنبيه${sqlNote}`);
  const teachN = Object.keys(TEACH).length;
  console.log(`الشرح خطوة بخطوة: ${teachN} من ${total} درس (${Math.round(teachN * 100 / total)}٪). التفاصيل لكل تاب: node tools/lesson.js`);
  // review log (verified.json): informational only, never fails the check
  const rv = {ok: 0, stale: 0, never: 0};
  Object.values(require('./verify.js').status()).forEach(list => list.forEach(l => rv[l.state]++));
  console.log(`المراجعة: ${rv.ok} درس اتجرّب، ${rv.stale} اتعدّل بعد ما اتراجع، ${rv.never} لسه (التفاصيل: node tools/verify.js)`);
  // the home page knows the tabs through js/meta.js and js/search-index.js, generated from the lessons
  const stale = require('./meta.js').sync(DATA, vm.runInContext('SHELLS', ctx));
  if (stale.length) {
    if (process.env.CI) { console.error('✗ ' + stale.join(' و ') + ' مش متحدّث: شغّل npm run check وارفعه'); process.exitCode = 1; }
    else console.log('اتحدّث: ' + stale.join(' و '));
  }
  process.exit(errors.length || process.exitCode ? 1 : 0);
})();
