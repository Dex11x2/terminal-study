// بيبني syllabus/ps.json (منهج كورس PowerShell) من المراجع الرسمية، مش من الذاكرة (ROADMAP القاعدة ١).
//   node tools/syllabus-gen/ps.js <ref-dir>
// <ref-dir> فولدر (في الـ scratchpad) فيه:
//   psd/        ملفات ريبو MicrosoftDocs/PowerShell-Docs اللي محتاجينها بس (ده مصدر صفحات Microsoft Learn نفسها):
//               reference/7.7/<Module>/*.md (صفحة كل cmdlet: SYNTAX و EXAMPLES و PARAMETERS)، و reference/7.7/Microsoft.PowerShell.Core/About/*.md
//               (كل about_*)، و reference/docs-conceptual/learn/ps101/*.md (PowerShell 101). الـ clone العادي بيقف ورا VPN أحيانًا، فالطريقة اللي اشتغلت:
//                 gh api "repos/MicrosoftDocs/PowerShell-Docs/git/trees/main?recursive=1" > tree.json
//                 وبعدين curl لكل ملف من https://raw.githubusercontent.com/MicrosoftDocs/PowerShell-Docs/main/<path> (xargs -P 12).
//   help/       ناتج الجهاز (ويندوز 11، PowerShell 7.7 و 5.1)، من PowerShell:
//               pwsh -NoProfile -c "Get-Command -CommandType Cmdlet,Function | ? Source | select Name,Source,CommandType | ConvertTo-Json -Compress" > help/cmds7.json
//               ونفس السطر بـ powershell (5.1) > help/cmds5.json: منهم مصدر كل أمر من موديولات ويندوز (NetTCPIP و ScheduledTasks…) ولينكه.
//
// مين يدخل المنهج؟
//   الـ cmdlets: اللي في قايمة SCOPE (مقسومة على أقسام الكورس). كل cmdlet تاني في موديولات المرجع مكتوب قصاده ليه مستبعد.
//   وأوامر موديولات ويندوز اللي الكورس بيعلّمها (WIN): من Get-Command على الجهاز، بلينك صفحتها على Microsoft Learn.
//   الـ parameters: للـ cmdlets الأساسية بس (PARAMS)، من قسم PARAMETERS في صفحتها. الداخل اللي أمثلة الصفحة الرسمية بتستخدمه، أو في EXTRA
//   (أساسي في الشغل اليومي). الباقي مستبعد: «مفيش مثال رسمي بيستخدمه: في Get-Help <cmdlet> -Full».
//   about_*: اللي في ABOUT (ومعاه regex بيعرف إن الدرس بيشرحه)، والباقي مستبعد بسبب.
//   المتغيرات التلقائية ومتغيرات الـ preference: من عناوين about_Automatic_Variables و about_Preference_Variables.
//   العوامل (operators): من عناوين about_Operators و about_Comparison_Operators و about_Assignment_Operators و about_Logical_Operators
//   و about_Type_Operators و about_Redirection و about_Split و about_Join.
// القرارات اليدوية (at و skip و note و manual) اللي في الملف الموجود بتفضل زي ما هي لما تعيد البناء.
const fs = require('fs'), path = require('path');
const ref = process.argv[2];
if (!ref) { console.error('اكتب فولدر المراجع: node tools/syllabus-gen/ps.js <ref-dir>'); process.exit(1); }
const SYL = path.join(__dirname, '..', '..', 'syllabus'), OUT = path.join(SYL, 'ps.json');
const R77 = path.join(ref, 'psd', 'reference', '7.7'), ABOUT = path.join(R77, 'Microsoft.PowerShell.Core', 'About');
const rd = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '');
const L = 'https://learn.microsoft.com/en-us/powershell/module/';
const AB = L + 'microsoft.powershell.core/about/';
const items = [], ids = new Set();
const add = it => { for (const k of Object.keys(it)) if (it[k] === undefined) delete it[k]; if (ids.has(it.id)) return; ids.add(it.id); items.push(it); };

// ---- the course's scope: every cmdlet in it, by unit theme
const SCOPE = {
  'الأساسيات والمساعدة': ['Get-Help', 'Get-Command', 'Get-Member', 'Update-Help', 'Get-Alias', 'Set-Alias', 'New-Alias', 'Remove-Alias', 'Get-Verb', 'Get-History', 'Invoke-History', 'Clear-History', 'Clear-Host', 'Get-Host'],
  'التنقل والـ providers': ['Set-Location', 'Get-Location', 'Push-Location', 'Pop-Location', 'Get-PSDrive', 'New-PSDrive', 'Remove-PSDrive', 'Get-PSProvider', 'Resolve-Path', 'Convert-Path', 'Join-Path', 'Split-Path', 'Test-Path'],
  'ملفات وفولدرات': ['Get-ChildItem', 'Get-Item', 'New-Item', 'Copy-Item', 'Move-Item', 'Rename-Item', 'Remove-Item', 'Set-Item', 'Invoke-Item', 'Get-Content', 'Set-Content', 'Add-Content', 'Clear-Content', 'Out-File', 'Clear-RecycleBin', 'New-TemporaryFile', 'Get-FileHash', 'Unblock-File', 'Compress-Archive', 'Expand-Archive'],
  'الـ registry والـ properties': ['Get-ItemProperty', 'Get-ItemPropertyValue', 'Set-ItemProperty', 'New-ItemProperty', 'Remove-ItemProperty'],
  'الـ pipeline والـ objects': ['Where-Object', 'Select-Object', 'Sort-Object', 'Measure-Object', 'ForEach-Object', 'Group-Object', 'Compare-Object', 'Tee-Object', 'Get-Unique', 'Add-Member', 'New-Object', 'Out-Host', 'Out-Null', 'Out-String', 'Out-GridView', 'Format-Table', 'Format-List', 'Format-Wide', 'Join-String'],
  'البيانات والملفات المنظّمة': ['Select-String', 'ConvertFrom-Json', 'ConvertTo-Json', 'Test-Json', 'Import-Csv', 'Export-Csv', 'ConvertFrom-Csv', 'ConvertTo-Csv', 'ConvertTo-Html', 'Select-Xml', 'Import-Clixml', 'Export-Clixml', 'ConvertFrom-StringData', 'Import-PowerShellDataFile', 'Format-Hex'],
  'المتغيرات': ['Get-Variable', 'Set-Variable', 'New-Variable', 'Remove-Variable', 'Clear-Variable'],
  'الخرج والـ streams': ['Write-Host', 'Write-Output', 'Write-Error', 'Write-Warning', 'Write-Verbose', 'Write-Debug', 'Write-Information', 'Write-Progress', 'Read-Host', 'Get-Error', 'Start-Transcript', 'Stop-Transcript'],
  'السكربتات والدوال والموديولات': ['Set-StrictMode', 'Get-Module', 'Import-Module', 'Remove-Module', 'New-ModuleManifest', 'Test-ModuleManifest', 'Export-ModuleMember', 'Register-ArgumentCompleter', 'Set-PSDebug', 'Set-PSBreakpoint', 'Get-PSBreakpoint', 'Remove-PSBreakpoint', 'Get-PSCallStack', 'Invoke-Expression', 'Add-Type'],
  'العمليات والخدمات': ['Get-Process', 'Stop-Process', 'Start-Process', 'Wait-Process', 'Get-Service', 'Start-Service', 'Stop-Service', 'Restart-Service', 'Set-Service'],
  'الجهاز والوقت': ['Get-Date', 'New-TimeSpan', 'Get-TimeZone', 'Get-Uptime', 'Get-ComputerInfo', 'Get-HotFix', 'Restart-Computer', 'Stop-Computer', 'Get-Clipboard', 'Set-Clipboard', 'Start-Sleep', 'Measure-Command', 'Get-Random', 'Get-SecureRandom', 'New-Guid', 'Get-Culture', 'Get-CimInstance', 'Get-CimClass', 'Invoke-CimMethod', 'Get-Counter', 'Get-WinEvent'],
  'الشبكة والويب': ['Invoke-RestMethod', 'Invoke-WebRequest', 'Test-Connection'],
  'الـ jobs والأحداث': ['Start-Job', 'Get-Job', 'Receive-Job', 'Wait-Job', 'Stop-Job', 'Remove-Job', 'Start-ThreadJob', 'Register-ObjectEvent', 'Register-EngineEvent', 'Unregister-Event', 'Get-Event', 'Wait-Event', 'Remove-Event', 'Get-EventSubscriber'],
  'الـ remoting (الأساس)': ['Enter-PSSession', 'Exit-PSSession', 'Invoke-Command', 'New-PSSession', 'Get-PSSession', 'Remove-PSSession', 'Enable-PSRemoting', 'Test-WSMan'],
  'الأمان': ['Get-ExecutionPolicy', 'Set-ExecutionPolicy', 'Get-Credential', 'ConvertTo-SecureString', 'ConvertFrom-SecureString', 'Get-Acl', 'Set-Acl', 'Get-AuthenticodeSignature', 'Set-AuthenticodeSignature'],
  'شكل الترمنال (PSReadLine)': ['Set-PSReadLineOption', 'Get-PSReadLineOption', 'Set-PSReadLineKeyHandler', 'Get-PSReadLineKeyHandler'],
};
// cmdlets من موديولات ويندوز (مش في ريبو PowerShell-Docs): الكورس بيعلّمها، ولينكها من مصدرها على الجهاز
const WIN = {
  'الشبكة (موديولات ويندوز)': ['Get-NetIPAddress', 'Get-NetIPConfiguration', 'Get-NetAdapter', 'Get-NetTCPConnection', 'Get-NetUDPEndpoint', 'Test-NetConnection', 'Resolve-DnsName', 'Get-DnsClientServerAddress', 'Set-DnsClientServerAddress', 'Clear-DnsClientCache', 'Get-DnsClientCache', 'New-NetIPAddress', 'Remove-NetIPAddress', 'Get-NetRoute', 'Get-NetNeighbor', 'Get-NetFirewallRule', 'New-NetFirewallRule', 'Remove-NetFirewallRule', 'Get-NetConnectionProfile', 'Set-NetConnectionProfile', 'Get-SmbShare', 'New-SmbShare'],
  'الجدولة (موديولات ويندوز)': ['Get-ScheduledTask', 'Register-ScheduledTask', 'Unregister-ScheduledTask', 'New-ScheduledTaskAction', 'New-ScheduledTaskTrigger', 'Start-ScheduledTask', 'Get-ScheduledTaskInfo'],
  'الديسكات والأمان (موديولات ويندوز)': ['Get-PhysicalDisk', 'Get-Disk', 'Get-Volume', 'Get-Partition', 'Get-MpComputerStatus', 'Start-MpScan', 'Get-BitLockerVolume', 'Get-PnpDevice', 'Start-BitsTransfer'],
  'اليوزرز (موديولات ويندوز)': ['Get-LocalUser', 'New-LocalUser', 'Set-LocalUser', 'Remove-LocalUser', 'Get-LocalGroup', 'Get-LocalGroupMember', 'Add-LocalGroupMember'],
  'الموديولات من الـ Gallery': ['Find-Module', 'Install-Module', 'Update-Module', 'Get-InstalledModule', 'Uninstall-Module', 'Install-PSResource', 'Find-PSResource'],
  'Windows PowerShell 5.1 بس': ['Checkpoint-Computer', 'Get-ComputerRestorePoint', 'Get-WmiObject'],
};
const IN = new Map(); for (const [g, l] of Object.entries(SCOPE)) for (const c of l) IN.set(c.toLowerCase(), g);
// مستبعد: السبب بالاسم، والباقي بالقواعد اللي تحت
const SKIP_CMD = {
  'Add-History': 'بيضيف أوامر للتاريخ من ملف: نادر، و Get-History و PSReadLine بيغطّوا الفكرة.', 'Save-Help': 'بيحفظ ملفات المساعدة لجهاز من غير نت: Update-Help بيغطي الفكرة.',
  'Show-Command': 'شباك رسومي لكتابة الأمر، ويندوز بس: Get-Help و Tab بيغطّوه.', 'Out-Default': 'بيشتغل لوحده في آخر كل pipeline: بيتشرح كفكرة جوه درس الخرج.',
  'Out-Printer': 'طباعة على طابعة: نادر.', 'Format-Custom': 'عرض نادر الاستخدام: Format-Table و Format-List بيغطّوا الشغل.', 'ConvertTo-Xml': 'نادر: [xml] و Export-Clixml بيغطّوا الشغل.',
  'ConvertFrom-Markdown': 'تحويل Markdown: نادر في سكربتات الإدارة.', 'Show-Markdown': 'عرض Markdown في الترمنال: نادر.', 'Get-MarkdownOption': 'ألوان Show-Markdown: نادر.', 'Set-MarkdownOption': 'ألوان Show-Markdown: نادر.',
  'ConvertFrom-SddlString': 'فك صيغة SDDL للصلاحيات: Get-Acl بيغطي الشغل اليومي.', 'Clear-Item': 'بيمسح قيمة عنصر في provider: نادر (Clear-Content للملفات).',
  'Clear-ItemProperty': 'نادر: Set-ItemProperty و Remove-ItemProperty بيغطّوه.', 'Copy-ItemProperty': 'نادر في الـ registry.', 'Move-ItemProperty': 'نادر في الـ registry.', 'Rename-ItemProperty': 'نادر في الـ registry.',
  'New-TemporaryDirectory': 'جديد في 7.6 ومش في 5.1: New-Item في $env:TEMP بيغطيه.', 'Debug-Process': 'بيربط debugger بعملية: للمطوّرين.', 'Suspend-Service': 'إيقاف مؤقت لخدمة بتدعمه: نادر.', 'Resume-Service': 'مع Suspend-Service.',
  'New-Service': 'بيسجّل خدمة جديدة في النظام: محتاج Admin، ومش شغل دارس.', 'Remove-Service': 'بيمسح خدمة من النظام: محتاج Admin وخطر.', 'Rename-Computer': 'بيغيّر اسم الجهاز ومحتاج restart: مرة في العمر.',
  'Set-Date': 'بيغيّر ساعة الجهاز: محتاج Admin، والساعة بتتظبط لوحدها.', 'Set-TimeZone': 'بيغيّر المنطقة الزمنية للجهاز كله: محتاج Admin.', 'Get-UICulture': 'لغة الواجهة: Get-Culture بيغطي الفكرة.',
  'Send-MailMessage': 'مهجور: صفحته بتقول إنه مش آمن ومفيش بديل جوه PowerShell.', 'Debug-Job': 'debugging لـ job شغال: للمتقدمين.', 'New-Event': 'بيعمل event بإيدك: نادر (Register-EngineEvent بيغطي الفكرة).',
  'Get-PfxCertificate': 'قراية شهادة من ملف pfx: شغل شهادات متخصص.', 'Get-CmsMessage': 'تشفير CMS: متخصص.', 'Protect-CmsMessage': 'تشفير CMS: متخصص.', 'Unprotect-CmsMessage': 'تشفير CMS: متخصص.',
  'New-FileCatalog': 'كتالوج hashes لموديول: متخصص.', 'Test-FileCatalog': 'كتالوج hashes لموديول: متخصص.', 'New-Module': 'موديول ديناميكي في الذاكرة: نادر، والموديول الحقيقي ملف .psm1.',
  'Wait-Debugger': 'debugging متقدم.', 'Trace-Command': 'بيتتبع جوه المحرك (parameter binding): للمتقدمين جدًا.', 'Get-TraceSource': 'مع Trace-Command.', 'Set-TraceSource': 'مع Trace-Command.',
  'Update-List': 'بيعدّل property فيها list: نادر.', 'Import-LocalizedData': 'ترجمة السكربت للغات: متخصص (about_Script_Internationalization).', 'Get-FormatData': 'ملفات format.ps1xml: متقدم.', 'Export-FormatData': 'ملفات format.ps1xml: متقدم.',
  'Update-FormatData': 'ملفات format.ps1xml: متقدم.', 'Get-TypeData': 'ملفات types.ps1xml: متقدم.', 'Update-TypeData': 'ملفات types.ps1xml: متقدم.', 'Remove-TypeData': 'ملفات types.ps1xml: متقدم.',
  'Export-Alias': 'بيحفظ الـ aliases في ملف: الـ profile أبسط.', 'Import-Alias': 'مع Export-Alias.', 'ConvertFrom-CliXml': 'جديد في 7.5 ومش في 5.1: Import-Clixml بيغطي الشغل.', 'ConvertTo-CliXml': 'جديد في 7.5 ومش في 5.1: Export-Clixml بيغطي الشغل.',
  'Get-Runspace': 'runspaces: متقدم.', 'Debug-Runspace': 'runspaces: متقدم.', 'Enable-RunspaceDebug': 'runspaces: متقدم.', 'Disable-RunspaceDebug': 'runspaces: متقدم.', 'Get-RunspaceDebug': 'runspaces: متقدم.',
  'Enable-PSBreakpoint': 'Set-PSBreakpoint و Remove-PSBreakpoint بيغطّوا الشغل.', 'Disable-PSBreakpoint': 'Set-PSBreakpoint و Remove-PSBreakpoint بيغطّوا الشغل.',
  'Get-ExperimentalFeature': 'خصائص تجريبية في المحرك: مش لدارس.', 'Enable-ExperimentalFeature': 'خصائص تجريبية في المحرك: مش لدارس.', 'Disable-ExperimentalFeature': 'خصائص تجريبية في المحرك: مش لدارس.',
  'Get-PSSubsystem': 'subsystems جوه المحرك (predictors): متقدم.', 'TabExpansion2': 'الدالة اللي ورا Tab: بتتشرح كفكرة في درس Tab.', 'Switch-Process': 'لينكس والماك بس (exec).',
  'Enter-PSHostProcess': 'debugging لعملية PowerShell تانية: متقدم.', 'Exit-PSHostProcess': 'مع Enter-PSHostProcess.', 'Get-PSHostProcessInfo': 'مع Enter-PSHostProcess.',
  'Disable-PSRemoting': 'عكس Enable-PSRemoting: محتاج Admin، وبيتذكر جوه درس الـ remoting.', 'Connect-PSSession': 'جلسات مفصولة (about_Remote_Disconnected_Sessions): متقدم.', 'Disconnect-PSSession': 'جلسات مفصولة: متقدم.', 'Receive-PSSession': 'جلسات مفصولة: متقدم.',
  'Import-PSSession': 'implicit remoting: متقدم.', 'Export-PSSession': 'implicit remoting: متقدم.', 'New-PSSessionOption': 'إعدادات متقدمة للجلسة (proxy و timeouts).', 'New-PSTransportOption': 'إعدادات سيرفر الـ remoting.', 'Get-PSSessionCapability': 'JEA: سيرفرات.',
  'New-PSRoleCapabilityFile': 'JEA: سيرفرات.',
  'PSConsoleHostReadLine': 'الدالة اللي PSReadLine بيستبدل بيها القراية: داخلي.', 'Remove-PSReadLineKeyHandler': 'عكس Set-PSReadLineKeyHandler: بيتذكر جواه.',
  'Get-CimAssociatedInstance': 'علاقات بين classes الـ CIM: متقدم.', 'Get-CimSession': 'جلسات CIM لجهاز تاني: الـ remoting بيغطي الفكرة.', 'New-CimSession': 'جلسات CIM لجهاز تاني.', 'New-CimSessionOption': 'جلسات CIM لجهاز تاني.', 'Remove-CimSession': 'جلسات CIM لجهاز تاني.',
  'New-CimInstance': 'بيعمل object في WMI: بيغيّر النظام ونادر.', 'Remove-CimInstance': 'بيمسح object من WMI: خطر ونادر.', 'Set-CimInstance': 'بيعدّل object في WMI: بيغيّر النظام ونادر.', 'Register-CimIndicationEvent': 'أحداث WMI: متقدم.',
  'New-WinEvent': 'بيكتب event في اللوج من provider مسجّل: للمطوّرين.',
};
const SKIP_RE = [
  [/PSSessionConfiguration/, 'إعداد سيرفر الـ remoting (endpoints و JEA): أدمن سيرفرات.'],
  [/-WSMan|WSMan-|CredSSP/, 'إعدادات WSMan نفسها: أدمن سيرفرات، و Test-WSMan بيكفي للدارس.'],
  [/Trace$|-PSTrace|-WSManTrace|CombinedTrace|LogProperties/, 'PSDiagnostics: تتبع ETW للمحرك، للمتخصصين.'],
];
const fmMods = fs.readdirSync(R77).filter(d => fs.statSync(path.join(R77, d)).isDirectory());
const pageOf = {}, modOf = {};
for (const m of fmMods) for (const f of fs.readdirSync(path.join(R77, m))) {
  if (!f.endsWith('.md') || f === m + '.md' || f === 'About.md') continue;
  const n = f.replace(/\.md$/, ''); pageOf[n.toLowerCase()] = rd(path.join(R77, m, f)); modOf[n.toLowerCase()] = { n, m };
}
const url = (n, m) => L + m.toLowerCase() + '/' + n.toLowerCase();
for (const { n, m } of Object.values(modOf)) {
  const inn = IN.has(n.toLowerCase());
  const skip = inn ? undefined : SKIP_CMD[n] || (SKIP_RE.find(([re]) => re.test(n)) || [])[1] || 'متخصص أو نادر: في Get-Help ' + n + '.';
  add({ id: 'cmdlet:' + n, kind: 'ps-cmdlet', name: n, group: IN.get(n.toLowerCase()) || 'برّه الكورس', module: m, ref: 'Microsoft Learn', url: url(n, m), skip });
}
for (const n of IN.keys()) if (!ids.has('cmdlet:' + (modOf[n] || {}).n)) console.error('في SCOPE ومش في المرجع:', n);
// Windows modules: the module name from Get-Command on this machine
const cm = f => fs.existsSync(path.join(ref, 'help', f)) ? JSON.parse(rd(path.join(ref, 'help', f))) : [];
const src7 = new Map(cm('cmds7.json').map(c => [c.Name.toLowerCase(), c.Source])), src5 = new Map(cm('cmds5.json').map(c => [c.Name.toLowerCase(), c.Source]));
const GALLERY = { 'Find-Module': 'powershellget', 'Install-Module': 'powershellget', 'Update-Module': 'powershellget', 'Get-InstalledModule': 'powershellget', 'Uninstall-Module': 'powershellget', 'Install-PSResource': 'microsoft.powershell.psresourceget', 'Find-PSResource': 'microsoft.powershell.psresourceget' };
for (const [g, list] of Object.entries(WIN)) for (const n of list) {
  const five = /5\.1/.test(g), mod = GALLERY[n] || (five ? src5.get(n.toLowerCase()) : src7.get(n.toLowerCase()) || src5.get(n.toLowerCase()));
  if (!mod) { console.error('مش لاقي موديول:', n); continue; }
  add({ id: 'cmdlet:' + n, kind: 'ps-cmdlet', name: n, group: g, module: mod, ref: 'Microsoft Learn', url: L + mod.toLowerCase() + '/' + n.toLowerCase() + (five ? '?view=powershell-5.1' : ''), from: five ? 'Windows PowerShell 5.1 بس (مش في 7)' : GALLERY[n] ? 'PowerShellGet / PSResourceGet' : 'Get-Command على ويندوز 11 (موديول ' + mod + ')' });
}

// ---- parameters of the core cmdlets
const PARAMS = ['Get-Help', 'Get-Command', 'Get-Member', 'Set-Location', 'Get-ChildItem', 'Get-Item', 'New-Item', 'Copy-Item', 'Move-Item', 'Rename-Item', 'Remove-Item', 'Test-Path', 'Join-Path', 'Split-Path', 'Resolve-Path',
  'Get-Content', 'Set-Content', 'Add-Content', 'Out-File', 'Select-String', 'Where-Object', 'Select-Object', 'Sort-Object', 'Measure-Object', 'ForEach-Object', 'Group-Object', 'Compare-Object', 'Format-Table', 'Tee-Object',
  'Import-Csv', 'Export-Csv', 'ConvertTo-Json', 'ConvertFrom-Json', 'Get-Process', 'Stop-Process', 'Start-Process', 'Get-Service', 'Invoke-RestMethod', 'Invoke-WebRequest', 'Test-Connection', 'Start-Job', 'Receive-Job',
  'Invoke-Command', 'Get-WinEvent', 'Get-CimInstance', 'Compress-Archive', 'Get-FileHash', 'Get-Date', 'Start-Transcript', 'Import-Module', 'Write-Host', 'Get-Random', 'Set-ExecutionPolicy', 'Get-Credential'];
const EXTRA = { // أساسي في الشغل اليومي ومفيش مثال رسمي بيستخدمه
  'Get-Help': ['Examples', 'Full', 'Online', 'Parameter', 'ShowWindow', 'Detailed'], 'Get-Command': ['Verb', 'Noun', 'Module', 'Syntax', 'Name', 'CommandType', 'All'], 'Get-Member': ['MemberType', 'Name', 'Force'],
  'Get-ChildItem': ['Recurse', 'Filter', 'Include', 'Exclude', 'File', 'Directory', 'Force', 'Depth', 'Name', 'LiteralPath', 'Hidden', 'Attributes'], 'Get-Item': ['Force', 'LiteralPath', 'Stream'],
  'New-Item': ['ItemType', 'Force', 'Value', 'Name', 'Path'], 'Copy-Item': ['Recurse', 'Force', 'Destination', 'Container', 'Filter', 'Exclude', 'LiteralPath', 'PassThru'], 'Move-Item': ['Destination', 'Force', 'LiteralPath', 'PassThru'],
  'Rename-Item': ['NewName', 'LiteralPath', 'PassThru'], 'Remove-Item': ['Recurse', 'Force', 'LiteralPath', 'Include', 'Exclude', 'WhatIf', 'Confirm'], 'Test-Path': ['PathType', 'IsValid', 'LiteralPath', 'NewerThan', 'OlderThan'],
  'Get-Content': ['Tail', 'TotalCount', 'Wait', 'Raw', 'Encoding', 'ReadCount', 'Delimiter'], 'Set-Content': ['Encoding', 'NoNewline', 'Value', 'Force'], 'Add-Content': ['Value', 'Encoding', 'NoNewline'], 'Out-File': ['Append', 'Encoding', 'NoClobber', 'Width', 'FilePath'],
  'Select-String': ['Pattern', 'Path', 'SimpleMatch', 'CaseSensitive', 'Context', 'NotMatch', 'AllMatches', 'List', 'Quiet', 'Raw', 'Encoding', 'Include'], 'Where-Object': ['FilterScript', 'Property', 'EQ', 'Like', 'Match', 'Value'],
  'Select-Object': ['Property', 'First', 'Last', 'Skip', 'Unique', 'ExpandProperty', 'ExcludeProperty', 'Index'], 'Sort-Object': ['Property', 'Descending', 'Unique', 'Top', 'Bottom', 'CaseSensitive', 'Stable'],
  'Measure-Object': ['Sum', 'Average', 'Maximum', 'Minimum', 'Property', 'Line', 'Word', 'Character', 'AllStats'], 'ForEach-Object': ['Process', 'Begin', 'End', 'MemberName', 'Parallel', 'ThrottleLimit'],
  'Group-Object': ['Property', 'NoElement', 'AsHashTable', 'AsString'], 'Compare-Object': ['ReferenceObject', 'DifferenceObject', 'Property', 'IncludeEqual', 'ExcludeDifferent', 'PassThru', 'SyncWindow'],
  'Format-Table': ['AutoSize', 'Property', 'Wrap', 'GroupBy', 'HideTableHeaders'], 'Import-Csv': ['Path', 'Delimiter', 'Header', 'Encoding'], 'Export-Csv': ['NoTypeInformation', 'Path', 'Append', 'Delimiter', 'Encoding', 'UseQuotes'],
  'ConvertTo-Json': ['Depth', 'Compress', 'AsArray'], 'ConvertFrom-Json': ['AsHashtable', 'Depth'], 'Get-Process': ['Name', 'Id', 'IncludeUserName', 'FileVersionInfo', 'Module'], 'Stop-Process': ['Name', 'Id', 'Force', 'PassThru', 'WhatIf'],
  'Start-Process': ['FilePath', 'ArgumentList', 'Wait', 'PassThru', 'Verb', 'WorkingDirectory', 'WindowStyle', 'NoNewWindow', 'RedirectStandardOutput', 'RedirectStandardError'], 'Get-Service': ['Name', 'DisplayName', 'DependentServices', 'RequiredServices'],
  'Invoke-RestMethod': ['Uri', 'Method', 'Body', 'Headers', 'ContentType', 'OutFile', 'ConnectionTimeoutSeconds', 'StatusCodeVariable', 'SkipHttpErrorCheck', 'MaximumRetryCount'], 'Invoke-WebRequest': ['Uri', 'OutFile', 'Method', 'Headers', 'UseBasicParsing', 'ConnectionTimeoutSeconds', 'SkipHttpErrorCheck'],
  'Test-Connection': ['TargetName', 'Count', 'Quiet', 'TcpPort', 'Traceroute'], 'Start-Job': ['ScriptBlock', 'ArgumentList', 'Name', 'FilePath'], 'Receive-Job': ['Keep', 'Wait', 'AutoRemoveJob'],
  'Invoke-Command': ['ComputerName', 'ScriptBlock', 'Session', 'ArgumentList', 'Credential', 'AsJob'], 'Get-WinEvent': ['LogName', 'MaxEvents', 'FilterHashtable', 'ListLog'], 'Get-CimInstance': ['ClassName', 'Filter', 'Property', 'Query'],
  'Compress-Archive': ['Path', 'DestinationPath', 'Update', 'Force', 'CompressionLevel'], 'Get-FileHash': ['Algorithm', 'Path'], 'Get-Date': ['Format', 'UFormat', 'AsUTC'], 'Start-Transcript': ['Path', 'Append', 'IncludeInvocationHeader'],
  'Import-Module': ['Name', 'Force', 'PassThru'], 'Write-Host': ['ForegroundColor', 'BackgroundColor', 'NoNewline', 'Separator'], 'Get-Random': ['Minimum', 'Maximum', 'Count', 'InputObject', 'SetSeed'],
  'Set-ExecutionPolicy': ['ExecutionPolicy', 'Scope'], 'Get-Credential': ['UserName', 'Message'], 'Set-Location': ['Path', 'LiteralPath', 'StackName'], 'Join-Path': ['Path', 'ChildPath', 'AdditionalChildPath', 'Resolve'],
  'Split-Path': ['Parent', 'Leaf', 'Extension', 'LeafBase', 'Qualifier'], 'Resolve-Path': ['Relative', 'RelativeBasePath'], 'Tee-Object': ['FilePath', 'Variable', 'Append'],
};
const COMMON = new Set(['WhatIf', 'Confirm']); // common params: each lesson that teaches them is about the cmdlet, they still count here when the cmdlet supports them
const section = (txt, h) => { const i = txt.search(new RegExp('^## ' + h + '\\s*$', 'm')); if (i < 0) return ''; const j = txt.slice(i + 3).search(/^## /m); return txt.slice(i, j < 0 ? txt.length : i + 3 + j); };
const aliasesOf = txt => { const m = txt.match(/^aliases:\n((?: {2}- .+\n)+)/m); return m ? m[1].split('\n').map(s => s.replace(/^ {2}- /, '').trim()).filter(Boolean) : []; };
for (const c of PARAMS) {
  const pg = pageOf[c.toLowerCase()]; if (!pg) { console.error('مفيش صفحة:', c); continue; }
  const params = [...section(pg, 'PARAMETERS').matchAll(/^### -(\w+)/gm)].map(m => m[1]);
  const names = [c, ...aliasesOf(pg)].map(s => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')).join('|');
  const ex = section(pg, 'EXAMPLES').replace(/```[^\n]*\n([\s\S]*?)```/g, (m, b) => '\n' + b + '\n');
  // the parameter after the cmdlet (or one of its aliases) in the same statement of an official example
  const used = p => new RegExp('(?:^|[\\s(|;{])(?:' + names + ')(?![\\w-])[^\\n|;]*?\\s-' + p + '(?![\\w-])', 'im').test(ex);
  for (const p of params) {
    const inEx = used(p), extra = (EXTRA[c] || []).includes(p);
    const from = inEx ? 'أمثلة صفحة الـ cmdlet' : extra ? 'أساسي' : undefined;
    add({ id: `param:${c} -${p}`, kind: 'ps-param', name: `${c} -${p}`, cmd: c, flag: '-' + p, group: c, ref: 'Microsoft Learn', url: url(c, modOf[c.toLowerCase()].m), from, skip: from ? undefined : `مفيش مثال رسمي بيستخدمه: في Get-Help ${c} -Parameter ${p}.` });
  }
  for (const p of EXTRA[c] || []) if (!params.includes(p) && !COMMON.has(p)) console.error('EXTRA مش parameter:', c, p);
  for (const p of (EXTRA[c] || []).filter(p => COMMON.has(p) && !params.includes(p))) add({ id: `param:${c} -${p}`, kind: 'ps-param', name: `${c} -${p}`, cmd: c, flag: '-' + p, group: c, ref: 'Microsoft Learn', url: AB + 'about_commonparameters', from: 'أساسي (risk mitigation parameter)' });
}

// ---- about_* topics: in the course with the regex that tells a lesson teaches it, or skipped with a reason
const ABOUT_IN = {
  about_Aliases: 'Get-Alias|\\balias(es)?\\b', about_Arithmetic_Operators: 'عوامل الحساب|arithmetic|\\$\\w+ ?[*/%] ?\\d', about_Arrays: '\\barrays?\\b|@\\(', about_Assignment_Operators: '\\+=|assignment',
  about_Automatic_Variables: 'automatic variables?|المتغيرات التلقائية|\\$PSItem|\\$_\\b', about_Booleans: 'boolean|\\[bool\\]|truthy|falsy', about_Break: '\\bbreak\\b', about_Calculated_Properties: 'calculated propert|Expression\\s*=\\s*\\{|\\b[eE]\\s*=\\s*\\{',
  about_Character_Encoding: '-Encoding|encoding|UTF-?8|UTF-16', about_Command_Precedence: 'command precedence|أولوية الأوامر', about_Command_Syntax: 'سطر الاستخدام|-Syntax|command syntax',
  about_Comment_Based_Help: '\\.SYNOPSIS|comment.based help', about_Comments: '<#|#>|تعليق', about_CommonParameters: 'common parameters?|-ErrorAction|-Verbose', about_Comparison_Operators: '-eq\\b|-like\\b|-match\\b',
  about_Continue: '\\bcontinue\\b', about_Do: '\\bdo\\s*\\{|do-while|do-until|\\bdo\\b.*\\buntil\\b', about_Environment_Provider: '\\benv:|Env:', about_Environment_Variables: '\\$env:', about_Error_Handling: 'error handling|try|catch|-ErrorAction',
  about_Execution_Policies: 'ExecutionPolicy|execution polic', about_FileSystem_Provider: 'FileSystem provider|-PSProvider FileSystem|FileSystem::', about_For: '\\bfor\\s*\\(', about_Foreach: '\\bforeach\\s*\\(', about_Functions: '\\bfunction\\b',
  about_Functions_Advanced: 'advanced function|CmdletBinding', about_Functions_Advanced_Methods: '\\$PSCmdlet\\.|ShouldProcess', about_Functions_Advanced_Parameters: '\\[Parameter\\(|Validate(Set|Range|Pattern|Script|NotNullOrEmpty)',
  about_Functions_Argument_Completion: 'ArgumentCompleter|Register-ArgumentCompleter', about_Functions_CmdletBindingAttribute: 'CmdletBinding', about_Hash_Tables: 'hashtable|hash table|@\\{', about_History: 'Get-History|history',
  about_If: '\\bif\\s*\\(|\\belseif\\b', about_Jobs: 'Start-Job|\\bjobs?\\b', about_Join: '-join\\b', about_Language_Keywords: 'keywords?|الكلمات المحجوزة', about_Line_Editing: 'PSReadLine|line editing',
  about_Locations: 'Push-Location|Get-Location|location stack', about_Logical_Operators: '-and\\b|-or\\b|-not\\b', about_Member_Access_Enumeration: 'member.access enumeration', about_Methods: '\\.\\w+\\(\\)|(?<![\\w-])methods?\\b',
  about_Module_Manifests: '\\.psd1|ModuleManifest|manifest', about_Modules: '\\.psm1|Import-Module|modules?\\b', about_Numeric_Literals: '\\b\\d+(KB|MB|GB|TB)\\b|0x[0-9a-f]+', about_Object_Creation: 'New-Object|\\[pscustomobject\\]|::new\\(',
  about_Objects: '(?<![\\w-])objects?\\b', about_Operator_Precedence: 'precedence|أولوية', about_Operators: 'operators?\\b|عوامل', about_Output_Streams: 'streams?\\b|Write-(Verbose|Warning|Information)', about_PSCustomObject: 'pscustomobject',
  about_PSItem: '\\$PSItem|\\$_\\b', about_PSModulePath: 'PSModulePath', about_Parameter_Binding: 'ValueFromPipeline|parameter binding', about_Parameter_Sets: 'ParameterSetName|parameter sets?', about_Parameters: '\\bparam\\s*\\(|(?<![\\w-])parameters?\\b',
  about_Parameters_Default_Values: 'PSDefaultParameterValues', about_Parsing: '\\bparsing\\b|--%|stop-parsing|argument mode|expression mode', about_Path_Syntax: 'LiteralPath|path syntax|مسار نسبي|relative path|\\.\\.\\\\', about_Pipeline_Chain_Operators: '&&|\\|\\|',
  about_Pipelines: '\\bpipeline\\b|pipe', about_PowerShell_Editions: 'PSEdition|\\beditions?\\b', about_Preference_Variables: 'Preference\\b|preference variables?', about_Profiles: '\\$PROFILE', about_Prompts: 'function prompt',
  about_Properties: '(?<![\\w-])propert(y|ies)\\b', about_Providers: 'providers?\\b|Get-PSProvider|Get-PSDrive', about_Pwsh: '\\bpwsh\\b', about_Quoting_Rules: "here-string|@'|@\"|single quotes?|double quotes?|علامات التنصيص",
  about_Redirection: '2>&1|\\*>|redirect', about_Ref: '\\[ref\\]', about_Registry_Provider: 'HKCU:|HKLM:|registry', about_Regular_Expressions: 'regex|regular expression|-match', about_Remote: 'Enter-PSSession|Invoke-Command|remoting',
  about_Remote_Requirements: 'Enable-PSRemoting|WinRM', about_Requires: '#Requires', about_Return: '\\breturn\\b', about_Run_With_PowerShell: 'Run with PowerShell', about_Scopes: '\\$script:|\\$global:|scopes?\\b|النطاق',
  about_Script_Blocks: 'script ?blocks?|scriptblock', about_Scripts: '\\.ps1\\b', about_Signing: 'Set-AuthenticodeSignature|signing|توقيع', about_Special_Characters: '`n|`t|escape|الهروب', about_Splatting: 'splatting|@params|@\\w+\\b',
  about_Split: '-split\\b', about_Switch: '\\bswitch\\b', about_Tab_Expansion: '\\bTab\\b', about_Thread_Jobs: 'Start-ThreadJob|thread ?jobs?', about_Throw: '\\bthrow\\b', about_Trap: '\\btrap\\b',
  about_Try_Catch_Finally: '\\btry\\b|\\bcatch\\b|\\bfinally\\b', about_Type_Accelerators: 'type accelerators?|\\[(int|string|datetime|xml|regex)\\]', about_Type_Conversion: 'type conversion|casting|\\[int\\]', about_Type_Operators: '-is\\b|-as\\b',
  about_Using: '\\$using:|using namespace|using module', about_Variables: '\\$\\w+\\s*=|variables?\\b|المتغيرات', about_While: '\\bwhile\\s*\\(', about_Wildcards: 'wildcards?|\\*\\.\\w+', about_Windows_PowerShell_Compatibility: 'UseWindowsPowerShell|compatibility',
  about_Built_in_Functions: 'built-in functions?|\\bmkdir\\b|\\bprompt\\b', about_Case_Sensitivity: 'case.sensitiv|-ceq|-cmatch|-clike', about_Data_Files: '\\.psd1|Import-PowerShellDataFile', about_Debuggers: 'Set-PSBreakpoint|debugger|Wait-Debugger',
  about_Enum: '\\benum\\b', about_Classes: '\\bclass\\s+\\w+', about_Intrinsic_Members: '\\.psobject\\b|intrinsic|\\.ForEach\\(|\\.Where\\(', about_Simplified_Syntax: 'Where-Object \\w+ -\\w+|simplified syntax',
  about_ANSI_Terminals: '\\$PSStyle|ANSI|`e\\[', about_PSConsoleHostReadLine: 'PSConsoleHostReadLine', about_Update_Notifications: 'update notification|POWERSHELL_UPDATECHECK', about_Updatable_Help: 'Update-Help', about_WMI: 'WMI|CIM\\b|Get-CimInstance', about_WQL: '\\bWQL\\b|SELECT \\* FROM|-Filter\\s+["\']\\w+\\s*(=|LIKE)',
};
const ABOUT_SKIP = {
  about_Alias_Provider: 'الـ Alias: drive: about_Aliases و Get-Alias بيغطّوه.', about_Function_Provider: 'الـ Function: drive: نادر.', about_Variable_Provider: 'الـ Variable: drive: Get-Variable بيغطيه.',
  about_Calling_Generic_Methods: 'generic methods في .NET: للمطوّرين.', about_CimSession: 'جلسات CIM لجهاز تاني.', about_Classes_Constructors: 'تفاصيل الـ classes: الكورس بيعلّم الـ class كفكرة بس (أدوات الإدارة بتتكتب بدوال).',
  about_Classes_Inheritance: 'تفاصيل الـ classes.', about_Classes_Methods: 'تفاصيل الـ classes.', about_Classes_Properties: 'تفاصيل الـ classes.', about_Core_Commands: 'قايمة أوامر الـ providers: الدروس بتغطيها أمر أمر.',
  about_Data_Sections: 'بلوك DATA للترجمة: نادر.', about_Functions_OutputTypeAttribute: '[OutputType()] بيساعد الإكمال بـ Tab بس: نادر في سكربتات الإدارة.', about_Experimental_Features: 'خصائص تجريبية في المحرك.', about_Format_ps1xml: 'ملفات format.ps1xml: متقدم.', about_Types_ps1xml: 'ملفات types.ps1xml: متقدم.',
  about_Group_Policy_Settings: 'Group Policy: شركات ودومين.', about_Hidden: 'الكلمة hidden في الـ classes.', about_Job_Details: 'تفاصيل داخلية للـ jobs.', about_Language_Modes: 'Constrained Language Mode: أمان شركات (AppLocker و WDAC).',
  about_Logging_Non_Windows: 'لوجات المحرك على لينكس والماك.', about_Logging_Windows: 'لوجات المحرك على ويندوز (Script Block Logging): أمان شركات.', about_PSSession_Details: 'تفاصيل داخلية للجلسات.',
  about_PSSessions: 'جلسات دايمة: about_Remote بيغطي اللي الدارس محتاجه.', about_PackageManagement: 'موديول PackageManagement القديم: PSResourceGet و winget مكانه.', about_PowerShell_Config: 'ملف powershell.config.json: نادر.',
  about_Remote_Disconnected_Sessions: 'جلسات مفصولة: متقدم.', about_Remote_Jobs: 'jobs على جهاز تاني: متقدم.', about_Remote_Output: 'تفاصيل خرج الـ remoting.', about_Remote_Troubleshooting: 'مشاكل WinRM على سيرفرات.',
  about_Remote_Variables: 'بيتغطي في about_Using ($using:).', about_Reserved_Words: 'about_Language_Keywords بيغطيه.', about_Script_Internationalization: 'ترجمة السكربت للغات: متخصص.',
  about_Session_Configuration_Files: 'إعداد سيرفر الـ remoting (JEA).', about_Session_Configurations: 'إعداد سيرفر الـ remoting.', about_Telemetry: 'إعداد إرسال بيانات الاستخدام: متغير بيئة واحد.',
};
for (const f of fs.readdirSync(ABOUT).filter(f => /^about_.+\.md$/.test(f))) {
  const n = f.replace(/\.md$/, ''), key = n.replace(/[-.]/g, '_');
  const re = ABOUT_IN[key], skip = re ? undefined : ABOUT_SKIP[key] || 'متخصص: في Get-Help ' + n + '.';
  if (!re && !ABOUT_SKIP[key]) console.error('about من غير قرار:', n);
  add({ id: 'about:' + n, kind: 'ps-about', name: n, group: 'about_*', re, ref: 'Microsoft Learn', url: AB + n.toLowerCase(), skip });
}
for (const k of Object.keys(ABOUT_IN)) if (!ids.has('about:' + k) && !ids.has('about:' + k.replace(/_(?=Sensitivity|in_)/, '-').replace('Built_in', 'Built-in').replace('Member_Access', 'Member-Access'))) console.error('ABOUT_IN مش في المرجع:', k);

// ---- automatic and preference variables (the headings of their about pages)
const VAR_SKIP = {
  '$$': 'آخر كلمة في آخر سطر: نادر.', '$^': 'أول كلمة في آخر سطر: نادر.', '$ConsoleFileName': 'ملفات console قديمة.', '$EnabledExperimentalFeatures': 'خصائص تجريبية.', '$EventSubscriber': 'نادر: $Event بيكفي.',
  '$ExecutionContext': 'object المحرك نفسه: متقدم.', '$foreach': 'الـ enumerator جوه foreach: نادر.', '$IsCoreCLR': 'نادر: $PSEdition بيكفي.', '$NestedPromptLevel': 'الـ debugger والـ nested prompts: متقدم.',
  '$PSCulture': 'Get-Culture بيغطيه.', '$PSDebugContext': 'الـ debugger: متقدم.', '$PSSenderInfo': 'جوه جلسة remoting: متقدم.', '$PSUICulture': 'Get-UICulture.', '$ShellId': 'نادر.', '$StackTrace': 'نادر: $_.ScriptStackTrace بيغطي.',
  '$switch': 'الـ enumerator جوه switch: نادر.', '$Log*Event': 'لوجات المحرك: شركات.', '$PSEmailServer': 'مع Send-MailMessage المهجور.', '$PSModuleAutoLoadingPreference': 'تحميل الموديولات لوحده شغال افتراضيًا: نادر.',
  '$PSSessionApplicationName': 'remoting متقدم.', '$PSSessionConfigurationName': 'remoting متقدم.', '$PSSessionOption': 'remoting متقدم.', '$Transcript': 'Start-Transcript -Path بيغطيه.', '$PSApplicationOutputEncoding': 'جديد في 7.5 ومش في 5.1: $OutputEncoding بيغطي الفكرة.',
};
const varRe = v => '(?<![\\w$])' + v.replace(/[$^?*.]/g, '\\$&') + (/\w$/.test(v) ? '(?![\\w])' : '(?![\\w])');
for (const [file, group] of [['about_Automatic_Variables', 'المتغيرات التلقائية'], ['about_Preference_Variables', 'متغيرات الـ preference']]) {
  const txt = rd(path.join(ABOUT, file + '.md'));
  for (const m of txt.matchAll(/^#{2,3} `(\$[^`]+)`\s*$/gm)) {
    const v = m[1];
    add({ id: 'var:' + v, kind: 'ps-var', name: v, group, re: v === '$_' ? '\\$_(?![\\w])' : varRe(v), ref: 'Microsoft Learn', url: AB + file.toLowerCase(), skip: VAR_SKIP[v] });
  }
}

// ---- operators (each from its about page)
const OPS = [
  // [name, group, regex, about page, skip?]
  ['-eq و -ne', 'المقارنة', '-eq\\b|-ne\\b', 'about_Comparison_Operators'], ['-gt و -ge و -lt و -le', 'المقارنة', '-gt\\b|-lt\\b|-ge\\b|-le\\b', 'about_Comparison_Operators'],
  ['-like و -notlike', 'المقارنة', '-(not)?like\\b', 'about_Comparison_Operators'], ['-match و -notmatch', 'المقارنة', '-(not)?match\\b', 'about_Comparison_Operators'], ['-replace', 'المقارنة', '-replace\\b', 'about_Comparison_Operators'],
  ['-contains و -notcontains', 'المقارنة', '-(not)?contains\\b', 'about_Comparison_Operators'], ['-in و -notin', 'المقارنة', '-(not)?in\\b(?!\\w)', 'about_Comparison_Operators'],
  ['-ceq و -ieq (حالة الحروف)', 'المقارنة', '-c(eq|ne|like|match|replace|contains)\\b|-i(eq|like|match)\\b', 'about_Comparison_Operators'], ['المقارنة على array (فلتر)', 'المقارنة', 'على array|على مصفوفة|collection on the left|بيرجّع العناصر اللي', 'about_Comparison_Operators'],
  ['-is و -isnot', 'الأنواع', '-is(not)?\\b', 'about_Type_Operators'], ['-as', 'الأنواع', '-as\\b', 'about_Type_Operators'],
  ['-split', 'النصوص', '-split\\b', 'about_Split'], ['-join', 'النصوص', '-join\\b', 'about_Join'], ['-f (format)', 'النصوص', "-f\\s|'\\{0", 'about_Operators'],
  ['+ - * / %', 'الحساب', '\\d\\s*[*/%]\\s*\\d|\\$\\w+\\s*[*/%]\\s*\\d|عوامل الحساب', 'about_Arithmetic_Operators'], ['-band و -bor و -bxor و -shl و -shr', 'الحساب', '-b(and|or|xor|not)\\b|-sh[lr]\\b', 'about_Arithmetic_Operators', 'عمليات البتات نادرة في سكربتات الإدارة (إلا flags زي FileAttributes، وبتتشرح هناك).'],
  ['= و += و -= و *= و /=', 'التخصيص', '\\+=|-=|\\*=', 'about_Assignment_Operators'], ['++ و --', 'التخصيص', '\\$\\w+\\+\\+|\\$\\w+--|\\+\\+\\$', 'about_Assignment_Operators'], ['تخصيص كذا متغير مرة واحدة ($a, $b = ...)', 'التخصيص', '\\$\\w+\\s*,\\s*\\$\\w+\\s*=', 'about_Assignment_Operators'],
  ['-and و -or و -xor', 'المنطق', '-and\\b|-or\\b|-xor\\b', 'about_Logical_Operators'], ['-not و !', 'المنطق', '-not\\b|!\\$|!\\(', 'about_Logical_Operators'],
  ['> و >>', 'التوجيه', '(?<![2*\\d-])>>?\\s*[\\w$.\\\\"]', 'about_Redirection'], ['2> و 2>&1', 'التوجيه', '2>&1|2>', 'about_Redirection'], ['*> و 3> لـ 6> (كل الـ streams)', 'التوجيه', '\\*>|[3-6]>', 'about_Redirection'], ['> $null (تجاهل الخرج)', 'التوجيه', '>\\s*\\$null|\\$null\\s*=|\\[void\\]', 'about_Redirection'],
  ['( ) grouping', 'العوامل الخاصة', '\\(Get-|grouping|\\( \\)', 'about_Operators'], ['$( ) subexpression', 'العوامل الخاصة', '\\$\\(', 'about_Operators'], ['@( ) array subexpression', 'العوامل الخاصة', '@\\(', 'about_Operators'], ['@{ } hashtable', 'العوامل الخاصة', '@\\{', 'about_Operators'],
  ['& call operator', 'العوامل الخاصة', '(?:^|\\s)&\\s*[$"\'{\\w.]|call operator', 'about_Operators'], ['& في الآخر (background)', 'العوامل الخاصة', '\\s&\\s*$|background operator', 'about_Operators'], ['[type] cast', 'العوامل الخاصة', '\\[(int|string|datetime|double|bool|xml|array)\\]', 'about_Operators'],
  [', comma (array)', 'العوامل الخاصة', '\\d\\s*,\\s*\\d|comma operator|,\\s*\\$', 'about_Operators'], ['. dot sourcing', 'العوامل الخاصة', '(?:^|\\s)\\.\\s+[.$\\\\\\w]|dot.sourc', 'about_Operators'], ['[ ] index و [-1]', 'العوامل الخاصة', '\\[-1\\]|\\[0\\]', 'about_Operators'],
  ['| pipeline', 'العوامل الخاصة', '\\|', 'about_Operators'], ['&& و ||', 'العوامل الخاصة', '&&|\\|\\|', 'about_Pipeline_Chain_Operators'], ['.. range', 'العوامل الخاصة', '\\d\\.\\.\\d', 'about_Operators'], ['. member access', 'العوامل الخاصة', '\\)\\.\\w|\\$\\w+\\.\\w', 'about_Operators'],
  [':: static member', 'العوامل الخاصة', '\\]::\\w', 'about_Operators'], ['? : ternary', 'العوامل الخاصة', '\\s\\?\\s[^:]+\\s:\\s|ternary', 'about_Operators'], ['?? null-coalescing', 'العوامل الخاصة', '\\?\\?(?!=)', 'about_Operators'], ['??= null-coalescing assignment', 'العوامل الخاصة', '\\?\\?=', 'about_Operators'],
  ['?. و ?[] null-conditional', 'العوامل الخاصة', '\\}\\?\\.|\\$\\{\\w+\\}\\?\\[|\\?\\.\\w', 'about_Operators'],
];
for (const [name, group, re, page, skip] of OPS) add({ id: 'op:' + name, kind: 'ps-op', name, group, re, ref: 'Microsoft Learn', url: AB + page.toLowerCase(), skip });

// ---- keep manual decisions from the existing file
if (fs.existsSync(OUT)) {
  const old = new Map(JSON.parse(rd(OUT)).items.map(i => [i.id, i]));
  for (const it of items) { const o = old.get(it.id); if (!o) continue; for (const k of ['at', 'note']) if (o[k]) it[k] = o[k]; if (o.manual) { it.manual = true; if (o.skip) it.skip = o.skip; else delete it.skip; } }
}
const doc = {
  tab: 'ps', course: 'PowerShell', built: new Date().toISOString().slice(0, 10),
  refs: [
    { name: 'Microsoft Learn: PowerShell 7.7 module reference', url: L, used: 'كل cmdlet في Core و Management و Utility و Security و Archive و Host و Diagnostics و CimCmdlets و ThreadJob و PSReadLine و WSMan و PSDiagnostics؛ وفي صفحة كل cmdlet أساسي: PARAMETERS و EXAMPLES (من ريبو MicrosoftDocs/PowerShell-Docs، reference/7.7)' },
    { name: 'Microsoft Learn: about_* (Microsoft.PowerShell.Core/About)', url: AB + 'about', used: 'كل about topic، وعناوين about_Automatic_Variables و about_Preference_Variables و about_Operators و about_Comparison_Operators و about_Redirection' },
    { name: 'PowerShell 101', url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction', used: 'ترتيب المواضيع الأساسية (المساعدة، والـ objects، والـ pipeline، والـ providers، والـ flow control، و WMI، والـ remoting، والدوال، والموديولات)' },
    { name: 'Get-Command على ويندوز 11 (PowerShell 7.7 و 5.1)', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command', used: 'موديولات ويندوز (NetTCPIP و DnsClient و ScheduledTasks و Storage و Defender و LocalAccounts…) اللي الكورس بيعلّمها، واللي في 5.1 بس' },
  ],
  fields: 'id, kind, name, group, ref, url | module: الموديول | cmd و flag: الـ cmdlet بتاع الـ parameter | re: regex بيعرف إن الدرس بيشرح البند | from: سبب دخوله المنهج | skip: مستبعد وليه | at: «cmd الدرس» أو «cmd › عنوان القسم» (يدوي) | note: ناقص فيه إيه | manual: قرار يدوي',
  items,
};
fs.writeFileSync(OUT, '{\n' + Object.entries(doc).filter(([k]) => k !== 'items').map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v, null, k === 'refs' ? 1 : 0)}`).join(',\n') + ',\n "items": [\n' + items.map(i => '  ' + JSON.stringify(i)).join(',\n') + '\n ]\n}\n');
const by = {};
for (const i of items) { const k = i.kind + (i.skip ? ' (مستبعد)' : ''); by[k] = (by[k] || 0) + 1; }
console.log(items.length, 'بند ←', path.relative(process.cwd(), OUT)); console.log(by);
