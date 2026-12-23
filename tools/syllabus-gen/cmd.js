// بيبني syllabus/cmd.json (منهج كورس CMD) من المراجع الرسمية، مش من الذاكرة (ROADMAP القاعدة ١).
//   node tools/syllabus-gen/cmd.js <ref-dir>
// <ref-dir> فولدر (في الـ scratchpad) فيه:
//   wsd/        git clone --depth 1 --filter=blob:none --sparse https://github.com/MicrosoftDocs/windowsserverdocs.git wsd
//               cd wsd && git sparse-checkout set WindowsServerDocs/administration/windows-commands
//               (في Git Bash: MSYS_NO_PATHCONV=1 قبل sparse-checkout). ده مصدر صفحات Microsoft Learn «Windows commands» نفسها:
//               TOC.yml (الفهرس وتقسيم الأوامر الفرعية)، وكل صفحة: جدول الـ Parameters وقسم Examples.
//   help/       ناتج cmd.exe على الجهاز، من PowerShell (مش من Git Bash: هناك find و sort و timeout و whoami بيطلعوا نسخ GNU):
//               cmd /d /c help > help/_help.txt          (قايمة الأوامر اللي cmd نفسه بيعتبرها بتاعته)
//               cmd /d /c "<cmd> /?" > help/<cmd>.txt     لكل أمر، و net help <sub> > help/net-<sub>.txt
//
// مين يدخل المنهج؟
//   الأوامر: الكورس بيعلّم Command Prompt على جهاز ويندوز عادي، فالداخل هو اللي في قايمة SCOPE تحت (مقسومة على أقسام الكورس:
//   التنقل، والملفات، والتوجيه، والعمليات، والشبكة، والبيئة، واليوزرز والصلاحيات، ولغة batch، والصيانة). كل أمر تاني في فهرس
//   Microsoft Learn مكتوب قصاده ليه مستبعد (أداة سيرفر، أو مهجور وبديله كذا، أو بيتشرح في كورس تاني).
//   الـ switches: اللي صفحة الأمر الرسمية بتستخدمه في Examples، أو مثال في ناتج <cmd> /?، أو في EXTRA (أساسي في الشغل اليومي، والسبب مكتوب).
//   الباقي مستبعد: «مفيش مثال رسمي بيستخدمه: في <cmd> /?».
//   الصيغ (التوجيه، والمتغيرات، و for و if و call، والـ wildcards…): من set /? و for /? و if /? و call /? و cmd /? وصفحة redirection.
// القرارات اليدوية (at و skip و note و manual) اللي في الملف الموجود بتفضل زي ما هي لما تعيد البناء.
const fs = require('fs'), path = require('path');
const ref = process.argv[2];
if (!ref) { console.error('اكتب فولدر المراجع: node tools/syllabus-gen/cmd.js <ref-dir>'); process.exit(1); }
const SYL = path.join(__dirname, '..', '..', 'syllabus'), OUT = path.join(SYL, 'cmd.json');
const DOC = path.join(ref, 'wsd', 'WindowsServerDocs', 'administration', 'windows-commands'), HELP = path.join(ref, 'help');
const rd = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
const U = 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/';
const page = f => fs.existsSync(path.join(DOC, f + '.md')) ? rd(path.join(DOC, f + '.md')) : '';
const helpTxt = c => fs.existsSync(path.join(HELP, c + '.txt')) ? rd(path.join(HELP, c + '.txt')) : '';

// ---- the course's scope: every command in it, by unit theme
const SCOPE = {
  'التنقل': ['cd', 'chdir', 'pushd', 'popd', 'subst', 'dir', 'tree', 'cls', 'vol', 'label'],
  'ملفات وفولدرات': ['md', 'mkdir', 'rd', 'rmdir', 'copy', 'xcopy', 'robocopy', 'move', 'ren', 'rename', 'del', 'erase', 'attrib', 'mklink', 'replace', 'compact', 'expand', 'tar', 'forfiles', 'fsutil'],
  'قراءة وبحث ومقارنة': ['type', 'more', 'find', 'findstr', 'where', 'sort', 'fc', 'comp', 'certutil'],
  'الربط والتوجيه': ['clip'],
  'العمليات والخدمات': ['tasklist', 'taskkill', 'start', 'assoc', 'ftype', 'sc', 'schtasks', 'shutdown', 'powershell', 'pwsh', 'wmic', 'waitfor'],
  'الشبكة': ['ipconfig', 'ping', 'tracert', 'pathping', 'nslookup', 'netstat', 'arp', 'route', 'getmac', 'hostname', 'nbtstat', 'netsh', 'curl', 'mstsc'],
  'المتغيرات والبيئة وشكل CMD': ['set', 'setx', 'path', 'doskey', 'color', 'prompt', 'title', 'mode', 'chcp', 'ver', 'date', 'time', 'cmd', 'help', 'exit', 'systeminfo'],
  'اليوزرز والصلاحيات': ['whoami', 'icacls', 'takeown', 'runas', 'cmdkey', 'gpresult', 'gpupdate', 'net'],
  'لغة batch': ['echo', 'rem', 'pause', 'call', 'goto', 'if', 'for', 'shift', 'setlocal', 'endlocal', 'choice', 'timeout'],
  'صيانة الجهاز': ['chkdsk', 'sfc', 'dism', 'diskpart', 'defrag', 'cleanmgr', 'powercfg', 'pnputil', 'driverquery', 'w32tm', 'winget', 'reg', 'wevtutil', 'eventcreate', 'format', 'tzutil', 'msinfo32', 'msiexec'],
};
const IN = new Map(); for (const [g, l] of Object.entries(SCOPE)) for (const c of l) IN.set(c, g);
// ليهم صفحات برّه فولدر windows-commands (أو مالهمش صفحة فيه): المرجع الرسمي بتاعهم
const OUTSIDE = {
  runas: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/cc771525(v=ws.11)',
  powercfg: 'https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options',
  dism: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/what-is-dism',
  w32tm: 'https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/windows-time-service-tools-and-settings',
  winget: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/',
  curl: 'https://curl.se/docs/manpage.html', tar: 'https://learn.microsoft.com/en-us/virtualization/community/team-blog/2017/20171219-tar-and-curl-come-to-windows',
  pwsh: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pwsh',
  net: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/hh875576(v=ws.11)',
  sc: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sc-query',
  route: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008',
  netsh: U + 'netsh', set: U + 'set_1',
};
// مستبعد: السبب بالاسم، والباقي بالقاعدة اللي تحت
const SKIP_CMD = {
  break: 'مبيعملش حاجة في ويندوز الحديث: موجود للتوافق مع DOS (صفحته بتقول كده).', cacls: 'مهجور: صفحته بتقول استخدم icacls.', at: 'مهجور: schtasks مكانه.',
  convert: 'بيحوّل ديسك FAT لـ NTFS مرة في العمر، ومش بيرجع: مش شغل يومي.', recover: 'بيرجّع الجزء السليم من ملف على ديسك بايظ، من أيام الفلوبي.', verify: 'مبيعملش حاجة على NTFS: موجود للتوافق مع DOS.',
  print: 'بيطبع ملف نصي على بورت LPT: مفيش طابعات كده دلوقتي.', chkntfs: 'بيتحكم في فحص الديسك وقت الإقلاع؛ chkdsk بيغطي الفكرة.', openfiles: 'محتاج Admin وتفعيل flag عام بيبطّأ الجهاز؛ Resource Monitor و handle بيغطّوه.',
  bcdedit: 'بيغيّر إعدادات الإقلاع: غلطة واحدة والجهاز مش بيفتح. مش لدارس CMD.', diskcomp: 'للفلوبي.', diskcopy: 'للفلوبي.', append: 'من أيام DOS، ومش شغال في ويندوز 64-bit.',
  edit: 'محرر نصوص قديم مش موجود في ويندوز 64-bit (فيه edit جديد بيتنزل لوحده).', graftabl: 'من أيام DOS.', cipher: 'تشفير EFS (مش في Home) ومسح المساحة الفاضية؛ BitLocker بيتشرح في تاب الأمان.',
  'manage-bde': 'BitLocker: بيتشرح في تاب الأمان، ومحتاج Admin و Pro.', 'repair-bde': 'BitLocker: بيتشرح في تاب الأمان، ومحتاج Admin و Pro.',
  mountvol: 'بيشيل ويركّب volumes: diskpart بيغطيه وأأمن.', msg: 'مش موجود في Home، وللسيرفرات اللي عليها يوزرز كتير.', query: 'Remote Desktop Services: سيرفرات.', quser: 'Remote Desktop Services: سيرفرات.',
  qprocess: 'Remote Desktop Services: سيرفرات.', qwinsta: 'Remote Desktop Services: سيرفرات.', rwinsta: 'Remote Desktop Services: سيرفرات.', logoff: 'مش موجود في Home؛ shutdown /l بيعمله.', tskill: 'نسخة قديمة من taskkill.',
  ftp: 'بيبعت الباسورد مكشوف، ومش بيدعم passive mode: curl و sftp مكانه.', tftp: 'مش متسطب افتراضيًا ومن غير باسورد خالص.', telnet: 'مش متسطب افتراضيًا ومكشوف؛ Test-NetConnection و curl بيختبروا بورت.', finger: 'بروتوكول مهجور.',
  rexec: 'مهجور ومكشوف.', rsh: 'مهجور ومكشوف؛ ssh مكانه (تاب sshc).', cscript: 'Windows Script Host (VBScript) في طريقه للشيل: PowerShell مكانه.', wscript: 'Windows Script Host (VBScript) في طريقه للشيل: PowerShell مكانه.',
  'powershell ise': 'محرر قديم: VS Code مكانه (تاب ps).', mmc: 'شباك رسومي.', perfmon: 'شباك رسومي: بيتشرح في تاب diag.', msdt: 'اتشال من ويندوز ١١.', regsvr32: 'بيسجّل DLLs: للمبرمجين والمثبّتات بس.',
  rundll32: 'بيشغّل دوال جوه DLL: مفيش سبب لدارس يستخدمه مباشرة.', 'rundll32 printui': 'إعداد الطابعات.', regini: 'صيغة قديمة لتعديل الـ registry: reg و PowerShell مكانه.', makecab: 'ملفات cab: للمثبّتات.', diantz: 'اسم تاني لـ makecab.',
  extract: 'من ويندوز القديم: expand مكانه.', typeperf: 'عدّادات الأداء: Get-Counter في تاب ps.', logman: 'عدّادات الأداء: للمتخصصين.', relog: 'عدّادات الأداء: للمتخصصين.', tracerpt: 'تحليل تتبع ETW: للمتخصصين.',
  pktmon: 'التقاط باكتات: Wireshark في تاب net أسهل.', klist: 'Kerberos: شبكات الدومين.', certreq: 'طلب شهادات من سيرفر شهادات الشركة.', setspn: 'Active Directory.', ksetup: 'Kerberos.', ktpass: 'Kerberos.',
  'winsat mem': 'تقييم الأداء القديم.', 'winsat mfmedia': 'تقييم الأداء القديم.', verifier: 'بيختبر الدرايفرات وممكن يوقّع الجهاز (شاشة زرقا): للمطوّرين.', sxstrace: 'لمطوّري البرامج.', dtrace: 'لمطوّري البرامج والدرايفرات.',
  tpmtool: 'معلومات الـ TPM: محتاج Admin، وبيتشرح في تاب الأمان.', tpmvscmgr: 'كروت ذكية افتراضية: شركات.', fondue: 'بيسطّب features: DISM بيغطيه.', freedisk: 'بيستخدمه مثبّتات قديمة: dir و fsutil volume diskfree بيغطّوه.',
  gettype: 'من Windows XP.', helpctr: 'من Windows XP.', pentnt: 'من Windows NT.', winnt: 'من Windows NT.', winnt32: 'من Windows NT.', flattemp: 'Remote Desktop Services.', lpq: 'طباعة LPD قديمة.', lpr: 'طباعة LPD قديمة.',
  'pagefileconfig': 'من Windows XP.', ntbackup: 'من Windows XP.', ntcmdprompt: 'من Windows NT.', diskperf: 'من ويندوز القديم.', irftp: 'أشعة تحت الحمرا.', dispdiag: 'لمطوّري الشاشات.',
  pwlauncher: 'Windows To Go: اتشال.', pnpunattend: 'تسطيب درايفرات للشركات قبل أول تشغيل.', change: 'Remote Desktop Services.', chglogon: 'Remote Desktop Services.', chgport: 'Remote Desktop Services.', chgusr: 'Remote Desktop Services.',
  shadow: 'Remote Desktop Services.', tscon: 'Remote Desktop Services.', tsdiscon: 'Remote Desktop Services.', tsprof: 'Remote Desktop Services.', tsecimp: 'Remote Desktop Services.', qappsrv: 'Remote Desktop Services.',
  rdpsign: 'Remote Desktop Services.', cmstp: 'Connection Manager: شركات.', autochk: 'بيشتغل لوحده وقت الإقلاع، مش بإيدك.', autoconv: 'بيشتغل لوحده وقت الإقلاع، مش بإيدك.', autofmt: 'بيشتغل لوحده وقت الإقلاع، مش بإيدك.',
  bcdboot: 'بيعمل ملفات الإقلاع: تسطيب ويندوز وإصلاحه.', bootcfg: 'من Windows XP: bcdedit مكانه.', refsutil: 'نظام ملفات ReFS: سيرفرات.', 'recover disk group': 'Dynamic disks: سيرفرات.', 'sysmon': 'Sysinternals Sysmon: مراقبة أمنية، تاب الأمان.',
  vssadmin: 'Volume Shadow Copy: محتاج Admin وسيرفرات وباك أب.', diskshadow: 'Volume Shadow Copy: سيرفرات.', diskraid: 'RAID على سيرفرات.', 'simulate restore': 'diskshadow: سيرفرات.', wbadmin: 'Windows Server Backup.',
  'mqbkup': 'Message Queuing: سيرفرات.', mqsvc: 'Message Queuing: سيرفرات.', mqtgsvc: 'Message Queuing: سيرفرات.', macfile: 'Services for Macintosh: اتشال.', jetpack: 'قواعد بيانات WINS و DHCP: سيرفرات.',
  ipxroute: 'بروتوكول IPX: مهجور.', atmadm: 'شبكات ATM: مهجورة.', lodctr: 'عدّادات الأداء: للمطوّرين.', unlodctr: 'عدّادات الأداء: للمطوّرين.', ktmutil: 'Kernel Transaction Manager: للمطوّرين.', 'evntcmd': 'SNMP traps: سيرفرات.',
  wecutil: 'تجميع لوجات من أجهزة كتير: سيرفرات.', winrs: 'Windows Remote Shell: ssh و PowerShell Remoting مكانه.', rpcinfo: 'NFS: سيرفرات.', rpcping: 'Exchange و RPC: سيرفرات.', showmount: 'NFS: سيرفرات.', mount: 'NFS client: مش في Home.',
  'net print': 'طباعة قديمة: اتشال من ويندوز الحديث.', 'tcmsetup': 'TAPI: مهجور.', tapicfg: 'TAPI: مهجور.', scwcmd: 'Security Configuration Wizard: اتشال.', secedit: 'سياسات الأمان: شركات ومحتاج Admin.',
  serverceipoptin: 'Windows Server.', servermanagercmd: 'Windows Server القديم.', serverweroptin: 'Windows Server.', sysocmgr: 'من Windows XP.', risetup: 'من Windows 2000.', nlbmgr: 'Network Load Balancing: سيرفرات.',
  edit: 'محرر قديم.', mapadmin: 'NFS: سيرفرات.', pushprinterconnections: 'Group Policy للطابعات: شركات.', pubprn: 'طابعات Active Directory.', 'uniqueid': 'diskpart: داخل في diskpart.', fveupdate: 'BitLocker: داخلي.',
  pbadmin: 'Phone Book Administrator: مهجور.', netcfg: 'تسطيب مكونات الشبكة في WinPE.', 'dfsdiag': 'DFS: سيرفرات.', dfsrmig: 'DFS: سيرفرات.', dfsutil: 'DFS: سيرفرات.',
};
const SKIP_RE = [
  [/^(adprep|dcdiag|dcgpofix|dcpromo|gpfixup|netdom|nltest|repadmin|ntfrsutl|dnscmd|ksetup|setspn|dsadd)/, 'Active Directory و DNS سيرفر: Windows Server.'],
  [/^(prn|print)/, 'سكربتات الطابعات: Windows Server.'],
  [/^nfs/, 'NFS: سيرفرات.'], [/^(wdsutil|bitsadmin|bdehdcfg|auditpol|wbadmin)/, 'أداة سيرفر أو شركات (WDS و BITS و BitLocker و Audit policy).'],
];
const ALIAS = { 'network shell (netsh)': 'netsh', 'set environmental variables': 'set', 'manage bde': 'manage-bde', 'repair bde': 'repair-bde', 'route ws2008': 'route', 'sc config': 'sc config', 'sc create': 'sc create', 'sc delete': 'sc delete', 'sc query': 'sc query' };
const items = [], ids = new Set();
const add = it => { for (const k of Object.keys(it)) if (it[k] === undefined) delete it[k]; if (ids.has(it.id)) return; ids.add(it.id); items.push(it); };

// ---- the official index (TOC.yml): top level = commands, the level under = subcommands
const toc = rd(path.join(DOC, 'TOC.yml')).split('\n');
const top = [], subs = {};
for (let i = 0; i < toc.length; i++) {
  const m = toc[i].match(/^( {4}| {6})- name: (.+)$/); if (!m) continue;
  const h = (toc[i + 1] || '').match(/href: ([\w.-]+)\.md/), file = h && h[1];
  const name = (ALIAS[m[2].trim()] || m[2].trim().replace(/^`|`$/g, '')).replace(/ \((?:shadowdisk|diskpart)\)$/, '');
  if (m[1].length === 4) { if (/Commands by Server Role|scripts and examples|command reference/i.test(name)) { top.push(null); continue; } top.push({ name, file }); }
  else if (top[top.length - 1]) (subs[top[top.length - 1].name] = subs[top[top.length - 1].name] || []).push({ name, file });
}
const helpList = new Set([...rd(path.join(HELP, '_help.txt')).matchAll(/^([A-Z]+) {2,}/gm)].map(m => m[1].toLowerCase()));
const cmdUrl = (n, file) => OUTSIDE[n] || (file ? U + file : undefined);
const fileOf = {};
for (const t of top.filter(Boolean)) {
  const n = t.name.split(' ')[0] === 'sc' ? 'sc' : t.name;
  if (n === 'sc') { (subs.sc = subs.sc || []).push({ name: t.name, file: t.file }); continue; }
  fileOf[n] = t.file;
  let skip = IN.has(n) ? undefined : SKIP_CMD[n] || (SKIP_RE.find(([re]) => re.test(n)) || [])[1] || 'أداة سيرفر أو دور متخصص، مش في قايمة help بتاعة cmd: في فهرس Windows commands.';
  add({ id: 'cmd:' + n, kind: 'cmd-command', name: n, group: IN.get(n) || 'برّه الكورس', ref: 'Microsoft Learn', url: cmdUrl(n, t.file), from: helpList.has(n) ? 'قايمة help' : IN.has(n) ? 'فهرس Windows commands' : undefined, skip });
}
// in the scope but not a top-level entry of the index
for (const n of IN.keys()) if (!ids.has('cmd:' + n)) add({ id: 'cmd:' + n, kind: 'cmd-command', name: n, group: IN.get(n), ref: OUTSIDE[n] && !OUTSIDE[n].startsWith(U) ? (n === 'curl' ? 'curl manual' : 'Microsoft Learn') : 'Microsoft Learn', url: cmdUrl(n, fileOf[n]) || U + n, from: helpList.has(n) ? 'قايمة help' : 'برّه الفهرس، أساسي على ويندوز ١٠ و ١١' });
for (const n of helpList) if (!ids.has('cmd:' + n)) add({ id: 'cmd:' + n, kind: 'cmd-command', name: n, group: 'برّه الكورس', ref: 'cmd help', url: U + 'windows-commands', from: 'قايمة help', skip: SKIP_CMD[n] || 'نادر.' });

// ---- subcommands: from the index (reg, schtasks, netsh, sc) and from net help
const SUB_IN = {
  reg: ['reg query', 'reg add', 'reg delete', 'reg export', 'reg import', 'reg compare', 'reg copy', 'reg save', 'reg restore'],
  schtasks: ['schtasks create', 'schtasks query', 'schtasks run', 'schtasks end', 'schtasks delete', 'schtasks change'],
  netsh: ['netsh advfirewall', 'netsh interface', 'netsh wlan', 'netsh winsock', 'netsh winhttp', 'netsh dump', 'netsh http', 'netsh trace', 'netsh dnsclient'],
  sc: ['sc query', 'sc config', 'sc create', 'sc delete'],
};
const SUB_WHY = { 'reg load': 'بيركّب hive من ملف: إصلاح جهاز تاني أو ويندوز مش بيفتح.', 'reg unload': 'مع reg load.', 'reg save': undefined };
for (const [parent, list] of Object.entries(subs)) {
  if (!IN.has(parent)) continue;
  for (const s of list) {
    const n = s.name.replace(/-/g, ' ');
    if (n.split(' ').length < 2) continue;
    const inn = (SUB_IN[parent] || []).includes(n);
    add({ id: 'sub:' + n, kind: 'cmd-sub', name: n, group: parent, ref: 'Microsoft Learn', url: U + s.file, skip: inn ? undefined : SUB_WHY[n] || 'جزء متخصص من ' + parent + ': في ' + parent + ' /?.' });
  }
}
for (const n of ['sc start', 'sc stop', 'sc qc', 'sc failure', 'sc sdshow']) add({ id: 'sub:' + n, kind: 'cmd-sub', name: n, group: 'sc', ref: 'cmd help', url: U + 'sc-query', from: 'sc /?', skip: /qc|failure|sdshow/.test(n) && n !== 'sc qc' ? 'متخصص: في sc /?.' : undefined });
const WORDS = { route: ['print', 'add', 'delete', 'change'], wevtutil: ['el', 'qe', 'gl', 'cl', 'epl'], winget: ['search', 'install', 'upgrade', 'list', 'uninstall', 'show', 'export', 'import'], fsutil: ['file', 'fsinfo', 'volume', 'dirty'], mode: ['con'] };
for (const [c, l] of Object.entries(WORDS)) for (const w of l) add({ id: `sub:${c} ${w}`, kind: 'cmd-sub', name: `${c} ${w}`, group: c, ref: 'Microsoft Learn', url: cmdUrl(c, fileOf[c]) || U + c, from: 'أساسي' });
const NET_IN = { user: 1, use: 1, share: 1, localgroup: 1, session: 1, start: 1, stop: 1, view: 1, accounts: 1, config: 0, statistics: 1, time: 0, file: 0, group: 0, computer: 0, helpmsg: 1, pause: 0, continue: 0, print: 0 };
const NET_WHY = { config: 'إعدادات خدمتي Server و Workstation: نادر.', time: 'مهجور: w32tm مكانه.', file: 'محتاج Admin، والملفات المفتوحة على share: سيرفرات.', group: 'جروبات الدومين: Active Directory.', computer: 'بيضيف جهاز للدومين: Active Directory.', pause: 'إيقاف خدمة مؤقت: نادر، و sc بيغطيه.', continue: 'مع net pause.', print: 'طباعة قديمة.' };
for (const [s, inn] of Object.entries(NET_IN)) add({ id: 'sub:net ' + s, kind: 'cmd-sub', name: 'net ' + s, group: 'net', ref: 'cmd help', url: s === 'user' ? U + 'net-user' : OUTSIDE.net, from: 'net help ' + s, skip: inn ? undefined : NET_WHY[s] });

// ---- switches of every command in the course
const EXTRA = { // أساسي في الشغل اليومي ومفيش مثال رسمي بيستخدمه (السبب: «أساسي»)
  dir: ['/b', '/s', '/a', '/o', '/p', '/w', '/q', '/t', '/-c', '/r', '/x'], cd: ['/d'], tree: ['/f', '/a'], md: [], rd: ['/s', '/q'], del: ['/s', '/q', '/f', '/p', '/a'],
  copy: ['/y', '/-y', '/b', '/v', '/z'], xcopy: ['/s', '/e', '/i', '/y', '/d', '/h', '/exclude', '/l', '/c', '/q'], robocopy: ['/e', '/s', '/mir', '/mt', '/r', '/w', '/log', '/log+', '/xd', '/xf', '/z', '/np', '/ndl', '/nfl', '/l', '/move', '/purge', '/copy', '/dcopy', '/tee', '/xo', '/maxage', '/minage', '/b', '/zb', '/fft', '/xj', '/a-', '/a+'],
  move: ['/y', '/-y'], attrib: ['+r', '-r', '+h', '-h', '+s', '-s', '+a', '-a', '/s', '/d'], findstr: ['/i', '/s', '/n', '/v', '/c', '/r', '/b', '/e', '/l', '/m', '/x', '/g', '/p', '/o'], find: ['/i', '/c', '/v', '/n'],
  sort: ['/r', '/+n', '/o', '/unique'], fc: ['/b', '/n', '/c', '/w', '/l', '/u', '/a'], comp: ['/l', '/n', '/c', '/m'], where: ['/r', '/q', '/f', '/t'], more: ['/e', '/s', '/c', '/p', '/t', '+n'], type: [],
  tasklist: ['/fi', '/fo', '/v', '/svc', '/m', '/nh'], taskkill: ['/pid', '/im', '/f', '/t', '/fi'], start: ['/wait', '/b', '/min', '/max', '/d', '/high', '/low', '/affinity'], sc: [],
  shutdown: ['/s', '/r', '/t', '/a', '/f', '/l', '/h', '/m', '/c', '/i', '/o', '/hybrid'], schtasks: [], ipconfig: ['/all', '/flushdns', '/displaydns', '/release', '/renew', '/registerdns'], ping: ['/n', '/t', '/a', '/l', '/w', '/i', '/4', '/6', '/f'],
  tracert: ['/d', '/h', '/w', '/4', '/6'], pathping: ['/n', '/h', '/q', '/p'], nslookup: [], netstat: ['-a', '-n', '-o', '-b', '-e', '-r', '-s', '-p', '-f', '-q'], arp: ['-a', '-d', '-s'], route: ['print', 'add', 'delete', '-p', 'change'], getmac: ['/v', '/fo', '/nh'], nbtstat: ['-a', '-A', '-c', '-n', '-R'],
  set: ['/a', '/p'], setx: ['/m', '/s'], doskey: ['/history', '/macros', '/macrofile', '/reinstall', '/listsize'], color: [], prompt: [], mode: ['con'], chcp: [], cmd: ['/c', '/k', '/d', '/v', '/e', '/u', '/a', '/q', '/s', '/t', '/f'],
  whoami: ['/user', '/groups', '/priv', '/all', '/fo', '/upn'], icacls: ['/grant', '/deny', '/remove', '/reset', '/inheritance', '/t', '/c', '/q', '/save', '/restore', '/setowner'], takeown: ['/f', '/r', '/d', '/a'], runas: ['/user', '/savecred', '/noprofile', '/netonly'],
  cmdkey: ['/list', '/add', '/generic', '/delete', '/user', '/pass'], gpresult: ['/r', '/scope', '/h', '/z', '/v'], gpupdate: ['/force', '/target'], choice: ['/c', '/n', '/t', '/d', '/m', '/cs'], timeout: ['/t', '/nobreak'],
  chkdsk: ['/f', '/r', '/scan', '/x', '/spotfix', '/i', '/c'], sfc: ['/scannow', '/verifyonly', '/scanfile'], powercfg: ['/batteryreport', '/energy', '/sleepstudy', '/a', '/list', '/setactive', '/hibernate', '/change', '/requests', '/lastwake'],
  defrag: ['/a', '/o', '/l', '/u', '/v', '/c'], pnputil: ['/enum-drivers', '/enum-devices', '/add-driver', '/delete-driver', '/export-driver', '/scan-devices'], driverquery: ['/v', '/si', '/fo', '/nh'], w32tm: ['/query', '/resync', '/stripchart', '/tz'],
  forfiles: ['/p', '/m', '/s', '/c', '/d'], mklink: ['/d', '/h', '/j'], compact: ['/c', '/u', '/s', '/exe', '/q'], expand: ['-r', '-f', '-d'], tar: ['-c', '-x', '-t', '-f', '-v', '-z', '-C'],
  certutil: ['-hashfile', '-encode', '-decode'], curl: ['-o', '-O', '-L', '-I', '-s', '-v', '-X', '-H', '-d', '-u', '-w', '-f', '-k', '--fail', '--retry', '--connect-timeout', '-x'], systeminfo: ['/fo', '/s', '/nh'],
  wevtutil: ['el', 'qe', 'gl', 'cl', 'epl', '/c', '/rd', '/f', '/q'], winget: ['search', 'install', 'upgrade', 'list', 'uninstall', 'show', 'export', 'import', '--id', '-e', '--all', '--silent'],
  dism: ['/online', '/cleanup-image', '/checkhealth', '/scanhealth', '/restorehealth', '/startcomponentcleanup', '/get-features', '/enable-feature'], fsutil: ['file', 'fsinfo', 'volume', 'dirty'],
  echo: ['off', 'on', '.'], call: [], goto: [':eof'], if: [], for: [], exit: ['/b'], shift: ['/n'], pushd: [], subst: ['/d'], clip: [], mstsc: ['/v', '/admin', '/f', '/w', '/h'], help: [], title: [], label: [], vol: [], replace: ['/a', '/s', '/u', '/p'],
  diskpart: ['/s'], format: ['/fs', '/q', '/v'], tzutil: ['/g', '/l', '/s'], msiexec: ['/i', '/x', '/qn', '/l*v', '/passive', '/norestart'], waitfor: ['/si', '/t'], powershell: ['-command', '-file', '-noprofile', '-executionpolicy', '-encodedcommand'], pwsh: ['-command', '-file', '-noprofile'],
  assoc: [], ftype: [], netsh: [], net: [], eventcreate: ['/t', '/id', '/l', '/so', '/d'], wmic: [], getmac2: [],
};
const CASE = new Set(['nbtstat', 'tar', 'curl', 'arp']);
const REMOTE = new Set(['tasklist', 'taskkill', 'getmac', 'systeminfo', 'takeown', 'gpresult', 'driverquery', 'eventcreate', 'waitfor', 'setx', 'schtasks']);
const FLAG = /^(?:\/[a-z0-9?][\w?:+*-]*|-{1,2}[a-z][\w-]*|[+-][rhsa]|\+n|\/\+n)$/i;
const flagsOf = cell => { // «/a[[:]<attributes>]» → /a, «/grant[:r] <sid>» → /grant, «-a» → -a
  const c = cell.replace(/:::no-loc text="([^"]*)":::/g, '$1').replace(/[`*\\]/g, '').trim();
  return [...c.matchAll(/(?:^|[\s,|]|or )((?:\/|-{1,2}|\+)[a-z0-9?][a-z0-9?+-]*)/gi)].map(m => m[1].replace(/[:[]+$/, '')).filter(f => FLAG.test(f) && f !== '/?' && !/^-+$/.test(f));
};
const section = (txt, re) => { const m = [...txt.matchAll(/^#{2,4} +(.+)$/gm)], i = m.findIndex(x => re.test(x[1])); if (i < 0) return ''; const lvl = txt.slice(m[i].index).match(/^#+/)[0].length; const j = m.findIndex((x, k) => k > i && txt.slice(x.index).match(/^#+/)[0].length <= lvl); return txt.slice(m[i].index, j < 0 ? txt.length : m[j].index); };
const examplesOf = n => {
  const pages = [fileOf[n], ...(subs[n] || []).map(s => s.file)].filter(Boolean).map(page).filter(Boolean);
  const learn = pages.map(p => section(p, /^Examples?/i)).join('\n');
  const h = helpTxt(n), hx = h.slice(Math.max(0, h.search(/^\s*Examples?:?\s*$/mi))); // the examples block of <cmd> /?
  return { learn: learn.replace(/```[^\n]*\n([\s\S]*?)```/g, (m, b) => '\n' + b + '\n'), help: /^\s*Examples?/mi.test(h) ? hx : '' };
};
const used = (txt, n, f) => new RegExp('(?:^|[\\s"(&|])' + n.replace(/[-.]/g, '\\$&') + '(?:\\.exe)?\\b[^\\n|&]*?(?:\\s|/[\\w:-]+)' + f.replace(/[/+*?.\\-]/g, m => '\\' + m).replace(/^\\\//, '[/-]').replace(/^\\-(?!\\-)/, '[/-]') + '(?![a-z])', 'im').test(txt);
for (const n of IN.keys()) {
  const pg = page(fileOf[n] || ''), help = helpTxt(n), ex = examplesOf(n);
  const fl = new Set();
  for (const p of [pg, ...(subs[n] || []).filter(s => !/^(net|fsutil)$/.test(n)).map(s => page(s.file))])
    for (const row of p.split('\n').filter(l => /^\|/.test(l))) { const c = row.split(/(?<!\\)\|/)[1] || ''; for (const f of flagsOf(c)) fl.add(f.toLowerCase() === f ? f : f); }
  if (!pg) for (const m of help.matchAll(/^\s{2,}((?:\/|-)[A-Za-z?][\w:-]*)/gm)) if (FLAG.test(m[1]) && m[1] !== '/?') fl.add(m[1].replace(/:$/, ''));
  for (const f of EXTRA[n] || []) if (FLAG.test(f)) fl.add(f);
  const seen = new Set(), norm = f => (CASE.has(n) ? f : f.toLowerCase()).replace(/^\/(?=[a-zA-Z0-9]$)/, '-');
  for (const f0 of fl) {
    const f = CASE.has(n) ? f0 : f0.toLowerCase(), key = norm(f);
    if (seen.has(key)) continue; seen.add(key);
    if (REMOTE.has(n) && /^[/-](s|u|p|ru|rp)$/.test(f)) { add({ id: `opt:${n} ${f}`, kind: 'cmd-option', name: `${n} ${f}`, cmd: n, flag: f, group: n, ref: 'Microsoft Learn', url: cmdUrl(n, fileOf[n]) || U + n, skip: 'تشغيل الأمر على جهاز تاني بيوزر وباسورد: محتاج شبكة شركة ودومين.' }); continue; }
    const inLearn = used(ex.learn, n, f), inHelp = used(ex.help, n, f), extra = (EXTRA[n] || []).some(x => norm(x) === key);
    const from = inLearn ? 'أمثلة صفحة الأمر' : inHelp ? `أمثلة ${n} /?` : extra ? 'أساسي' : undefined;
    add({ id: `opt:${n} ${key}`, kind: 'cmd-option', name: `${n} ${f}`, cmd: n, flag: f, group: n, ref: 'Microsoft Learn', url: cmdUrl(n, fileOf[n]) || U + n, from,
      skip: from ? undefined : `مفيش مثال رسمي بيستخدمه: في ${n} /?.` });
  }
}

// ---- syntax: redirection, variables, batch grammar (each with the official text it comes from)
const RED = 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)';
const SYN = [
  // [id, name, group, regex, source url, skip?]
  ['>', 'توجيه الخرج لملف (>)', 'التوجيه (redirection)', '(?:^|\\s)>(?!>)\\s*\\S|^>$', RED], ['>>', 'الإضافة لآخر ملف (>>)', 'التوجيه (redirection)', '>>', RED], ['<', 'إدخال من ملف (<)', 'التوجيه (redirection)', '(?:^|\\s)<\\s*\\S|^<$', RED],
  ['|', 'الـ pipe (|)', 'التوجيه (redirection)', '\\|(?!\\|)', RED], ['2>', 'توجيه الأخطاء (2>)', 'التوجيه (redirection)', '2>(?!&)', RED], ['2>&1', 'الأخطاء مع الخرج (2>&1)', 'التوجيه (redirection)', '2>&1', RED],
  ['nul', 'الجهاز nul (>nul و 2>nul)', 'التوجيه (redirection)', '>\\s*nul\\b|\\bnul\\b', RED], ['<&', 'تكرار handle للإدخال (<&)', 'التوجيه (redirection)', '<&', RED, 'نادر جدًا: 2>&1 بيغطي الفكرة.'],
  ['con', 'أسامي الأجهزة المحجوزة (con و prn و aux و nul)', 'التوجيه (redirection)', '\\bcon\\b.*\\bprn\\b|أسامي محجوزة|reserved', U + 'dir'],
  ['&', 'أمرين ورا بعض (&)', 'ربط الأوامر', '(?<![&>2])&(?![&1])', U + 'cmd'], ['&&', 'لو نجح (&&)', 'ربط الأوامر', '&&', U + 'cmd'], ['||', 'لو فشل (||)', 'ربط الأوامر', '\\|\\|', U + 'cmd'], ['( )', 'بلوك أوامر بالأقواس', 'ربط الأوامر', '\\(\\s*\\)|بلوك|block', U + 'cmd'],
  ['^', 'الهروب بـ ^ وكسر السطر', 'ربط الأوامر', '\\^', U + 'cmd'], ['quotes', 'علامات التنصيص والمسافات في المسارات', 'ربط الأوامر', 'علامات التنصيص|تنصيص|quotes', U + 'cmd'],
  ['*', 'wildcard * و ?', 'الـ wildcards', '\\*\\.|wildcard|\\*', U + 'dir'], ['8.3', 'الأسامي القصيرة 8.3 (dir /x)', 'الـ wildcards', '8\\.3|8dot3|short name|PROGRA~1', U + 'dir'],
  ['%var%', 'قراية متغير %NAME%', 'المتغيرات', '%[A-Za-z_]+%', U + 'set_1'], ['%var:~', 'جزء من متغير %VAR:~start,len%', 'المتغيرات', '%[\\w]*:~', U + 'set_1'], ['%var:a=b%', 'استبدال جوه متغير %VAR:old=new%', 'المتغيرات', '%[\\w]*:[^~%]*=[^%]*%', U + 'set_1'],
  ['!var!', 'delayed expansion (!VAR!)', 'المتغيرات', '![A-Za-z_]+!|delayed expansion|enabledelayedexpansion', U + 'set_1'], ['%CD%', '%CD%', 'المتغيرات الديناميكية', '%CD%', U + 'set_1'], ['%DATE%', '%DATE%', 'المتغيرات الديناميكية', '%DATE%', U + 'set_1'],
  ['%TIME%', '%TIME%', 'المتغيرات الديناميكية', '%TIME%', U + 'set_1'], ['%RANDOM%', '%RANDOM%', 'المتغيرات الديناميكية', '%RANDOM%', U + 'set_1'], ['%ERRORLEVEL%', '%ERRORLEVEL%', 'المتغيرات الديناميكية', '%ERRORLEVEL%|errorlevel', U + 'set_1'],
  ['%CMDCMDLINE%', '%CMDCMDLINE%', 'المتغيرات الديناميكية', '%CMDCMDLINE%', U + 'set_1', 'نادر: بيعرف السكربت اتشغّل بدبل كليك ولا من نافذة.'], ['%CMDEXTVERSION%', '%CMDEXTVERSION%', 'المتغيرات الديناميكية', '%CMDEXTVERSION%', U + 'set_1', 'نادر: Command Extensions شغالة افتراضيًا من ويندوز 2000.'],
  ['%HIGHESTNUMANODENUMBER%', '%HIGHESTNUMANODENUMBER%', 'المتغيرات الديناميكية', 'HIGHESTNUMANODENUMBER', U + 'set_1', 'سيرفرات فيها كذا معالج NUMA.'],
  ['%USERPROFILE%', '%USERPROFILE%', 'متغيرات النظام', '%USERPROFILE%', U + 'set_1'], ['%TEMP%', '%TEMP%', 'متغيرات النظام', '%TEMP%|%TMP%', U + 'set_1'], ['%PATH%', '%PATH% و PATHEXT', 'متغيرات النظام', '%PATH%|PATHEXT', U + 'path'],
  ['%APPDATA%', '%APPDATA% و %LOCALAPPDATA%', 'متغيرات النظام', '%APPDATA%|%LOCALAPPDATA%', U + 'set_1'], ['%ProgramFiles%', '%ProgramFiles%', 'متغيرات النظام', '%ProgramFiles', U + 'set_1'], ['%SystemRoot%', '%SystemRoot% و %windir%', 'متغيرات النظام', '%SystemRoot%|%windir%', U + 'set_1'],
  ['%COMPUTERNAME%', '%COMPUTERNAME% و %USERNAME%', 'متغيرات النظام', '%COMPUTERNAME%|%USERNAME%', U + 'set_1'], ['%COMSPEC%', '%COMSPEC%', 'متغيرات النظام', '%COMSPEC%', U + 'cmd'], ['%OS%', '%OS% و %PROCESSOR_ARCHITECTURE%', 'متغيرات النظام', '%PROCESSOR_ARCHITECTURE%|%OS%', U + 'set_1'],
  ['set /a ops', 'حساب set /a: + - * / % والأقواس', 'set', 'set /a', U + 'set_1'], ['set /a bits', 'set /a: << >> & | ^ ~ !', 'set', '<<|>>=|bitwise', U + 'set_1', 'عمليات البتات نادرة في batch.'], ['set /a hex', 'set /a: 0x و 0 (octal)', 'set', '0x[0-9a-f]|octal|08', U + 'set_1'],
  ['set "x=y"', 'set "NAME=value" بالتنصيص', 'set', 'set "', U + 'set_1'], ['set prefix', 'set PREFIX (يعرض المتغيرات اللي بتبدأ بكذا)', 'set', '^set [A-Za-z]+$|set (?:P|USER)\\b', U + 'set_1'],
  ['%0', '%0 و %1..%9', 'الـ parameters', '%[0-9]', U + 'call'], ['%*', '%* (كل الـ parameters)', 'الـ parameters', '%\\*', U + 'call'], ['%~1', '%~1 (من غير تنصيص)', 'الـ parameters', '%~1|%~[0-9]', U + 'call'],
  ['%~f', '%~f (المسار الكامل)', 'modifiers (%~)', '%~f|%~[a-z]*f[a-z]*[0-9IiA-Z]', U + 'call'], ['%~d', '%~d (الدرايف)', 'modifiers (%~)', '%~d', U + 'call'], ['%~p', '%~p (المسار)', 'modifiers (%~)', '%~[a-z]*p', U + 'call'], ['%~n', '%~n (الاسم)', 'modifiers (%~)', '%~[a-z]*n', U + 'call'],
  ['%~x', '%~x (الامتداد)', 'modifiers (%~)', '%~[a-z]*x', U + 'call'], ['%~s', '%~s (الاسم القصير)', 'modifiers (%~)', '%~[a-z]*s', U + 'call', 'الأسامي القصيرة 8.3: نادر.'], ['%~a', '%~a (الـ attributes)', 'modifiers (%~)', '%~[a-z]*a', U + 'call'],
  ['%~t', '%~t (التاريخ والوقت)', 'modifiers (%~)', '%~[a-z]*t', U + 'call'], ['%~z', '%~z (الحجم)', 'modifiers (%~)', '%~[a-z]*z', U + 'call'], ['%~$PATH:', '%~$PATH:1 (دوّر في PATH)', 'modifiers (%~)', '%~\\$PATH:|%~dp\\$PATH', U + 'call'],
  ['%~dp0', '%~dp0 (فولدر السكربت)', 'modifiers (%~)', '%~dp0', U + 'call'],
  ['for', 'for %%i in (set) do', 'for', '\\bfor %%?\\w in\\b|\\bfor\\b', U + 'for'], ['%%', '%%i في الملف و %i في النافذة', 'for', '%%[a-z]', U + 'for'], ['for /d', 'for /d (فولدرات)', 'for', 'for /d', U + 'for'], ['for /r', 'for /r (بالفرعي)', 'for', 'for /r', U + 'for'],
  ['for /l', 'for /l (عدّاد)', 'for', 'for /l', U + 'for'], ['for /f', 'for /f (سطور ملف أو ناتج أمر)', 'for', 'for /f', U + 'for'], ['tokens=', 'for /f "tokens="', 'for', 'tokens=', U + 'for'], ['delims=', 'for /f "delims="', 'for', 'delims=', U + 'for'],
  ['skip=', 'for /f "skip="', 'for', 'skip=', U + 'for'], ['eol=', 'for /f "eol="', 'for', 'eol=', U + 'for'], ['usebackq', 'for /f "usebackq"', 'for', 'usebackq', U + 'for'],
  ['if', 'if', 'if', '\\bif\\b', U + 'if'], ['if not', 'if not', 'if', 'if not', U + 'if'], ['if errorlevel', 'if errorlevel N', 'if', 'if (?:not )?errorlevel', U + 'if'], ['if exist', 'if exist', 'if', 'if (?:not )?exist', U + 'if'],
  ['if defined', 'if defined', 'if', 'if (?:not )?defined', U + 'if'], ['if /i', 'if /i (من غير حالة الحروف)', 'if', 'if /i', U + 'if'], ['==', 'المقارنة ==', 'if', '==', U + 'if'],
  ['EQU', 'EQU NEQ LSS LEQ GTR GEQ', 'if', '\\b(?:EQU|NEQ|LSS|LEQ|GTR|GEQ)\\b', U + 'if'], ['else', 'else', 'if', '\\belse\\b', U + 'if'], ['if cmdextversion', 'if cmdextversion', 'if', 'cmdextversion', U + 'if', 'Command Extensions شغالة افتراضيًا.'],
  ['call :label', 'call :label (دالة جوه الملف)', 'call و goto', 'call :', U + 'call'], ['call file', 'call file.bat (وترجع)', 'call و goto', 'call [\\w"%]', U + 'call'], ['goto :eof', 'goto :eof', 'call و goto', 'goto :eof', U + 'goto'],
  [':label', ':label', 'call و goto', '(?:^|\\s):[a-z]\\w*', U + 'goto'], ['exit /b', 'exit /b N (كود الخروج)', 'call و goto', 'exit /b', U + 'exit'], ['::', ':: كتعليق', 'call و goto', '::', U + 'rem'],
  ['setlocal enabledelayedexpansion', 'setlocal enabledelayedexpansion', 'setlocal', 'enabledelayedexpansion', U + 'setlocal'], ['setlocal enableextensions', 'setlocal enableextensions', 'setlocal', 'enableextensions', U + 'setlocal', 'شغالة افتراضيًا.'],
  ['@echo off', '@echo off و @', 'echo', '@echo off', U + 'echo'], ['echo.', 'echo. (سطر فاضي)', 'echo', 'echo\\.|echo\\(', U + 'echo'],
  ['cmd /c', 'cmd /c', 'cmd', 'cmd(?:\\.exe)? /c', U + 'cmd'], ['cmd /k', 'cmd /k', 'cmd', 'cmd(?:\\.exe)? /k', U + 'cmd'], ['cmd /v', 'cmd /v:on', 'cmd', 'cmd(?:\\.exe)? /v', U + 'cmd'], ['cmd /d', 'cmd /d (من غير AutoRun)', 'cmd', 'cmd(?:\\.exe)? /d|AutoRun', U + 'cmd'],
  ['cmd /u', 'cmd /u (خرج Unicode)', 'cmd', 'cmd(?:\\.exe)? /u', U + 'cmd'], ['F7', 'تاريخ الأوامر (F7 و F8 و ↑) و doskey /history', 'لوحة المفاتيح', '\\bF7\\b|doskey /history', U + 'doskey'], ['Tab', 'إكمال الأسامي بـ Tab', 'لوحة المفاتيح', '\\bTab\\b', U + 'windows-commands'],
  ['Ctrl+C', 'Ctrl+C يوقف الأمر و Terminate batch job', 'لوحة المفاتيح', 'Ctrl\\+C|Terminate batch job', U + 'windows-commands'], ['.bat .cmd', '.bat و .cmd', 'ملفات batch', '\\.cmd\\b', U + 'cmd'],
  ['exit codes', 'كود الخروج (exit code) ورسايل النظام', 'ملفات batch', 'exit code|كود الخروج', U + 'windows-commands'], ['syntax key', 'قراية سطر الاستخدام ([ ] و { } و |)', 'ملفات batch', 'سطر الاستخدام|syntax', U + 'command-line-syntax-key'],
];
for (const [id, name, group, re, url, skip] of SYN) add({ id: 'syn:' + id, kind: 'cmd-syntax', name, group, re, ref: url.startsWith(U) ? 'Microsoft Learn' : 'Microsoft Learn (redirection)', url, skip });

// ---- keep manual decisions from the existing file
if (fs.existsSync(OUT)) {
  const old = new Map(JSON.parse(rd(OUT)).items.map(i => [i.id, i]));
  for (const it of items) { const o = old.get(it.id); if (!o) continue; for (const k of ['at', 'note']) if (o[k]) it[k] = o[k]; if (o.manual) { it.manual = true; if (o.skip) it.skip = o.skip; else delete it.skip; } }
}
const doc = {
  tab: 'cmd', course: 'CMD (Command Prompt)', built: new Date().toISOString().slice(0, 10),
  refs: [
    { name: 'Microsoft Learn: Windows commands', url: U + 'windows-commands', used: 'TOC.yml: كل الأوامر والأوامر الفرعية؛ وكل صفحة: جدول الـ Parameters وقسم Examples (من ريبو MicrosoftDocs/windowsserverdocs)' },
    { name: 'cmd.exe على ويندوز 11: help و <cmd> /?', url: U + 'help', used: 'قايمة الأوامر اللي cmd بيعتبرها بتاعته، وأمثلة /? (for و set و if و call و schtasks و findstr…)، و net help لأوامر net' },
    { name: 'Using command redirection operators', url: RED, used: 'رموز التوجيه' },
  ],
  fields: 'id, kind, name, group, ref, url | cmd و flag: الأمر بتاع الـ switch | re: regex الصيغة | from: سبب دخوله المنهج | skip: مستبعد وليه | at: «cmd الدرس» أو «cmd › عنوان القسم» (يدوي) | note: ناقص فيه إيه | manual: قرار يدوي',
  items,
};
fs.writeFileSync(OUT, '{\n' + Object.entries(doc).filter(([k]) => k !== 'items').map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v, null, k === 'refs' ? 1 : 0)}`).join(',\n') + ',\n "items": [\n' + items.map(i => '  ' + JSON.stringify(i)).join(',\n') + '\n ]\n}\n');
const by = {};
for (const i of items) { const k = i.kind + (i.skip ? ' (مستبعد)' : ''); by[k] = (by[k] || 0) + 1; }
console.log(items.length, 'بند ←', path.relative(process.cwd(), OUT)); console.log(by);
