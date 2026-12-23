# منهج CMD (Command Prompt) (cmd): 482 من 756 بند متغطي (63٪)

اتبنى 2026-12-23 من: [Microsoft Learn: Windows commands](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands)، [cmd.exe على ويندوز 11: help و <cmd> /?](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/help)، [Using command redirection operators](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)). الكورس فيه 118 درس. الملف ده بيتولّد بـ `node tools/syllabus.js cmd --write`، متعدّلوش بإيدك.

| النوع | في المنهج | متغطي | مذكور من غير شرح | ناقص خالص | مستبعد بسبب |
|---|---|---|---|---|---|
| أوامر | 120 | 110 | 5 | 5 | 166 |
| أوامر فرعية | 60 | 41 | 7 | 12 | 73 |
| switches | 485 | 257 | 77 | 151 | 409 |
| صيغ (توجيه ومتغيرات و batch) | 91 | 74 | 14 | 3 | 8 |

## أوامر: ناقص 10

- **صيانة الجهاز** ناقص: `cleanmgr` `defrag` `eventcreate` `msiexec` `msinfo32`. مذكور من غير شرح: `format` (3)
- **ملفات وفولدرات** مذكور من غير شرح: `fsutil` (4) `replace` (1)
- **اليوزرز والصلاحيات** مذكور من غير شرح: `gpupdate` (1)
- **التنقل** مذكور من غير شرح: `label` (8)

## أوامر فرعية: ناقص 19

- **netsh** ناقص: `netsh dnsclient` `netsh dump` `netsh http` `netsh trace` `netsh winhttp`
- **reg** ناقص: `reg copy` `reg restore` `reg save`
- **route** ناقص: `route change`. مذكور من غير شرح: `route add` (2) `route delete` (1)
- **winget** ناقص: `winget install` `winget show`. مذكور من غير شرح: `winget search` (1) `winget list` (2) `winget uninstall` (1) `winget export` (1) `winget import` (1)
- **net** ناقص: `net statistics`

## switches: ناقص 228

- **copy** ناقص: `copy /v` `copy /z` `copy /a`. مذكور من غير شرح: `copy /b` (1)
- **robocopy** ناقص: `robocopy /s` `robocopy /z` `robocopy /b` `robocopy /zb` `robocopy /copy` `robocopy /dcopy` `robocopy /purge` `robocopy /mov` `robocopy /a+` `robocopy /a-` `robocopy /mt` `robocopy /iorate` `robocopy /xc` `robocopy /xn` `robocopy /xo` `robocopy /maxage` `robocopy /minage` `robocopy /xj` `robocopy /fft` `robocopy /np` `robocopy /eta` `robocopy /log` `robocopy /log+` `robocopy /tee`. مذكور من غير شرح: `robocopy /move` (1) `robocopy /nfl` (1) `robocopy /ndl` (1)
- **erase** ناقص: `erase /a`
- **replace** ناقص: `replace /a` `replace /p` `replace /s` `replace /u`
- **where** ناقص: `where /f`. مذكور من غير شرح: `where /r` (2) `where /t` (1)
- **tasklist** ناقص: `tasklist /m`. مذكور من غير شرح: `tasklist /v` (1) `tasklist /fo` (3) `tasklist /nh` (3) `tasklist /svc` (1)
- **start** ناقص: `start /affinity` `start /max` `start /high` `start /low`. مذكور من غير شرح: `start /d` (1) `start /b` (2) `start /min` (1)
- **shutdown** ناقص: `shutdown /hybrid` `shutdown /e` `shutdown /o`
- **powershell** ناقص: `powershell -encodedcommand`
- **pwsh** ناقص: `pwsh -command` `pwsh -file` `pwsh -noprofile`
- **ipconfig** ناقص: `ipconfig /setclassid` `ipconfig /showclassid`. مذكور من غير شرح: `ipconfig /registerdns` (1)
- **ping** ناقص: `ping /f` `ping /i` `ping /6`. مذكور من غير شرح: `ping /t` (1) `ping /l` (1) `ping /w` (3) `ping /4` (1)
- **tracert** ناقص: `tracert /j` `tracert /4` `tracert /6`. مذكور من غير شرح: `tracert /d` (1) `tracert /h` (1) `tracert /w` (1)
- **netstat** ناقص: `netstat -b` `netstat -e` `netstat -p` `netstat -q` `netstat -s` `netstat -r` `netstat -f`
- **arp** ناقص: `arp -N` `arp -s`. مذكور من غير شرح: `arp -d` (1)
- **route** ناقص: `route /p`
- **nbtstat** ناقص: `nbtstat /c` `nbtstat /r` `nbtstat /R` `nbtstat /RR` `nbtstat /s` `nbtstat /S`. مذكور من غير شرح: `nbtstat /a` (1)
- **curl** ناقص: `curl -v` `curl -X` `curl -H` `curl -d` `curl -u` `curl -k` `curl --fail` `curl --retry` `curl --connect-timeout` `curl -x`. مذكور من غير شرح: `curl -I` (1) `curl -s` (4) `curl -w` (2)
- **mstsc** ناقص: `mstsc /admin` `mstsc /span`
- **setx** ناقص: `setx /k` `setx /f` `setx /a` `setx /r` `setx /x` `setx /d`. مذكور من غير شرح: `setx /m` (1)
- **cmd** ناقص: `cmd /s` `cmd /u` `cmd /e` `cmd /f`. مذكور من غير شرح: `cmd /q` (1) `cmd /d` (1)
- **systeminfo** ناقص: `systeminfo /nh`. مذكور من غير شرح: `systeminfo /fo` (1)
- **whoami** ناقص: `whoami /fqdn` `whoami /logonid` `whoami /claims`. مذكور من غير شرح: `whoami /upn` (2) `whoami /user` (1) `whoami /fo` (2) `whoami /nh` (2)
- **icacls** ناقص: `icacls /setowner` `icacls /setintegritylevel` `icacls /inheritance`. مذكور من غير شرح: `icacls /save` (2) `icacls /deny` (1) `icacls /restore` (1)
- **takeown** ناقص: `takeown /a`
- **runas** ناقص: `runas /noprofile`. مذكور من غير شرح: `runas /savecred` (1)
- **cmdkey** ناقص: `cmdkey /smartcard` `cmdkey /ras`. مذكور من غير شرح: `cmdkey /add` (1) `cmdkey /generic` (1) `cmdkey /user` (1) `cmdkey /pass` (1) `cmdkey /delete` (1)
- **gpresult** ناقص: `gpresult /v`. مذكور من غير شرح: `gpresult /user` (1)
- **gpupdate** ناقص: `gpupdate /target`. مذكور من غير شرح: `gpupdate /force` (1)
- **shift** ناقص: `shift /n`
- **chkdsk** ناقص: `chkdsk /i` `chkdsk /c`. مذكور من غير شرح: `chkdsk /spotfix` (1)
- **sfc** ناقص: `sfc /scanfile` `sfc /verifyfile` `sfc /offwindir` `sfc /offbootdir`
- **dism** ناقص: `dism /startcomponentcleanup` `dism /get-features` `dism /enable-feature`
- **defrag** ناقص: `defrag /a` `defrag /c` `defrag /h` `defrag /l` `defrag /m` `defrag /o` `defrag /u` `defrag /v`
- **cleanmgr** ناقص: `cleanmgr /sageset` `cleanmgr /sagerun` `cleanmgr /tuneup`
- **powercfg** ناقص: `powercfg /list` `powercfg /hibernate` `powercfg /lastwake` `powercfg /sleepstudy`. مذكور من غير شرح: `powercfg /setactive` (1) `powercfg /batteryreport` (1)
- **pnputil** ناقص: `pnputil -a` `pnputil -d` `pnputil -e` `pnputil -i` `pnputil /scan-devices`. مذكور من غير شرح: `pnputil /enum-devices` (1) `pnputil /delete-driver` (1) `pnputil /export-driver` (1)
- **eventcreate** ناقص: `eventcreate /l` `eventcreate /so` `eventcreate /t` `eventcreate /id` `eventcreate /d`
- **format** ناقص: `format /q` `format /fs` `format /v`
- **msinfo32** ناقص: `msinfo32 /nfo` `msinfo32 /showcategories` `msinfo32 /categories`
- **msiexec** ناقص: `msiexec /i` `msiexec /x` `msiexec /passive` `msiexec /qn` `msiexec /norestart` `msiexec /l*v`
- **rmdir** مذكور من غير شرح: `rmdir /s` (3) `rmdir /q` (2)
- **move** مذكور من غير شرح: `move /y` (2)
- **attrib** مذكور من غير شرح: `attrib /s` (1) `attrib /d` (1) `attrib +r` (1) `attrib -r` (1) `attrib +s` (1)
- **mklink** مذكور من غير شرح: `mklink /d` (1) `mklink /h` (1)
- **taskkill** مذكور من غير شرح: `taskkill /fi` (1)
- **schtasks** مذكور من غير شرح: `schtasks /f` (2)
- **pathping** مذكور من غير شرح: `pathping /p` (1)
- **diskpart** مذكور من غير شرح: `diskpart /s` (1)
- **driverquery** مذكور من غير شرح: `driverquery /fo` (1) `driverquery /nh` (1) `driverquery /v` (1) `driverquery /si` (1)
- **winget** مذكور من غير شرح: `winget --id` (1) `winget -e` (1)
- **reg** مذكور من غير شرح: `reg /ve` (2)
- **wevtutil** مذكور من غير شرح: `wevtutil /f` (1) `wevtutil /rd` (1)
- **tzutil** مذكور من غير شرح: `tzutil /g` (1) `tzutil /s` (1) `tzutil /l` (1)

## صيغ (توجيه ومتغيرات و batch): ناقص 17

- **متغيرات النظام** ناقص: `%ProgramFiles%` `%COMSPEC%`. مذكور من غير شرح: `%APPDATA% و %LOCALAPPDATA%` (3) `%OS% و %PROCESSOR_ARCHITECTURE%` (1)
- **cmd** ناقص: `cmd /u (خرج Unicode)`. مذكور من غير شرح: `cmd /v:on` (2) `cmd /d (من غير AutoRun)` (5)
- **التوجيه (redirection)** مذكور من غير شرح: `أسامي الأجهزة المحجوزة (con و prn و aux و nul)` (4)
- **ربط الأوامر** مذكور من غير شرح: `علامات التنصيص والمسافات في المسارات` (70)
- **الـ wildcards** مذكور من غير شرح: `الأسامي القصيرة 8.3 (dir /x)` (4)
- **المتغيرات** مذكور من غير شرح: `جزء من متغير %VAR:~start,len%` (17) `استبدال جوه متغير %VAR:old=new%` (10)
- **المتغيرات الديناميكية** مذكور من غير شرح: `%RANDOM%` (3)
- **modifiers (%~)** مذكور من غير شرح: `%~a (الـ attributes)` (5) `%~$PATH:1 (دوّر في PATH)` (1)
- **لوحة المفاتيح** مذكور من غير شرح: `إكمال الأسامي بـ Tab` (5) `Ctrl+C يوقف الأمر و Terminate batch job` (9)

## مستبعد أوتوماتيك (من حالة المرجع)

- **Active Directory و DNS سيرفر: Windows Server.** (8): `adprep` `dcdiag` `dcgpofix` `dcpromo` `dnscmd` `gpfixup` `netdom` `ntfrsutl`
- **من أيام DOS، ومش شغال في ويندوز 64-bit.** (1): `append`
- **مهجور: schtasks مكانه.** (1): `at`
- **شبكات ATM: مهجورة.** (1): `atmadm`
- **أداة سيرفر أو شركات (WDS و BITS و BitLocker و Audit policy).** (4): `auditpol` `bdehdcfg` `bitsadmin` `wdsutil`
- **بيشتغل لوحده وقت الإقلاع، مش بإيدك.** (3): `autochk` `autoconv` `autofmt`
- **بيعمل ملفات الإقلاع: تسطيب ويندوز وإصلاحه.** (1): `bcdboot`
- **بيغيّر إعدادات الإقلاع: غلطة واحدة والجهاز مش بيفتح. مش لدارس CMD.** (1): `bcdedit`
- **من Windows XP: bcdedit مكانه.** (1): `bootcfg`
- **مبيعملش حاجة في ويندوز الحديث: موجود للتوافق مع DOS (صفحته بتقول كده).** (1): `break`
- **مهجور: صفحته بتقول استخدم icacls.** (1): `cacls`
- **طلب شهادات من سيرفر شهادات الشركة.** (1): `certreq`
- **Remote Desktop Services.** (12): `change` `chglogon` `chgport` `chgusr` `flattemp` `qappsrv` `rdpsign` `shadow` `tscon` `tsdiscon` `tsecimp` `tsprof`
- **بيتحكم في فحص الديسك وقت الإقلاع؛ chkdsk بيغطي الفكرة.** (1): `chkntfs`✓
- **تشفير EFS (مش في Home) ومسح المساحة الفاضية؛ BitLocker بيتشرح في تاب الأمان.** (1): `cipher`
- **Connection Manager: شركات.** (1): `cmstp`
- **Windows Script Host (VBScript) في طريقه للشيل: PowerShell مكانه.** (2): `cscript` `wscript`
- **DFS: سيرفرات.** (3): `dfsdiag` `dfsrmig` `dfsutil`
- **اسم تاني لـ makecab.** (1): `diantz`
- **للفلوبي.** (2): `diskcomp` `diskcopy`
- **من ويندوز القديم.** (1): `diskperf`
- **RAID على سيرفرات.** (1): `diskraid`
- **Volume Shadow Copy: سيرفرات.** (1): `diskshadow`
- **لمطوّري الشاشات.** (1): `dispdiag`
- **لمطوّري البرامج والدرايفرات.** (1): `dtrace`
- **محرر قديم.** (1): `edit`
- **SNMP traps: سيرفرات.** (1): `evntcmd`
- **من ويندوز القديم: expand مكانه.** (1): `extract`
- **بروتوكول مهجور.** (1): `finger`
- **بيسطّب features: DISM بيغطيه.** (1): `fondue`
- **بيستخدمه مثبّتات قديمة: dir و fsutil volume diskfree بيغطّوه.** (1): `freedisk`
- **بيبعت الباسورد مكشوف، ومش بيدعم passive mode: curl و sftp مكانه.** (1): `ftp`
- **BitLocker: داخلي.** (1): `fveupdate`
- **من Windows XP.** (5): `gettype` `helpctr` `ntbackup` `pagefileconfig` `sysocmgr`
- **من أيام DOS.** (1): `graftabl`
- **بروتوكول IPX: مهجور.** (1): `ipxroute`
- **أشعة تحت الحمرا.** (1): `irftp`
- **قواعد بيانات WINS و DHCP: سيرفرات.** (1): `jetpack`
- **Kerberos: شبكات الدومين.** (1): `klist`
- **Kerberos.** (2): `ksetup` `ktpass`
- **Kernel Transaction Manager: للمطوّرين.** (1): `ktmutil`
- **عدّادات الأداء: للمطوّرين.** (2): `lodctr` `unlodctr`
- **عدّادات الأداء: للمتخصصين.** (2): `logman` `relog`
- **مش موجود في Home؛ shutdown /l بيعمله.** (1): `logoff`
- **طباعة LPD قديمة.** (2): `lpq` `lpr`
- **Services for Macintosh: اتشال.** (1): `macfile`
- **ملفات cab: للمثبّتات.** (1): `makecab`
- **BitLocker: بيتشرح في تاب الأمان، ومحتاج Admin و Pro.** (2): `manage-bde` `repair-bde`
- **NFS: سيرفرات.** (6): `mapadmin` `nfsadmin` `nfsshare` `nfsstat` `rpcinfo` `showmount`
- **شباك رسومي.** (1): `mmc`
- **NFS client: مش في Home.** (1): `mount`
- **بيشيل ويركّب volumes: diskpart بيغطيه وأأمن.** (1): `mountvol`
- **Message Queuing: سيرفرات.** (3): `mqbkup` `mqsvc` `mqtgsvc`
- **اتشال من ويندوز ١١.** (1): `msdt`
- **مش موجود في Home، وللسيرفرات اللي عليها يوزرز كتير.** (1): `msg`
- **طباعة قديمة: اتشال من ويندوز الحديث.** (1): `net print`
- **أداة سيرفر أو دور متخصص، مش في قايمة help بتاعة cmd: في فهرس Windows commands.** (2): `net user`✓ `tlntadmn`
- **تسطيب مكونات الشبكة في WinPE.** (1): `netcfg`
- **Network Load Balancing: سيرفرات.** (1): `nlbmgr`
- **من Windows NT.** (4): `ntcmdprompt` `pentnt` `winnt` `winnt32`
- **محتاج Admin وتفعيل flag عام بيبطّأ الجهاز؛ Resource Monitor و handle بيغطّوه.** (1): `openfiles`✓
- **Phone Book Administrator: مهجور.** (1): `pbadmin`
- **شباك رسومي: بيتشرح في تاب diag.** (1): `perfmon`
- **التقاط باكتات: Wireshark في تاب net أسهل.** (1): `pktmon`
- **تسطيب درايفرات للشركات قبل أول تشغيل.** (1): `pnpunattend`
- **محرر قديم: VS Code مكانه (تاب ps).** (1): `powershell ise`
- **بيطبع ملف نصي على بورت LPT: مفيش طابعات كده دلوقتي.** (1): `print`
- **سكربتات الطابعات: Windows Server.** (6): `prncnfg` `prndrvr` `prnjobs` `prnmngr` `prnport` `prnqctl`
- **طابعات Active Directory.** (1): `pubprn`
- **Group Policy للطابعات: شركات.** (1): `pushprinterconnections`
- **Windows To Go: اتشال.** (1): `pwlauncher`
- **Remote Desktop Services: سيرفرات.** (5): `qprocess` `query` `quser` `qwinsta` `rwinsta`
- **Dynamic disks: سيرفرات.** (1): `recover disk group`
- **نظام ملفات ReFS: سيرفرات.** (1): `refsutil`
- **صيغة قديمة لتعديل الـ registry: reg و PowerShell مكانه.** (1): `regini`
- **بيسجّل DLLs: للمبرمجين والمثبّتات بس.** (1): `regsvr32`
- **مهجور ومكشوف.** (1): `rexec`
- **من Windows 2000.** (1): `risetup`
- **Exchange و RPC: سيرفرات.** (1): `rpcping`
- **مهجور ومكشوف؛ ssh مكانه (تاب sshc).** (1): `rsh`
- **بيشغّل دوال جوه DLL: مفيش سبب لدارس يستخدمه مباشرة.** (1): `rundll32`
- **إعداد الطابعات.** (1): `rundll32 printui`
- **Security Configuration Wizard: اتشال.** (1): `scwcmd`
- **سياسات الأمان: شركات ومحتاج Admin.** (1): `secedit`
- **Windows Server.** (2): `serverceipoptin` `serverweroptin`
- **Windows Server القديم.** (1): `servermanagercmd`
- **Active Directory.** (1): `setspn`
- **diskshadow: سيرفرات.** (1): `simulate restore`
- **لمطوّري البرامج.** (1): `sxstrace`
- **Sysinternals Sysmon: مراقبة أمنية، تاب الأمان.** (1): `sysmon`
- **TAPI: مهجور.** (2): `tapicfg` `tcmsetup`
- **مش متسطب افتراضيًا ومكشوف؛ Test-NetConnection و curl بيختبروا بورت.** (1): `telnet`
- **مش متسطب افتراضيًا ومن غير باسورد خالص.** (1): `tftp`
- **معلومات الـ TPM: محتاج Admin، وبيتشرح في تاب الأمان.** (1): `tpmtool`
- **كروت ذكية افتراضية: شركات.** (1): `tpmvscmgr`
- **تحليل تتبع ETW: للمتخصصين.** (1): `tracerpt`
- **نسخة قديمة من taskkill.** (1): `tskill`
- **عدّادات الأداء: Get-Counter في تاب ps.** (1): `typeperf`
- **بيختبر الدرايفرات وممكن يوقّع الجهاز (شاشة زرقا): للمطوّرين.** (1): `verifier`
- **مبيعملش حاجة على NTFS: موجود للتوافق مع DOS.** (1): `verify`
- **Volume Shadow Copy: محتاج Admin وسيرفرات وباك أب.** (1): `vssadmin`
- **Windows Server Backup.** (1): `wbadmin`
- **تجميع لوجات من أجهزة كتير: سيرفرات.** (1): `wecutil`
- **Windows Remote Shell: ssh و PowerShell Remoting مكانه.** (1): `winrs`
- **تقييم الأداء القديم.** (2): `winsat mem` `winsat mfmedia`
- **بيحوّل ديسك FAT لـ NTFS مرة في العمر، ومش بيرجع: مش شغل يومي.** (1): `convert`
- **بيرجّع الجزء السليم من ملف على ديسك بايظ، من أيام الفلوبي.** (1): `recover`
- **جزء متخصص من fsutil: في fsutil /?.** (19): `fsutil 8dot3name` `fsutil behavior` `fsutil clfs` `fsutil devdrv` `fsutil dirty` `fsutil file` `fsutil fsinfo` `fsutil hardlink` `fsutil objectid` `fsutil quota` `fsutil repair` `fsutil reparsepoint` `fsutil resource` `fsutil sparse` `fsutil tiering` `fsutil transaction` `fsutil usn` `fsutil volume` `fsutil wim`
- **جزء متخصص من netsh: في netsh /?.** (18): `netsh add` `netsh branchcache` `netsh bridge` `netsh delete` `netsh dhcpclient` `netsh exec` `netsh ipsec` `netsh lan` `netsh mbn` `netsh namespace` `netsh netio` `netsh nlm` `netsh ras` `netsh rpc` `netsh set` `netsh show` `netsh wcn` `netsh wfp`
- **جزء متخصص من nslookup: في nslookup /?.** (24): `nslookup exit` `nslookup finger` `nslookup help` `nslookup ls` `nslookup lserver` `nslookup root` `nslookup server` `nslookup set` `nslookup set all` `nslookup set class` `nslookup set d2` `nslookup set debug` `nslookup set domain` `nslookup set port` `nslookup set querytype` `nslookup set recurse` `nslookup set retry` `nslookup set root` `nslookup set search` `nslookup set srchlist` `nslookup set timeout` `nslookup set type` `nslookup set vc` `nslookup view`
- **بيركّب hive من ملف: إصلاح جهاز تاني أو ويندوز مش بيفتح.** (1): `reg load`
- **مع reg load.** (1): `reg unload`
- **متخصص: في sc /?.** (2): `sc failure` `sc sdshow`
- **إعدادات خدمتي Server و Workstation: نادر.** (1): `net config`
- **مهجور: w32tm مكانه.** (1): `net time`
- **محتاج Admin، والملفات المفتوحة على share: سيرفرات.** (1): `net file`
- **جروبات الدومين: Active Directory.** (1): `net group`
- **بيضيف جهاز للدومين: Active Directory.** (1): `net computer`
- **إيقاف خدمة مؤقت: نادر، و sc بيغطيه.** (1): `net pause`
- **مع net pause.** (1): `net continue`
- **طباعة قديمة.** (1): `net print`
- **مفيش مثال رسمي بيستخدمه: في dir /?.** (4): `dir /l` `dir /n` `dir /c` `dir /4`
- **مفيش مثال رسمي بيستخدمه: في label /?.** (1): `label /mp`
- **مفيش مثال رسمي بيستخدمه: في copy /?.** (2): `copy /d`✓ `copy /n`
- **مفيش مثال رسمي بيستخدمه: في xcopy /?.** (16): `xcopy /w` `xcopy /v` `xcopy /f` `xcopy /g` `xcopy /t` `xcopy /r` `xcopy /a` `xcopy /m` `xcopy /n` `xcopy /o` `xcopy /x` `xcopy /z` `xcopy /b` `xcopy /j` `xcopy /compress` `xcopy /noclone`
- **مفيش مثال رسمي بيستخدمه: في robocopy /?.** (62): `robocopy /lev` `robocopy /j` `robocopy /efsraw` `robocopy /sec` `robocopy /copyall` `robocopy /nocopy` `robocopy /secfix` `robocopy /timfix` `robocopy /create` `robocopy /fat` `robocopy /256` `robocopy /mon` `robocopy /mot` `robocopy /rh` `robocopy /pf` `robocopy /ipg` `robocopy /sj` `robocopy /sl` `robocopy /nodcopy` `robocopy /nooffload` `robocopy /compress` `robocopy /sparse` `robocopy /noclone` `robocopy /iomaxsize` `robocopy /threshold` `robocopy /a` `robocopy /m` `robocopy /ia` `robocopy /xa` `robocopy /xx` `robocopy /xl` `robocopy /im` `robocopy /is` `robocopy /it` `robocopy /max` `robocopy /min` `robocopy /maxlad` `robocopy /minlad` `robocopy /dst` `robocopy /xjd` `robocopy /xjf` `robocopy /reg` `robocopy /tbd` `robocopy /lfsm` `robocopy /x` `robocopy /v` `robocopy /ts` `robocopy /fp` `robocopy /bytes` `robocopy /ns` `robocopy /nc` `robocopy /unilog` `robocopy /unilog+` `robocopy /njh` `robocopy /njs` `robocopy /unicode` `robocopy /job` `robocopy /save` `robocopy /quit` `robocopy /nosd` `robocopy /nodd` `robocopy /if`
- **مفيش مثال رسمي بيستخدمه: في erase /?.** (4): `erase /p` `erase /f` `erase /s` `erase /q`
- **مفيش مثال رسمي بيستخدمه: في attrib /?.** (1): `attrib /l`
- **مفيش مثال رسمي بيستخدمه: في replace /?.** (2): `replace /r` `replace /w`
- **مفيش مثال رسمي بيستخدمه: في compact /?.** (3): `compact /a` `compact /compactos` `compact /windir`
- **مفيش مثال رسمي بيستخدمه: في expand /?.** (1): `expand -i`✓
- **مفيش مثال رسمي بيستخدمه: في tar /?.** (6): `tar -b` `tar -w` `tar -k` `tar -m` `tar -O` `tar -p`
- **مفيش مثال رسمي بيستخدمه: في findstr /?.** (3): `findstr /off` `findstr /d` `findstr /a`
- **مفيش مثال رسمي بيستخدمه: في sort /?.** (4): `sort /m`✓ `sort /l`✓ `sort /rec`✓ `sort /t`✓
- **مفيش مثال رسمي بيستخدمه: في fc /?.** (3): `fc /lb` `fc /off` `fc /t`
- **مفيش مثال رسمي بيستخدمه: في comp /?.** (2): `comp /a`✓ `comp /off`
- **مفيش مثال رسمي بيستخدمه: في certutil /?.** (46): `certutil -admin` `certutil -anonymous` `certutil -cert` `certutil -clientcertificate` `certutil -config` `certutil -csp` `certutil -dc` `certutil -enterprise` `certutil -f` `certutil -generatesstfromwu` `certutil -gmt` `certutil -grouppolicy` `certutil -idispatch` `certutil -kerberos` `certutil -location` `certutil -mt` `certutil -nocr` `certutil -nocrlf` `certutil -nullsign` `certutil -oldpfx` `certutil -out` `certutil -p` `certutil -pin` `certutil -policyserver` `certutil -privatekey` `certutil -protect` `certutil -protectto` `certutil -restrict` `certutil -reverse` `certutil -seconds` `certutil -service` `certutil -sid` `certutil -silent` `certutil -split` `certutil -sslpolicy` `certutil -symkeyalg` `certutil -syncwithwu` `certutil -t` `certutil -unicode` `certutil -unicodetext` `certutil -urlfetch` `certutil -user` `certutil -username` `certutil -ut` `certutil -v` `certutil -v1`
- **تشغيل الأمر على جهاز تاني بيوزر وباسورد: محتاج شبكة شركة ودومين.** (35): `tasklist /s` `tasklist /u` `tasklist /p` `taskkill /s` `taskkill /u` `taskkill /p` `schtasks /s`✓ `schtasks /u` `schtasks /p` `schtasks /ru` `schtasks /rp` `waitfor /s` `waitfor /u` `waitfor /p` `getmac /s` `getmac /u` `getmac /p` `setx /s` `setx /u` `setx /p` `systeminfo /s` `systeminfo /u` `systeminfo /p` `takeown /s` `takeown /u` `takeown /p` `gpresult /s` `gpresult /u` `gpresult /p` `driverquery /s` `driverquery /u` `driverquery /p` `eventcreate /s` `eventcreate /u` `eventcreate /p`
- **مفيش مثال رسمي بيستخدمه: في start /?.** (3): `start /i` `start /node` `start /machine`
- **مفيش مثال رسمي بيستخدمه: في schtasks /?.** (17): `schtasks /ri` `schtasks /rl` `schtasks /du`✓ `schtasks /sd` `schtasks /ed` `schtasks /enable` `schtasks /disable` `schtasks /z` `schtasks /d` `schtasks /m` `schtasks /i` `schtasks /ec` `schtasks /np` `schtasks /xml`✓ `schtasks /v1` `schtasks /delay` `schtasks /hresult`
- **مفيش مثال رسمي بيستخدمه: في shutdown /?.** (4): `shutdown /sg` `shutdown /g` `shutdown /p` `shutdown /fw`✓
- **مفيش مثال رسمي بيستخدمه: في ipconfig /?.** (2): `ipconfig /release6` `ipconfig /renew6`
- **مفيش مثال رسمي بيستخدمه: في ping /?.** (5): `ping /v` `ping /r` `ping /s` `ping /j` `ping /k`
- **مفيش مثال رسمي بيستخدمه: في tracert /?.** (2): `tracert /r` `tracert /s`
- **مفيش مثال رسمي بيستخدمه: في pathping /?.** (5): `pathping /g` `pathping /w` `pathping /i` `pathping /4` `pathping /6`
- **مفيش مثال رسمي بيستخدمه: في nslookup /?.** (1): `nslookup /help`
- **مفيش مثال رسمي بيستخدمه: في arp /?.** (2): `arp -g` `arp -v`
- **مفيش مثال رسمي بيستخدمه: في route /?.** (1): `route /f`
- **مفيش مثال رسمي بيستخدمه: في netsh /?.** (6): `netsh -a` `netsh -c` `netsh -r` `netsh -u` `netsh -p` `netsh -f`
- **مفيش مثال رسمي بيستخدمه: في mstsc /?.** (10): `mstsc /g` `mstsc /public` `mstsc /multimon`✓ `mstsc /l` `mstsc /restrictedadmin` `mstsc /remoteguard` `mstsc /prompt`✓ `mstsc /shadow` `mstsc /control` `mstsc /noconsentprompt`
- **مفيش مثال رسمي بيستخدمه: في doskey /?.** (2): `doskey /insert` `doskey /overstrike`
- **مفيش مثال رسمي بيستخدمه: في mode /?.** (1): `mode /status`
- **مفيش مثال رسمي بيستخدمه: في icacls /?.** (5): `icacls /l` `icacls /findsid` `icacls /verify` `icacls /substitute` `icacls /inheritancelevel`
- **مفيش مثال رسمي بيستخدمه: في gpresult /?.** (1): `gpresult /f`
- **مفيش مثال رسمي بيستخدمه: في gpupdate /?.** (4): `gpupdate /wait` `gpupdate /logoff` `gpupdate /boot` `gpupdate /sync`
- **مفيش مثال رسمي بيستخدمه: في if /?.** (1): `if /i`✓
- **مفيش مثال رسمي بيستخدمه: في chkdsk /?.** (9): `chkdsk /v` `chkdsk /l` `chkdsk /b` `chkdsk /forceofflinefix` `chkdsk /perf` `chkdsk /sdcleanup` `chkdsk /offlinescanandfix` `chkdsk /freeorphanedchains` `chkdsk /markclean`
- **مفيش مثال رسمي بيستخدمه: في sfc /?.** (1): `sfc /offlogfile`
- **مفيش مثال رسمي بيستخدمه: في defrag /?.** (8): `defrag /b` `defrag /d` `defrag /e` `defrag /g` `defrag /i` `defrag /k` `defrag /t` `defrag /x`
- **مفيش مثال رسمي بيستخدمه: في cleanmgr /?.** (4): `cleanmgr /d` `cleanmgr /lowdisk` `cleanmgr /verylowdisk` `cleanmgr /autoclean`
- **مفيش مثال رسمي بيستخدمه: في powercfg /?.** (25): `powercfg /query` `powercfg /queryaltitudes` `powercfg /changename` `powercfg /duplicatescheme` `powercfg /delete` `powercfg /deletesetting` `powercfg /getactivescheme` `powercfg /setacvalueindex` `powercfg /setdcvalueindex` `powercfg /import` `powercfg /export` `powercfg /aliases` `powercfg /getsecuritydescriptor` `powercfg /setsecuritydescriptor` `powercfg /availablesleepstates` `powercfg /devicequery` `powercfg /deviceenablewake` `powercfg /devicedisablewake` `powercfg /waketimers` `powercfg /requestsoverride` `powercfg /srumutil` `powercfg /systemsleepdiagnostics` `powercfg /systempowerreport` `powercfg /powerthrottling` `powercfg /provisioningxml`
- **مفيش مثال رسمي بيستخدمه: في pnputil /?.** (1): `pnputil -f`
- **مفيش مثال رسمي بيستخدمه: في winget /?.** (1): `winget -v`
- **مفيش مثال رسمي بيستخدمه: في reg /?.** (8): `reg /reg`✓ `reg /oa` `reg /od` `reg /os` `reg /on` `reg /va` `reg /y` `reg /z`✓
- **مفيش مثال رسمي بيستخدمه: في wevtutil /?.** (20): `wevtutil /e` `wevtutil /i` `wevtutil /lfn` `wevtutil /rt` `wevtutil /ab` `wevtutil /ms` `wevtutil /l` `wevtutil /k` `wevtutil /ca` `wevtutil /gm` `wevtutil /lf` `wevtutil /sq` `wevtutil /bm` `wevtutil /sbm` `wevtutil /ow` `wevtutil /r` `wevtutil /u` `wevtutil /p` `wevtutil /a` `wevtutil /uni`
- **مفيش مثال رسمي بيستخدمه: في format /?.** (22): `format /fs:filesystem` `format /v:label` `format /c` `format /x` `format /r:revision` `format /d` `format /l` `format /a:size` `format /f:size` `format /t:tracks` `format /n:sectors` `format /p:count` `format /s:state` `format /txf:state` `format /i:state` `format /dax` `format /logsize` `format /norepairlogs` `format /notrim` `format /devdrv` `format /sha256checksums` `format /y`
- **مفيش مثال رسمي بيستخدمه: في msinfo32 /?.** (4): `msinfo32 /pch` `msinfo32 /report` `msinfo32 /computer` `msinfo32 /category`
- **مفيش مثال رسمي بيستخدمه: في msiexec /?.** (39): `msiexec /a` `msiexec /ju` `msiexec /jm` `msiexec /j` `msiexec /quiet` `msiexec /qn+` `msiexec /qb` `msiexec /qb+` `msiexec /qr` `msiexec /qf` `msiexec /promptrestart` `msiexec /forcerestart` `msiexec /li` `msiexec /lw` `msiexec /le` `msiexec /la` `msiexec /lr` `msiexec /lu` `msiexec /lc` `msiexec /lm` `msiexec /lo` `msiexec /lp` `msiexec /lv` `msiexec /lx` `msiexec /l+` `msiexec /l` `msiexec /p` `msiexec /update` `msiexec /package` `msiexec /fp` `msiexec /fo` `msiexec /fe` `msiexec /fd` `msiexec /fc` `msiexec /fa` `msiexec /fu` `msiexec /fm` `msiexec /fs` `msiexec /fv`
- **نادر جدًا: 2>&1 بيغطي الفكرة.** (1): `تكرار handle للإدخال (<&)`
- **نادر: بيعرف السكربت اتشغّل بدبل كليك ولا من نافذة.** (1): `%CMDCMDLINE%`
- **نادر: Command Extensions شغالة افتراضيًا من ويندوز 2000.** (1): `%CMDEXTVERSION%`
- **سيرفرات فيها كذا معالج NUMA.** (1): `%HIGHESTNUMANODENUMBER%`
- **عمليات البتات نادرة في batch.** (1): `set /a: << >> & | ^ ~ !`
- **الأسامي القصيرة 8.3: نادر.** (1): `%~s (الاسم القصير)`
- **Command Extensions شغالة افتراضيًا.** (1): `if cmdextversion`
- **شغالة افتراضيًا.** (1): `setlocal enableextensions`

✓ = مستبعد من المنهج بس مشروح في الكورس برضه.

