# منهج bash والترمنال (bash): 404 من 758 بند متغطي (53٪)

اتبنى 2026-12-23 من: [GNU Bash Reference Manual (5.3)](https://www.gnu.org/software/bash/manual/bash.html)، [GNU Coreutils manual](https://www.gnu.org/software/coreutils/manual/coreutils.html)، [POSIX.1-2024: Shell Command Language و Utilities](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html)، [man pages (Ubuntu 24.04)](https://manpages.ubuntu.com/manpages/noble/). الكورس فيه 204 درس. الملف ده بيتولّد بـ `node tools/syllabus.js bash --write`، متعدّلوش بإيدك.

| النوع | في المنهج | متغطي | مذكور من غير شرح | ناقص خالص | مستبعد بسبب |
|---|---|---|---|---|---|
| builtins | 49 | 37 | 9 | 3 | 12 |
| برامج | 160 | 128 | 18 | 14 | 42 |
| flags | 314 | 114 | 61 | 139 | 693 |
| متغيرات الشيل | 60 | 25 | 14 | 21 | 63 |
| صيغ (اقتباس وتوسيعات وتوجيه وشروط…) | 175 | 100 | 38 | 37 | 89 |

## builtins: ناقص 12

- **التنقل والمجلدات** ناقص: `popd` `pushd`. مذكور من غير شرح: `dirs` (1)
- **العمليات والـ jobs** ناقص: `ulimit`. مذكور من غير شرح: `disown` (2)
- **الـ history والإكمال** مذكور من غير شرح: `complete` (3)
- **تشغيل الأوامر** مذكور من غير شرح: `eval` (5) `hash` (1)
- **الشروط واللوب** مذكور من غير شرح: `false` (22) `true` (26)
- **المتغيرات والبيئة** مذكور من غير شرح: `readonly` (2) `unalias` (1)

## برامج: ناقص 32

- **ملفات وفولدرات** ناقص: `realpath` `shred`. مذكور من غير شرح: `rmdir` (1) `readlink` (5) `truncate` (5)
- **قراءة الملفات** ناقص: `nl`. مذكور من غير شرح: `tac` (1) `od` (10)
- **البحث** ناقص: `locate` `whereis`
- **معالجة النصوص** ناقص: `paste` `fold` `shuf` `numfmt` `iconv`. مذكور من غير شرح: `join` (1) `column` (1) `seq` (19)
- **الهاش والترميز** ناقص: `base64` `cksum`. مذكور من غير شرح: `sha1sum` (1)
- **الضغط** ناقص: `xz`. مذكور من غير شرح: `gzip` (10) `gunzip` (1)
- **الشيل والسكربت** ناقص: `mkfifo`. مذكور من غير شرح: `yes` (10) `expr` (1)
- **الصلاحيات واليوزرز** مذكور من غير شرح: `who` (1)
- **العمليات والخدمات** مذكور من غير شرح: `pgrep` (11) `killall` (3) `printenv` (1)
- **الجهاز والمساحة** مذكور من غير شرح: `uname` (2)

## flags: ناقص 200

- **ls** ناقص: `ls -b --escape` `ls -D --dired` `ls -g` `ls -I --ignore` `ls --time-style`. مذكور من غير شرح: `ls -A --almost-all` (5) `ls -F --classify` (2) `ls -o` (1) `ls -r --reverse` (2) `ls -R --recursive` (3) `ls -1` (4)
- **cp** ناقص: `cp --backup` `cp -f --force` `cp -H` `cp -L --dereference` `cp --preserve` `cp --parents` `cp -u` `cp -v --verbose`. مذكور من غير شرح: `cp -a --archive` (1) `cp -n --no-clobber` (1) `cp -p` (1) `cp -t --target-directory` (1)
- **mv** ناقص: `mv -t --target-directory` `mv -u` `mv -v --verbose`. مذكور من غير شرح: `mv -f --force` (1) `mv -i --interactive` (1) `mv -n --no-clobber` (3)
- **rm** ناقص: `rm -d --dir` `rm -v --verbose`
- **ln** ناقص: `ln -r --relative` `ln -t --target-directory` `ln -v --verbose`. مذكور من غير شرح: `ln -n --no-dereference` (4)
- **touch** ناقص: `touch -a`. مذكور من غير شرح: `touch -c --no-create` (1) `touch -d --date` (9) `touch -r --reference` (1) `touch -t` (3)
- **cat** ناقص: `cat -n --number`. مذكور من غير شرح: `cat -A --show-all` (13)
- **tail** ناقص: `tail -c --bytes` `tail --pid`
- **wc** ناقص: `wc --files0-from` `wc -w --words`. مذكور من غير شرح: `wc -c --bytes` (6) `wc -m --chars` (1) `wc -L --max-line-length` (1)
- **sort** ناقص: `sort -b --ignore-leading-blanks` `sort -V --version-sort` `sort -c --check` `sort -m --merge` `sort -s --stable` `sort -S --buffer-size` `sort --parallel` `sort -z --zero-terminated`. مذكور من غير شرح: `sort -d --dictionary-order` (2) `sort -k --key` (3) `sort -o --output` (1) `sort -t --field-separator` (2)
- **uniq** ناقص: `uniq -f --skip-fields` `uniq -i --ignore-case` `uniq -s --skip-chars` `uniq -u --unique`. مذكور من غير شرح: `uniq -d --repeated` (1)
- **cut** ناقص: `cut -b --bytes` `cut -n` `cut --complement`. مذكور من غير شرح: `cut -c --characters` (1)
- **chmod** ناقص: `chmod -v --verbose`. مذكور من غير شرح: `chmod -c --changes` (1) `chmod --reference` (2)
- **chown** ناقص: `chown --from` `chown --reference`. مذكور من غير شرح: `chown -h --no-dereference` (1)
- **df** ناقص: `df -k` `df --output`. مذكور من غير شرح: `df -i --inodes` (2)
- **du** ناقص: `du -0 --null` `du -a --all` `du --apparent-size` `du -c --total` `du --inodes` `du -t --threshold` `du --exclude` `du -x --one-file-system`. مذكور من غير شرح: `du -d --max-depth` (1)
- **date** ناقص: `date -I --iso-8601` `date -R --rfc-email` `date --rfc-3339` `date -s --set`. مذكور من غير شرح: `date -r --reference` (2) `date -u --utc --universal` (1)
- **stat** ناقص: `stat --printf` `stat -t --terse`. مذكور من غير شرح: `stat -f --file-system` (6)
- **seq** ناقص: `seq -f --format` `seq -s --separator` `seq -w --equal-width`
- **grep** ناقص: `grep -P --perl-regexp` `grep -e --regexp` `grep -f --file` `grep -z --null-data` `grep -H --with-filename` `grep -R --dereference-recursive` `grep --include` `grep --exclude` `grep -L --files-without-match` `grep -B --before-context` `grep -C --context`. مذكور من غير شرح: `grep -w --word-regexp` (2) `grep -s --no-messages` (1) `grep -m --max-count` (1) `grep -h --no-filename` (2) `grep -l --files-with-matches` (2) `grep -A --after-context` (3)
- **sed** ناقص: `sed -f --file` `sed -s --separate` `sed -z --null-data`. مذكور من غير شرح: `sed -e --expression` (1) `sed -E -r --regexp-extended` (1)
- **awk** ناقص: `awk -f --file` `awk -v --assign`
- **find** ناقص: `find -print` `find -mount` `find -atime` `find -iname` `find -execdir` `find -ok` `find -L`. مذكور من غير شرح: `find -newer` (1) `find -mindepth` (2) `find -empty` (1) `find -mmin` (1) `find -user` (1) `find -exec` (7) `find -printf` (2) `find -prune` (1)
- **xargs** ناقص: `xargs -d --delimiter` `xargs -E` `xargs -x --exit`
- **tar** ناقص: `tar -p --preserve-permissions --same-permissions` `tar -j --bzip2` `tar -J --xz` `tar --warning`. مذكور من غير شرح: `tar --exclude` (1) `tar -a --auto-compress` (1)
- **curl** ناقص: `curl --compressed` `curl --connect-timeout` `curl -b --cookie` `curl -c --cookie-jar` `curl --data-urlencode` `curl -F --form` `curl -G --get` `curl -k --insecure` `curl --json` `curl -Z --parallel` `curl -x --proxy` `curl -e --referer` `curl -v --verbose`
- **ssh** ناقص: `ssh -A` `ssh -C` `ssh -D` `ssh -F` `ssh -i` `ssh -J` `ssh -l` `ssh -q` `ssh -R` `ssh -T` `ssh -t` `ssh -X`. مذكور من غير شرح: `ssh -o` (2) `ssh -v` (1)
- **ps** ناقص: `ps -A` `ps -C` `ps -q` `ps -U` `ps -u` `ps -F` `ps -j` `ps -l` `ps -M` `ps -y` `ps --forest` `ps -H` `ps -L`. مذكور من غير شرح: `ps -f` (2)
- **diff** ناقص: `diff -y` `diff -w` `diff -B` `diff -i` `diff -N` `diff --color` `diff -c`
- **mkdir** مذكور من غير شرح: `mkdir -m --mode` (1) `mkdir -v --verbose` (1)
- **head** مذكور من غير شرح: `head -c --bytes` (8)
- **tr** مذكور من غير شرح: `tr -c -C --complement` (3)

## متغيرات الشيل: ناقص 35

- **المتغيرات الخاصة (Special Parameters)** ناقص: `$-`. مذكور من غير شرح: `$_` (1)
- **السكربت والـ debugging** ناقص: `BASH_ENV` `BASH_LINENO` `BASH_SUBSHELL` `BASH_VERSINFO` `BASH_VERSION`. مذكور من غير شرح: `BASH_XTRACEFD` (1)
- **متغيرات الشيل** ناقص: `BASHPID` `CDPATH` `COLUMNS` `DIRSTACK` `EPOCHREALTIME` `EPOCHSECONDS` `GROUPS` `HOSTNAME` `MAPFILE` `OSTYPE` `SHLVL` `SRANDOM` `TIMEFORMAT` `TMOUT`. مذكور من غير شرح: `OLDPWD` (1) `OPTARG` (2) `PPID` (2) `RANDOM` (1) `REPLY` (1) `SECONDS` (2) `TMPDIR` (3) `UID` (10)
- **الـ history** ناقص: `HISTIGNORE`. مذكور من غير شرح: `HISTCONTROL` (2) `HISTTIMEFORMAT` (1)
- **اللغة والـ locale** مذكور من غير شرح: `LC_COLLATE` (1)
- **الـ prompt** مذكور من غير شرح: `PROMPT_DIRTRIM` (1)

## صيغ (اقتباس وتوسيعات وتوجيه وشروط…): ناقص 75

- **التوسيعات (Shell Expansions)** ناقص: `quote removal (ترتيب التوسيعات)`. مذكور من غير شرح: `extglob: ?() *() +() @() !()` (3) `** (globstar)` (2)
- **التوجيه (Redirections)** ناقص: `/dev/tcp/host/port`. مذكور من غير شرح: `&> و &>> (الخرج والأخطاء)` (1) `here string <<<` (3) `/dev/stdin و /dev/stdout و /dev/stderr و /dev/fd/N` (4)
- **الحساب (Shell Arithmetic)** ناقص: `cond ? a : b و += جوه (( ))`
- **الـ directory stack** ناقص: `الـ directory stack: pushd و popd و dirs`
- **الـ history expansion** ناقص: `^old^new`
- **parameter expansion** ناقص: `${!prefix*}` `${parameter,pattern}`. مذكور من غير شرح: `${parameter:+word}` (1) `${parameter^pattern}` (1) `${parameter^^pattern}` (1)
- **الشروط: test و [ ] و [[ ]]** ناقص: `-h file` `-p file` `-w file` `-x file` `-O file` `-S file` `file1 -ef file2` `file1 -ot file2` `arg1 -le arg2`. مذكور من غير شرح: `-r file` (1) `-t fd` (3) `-L file` (1) `file1 -nt file2` (1) `-z string` (2) `string1 == string2` (3) `string1 != string2` (3) `string1 < string2` (1) `string1 > string2` (1) `arg1 -ne arg2` (5) `arg1 -lt arg2` (1) `arg1 -gt arg2` (5) `arg1 -ge arg2` (7)
- **set (إعدادات الشيل)** ناقص: `set -m` `set -n` `set -o histexpand` `set -o monitor` `set -o noexec` `set -o posix` `set -o verbose` `set -o vi` `set -v` `set -C` `set -E` `set -H`. مذكور من غير شرح: `set -f` (1) `set -o errtrace` (1) `set -o noglob` (1)
- **shopt** ناقص: `shopt autocd` `shopt cdspell` `shopt checkwinsize` `shopt cmdhist` `shopt expand_aliases` `shopt extglob` `shopt failglob` `shopt inherit_errexit` `shopt nocasematch`. مذكور من غير شرح: `shopt dotglob` (1) `shopt globstar` (2) `shopt histappend` (1) `shopt lastpipe` (1)
- **الأوامر (Shell Commands)** مذكور من غير شرح: `|& (الخرج والأخطاء في pipe)` (2) `time (قياس وقت أمر)` (6)
- **اللوب (Looping Constructs)** مذكور من غير شرح: `until` (5) `for (( ; ; )) (عدّاد بطريقة C)` (2)
- **الشروط (Conditional Constructs)** مذكور من غير شرح: `case: ;& و ;;& (الكمّل للي بعده)` (3) `[[ ]] (الشرط بتاع bash)` (185)
- **تشغيل الأوامر** مذكور من غير شرح: `الإشارات: SIGINT و SIGTERM و SIGHUP و SIGKILL` (6)
- **ملفات البداية (Startup Files)** مذكور من غير شرح: `login shell: ~/.bash_profile و ~/.profile` (4)
- **الـ prompt** مذكور من غير شرح: `ألوان الـ prompt: \[ \] و \e[..m` (1)
- **الـ jobs (Job Control)** مذكور من غير شرح: `disown و huponexit` (2)

## مستبعد أوتوماتيك (من حالة المرجع)

- **إعداد readline: ~/.inputrc ومش للكورس.** (1): `bind`
- **بينادي الـ builtin لو فيه function بنفس الاسم: نادر.** (1): `builtin`✓
- **لأدوات الـ debugging: BASH_SOURCE و FUNCNAME و LINENO بيغطّوا الفكرة.** (1): `caller`
- **جزء من البرمجة المتقدمة للإكمال (complete).** (1): `compopt`
- **بيقفل أو يحمّل builtins: نادر جدًا.** (1): `enable`
- **محرر الـ history القديم: Ctrl+R و history و !! بيغطّوه.** (1): `fc`
- **قديم: $(( )) و (( )) بيعملوا نفس الحاجة وأوضح.** (1): `let`
- **زي exit في login shell.** (1): `logout`
- **اسم تاني لـ mapfile.** (1): `readarray`
- **بيوقّف الشيل نفسه: نادر.** (1): `suspend`
- **وقت الشيل وأولاده: time بيغطيه.** (1): `times`
- **اسم قديم لـ declare (الدليل بيقول كده): declare بيغطيه.** (1): `typeset`
- **نفس test: بيتشرح كـ builtin.** (1): `[`✓
- **زي uname -m.** (1): `arch`
- **sha256sum بيغطي الفكرة.** (4): `b2sum` `sha224sum` `sha384sum` `sha512sum`
- **base64 بيغطي الفكرة.** (2): `base32` `basenc`
- **SELinux: مش على أوبونتو افتراضيًا.** (2): `chcon` `runcon`
- **بيغيّر الـ root للعملية: إنقاذ نظام وبناء صور، Docker بيغطي الفكرة.** (1): `chroot`
- **split و awk بيغطّوه.** (1): `csplit`
- **زي ls -C -b: ls بيغطيه.** (1): `dir`
- **بيتشرح جوه درس LS_COLORS (متغير مش أمر لوحده).** (1): `dircolors`✓
- **الشيل بيستخدم الـ builtin echo: بيتشرح هناك.** (1): `echo`✓
- **بيحوّل tabs لمسافات: نادر، و sed و column بيغطّوه.** (1): `expand`
- **تحليل أعداد لعوامل: مش شغل ترمنال.** (1): `factor`
- **الـ builtin false بيتشرح.** (1): `false`
- **تنسيق فقرات نص: fold بيغطي الفكرة.** (1): `fmt`
- **رقم قديم للجهاز: مش مستخدم.** (1): `hostid`
- **cp + chmod + chown في أمر: للـ Makefiles والحزم.** (1): `install`
- **ln من غير خيارات: ln بيغطيه.** (1): `link`✓
- **whoami بيغطيه.** (1): `logname`
- **اسم تاني لـ md5sum.** (1): `md5sum.textutils`
- **ملفات أجهزة: للنظام نفسه.** (1): `mknod`
- **بيفحص اسم ملف ينفع على أنظمة تانية: نادر.** (1): `pathchk`
- **who بيغطيه.** (2): `pinky` `users`✓
- **تقسيم صفحات للطباعة: مهجور.** (1): `pr`
- **الـ builtin printf بيتشرح.** (1): `printf`✓
- **فهرس permuted: أكاديمي.** (1): `ptx`
- **الـ builtin pwd بيتشرح.** (1): `pwd`✓
- **بيغيّر buffering الخرج: حالة خاصة (grep --line-buffered أوضح).** (1): `stdbuf`
- **إعدادات الترمنال الخام: نادر، و reset بيصلّح.** (1): `stty`
- **checksum قديم: sha256sum مكانه.** (1): `sum`
- **الـ builtin test بيتشرح.** (1): `test`✓
- **الـ builtin true بيتشرح.** (1): `true`
- **ترتيب topological: أكاديمي.** (1): `tsort`
- **اسم الترمنال: نادر.** (1): `tty`
- **عكس expand: نادر.** (1): `unexpand`
- **rm لملف واحد: rm بيغطيه.** (1): `unlink`
- **زي ls -l -b: ls بيغطيه.** (1): `vdir`
- **مفيش مثال رسمي بيستخدمه: في ls --help.** (38): `ls --author` `ls --block-size` `ls -B --ignore-backups` `ls -c` `ls -C` `ls -f` `ls --file-type` `ls --format` `ls --full-time` `ls --group-directories-first` `ls -G --no-group` `ls --si` `ls -H --dereference-command-line` `ls --dereference-command-line-symlink-to-dir` `ls --hide` `ls --hyperlink` `ls --indicator-style` `ls -k --kibibytes` `ls -L --dereference` `ls -m` `ls -n --numeric-uid-gid` `ls -N --literal` `ls -q --hide-control-chars` `ls --show-control-chars` `ls -Q --quote-name` `ls --quoting-style` `ls -s --size` `ls --sort` `ls --time` `ls -T --tabsize` `ls -u` `ls -U` `ls -v` `ls -w --width` `ls -x` `ls -X` `ls -Z --context` `ls --zero`
- **مفيش مثال رسمي بيستخدمه: في cp --help.** (19): `cp --attributes-only` `cp -b` `cp --copy-contents` `cp -d` `cp --debug` `cp -l --link` `cp -P --no-dereference` `cp --no-preserve` `cp --reflink` `cp --remove-destination` `cp --sparse` `cp --strip-trailing-slashes` `cp -s --symbolic-link` `cp -S --suffix` `cp -T --no-target-directory` `cp --update` `cp -x --one-file-system` `cp -Z` `cp --context`
- **مفيش مثال رسمي بيستخدمه: في mv --help.** (9): `mv --backup` `mv -b` `mv --debug` `mv --no-copy` `mv --strip-trailing-slashes` `mv -S --suffix` `mv -T --no-target-directory` `mv --update` `mv -Z --context`
- **مفيش مثال رسمي بيستخدمه: في rm --help.** (5): `rm -I` `rm --interactive` `rm --one-file-system` `rm --no-preserve-root` `rm --preserve-root`
- **مفيش مثال رسمي بيستخدمه: في mkdir --help.** (2): `mkdir -Z` `mkdir --context`
- **مفيش مثال رسمي بيستخدمه: في ln --help.** (8): `ln --backup` `ln -b` `ln -d -F --directory` `ln -i --interactive` `ln -L --logical` `ln -P --physical` `ln -S --suffix` `ln -T --no-target-directory`
- **مفيش مثال رسمي بيستخدمه: في touch --help.** (4): `touch -f` `touch -h --no-dereference` `touch -m` `touch --time`
- **مفيش مثال رسمي بيستخدمه: في cat --help.** (8): `cat -b --number-nonblank` `cat -e` `cat -E --show-ends` `cat -s --squeeze-blank` `cat -t` `cat -T --show-tabs` `cat -u` `cat -v --show-nonprinting`
- **مفيش مثال رسمي بيستخدمه: في head --help.** (3): `head -q --quiet --silent` `head -v --verbose` `head -z --zero-terminated`
- **مفيش مثال رسمي بيستخدمه: في tail --help.** (6): `tail --max-unchanged-stats` `tail -q --quiet --silent` `tail --retry` `tail -s --sleep-interval` `tail -v --verbose` `tail -z --zero-terminated`
- **مفيش مثال رسمي بيستخدمه: في wc --help.** (1): `wc --total`
- **مفيش مثال رسمي بيستخدمه: في sort --help.** (11): `sort -g --general-numeric-sort` `sort -i --ignore-nonprinting` `sort -M --month-sort` `sort -R --random-sort` `sort --random-source` `sort --sort` `sort --batch-size` `sort --compress-program` `sort --debug` `sort --files0-from` `sort -T --temporary-directory`
- **مفيش مثال رسمي بيستخدمه: في uniq --help.** (5): `uniq -D` `uniq --all-repeated` `uniq --group` `uniq -z --zero-terminated` `uniq -w --check-chars`
- **مفيش مثال رسمي بيستخدمه: في cut --help.** (4): `cut -s --only-delimited` `cut --output-delimiter` `cut -z --zero-terminated` `cut -M`
- **مفيش مثال رسمي بيستخدمه: في tr --help.** (1): `tr -t --truncate-set1`
- **مفيش مثال رسمي بيستخدمه: في tee --help.** (3): `tee -i --ignore-interrupts` `tee -p` `tee --output-error`
- **مفيش مثال رسمي بيستخدمه: في chmod --help.** (3): `chmod -f --silent --quiet` `chmod --no-preserve-root` `chmod --preserve-root`
- **مفيش مثال رسمي بيستخدمه: في chown --help.** (9): `chown -c --changes` `chown -f --silent --quiet` `chown -v --verbose` `chown --dereference` `chown --no-preserve-root` `chown --preserve-root` `chown -H` `chown -L` `chown -P`
- **مفيش مثال رسمي بيستخدمه: في df --help.** (10): `df -a --all` `df -B --block-size` `df -H --si` `df -l --local` `df --no-sync` `df --sync` `df --total` `df -t --type` `df -x --exclude-type` `df -v`
- **مفيش مثال رسمي بيستخدمه: في du --help.** (15): `du -B --block-size` `du -b --bytes` `du -D --dereference-args` `du --files0-from` `du -H` `du -k` `du -L --dereference` `du -l --count-links` `du -m` `du -P --no-dereference` `du -S --separate-dirs` `du --si` `du --time` `du --time-style` `du -X --exclude-from`
- **مفيش مثال رسمي بيستخدمه: في date --help.** (3): `date --debug` `date -f --file` `date --resolution`
- **مفيش مثال رسمي بيستخدمه: في stat --help.** (2): `stat -L --dereference` `stat --cached`
- **مفيش مثال رسمي بيستخدمه: في grep --help.** (17): `grep -G --basic-regexp` `grep --no-ignore-case` `grep -b --byte-offset` `grep --line-buffered` `grep --label` `grep --binary-files` `grep -a --text` `grep -I` `grep -d --directories` `grep -D --devices` `grep --exclude-from` `grep -T --initial-tab` `grep -Z --null` `grep --group-separator` `grep --no-group-separator` `grep --colour` `grep -U --binary`
- **مفيش مثال رسمي بيستخدمه: في sed --help.** (6): `sed --debug` `sed --follow-symlinks` `sed -l --line-length` `sed --posix` `sed --sandbox` `sed -u --unbuffered`
- **مفيش مثال رسمي بيستخدمه: في awk --help.** (23): `awk -b --characters-as-bytes` `awk -c --traditional` `awk -C --copyright` `awk -d --dump-variables` `awk -D --debug` `awk -e --source` `awk -E --exec` `awk -g --gen-pot` `awk -i --include` `awk -I --trace` `awk -l --load` `awk -L --lint` `awk -M --bignum` `awk -N --use-lc-numeric` `awk -n --non-decimal-data` `awk -o --pretty-print` `awk -O --optimize` `awk -p --profile` `awk -P --posix` `awk -r --re-interval` `awk -s --no-optimize` `awk -S --sandbox` `awk -t --lint-old`
- **مفيش مثال رسمي بيستخدمه: في find --help.** (47): `find -follow` `find -daystart` `find -regextype` `find -d`✓ `find -depth` `find -ignore_readdir_race` `find -noignore_readdir_race` `find -noleaf` `find -n` `find -amin` `find -anewer` `find -cmin` `find -cnewer` `find -ctime` `find -executable` `find -false` `find -fstype` `find -gid` `find -group` `find -ilname` `find -inum` `find -ipath` `find -iregex` `find -iwholename` `find -links` `find -lname` `find -newerXY` `find -nogroup` `find -nouser` `find -readable` `find -regex` `find -samefile` `find -true` `find -uid` `find -used` `find -wholename` `find -writable` `find -xtype` `find -context` `find -fls` `find -fprint` `find -fprint0` `find -fprintf` `find -ls` `find -okdir` `find -quit` `find -a`
- **مفيش مثال رسمي بيستخدمه: في xargs --help.** (7): `xargs -a --arg-file` `xargs -e --eof` `xargs -l` `xargs -o --open-tty` `xargs --process-slot-var` `xargs -s --max-chars`✓ `xargs --show-limits`
- **مفيش مثال رسمي بيستخدمه: في tar --help.** (142): `tar -A --catenate --concatenate` `tar --delete` `tar -d --diff --compare` `tar -r --append` `tar --test-label` `tar -u --update` `tar --check-device` `tar -g --listed-incremental` `tar -G --incremental` `tar --hole-detection` `tar --ignore-failed-read` `tar --level` `tar --no-check-device` `tar --no-seek` `tar -n --seek` `tar --occurrence` `tar --sparse-version` `tar -S --sparse` `tar --add-file` `tar --exclude-backups` `tar --exclude-caches` `tar --exclude-caches-all` `tar --exclude-caches-under` `tar --exclude-ignore` `tar --exclude-ignore-recursive` `tar --exclude-tag` `tar --exclude-tag-all` `tar --exclude-tag-under` `tar --exclude-vcs` `tar --exclude-vcs-ignores` `tar --no-null` `tar --no-recursion` `tar --no-unquote` `tar --no-verbatim-files-from` `tar --null` `tar --recursion` `tar -T --files-from` `tar --unquote` `tar --verbatim-files-from` `tar -X --exclude-from` `tar --anchored` `tar --ignore-case` `tar --no-anchored` `tar --no-ignore-case` `tar --no-wildcards` `tar --no-wildcards-match-slash` `tar --wildcards` `tar --wildcards-match-slash` `tar --keep-directory-symlink` `tar --keep-newer-files` `tar -k --keep-old-files` `tar --no-overwrite-dir` `tar --one-top-level` `tar --overwrite` `tar --overwrite-dir` `tar --recursive-unlink` `tar --remove-files` `tar --skip-old-files` `tar -U --unlink-first` `tar -W --verify` `tar --ignore-command-error` `tar --no-ignore-command-error` `tar -O --to-stdout` `tar --to-command` `tar --atime-preserve` `tar --clamp-mtime` `tar --delay-directory-restore` `tar --group` `tar --group-map` `tar --mode` `tar --mtime` `tar -m --touch` `tar --no-delay-directory-restore` `tar --no-same-owner` `tar --no-same-permissions` `tar --numeric-owner` `tar --owner` `tar --owner-map` `tar --same-owner` `tar --sort` `tar -s --preserve-order --same-order` `tar --acls` `tar --no-acls` `tar --no-selinux` `tar --no-xattrs` `tar --selinux` `tar --xattrs` `tar --xattrs-exclude` `tar --xattrs-include` `tar --force-local` `tar -F --info-script --new-volume-script` `tar -L --tape-length` `tar -M --multi-volume` `tar --rmt-command` `tar --rsh-command` `tar --volno-file` `tar -b --blocking-factor` `tar -B --read-full-records` `tar -i --ignore-zeros` `tar --record-size` `tar -H --format` `tar --old-archive --portability` `tar --pax-option` `tar --posix` `tar -V --label` `tar -I --use-compress-program` `tar --lzip` `tar --lzma` `tar --lzop` `tar --no-auto-compress` `tar --zstd` `tar -Z --compress --uncompress` `tar --backup` `tar --hard-dereference` `tar -h --dereference` `tar -K --starting-file` `tar --newer-mtime` `tar -N --newer --after-date` `tar --one-file-system` `tar -P --absolute-names` `tar --suffix` `tar --strip-components` `tar --transform --xform` `tar --checkpoint` `tar --checkpoint-action` `tar --full-time` `tar --index-file` `tar -l --check-links` `tar --no-quote-chars` `tar --quote-chars` `tar --quoting-style` `tar -R --block-number` `tar --show-defaults` `tar --show-omitted-dirs` `tar --show-snapshot-field-ranges` `tar --show-transformed-names --show-stored-names` `tar --totals` `tar --utc` `tar -w --interactive --confirmation` `tar -o` `tar --restrict` `tar --usage`
- **متخصص (بروتوكولات وشهادات وبروكسي وإعدادات TLS): في curl --help all.** (217): `curl --abstract-unix-socket` `curl --alt-svc` `curl --anyauth` `curl -a --append` `curl --aws-sigv4` `curl --basic` `curl --ca-native` `curl --cacert` `curl --capath` `curl -E --cert` `curl --cert-status` `curl --cert-type` `curl --ciphers` `curl --compressed-ssh` `curl -K --config`✓ `curl --connect-to` `curl --create-dirs` `curl --create-file-mode` `curl --crlf` `curl --crlfile` `curl --curves` `curl --data-ascii` `curl --data-binary` `curl --data-raw` `curl --delegation` `curl --digest` `curl -q --disable` `curl --disable-eprt` `curl --disable-epsv` `curl --disallow-username-in-url` `curl --dns-interface` `curl --dns-ipv4-addr` `curl --dns-ipv6-addr` `curl --dns-servers` `curl --doh-cert-status` `curl --doh-insecure` `curl --doh-url` `curl -D --dump-header` `curl --egd-file` `curl --engine` `curl --etag-compare` `curl --etag-save` `curl --expect100-timeout` `curl --fail-early` `curl --fail-with-body` `curl --false-start` `curl --form-escape` `curl --form-string` `curl --ftp-account` `curl --ftp-alternative-to-user` `curl --ftp-create-dirs` `curl --ftp-method` `curl --ftp-pasv` `curl -P --ftp-port` `curl --ftp-pret` `curl --ftp-skip-pasv-ip` `curl --ftp-ssl-ccc` `curl --ftp-ssl-ccc-mode` `curl --ftp-ssl-control` `curl -g --globoff` `curl --happy-eyeballs-timeout-ms` `curl --haproxy-clientip` `curl --haproxy-protocol` `curl --hostpubmd5` `curl --hostpubsha256` `curl --hsts` `curl -0` `curl --http2` `curl --http2-prior-knowledge` `curl --http3` `curl --http3-only` `curl --ignore-content-length` `curl --interface` `curl --ipfs-gateway` `curl -4 --ipv4` `curl -6 --ipv6` `curl -j --junk-session-cookies` `curl --keepalive-time` `curl --key` `curl --key-type` `curl --krb` `curl --libcurl` `curl --limit-rate`✓ `curl -l --list-only` `curl --local-port` `curl --location-trusted` `curl --login-options` `curl --mail-auth` `curl --mail-from` `curl --mail-rcpt` `curl --mail-rcpt-allowfails` `curl -M --manual` `curl --max-filesize` `curl --max-redirs` `curl --metalink` `curl --negotiate` `curl -n --netrc` `curl --netrc-file` `curl --netrc-optional` `curl --no-alpn` `curl -N --no-buffer` `curl --no-clobber` `curl --no-keepalive` `curl --no-npn` `curl --no-progress-meter` `curl --no-sessionid` `curl --noproxy` `curl --ntlm` `curl --ntlm-wb` `curl --oauth2-bearer` `curl --output-dir` `curl --parallel-immediate` `curl --parallel-max` `curl --pass` `curl --path-as-is` `curl --pinnedpubkey` `curl --post301` `curl --post302` `curl --post303` `curl --preproxy` `curl --proto` `curl --proto-default` `curl --proto-redir` `curl --proxy-anyauth` `curl --proxy-basic` `curl --proxy-ca-native` `curl --proxy-cacert` `curl --proxy-capath` `curl --proxy-cert` `curl --proxy-cert-type` `curl --proxy-ciphers` `curl --proxy-crlfile` `curl --proxy-digest` `curl --proxy-header` `curl --proxy-http2` `curl --proxy-insecure` `curl --proxy-key` `curl --proxy-key-type` `curl --proxy-negotiate` `curl --proxy-ntlm` `curl --proxy-pass` `curl --proxy-pinnedpubkey` `curl --proxy-service-name` `curl --proxy-ssl-allow-beast` `curl --proxy-ssl-auto-client-cert` `curl --proxy-tls13-ciphers` `curl --proxy-tlsauthtype` `curl --proxy-tlspassword` `curl --proxy-tlsuser` `curl --proxy-tlsv1` `curl -U --proxy-user` `curl -p --proxytunnel` `curl --pubkey` `curl -Q --quote` `curl --random-file` `curl -r --range` `curl --rate` `curl --raw` `curl -J --remote-header-name` `curl --remote-name-all` `curl -R --remote-time` `curl --remove-on-error` `curl --request-target` `curl --resolve` `curl --retry-all-errors` `curl --retry-connrefused` `curl --retry-delay` `curl --retry-max-time` `curl --sasl-authzid` `curl --sasl-ir` `curl --service-name` `curl --socks4` `curl --socks4a` `curl --socks5` `curl --socks5-basic` `curl --socks5-gssapi` `curl --socks5-gssapi-nec` `curl --socks5-gssapi-service` `curl --socks5-hostname` `curl -Y --speed-limit` `curl -y --speed-time` `curl --ssl` `curl --ssl-allow-beast` `curl --ssl-auto-client-cert` `curl --ssl-no-revoke` `curl --ssl-reqd` `curl --ssl-revoke-best-effort` `curl -2 --sslv2` `curl -3 --sslv3` `curl --stderr` `curl --styled-output` `curl --suppress-connect-headers` `curl --tcp-fastopen` `curl --tcp-nodelay` `curl -t --telnet-option` `curl --tftp-blksize` `curl --tftp-no-options` `curl -z --time-cond` `curl --tls-max` `curl --tls13-ciphers` `curl --tlsauthtype` `curl --tlspassword` `curl --tlsuser` `curl -1 --tlsv1` `curl --tr-encoding` `curl --trace` `curl --trace-ascii` `curl --trace-config` `curl --trace-ids` `curl --trace-time` `curl --unix-socket` `curl -T --upload-file` `curl --url` `curl --url-query` `curl -B --use-ascii` `curl --variable` `curl --xattr`
- **مفيش مثال رسمي بيستخدمه: في ssh --help.** (27): `ssh -4` `ssh -6` `ssh -a` `ssh -B` `ssh -b` `ssh -c` `ssh -E` `ssh -e` `ssh -G` `ssh -g` `ssh -I` `ssh -K` `ssh -k` `ssh -M` `ssh -m` `ssh -n` `ssh -O` `ssh -P` `ssh -Q` `ssh -S` `ssh -s` `ssh -V` `ssh -W` `ssh -w` `ssh -x` `ssh -Y` `ssh -y`
- **مفيش مثال رسمي بيستخدمه: في ps --help.** (38): `ps -a` `ps -d` `ps --deselect` `ps -N` `ps -G` `ps -g` `ps --Group` `ps --group` `ps --pid` `ps --ppid` `ps --quick-pid` `ps -s` `ps --sid` `ps -t` `ps --tty` `ps --User` `ps --user` `ps -c` `ps --context` `ps --format` `ps -O` `ps -P` `ps --cols` `ps --columns` `ps --cumulative` `ps -D` `ps --date-format` `ps --headers` `ps --lines` `ps --no-headers` `ps --rows` `ps --signames` `ps -w` `ps --width` `ps -m` `ps -T` `ps --info` `ps -V`
- **مش في bash 5.2 (أوبونتو 24.04): جديد في 5.3.** (49): `auto_resume` `BASH_COMPAT` `BASH_MONOSECONDS` `BASH_TRAPSIG` `CHILD_MAX` `COMP_CWORD` `COMP_KEY` `COMP_LINE` `COMP_POINT` `COMP_TYPE` `COMP_WORDS` `COMPREPLY` `COPROC` `EMACS` `ENV`✓ `EXECIGNORE` `FCEDIT` `FIGNORE` `FUNCNAME` `FUNCNEST` `GLOBIGNORE` `GLOBSORT` `histchars` `HOSTFILE` `IGNOREEOF` `INPUTRC` `INSIDE_EMACS` `keymap` `LC_CTYPE` `LC_MESSAGES` `LC_NUMERIC` `LC_TIME` `LINES` `MAIL` `MAILCHECK` `MAILPATH` `PIPESTATUS` `POSIXLY_CORRECT` `PS0` `PS1`✓ `PS2` `READLINE_ARGUMENT` `READLINE_LINE` `READLINE_MARK` `READLINE_POINT` `TEXTDOMAIN` `TEXTDOMAINDIR` `shopt array_expand_once` `shopt bash_source_fullpath`
- **متخصص: في الدليل قسم Shell Variables.** (15): `BASH` `BASH_ALIASES` `BASH_ARGC` `BASH_ARGV` `BASH_ARGV0` `BASH_CMDS` `BASH_COMMAND` `BASH_EXECUTION_STRING` `BASH_LOADABLES_PATH` `BASHOPTS` `HISTCMD` `HOSTTYPE` `MACHTYPE` `OPTERR` `SHELLOPTS`
- **للبرمجة المتقدمة للإكمال (complete -F).** (1): `COMP_WORDBREAKS`
- **لترجمة رسايل السكربت للغات تانية بـ gettext: نادر.** (1): `ترجمة النصوص $"..."`
- **نادر: & و named pipes (mkfifo) و process substitution بيغطّوه.** (1): `coproc`
- **نادر: exec n> و n>&m بيغطّوا الفكرة.** (1): `تحريك fd: n>&m-`
- **نادر: بيشتغل وقت الخروج من login shell.** (1): `~/.bash_logout`
- **للأنظمة اللي بتقفل اليوزر في شيل محدود: نادر.** (1): `الـ restricted shell (rbash)`
- **لتشغيل سكربتات قديمة بسلوك نسخة قديمة: نادر.** (1): `compatibility mode (BASH_COMPAT)`
- **إعداد readline: تخصيص مش أساسي.** (1): `~/.inputrc`
- **لمستخدمي vim بس.** (1): `set -o vi (وضع vi)`
- **نادر: !$ و Alt+. بيغطّوا الفكرة.** (1): `word designators: !:1 و !* و !^`
- **نادر: parameter expansion بيعمل نفس الحاجة في السكربت.** (1): `modifiers: :h و :t و :r و :p`
- **زي ${!prefix*}.** (1): `${!prefix@}`
- **زي ${!name[@]}.** (1): `${!name[*]}`
- **نادر: sed أو ${v#..} بيغطّوه.** (1): `${parameter/#pattern/string}`✓
- **نادر: sed أو ${v%..} بيغطّوه.** (1): `${parameter/%pattern/string}`✓
- **نادر: في help test.** (10): `-a file` `-b file` `-c file` `-g file` `-k file` `-u file` `-G file` `-N file` `-o optname` `-R varname`
- **نادر: في help set.** (21): `set -b` `set -h` `set -k` `set -o braceexpand` `set -o emacs` `set -o functrace` `set -o hashall` `set -o history` `set -o ignoreeof` `set -o keyword` `set -o nolog` `set -o notify` `set -o onecmd` `set -o physical` `set -o privileged` `set -p` `set -r` `set -t` `set -B` `set -P` `set -T`
- **نادر: في help shopt.** (35): `shopt assoc_expand_once` `shopt cdable_vars` `shopt checkhash` `shopt checkjobs` `shopt complete_fullquote` `shopt direxpand` `shopt dirspell` `shopt execfail` `shopt extdebug` `shopt extquote` `shopt force_fignore` `shopt globasciiranges` `shopt globskipdots` `shopt gnu_errfmt` `shopt histreedit` `shopt histverify` `shopt hostcomplete` `shopt huponexit` `shopt interactive_comments` `shopt lithist` `shopt localvar_inherit` `shopt localvar_unset` `shopt login_shell` `shopt mailwarn` `shopt no_empty_cmd_completion` `shopt noexpand_translation` `shopt patsub_replacement` `shopt progcomp` `shopt progcomp_alias` `shopt promptvars` `shopt restricted_shell` `shopt shift_verbose` `shopt sourcepath` `shopt varredir_close` `shopt xpg_echo`
- **compatibility مع نسخ bash قديمة.** (7): `shopt compat31` `shopt compat32` `shopt compat40` `shopt compat41` `shopt compat42` `shopt compat43` `shopt compat44`

✓ = مستبعد من المنهج بس مشروح في الكورس برضه.

