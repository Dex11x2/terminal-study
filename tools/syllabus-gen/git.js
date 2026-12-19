// بيبني syllabus/git.json (منهج كورس Git و GitHub) من المراجع الرسمية، مش من الذاكرة (ROADMAP القاعدة ١).
//   node tools/syllabus-gen/git.js <ref-dir>
// <ref-dir> فولدر (في الـ scratchpad) فيه:
//   git-src/            git clone --depth 1 --branch v2.56.0 --filter=blob:none --sparse https://github.com/git/git.git git-src
//                       جواه command-list.txt (التقسيم الرسمي للأوامر) و Documentation/*.adoc و Documentation/config و Documentation/includes
//                       (في Git Bash: MSYS_NO_PATHCONV=1 قبل git sparse-checkout set، وإلا المسارات اللي أولها / بتتغيّر لـ C:/Program Files/Git/…)
//   progit/             git clone --depth 1 https://github.com/progit/progit2.git progit   (كتاب Pro Git الرسمي: العناوين والأوامر بس، من غير نسخ نصه: CC BY-NC-SA)
//   gh-reference.md     gh help reference
//   gh-900.md           أهداف امتحان GitHub Foundations: learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900
// و syllabus/sources/git-used.json: أسماء أوامر و flags استخدمناها في شغلنا الحقيقي (أسماء بس).
//
// أنهي flag يدخل المنهج؟ وثائق git فيها أكتر من ١٥٠٠ flag. اللي بيدخل هو اللي مرجع رسمي بيستخدمه وهو بيعلّم: Pro Git، أو صفحات git التعليمية
// (gittutorial و giteveryday و gitworkflows و gitfaq…)، أو قسم EXAMPLES في صفحة الأمر؛ أو استخدمناه إحنا فعلًا. الباقي مستبعد بالسبب ده ومكتوب بالاسم.
// القرارات اليدوية (at و skip و note) اللي في الملف الموجود بتفضل زي ما هي لما تعيد البناء.
const fs = require('fs'), path = require('path');
const ref = process.argv[2];
if (!ref) { console.error('اكتب فولدر المراجع: node tools/syllabus-gen/git.js <ref-dir>'); process.exit(1); }
const SYL = path.join(__dirname, '..', '..', 'syllabus'), OUT = path.join(SYL, 'git.json');
const DOC = path.join(ref, 'git-src', 'Documentation'), BOOK = path.join(ref, 'progit');
const rd = f => fs.readFileSync(f, 'utf8').replace(/\r/g, '');
const USED = JSON.parse(rd(path.join(SYL, 'sources', 'git-used.json')));
const D = 'https://git-scm.com/docs/', B = 'https://git-scm.com/book/en/v2/';

// ---- documents
const inc = (txt, depth = 0) => depth > 4 ? txt : txt.replace(/^include::\{?(?:build_dir\}\/)?([\w./-]+)\[\]$/gm, (m, f) => {
  const p = path.join(DOC, f); return fs.existsSync(p) ? inc(rd(p), depth + 1) : '';
});
const unq = s => s.replace(/\{tilde\}/g, '~').replace(/\{caret\}/g, '^').replace(/\\([{}.])/g, '$1').replace(/\{startsb\}/g, '[').replace(/\{endsb\}/g, ']');
const page = n => { const p = path.join(DOC, n + '.adoc'); return fs.existsSync(p) ? inc(rd(p)) : ''; };
// a man page's section by its underlined heading
const section = (txt, re) => { const m = [...txt.matchAll(/^([^\n]+)\n(-{4,})$/gm)], i = m.findIndex(x => re.test(x[1])); return i < 0 ? '' : txt.slice(m[i].index, m[i + 1] ? m[i + 1].index : txt.length); };

// ---- the teaching corpus: where an official text uses a command
const bookFiles = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (!/^(\.git|images|09-git-and-other-scms|B-embedding-git)$/.test(f)) walk(p); } else if (f.endsWith('.asc') && !/^(ch09|B-)/.test(f)) bookFiles.push(p); } })(BOOK);
const book = bookFiles.map(rd).join('\n');
const GUIDES = ['gittutorial', 'gittutorial-2', 'giteveryday', 'gitworkflows', 'gitfaq', 'gitcore-tutorial', 'gitsubmodules', 'gitcredentials', 'gitcli', 'gitglossary', 'gitdatamodel', 'gitrevisions', 'gitignore', 'gitattributes', 'githooks', 'gitmailmap', 'gitmodules'].filter(g => fs.existsSync(path.join(DOC, g + '.adoc')));
const list = rd(path.join(ref, 'git-src', 'command-list.txt')).split('\n').filter(l => /^(git|scalar)/.test(l)).map(l => { const [n, cat] = l.trim().split(/\s+/); return { n, cat }; });
const cmds = list.filter(c => /^git-/.test(c.n)).map(c => ({ ...c, s: c.n.slice(4) }));
const guides = GUIDES.map(page).join('\n');
const examples = cmds.map(c => section(page(c.n), /^EXAMPLES?/i)).join('\n');
// command lines: «git <globals> cmd args» up to the end of the code span or line
const uses = {};
for (const [src, txt] of [['Pro Git', book], ['صفحات git التعليمية', guides], ['أمثلة صفحة الأمر', examples]])
  for (const line of txt.replace(/\\\n\s*/g, ' ').split('\n'))
    for (const m of line.matchAll(/\bgit((?: -[cC] \S+| --?[\w-]+(?:=\S+)?)*) ([a-z][a-z-]*)((?: [^`'|&;]*)?)/g))
      (uses[m[2]] = uses[m[2]] || []).push({ src, globals: m[1], args: ' ' + m[3].replace(/\s#.*$/, '') + ' ' });
const hasFlag = (args, f) => f.startsWith('--') ? new RegExp('(?<![\\w-])' + f + '(?![\\w-])').test(args)
  : new RegExp('\\s-[A-Za-z]*' + f[1] + (/[0-9]/.test(f[1]) ? '' : '[A-Za-z0-9]*') + '(?=[\\s=])').test(args) && !new RegExp('\\s--[a-z-]*\\s').test(' ' + f + ' ');
const where = (cmd, flags) => { const u = (uses[cmd] || []).find(u => flags.some(f => hasFlag(u.args, f))); if (u) return u.src; const k = USED.git[cmd] || {}; if (flags.some(f => (k.flags || []).includes(f))) return 'استخدمناه'; if (flags.some(f => (EXTRA.opt[cmd] || []).includes(f))) return WHY; };
const usedCmd = c => (uses[c] || [])[0] ? uses[c][0].src : USED.git[c] ? 'استخدمناه' : undefined;

// أساسيات أحدث من الكتاب أو مبيستخدمهاش في مثال: داخلين بقرار، ومكتوبين هنا عشان يبان إنهم مش من القاعدة اللي فوق
const EXTRA = {
  opt: { rebase: ['--skip', '--autosquash', '--autostash', '--update-refs', '--exec'], commit: ['--fixup', '--squash'], fetch: ['--prune'], stash: ['--staged'], branch: ['--sort'], switch: ['--discard-changes', '--detach'], push: ['--dry-run'], clean: ['-X'], tag: ['--sort'], restore: ['--staged', '--patch'], 'cherry-pick': ['-x', '--continue'], revert: ['--continue'], merge: ['--no-commit', '--continue'], clone: ['--single-branch'], diff: ['--ignore-blank-lines', '--color-moved'], log: ['--all-match'], blame: ['-w', '--ignore-rev', '--ignore-revs-file'] },
  sub: { bisect: ['good', 'bad', 'skip'], worktree: ['lock', 'move', 'repair'], config: ['get', 'set', 'unset', 'edit'], stash: ['clear'], reflog: ['show', 'expire'], 'sparse-checkout': ['list'], maintenance: ['run', 'start', 'stop'], history: ['reword', 'split'], notes: ['show'] },
  cfg: ['pull.ff', 'push.autoSetupRemote', 'fetch.prune', 'rebase.autoStash', 'rebase.autoSquash', 'rebase.updateRefs', 'gpg.format', 'gpg.ssh.allowedSignersFile', 'alias.*', 'branch.sort', 'tag.sort', 'user.useConfigOnly', 'commit.verbose', 'diff.colorMoved', 'blame.ignoreRevsFile', 'core.longPaths', 'core.ignoreCase', 'core.fileMode', 'include.path', 'includeIf.<condition>.path'],
};
const WHY = 'أساسي وأحدث من الكتاب';
const items = [], ids = new Set();
const add = it => { for (const k of Object.keys(it)) if (it[k] === undefined) delete it[k]; if (ids.has(it.id)) return; ids.add(it.id); items.push(it); };

// ---- commands (command-list.txt is git's own classification)
const GROUP = { mainporcelain: 'أوامر الشغل اليومي (main porcelain)', ancillarymanipulators: 'أوامر مساعدة: بتغيّر', ancillaryinterrogators: 'أوامر مساعدة: بتعرض', foreignscminterface: 'ربط بأنظمة تانية والإيميل', plumbinginterrogators: 'plumbing: بيقرا', plumbingmanipulators: 'plumbing: بيكتب', synchingrepositories: 'plumbing: مزامنة', synchelpers: 'plumbing: مزامنة', purehelpers: 'plumbing: مساعدين', complete: 'تكميل' };
const SKIP_CMD = {
  citool: 'شباك رسومي قديم (git gui).', gui: 'شباك رسومي: الكورس بالترمنال و VS Code.', 'filter-branch': 'صفحته الرسمية نفسها بتقول متستخدمهوش: البديل git filter-repo.',
  instaweb: 'واجهة ويب قديمة: GitHub مكانها.', 'fast-export': 'نقل تاريخ بين أنظمة.', 'fast-import': 'نقل تاريخ بين أنظمة.', 'show-branch': 'بديله الأوضح: git log --graph --oneline.', diagnose: 'لفريق git نفسه لما تبلّغ عن bug.', bugreport: 'لفريق git نفسه لما تبلّغ عن bug.',
  whatchanged: 'متعلّم إنه هيتشال، بديله git log --raw.', annotate: 'نفس git blame، موجود للتوافق القديم بس.',
};
const inCourse = new Set();
for (const c of cmds) {
  const txt = page(c.n); if (!txt) continue;
  const src = usedCmd(c.s), main = /mainporcelain|ancillary/.test(c.cat), exp = /THIS (COMMAND|BEHAVIOR) IS EXPERIMENTAL/i.test(txt);
  let skip = SKIP_CMD[c.s];
  if (!skip && c.cat === 'foreignscminterface' && !/request-pull/.test(c.s)) skip = 'ربط بنظام تاني (svn و p4 و cvs) أو إرسال patches بالإيميل.';
  if (!skip && !main && !src) skip = 'أمر داخلي (plumbing) ومفيش مرجع تعليمي رسمي بيستخدمه.';
  if (!skip && !main && !USED.git[c.s] && !/^(cat-file|hash-object|ls-files|ls-tree|rev-parse|rev-list|merge-base|for-each-ref|update-index|write-tree|commit-tree|read-tree|update-ref|symbolic-ref|show-ref|verify-pack|apply|check-ignore|check-attr|ls-remote|stripspace|credential|merge-file|diff-tree)$/.test(c.s)) skip = 'أمر داخلي (plumbing): بيستخدمه git نفسه أو سكربتات متخصصة.';
  if (!skip) inCourse.add(c.s);
  add({ id: 'cmd:' + c.s, kind: 'git-command', name: 'git ' + c.s, group: GROUP[c.cat] || c.cat, ref: 'git docs', url: D + c.n, from: src, note0: exp ? 'تجريبي حسب صفحته' : undefined, skip });
}
add({ id: 'cmd:gitk', kind: 'git-command', name: 'gitk', group: GROUP.mainporcelain, ref: 'git docs', url: D + 'gitk', skip: 'شباك رسومي: الكورس بالترمنال و VS Code.' });

// ---- subcommands and flags of every command in the course
const FORMS = {}; // cmd -> terms [[-a, --all], …]
for (const c of cmds.filter(c => inCourse.has(c.s))) {
  const txt = page(c.n), syn = section(txt, /^SYNOPSIS/).replace(/['`]/g, '');
  const subs = new Set([...syn.matchAll(new RegExp('^\\s*git ' + c.s + ' \\[?([a-z][a-z-]+)\\]?(?=\\s|$)', 'gm'))].map(m => m[1]));
  if (/^(stash|remote|worktree|submodule|bisect|reflog|notes|sparse-checkout|bundle|maintenance|config|rerere|history|refs)$/.test(c.s))
    for (const m of txt.matchAll(/^[`'_]*([a-z][a-z-]+)[`'_]*(?: [^\n]*)?::$/gm)) if (new RegExp('\\b' + c.s + '[^\\n]*\\b' + m[1] + '\\b').test(syn) || /^(maintenance|rerere)$/.test(c.s)) subs.add(m[1]);
  for (const s of EXTRA.sub[c.s] || []) subs.add(s);
  for (const s of subs) {
    const u = (uses[c.s] || []).find(u => new RegExp('^\\s+' + s + '(?=\\s)').test(u.args)), mine = ((USED.git[c.s] || {}).subs || []).includes(s), extra = (EXTRA.sub[c.s] || []).includes(s);
    add({ id: `sub:${c.s} ${s}`, kind: 'git-sub', name: `git ${c.s} ${s}`, group: 'git ' + c.s, ref: 'git docs', url: D + c.n, from: u ? u.src : mine ? 'استخدمناه' : extra ? WHY : undefined,
      skip: u || mine || extra ? undefined : 'مفيش مرجع تعليمي رسمي بيستخدمه ومحتجناهوش.' });
  }
  const body = txt.slice(txt.search(/^DESCRIPTION$/m));
  for (const m of body.matchAll(/((?:^[`'_-][^\n]*::\n)+)/gm)) {
    const names = [...new Set(m[1].split('\n').filter(l => /^-/.test(unq(l).replace(/[`'_]/g, ''))).flatMap(l => [...unq(l).replace(/[`'_]/g, '').matchAll(/(?<![\w-])(--(?:\[no-\])?[a-z][a-z-]*|-[A-Za-z0-9])(?![\w-]*\]?[a-z])/g)].map(x => x[1].replace('[no-]', ''))))];
    if (!names.length) continue;
    const no = names.filter(n => n.startsWith('--')).map(n => n.replace('--', '--no-')), long = names.find(n => n.startsWith('--')) || names[0];
    const src = where(c.s, [...names, ...no]);
    add({ id: `opt:${c.s} ${long}`, kind: 'git-option', name: `git ${c.s} ${long}`, names: names.length > 1 ? names : undefined, cmd: c.s, group: 'git ' + c.s, ref: 'git docs',
      url: D + c.n + '#Documentation/' + c.n + '.txt-' + encodeURIComponent(long), from: src, skip: src ? undefined : 'مفيش مرجع تعليمي رسمي بيستخدمه ومحتجناهوش: في git <الأمر> --help.' });
  }
}
// flags of git itself
for (const [f, why] of [['-C', 'تشغّل الأمر على فولدر تاني'], ['-c', 'إعداد للأمر ده بس'], ['--no-pager', ''], ['--version', '']])
  add({ id: 'opt:git ' + f, kind: 'git-option', name: 'git ' + f, cmd: '', group: 'git نفسه', ref: 'git docs', url: D + 'git', from: 'استخدمناه' });

// ---- configuration variables
const cfgText = (book + '\n' + guides + '\n' + examples).toLowerCase(), mineCfg = new Set((USED.config || []).map(x => x.toLowerCase()));
const cdir = path.join(DOC, 'config');
for (const f of fs.readdirSync(cdir).sort())
  for (const m of rd(path.join(cdir, f)).matchAll(/^[`'_]*([a-z][\w-]*(?:\.<[^>\n]+>)?\.[\w.*<>-]+?)[`'_]*::$/gmi)) {
    const n = m[1], key = n.toLowerCase(), re = new RegExp('(?<![\\w.])' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/<[^>]+>/g, '[^\\s=]+') + '(?![\\w-])');
    const src = re.test(book.toLowerCase()) ? 'Pro Git' : re.test(cfgText) ? 'صفحات git التعليمية' : mineCfg.has(key) ? 'استخدمناه' : EXTRA.cfg.some(x => x.toLowerCase() === key) ? WHY : undefined;
    const foreign = /^(sendemail|imap|gitcvs|svn|gui|guitool|gitweb|instaweb|sequence\.|uploadpack|uploadarchive|receive|trace2|http\.<url>|lsrefs|pack\.|index\.|fsck\.|gc\.|repack|bitmap|transfer)/i.test(n) && !/^(استخدمناه|أساسي)/.test(src || '');
    add({ id: 'cfg:' + n, kind: 'git-config', name: n, group: 'إعدادات ' + n.split('.')[0] + '.*', ref: 'git docs', url: D + 'git-config#Documentation/git-config.txt-' + encodeURIComponent(n.replace(/[<>.]/g, '')), from: src,
      skip: !src ? 'مفيش مرجع تعليمي رسمي بيستخدمه ومحتجناهوش: في git help config.' : foreign ? 'إعداد لسيرفر git أو الإيميل أو الشباك الرسومي.' : undefined });
  }

for (const n of EXTRA.cfg) add({ id: 'cfg:' + n, kind: 'git-config', name: n, group: 'إعدادات ' + n.split('.')[0] + '.*', ref: 'git docs', url: D + 'git-config', from: WHY });

// ---- syntaxes: naming a commit, .gitignore patterns, .gitattributes, hooks, environment variables
for (const m of page('revisions').matchAll(/^('[^\n]+)::$/gm)) {
  const all = unq(m[1]).replace(/'/g, '').replace(/\\\.\.\./, '...'), n = all.split(', e.g.')[0].trim();
  if (/^(<rev>|\^<rev>|\^<rev> \(caret\) Notation)$/.test(n)) { if (n === '^<rev>') add({ id: 'rev:^<rev>', kind: 'git-syntax', name: '^<rev>', group: 'تسمية الـ commits (gitrevisions)', ref: 'git docs', url: D + 'gitrevisions' }); continue; }
  add({ id: 'rev:' + n, kind: 'git-syntax', name: n, group: 'تسمية الـ commits (gitrevisions)', ref: 'git docs', url: D + 'gitrevisions',
    skip: /\^\{|\^-|\^@|\^!|:\[<n>|^<sha1>|describeOutput/.test(n) && !/\^\{\/|<type>/.test(n) && !/^<sha1>/.test(n) ? 'صيغة نادرة لسكربتات: في gitrevisions.' : undefined });
}
for (const [n, d] of [['# و السطر الفاضي', 'comments'], ['!', 'استثناء'], ['/ في الأول', 'مربوط بالفولدر'], ['/ في الآخر', 'فولدرات بس'], ['* و ? و [a-z]', 'wildcards'], ['**', 'أي عمق']])
  add({ id: 'ign:' + n, kind: 'git-syntax', name: n, group: 'قواعد .gitignore', ref: 'git docs', url: D + 'gitignore' });
add({ id: 'ign:files', kind: 'git-syntax', name: '.git/info/exclude و core.excludesFile', group: 'قواعد .gitignore', ref: 'git docs', url: D + 'gitignore' });
for (const m of page('gitattributes').matchAll(/^`([\w-]+)`\n[~^]{3,}$/gm))
  add({ id: 'attr:' + m[1], kind: 'git-syntax', name: m[1], group: '.gitattributes', ref: 'git docs', url: D + 'gitattributes',
    skip: /^(builtin_objectmode|delta|encoding|conflict-marker-size|whitespace|ident|working-tree-encoding)$/.test(m[1]) && !new RegExp('\\b' + m[1] + '\\b').test(rd(path.join(BOOK, 'book/08-customizing-git/sections/attributes.asc'))) ? 'خاصية نادرة: في gitattributes.' : undefined });
const bookHooks = rd(path.join(BOOK, 'book/08-customizing-git/sections/hooks.asc'));
for (const m of page('githooks').matchAll(/^([a-z][\w-]+)\n~{3,}$/gm)) {
  const h = m[1], mail = /applypatch/.test(h), inBook = new RegExp('`' + h + '`').test(bookHooks);
  add({ id: 'hook:' + h, kind: 'git-syntax', name: h, group: 'hooks', ref: 'git docs', url: D + 'githooks#_' + h.replace(/-/g, '_'), from: inBook ? 'Pro Git' : undefined, skip: mail ? 'خاص بـ patches الإيميل.' : inBook ? undefined : 'hook نادر: في githooks.' });
}
for (const n of [...new Set([...rd(path.join(BOOK, 'book/10-git-internals/sections/environment.asc')).matchAll(/`(GIT_[A-Z_]+)`/g)].map(m => m[1]))])
  add({ id: 'env:' + n, kind: 'git-syntax', name: n, group: 'متغيرات البيئة', ref: 'Pro Git', url: B + 'Git-Internals-Environment-Variables' });

// ---- concepts: Pro Git's table of contents (=== and ====)
const CH = { '01': 'Getting Started', '02': 'Git Basics', '03': 'Git Branching', '04': 'Git on the Server', '05': 'Distributed Git', '06': 'GitHub', '07': 'Git Tools', '08': 'Customizing Git', '10': 'Git Internals' };
const SKIP_H = [[/^(Summary|The Pros|The Cons|Usage Notes)$/, null], [/GitLab|GitWeb|Git Daemon|Smart HTTP|Third Party|Setting Up the Server|^Installation$|^Administration$|^Basic Usage$|^Working Together$/, 'سيرفر git خاص بيك: الكورس على GitHub. (الـ bare repo والبروتوكولات داخلين.)'],
  [/Patches from Email|Public Project over Email|Installing from Source|Dictator and Lieutenants|A Short History|An Example Git-Enforced|^Server-Side Hook$/, 'مش محتاجه مبرمج شغال على GitHub: في Pro Git.'], [/filter-branch/, 'الأداة نفسها اتقالك متستخدمهاش: البديل filter-repo.'], [/^Services$|Octokit/, 'اتلغى أو مكتبة لغة.']];
for (const [n, ch] of Object.entries(CH)) {
  const dir = fs.readdirSync(path.join(BOOK, 'book')).find(d => d.startsWith(n + '-')), master = rd(path.join(BOOK, fs.readdirSync(BOOK).find(f => f.startsWith('ch' + n))));
  for (const f of [...master.matchAll(/include::(book\/[^[]+)\[/g)].map(m => m[1])) {
    let sec = '';
    for (const m of rd(path.join(BOOK, f)).matchAll(/^(={3,4}) (.+)$/gm)) {
      const t = m[2].replace(/`/g, ''); if (m[1] === '===') sec = t;
      const s = SKIP_H.find(([re]) => re.test(t)); if (s && s[1] === null) continue;
      add({ id: `book:${n}/${sec === t ? t : sec + ' › ' + t}`, kind: 'git-concept', name: t, group: `Pro Git ${+n}: ${ch}` + (sec === t ? '' : ' › ' + sec), ref: 'Pro Git', url: B + (ch + '-' + sec).replace(/[^\w]+/g, '-').replace(/-$/, ''), skip: s && s[1] });
    }
  }
}
// a section whose points are listed one by one under it is a heading, not an item
for (const it of items) if (/^book:/.test(it.id) && !it.id.includes(' › ') && !it.skip && items.some(x => x.id.startsWith(it.id + ' › ') && !x.skip)) it.skip = 'عنوان: بنوده متقسمة تحته بند بند.';
for (const [g, t] of [['giteveryday', 'أقل مجموعة أوامر لكل دور'], ['gitworkflows', 'طرق شغل الفرق'], ['gitdatamodel', 'نموذج البيانات: objects و references و index و reflogs'], ['gitfaq', 'الأسئلة الشايعة'], ['gitmailmap', '.mailmap'], ['gitcredentials', 'حفظ الباسورد والـ token'], ['gitnamespaces', '']])
  add({ id: 'guide:' + g, kind: 'git-concept', name: g, group: 'صفحات git التعليمية', ref: 'git docs', url: D + g, skip: g === 'gitnamespaces' ? 'لاستضافة ريبوهات كتير على سيرفر واحد.' : undefined });

// ---- GitHub: the Foundations exam's objectives
{
  const url = 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900';
  let dom = '', sub = '', dn = 0, n = 0;
  for (const l of rd(path.join(ref, 'gh-900.md')).split('\n')) {
    const a = l.match(/^## (.+?) \((.+)\)$/), b = l.match(/^### (.+)$/), c = l.match(/^- (.+)$/);
    if (a) { dom = a[1]; dn++; n = 0; } else if (b) sub = b[1]; else if (c) add({ id: `out:gh900/${dn}.${++n}`, kind: 'outcome', name: c[1], group: `GitHub Foundations › ${dom} › ${sub}`, ref: 'GitHub Foundations (GH-900)', url });
  }
}
// ---- gh: every command in gh help reference
const GH_IN = /^(auth|browse|repo|issue|pr|release|gist|api|search|status|label|ssh-key|alias|ruleset)$/;
const GH_WHY = { run: 'كورس GitHub Actions (gha).', workflow: 'كورس GitHub Actions (gha).', cache: 'كورس GitHub Actions (gha).', secret: 'كورس GitHub Actions (gha).', variable: 'كورس GitHub Actions (gha).', codespace: 'الـ Codespaces من الموقع و VS Code داخلين بأهداف GitHub Foundations؛ أوامر gh بتاعتها في gh help.', project: 'الـ Projects من الموقع داخلة بأهداف GitHub Foundations؛ أوامر gh بتاعتها في gh help.' };
for (const m of rd(path.join(ref, 'gh-reference.md')).matchAll(/^#{2,3} `?gh ([a-z][a-z -]*?)(?=`| [<[{-]|$)/gm)) {
  const n = m[1].trim(), top = n.split(' ')[0], mine = USED.gh.includes(n), multi = new RegExp('^#{3} `?gh ' + top + ' ', 'm').test(rd(path.join(ref, 'gh-reference.md')));
  if (n === top && multi) continue; // a group heading
  const rare = /^(repo (autolink|deploy-key|gitignore|license|read-dir|read-file|archive|unarchive|delete|rename)|issue (artifact|lock|unlock|pin|unpin|transfer|delete)|pr (lock|unlock)|release (verify|verify-asset|delete-asset)|auth token)$/.test(n);
  add({ id: 'gh:' + n, kind: 'gh', name: 'gh ' + n, group: 'gh ' + top, ref: 'gh manual', url: 'https://cli.github.com/manual/gh_' + n.replace(/ /g, '_'), from: mine ? 'استخدمناه' : undefined,
    skip: mine ? undefined : !GH_IN.test(top) ? GH_WHY[top] || 'أمر جانبي أو preview: في gh help.' : rare ? 'نادر: في gh help ' + top + '.' : undefined });
}

// ---- keep manual decisions from the existing file
if (fs.existsSync(OUT)) {
  const old = new Map(JSON.parse(rd(OUT)).items.map(i => [i.id, i]));
  for (const it of items) { const o = old.get(it.id); if (!o) continue; for (const k of ['at', 'note']) if (o[k]) it[k] = o[k]; if (o.manual) { it.manual = true; if (o.skip) it.skip = o.skip; else delete it.skip; } }
}
const doc = {
  tab: 'git', course: 'Git و GitHub', built: new Date().toISOString().slice(0, 10),
  refs: [
    { name: 'وثائق git الرسمية (2.56)', url: 'https://git-scm.com/docs', used: 'command-list.txt: كل الأوامر وتقسيمها الرسمي؛ وكل صفحة: الأوامر الفرعية والـ flags والإعدادات والـ hooks والصيغ' },
    { name: 'Pro Git (الطبعة التانية)', url: 'https://git-scm.com/book/en/v2', used: 'المفاهيم: فهرس الكتاب، وأنهي flag بيتشرح فيه' },
    { name: 'GitHub Foundations (GH-900)', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900', used: 'أهداف الشهادة الرسمية لـ GitHub (يناير ٢٠٢٦)' },
    { name: 'gh manual', url: 'https://cli.github.com/manual', used: 'أوامر GitHub CLI' },
  ],
  fields: 'id, kind, name, group, ref, url | names: كل أشكال الـ flag | cmd: الأمر بتاع الـ flag | from: مين بيستخدمه (سبب دخوله المنهج) | skip: مستبعد وليه | at: «cmd الدرس» أو «cmd › عنوان القسم» (يدوي) | note: ناقص فيه إيه | manual: قرار يدوي',
  items,
};
fs.writeFileSync(OUT, '{\n' + Object.entries(doc).filter(([k]) => k !== 'items').map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v, null, k === 'refs' ? 1 : 0)}`).join(',\n') + ',\n "items": [\n' + items.map(i => '  ' + JSON.stringify(i)).join(',\n') + '\n ]\n}\n');
const by = {};
for (const i of items) { const k = i.kind + (i.skip ? ' (مستبعد)' : ''); by[k] = (by[k] || 0) + 1; }
console.log(items.length, 'بند ←', path.relative(process.cwd(), OUT)); console.log(by);
