// بيبني syllabus/bash.json (منهج كورس bash والترمنال على لينكس) من المراجع الرسمية، مش من الذاكرة (ROADMAP القاعدة ١).
//   node tools/syllabus-gen/bash.js <ref-dir>
// <ref-dir> فولدر (في الـ scratchpad) فيه:
//   bash.html    curl -o bash.html https://www.gnu.org/software/bash/manual/bash.html   (GNU Bash Reference Manual، نسخة 5.3، ١٨ مايو ٢٠٢٥)
//                منه: فهرس الـ builtins (D.1) والمتغيرات (D.3) (الكلمات المحجوزة D.2 داخلة جوه الصيغ: if و case و for…)، و dt بتاعة Shell Parameter Expansion
//                و Bash Conditional Expressions و The Set Builtin و The Shopt Builtin، وعناوين الفصول ٣ و ٦ و ٧ و ٩.
//   help/        ناتج bash 5.2.21 على ubuntu:24.04 (docker run --rm ubuntu:24.04، وفي الـ container: apt-get install curl openssh-client gawk):
//                help و help -d $(compgen -b) و shopt و set -o و LC_ALL=C <cmd> --help لكل برنامج في coreutils (dpkg -L coreutils)
//                ولـ grep و sed و find و xargs و tar و gzip و ps و free و watch…، و gawk --help و curl --help all و ssh (سطر الاستخدام).
//   man/         man pages الحقيقية من نفس الـ container: الصورة متصغّرة (minimized)، فاتشال /etc/dpkg/dpkg.cfg.d/excludes واتعمل
//                apt-get install --reinstall للحزم واتقرت بـ man.REAL -P cat (MANWIDTH=100)؛ و coreutils.txt = info --subnodes -o coreutils.txt coreutils
//                (دليل GNU Coreutils نفسه: صفحته على gnu.org وقفت بـ timeout من الجهاز ده، فاتاخد من نسخة الـ info اللي في أوبونتو).
//   posix/       صفحات POSIX.1-2024 (The Open Group Base Specifications Issue 8) لكل أداة: pubs.opengroup.org/onlinepubs/9799919799/utilities/<u>.html
//                و posix-shell.html (Shell Command Language، الفصل ٢).
//
// مين يدخل المنهج؟
//   الـ builtins والكلمات المحجوزة: كلهم من فهرس الدليل، والمستبعد مكتوب سببه في SKIP_BUILTIN.
//   البرامج: اللي في SCOPE تحت (مقسومة على أقسام الكورس). باقي coreutils مستبعد بسببه، والبرامج اللي برّه coreutils داخلة لأنها
//   أساسية في الشغل على لينكس (السبب في from). مرجعها man page بتاعتها على manpages.ubuntu.com.
//   الـ flags: للأدوات اللي في OPTS بس. الـ flag يدخل لو مثال رسمي بيستخدمه (قسم EXAMPLES في الـ man page، أو أمثلة دليل coreutils،
//   أو EXAMPLES في صفحة POSIX، أو سطور Example في man curl، أو Examples في --help)، أو في EXTRA (أساسي في الشغل اليومي، والسبب «أساسي»).
//   الباقي مستبعد: «مفيش مثال رسمي بيستخدمه: في <cmd> --help». ما عدا curl: man curl فيه Example لكل خيار (٢٤٧ خيار)، فالمثال الرسمي
//   مبيفرّقش بين المهم والمتخصص؛ في curl الداخل هو EXTRA بس، والباقي «متخصص».
//   الصيغ (التوجيه والتوسيعات والاقتباس والشروط والـ arrays والـ history…): من أقسام الدليل، وكل واحدة ليها regex تتقاس بيه.
//   المتغيرات: من فهرس D.3، من غير متغيرات readline (دي إعدادات ~/.inputrc، مش متغيرات شيل).
//   الدليل نسخة 5.3 وأوبونتو 24.04 عليه 5.2.21: أي حاجة مش موجودة في 5.2 (مش في compgen -b أو shopt أو compgen -v) مستبعدة بالسبب ده.
// القرارات اليدوية (at و skip و note و manual) اللي في الملف الموجود بتفضل زي ما هي لما تعيد البناء.
const fs = require('fs'), path = require('path');
const ref = process.argv[2];
if (!ref) { console.error('اكتب فولدر المراجع: node tools/syllabus-gen/bash.js <ref-dir>'); process.exit(1); }
const SYL = path.join(__dirname, '..', '..', 'syllabus'), OUT = path.join(SYL, 'bash.json');
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '') : '';
const B = 'https://www.gnu.org/software/bash/manual/bash.html', CU = 'https://www.gnu.org/software/coreutils/manual/coreutils.html';
const MAN = c => `https://manpages.ubuntu.com/manpages/noble/en/man1/${c}.1.html`, MAN8 = c => `https://manpages.ubuntu.com/manpages/noble/en/man8/${c}.8.html`;
const PX = 'https://pubs.opengroup.org/onlinepubs/9799919799/utilities/';
const html = rd(path.join(ref, 'bash.html'));
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&minus;/g, '-').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&para;/g, '').replace(/&rsquo;|&lsquo;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const sect = id => { const i = html.indexOf('id="' + id + '"'), rest = html.slice(i + 10), j = rest.search(/<div class="(?:sub)*section-level-extent"|<div class="(?:chapter|appendix|appendixsec)-level-extent"/); return html.slice(i, i + 10 + (j < 0 ? rest.length : j)); };
const dts = id => [...sect(id).matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>/g)].map(m => strip(m[1]));
const idx = id => { const s = html.slice(html.indexOf('id="' + id + '"')), e = s.indexOf('<h3', 10); return [...new Set([...s.slice(0, e < 0 ? s.length : e).matchAll(/<td class="printindex-index-entry">\s*<a href="#([^"]+)"><code>([\s\S]*?)<\/code>/g)].map(m => strip(m[2])))]; };
const HELP = path.join(ref, 'help'), MANS = path.join(ref, 'man'), POSIX = path.join(ref, 'posix');
const builtins52 = new Set(rd(path.join(HELP, '_help-d.txt')).split('\n').map(l => l.split(' - ')[0].trim()).filter(Boolean));
const shopt52 = new Set(rd(path.join(HELP, '_shopt.txt')).split('\n').map(l => l.split(/\s+/)[0]).filter(Boolean));
const vars52 = new Set(rd(path.join(MANS, '_compgen-v.txt')).split('\n').filter(Boolean));
const coreutils = rd(path.join(HELP, '_coreutils.txt')).split('\n').filter(Boolean);

const items = [], ids = new Set();
const add = it => { for (const k of Object.keys(it)) if (it[k] === undefined) delete it[k]; if (ids.has(it.id)) return; ids.add(it.id); items.push(it); };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ---- builtins (D.1): the shell's own commands
const BGROUP = {
  'التنقل والمجلدات': ['cd', 'pwd', 'pushd', 'popd', 'dirs'], 'الطباعة والقراية': ['echo', 'printf', 'read', 'mapfile', 'readarray'],
  'المتغيرات والبيئة': ['export', 'declare', 'local', 'readonly', 'unset', 'set', 'shopt', 'alias', 'unalias', 'source', '.', 'typeset', 'let'],
  'الشروط واللوب': ['test', '[', 'true', 'false', ':', 'break', 'continue', 'return', 'exit', 'shift', 'getopts'],
  'تشغيل الأوامر': ['command', 'builtin', 'type', 'hash', 'exec', 'eval', 'help', 'enable', 'caller'],
  'العمليات والـ jobs': ['jobs', 'fg', 'bg', 'kill', 'wait', 'disown', 'trap', 'suspend', 'times', 'ulimit', 'umask', 'logout'],
  'الـ history والإكمال': ['history', 'fc', 'compgen', 'complete', 'compopt', 'bind'],
};
const BG = new Map(); for (const [g, l] of Object.entries(BGROUP)) for (const c of l) BG.set(c, g);
const SKIP_BUILTIN = {
  typeset: 'اسم قديم لـ declare (الدليل بيقول كده): declare بيغطيه.', readarray: 'اسم تاني لـ mapfile.', let: 'قديم: $(( )) و (( )) بيعملوا نفس الحاجة وأوضح.',
  caller: 'لأدوات الـ debugging: BASH_SOURCE و FUNCNAME و LINENO بيغطّوا الفكرة.', enable: 'بيقفل أو يحمّل builtins: نادر جدًا.', suspend: 'بيوقّف الشيل نفسه: نادر.',
  times: 'وقت الشيل وأولاده: time بيغطيه.', logout: 'زي exit في login shell.', compopt: 'جزء من البرمجة المتقدمة للإكمال (complete).', bind: 'إعداد readline: ~/.inputrc ومش للكورس.',
  fc: 'محرر الـ history القديم: Ctrl+R و history و !! بيغطّوه.', builtin: 'بينادي الـ builtin لو فيه function بنفس الاسم: نادر.',
};
for (const b of idx('Index-of-Shell-Builtin-Commands')) {
  add({ id: 'builtin:' + b, kind: 'bash-builtin', name: b, group: BG.get(b) || 'builtins تانية', ref: 'GNU Bash manual', url: B + '#index-' + encodeURIComponent(b).replace(/%/g, '_00').replace(/\./g, '_002e'),
    skip: !builtins52.has(b) ? 'مش في bash 5.2 (أوبونتو 24.04): جديد في 5.3.' : SKIP_BUILTIN[b] });
}

// ---- external programs: the course's scope by unit theme (coreutils + the core Linux tools)
const SCOPE = {
  'ملفات وفولدرات': ['ls', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'ln', 'tree', 'stat', 'file', 'realpath', 'readlink', 'basename', 'dirname', 'mktemp', 'truncate', 'shred'],
  'قراءة الملفات': ['cat', 'tac', 'less', 'head', 'tail', 'wc', 'nl', 'od', 'nano'],
  'البحث': ['grep', 'find', 'locate', 'which', 'whereis', 'zgrep', 'zcat'],
  'Pipes والتوجيه': ['tee', 'xargs'],
  'معالجة النصوص': ['sort', 'uniq', 'cut', 'paste', 'join', 'comm', 'tr', 'sed', 'awk', 'diff', 'cmp', 'fold', 'column', 'split', 'shuf', 'seq', 'numfmt', 'jq', 'envsubst', 'iconv'],
  'الهاش والترميز': ['sha256sum', 'md5sum', 'sha1sum', 'base64', 'cksum'],
  'الصلاحيات واليوزرز': ['chmod', 'chown', 'chgrp', 'sudo', 'su', 'id', 'groups', 'whoami', 'who', 'useradd', 'usermod', 'userdel', 'groupadd', 'gpasswd', 'passwd', 'chage', 'visudo', 'getent', 'setfacl', 'getfacl', 'chattr', 'lsattr'],
  'العمليات والخدمات': ['ps', 'top', 'htop', 'pgrep', 'pkill', 'killall', 'nohup', 'nice', 'renice', 'ionice', 'timeout', 'sleep', 'watch', 'systemctl', 'journalctl', 'at', 'crontab', 'flock', 'env', 'printenv'],
  'الجهاز والمساحة': ['df', 'du', 'free', 'uptime', 'uname', 'hostname', 'date', 'lsblk', 'mount', 'fdisk', 'mkfs', 'dd', 'sync', 'lsusb', 'lspci', 'vmstat', 'iostat', 'shutdown', 'nproc'],
  'الضغط': ['tar', 'gzip', 'gunzip', 'zip', 'unzip', 'xz'],
  'الشبكة': ['curl', 'wget', 'ping', 'ss', 'lsof', 'ssh', 'scp', 'rsync', 'ssh-keygen', 'ssh-copy-id', 'ip', 'dig', 'nc', 'traceroute', 'mtr', 'openssl', 'nmap', 'tcpdump', 'nmcli', 'resolvectl', 'nft', 'iptables'],
  'الشيل والسكربت': ['bash', 'sh', 'shellcheck', 'make', 'man', 'apropos', 'mkfifo', 'yes', 'expr', 'logrotate'],
};
const IN = new Map(); for (const [g, l] of Object.entries(SCOPE)) for (const c of l) IN.set(c, g);
const COREUTILS_SKIP = {
  '[': 'نفس test: بيتشرح كـ builtin.', echo: 'الشيل بيستخدم الـ builtin echo: بيتشرح هناك.', printf: 'الـ builtin printf بيتشرح.', pwd: 'الـ builtin pwd بيتشرح.', test: 'الـ builtin test بيتشرح.',
  true: 'الـ builtin true بيتشرح.', false: 'الـ builtin false بيتشرح.', kill: 'الـ builtin kill بيتشرح.', arch: 'زي uname -m.', b2sum: 'sha256sum بيغطي الفكرة.', base32: 'base64 بيغطي الفكرة.', basenc: 'base64 بيغطي الفكرة.',
  chcon: 'SELinux: مش على أوبونتو افتراضيًا.', runcon: 'SELinux: مش على أوبونتو افتراضيًا.', chroot: 'بيغيّر الـ root للعملية: إنقاذ نظام وبناء صور، Docker بيغطي الفكرة.', csplit: 'split و awk بيغطّوه.',
  dir: 'زي ls -C -b: ls بيغطيه.', vdir: 'زي ls -l -b: ls بيغطيه.', dircolors: 'بيتشرح جوه درس LS_COLORS (متغير مش أمر لوحده).', expand: 'بيحوّل tabs لمسافات: نادر، و sed و column بيغطّوه.', unexpand: 'عكس expand: نادر.',
  factor: 'تحليل أعداد لعوامل: مش شغل ترمنال.', fmt: 'تنسيق فقرات نص: fold بيغطي الفكرة.', hostid: 'رقم قديم للجهاز: مش مستخدم.', install: 'cp + chmod + chown في أمر: للـ Makefiles والحزم.', link: 'ln من غير خيارات: ln بيغطيه.',
  logname: 'whoami بيغطيه.', 'md5sum.textutils': 'اسم تاني لـ md5sum.', mknod: 'ملفات أجهزة: للنظام نفسه.', pathchk: 'بيفحص اسم ملف ينفع على أنظمة تانية: نادر.', pinky: 'who بيغطيه.', pr: 'تقسيم صفحات للطباعة: مهجور.',
  ptx: 'فهرس permuted: أكاديمي.', sha224sum: 'sha256sum بيغطي الفكرة.', sha384sum: 'sha256sum بيغطي الفكرة.', sha512sum: 'sha256sum بيغطي الفكرة.', stdbuf: 'بيغيّر buffering الخرج: حالة خاصة (grep --line-buffered أوضح).',
  stty: 'إعدادات الترمنال الخام: نادر، و reset بيصلّح.', sum: 'checksum قديم: sha256sum مكانه.', tsort: 'ترتيب topological: أكاديمي.', tty: 'اسم الترمنال: نادر.', unlink: 'rm لملف واحد: rm بيغطيه.', users: 'who بيغطيه.',
};
const FROM_OUT = { // برّه coreutils: ليه داخل
  tree: 'أداة شائعة لعرض الشجرة (apt install tree)', file: 'من file(1): نوع الملف من محتواه', less: 'الـ pager الافتراضي (man بيستخدمه)', nano: 'المحرر الافتراضي على أوبونتو', grep: 'GNU grep', find: 'GNU findutils', xargs: 'GNU findutils',
  locate: 'plocate: بحث سريع بفهرس', which: 'debianutils', whereis: 'util-linux', zgrep: 'gzip: البحث في لوجات مضغوطة', zcat: 'gzip', sed: 'GNU sed', awk: 'gawk/mawk (POSIX awk)', diff: 'GNU diffutils', cmp: 'GNU diffutils', column: 'util-linux',
  jq: 'JSON في الترمنال', envsubst: 'gettext-base', iconv: 'glibc: تحويل الترميز', sudo: 'sudo', su: 'util-linux', useradd: 'passwd (shadow-utils)', usermod: 'shadow-utils', userdel: 'shadow-utils', groupadd: 'shadow-utils', gpasswd: 'shadow-utils',
  passwd: 'shadow-utils', chage: 'shadow-utils', visudo: 'sudo', getent: 'glibc', setfacl: 'acl', getfacl: 'acl', chattr: 'e2fsprogs', lsattr: 'e2fsprogs', ps: 'procps', top: 'procps', htop: 'htop', pgrep: 'procps', pkill: 'procps', killall: 'psmisc',
  renice: 'util-linux', ionice: 'util-linux', watch: 'procps', systemctl: 'systemd', journalctl: 'systemd', at: 'at', crontab: 'cron', flock: 'util-linux', free: 'procps', uptime: 'procps', hostname: 'hostname', lsblk: 'util-linux', mount: 'util-linux',
  fdisk: 'util-linux', mkfs: 'util-linux', lsusb: 'usbutils', lspci: 'pciutils', vmstat: 'procps', iostat: 'sysstat', shutdown: 'systemd', tar: 'GNU tar', gzip: 'GNU gzip', gunzip: 'GNU gzip', zip: 'Info-ZIP', unzip: 'Info-ZIP', xz: 'xz-utils',
  curl: 'curl', wget: 'GNU wget', ping: 'iputils', ss: 'iproute2', lsof: 'lsof', ssh: 'OpenSSH', scp: 'OpenSSH', rsync: 'rsync', 'ssh-keygen': 'OpenSSH', 'ssh-copy-id': 'OpenSSH', ip: 'iproute2', dig: 'bind9-dnsutils', nc: 'netcat-openbsd',
  traceroute: 'traceroute', mtr: 'mtr', openssl: 'OpenSSL', nmap: 'Nmap', tcpdump: 'tcpdump', nmcli: 'NetworkManager', resolvectl: 'systemd-resolved', nft: 'nftables', iptables: 'iptables', bash: 'GNU Bash', sh: 'POSIX sh (dash على أوبونتو)',
  shellcheck: 'ShellCheck: lint للسكربتات', make: 'GNU make', man: 'man-db', apropos: 'man-db', logrotate: 'logrotate',
};
const URL8 = new Set(['useradd', 'usermod', 'userdel', 'groupadd', 'visudo', 'chage', 'iptables', 'nft', 'tcpdump', 'mkfs', 'fdisk', 'logrotate', 'shutdown', 'lspci', 'lsusb']);
const urlOf = c => coreutils.includes(c) ? CU + '#' + c + '-invocation' : URL8.has(c) ? MAN8(c) : MAN(c);
for (const c of coreutils) if (!IN.has(c)) add({ id: 'cmd:' + c, kind: 'bash-command', name: c, group: 'برّه الكورس', ref: 'GNU Coreutils', url: urlOf(c), skip: COREUTILS_SKIP[c] || 'نادر: في ' + c + ' --help.' });
for (const [c, g] of IN) add({ id: 'cmd:' + c, kind: 'bash-command', name: c, group: g, ref: coreutils.includes(c) ? 'GNU Coreutils' : 'man page', url: urlOf(c), from: coreutils.includes(c) ? 'GNU Coreutils' : FROM_OUT[c] });

// ---- flags of the core tools: parsed from --help (or the man page), in when an official example uses them
const OPTS = ['ls', 'cp', 'mv', 'rm', 'mkdir', 'ln', 'touch', 'cat', 'head', 'tail', 'wc', 'sort', 'uniq', 'cut', 'tr', 'tee', 'chmod', 'chown', 'df', 'du', 'date', 'stat', 'seq', 'grep', 'sed', 'awk', 'find', 'xargs', 'tar', 'curl', 'ssh', 'ps', 'diff'];
const EXTRA = { // أساسي في الشغل اليومي (السبب: «أساسي»)
  ls: ['-l', '-a', '-A', '-h', '-S', '-t', '-r', '-R', '-1', '-d', '-i', '-F', '--color'], cp: ['-r', '-i', '-v', '-n', '-p', '-a', '-u'], mv: ['-i', '-v', '-n', '-f', '-u'], rm: ['-r', '-f', '-i', '-v', '-d'], mkdir: ['-p', '-v', '-m'],
  ln: ['-s', '-f', '-n', '-v'], touch: ['-d', '-t', '-r', '-c'], cat: ['-n', '-A'], head: ['-n', '-c'], tail: ['-n', '-f', '-F', '-c'], wc: ['-l', '-w', '-c', '-m', '-L'], sort: ['-n', '-r', '-k', '-t', '-u', '-h', '-V', '-o', '-f', '-c'],
  uniq: ['-c', '-d', '-u', '-i'], cut: ['-d', '-f', '-c', '--complement'], tr: ['-d', '-s', '-c'], tee: ['-a'], chmod: ['-R', '-v', '-c'], chown: ['-R', '-h'], df: ['-h', '-T', '-i'], du: ['-h', '-s', '-c', '-d', '--max-depth'],
  date: ['-d', '-u', '-I', '-r', '+'], stat: ['-c'], seq: ['-w', '-s', '-f'], grep: ['-i', '-v', '-n', '-r', '-R', '-l', '-c', '-w', '-o', '-E', '-F', '-q', '-x', '-A', '-B', '-C', '-h', '-H', '-s', '--include', '--exclude', '--exclude-dir', '-P', '-m', '-e', '-f', '-L', '--color', '-z'],
  sed: ['-n', '-i', '-e', '-E', '-r', '-f', '-s', '-z'], awk: ['-F', '-v', '-f'], find: ['-name', '-iname', '-type', '-size', '-mtime', '-mmin', '-newer', '-maxdepth', '-mindepth', '-exec', '-delete', '-print0', '-path', '-prune', '-perm', '-user', '-empty', '-not', '-o', '-printf', '-ok', '-execdir', '-L'],
  xargs: ['-0', '-n', '-I', '-P', '-r', '-t', '-d'], tar: ['-c', '-x', '-t', '-f', '-v', '-z', '-j', '-J', '-C', '--exclude', '-p', '-a'], curl: ['-o', '-O', '-L', '-I', '-s', '-S', '-v', '-X', '-H', '-d', '-u', '-w', '-f', '-k', '--retry', '--connect-timeout', '-m', '-x', '-F', '-i', '--json', '-C', '-A', '-b', '-c', '-e', '--data-urlencode', '-G', '--compressed', '-Z'],
  ssh: ['-p', '-i', '-L', '-R', '-D', '-J', '-N', '-f', '-v', '-T', '-t', '-o', '-A', '-X', '-C', '-q', '-F', '-l'], ps: ['-e', '-f', '-o', '-u', '-p', 'aux', '--sort', '-C', '--forest', '-L', '-F'], diff: ['-u', '-r', '-q', '-y', '-w', '-B', '-i', '-N', '--color', '-c'],
};
// the official examples of a tool: EXAMPLES in its man page and POSIX page, the example lines of the coreutils manual, curl's «Example:» lines, Examples in --help
const between = (txt, re, endRe) => { const i = txt.search(re); if (i < 0) return ''; const r = txt.slice(i + 1), j = r.search(endRe); return j < 0 ? r : r.slice(0, j); };
const helpEx = h => { const L = h.split('\n'), i = L.findIndex(l => /^\s*Examples?:\s*$/.test(l)), one = L.filter(l => /^\s*Example: /.test(l)); if (i < 0) return one.join('\n'); const out = []; for (let k = i + 1; k < L.length && L[k].trim(); k++) out.push(L[k]); return one.concat(out).join('\n'); };
const cuText = rd(path.join(MANS, 'coreutils.txt'));
function examplesOf(c) {
  const man = rd(path.join(MANS, 'man-' + (c === 'awk' ? 'gawk' : c) + '.txt')), help = rd(path.join(HELP, 'cmd-' + c + '.txt'));
  const px = strip(rd(path.join(POSIX, c + '.html')).replace(/<\/?(?:pre|br|p|li|dd|dt)[^>]*>/g, '\n').replace(/\n/g, ' \u0001 ')).split(' \u0001 ').join('\n');
  const out = [between(man, /^EXAMPLES?$/m, /^[A-Z][A-Z ]+$/m), between(px, /^\s*EXAMPLES\s*$/m, /^\s*(?:RATIONALE|APPLICATION USAGE|FUTURE DIRECTIONS)\s*$/m), helpEx(help)];
  const node = cuText.split(/^(?=\d+\.\d+ ')/m).find(s => s.startsWith(s.match(/^\d+\.\d+ /)?.[0] + "'" + c + "'"));
  if (node) out.push(node.split('\n').filter(l => /^ {5,}/.test(l)).join('\n'));
  const cmdLine = new RegExp('^\\s*(?:\\$\\s+)?' + esc(c) + '\\s+-', 'm');
  out.push(man.split('\n').filter(l => cmdLine.test(l) && !/\[?\b[A-Z]{3,}\b/.test(l)).join('\n')); // not SYNOPSIS lines (tar -A [OPTIONS] ARCHIVE…)
  return out.join('\n');
}
function optionsOf(c) { // [{names:[...]}] from --help (GNU format), gawk's table, ssh/find from the man page
  const help = rd(path.join(HELP, 'cmd-' + c + '.txt')), man = rd(path.join(MANS, 'man-' + (c === 'awk' ? 'gawk' : c) + '.txt')), out = [];
  const push = names => { names = [...new Set(names.map(n => n.replace(/[=[<].*$/, '').replace(/,$/, '')).filter(n => /^--?[\w?][\w-]*$/.test(n)))]; if (names.length && !out.some(o => o.names.some(n => names.includes(n)))) out.push({ names }); };
  if (c === 'ssh') { for (const m of man.matchAll(/^ {7}(-[A-Za-z0-9])(?: |$)/gm)) push([m[1]]); return out; }
  if (c === 'find') { for (const m of man.matchAll(/^ {7}(-[a-z][\w]*)(?: |$)/gm)) push([m[1]]); for (const f of ['-not', '-o', '-a']) push([f]); return out; }
  if (c === 'awk') { for (const l of help.split('\n')) { const m = l.match(/^\t(-\w)[^\t]*\t+(--[\w-]+)?/); if (m) push([m[1], m[2]].filter(Boolean)); } return out; }
  if (c === 'ps') { for (const m of man.matchAll(/^ {7}((?:-|--)[A-Za-z][\w-]*)(?: |$)/gm)) push([m[1]]); push(['aux']); return out; }
  for (const l of help.split('\n')) {
    const m = l.match(/^\s{1,8}((?:-[A-Za-z0-9?](?:[ ,]|\[|=|$)|--[a-z][\w-]*)[^\s]*(?:,? ?--?[\w-]+[^\s]*)*)/);
    if (!m || /^\s{9,}/.test(l)) continue;
    push(m[1].split(/,\s*|\s+/).filter(x => /^-/.test(x)));
  }
  if (c === 'date') push(['+']);
  return out;
}
const usedIn = (txt, c, f) => {
  const lines = txt.split('\n').filter(l => new RegExp('(?:^|[\\s|;(`$])' + esc(c) + '(?:\\s|$)').test(l));
  const re = f === '+' ? /\s\+%/ : /^--|^-[a-z]{2,}$/.test(f) || f.length > 2 || c === 'find' ? new RegExp('(?:^|\\s)' + esc(f) + '(?![\\w-])') : new RegExp('(?:^|\\s)-[A-Za-z0-9]*' + esc(f[1]) + '[A-Za-z0-9]*(?![\\w-])');
  return lines.some(l => re.test(l.slice(l.search(new RegExp(esc(c))) + c.length)));
};
for (const c of OPTS) {
  const ex = examplesOf(c), opts = optionsOf(c);
  for (const f of EXTRA[c] || []) if (!opts.some(o => o.names.includes(f))) opts.push({ names: [f] });
  for (const o of opts) {
    if (o.names.some(n => /^--(help|version)$/.test(n)) || o.names.includes('-?')) continue;
    const main = o.names.find(n => /^-[^-]/.test(n)) || o.names[0];
    const official = c !== 'curl' && o.names.some(n => usedIn(ex, c, n)), extra = (EXTRA[c] || []).some(x => o.names.includes(x));
    const from = official ? 'مثال رسمي' : extra ? 'أساسي' : undefined;
    add({ id: `opt:${c} ${main}`, kind: 'bash-option', name: `${c} ${o.names.join(' ')}`, names: o.names, cmd: c, group: c, ref: coreutils.includes(c) ? 'GNU Coreutils' : 'man page', url: urlOf(c), from,
      skip: from ? undefined : c === 'curl' ? 'متخصص (بروتوكولات وشهادات وبروكسي وإعدادات TLS): في curl --help all.' : `مفيش مثال رسمي بيستخدمه: في ${c} --help.` });
  }
}

// ---- shell variables (D.3), without readline's init variables (lower-case with dashes)
const VAR_IN = new Set(['HOME', 'PATH', 'PWD', 'OLDPWD', 'IFS', 'PS1', 'PS2', 'PS3', 'PS4', 'RANDOM', 'SECONDS', 'LINENO', 'BASH_SOURCE', 'FUNCNAME', 'BASH_REMATCH', 'PIPESTATUS', 'HISTSIZE', 'HISTFILESIZE', 'HISTCONTROL', 'HISTIGNORE', 'HISTTIMEFORMAT', 'HISTFILE',
  'PROMPT_COMMAND', 'REPLY', 'OPTARG', 'OPTIND', 'BASH_VERSION', 'EUID', 'UID', 'SHLVL', 'CDPATH', 'LANG', 'LC_ALL', 'TMPDIR', 'EPOCHSECONDS', 'SRANDOM', 'COLUMNS', 'BASHPID', 'PPID', 'SHELL', 'HOSTNAME', 'BASH_LINENO', 'BASH_XTRACEFD', 'TMOUT', 'MAPFILE', 'LC_COLLATE', 'BASH_ENV', 'GROUPS', 'OSTYPE', 'PROMPT_DIRTRIM', 'BASH_VERSINFO', 'EPOCHREALTIME', 'BASH_SUBSHELL', 'TIMEFORMAT', 'DIRSTACK']);
const SPECIAL = { '$0': 'اسم السكربت', '$#': 'عدد الـ arguments', '$@': 'كل الـ arguments كل واحد لوحده', '$*': 'كل الـ arguments كلمة واحدة', '$?': 'كود خروج آخر أمر', '$$': 'رقم العملية بتاعة الشيل', '$!': 'رقم آخر عملية في الخلفية', '$-': 'الـ flags الشغالة في الشيل', '$_': 'آخر argument في الأمر اللي فات' };
for (const v of idx('Parameter-and-Variable-Index')) {
  if (/^[a-z]+(?:-[a-z]+)+/.test(v) || /^[a-z-]+ /.test(v)) continue; // readline (and «enable-active-region The», an index artifact)
  if (/^[_\-!?@*#$0]$/.test(v)) continue; // the special parameters, below as $X
  if (/^\$/.test(v)) { add({ id: 'var:' + v, kind: 'bash-var', name: v, group: 'المتغيرات الخاصة (Special Parameters)', ref: 'GNU Bash manual', url: B + '#Special-Parameters', re: esc(v) + (v === '$_' ? '(?![\\w])' : '') + '|\\$\\{' + esc(v.slice(1)) + '\\}', from: SPECIAL[v] }); continue; }
  const inn = VAR_IN.has(v), v52 = vars52.has(v) || /^(OPTARG|REPLY|MAPFILE|TMOUT|BASH_ENV|TIMEFORMAT|LC_ALL|LC_COLLATE|LANG|TMPDIR|CDPATH|HISTTIMEFORMAT|PROMPT_DIRTRIM|COLUMNS|BASH_XTRACEFD|HISTIGNORE|HISTCONTROL|HISTFILESIZE|HISTSIZE|HISTFILE|PROMPT_COMMAND|PS3|PS4|SRANDOM|EPOCHREALTIME|EPOCHSECONDS|BASH_REMATCH)$/.test(v);
  add({ id: 'var:' + v, kind: 'bash-var', name: v, group: /^HIST/.test(v) ? 'الـ history' : /^(PS\d|PROMPT_)/.test(v) ? 'الـ prompt' : /^(BASH_|FUNCNAME|LINENO|PIPESTATUS)/.test(v) ? 'السكربت والـ debugging' : /^(LANG|LC_)/.test(v) ? 'اللغة والـ locale' : /^COMP/.test(v) ? 'الإكمال' : 'متغيرات الشيل',
    ref: 'GNU Bash manual', url: B + '#index-' + v, re: '\\$\\{?' + esc(v) + '(?![\\w])|(?<![\\w$])' + esc(v) + '=|(?<![\\w$-])' + esc(v) + '(?![\\w=-])',
    skip: !v52 ? 'مش في bash 5.2 (أوبونتو 24.04): جديد في 5.3.' : inn ? undefined : /^COMP/.test(v) ? 'للبرمجة المتقدمة للإكمال (complete -F).' : 'متخصص: في الدليل قسم Shell Variables.' });
}

// ---- syntax: the manual's sections, each with the regex that measures it
const S = id => B + '#' + id;
const SYN = [
  // [id, name, group, regex, manual anchor, skip?]
  ['quote-single', "single quotes '...'", 'الاقتباس (Quoting)', "single quotes|علامات التنصيص المفردة|'\\$\\w+'|بين single", 'Single-Quotes'], ['quote-double', 'double quotes "..."', 'الاقتباس (Quoting)', 'double quotes|"\\$\\w+"', 'Double-Quotes'],
  ['quote-escape', 'الـ backslash كـ escape', 'الاقتباس (Quoting)', 'backslash|\\\\\\$', 'Escape-Character'], ['quote-ansi', "ANSI-C quoting $'...'", 'الاقتباس (Quoting)', "\\$'[^']*\\\\[ntx0e]", 'ANSI_002dC-Quoting'],
  ['quote-locale', 'ترجمة النصوص $"..."', 'الاقتباس (Quoting)', '(?:^|[\\s=(])\\$"[^"]*"', 'Locale-Translation', 'لترجمة رسايل السكربت للغات تانية بـ gettext: نادر.'], ['comment', 'التعليقات #', 'الاقتباس (Quoting)', '(?:^|\\s)#\\s|تعليق|comment', 'Comments'],
  ['pipeline', 'الـ pipeline |', 'الأوامر (Shell Commands)', '\\|(?!\\|)', 'Pipelines'], ['pipe-amp', '|& (الخرج والأخطاء في pipe)', 'الأوامر (Shell Commands)', '\\|&', 'Pipelines'], ['bang', '! قبل pipeline (عكس النتيجة)', 'الأوامر (Shell Commands)', '(?:^|\\s|\\[\\[)!\\s+\\w|if ! ', 'Pipelines'],
  ['time', 'time (قياس وقت أمر)', 'الأوامر (Shell Commands)', '(?:^|\\s)time\\s+\\S', 'Pipelines'], ['list-and', '&& (لو نجح)', 'الأوامر (Shell Commands)', '&&', 'Lists'], ['list-or', '|| (لو فشل)', 'الأوامر (Shell Commands)', '\\|\\|', 'Lists'],
  ['list-semi', '; (ورا بعض)', 'الأوامر (Shell Commands)', ';\\s*\\w|\\s;(?:\\s|$)', 'Lists'], ['list-amp', '& (في الخلفية)', 'الأوامر (Shell Commands)', '\\S\\s*&(?:\\s|$)(?!&)', 'Lists'],
  ['until', 'until', 'اللوب (Looping Constructs)', '\\buntil\\b', 'Looping-Constructs'], ['while', 'while', 'اللوب (Looping Constructs)', '\\bwhile\\b', 'Looping-Constructs'], ['for-in', 'for name in ...', 'اللوب (Looping Constructs)', '\\bfor \\w+ in\\b', 'Looping-Constructs'],
  ['for-c', 'for (( ; ; )) (عدّاد بطريقة C)', 'اللوب (Looping Constructs)', 'for \\(\\(', 'Looping-Constructs'], ['break', 'break و continue', 'اللوب (Looping Constructs)', '\\bbreak\\b|\\bcontinue\\b', 'Looping-Constructs'],
  ['if', 'if / elif / else / fi', 'الشروط (Conditional Constructs)', '\\bif\\b', 'Conditional-Constructs'], ['case', 'case ... esac', 'الشروط (Conditional Constructs)', '\\bcase\\b.*\\bin\\b|\\besac\\b', 'Conditional-Constructs'], ['case-fall', 'case: ;& و ;;& (الكمّل للي بعده)', 'الشروط (Conditional Constructs)', ';;&|;&', 'Conditional-Constructs'],
  ['select', 'select (قايمة اختيار)', 'الشروط (Conditional Constructs)', '\\bselect\\b', 'Conditional-Constructs'], ['arith-cmd', '(( )) (حساب وشرط)', 'الشروط (Conditional Constructs)', '\\(\\([^)]*\\)\\)(?!\\))', 'Conditional-Constructs'],
  ['dbl-bracket', '[[ ]] (الشرط بتاع bash)', 'الشروط (Conditional Constructs)', '\\[\\[ .* \\]\\]|\\[\\[\\s*-[a-z]', 'Conditional-Constructs'], ['regex-match', '=~ و BASH_REMATCH', 'الشروط (Conditional Constructs)', '=~', 'Conditional-Constructs'],
  ['subshell', '( ) (subshell)', 'التجميع (Grouping Commands)', '\\(\\s*cd |subshell|\\( *\\w[^)]*;[^)]*\\)', 'Command-Grouping'], ['group', '{ ...; } (مجموعة في نفس الشيل)', 'التجميع (Grouping Commands)', '\\{ [^}]*; \\}', 'Command-Grouping'],
  ['coproc', 'coproc', 'التجميع (Grouping Commands)', '\\bcoproc\\b', 'Coprocesses', 'نادر: & و named pipes (mkfifo) و process substitution بيغطّوه.'],
  ['function', 'الدوال name() { }', 'الدوال (Shell Functions)', '\\w+\\(\\)\\s*\\{|\\bfunction\\s+\\w+', 'Shell-Functions'], ['local', 'المتغيرات المحلية جوه الدالة (local)', 'الدوال (Shell Functions)', '\\blocal\\s+\\w', 'Shell-Functions'], ['return', 'return وكود رجوع الدالة', 'الدوال (Shell Functions)', '\\breturn\\b', 'Shell-Functions'],
  ['positional', '$1 .. $9 و ${10}', 'الـ parameters', '\\$[1-9]|\\$\\{1[0-9]\\}', 'Positional-Parameters'],
  ['brace', 'brace expansion {a,b} و {1..10}', 'التوسيعات (Shell Expansions)', '\\{[\\w.-]+,[\\w.,-]+\\}|\\{\\d+\\.\\.\\d+', 'Brace-Expansion'], ['tilde', 'tilde ~ و ~user و ~+ و ~-', 'التوسيعات (Shell Expansions)', '(?:^|\\s)~(?:/|\\s|$|\\w)', 'Tilde-Expansion'],
  ['cmd-subst', 'command substitution $( )', 'التوسيعات (Shell Expansions)', '\\$\\(', 'Command-Substitution'], ['backticks', 'command substitution بالـ backticks', 'التوسيعات (Shell Expansions)', 'backtick|`', 'Command-Substitution'],
  ['arith-exp', 'arithmetic expansion $(( ))', 'التوسيعات (Shell Expansions)', '\\$\\(\\(', 'Arithmetic-Expansion'], ['proc-subst', 'process substitution <( ) و >( )', 'التوسيعات (Shell Expansions)', '<\\(|>\\(', 'Process-Substitution'],
  ['word-split', 'word splitting و IFS', 'التوسيعات (Shell Expansions)', 'word splitting|IFS', 'Word-Splitting'], ['glob', 'filename expansion: * و ? و [ ]', 'التوسيعات (Shell Expansions)', '\\*\\.\\w|\\* و \\?|glob', 'Filename-Expansion'],
  ['glob-class', '[[:digit:]] و [[:alpha:]] (character classes)', 'التوسيعات (Shell Expansions)', '\\[:(?:alpha|digit|space|upper|lower|alnum|punct):\\]', 'Pattern-Matching'], ['extglob', 'extglob: ?() *() +() @() !()', 'التوسيعات (Shell Expansions)', 'extglob|[!@+*?]\\([^)]*\\|', 'Pattern-Matching'],
  ['globstar', '** (globstar)', 'التوسيعات (Shell Expansions)', 'globstar|\\*\\*/', 'Pattern-Matching'], ['quote-removal', 'quote removal (ترتيب التوسيعات)', 'التوسيعات (Shell Expansions)', 'quote removal|ترتيب التوسيعات|expansion order', 'Shell-Expansions'],
  ['redir-in', '< (إدخال من ملف)', 'التوجيه (Redirections)', '(?:^|\\s)<\\s*[\\w"$/.~]', 'Redirecting-Input'], ['redir-out', '> (اكتب على ملف)', 'التوجيه (Redirections)', '(?:^|[\\s\\w])>(?![>&(])\\s*[\\w"$/.~]', 'Redirecting-Output'], ['redir-append', '>> (أضف لآخر ملف)', 'التوجيه (Redirections)', '>>', 'Appending-Redirected-Output'],
  ['redir-err', '2> (الأخطاء لملف)', 'التوجيه (Redirections)', '2>(?!&)', 'Redirections'], ['redir-both', '&> و &>> (الخرج والأخطاء)', 'التوجيه (Redirections)', '&>', 'Redirecting-Standard-Output-and-Standard-Error'], ['redir-dup', '2>&1 و >&2 (تكرار file descriptor)', 'التوجيه (Redirections)', '2>&1|>&2', 'Duplicating-File-Descriptors'],
  ['devnull', '/dev/null', 'التوجيه (Redirections)', '/dev/null', 'Redirections'], ['noclobber', 'noclobber و >|', 'التوجيه (Redirections)', 'noclobber|>\\|', 'Redirecting-Output'], ['heredoc', "here document <<EOF و <<'EOF' و <<-", 'التوجيه (Redirections)', '<<-?\\s*[\'"]?[A-Z_]+', 'Here-Documents'],
  ['herestring', 'here string <<<', 'التوجيه (Redirections)', '<<<', 'Here-Strings'], ['fd-move', 'تحريك fd: n>&m-', 'التوجيه (Redirections)', '\\d>&\\d-', 'Moving-File-Descriptors', 'نادر: exec n> و n>&m بيغطّوا الفكرة.'], ['fd-open', 'exec n> و exec n< و n<> (فتح fd)', 'التوجيه (Redirections)', 'exec \\d[<>]|\\d<>', 'Opening-File-Descriptors-for-Reading-and-Writing'],
  ['dev-tcp', '/dev/tcp/host/port', 'التوجيه (Redirections)', '/dev/tcp', 'Redirections'], ['dev-fd', '/dev/stdin و /dev/stdout و /dev/stderr و /dev/fd/N', 'التوجيه (Redirections)', '/dev/std(?:in|out|err)|/dev/fd', 'Redirections'],
  ['path-search', 'البحث عن الأمر: PATH و hash', 'تشغيل الأوامر', '\\$PATH|PATH=', 'Command-Search-and-Execution'], ['env', 'البيئة: export ومتغير قبل الأمر (VAR=x cmd)', 'تشغيل الأوامر', '(?:^|\\s)[A-Z_]+=\\S*\\s+[a-z]', 'Environment'],
  ['exit-status', 'كود الخروج (exit status) و 126 و 127', 'تشغيل الأوامر', 'exit status|كود الخروج|\\b12[67]\\b', 'Exit-Status'], ['signals', 'الإشارات: SIGINT و SIGTERM و SIGHUP و SIGKILL', 'تشغيل الأوامر', 'SIG(?:INT|TERM|HUP|KILL)', 'Signals'],
  ['shebang', 'الـ shebang #!', 'السكربت (Shell Scripts)', '#!', 'Shell-Scripts'], ['script-args', 'تشغيل سكربت: bash file و ./file و source', 'السكربت (Shell Scripts)', '\\./\\w+\\.sh|bash \\w+\\.sh', 'Shell-Scripts'],
  ['startup-login', 'login shell: ~/.bash_profile و ~/.profile', 'ملفات البداية (Startup Files)', '\\.bash_profile|~/\\.profile|login shell', 'Bash-Startup-Files'], ['startup-rc', '~/.bashrc (interactive non-login)', 'ملفات البداية (Startup Files)', '\\.bashrc', 'Bash-Startup-Files'],
  ['startup-logout', '~/.bash_logout', 'ملفات البداية (Startup Files)', '\\.bash_logout', 'Bash-Startup-Files', 'نادر: بيشتغل وقت الخروج من login shell.'], ['interactive', 'الشيل التفاعلي ولا لأ ($- فيها i)', 'ملفات البداية (Startup Files)', 'interactive|تفاعلي', 'Interactive-Shells'],
  ['arith-ops', 'عمليات الحساب: + - * / % ** ++ -- والمقارنة', 'الحساب (Shell Arithmetic)', '\\$\\(\\([^)]*[-+*/%]', 'Shell-Arithmetic'], ['arith-base', 'الأرقام بأساس: 0x و 0 و base#n', 'الحساب (Shell Arithmetic)', '\\b\\d+#\\w+|0x[0-9a-f]+|octal', 'Shell-Arithmetic'],
  ['arith-ternary', 'cond ? a : b و += جوه (( ))', 'الحساب (Shell Arithmetic)', '\\(\\([^)]*(?:\\?|\\+=)', 'Shell-Arithmetic'], ['aliases', 'الـ aliases', 'الـ aliases', '\\balias\\b', 'Aliases'],
  ['array-idx', 'arrays: arr=(a b) و ${arr[@]} و ${#arr[@]}', 'الـ arrays', '\\w+=\\(|\\[@\\]', 'Arrays'], ['array-assoc', 'associative arrays: declare -A', 'الـ arrays', 'declare -A', 'Arrays'], ['array-slice', '${arr[@]:1:2} و ${!arr[@]} و unset arr[i]', 'الـ arrays', '\\[@\\]:\\d|\\$\\{!\\w+\\[@\\]\\}', 'Arrays'],
  ['dirstack', 'الـ directory stack: pushd و popd و dirs', 'الـ directory stack', '\\bpushd\\b|\\bpopd\\b', 'The-Directory-Stack'], ['prompt-esc', 'رموز الـ prompt: \\u \\h \\w \\W \\$ \\t', 'الـ prompt', '\\\\[uhwWt$]', 'Controlling-the-Prompt'],
  ['prompt-color', 'ألوان الـ prompt: \\[ \\] و \\e[..m', 'الـ prompt', 'PS1=[^\\n]*\\\\(?:e|033)\\[|\\\\\\[\\\\(?:e|033)\\[|\\\\\\[\\$\\(tput', 'Controlling-the-Prompt'], ['restricted', 'الـ restricted shell (rbash)', 'برّه', 'rbash|restricted', 'The-Restricted-Shell', 'للأنظمة اللي بتقفل اليوزر في شيل محدود: نادر.'],
  ['posix-mode', 'sh و bash: الفرق و POSIX mode', 'برّه', 'POSIX|dash', 'Bash-POSIX-Mode'], ['compat', 'compatibility mode (BASH_COMPAT)', 'برّه', 'BASH_COMPAT|compat4', 'Shell-Compatibility-Mode', 'لتشغيل سكربتات قديمة بسلوك نسخة قديمة: نادر.'],
  ['job-bg', 'Ctrl+Z و bg و fg و jobs و %1', 'الـ jobs (Job Control)', 'Ctrl\\+Z|\\bfg\\b|\\bbg\\b|%\\d', 'Job-Control-Basics'], ['job-disown', 'disown و huponexit', 'الـ jobs (Job Control)', '\\bdisown\\b', 'Job-Control-Builtins'],
  ['rl-basics', 'Ctrl+A و Ctrl+E و Ctrl+U و Ctrl+K و Ctrl+W و Ctrl+L', 'سطر الأوامر (Readline)', 'Ctrl\\+[AEUKWL]\\b', 'Readline-Bare-Essentials'], ['rl-search', 'Ctrl+R (دوّر في الـ history)', 'سطر الأوامر (Readline)', 'Ctrl\\+R\\b', 'Searching'],
  ['rl-tab', 'الإكمال بـ Tab', 'سطر الأوامر (Readline)', '\\bTab\\b', 'Commands-For-Completion'], ['rl-ctrlc', 'Ctrl+C و Ctrl+D', 'سطر الأوامر (Readline)', 'Ctrl\\+[CD]\\b', 'Readline-Bare-Essentials'], ['rl-inputrc', '~/.inputrc', 'سطر الأوامر (Readline)', '\\.inputrc', 'Readline-Init-File', 'إعداد readline: تخصيص مش أساسي.'],
  ['rl-vi', 'set -o vi (وضع vi)', 'سطر الأوامر (Readline)', 'set -o vi|editing-mode vi', 'Readline-vi-Mode', 'لمستخدمي vim بس.'],
  ['complete', 'الإكمال المبرمج: complete و compgen', 'الإكمال (Programmable Completion)', '\\bcomplete -|\\bcompgen\\b', 'Programmable-Completion'],
  ['hist-bang', '!! و !$ و !n و !string', 'الـ history expansion', '!!|!\\$|![0-9]+\\b|!-\\d', 'Event-Designators'], ['hist-caret', '^old^new', 'الـ history expansion', '\\^\\w+\\^', 'Event-Designators'], ['hist-words', 'word designators: !:1 و !* و !^', 'الـ history expansion', '!:\\d|!\\*|!\\^', 'Word-Designators', 'نادر: !$ و Alt+. بيغطّوا الفكرة.'],
  ['hist-mods', 'modifiers: :h و :t و :r و :p', 'الـ history expansion', '![^\\s]*:[htrp]\\b', 'Modifiers', 'نادر: parameter expansion بيعمل نفس الحاجة في السكربت.'],
];
for (const [id, name, group, re, anchor, skip] of SYN) add({ id: 'syn:' + id, kind: 'bash-syntax', name, group, re, ref: 'GNU Bash manual', url: S(anchor), skip });
// parameter expansion forms (3.5.3), each its own item
const PE = { 'parameter:-word': '\\$\\{\\w+:-', 'parameter:=word': '\\$\\{\\w+:=', 'parameter:?word': '\\$\\{\\w+:\\?', 'parameter:+word': '\\$\\{\\w+:\\+', 'parameter:offset': '\\$\\{\\w+: ?-?\\d+\\}', 'parameter:offset:length': '\\$\\{\\w+:-?\\d+:-?\\d+\\}',
  '!prefix*': '\\$\\{!\\w+[*@]\\}', '!prefix@': '\\$\\{!\\w+@\\}', '!name[@]': '\\$\\{!\\w+\\[[@*]\\]\\}', '!name[*]': '\\$\\{!\\w+\\[\\*\\]\\}', '#parameter': '\\$\\{#\\w+', 'parameter#word': '\\$\\{\\w+#[^#}]', 'parameter##word': '\\$\\{\\w+##',
  'parameter%word': '\\$\\{\\w+%[^%}]', 'parameter%%word': '\\$\\{\\w+%%', 'parameter/pattern/string': '\\$\\{\\w+/[^/#%]', 'parameter//pattern/string': '\\$\\{\\w+//', 'parameter/#pattern/string': '\\$\\{\\w+/#', 'parameter/%pattern/string': '\\$\\{\\w+/%',
  'parameter^pattern': '\\$\\{\\w+\\^(?!\\^)', 'parameter^^pattern': '\\$\\{\\w+\\^\\^', 'parameter,pattern': '\\$\\{\\w+,(?!,)', 'parameter,,pattern': '\\$\\{\\w+,,', 'parameter@operator': '\\$\\{\\w+@[QEPAKaULuk]\\}' };
const PE_SKIP = { '!prefix@': 'زي ${!prefix*}.', '!name[*]': 'زي ${!name[@]}.', 'parameter/#pattern/string': 'نادر: sed أو ${v#..} بيغطّوه.', 'parameter/%pattern/string': 'نادر: sed أو ${v%..} بيغطّوه.' };
for (const d of dts('Shell-Parameter-Expansion')) {
  const m = d.match(/^\$\{(.+)\}$/); if (!m || !PE[m[1]]) continue;
  add({ id: 'pe:' + m[1], kind: 'bash-syntax', name: d, group: 'parameter expansion', re: PE[m[1]], ref: 'GNU Bash manual', url: S('Shell-Parameter-Expansion'), skip: PE_SKIP[m[1]] });
}
// conditional expressions (6.4)
const CE_IN = new Set(['-e', '-f', '-d', '-s', '-r', '-w', '-x', '-L', '-h', '-z', '-n', '-nt', '-ot', '==', '=', '!=', '<', '>', '-eq', '-ne', '-lt', '-le', '-gt', '-ge', '-v', '-p', '-S', '-t', '-O', '-ef']);
for (const d of dts('Bash-Conditional-Expressions')) {
  const op = d === 'string' ? null : d === 'arg1 OP arg2' ? 'OP' : (d.match(/(?:^|\s)(-\w+|==|!=|=|<|>)(?:\s|$)/) || [])[1];
  if (!op) continue;
  const list = op === 'OP' ? ['-eq', '-ne', '-lt', '-le', '-gt', '-ge'] : [op];
  for (const o of list) {
    const re = /^-/.test(o) ? '(?:\\[\\[?|test|&&|\\|\\||!)\\s+(?:"[^"]*"\\s+|\\$\\S+\\s+|\\S+\\s+)?' + esc(o) + '\\s' : o === '<' || o === '>' ? '\\[\\[ [^\\]]* \\' + o + ' ' : '\\[\\[? [^\\]]* ' + esc(o) + ' ';
    add({ id: 'test:' + o, kind: 'bash-syntax', name: o === 'OP' ? d : (op === 'OP' ? 'arg1 ' + o + ' arg2' : d), group: 'الشروط: test و [ ] و [[ ]]', re, ref: 'GNU Bash manual', url: S('Bash-Conditional-Expressions'),
      skip: CE_IN.has(o) ? undefined : 'نادر: في help test.' });
  }
}
// set and shopt options
const SET_IN = { '-e': 'errexit', '-u': 'nounset', '-x': 'xtrace', '-o pipefail': 'pipefail', '-a': 'allexport', '-C': 'noclobber', '-f': 'noglob', '-n': 'noexec', '-v': 'verbose', '-E': 'errtrace', '-o vi': 'vi', '-H': 'histexpand', '-m': 'monitor', '-o posix': 'posix' };
for (const o of dts('The-Set-Builtin')) {
  if (o === 'set' || o === '--' || o === '-' || o === '-o option-name') continue;
  const isLong = /^[a-z]+$/.test(o), key = isLong ? o : o;
  const inn = isLong ? Object.values(SET_IN).includes(o) : Object.keys(SET_IN).includes(o);
  const re = isLong ? '(?:set [-+]o |-o )' + esc(o) + '\\b' + (Object.entries(SET_IN).find(([, v]) => v === o) && /^-\w$/.test(Object.entries(SET_IN).find(([, v]) => v === o)[0]) ? '|set [-+]\\w*' + Object.entries(SET_IN).find(([, v]) => v === o)[0][1] : '') : 'set [-+]\\w*' + esc(o[1]) + '\\b';
  add({ id: 'set:' + key, kind: 'bash-syntax', name: 'set ' + (isLong ? '-o ' + o : o), group: 'set (إعدادات الشيل)', re, ref: 'GNU Bash manual', url: S('The-Set-Builtin'), skip: inn ? undefined : isLong && Object.values(SET_IN).length && Object.entries(SET_IN).some(([k, v]) => v === o) ? undefined : 'نادر: في help set.' });
}
const SHOPT_IN = new Set(['nullglob', 'dotglob', 'globstar', 'extglob', 'nocaseglob', 'failglob', 'histappend', 'checkwinsize', 'autocd', 'cdspell', 'nocasematch', 'lastpipe', 'inherit_errexit', 'expand_aliases', 'cmdhist']);
for (const o of dts('The-Shopt-Builtin')) {
  if (/^(shopt|-[suqo])$/.test(o)) continue;
  add({ id: 'shopt:' + o, kind: 'bash-syntax', name: 'shopt ' + o, group: 'shopt', re: '\\b' + esc(o) + '\\b', ref: 'GNU Bash manual', url: S('The-Shopt-Builtin'),
    skip: !shopt52.has(o) ? 'مش في bash 5.2 (أوبونتو 24.04): جديد في 5.3.' : SHOPT_IN.has(o) ? undefined : /^compat/.test(o) ? 'compatibility مع نسخ bash قديمة.' : 'نادر: في help shopt.' });
}

// ---- keep manual decisions from the existing file
if (fs.existsSync(OUT)) {
  const old = new Map(JSON.parse(rd(OUT)).items.map(i => [i.id, i]));
  for (const it of items) { const o = old.get(it.id); if (!o) continue; for (const k of ['at', 'note']) if (o[k]) it[k] = o[k]; if (o.manual) { it.manual = true; if (o.skip) it.skip = o.skip; else delete it.skip; } }
}
const doc = {
  tab: 'bash', course: 'bash والترمنال', built: new Date().toISOString().slice(0, 10),
  refs: [
    { name: 'GNU Bash Reference Manual (5.3)', url: B, used: 'فهارس الـ builtins والكلمات المحجوزة والمتغيرات، وأقسام الاقتباس والأوامر والتوسيعات والتوجيه والشروط والـ arrays والـ jobs والـ history؛ ومتقارن بـ bash 5.2.21 على أوبونتو 24.04 (help و shopt و compgen)' },
    { name: 'GNU Coreutils manual', url: CU, used: 'قايمة البرامج (dpkg -L coreutils)، و --help لكل برنامج، وأمثلة الدليل (info coreutils على أوبونتو، لأن gnu.org وقف بـ timeout)' },
    { name: 'POSIX.1-2024: Shell Command Language و Utilities', url: PX + 'V3_chap02.html', used: 'قسم EXAMPLES في صفحات grep و sed و awk و find و xargs و sort و cut و tr وغيرهم' },
    { name: 'man pages (Ubuntu 24.04)', url: 'https://manpages.ubuntu.com/manpages/noble/', used: 'قسم EXAMPLES وسطور الأمثلة في find و xargs و ps و curl و gawk…، وخيارات ssh و find و ps' },
  ],
  fields: 'id, kind, name, group, ref, url | names: كل أشكال الـ flag | cmd: الأمر بتاع الـ flag | re: regex الصيغة أو المتغير | from: سبب دخوله المنهج | skip: مستبعد وليه | at: «cmd الدرس» أو «cmd › عنوان القسم» (يدوي) | note: ناقص فيه إيه | manual: قرار يدوي',
  items,
};
fs.writeFileSync(OUT, '{\n' + Object.entries(doc).filter(([k]) => k !== 'items').map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v, null, k === 'refs' ? 1 : 0)}`).join(',\n') + ',\n "items": [\n' + items.map(i => '  ' + JSON.stringify(i)).join(',\n') + '\n ]\n}\n');
const by = {};
for (const i of items) { const k = i.kind + (i.skip ? ' (مستبعد)' : ''); by[k] = (by[k] || 0) + 1; }
console.log(items.length, 'بند ←', path.relative(process.cwd(), OUT)); console.log(by);
