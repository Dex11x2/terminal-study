// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "سكربت محترم",
      l: 3,
      n: "الفرق بين سكربت اشتغل عندك مرة، وسكربت تثق فيه على السيرفر",
      projects: [
        { lvl: 'صغير', t: R`قالب سكربت جديد`, what: R`[[new-script NAME]] بيعمل [[~/bin/NAME]] فيه [[set -euo pipefail]] (درس ١)، و trap على ERR بيطبع السطر و trap على EXIT بينضّف فولدر [[mktemp -d]] (دروس ٢ و ٣)، و usage، و [[chmod +x]]، ويرفض لو الاسم موجود.`, done: R`[[new-script hello && hello --help]] شغال، و [[shellcheck ~/bin/hello]] مبيطلّعش تحذيرات، وأمر فاشل جواه بيطبع رقم سطره، والفولدر المؤقت مش موجود بعد ما يخلص حتى لو فشل.`, sol: R`~~~bash ~/bin/new-script
#!/usr/bin/env bash
# new-script NAME: make ~/bin/NAME from a safe template (strict mode, traps, usage), executable
set -euo pipefail
NAME=$__{1:?Usage: new-script NAME}
[[ $NAME =~ ^[a-z][a-z0-9-]*$ ]] || { echo "name: lowercase letters, digits and - only" >&2; exit 2; }
DEST="$HOME/bin/$NAME"
[[ -e $DEST ]] && { echo "$DEST already exists, not touching it" >&2; exit 1; }
mkdir -p "$HOME/bin"

cat > "$DEST" <<'EOF'
#!/usr/bin/env bash
# __NAME__: what this script does, in one line
set -Eeuo pipefail
trap 'echo "__NAME__: failed at line $LINENO: $BASH_COMMAND" >&2' ERR
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

usage() {
  cat <<USAGE
Usage: __NAME__ [-v] [-h]
  -v, --verbose   say more (on stderr)
  -h, --help      show this help
USAGE
}

VERBOSE=0
while [[ $# -gt 0 ]]; do
  case $1 in
    -v|--verbose) VERBOSE=1 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

# your work goes here; temporary files go in "$WORK"
(( VERBOSE )) && echo "work dir: $WORK" >&2
echo "__NAME__ ran"
EOF
sed -i "s/__NAME__/$NAME/g" "$DEST"
chmod +x "$DEST"
echo "created $DEST"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، ~/bin في PATH؛ TMPDIR=~/lab/tmpcheck عشان نعد الفولدرات المؤقتة؛ بعد التالتة sed حط cp /nosuch في hello عشان أمر فاشل)
$ new-script hello && hello --help
created /home/ali/bin/hello
Usage: hello [-v] [-h]
  -v, --verbose   say more (on stderr)
  -h, --help      show this help
$ shellcheck ~/bin/hello && echo "shellcheck: clean"
shellcheck: clean
$ mkdir -p ~/lab/tmpcheck; TMPDIR=~/lab/tmpcheck hello -v; ls -A ~/lab/tmpcheck | wc -l
work dir: /home/ali/lab/tmpcheck/tmp.FlpBFMcde2
hello ran
0
$ sed -i 's/^echo "hello ran/cp \/nosuch "$WORK"\n&/' ~/bin/hello; grep -n nosuch ~/bin/hello
28:cp /nosuch "$WORK"
$ TMPDIR=~/lab/tmpcheck hello; echo "exit=$?"; ls -A ~/lab/tmpcheck | wc -l
cp: cannot stat '/nosuch': No such file or directory
hello: failed at line 28: cp /nosuch "$WORK"
exit=1
0
$ new-script hello; echo "exit=$?"; new-script "My Tool"; echo "exit=$?"
/home/ali/bin/hello already exists, not touching it
exit=1
name: lowercase letters, digits and - only
exit=2
~~~

**هتشوف إيه:** hello اتعمل وبيطبع الـ help، و shellcheck نضيف. مع [[-v]] بيقول الفولدر المؤقت، وبعد ما خلص [[tmpcheck]] فاضي (0). الأمر الفاشل طبع [[failed at line 28]] بالأمر نفسه، والكود 1، والفولدر المؤقت برضه اتمسح. والاسم الموجود اترفض بـ 1، والاسم اللي فيه مسافة بـ 2.

**كل جزء بيعمل إيه:**
- **[[cat > "$DEST" <<'EOF']]:** الـ heredoc متنصّص، فكل [[$LINENO]] و [[$WORK]] بيتكتبوا زي ما هم في السكربت الجديد ومبيتفكوش دلوقتي. الاسم بس اتحط بـ [[sed "s/__NAME__/$NAME/g"]] بعد الكتابة.
- **[[set -Eeuo pipefail]] و trap ERR:** [[-E]] عشان الـ trap يشتغل جوه الفانكشنز كمان (التمرين التالت في «trap»).
- **[[WORK=$(mktemp -d)]] و trap EXIT:** بيتمسح في أي خروج: نجاح أو فشل أو Ctrl+C.
- **[[-v]] حقيقية:** من غيرها كل فروع الـ case كانت بتعمل exit، و shellcheck قال إن [[shift]] مش بيتوصله (SC2317). كده القالب فيه مثال option بتكمّل اللوب.
- **فحص الاسم بـ [[=~]]، و [[-e $DEST]] قبل الكتابة:** عمره ما بيكتب فوق سكربت موجود.

**الغلطة اللي حصلت:** أول نسخة من القالب كان فيها [[-h]] بس، و shellcheck طلّع info على shift والكود 1، فالشرط «مبيطلّعش تحذيرات» مكانش متحقق:

~~~text اتشغّل فعلًا (نفس الكونتينر، new-script.v1 = القالب القديم من غير -v)
$ HOME=~/oldbin bash new-script.v1 hello > /dev/null; shellcheck ~/oldbin/bin/hello; echo "exit=$?"

In /home/ali/oldbin/bin/hello line 20:
  shift
  ^---^ SC2317 (info): Command appears to be unreachable. Check usage (or ignore if invoked indirectly).

For more information:
  https://www.shellcheck.net/wiki/SC2317 -- Command appears to be unreachable...
exit=1
~~~

الحل كان option حقيقية بتعدّي على shift.` },
        { lvl: 'صغير', t: R`حط القيمة دي في الـ config`, what: R`[[set-key.sh FILE KEY VALUE]]: لو KEY موجود يبدّل قيمته، ولو لأ يزوّده (درس ٥)، والكتابة في ملف [[mktemp]] جنب الأصلي و [[chmod --reference]] و [[mv]] (درس ٣)، فالملف عمره ما يبقى نص مكتوب.`, done: R`٣ تشغيلات بنفس القيمة: [[grep -c '^KEY=' FILE]] بيطبع 1 و [[md5sum]] بعد التانية والتالتة زي ما هو. و [[stat -c %a FILE]] قبل وبعد نفس الرقم. ومفيش ملفات [[FILE.*]] فاضلة حتى لو قفلته بـ Ctrl+C في النص.`, sol: R`~~~bash set-key.sh
#!/usr/bin/env bash
# set-key.sh FILE KEY VALUE: KEY=VALUE in FILE (replace the line if KEY is there, else add it). Never leaves FILE half-written.
set -euo pipefail
FILE=$__{1:?Usage: set-key.sh FILE KEY VALUE}
KEY=$__{2:?Usage: set-key.sh FILE KEY VALUE}
VALUE=$__{3?Usage: set-key.sh FILE KEY VALUE}
[[ -f $FILE ]] || { echo "no such file: $FILE" >&2; exit 1; }

T=$(mktemp "$FILE.XXXXXX")              # same folder = same disk, so mv is one rename
trap 'rm -f "$T"' EXIT

awk -v k="$KEY" -v v="$VALUE" '
  index($0, k "=") == 1 { if (!done) print k "=" v; done = 1; next }
  { print }
  END { if (!done) print k "=" v }
' "$FILE" > "$T"
[[ -n $__{SLOW:-} ]] && sleep "$SLOW"      # test hook: time to press Ctrl+C before the mv
chmod --reference="$FILE" "$T"
mv "$T" "$FILE"
echo "$KEY set in $FILE"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ app.env صلاحياته 640؛ آخر أمر SLOW=3 بيدّي وقت لـ Ctrl+C اللي timeout بيبعتها بعد ثانية)
$ printf "NAME=shop\nPORT=3000\n" > app.env; chmod 640 app.env; stat -c %a app.env
640
$ for i in 1 2 3; do bash set-key.sh app.env PORT 8080; md5sum app.env; done
PORT set in app.env
83d598d25d7eaf53dbef5fd273c36c10  app.env
PORT set in app.env
83d598d25d7eaf53dbef5fd273c36c10  app.env
PORT set in app.env
83d598d25d7eaf53dbef5fd273c36c10  app.env
$ grep -c "^PORT=" app.env; stat -c %a app.env; bash set-key.sh app.env MODE prod; cat app.env
1
640
MODE set in app.env
NAME=shop
PORT=8080
MODE=prod
$ SLOW=3 timeout --preserve-status -s INT 1 bash set-key.sh app.env PORT 9999; echo "exit=$?"; ls -A; cat app.env
exit=130
app.env
set-key.sh
NAME=shop
PORT=8080
MODE=prod
~~~

**هتشوف إيه:** ٣ تشغيلات بنفس القيمة نفس الـ md5sum، و PORT سطر واحد، والصلاحيات 640 زي ما هي. مفتاح جديد (MODE) اتزوّد في الآخر. و Ctrl+C في النص: الكود 130، ومفيش [[app.env.XXXXXX]] فاضل، والملف زي ما هو (PORT لسه 8080 مش 9999).

**كل جزء بيعمل إيه:**
- **awk بيكتب النسخة الجديدة كلها في المؤقت:** [[index($0, k "=") == 1]] يعني السطر بيبدأ بـ [[KEY=]] حرفيًا (من غير regex، فمفتاح فيه نقطة ميبوظش). أول سطر بيتبدّل، وأي تكرار بعده بيتشال، ولو ملقاش خالص بيزوّده في [[END]].
- **[[mktemp "$FILE.XXXXXX"]] جنب الملف:** نفس الديسك، فـ mv عملية واحدة. اللي بيقرا الملف يا يشوف القديم كامل يا الجديد كامل.
- **[[chmod --reference]] قبل mv:** عشان المؤقت (600) ميغيّرش صلاحيات الأصلي (التمرين التاني في «mktemp»).
- **[[trap 'rm -f "$T"' EXIT]]:** Ctrl+C قبل الـ mv، فالـ trap مسح المؤقت والأصلي متلمسش.
- **[[VALUE=$__{3?...}]] من غير [[:]]:** القيمة الفاضية مسموحة ([[KEY=]])، بس لازم تتكتب.

**الغلطة الشائعة:** [[sed -i "s/^$KEY=.*/$KEY=$VALUE/"]]. قيمة فيها [[/]] (مسار أو URL) بتكسر أمر sed، ولو المفتاح مش موجود sed مبيزوّدوش. ده من طريقة sed، متجرّبش هنا.` },
        { lvl: 'متوسط', t: R`جهّز المشروع على جهاز جديد`, what: R`[[bootstrap.sh]]: يفحص الأدوات زي preflight (درس ٧)، ويعمل [[.env]] بالأسئلة لو مش موجود (درس ٦)، ويتأكد من الفولدرات والسطور المطلوبة بـ grep -q || (درس ٥)، ويكتب config بـ heredoc (درس ٤)، وفي الآخر ملخص بـ changed و ok لكل خطوة.`, done: R`على فولدر فاضي أول تشغيلة فيها changed وبتسأل، والتانية كلها ok ومبتسألش، و [[md5sum]] لكل الملفات قبل التانية وبعدها زي ما هو. أداة ناقصة بتوقفه في الأول برسالة قبل ما يعمل أي ملف.`, sol: R`~~~bash bootstrap.sh
#!/usr/bin/env bash
# bootstrap.sh: get this project ready on a new machine. Safe to run again: it only changes what's missing.
set -euo pipefail
cd "$(dirname "$0")"
declare -a SUMMARY=()
note() { SUMMARY+=("$(printf '%-8s %s' "$1" "$2")"); }

# 1) tools first: stop before touching any file
missing=()
for tool in git curl openssl; do command -v "$tool" > /dev/null || missing+=("$tool"); done
if (( $__{#missing[@]} )); then
  echo "missing tools: $__{missing[*]}. Install them and run again. Nothing was changed." >&2
  exit 1
fi
note ok "tools: git curl openssl"

# 2) .env by asking, only if it isn't there
if [[ -f .env ]]; then
  note ok ".env"
else
  read -rp  "Domain: " DOMAIN
  read -rsp "API key: " API_KEY; echo
  ( umask 077
    cat > .env <<EOF
DOMAIN=$DOMAIN
API_KEY=$API_KEY
DB_PASSWORD=$(openssl rand -hex 16)
EOF
  )
  note changed ".env (asked)"
fi

# 3) folders and required lines
for d in logs data; do
  if [[ -d $d ]]; then note ok "$d/"; else mkdir "$d"; note changed "$d/"; fi
done
for line in .env logs/ data/; do
  if grep -qxF "$line" .gitignore 2>/dev/null; then note ok ".gitignore: $line"
  else echo "$line" >> .gitignore; note changed ".gitignore: $line"; fi
done

# 4) config from a heredoc: written only if the content is different
DOMAIN=$(grep '^DOMAIN=' .env | cut -d= -f2-)
NEW=$(mktemp app.conf.XXXXXX); trap 'rm -f "$NEW"' EXIT
cat > "$NEW" <<EOF
server_name $DOMAIN;
access_log  $PWD/logs/access.log;
data_dir    $PWD/data;
EOF
if cmp -s "$NEW" app.conf 2>/dev/null; then
  note ok "app.conf"
else
  chmod 644 "$NEW"; mv "$NEW" app.conf; note changed "app.conf"
fi

printf '%s\n' "$__{SUMMARY[@]}"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ فولدر فاضي فيه السكربت بس، والإجابات من printf؛ التانية بـ < /dev/null عشان لو سألت هتقع)
$ printf 'shop.example.com\nkey-123\n' | bash bootstrap.sh

ok       tools: git curl openssl
changed  .env (asked)
changed  logs/
changed  data/
changed  .gitignore: .env
changed  .gitignore: logs/
changed  .gitignore: data/
changed  app.conf
$ ls -A; cat app.conf; md5sum .env .gitignore app.conf > before.md5
.env
.gitignore
app.conf
bootstrap.sh
data
logs
server_name shop.example.com;
access_log  /home/ali/lab/p2/logs/access.log;
data_dir    /home/ali/lab/p2/data;
$ bash bootstrap.sh < /dev/null; echo "exit=$?"; md5sum -c --quiet before.md5 && echo "all files unchanged"
ok       tools: git curl openssl
ok       .env
ok       logs/
ok       data/
ok       .gitignore: .env
ok       .gitignore: logs/
ok       .gitignore: data/
ok       app.conf
exit=0
all files unchanged
~~~

وأداة ناقصة (openssl اتنقل مؤقتًا من مكانه في الكونتينر):

~~~text اتشغّل فعلًا (نفس الكونتينر، فولدر فاضي تاني)
$ bash bootstrap.sh < /dev/null; echo "exit=$?"; ls -A
missing tools: openssl. Install them and run again. Nothing was changed.
exit=1
bootstrap.sh
~~~

**هتشوف إيه:** أول تشغيلة سألت وعملت كل حاجة (٧ changed). التانية مسألتش (stdin كان /dev/null) وكلها ok، و [[md5sum -c]] بيقول كل الملفات زي ما هي. ومن غير openssl وقف في الأول، والفولدر فيه السكربت بس.

**التصميم وليه:**
- **الأدوات الأول، في لستة:** بيجمع كل الناقص ويقول عليهم مرة واحدة قبل ما يلمس أي ملف.
- **كل خطوة بتفحص قبل ما تعمل:** [[-f .env]] و [[-d]] و [[grep -qxF]]. وكل خطوة بتزوّد سطر في [[SUMMARY]]، والملخص بيتطبع في الآخر.
- **الـ config بيتكتب في ملف مؤقت، وبعدين [[cmp -s]] مع الموجود:** بيتبدّل بس لو المحتوى اختلف. لو كتبناه كل مرة كان المحتوى هيبقى هو هو، بس تاريخ الملف بيتغير، وأي حاجة بتراقب الملف هتفتكره اتعدّل.
- **[[umask 077]] للـ .env، و [[openssl rand -hex 16]] للباسورد.**

**الغلطة الشائعة:** تكتب [[cat > app.conf <<EOF]] على طول في كل تشغيلة. الملف هيتكتب كل مرة، والتشغيلة التانية هتقول «اتغيّر» وهي مغيّرتش حاجة حقيقية، فالملخص بيبطّل يقول الحقيقة.` },
        { lvl: 'متوسط', t: R`باك أب بيتأكد من نفسه`, what: R`طوّر [[backup.sh]] (درس ٨): [[gzip -t]] و [[tar -tzf]] بعد الأرشيف، وتجربة استرجاع في [[mktemp -d]] و [[diff -r]] مع الأصل، و trap بينضّف، والمسح بالعدد (آخر N) بعد ما الفحص ينجح بس، وسطر لكل تشغيلة في لوج.`, done: R`تشغيلة عادية بتكتب في اللوج [[verified]]. لو بوّظت الأرشيف بإيدك قبل الفحص (أو خلّيت السكربت يبوّظه للتجربة) بيخرج 1 والنسخ القديمة كلها لسه موجودة. ومفيش فولدرات مؤقتة فاضلة في [[/tmp]] بعد أي تشغيلة.`, sol: R`~~~bash backup-verify.sh
#!/usr/bin/env bash
# backup-verify.sh SRC: archive SRC, prove the archive restores to the same files, then keep the newest KEEP
set -euo pipefail
SRC=$(cd "$__{1:?Usage: backup-verify.sh SRC}" && pwd)
DEST=$__{DEST:-$HOME/backups}
KEEP=$__{KEEP:-5}
LOG=$DEST/backup.log
mkdir -p "$DEST"
log() { echo "$(date '+%F %T') $*" >> "$LOG"; }

NAME="$(basename "$SRC")-$(date +%F_%H-%M-%S).tar.gz"
OUT=$DEST/$NAME
CHECK=$(mktemp -d)
trap 'rm -rf "$CHECK"' EXIT
trap 'log "$NAME FAILED at line $LINENO"; rm -f "$OUT"' ERR

tar -czf "$OUT" -C "$(dirname "$SRC")" "$(basename "$SRC")"
[[ -n $__{BREAK:-} ]] && truncate -s 200 "$OUT"      # test hook: break the archive like a full disk would

gzip -t "$OUT"                                       # is the gzip stream whole?
tar -tzf "$OUT" > /dev/null                          # can tar read the list?
tar -xzf "$OUT" -C "$CHECK"                          # restore for real...
diff -r "$SRC" "$CHECK/$(basename "$SRC")"           # ...and compare with the original

ls -1t "$DEST"/*.tar.gz | tail -n +$((KEEP + 1)) | xargs -r rm -f --
log "$NAME verified ($(du -h "$OUT" | cut -f1)), kept $(ls "$DEST"/*.tar.gz | wc -l)"
echo "verified $OUT"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ site فيه index.html و img/logo.png بـ 20 كيلو عشوائي و "my notes.txt"؛ BREAK=1 بيقص الأرشيف قبل الفحص)
$ ls /tmp | wc -l; for i in 1 2 3; do bash backup-verify.sh ~/lab/site; sleep 1; done
0
verified /home/ali/backups/site-2026-12-23_23-10-47.tar.gz
verified /home/ali/backups/site-2026-12-23_23-10-48.tar.gz
verified /home/ali/backups/site-2026-12-23_23-10-49.tar.gz
$ cat ~/backups/backup.log; ls ~/backups
2026-12-23 23:10:47 site-2026-12-23_23-10-47.tar.gz verified (20K), kept 1
2026-12-23 23:10:48 site-2026-12-23_23-10-48.tar.gz verified (20K), kept 2
2026-12-23 23:10:49 site-2026-12-23_23-10-49.tar.gz verified (20K), kept 3
backup.log
site-2026-12-23_23-10-47.tar.gz
site-2026-12-23_23-10-48.tar.gz
site-2026-12-23_23-10-49.tar.gz
$ ls ~/backups/*.tar.gz > before.txt; BREAK=1 bash backup-verify.sh ~/lab/site; echo "exit=$?"

gzip: /home/ali/backups/site-2026-12-23_23-10-50.tar.gz: unexpected end of file
exit=1
$ ls ~/backups/*.tar.gz | diff before.txt - && echo "old backups all there"; tail -n 1 ~/backups/backup.log; ls /tmp | wc -l
old backups all there
2026-12-23 23:10:50 site-2026-12-23_23-10-50.tar.gz FAILED at line 20
0
$ for i in 1 2 3; do bash backup-verify.sh ~/lab/site > /dev/null; sleep 1; done; ls ~/backups/*.tar.gz | wc -l
5
~~~

**هتشوف إيه:** كل تشغيلة سليمة كتبت سطر [[verified]] في اللوج. الأرشيف المبوّظ: gzip قال unexpected end of file، والكود 1، واللوج فيه [[FAILED at line 20]]، والتلات نسخ القدام موجودين. و [[/tmp]] فاضي قبل وبعد (الفولدر المؤقت بيتمسح). وبعد ٦ نسخ سليمة فضل ٥ بس.

**كل جزء بيعمل إيه:**
- **أربع فحوصات من الأرخص للأغلى:** [[gzip -t]] (الضغط سليم)، و [[tar -tzf]] (tar قادر يقرا اللستة)، و [[tar -xzf]] في [[mktemp -d]]، و [[diff -r]] مع الأصل. آخر واحدة بس هي اللي بتثبت إن الاسترجاع بيرجّع نفس الملفات، ومنها الملف اللي في اسمه مسافة.
- **ERR trap بيكتب الفشل ويمسح الأرشيف البايظ:** عشان المسح بالعدد ميعدّش نسخة بايظة كأنها واحدة من الخمسة.
- **المسح بالعدد آخر خطوة:** لو أي فحص فشل، set -e بيقفل قبلها، فالنسخ القديمة عمرها ما بتتمسح والجديدة بايظة.
- **[[ls -1t | tail -n +$((KEEP + 1))]]:** الأحدث الأول، والباقي بعد الخمسة يتمسح.

**الغلطة الشائعة:** تمسح القديم الأول «عشان تفضّي مكان» وبعدين تعمل الجديد. لو الجديد طلع بايظ (ديسك مليان مثلًا، وده اللي BREAK بيقلّده) هتلاقي نفسك من غير ولا نسخة سليمة.` },
        { lvl: 'كبير', t: R`provision.sh لسيرفر تجربة`, what: R`على VM أو container (مش جهازك): [[provision.sh]] بيعمل يوزر للتطبيق لو مش موجود ([[id]] قبل [[useradd]])، وفولدرات [[/opt/myapp]] و [[/var/log/myapp]] بصلاحيات وصاحب صح، وملف config بـ [[sudo tee]] و heredoc، وسطر في [[/etc/hosts]] بـ [[grep -qxF || tee -a]]، و preflight في الآخر. [[set -euo pipefail]] و trap ERR بيكتب السطر، وكل خطوة بتتكتب بـ [[tee -a]] في [[/var/log/provision.log]] (دروس ١ و ٢ و ٤ و ٥ و ٧).`, done: R`أول تشغيلة بتعمل كل حاجة والـ preflight كله ok. التانية كل خطواتها ok ومفيش سطر في [[/etc/hosts]] اتكرر ([[grep -c]] بيطبع 1)، و [[stat -c '%U %a' /var/log/myapp]] صح. وخطوة بايظة (اسم باكدج غلط مثلًا) بتوقفه برقم السطر في اللوج، والتشغيلة اللي بعدها بتكمّل من غير ما تعمل حاجة مرتين.`, ext: R`زوّد [[--dry-run]]، وفحص إن السكربت شغال كـ root في الأول، وخليه ياخد اسم التطبيق من argument.`, sol: R`~~~bash provision.sh
#!/usr/bin/env bash
# provision.sh: prepare a test server for myapp. Run it again any time: every step checks before it changes.
set -Eeuo pipefail
APP=myapp
LOG=/var/log/provision.log
HOSTS_LINE="10.0.0.20 db.internal"
step() { echo "$(date '+%F %T') $*" | sudo tee -a "$LOG"; }
trap 'step "FAILED at line $LINENO: $BASH_COMMAND"' ERR

# packages (EXTRA_PKGS lets you add more)
for pkg in curl $__{EXTRA_PKGS:-}; do
  if dpkg -s "$pkg" > /dev/null 2>&1; then step "ok      package $pkg"
  else sudo apt-get install -y -q "$pkg" > /dev/null; step "changed package $pkg"; fi
done

# the app user: check with id before useradd
if id "$APP" > /dev/null 2>&1; then step "ok      user $APP"
else sudo useradd --system --no-create-home --shell /usr/sbin/nologin "$APP"; step "changed user $APP"; fi

# folders: owner and mode are set every time (cheap, and fixes drift)
for d in /opt/$APP /var/log/$APP; do
  if [[ -d $d ]]; then step "ok      dir $d"; else sudo mkdir -p "$d"; step "changed dir $d"; fi
  sudo chown "$APP:$APP" "$d"; sudo chmod 750 "$d"
done

# config through sudo tee + heredoc, only when the content differs
NEW=$(mktemp); trap 'rm -f "$NEW"' EXIT
cat > "$NEW" <<EOF
port=3000
log_dir=/var/log/$APP
db_host=db.internal
EOF
if sudo cmp -s "$NEW" /opt/$APP/app.conf; then step "ok      /opt/$APP/app.conf"
else sudo tee /opt/$APP/app.conf < "$NEW" > /dev/null; sudo chmod 640 /opt/$APP/app.conf; sudo chown root:$APP /opt/$APP/app.conf; step "changed /opt/$APP/app.conf"; fi

# one line in /etc/hosts
if grep -qxF "$HOSTS_LINE" /etc/hosts; then step "ok      /etc/hosts line"
else echo "$HOSTS_LINE" | sudo tee -a /etc/hosts > /dev/null; step "changed /etc/hosts line"; fi

# preflight: prove the result, don't assume it
fail=0
check() { if eval "$2"; then step "check ok   $1"; else step "check FAIL $1"; fail=1; fi; }
check "user $APP exists"             'id -u "$APP" > /dev/null'
check "/var/log/$APP is $APP 750"    '[[ $(stat -c "%U %a" /var/log/$APP) == "$APP 750" ]]'
check "app.conf readable by $APP"    'sudo -u "$APP" cat /opt/$APP/app.conf > /dev/null'
check "db.internal resolves"         'getent hosts db.internal > /dev/null'
exit $fail
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 في container مش على جهازك، يوزر ali ليه sudo من غير باسورد؛ EXTRA_PKGS=nosuch-pkg عشان خطوة بايظة)
$ bash provision.sh; echo "exit=$?"
2026-12-23 23:10:53 ok      package curl
2026-12-23 23:10:53 changed user myapp
2026-12-23 23:10:53 changed dir /opt/myapp
2026-12-23 23:10:53 changed dir /var/log/myapp
2026-12-23 23:10:53 changed /opt/myapp/app.conf
2026-12-23 23:10:53 changed /etc/hosts line
2026-12-23 23:10:53 check ok   user myapp exists
2026-12-23 23:10:53 check ok   /var/log/myapp is myapp 750
2026-12-23 23:10:53 check ok   app.conf readable by myapp
2026-12-23 23:10:53 check ok   db.internal resolves
exit=0
$ bash provision.sh; echo "exit=$?"
2026-12-23 23:10:53 ok      package curl
2026-12-23 23:10:53 ok      user myapp
2026-12-23 23:10:53 ok      dir /opt/myapp
2026-12-23 23:10:53 ok      dir /var/log/myapp
2026-12-23 23:10:53 ok      /opt/myapp/app.conf
2026-12-23 23:10:53 ok      /etc/hosts line
2026-12-23 23:10:53 check ok   user myapp exists
2026-12-23 23:10:53 check ok   /var/log/myapp is myapp 750
2026-12-23 23:10:53 check ok   app.conf readable by myapp
2026-12-23 23:10:53 check ok   db.internal resolves
exit=0
$ grep -c 'db.internal' /etc/hosts; stat -c '%U %a' /var/log/myapp /opt/myapp; sudo ls -l /opt/myapp
1
myapp 750
myapp 750
total 4
-rw-r----- 1 root myapp 53 Dec 23 23:10 app.conf
$ EXTRA_PKGS=nosuch-pkg bash provision.sh; echo "exit=$?"
2026-12-23 23:10:53 ok      package curl
E: Unable to locate package nosuch-pkg
2026-12-23 23:10:53 FAILED at line 13: sudo apt-get install -y -q "$pkg" > /dev/null
exit=100
$ sudo tail -n 2 /var/log/provision.log
2026-12-23 23:10:53 ok      package curl
2026-12-23 23:10:53 FAILED at line 13: sudo apt-get install -y -q "$pkg" > /dev/null
$ bash provision.sh > /dev/null; echo "exit=$?"; sudo tail -n 10 /var/log/provision.log | grep -c changed; grep -c db.internal /etc/hosts
exit=0
0
1
~~~

**هتشوف إيه:** أول تشغيلة changed لكل حاجة والـ preflight كله ok. التانية كلها ok، و [[/etc/hosts]] فيه السطر مرة واحدة، و [[/var/log/myapp]] ملك myapp و 750. الباكدج الغلط: apt قال Unable to locate package، والـ ERR trap كتب [[FAILED at line 13]] بالأمر نفسه في اللوج، والكود 100 (كود apt). والتشغيلة اللي بعدها: صفر changed، والسطر لسه مرة واحدة.

**التصميم وليه:**
- **كل خطوة: فحص، وبعدين فعل، وبعدين سطر في اللوج:** [[dpkg -s]] قبل apt، و [[id]] قبل useradd، و [[-d]] قبل mkdir، و [[cmp -s]] قبل كتابة الـ config، و [[grep -qxF]] قبل [[tee -a /etc/hosts]]. فالتشغيلة بعد الفشل كمّلت من غير ما تكرر حاجة.
- **chown و chmod بيتعملوا كل مرة:** رخاص، ولو حد غيّر الصلاحيات بإيده بيرجّعوها.
- **[[sudo tee]] للملفات اللي في [[/etc]] و [[/opt]]:** الـ [[>]] بتاع شيلك مبيقدرش يكتب هناك (التمرين التالت في «heredoc و tee»).
- **[[step]] بـ [[sudo tee -a "$LOG"]]:** نفس السطر على الشاشة وفي [[/var/log/provision.log]].
- **[[set -Eeuo pipefail]] و trap ERR بـ [[$LINENO]] و [[$BASH_COMMAND]].**
- **الـ preflight في الآخر بيثبت النتيجة:** يوزر موجود، وصلاحيات صح، والتطبيق يقدر يقرا الـ config ([[sudo -u myapp cat]])، والاسم بيتحل من [[/etc/hosts]]. والكود 1 لو أي فحص فشل.

**الغلطة الشائعة:** [[echo "$HOSTS_LINE" >> /etc/hosts]] من غير فحص: كل تشغيلة بتزوّد سطر، وبعد شهر الملف فيه نفس السطر عشرين مرة. و [[sed -i]] على [[/etc/hosts]] جوه Docker بيفشل لأنه bind mount (اتشاف في وحدة مفاهيم الشبكات)، أما [[tee -a]] بيكمّل على نفس الملف فشغال.` },
        { lvl: 'كبير', t: R`deploy.sh بيرجع لوحده`, what: R`طوّر [[deploy.sh]] (درس ٩): preflight الأول كبوابة (درس ٧)، وقفل بـ [[mkdir]] و trap EXIT (درس ٢)، وحفظ [[git rev-parse HEAD]] قبل أي حاجة، و health check بيحاول ١٠ مرات، ولو فشل يرجع للـ commit المحفوظ ويعمل build تاني ويكتب [[ROLLED BACK]] في اللوج ويخرج 1. وفي [[DRY=1]] بيطبع بس.`, done: R`نشر commit سليم: [[Deploy OK]] و exit 0. نشر commit بيكسر [[/health]]: اللوج فيه [[ROLLED BACK]] و [[git rev-parse HEAD]] رجع للقديم والموقع بيرد. تشغيلتين مع بعض: التانية بتقول already running. و branch مش موجود بيخرج قبل ما يلمس أي حاجة.`, ext: R`بدل git checkout في نفس الفولدر، انشر كل نسخة في فولدر لوحده وبدّل [[current]] symlink (مشروع ٢ في نفس التاب بيعمل كده).`, sol: R`~~~bash deploy-safe.sh
#!/usr/bin/env bash
# deploy-safe.sh [BRANCH]: deploy, check health, and go back to the previous commit by itself if health fails
set -euo pipefail
APP_DIR=$__{APP_DIR:-/var/www/myapp}
BRANCH=$__{1:-main}
LOG=$__{LOG:-$HOME/deploy.log}
TRIES=$__{TRIES:-10}
WAIT=$__{WAIT:-2}
LOCK=/tmp/deploy-myapp.lock

log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }
run() { if [[ -n $__{DRY:-} ]]; then log "would run: $*"; else "$@"; fi; }
healthy() {
  local try
  for try in $(seq "$TRIES"); do
    curl -fsS http://127.0.0.1:3000/health > /dev/null 2>&1 && { log "health ok (try $try)"; return 0; }
    sleep "$WAIT"
  done
  log "health failed after $TRIES tries"
  return 1
}

# 1) preflight as a gate: nothing is touched if it fails
for t in git curl docker; do command -v "$t" > /dev/null || { log "preflight: $t missing"; exit 1; }; done
[[ -d $APP_DIR/.git ]] || { log "preflight: $APP_DIR is not a git checkout"; exit 1; }

# 2) one deploy at a time
mkdir "$LOCK" 2>/dev/null || { log "another deploy is already running"; exit 1; }
trap 'rmdir "$LOCK"' EXIT
trap 'log "Deploy FAILED at line $LINENO"' ERR

cd "$APP_DIR"
git ls-remote --exit-code --heads origin "$BRANCH" > /dev/null || { log "no branch '$BRANCH' on origin, nothing touched"; exit 2; }

# 3) remember where we are, then deploy
PREV=$(git rev-parse HEAD)
log "Deploying $BRANCH (now at $__{PREV:0:7})$__{DRY:+ (dry run)}"
run git fetch -q origin
run git checkout -q "$BRANCH"
run git pull -q --ff-only origin "$BRANCH"
run docker compose up -d --build
[[ -n $__{DRY:-} ]] && { log "dry run, nothing changed"; exit 0; }

# 4) health, or roll back
if healthy; then
  log "Deploy OK ($(git rev-parse --short HEAD))"
  exit 0
fi
log "rolling back to $__{PREV:0:7}"
git reset -q --hard "$PREV"
docker compose up -d --build
if healthy; then log "ROLLED BACK to $__{PREV:0:7}, site is up"; else log "ROLLED BACK to $__{PREV:0:7}, but health still fails: look now"; fi
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ ريبو bare محلي كـ origin، و /var/www/myapp نسخة منه؛ docker هنا سكربت بديل بيشغّل python http.server على 3000، و /health ملف في الريبو؛ v3 بيمسحه فبيبوّظ الـ health)
$ cd ~/work/myapp && echo "<h1>shop v2</h1>" > index.html && git commit -qam "v2" && git push -q origin main; cd ~/lab/p5
$ bash deploy-safe.sh main; echo "exit=$?"; curl -s 127.0.0.1:3000/
[2026-12-23 23:10:54] Deploying main (now at 91f9b27)
app restarted (lab stand-in)
[2026-12-23 23:10:56] health ok (try 2)
[2026-12-23 23:10:56] Deploy OK (bdc4d3e)
exit=0
<h1>shop v2</h1>
$ cd ~/work/myapp && git rm -q health && echo "<h1>shop v3</h1>" > index.html && git commit -qam "v3 (breaks /health)" && git push -q origin main; git log --oneline | head -3; cd ~/lab/p5
5972b01 v3 (breaks /health)
bdc4d3e v2
91f9b27 v1
$ bash deploy-safe.sh main; echo "exit=$?"
[2026-12-23 23:10:56] Deploying main (now at bdc4d3e)
app restarted (lab stand-in)
[2026-12-23 23:11:17] health failed after 10 tries
[2026-12-23 23:11:17] rolling back to bdc4d3e
app restarted (lab stand-in)
[2026-12-23 23:11:19] health ok (try 2)
[2026-12-23 23:11:19] ROLLED BACK to bdc4d3e, site is up
exit=1
$ git -C /var/www/myapp log --oneline -1; curl -s 127.0.0.1:3000/; grep -c "ROLLED BACK" ~/deploy.log
bdc4d3e v2
<h1>shop v2</h1>
1
$ APP_DELAY=3 bash deploy-safe.sh main > /dev/null & sleep 0.5; bash deploy-safe.sh main; echo "exit=$?"; wait; grep -c "ROLLED BACK" ~/deploy.log
[2026-12-23 23:11:20] another deploy is already running
exit=1
2
$ bash deploy-safe.sh nosuch; echo "exit=$?"; git -C /var/www/myapp log --oneline -1
[2026-12-23 23:11:44] no branch 'nosuch' on origin, nothing touched
exit=2
bdc4d3e v2
$ DRY=1 bash deploy-safe.sh main; echo "exit=$?"
[2026-12-23 23:11:44] Deploying main (now at bdc4d3e) (dry run)
[2026-12-23 23:11:44] would run: git fetch -q origin
[2026-12-23 23:11:44] would run: git checkout -q main
[2026-12-23 23:11:44] would run: git pull -q --ff-only origin main
[2026-12-23 23:11:44] would run: docker compose up -d --build
[2026-12-23 23:11:44] dry run, nothing changed
exit=0
~~~

**هتشوف إيه:**
- v2 سليم: [[Deploy OK]] والكود 0 والموقع بيرد v2.
- v3 بيكسر [[/health]]: ١٠ محاولات فشلت (٢٠ ثانية)، وبعدين رجع لـ v2 بنفسه، والـ health نجح، واللوج فيه [[ROLLED BACK]] والكود 1. و [[git log -1]] على v2، والموقع بيرد v2.
- تشغيلتين مع بعض: التانية قالت [[another deploy is already running]] وخرجت 1. (الأولى اللي في الخلفية نشرت v3 تاني وفشلت ورجعت، عشان كده [[wait]] خد حوالي ٢٥ ثانية، و ROLLED BACK بقت في اللوج مرتين.)
- branch مش موجود: الكود 2 والـ commit زي ما هو. و [[DRY=1]] طبع الأوامر بس.

**التصميم وليه:**
- **الترتيب:** preflight، وبعدين القفل، وبعدين ls-remote، وبعدين حفظ [[PREV]]، وبعدين النشر. كل خطوة بتمنع اللي بعدها لو فشلت، وأول حاجة بتغيّر فعلًا هي [[git fetch]].
- **القفل بـ [[mkdir]] و trap EXIT بيشيله:** بيتسجّل بعد ما القفل اتاخد بس، عشان التشغيلة التانية متشيلش قفل الأولى.
- **[[healthy]] فانكشن:** بتتنده مرتين، بعد النشر وبعد الرجوع، وجوه [[if]] عشان فشلها ميشغّلش set -e.
- **الرجوع بـ [[git reset --hard "$PREV"]] وبعدين نفس [[docker compose up]]:** نفس الطريق بالظبط اللي بيشغّل أي نسخة، فمفيش كود رجوع منفصل يبوظ من غير ما تاخد بالك.
- **الكود 1 حتى لو الرجوع نجح:** النشر نفسه فشل، والـ CI لازم يعرف.

**الغلطة الشائعة:** تفتكر إن الرجوع خلّص المشكلة. origin لسه عليه v3، فأي نشر جاي هيجيبه تاني، وده اللي حصل للتشغيلة اللي في الخلفية. بعد ROLLED BACK لازم [[git revert]] للـ commit البايظ أو تصليح.` },
        { lvl: 'فكرة', t: R`سكربت تثق فيه على سيرفر حد تاني`, what: R`خد أي سكربت كتبته واسأل: «لو اتشغّل مرتين؟ لو الشبكة وقعت في النص؟ لو حد ضغط Ctrl+C؟ لو الديسك مليان؟ لو اتشغّل من cron من غير ترمنال؟». صلّح كل إجابة وحشة بحاجة من الوحدة دي.`, done: R`عندك لستة بالأسئلة دي جنب كل واحدة جرّبتها إزاي وإيه اللي حصل، و [[shellcheck]] نضيف، والسكربت بيعدّي كلهم.`, ext: R`اكتب تست صغير بـ bash بيشغّل السكربت في [[mktemp -d]] بالحالات دي ويتأكد من الـ exit code والملفات.`, sol: R`مثال واحد للفكرة: [[set-key.sh]] من المشروع التاني، والأسئلة دي اتجاوبت بتست بيشغّله في الحالات الوحشة.

| السؤال | جرّبته إزاي | اللي حصل |
|---|---|---|
| لو اتشغّل مرتين؟ | نفس الأمر مرتين و md5sum | نفس الملف، و PORT سطر واحد، والصلاحيات 640 |
| لو حد ضغط Ctrl+C؟ | [[SLOW=3 timeout --preserve-status -s INT 1]] | الكود 130، والملف متلمسش، ومفيش ملف مؤقت |
| لو اتشغّل من cron من غير ترمنال؟ | [[< /dev/null]] | اشتغل عادي (مبيسألش حاجة) |
| لو الديسك مليان؟ | ديسك tmpfs بـ 64 كيلو مليان | الكود 1، والملف متلمسش، ومفيش ملف مؤقت |
| لو الملف مش موجود؟ | اسم غلط | الكود 1 برسالة |
| لو الشبكة وقعت؟ | السكربت مبيستخدمش شبكة | مش منطبق، بس update-list.sh في درس mktemp بيعدّيه بـ curl -f والمؤقت |

~~~bash test-set-key.sh
#!/usr/bin/env bash
# test-set-key.sh: run set-key.sh through the bad days (twice, Ctrl+C, no terminal, full disk, missing file)
set -uo pipefail
SK=$(cd "$(dirname "$0")" && pwd)/set-key.sh
SMALL=$__{SMALL:-/mnt/small}          # a tiny disk (docker run --tmpfs /mnt/small:size=64k)
pass=0 fail=0
expect() {                          # expect "name" COMMAND...: PASS if the command succeeds
  local name=$1; shift
  if "$@"; then echo "PASS $name"; pass=$((pass + 1)); else echo "FAIL $name"; fail=$((fail + 1)); fi
}
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
cd "$T" || exit 1

printf 'NAME=shop\nPORT=3000\n' > a.env; chmod 640 a.env
bash "$SK" a.env PORT 8080 > /dev/null; sum1=$(md5sum < a.env)
bash "$SK" a.env PORT 8080 > /dev/null; sum2=$(md5sum < a.env)
expect "twice: same file"            test "$sum1" = "$sum2"
expect "twice: one PORT line"        test "$(grep -c '^PORT=' a.env)" = 1
expect "mode kept (640)"             test "$(stat -c %a a.env)" = 640

before=$(md5sum < a.env)
SLOW=3 timeout --preserve-status -s INT 1 bash "$SK" a.env PORT 9999 > /dev/null; rc=$?
expect "Ctrl+C: exit 130 ($rc)"      test "$rc" = 130
expect "Ctrl+C: file untouched"      test "$(md5sum < a.env)" = "$before"
expect "Ctrl+C: no temp left"        test "$(find . -mindepth 1 | wc -l)" = 1

bash "$SK" a.env MODE prod < /dev/null > /dev/null 2>&1; rc=$?
expect "no terminal: works ($rc)"    grep -qx MODE=prod a.env

if [[ -d $SMALL && -w $SMALL ]]; then
  printf 'PORT=3000\n' > "$SMALL/b.env"
  head -c 70000 /dev/zero > "$SMALL/filler" 2>/dev/null       # fill the disk
  before=$(md5sum < "$SMALL/b.env")
  bash "$SK" "$SMALL/b.env" PORT 8080 > /dev/null 2>"$T/err"; rc=$?
  expect "full disk: fails ($rc)"     test "$rc" != 0
  expect "full disk: file untouched"  test "$(md5sum < "$SMALL/b.env")" = "$before"
  expect "full disk: no temp left"    test "$(find "$SMALL" -mindepth 1 | wc -l)" = 2
  echo "     (the error was: $(head -c 70 "$T/err"))"
  rm -f "$SMALL/filler" "$SMALL/b.env"
else
  echo "SKIP full disk ($SMALL not there)"
fi

bash "$SK" nosuch.env PORT 1 > /dev/null 2>&1; rc=$?
expect "missing file: exit 1 ($rc)"  test "$rc" = 1

echo "passed $pass, failed $fail"
(( fail == 0 ))
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ الكونتينر اتشغّل بـ docker run --tmpfs /mnt/small:size=64k,mode=1777 عشان ديسك صغير يتملي)
$ shellcheck set-key.sh test-set-key.sh && echo "shellcheck: clean"
shellcheck: clean
$ df -h /mnt/small | tail -1
tmpfs            64K     0   64K   0% /mnt/small
$ bash test-set-key.sh; echo "exit=$?"
PASS twice: same file
PASS twice: one PORT line
PASS mode kept (640)
PASS Ctrl+C: exit 130 (130)
PASS Ctrl+C: file untouched
PASS Ctrl+C: no temp left
PASS no terminal: works (0)
PASS full disk: fails (1)
PASS full disk: file untouched
PASS full disk: no temp left
     (the error was: awk: (FILENAME=/mnt/small/b.env FNR=1) warning: error writing standard)
PASS missing file: exit 1 (1)
passed 11, failed 0
exit=0
~~~

**هتشوف إيه:** shellcheck نضيف على الاتنين، و ١١ PASS والكود 0. وفي حالة الديسك المليان awk قال إنه مقدرش يكتب، و set -e وقف السكربت قبل mv، والـ trap مسح المؤقت.

**التصميم وليه:**
- **[[expect "name" COMMAND...]]:** بتشغّل الأمر زي ما هو ([[test]] أو grep)، من غير eval. أول نسخة كانت بتاخد الشرط كنص وتعمله eval، و shellcheck طلّع SC2016 على كل سطر، وبعدها [[ls | wc -l]] طلّع SC2012، فبقت [[find -mindepth 1]].
- **كل حاجة في [[mktemp -d]] و trap:** التست مبيسيبش حاجة وراه.
- **[[--preserve-status]]:** من غيره الكود كان هيبقى 124 بتاع timeout، والتست كان هيفشل غلط (ده اللي حصل في تشغيلة قبل التصليح).
- **الديسك المليان من [[docker run --tmpfs]]:** ديسك حقيقي صغير من غير صلاحيات زيادة، فالحالة دي بتتجرّب فعلًا مش بتتخمّن.

**ابني بتاعك:** خد سكربت بتشغّله على سيرفر، واكتب الجدول ده ليه، وكل سطر فيه «متجرّبش» حوّله لحالة في تست زي ده.` },
      ],
      items: [
        {
          cmd: "set -euo pipefail",
          title: "خلّي السكربت يقف عند أي غلطة",
          desc: "من غيرها bash بيكمّل عادي بعد الأمر اللي فشل، ودي كارثة في سكربت ديبلوي. [[-e]] يقف عند أول أمر يفشل، [[-u]] يقف لو استخدمت متغير مش متعرّف (بيمسك غلطات الكتابة)، و [[pipefail]] يخلي الـ pipe يفشل لو أي أمر فيه فشل، مش آخر واحد بس.",
          example: R`#!/usr/bin/env bash
set -euo pipefail

echo "Start"
cp nothing.txt /tmp/
echo "This never prints"`,
          try: "شغّله بسطر set ومن غيره وقارن.",
          practice: [
            { lvl: 'تحدي', t: R`**حالة من الشغل:** حارس رفع كان بيقارن [[md5sum "$cfg"]] قبل وبعد الاختبارات، وبيقف كل مرة بـ «الإعدادات اتغيّرت» حتى لما محدش لمسها. السكربت بيتشغّل من Git Bash، والمسار مرة بييجي [[/c/...]] ومرة [[C:\...]]. اعرف السبب بتجربة، وصلّح المقارنة، وزوّد على الحارس إنه يقف لو الاختبارات طبعت [[FAILED]] حتى لو خرجت بـ 0.`, done: R`طلّعت السطرين ولقيت [[\]] في أول واحد منهم، والنسخة المصلّحة بتقول [[same]] لنفس الملف بالشكلين، و [[MODE=fail]] بيوقف بـ [[stop: tests failed (exit 0)]].`, sol: R`~~~bash
a=$(md5sum "$PWD/settings.json"); b=$(md5sum "$(cygpath -w "$PWD/settings.json")")
echo "$a"; echo "$b"
[ "$a" = "$b" ] && echo "lines: same" || echo "lines: differ"
[ "$(echo "$a" | cut -d' ' -f1)" = "$(echo "$b" | cut -d' ' -f1)" ] && echo "cut -f1: same" || echo "cut -f1: differ"
echo "hash_of: $(md5sum < settings.json | cut -d' ' -f1)"
~~~

~~~text الناتج (Git Bash، المسار اتختصر لـ /c/lab)
41785110f322610e7b604051f4cc9963 */c/lab/settings.json
\41785110f322610e7b604051f4cc9963 *C:\\lab\\settings.json
lines: differ
cut -f1: differ
hash_of: 41785110f322610e7b604051f4cc9963
~~~

والحارس المصلّح هو [[guard.sh]] في قسم «٩. حارس قبل الرفع»، وناتج الأربع حالات هناك.

**ليه كده:** GNU [[md5sum]] لما اسم الملف فيه [[\]] بيكتبه مضاعف وبيبدأ السطر بـ [[\]]، فالبصمة نفسها بقت [[\4178...]] في سطر و [[4178...]] في التاني، وحتى أخد أول عمود مبيكفيش. [[md5sum < file]] مبيشوفش اسم أصلًا، فالبصمة نضيفة دايمًا. و [[FAILED]]: الكود اللي الـ runner بيرجّعه مش دليل لوحده، فبنقرا الناتج نفسه ([[grep -q 'FAILED' <<<"$out"]]).

الغلطة الشائعة: تشيل [[\]] بـ [[sed 's/^\\//']] وتكمّل: بتشتغل، بس بتعالج العرض مش السبب، وأي تغيير تاني في شكل السطر (اسم فيه مسافة أو سطر جديد) هيبوّظها تاني.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت فيه [[set -u]] وبعده [[echo "$UNDEFINED_VAR"]] وسطر تاني بيطبع after.`, done: R`بيطبع [[UNDEFINED_VAR: unbound variable]] ومبيطبعش after، و [[echo $?]] بيطبع [[1]]. ومن غير [[set -u]] بيطبع سطر فاضي ويكمّل عادي.`, sol: R`~~~bash unset.sh
#!/usr/bin/env bash
set -u
echo "value: $UNDEFINED_VAR"
echo "after"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ loose.sh = نفس الملف من غير سطر set -u)
$ bash unset.sh; echo "exit=$?"
unset.sh: line 3: UNDEFINED_VAR: unbound variable
exit=1
$ sed "/set -u/d" unset.sh > loose.sh; bash loose.sh; echo "exit=$?"
value: 
after
exit=0
~~~

**ليه كده:** [[set -u]] بيخلّي أي متغير مش معرّف غلطة: bash بيطبع اسم الملف ورقم السطر واسم المتغير، ويخرج بـ 1 قبل ما يوصل لـ after. من غيره المتغير المش معرّف بيتفك لنص فاضي، فطلع [[value: ]] والسكربت كمّل عادي بكود 0.

**الغلطة اللي بتحصل:** غلطة إملائية في اسم متغير ([[$DIRR]] بدل [[$DIR]]) من غير [[set -u]] بتبقى نص فاضي في صمت، زي ما النسخة التانية عملت. ده اللي بيحوّل [[rm -rf "$DIRR/"*]] لـ [[rm -rf /*]]. ولو متغير مسموح يبقى فاضي، اكتبه [[$__{VAR:-}]] عشان set -u يعدّيه.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[grep nothing /etc/passwd | wc -l; echo $?]] مرة عادي ومرة بعد [[set -o pipefail]].`, done: R`الاتنين بيطبعوا العدد [[0]]، بس exit code الأول [[0]] والتاني [[1]]. يعني من غير pipefail سكربت بيعمل [[grep ... | wc -l]] عمره ما هيعرف إن grep فشل أو إن الملف مش موجود.`, sol: R`~~~bash
grep nothing /etc/passwd | wc -l; echo "exit=$?"
set -o pipefail; grep nothing /etc/passwd | wc -l; echo "exit=$?"; set +o pipefail
grep nothing /etc/nosuch | wc -l; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ grep nothing /etc/passwd | wc -l; echo "exit=$?"
0
exit=0
$ set -o pipefail; grep nothing /etc/passwd | wc -l; echo "exit=$?"; set +o pipefail
0
exit=1
$ grep nothing /etc/nosuch | wc -l; echo "exit=$?"
grep: /etc/nosuch: No such file or directory
0
exit=0
~~~

**ليه كده:** الـ exit code بتاع أي pipe هو بتاع آخر أمر فيه. [[wc -l]] نجح وطبع 0، فالـ pipe كله 0 حتى لو grep ملقاش حاجة (كود 1). مع [[pipefail]] الكود بقى كود آخر أمر فشل في الـ pipe (الأيمن فيهم)، وهنا مفيش غير grep فطلع 1. ولو فيه أكتر من أمر فاشل، الأيمن هو اللي بيكسب:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ set -o pipefail; (exit 3) | (exit 5) | true; echo "exit=$?"; set +o pipefail
exit=5
~~~

**الغلطة اللي بتحصل:** التالتة أخطر: الملف مش موجود أصلًا، و grep طبع الغلط وخرج 2، والـ pipe برضه 0. سكربت من غير pipefail هيكمّل على أساس إن «العدد صفر» وهو مقراش حاجة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[help set]] فيه سطر واحد بس عن [[-e]]، فاقرا الباقي في man bash (عند [[set -e]]، أو صفحة bash(1) على man7.org) واعرف الأوامر اللي [[set -e]] مبيقفش عندها. وجرّب: [[bash -c 'set -e; false || true; echo still']] و [[bash -c 'set -e; f() { false; echo inside; }; if f; then echo ok; fi']].`, done: R`الأولى طبعت [[still]]: أي أمر في [[||]] أو [[&&]] (ما عدا الأخير) أو في شرط [[if]] مش بيوقف. والتانية طبعت [[inside]] و [[ok]]: الدالة اتنادت جوه [[if]] فـ [[-e]] اتقفل جواها كلها. ونفس الدالة لوحدها ([[f; echo after]]) وقفت والكود 1.`, sol: R`~~~bash
help set | grep -- '-e  Exit'
curl -s https://man7.org/linux/man-pages/man1/bash.1.html | sed -e 's/<[^>]*>//g' -e 's/&amp;/\&/g' | grep -A 10 'The shell does not exit if the'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ صفحة man bash الرسمية من man7.org لأن الـ image المتصغّرة مفيهاش man pages)
$ help set | grep -- '-e  Exit'
      -e  Exit immediately if a command exits with a non-zero status.
$ curl -s https://man7.org/linux/man-pages/man1/bash.1.html | sed -e 's/<[^>]*>//g' -e 's/&amp;/\&/g' | grep -A 10 'The shell does not exit if the'
                      non-zero status.  The shell does not exit if the
                      command that fails is part of the command list
                      immediately following a while or until reserved
                      word, part of the test following the if or elif
                      reserved words, part of any command executed in a
                      && or || list except the command following the
                      final && or ||, any command in a pipeline but the
                      last (subject to the state of the pipefail shell
                      option), or if the command's return value is being
                      inverted with !.  If a compound command other than
                      a subshell returns a non-zero status because a
$ bash -c 'set -e; false || true; echo still'
still
$ bash -c 'set -e; f() { false; echo inside; }; if f; then echo ok; fi'
inside
ok
$ bash -c 'set -e; f() { false; echo inside; }; f; echo after'; echo "exit=$?"
exit=1
~~~

**ليه كده:**
- [[help set]] فيه سطر واحد بس عن [[-e]]. اللستة الكاملة في man bash: set -e مبيقفش لو الأمر الفاشل في شرط while أو until أو if أو elif، أو في [[&&]] و [[||]] ما عدا آخر أمر، أو مش آخر أمر في pipe، أو قبله [[!]].
- **[[false || true]]:** false جوه [[||]] ومش الأخير، فكمّل وطبع still.
- **[[if f]]:** الفانكشن كلها اتنفّذت كجزء من شرط if، فـ [[-e]] اتقفل جواها كلها: false عدّت وطبعت inside، والفانكشن رجّعت 0 (كود آخر echo) فطبعت ok.
- **[[f; echo after]]:** نفس الفانكشن برا أي شرط: وقفت عند false والكود 1.

**الغلطة الشائعة:** تعتمد على set -e جوه فانكشن فيها فحوصات، وبعدين تناديها في [[if]] أو بـ [[f || ...]]. الحماية كلها بتتقفل جواها في صمت، زي التشغيلة التانية. لو الفانكشن لازم تقف، افحص جواها بإيدك: [[cmd || return 1]].` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** فخ [[((n++))]]: سكربت فيه [[set -e]] و [[n=0]] ولوب على ٣ حاجات بيعمل [[((n++))]] ويطبع counted، وفي الآخر total.`, done: R`بيخرج بـ [[1]] من غير ما يطبع ولا سطر: أول [[((n++))]] قيمته صفر، وده عند bash فشل. بعد ما تبدّلها بـ [[n=$((n + 1))]] بيطبع التلات سطور و [[total 3]] و exit 0.`, sol: R`~~~bash count.sh (قبل وبعد)
# before:
  ((n++))
# after:
  n=$((n + 1))
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ count.v1.sh بـ ((n++)) و count.sh بـ n=$((n + 1)))
$ bash count.v1.sh; echo "exit=$?"
exit=1
$ bash count.sh; echo "exit=$?"
counted a
counted b
counted c
total 3
exit=0
~~~

**ليه كده:** [[(( ))]] بيرجّع 1 لما قيمة الحسبة صفر. [[n++]] بيرجّع القيمة **قبل** الزيادة، وأول مرة كانت 0، فالأمر «فشل» و set -e قفل السكربت قبل أول echo، ومن غير أي رسالة. [[n=$((n + 1))]] أمر تعيين مفيهوش [[$( )]]، وده بيرجّع 0 مهما كانت القيمة، فاللوب كمّل. (التعيين اللي فيه [[$( )]] بيرجّع كود الأمر اللي جواه، زي [[x=$(grep -c ...)]] في وحدة المتغيرات.)

**الغلطة الشائعة:** تصلّحها بـ [[((++n))]]. ده بيعدّي هنا لأن القيمة بعد الزيادة 1، بس نفس الفخ بيرجع لو بدأت من -1، أو لو عملت [[((n--))]] لحد صفر:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash -c 'set -e; n=-1; ((++n)); echo "after ++n: n=$n"'; echo "exit=$?"
exit=1
$ bash -c 'set -e; n=2; while true; do ((n--)); echo "n=$n"; done'; echo "exit=$?"
n=1
n=0
exit=1
~~~

في التانية [[n--]] رجّع 2 وبعدين 1 (نجاح)، والمرة التالتة رجّع 0 فالسكربت وقف. التعيين بـ [[$(( ))]] مفيهوش الفخ ده خالص.` },
            { lvl: 'تحدي', t: R`**refactor:** سكربت قديم فيه بعد كل أمر سطرين [[if [ $? -ne 0 ]; then exit 1; fi]] (٤ أوامر يعني ٨ سطور فحص). اكتبه بـ [[set -euo pipefail]] في أوله، وسيب رسالة بس للأمر اللي محتاج شرح: [[cp a b || { echo "copy failed" >&2; exit 1; }]].`, done: R`النسخة الجديدة أقصر بحوالي ٨ سطور ([[wc -l]] على الاتنين)، ولما [[a]] مش موجود الاتنين بيقفوا عند نفس الأمر بكود 1، والجديدة بتطبع [[copy failed]]. ولو نسيت فحص في القديم كان هيكمّل، في الجديد مستحيل تنسى.`, sol: R`~~~bash old-copy.sh
#!/usr/bin/env bash
mkdir -p out
if [ $? -ne 0 ]; then exit 1; fi
cp a out/b
if [ $? -ne 0 ]; then exit 1; fi
gzip -kf out/b
if [ $? -ne 0 ]; then exit 1; fi
ls out
if [ $? -ne 0 ]; then exit 1; fi
~~~

~~~bash new-copy.sh
#!/usr/bin/env bash
set -euo pipefail
mkdir -p out
cp a out/b || { echo "copy failed" >&2; exit 1; }
gzip -kf out/b
ls out
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ الأول من غير ملف a، وبعدين بيه)
$ wc -l old-copy.sh new-copy.sh
  9 old-copy.sh
  6 new-copy.sh
 15 total
$ bash old-copy.sh; echo "exit=$?"; bash new-copy.sh; echo "exit=$?"
cp: cannot stat 'a': No such file or directory
exit=1
cp: cannot stat 'a': No such file or directory
copy failed
exit=1
$ echo hi > a; bash old-copy.sh; echo "exit=$?"; rm -r out; bash new-copy.sh; echo "exit=$?"
b
b.gz
exit=0
b
b.gz
exit=0
~~~

**ليه كده:** [[set -euo pipefail]] بيعمل نفس فحص الـ [[if [ $? -ne 0 ]; then exit 1; fi]] بعد كل أمر لوحده، فالـ ٤ فحوصات اتشالوا (٩ سطور بقوا ٦). الاتنين وقفوا عند cp بكود 1، والجديد زوّد [[copy failed]] لأن ده الأمر الوحيد اللي محتاج شرح. وفي الحالة السليمة الاتنين طلّعوا نفس الناتج.

**الغلطة الشائعة:** تسيب الفحوصات القديمة جنب set -e. الفحص [[if [ $? -ne 0 ]; then exit 1; fi]] بعد أمر فشل مش هيتنفّذ أصلًا، لأن set -e قفل السكربت قبله، فهو سطر ميت بيوهم اللي بيقرا إن فيه رسالة.` },
          ],
          flag: "script",
          deep: {
            why: "bash افتراضيًا «متسامح» بشكل خطير: لو أمر فشل، بيكمّل عادي للي بعده. في سكربت deploy، يعني [[git pull]] فشل، والسكربت كمّل وعمل build وريستارت بالكود القديم أو المتبوّظ، وانت فاكر إن كله تمام.",
            how: R`[[set]] بيغيّر سلوك bash، والتلات اختيارات دول بيخلوه صارم:

[[-e]]: لو أي أمر رجع فشل (exit code مش 0)، السكربت يقف فورًا. إلا لو الأمر جزء من شرط ([[if]] أو [[||]] أو [[&&]])، لأنك في الحالة دي متوقع إنه ممكن يفشل وبتتعامل معاه.

[[-u]]: لو استخدمت متغير مش متعرّف، يقف. من غيره bash بيعتبره فاضي ويكمّل. تخيّل غلطة كتابة [[$DIRR]] بدل [[$DIR]] في [[rm -rf "$DIRR/"]]، من غير [[-u]] تبقى [[rm -rf /]].

[[-o pipefail]]: في الـ pipe، bash افتراضيًا بيبص على exit code آخر أمر بس. فـ [[curl bad-url | jq .]] ممكن يعتبر نجح لأن [[jq]] نجح. [[pipefail]] بيخلي الـ pipe كله يفشل لو أي جزء فيه فشل.

وفي المثال، [[cp nothing.txt]] بيفشل، فالسكربت بيقف، والسطر الأخير عمره ما بيتطبع.`,
            when: "في أول أي سكربت هيشتغل على سيرفر أو هيعمل حاجة مهمة. خليها عادة: السطر التاني بعد الـ shebang.",
            mistakes: "إنك تحطها وتستغرب إن السكربت بقى بيقف في أماكن، وده بيكشف مشاكل كانت مستخبية. ولو أمر متوقع يفشل ومش مهم، اكتب بعده [[|| true]]. وتفتكر إنها بتمسك كل فشل: أداة بتطبع FAILED أو تحذيرات وتخرج 0 محتاجة تقرا ناتجها بنفسك."
          },
          teach: R`## الفكرة

السكربت ده ٦ سطور، والمهم فيهم سطر واحد: [[set -euo pipefail]]. هنشغّل نفس السكربت مرة بالسطر ده ومرة من غيره ونقارن. كل اللي تحت اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي.

---

## ١. [[#!/usr/bin/env bash]]

أول سطر اسمه **shebang**: [[#!]] وبعده البرنامج اللي هيشغّل الملف لما تكتب [[./script.sh]]. و [[/usr/bin/env bash]] معناها «دوّر على bash في الـ PATH وشغّله»، فيشتغل حتى لو bash متسطب في مكان تاني (زي الماك مع Homebrew).

---

## ٢. [[set -euo pipefail]]

[[set]] أمر جوه bash بيغيّر سلوكه هو. والسطر ده ٣ اختيارات مكتوبين لازقين في بعض:

| الحتة | اسمها الطويل | بتعمل إيه |
|---|---|---|
| [[-e]] | errexit | أي أمر يرجع exit code مش 0، السكربت يقف |
| [[-u]] | nounset | أي متغير مش متعرّف، السكربت يقف |
| [[-o pipefail]] | pipefail | الـ pipe يفشل لو أي أمر جواه فشل |

و [[-o]] معناها «فعّل الاختيار اللي اسمه كذا»، و [[pipefail]] ملوش حرف مختصر، عشان كده بيتكتب باسمه. وتقدر تتأكد إنهم اتفعّلوا:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash -c 'set -euo pipefail; set -o | grep -E "^(errexit|nounset|pipefail)"'
errexit        	on
nounset        	on
pipefail       	on
~~~

---

## ٣. باقي السكربت

~~~bash
echo "Start"
cp nothing.txt /tmp/
echo "This never prints"
~~~

[[cp nothing.txt /tmp/]] هيفشل لأن مفيش ملف بالاسم ده. السؤال: السطر التالت هيتنفذ ولا لأ؟

---

## ٤. التجربة: من غير السطر ومعاه

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ من غير set)
$ cat s0.sh; bash s0.sh; echo "exit=$?"
#!/usr/bin/env bash

echo "Start"
cp nothing.txt /tmp/
echo "This never prints"
Start
cp: cannot stat 'nothing.txt': No such file or directory
This never prints
exit=0
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ مع set -euo pipefail)
$ cat s1.sh; bash s1.sh; echo "exit=$?"
#!/usr/bin/env bash
set -euo pipefail

echo "Start"
cp nothing.txt /tmp/
echo "This never prints"
Start
cp: cannot stat 'nothing.txt': No such file or directory
exit=1
~~~

([[exit=]] ده [[echo $?]] بعد السكربت، و [[$?]] فيه الـ exit code بتاع آخر حاجة اتشغلت.)

من غيره السكربت كمّل **وكمان رجع 0**، يعني قال «نجحت» وهو فشل في النص. ومعاه وقف عند [[cp]] ورجع 1، وده الـ exit code بتاع [[cp]] نفسه.

---

## ٥. [[-u]] لوحده

~~~bash
set -u
DIR=/x
echo "$DIRR/"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ u.sh هو الكود اللي فوق، و u-nou.sh نفسه من غير set -u)
$ bash u.sh; echo "exit=$?"
u.sh: line 3: DIRR: unbound variable
exit=1
$ bash u-nou.sh; echo "exit=$?"
/
exit=0
~~~

غلطة كتابة ([[DIRR]] بدل [[DIR]]) والسكربت وقف وقالك رقم السطر. ومن غير [[-u]] نفس السطر طبع [[/]] بس: المتغير اتعامل كأنه فاضي. تخيّل السطر ده [[rm -rf]].

---

## ٦. [[pipefail]] لوحده

الـ exit code بتاع pipe هو بتاع **آخر** أمر فيه. [[false]] أمر بيفشل دايمًا، و [[true]] بينجح دايمًا:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash -c 'false | true; echo $?; set -o pipefail; false | true; echo $?'
0
1
$ bash -c 'cat nofile | wc -l; echo "exit=$?"; set -o pipefail; cat nofile | wc -l; echo "exit=$?"'
cat: nofile: No such file or directory
0
exit=0
cat: nofile: No such file or directory
0
exit=1
$ cat nofile | wc -l; echo "PIPESTATUS=$__{PIPESTATUS[*]}"
cat: nofile: No such file or directory
0
PIPESTATUS=1 0
~~~

ومثال أقرب للحقيقة: [[cat nofile | wc -l]] بيطبع [[0]] وكأن الملف فاضي، ومع [[pipefail]] الـ pipe كله رجع 1. والمتغير [[PIPESTATUS]] بيوريك الـ exit code بتاع كل أمر: [[1 0]].

---

## ٧. إمتى [[-e]] مش بيوقف؟

لو الأمر جزء من شرط، bash بيعتبر إنك متوقع فشله:

~~~bash
set -e
if cp nothing.txt /tmp/ 2>/dev/null; then echo y; else echo "handled"; fi
cp nothing.txt /tmp/ 2>/dev/null || echo "or handled"
echo still
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ e.sh هو الكود اللي فوق)
$ bash e.sh; echo "exit=$?"
handled
or handled
still
exit=0
~~~

ودي الطريقة الصح لأمر عادي إنه يفشل: [[|| true]] أو [[|| echo ...]].

---

## ٨. [[sh script.sh]] غلط

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ s.sh فيه الـ shebang و set -euo pipefail و echo)
$ sh s.sh; echo "exit=$?"; ls -l /bin/sh
s.sh: 2: set: Illegal option -o pipefail
exit=2
lrwxrwxrwx 1 root root 4 Mar 31  2024 /bin/sh -> dash
~~~

[[sh]] على أوبونتو لينك لـ dash (آخر سطر)، شيل أصغر من bash. شغّل بـ [[bash s.sh]] أو [[./s.sh]] (والـ shebang يختار bash).

---

## ٩. حارس قبل الرفع: مش كل فشل بيرجّع كود غلط

**الموقف:** قبل ما ترفع نسخة، عايز سكربت يقف لو: الاختبارات فشلت، أو الـ lint طلّع أي تحذير، أو الاختبارات لمست ملف إعدادات اليوزر الحقيقي. والمشكلة إن الـ test runner بتاعنا **بيخرج 0 حتى لو اختبار فشل** (runners كتير بتعمل كده مع إعدادات معيّنة)، والـ lint بيطبع تحذيرات ويخرج 0. يعني [[set -e]] لوحده مش هيمسك حاجة.

~~~bash guard.sh
#!/usr/bin/env bash
# guard.sh: ميرفعش غير لو الاختبارات نجحت فعلًا، والـ lint فاضي، وملف إعدادات اليوزر متلمسش
set -uo pipefail
cfg=$__{CFG:?set CFG to the user config file}
hash_of() { md5sum < "$1" | cut -d' ' -f1; }
before=$(hash_of "$cfg")
out=$(bash ./run-tests.sh 2>&1); code=$?
printf '%s\n' "$out" | tail -n 2
if [ "$code" -ne 0 ] || grep -q 'FAILED' <<<"$out"; then echo "stop: tests failed (exit $code)"; exit 1; fi
lint=$(bash ./lint.sh 2>&1)
if [ -n "$lint" ]; then printf 'stop: lint not empty:\n%s\n' "$lint"; exit 1; fi
after=$(hash_of "$cfg")
if [ "$before" != "$after" ]; then echo "stop: tests changed $cfg ($before -> $after)"; exit 1; fi
echo "ok to upload"
~~~

والـ runner والـ lint التجريبيين ([[MODE]] بيخليهم يتصرفوا بشكل معيّن)، والتشغيل:

~~~bash run-tests.sh
# test runner تجريبي: بيطبع النتايج وبيخرج 0 دايمًا (زي runners كتير لما تعدّي --no-fail)
echo "test parse ... ok"
if [ "$__{MODE:-ok}" = fail ]; then echo "test save ... FAILED"; else echo "test save ... ok"; fi
if [ "$__{MODE:-ok}" = cfg ]; then echo '{"theme":"light"}' > "$CFG"; fi
echo "test result: done"
exit 0
~~~

~~~bash lint.sh
if [ "$__{MODE:-ok}" = lint ]; then echo "warning: unused variable: count (src/main.lab:12)"; fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ guard.sh و run-tests.sh و lint.sh هم اللي فوق)
$ export CFG="$PWD/settings.json"
for m in ok fail lint cfg; do echo '{"theme":"dark"}' > settings.json; echo "=== MODE=$m"; MODE=$m bash guard.sh; echo "exit=$?"; done
=== MODE=ok
test save ... ok
test result: done
ok to upload
exit=0
=== MODE=fail
test save ... FAILED
test result: done
stop: tests failed (exit 0)
exit=1
=== MODE=lint
test save ... ok
test result: done
stop: lint not empty:
warning: unused variable: count (src/main.lab:12)
exit=1
=== MODE=cfg
test save ... ok
test result: done
stop: tests changed /home/bob/lab/g0/settings.json (41785110f322610e7b604051f4cc9963 -> 710df95d89cb4599890d9f208eb698b7)
exit=1
~~~

- [[set -uo pipefail]] **من غير** [[-e]] هنا عن قصد: عايزين [[out=$(...)]] يكمّل لو الاختبارات فشلت عشان نقرا الكود ونطبع السبب بنفسنا. ([[-e]] كان هيقفل السكربت ساكت.)
- [[$__{CFG:?...}]]: لو [[CFG]] مش متعرّف أو فاضي، السكربت يقف بالرسالة دي. أحسن من إنه يحسب بصمة لملف اسمه فاضي.
- [[out=$(... 2>&1); code=$?]]: الناتج كله في متغير (stdout و stderr)، والكود في متغير تاني على طول قبل أي أمر يغيّر [[$?]].
- [[grep -q 'FAILED' <<<"$out"]]: دوّر في المتغير نفسه. [[MODE=fail]]: الكود [[0]] بس الكلمة موجودة، فوقف [[stop: tests failed (exit 0)]]. ده بالظبط اللي [[set -e]] مكانش هيشوفه.
- [[if [ -n "$lint" ]; then]]: أي سطر من الـ lint = وقوف. «تحذير واحد بس» النهارده هو عشرين بعد شهر.
- **البصمة قبل وبعد:** [[MODE=cfg]] الاختبار كتب في ملف اليوزر الحقيقي، والبصمة اتغيّرت فوقف. (الصح إن الاختبارات تستخدم ملف مؤقت، والحارس ده بيمسكها لو حد نسي.)

### فخ: [[md5sum]] بيحط [[\]] في أول السطر

أول نسخة كانت بتقارن **سطر** [[md5sum]] كله، والملف اتقرا مرة بمسار Git Bash ومرة بمسار ويندوز:

~~~text الناتج (Git Bash، نفس الملف بالظبط)
41785110f322610e7b604051f4cc9963 */c/lab/settings.json
\41785110f322610e7b604051f4cc9963 *C:\\lab\\settings.json
lines: differ
cut -f1: differ
\41785110f322610e7b604051f4cc9963
~~~

- [[*]] قبل الاسم = الملف اتقرا binary (العادي على ويندوز).
- لو اسم الملف فيه [[\]] (أي مسار ويندوز)، GNU [[md5sum]] بيكتبه [[\\]] **وبيحط [[\]] في أول السطر** عشان يقول «الاسم ده متعلّم عليه». فحتى [[cut -d' ' -f1]] بيطلّع [[\4178...]] مش [[4178...]]، والمقارنة قالت «اتغيّر» والملف زي ما هو.
- الحل اللي في [[guard.sh]]: [[md5sum < "$1"]]: الملف بيدخل من stdin، فمفيش اسم خالص (السطر [[41785110... *-]])، و [[cut]] بياخد البصمة بس. نفس الرقم مهما كان شكل المسار.

---
## باقي خيارات [[set]] و [[shopt]] للسكربتات، و [[time]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الوحدة دي (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ cat e.sh; bash e.sh; echo "exit=$?"
set -e
trap 'echo "ERR trap: line $LINENO"' ERR
f(){ false; echo "after false"; }
f
exit=1
ali@lab:~/x$ sed -i "1s/.*/set -eE/" e.sh; bash e.sh; echo "exit=$?"
ERR trap: line 3
exit=1
ali@lab:~/x$ cat ie.sh; bash ie.sh
set -e
v=$(false; echo "kept going inside \$( )")
echo "v=$v"
v=kept going inside $( )
ali@lab:~/x$ sed -i "1s/.*/set -e; shopt -s inherit_errexit/" ie.sh; bash ie.sh; echo "exit=$?"
exit=1
ali@lab:~/x$ bash lp.sh
without lastpipe: n=0
with lastpipe: n=2
ali@lab:~/x$ touch a.txt b.txt; set -f; echo *.txt; set +f; echo *.txt
*.txt
a.txt b.txt
ali@lab:~/x$ set -o noglob; echo *.txt; set +o noglob
*.txt
ali@lab:~/x$ printf "echo start\nif true; then\n  echo ok\n" > broken.sh; bash -n broken.sh; echo "exit=$?"
broken.sh: line 4: syntax error: unexpected end of file
exit=2
ali@lab:~/x$ bash -n e.sh; echo "exit=$?"
exit=0
ali@lab:~/x$ printf "name=ali\necho \"hi \$name\"\n" > v.sh; bash -v v.sh
name=ali
echo "hi $name"
hi ali
ali@lab:~/x$ printf "name=ali\necho \"hi \$name\"\n" > v.sh; bash -x v.sh
+ name=ali
+ echo 'hi ali'
hi ali
ali@lab:~/x$ bash -c "set -o posix; set -o | grep posix"; bash --posix -c "echo \$POSIXLY_CORRECT"
posix          	on
y
ali@lab:~/x$ bash m.sh
no -m: jobs pgid=     13 script pgid=     13
[1]   Terminated              sleep 30
with -m: jobs pgid=     61 script pgid=     13
ali@lab:~/x$ bash al.sh
al.sh: line 2: ll: command not found
a.txt
ali@lab:~/x$ time sleep 0.3

real	0m0.302s
user	0m0.000s
sys	0m0.001s
ali@lab:~/x$ time (sleep 0.1; seq 300000 | sort -n > /dev/null)

real	0m0.173s
user	0m0.064s
sys	0m0.011s
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[set -E]] (أو [[set -o errtrace]]) | الـ [[trap ... ERR]] يشتغل جوه الفانكشنز كمان. من غيره السكربت وقف بـ exit 1 **ساكت** لأن الخطأ كان جوه [[f]]؛ بـ [[-E]] طبع [[ERR trap: line 3]]. حطه جنب [[-e]] لو عندك trap ERR |
| [[shopt -s inherit_errexit]] | [[set -e]] يتطبق جوه [[$( )]] كمان. من غيره [[false]] جوه [[$( )]] اتجاهل والسكربت كمّل ([[kept going]])؛ معاه وقف بـ exit 1 |
| [[shopt -s lastpipe]] | آخر أمر في الـ pipe يتنفذ في الشيل نفسه مش subshell، فالمتغيرات اللي اتغيرت في [[while read]] بتفضل ([[n=2]] بدل [[n=0]]). بيشتغل في السكربتات بس (لما job control مقفول) |
| [[set -f]] (أو [[set -o noglob]]) | يقفل الـ glob: [[*.txt]] فضلت نص. مفيد لما بتعالج نصوص فيها [[*]] من غير quotes. [[set +f]] يرجّعه |
| [[bash -n]] (أو [[set -n]] و [[set -o noexec]] جوه السكربت) | يقرا السكربت ويدوّر على أخطاء syntax **من غير ما ينفذ**: [[unexpected end of file]] (ناقص [[fi]]) و exit 2. اعمله قبل ما تشغّل سكربت على سيرفر |
| [[bash -v]] (أو [[set -v]] و [[set -o verbose]] جوه السكربت) | يطبع كل سطر **زي ما هو مكتوب** قبل تنفيذه ([[$name]] زي ما هي). [[-x]] بيطبعه **بعد** التوسيع ([[hi ali]]) |
| [[set -o posix]] | يخلي bash يمشي على معيار POSIX في الحالات اللي بيختلف فيها. [[bash --posix]] نفس الحاجة وبيعرّف [[POSIXLY_CORRECT]]. مفيد تختبر سكربت هيشتغل على sh |
| [[set -m]] (أو [[set -o monitor]]) | job control جوه سكربت: كل أمر في الخلفية ياخد process group لوحده (61 بدل 13 بتاع السكربت)، فـ Ctrl+C على السكربت مايوصلوش، و [[kill -- -PGID]] يقتله هو وولاده |
| [[shopt -s expand_aliases]] | الـ aliases مقفولة في السكربتات ([[ll: command not found]]). الخيار ده يفتحها للأسطر اللي **بعده**. الأحسن فانكشن بدل alias في السكربت |
| [[time sleep 0.3]] | [[time]] كلمة في bash (مش برنامج): [[real]] الوقت الفعلي، و [[user]]/[[sys]] وقت الـ CPU. [[time ( ... )]] يقيس مجموعة أوامر مع بعض |

## الخلاصة

- [[set -euo pipefail]] السطر التاني في أي سكربت مهم: يقف عند أول فشل، أو متغير مش متعرّف، أو فشل جوه pipe.
- من غيره السكربت ممكن يرجع 0 وهو فشل، و cron أو CI يصدّقوه.
- الأمر اللي فشله عادي: حطه في [[if]] أو بعده [[|| true]].
- على الماك نفس الكلام في bash 3.2 اللي جاي مع الجهاز.`,
          lines: [
            "[[-e]] يوقف السكربت عند أول أمر يفشل، و [[-u]] يوقفه لو استخدمت متغير مش متعرّف (غالبًا غلطة في الاسم)، و [[-o pipefail]] يخلي الـ pipe كله يفشل لو أي أمر في نصه فشل، مش آخر أمر بس. من غيرهم bash بيكمّل بعد الغلطة وكأن مفيش حاجة.",
            "أول أمر بيتنفذ ويطبع [[Start]] عادي، لأن مفيش غلطة لسه. ده يوريك إن الوضع الصارم مبيأثرش على الأوامر اللي بتنجح.",
            "[[cp]] بيفشل لأن [[nothing.txt]] مش موجود، فبيطبع [[cannot stat 'nothing.txt']] ويرجع [[1]]. وبسبب [[-e]] السكربت كله بيقف هنا بنفس الكود ده.",
            "السطر ده عمره ما بيتنفذ، لأن السكربت وقف عند [[cp]]. من غير [[set -e]] كان هيتطبع، والسكربت كان هيكمّل يشتغل على نتيجة خطوة فشلت."
          ],
          sol: R`مع السطر: [[Start]] وبعده [[cp: cannot stat 'nothing.txt': No such file or directory]] والسكربت بيقف، و [[echo $?]] = 1. من غيره: نفس الـ error بس السكربت بيكمّل ويطبع [[This never prints]]، و [[echo $?]] = 0، يعني السكربت بيقول إنه نجح وهو فشل في النص.

ده أخطر من الـ error نفسه: أي حاجة بتشغّل السكربت (CI أو cron) هتفتكر كله تمام. ولو شغّلته بـ [[sh script.sh]] على أوبونتو، هيقع بـ [[set: Illegal option -o pipefail]]، لأن [[sh]] هناك هو dash مش bash؛ شغّله بـ [[bash script.sh]] أو [[./script.sh]].`,
          ref: [
            { t: R`bash(1): The Set Builtin (-e و -u و -o pipefail) والحالات اللي -e مبيقفش فيها`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: set`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/$?",
            "bash/if",
            "bash/function",
          ],
        },
        {
          cmd: "trap",
          title: "نضّف وراك حتى لو السكربت فشل",
          desc: R`[[trap 'أوامر' EXIT]] بيقول لـ bash: «لما السكربت يخلص، بأي طريقة، نفّذ الأوامر دي الأول»، سواء خلص عادي، أو وقف بسبب غلطة، أو اليوزر داس Ctrl+C. ده المكان اللي بتمسح فيه الملفات المؤقتة.

و [[ERR]] بدل [[EXIT]] معناها «نفّذها لما أي أمر يفشل»، و [[$LINENO]] رقم السطر اللي حصل فيه الفشل، و [[>&2]] يطبع الرسالة على قناة الأخطاء. والأوامر بين single quotes عشان المتغيرات جواها تتقري وقت التنفيذ مش وقت التعريف.

و [[mktemp -d]] بيعمل فولدر مؤقت باسم عشوائي مش هيتكرر (ليه درس لوحده بعد ده). و [[curl -fsSL]]: [[-f]] يفشل لو الرد error، و [[-s]] ساكت، و [[-S]] يطبع الأخطاء بس، و [[-L]] يتبع التحويلات. و [[wc -c]] عدد البايتات.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
trap 'echo "Failed at line $LINENO" >&2' ERR

cd "$TMP"
curl -fsSL https://example.com -o page.html
wc -c page.html`,
          try: "غيّر الرابط لرابط غلط، وشوف رسالة الـ ERR، واتأكد إن الفولدر المؤقت اتمسح.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[bash -c 'trap "echo bye" EXIT; exit 3'; echo $?]].`, done: R`بيطبع [[bye]] وبعدين [[3]]: الـ trap اشتغل ومغيّرش exit code.`, sol: R`~~~bash
bash -c 'trap "echo bye" EXIT; exit 3'; echo $?
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash -c 'trap "echo bye" EXIT; exit 3'; echo $?
bye
3
~~~

**ليه كده:** [[exit 3]] بيبدأ الخروج، وقبل ما الشيل يقفل بيشغّل الـ EXIT trap، فطلع bye. وبعدها الشيل خرج بالكود اللي اتطلب (3)، والـ trap مغيّروش لأنه مكتبش exit بنفسه.

**الغلطة الشائعة:** تكتب [[exit 0]] جوه الـ EXIT trap «عشان تخرج نضيف». ساعتها أي سكربت فاشل هيرجّع 0، والـ cron أو الـ CI مش هيعرف إنه فشل. سيب الـ trap ينضّف بس (حسب man bash، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`**محاكاة:** قفل بسيط بـ [[mkdir]]: السكربت يعمل [[/tmp/myjob.lock]] أو يطبع already running ويخرج 1، وبعدها [[trap 'rmdir /tmp/myjob.lock' EXIT]] و [[sleep 30]]. شغّله في ترمنالين.`, done: R`التاني بيطبع already running و [[1]]. ولما تقفل الأول بـ Ctrl+C، [[ls -d /tmp/myjob.lock]] بيقول No such file: الـ EXIT trap اشتغل حتى مع Ctrl+C.`, sol: R`~~~bash lock.sh
#!/usr/bin/env bash
LOCK=/tmp/myjob.lock
mkdir "$LOCK" 2>/dev/null || { echo "already running" >&2; exit 1; }
trap 'rmdir "$LOCK"' EXIT
echo "working (pid $$)"
sleep 30
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، bash تفاعلي على pty؛ الأول في الخلفية بـ &، والتاني في نفس الترمنال، وبعدين fg و Ctrl+C اتبعتت كـ byte 3)
$ bash lock.sh &
[1] 99
$ working (pid 99)
bash lock.sh; echo "exit=$?"
already running
exit=1
$ fg
bash lock.sh
^C

$ 
$ echo "exit=$?"; ls -d /tmp/myjob.lock
exit=130
ls: cannot access '/tmp/myjob.lock': No such file or directory
~~~

**ليه كده:**
- **[[mkdir]] كقفل:** mkdir بيفحص وبيعمل في خطوة واحدة في الـ kernel، فلو اتنين حاولوا مع بعض واحد بس هينجح. التاني فشل، فطبع already running وخرج 1.
- **[[trap 'rmdir "$LOCK"' EXIT]]:** بعد ما القفل اتاخد بس، عشان التشغيلة اللي فشلت متمسحش قفل غيرها.
- **Ctrl+C:** الـ EXIT trap اشتغل وشال الفولدر، والكود 130 (128 + رقم SIGINT 2)، و [[ls -d]] بيقول مش موجود.

**الغلطة الشائعة:** تعمل القفل بـ [[[ -e lock ] || touch lock]]. ده خطوتين: اتنين ممكن يفحصوا في نفس اللحظة ويلاقوه مش موجود ويكمّلوا الاتنين. ده من المنطق، متجرّبش هنا.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[help trap]] لاقي إزاي تطبع الـ traps المتسجّلة، وإزاي تلغي واحد. جرّب: [[bash -c "trap 'echo bye' EXIT; trap -p"]].`, done: R`[[-p]] للطباعة و [[trap - EXIT]] للإلغاء. طبع [[trap -- 'echo bye' EXIT]] وبعده [[bye]] لما الشيل خلص. و [[trap -l]] بيطبع أسامي الإشارات زي [[kill -l]].`, sol: R`~~~bash
bash -c "trap 'echo bye' EXIT; trap -p"
bash -c "trap 'echo bye' EXIT; trap - EXIT; trap -p; echo end"
trap -l | head -2
help trap | grep -E '^\s+-[lp]'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash -c "trap 'echo bye' EXIT; trap -p"
trap -- 'echo bye' EXIT
bye
$ bash -c "trap 'echo bye' EXIT; trap - EXIT; trap -p; echo end"
end
$ trap -l | head -2
 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 4) SIGILL	 5) SIGTRAP
 6) SIGABRT	 7) SIGBUS	 8) SIGFPE	 9) SIGKILL	10) SIGUSR1
$ help trap | grep -E '^\s+-[lp]'
      -l	print a list of signal names and their corresponding numbers
      -p	display the trap commands associated with each SIGNAL_SPEC
~~~

**ليه كده:** [[trap -p]] بيطبع كل trap متسجّل بشكل تقدر تنسخه وتشغّله تاني. [[trap - EXIT]] (شرطة لوحدها) بيرجّع الإشارة لوضعها الأصلي، فـ trap -p مطبعش حاجة و bye مطلعتش. و [[trap -l]] نفس لستة [[kill -l]]. والسطرين الأخيرين من [[help trap]] نفسه.

**الغلطة الشائعة:** تلغي الـ trap بـ [[trap '' EXIT]] (نص فاضي). ده مش إلغاء، ده معناه «تجاهل الإشارة»، ومع SIGINT مثلًا Ctrl+C مش هيوقف السكربت خالص (حسب help trap، متجرّبش هنا).` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** trap على ERR بيطبع [[$LINENO]] و [[$BASH_COMMAND]] في سكربت فيه [[set -euo pipefail]]، وفانكشن فيها [[false]] في النص.`, done: R`من غير [[-E]] الـ trap مبيطبعش حاجة خالص والسكربت بيخرج 1 ساكت. بعد [[set -Eeuo pipefail]] بيطبع [[ERR at line N: false]] برقم السطر اللي جوه الفانكشن.`, sol: R`~~~bash errtrap.sh
#!/usr/bin/env bash
set -Eeuo pipefail
trap 'echo "ERR at line $LINENO: $BASH_COMMAND" >&2' ERR
step() {
  echo "step start"
  false
  echo "step end"
}
step
echo "done"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ errtrap.v1.sh = نفس الملف بـ set -euo pipefail من غير -E)
$ bash errtrap.v1.sh; echo "exit=$?"
step start
exit=1
$ bash errtrap.sh; echo "exit=$?"
step start
ERR at line 6: false
exit=1
$ grep -n false errtrap.sh
6:  false
~~~

**ليه كده:** الـ ERR trap مش بيتورّث جوه الفانكشنز من غير [[-E]] ([[errtrace]]). في النسخة الأولى false فشلت جوه step، و set -e قفل السكربت من جوه الفانكشن، وهناك مفيش trap، فخرج 1 ساكت بعد step start. مع [[-E]] الـ trap اشتغل جوه الفانكشن، و [[$LINENO]] رقم السطر الحقيقي (6، زي grep -n) و [[$BASH_COMMAND]] الأمر نفسه.

**الغلطة الشائعة:** تنسى -E وتفتكر الـ trap شغال لأنه بيطبع لما أمر فاشل يبقى برا الفانكشنز. أغلب السكربتات الكبيرة شغلها كله جوه فانكشنز، فالـ trap بيبقى ساكت في أكتر مكان محتاجه.` },
            { lvl: 'تحدي', t: R`**ابني:** [[cnt.sh]]: لوب [[for i in $(seq 100); do sleep 0.5; done]] وفوقه [[trap 'echo "stopped at $i"; exit 130' INT]]. ابعتله Ctrl+C بعد ثانيتين بـ [[timeout --preserve-status -s INT 2 bash cnt.sh; echo $?]].`, done: R`طبع [[stopped at 4]] (أو رقم قريب) و [[$?]] طبع 130، يعني السكربت عرف وقف فين وخرج بالكود الصح. ومن غير [[--preserve-status]] [[timeout]] بيرجّع 124 بتاعه هو حتى لو السكربت خرج بـ 130.`, sol: R`~~~bash cnt.sh
#!/usr/bin/env bash
trap 'echo "stopped at $i"; exit 130' INT
for i in $(seq 100); do sleep 0.5; done
echo "finished"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ timeout --preserve-status -s INT 2 bash cnt.sh; echo $?
stopped at 4
130
$ timeout -s INT 2 bash cnt.sh; echo $?
stopped at 4
124
~~~

**ليه كده:** [[timeout -s INT 2]] بيبعت SIGINT (زي Ctrl+C) بعد ثانيتين. الـ trap طبع [[$i]] اللي وصله (4 = حوالي 4 لفات × نص ثانية) وخرج 130. [[--preserve-status]] بيخلّي timeout يرجّع كود الأمر نفسه (130).

**الغلطة اللي ظهرت:** من غير [[--preserve-status]] الكود بقى 124، ده كود timeout نفسه معناه «الوقت خلص»، حتى لو السكربت خرج بكود تاني. لو بتفحص كود السكربت في تست، لازم الـ flag ده.` },
          ],
          flag: "script",
          deep: {
            why: "السكربت عمل ملفات مؤقتة، أو بدأ حاجة. ولو وقف في النص (error، أو Ctrl+C)، الحاجات دي بتفضل متسابة. [[trap]] بيضمن إن التنضيف يحصل مهما حصل.",
            how: R`[[trap 'أوامر' EXIT]] بتقول لـ bash: «لما السكربت يخلص، بأي طريقة، نفّذ الأوامر دي الأول». سواء خلص طبيعي، أو وقف بسبب [[set -e]]، أو اليوزر داس Ctrl+C.

و [[ERR]] بدل [[EXIT]] معناها «نفّذها لما أي أمر يفشل». و [[$LINENO]] فيه رقم السطر اللي حصل فيه الفشل، فرسالة الـ error تقولك فين بالظبط.

و [[>&2]] بتطبع الرسالة على قناة الأخطاء (2) بدل العادية، وده الصح لرسايل الـ error، عشان لو حد عمل pipe لناتج السكربت متدخلش معاه.

والأوامر بين single quotes، عشان المتغيرات جواها تتقري وقت التنفيذ مش وقت ما كتبت الـ trap.

و [[mktemp -d]] بيعمل فولدر مؤقت باسم عشوائي في [[/tmp]] مستحيل يتكرر، فلو السكربت شغال مرتين في نفس الوقت ميتخانقوش.`,
            when: "أي سكربت بيعمل ملفات مؤقتة. سكربت deploy عشان يسجّل إنه فشل وفين. أي حاجة لازم تتقفل أو تتمسح في الآخر.",
            mistakes: "double quotes في الـ trap، فالمتغيرات تتقري ساعة التعريف (ممكن تبقى لسه فاضية). وإنك تعمل ملفات مؤقتة بأسامي ثابتة زي [[/tmp/data.txt]]."
          },
          teach: R`## الفكرة

السكربت بيعمل فولدر مؤقت، ويسجّل مع bash «امسحه لما تخلص مهما حصل»، وبعدين ينزّل صفحة جواه. هنمشي عليه سطر سطر، ونشغّله برابط سليم وبرابط غلط. اتجرب في container أوبونتو 24.04 كيوزر عادي، وزوّدنا سطر [[echo "TMP is $TMP"]] بعد mktemp عشان نشوف المسار (فرقم سطر الـ curl بقى 10 بدل 9)، والرابط بقى [[$__{1:-https://example.com}]] عشان نجرّب روابط تانية من غير ما نعدّل الملف.

---

## ١. [[TMP=$(mktemp -d)]]

[[$( )]] بتشغّل الأمر اللي جواها وتحط ناتجه مكانها. و [[mktemp -d]] (d = directory) بيعمل فولدر جديد في [[/tmp]] باسم عشوائي ويطبع مساره. فـ [[TMP]] بقى فيه حاجة زي [[/tmp/tmp.zOSHMwynQd]] (أول سطر في ناتج التشغيل تحت).

---

## ٢. [[trap 'rm -rf "$TMP"' EXIT]]

[[trap]] بيسجّل أوامر تتنفذ لما حاجة معينة تحصل. شكله:

~~~text الشكل
trap  'الأوامر'  الحدث
~~~

و [[EXIT]] حدث بيحصل لما السكربت يخلص **بأي طريقة**: آخر سطر، أو [[exit]]، أو [[set -e]] وقّفه، أو Ctrl+C. والأمر نفسه [[rm -rf "$TMP"]]: امسح الفولدر وكل اللي جواه ([[-r]] بالفولدرات، [[-f]] من غير أسئلة ولا error لو مش موجود).

### ليه single quotes؟

لأن bash بيقرا الكلام اللي جوه الـ trap **وقت ما الحدث يحصل**، مش وقت ما كتبته. جرّبنا الفرق:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob)
$ bash -c 'X=old; trap "echo dq:$X" EXIT; X=new'
dq:old
$ bash -c "X=old; trap 'echo sq:\$X' EXIT; X=new"
sq:new
~~~

بـ double quotes [[$X]] اتبدّلت ساعة التعريف فطلعت القديمة. وبـ single quotes نفس السطر طبع [[sq:new]]. وهنا الفرق مش كبير لأن [[TMP]] مش هيتغير، بس خليها عادة.

---

## ٣. [[trap 'echo "Failed at line $LINENO" >&2' ERR]]

| الحتة | معناها |
|---|---|
| [[ERR]] | حدث بيحصل لما أي أمر يرجع فشل |
| [[$LINENO]] | متغير جاهز فيه رقم السطر اللي فشل |
| [[>&2]] | ابعت الرسالة لقناة 2 (stderr) بدل 1 (stdout) |

ودلوقتي الـ bash فيه trap اتنين على حدثين مختلفين، وتقدر تشوف المتسجّل بـ [[trap -p]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob)
$ bash -c "trap 'rm -rf \"\$TMP\"' EXIT; trap 'echo \"Failed at line \$LINENO\" >&2' ERR; trap -p"
trap -- 'rm -rf "$TMP"' EXIT
trap -- 'echo "Failed at line $LINENO" >&2' ERR
~~~

---

## ٤. [[cd "$TMP"]] و curl

~~~bash
cd "$TMP"
curl -fsSL https://example.com -o page.html
wc -c page.html
~~~

| الـ flag | معناه |
|---|---|
| [[-f]] | fail: لو السيرفر رد بـ 4xx أو 5xx اعتبره فشل |
| [[-s]] | silent: من غير شريط التقدم |
| [[-S]] | show-error: بس اطبع الأخطاء حتى مع [[-s]] |
| [[-L]] | location: اتبع التحويلات (301 و 302) |
| [[-o page.html]] | output: احفظ في الملف ده بدل الشاشة |

و [[wc -c]] (word count، و c = bytes) بيعد البايتات:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob؛ trap.sh هو الـ example بالسطرين المتزوّدين)
$ bash trap.sh; echo "exit=$?"
TMP is /tmp/tmp.zOSHMwynQd
577 page.html
exit=0
~~~

---

## ٥. برابط غلط

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob؛ tee بيحفظ الناتج عشان ناخد منه اسم الفولدر)
$ bash trap.sh https://nope.invalid 2>&1 | tee run.txt; echo "exit=$__{PIPESTATUS[0]}"
ls -d "$(sed -n "s/^TMP is //p" run.txt)"
TMP is /tmp/tmp.t7RoySWcYx
curl: (6) Could not resolve host: nope.invalid
Failed at line 10
exit=6
ls: cannot access '/tmp/tmp.t7RoySWcYx': No such file or directory
~~~

اللي حصل بالترتيب: curl فشل ورجع 6 (يعني الدومين ملوش IP)، فـ trap الـ [[ERR]] طبع رقم السطر، و [[set -e]] وقّف السكربت، وقبل ما يخرج trap الـ [[EXIT]] مسح الفولدر. وآخر سطر: [[ls]] ملقاش الفولدر، يعني اتمسح. والسكربت خرج بنفس رقم curl.

ومع صفحة مش موجودة ([[https://example.com/nope]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob)
$ bash trap.sh https://example.com/nope; echo "exit=$?"
TMP is /tmp/tmp.Xz6Gy9N297
curl: (22) The requested URL returned error: 404
Failed at line 10
exit=22
~~~

ده شغل [[-f]]: من غيره curl كان هيحفظ صفحة الـ 404 ويرجع 0.

---

## ٦. Ctrl+C

جرّبنا نبعت للسكربت إشارة Ctrl+C (اسمها SIGINT) بـ [[kill -INT $$]]، و [[$$]] رقم العملية بتاعة الشيل نفسه:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، يوزر bob؛ int.sh فيه mktemp و trap EXIT بيطبع cleanup ran، وبعدين kill -INT $$ مكان curl)
$ bash int.sh; echo "exit=$?"
cleanup ran
exit=130
~~~

الـ EXIT trap اشتغل حتى هنا. و 130 هو 128 + 2، و 2 رقم إشارة SIGINT.

---

## أهم 4 إشارات: [[SIGINT]] و [[SIGTERM]] و [[SIGHUP]] و [[SIGKILL]]

[[sig.sh]] عامل trap لكل إشارة وبيلف، وبنبعتله إشارات من برا بـ [[kill]]:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ kill -l | head -2
 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 4) SIGILL	 5) SIGTRAP
 6) SIGABRT	 7) SIGBUS	 8) SIGFPE	 9) SIGKILL	10) SIGUSR1
ali@lab:~/x$ bash sig.sh & sleep 0.5; kill -INT $!; sleep 0.3; kill -HUP $!; sleep 0.3; kill -TERM $!; wait $!; echo "exit=$?"
pid 82 ready
got SIGHUP (terminal closed / reload)
got SIGTERM, cleaning up
exit=0
ali@lab:~/x$ set -m; bash sig.sh & sleep 0.5; kill -INT $!; sleep 0.3; kill -TERM $!; wait $!; echo "exit=$?"
pid 98 ready
got SIGINT (Ctrl+C)
got SIGTERM, cleaning up
exit=0
ali@lab:~/x$ bash sig.sh & sleep 0.5; kill -KILL $!; wait $!; echo "exit=$?"
pid 110 ready
/tmp/lab.sh: line 1:   110 Killed                  bash sig.sh
exit=137
~~~

| الإشارة | بتيجي منين وبتعمل إيه |
|---|---|
| [[SIGINT]] (2) | Ctrl+C. في التشغيلة الأولى الـ trap **ماشتغلش**: أي أمر بـ [[&]] في سكربت (من غير job control) بيبدأ وهو متجاهل SIGINT، وbash مش بيسمح تعمل trap لإشارة كانت متجاهلة من الأول. مع [[set -m]] اشتغل ([[got SIGINT]]) |
| [[SIGTERM]] (15) | الطلب المؤدب «اقفل»: [[kill]] من غير رقم، و [[systemctl stop]]، و [[docker stop]]. هنا الـ trap نضّف وخرج بـ 0. ده المكان الصح لحذف الملفات المؤقتة |
| [[SIGHUP]] (1) | الترمنال اتقفل، أو (لبرامج زي nginx) «اقرا الإعدادات تاني». البرنامج كمّل بعده لأن الـ trap مافيهوش [[exit]] |
| [[SIGKILL]] (9) | قتل فوري من الـ kernel: **ماينفعش** تعمله trap ولا تتجاهله، فمفيش تنضيف. exit 137 = 128 + 9. استخدمه آخر حل بعد TERM |
| [[kill -l]] | قايمة كل الإشارات بأرقامها |

## الخلاصة

- [[trap '...' EXIT]] للتنضيف: بيشتغل في النجاح والفشل و Ctrl+C.
- [[trap '...' ERR]] مع [[$LINENO]] بيقولك فشل فين.
- الأوامر جوه الـ trap بين single quotes.
- على الماك نفس الكلام في bash 3.2، و [[mktemp -d]] بيعمل الفولدر في [[$TMPDIR]] بدل [[/tmp]].`,
          lines: [
            "الوضع الصارم: [[-e]] يقف عند أول أمر يفشل، و [[-u]] يقف عند متغير مش متعرّف، و [[-o pipefail]] يحسب فشل أي أمر جوه pipe. هنا مهم لأن الوقوف المفاجئ ده هو اللي الـ trap بيلحقه وينضّف بعده.",
            "[[mktemp -d]] بيعمل فولدر جديد باسم عشوائي زي [[/tmp/tmp.wUTNdCKYWy]] صلاحياته لصاحبه بس، ويطبع مساره فبيتحفظ في [[TMP]]. الاسم العشوائي بيمنع إن سكربتين يشتغلوا في نفس الفولدر أو إن حد يخمّن اسمه.",
            "[[trap]] بيسجّل أمر يتنفذ لما السكربت يخلص بأي طريقة ([[EXIT]]): نجح، أو فشل ووقّفه [[set -e]]، أو اتنفذ [[exit]]. فالفولدر المؤقت بيتمسح دايمًا. والـ single quotes بتأجّل قراية [[$TMP]] لوقت التنفيذ.",
            "[[ERR]] بيتنفذ لما أي أمر يفشل، قبل ما [[set -e]] يقفل السكربت، فيطبع زي [[Failed at line 9]] على stderr ([[>&2]]). و [[$LINENO]] جوه single quotes بتتقري وقت الفشل، فبتدّيك رقم السطر اللي فشل فعلًا.",
            "ادخل الفولدر المؤقت عشان أي ملف السكربت يعمله (زي [[page.html]]) يتعمل جواه، فالـ trap يمسحه مع الفولدر ومتفضلش ملفات زيادة في الفولدر اللي انت شغّلت منه.",
            "نزّل الصفحة في [[page.html]] ([[-o]]). [[-f]] يخلي curl يفشل لو السيرفر رد بـ error زي 404 بدل ما يحفظ صفحة الخطأ، و [[-s]] يسكّت شريط التقدم، و [[-S]] يرجّع رسايل الأخطاء بس، و [[-L]] يتبع الـ redirects.",
            "اطبع حجم الملف بالبايت ([[-c]] = bytes) وجنبه اسمه، دليل إن التحميل نجح. بعد السطر ده السكربت بيخلص، والـ trap بيمسح الفولدر كله."
          ],
          sol: R`مع رابط غلط زي [[https://nope.invalid]]: [[curl: (6) Could not resolve host: nope.invalid]] وبعدها [[Failed at line 9]] (رقم سطر الـ curl في الملف)، والسكربت بيقف بـ exit code 6. وعشان تتأكد إن الفولدر اتمسح، زوّد مؤقتًا [[echo "TMP is $TMP"]] بعد mktemp، وبعد ما السكربت يقع اعمل [[ls]] على المسار اللي طبعه: No such file or directory. الـ EXIT trap بيشتغل في كل الحالات، نجاح أو فشل.

لو استخدمت رابط موجود بس صفحته 404، من غير [[-f]] curl بيعتبرها نجاح ويحفظ صفحة الـ error، ومش هتشوف رسالة ERR. ولو مظهرتش رسالة curl نفسها، يبقى شلت [[-S]]، و [[-s]] لوحده بيسكّت الأخطاء كمان.`,
          ref: [
            { t: R`bash(1): trap و ERR و EXIT و errtrace (-E)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`signal(7): أسامي الإشارات وأرقامها`, url: "https://man7.org/linux/man-pages/man7/signal.7.html" },
            { t: R`timeout(1): -s و --preserve-status`, url: "https://man7.org/linux/man-pages/man1/timeout.1.html" },
          ],
          pre: [
            "bash/set -euo pipefail",
            "bash/exit 0 و 1 و 2",
            "bash/function",
          ],
        },
        {
          cmd: "mktemp",
          title: "ملفات مؤقتة آمنة، وتحديث ملف من غير ما يتبوّظ",
          desc: R`أي سكربت محتاج ملف أو فولدر مؤقت يشتغل فيه. [[mktemp]] بيعمل ملف فاضي في [[/tmp]] باسم عشوائي مستحيل يتكرر ويطبع مساره، و [[mktemp -d]] نفس الحكاية لفولدر. بتحفظ المسار في متغير بـ [[$( )]]، و [[trap ... EXIT]] (الدرس اللي فات) بيمسحه في الآخر مهما حصل.

ليه مش [[/tmp/data.txt]]؟ لو السكربت اشتغل مرتين في نفس الوقت (cron ولسه القديم مخلصش) الاتنين هيكتبوا في نفس الملف. وأي يوزر تاني على السيرفر ممكن يعمل الاسم ده قبلك. و mktemp بيعمل الملف بصلاحية 600 (ليك انت بس).

والاستخدام التاني المهم: تحديث ملف من غير ما يتبوّظ لو حاجة فشلت في النص. اكتب النسخة الجديدة في ملف مؤقت في نفس الفولدر ([[mktemp config.txt.XXXXXX]]، والـ X بتتبدّل بحروف عشوائية)، وبعدين [[mv]] مكان الأصلي. الـ mv في نفس الديسك لحظي، فأي حد بيقرا الملف هيلاقي القديم كامل أو الجديد كامل، عمره ما هيلاقي نص ملف. وخلي بالك إن الملف المؤقت صلاحيته 600، فاعمله [[chmod]] قبل الـ mv.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"; rm -f "$__{NEW:-}"' EXIT
echo "working in $WORK"

grep -v '^#' config.txt > "$WORK/clean.txt"
sort -u "$WORK/clean.txt" > "$WORK/sorted.txt"

NEW="$(mktemp config.txt.XXXXXX)"
cp "$WORK/sorted.txt" "$NEW"
chmod 644 "$NEW"
mv "$NEW" config.txt`,
          try: R`اعمل [[printf '# comment\nb\na\nb\nc\n' > config.txt]] وشغّل السكربت جنبه، وبعدين [[cat config.txt]] و [[ls -l]]، واتأكد إن الفولدر اللي اتطبع اتمسح. وبعدين شيل سطر chmod وكرر وبص على الصلاحيات.`,
          practice: [
            { lvl: 'سريع', t: R`[[f=$(mktemp); d=$(mktemp -d); ls -ld "$f" "$d"]].`, done: R`الملف [[-rw-------]] والفولدر [[drwx------]]: محدش غيرك يقدر يقراهم، وده الفرق عن ملف بتعمله بإيدك في [[/tmp]]. على الماك المسار هيبقى جوه [[$TMPDIR]] زي ما الملاحظة بتقول.`, sol: R`~~~bash
f=$(mktemp); d=$(mktemp -d); ls -ld "$f" "$d"; rm -r "$f" "$d"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ f=$(mktemp); d=$(mktemp -d); ls -ld "$f" "$d"; rm -r "$f" "$d"
drwx------ 2 ali ali 4096 Dec 23 23:10 /tmp/tmp.5Svst59Z5t
-rw------- 1 ali ali    0 Dec 23 23:10 /tmp/tmp.P2O16SjoMa
~~~

**ليه كده:** mktemp بيعمل الملف بصلاحيات 600 والفولدر 700، باسم عشوائي ([[tmp.XXXXXXXXXX]]) مستحيل حد يخمّنه قبلك. الاسم العشوائي والصلاحيات مع بعض بيمنعوا يوزر تاني إنه يقرا ملفاتك المؤقتة أو يحط لينك مكانها في [[/tmp]].

**الغلطة الشائعة:** تستخدم اسم ثابت زي [[/tmp/myscript.tmp]]. تشغيلتين مع بعض بيكتبوا فوق بعض، ويوزر تاني يقدر يعمل الاسم ده قبلك كـ symlink لملف بتاعك. ده من man mktemp (قسم الأمان)، متجرّبش هنا.` },
            { lvl: 'تطبيق', t: R`غيّر [[PORT=3000]] لـ [[PORT=8080]] في ملف [[config]] صلاحياته 644، عن طريق ملف [[mktemp config.XXXXXX]] و sed و [[mv]].`, done: R`بعد mv، [[stat -c %a config]] بيطبع [[600]] مش 644: mv بياخد صلاحيات الملف المؤقت. بعد ما تزوّد [[chmod --reference=config "$T"]] قبل mv بيفضل [[644]].`, sol: R`~~~bash
T=$(mktemp config.XXXXXX); sed "s/^PORT=.*/PORT=8080/" config > "$T"; mv "$T" config
# the fix: copy the mode before mv
T=$(mktemp config.XXXXXX); sed "s/^PORT=.*/PORT=9090/" config > "$T"; chmod --reference=config "$T"; mv "$T" config
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ printf "NAME=shop\nPORT=3000\n" > config; chmod 644 config; stat -c %a config
644
$ T=$(mktemp config.XXXXXX); sed "s/^PORT=.*/PORT=8080/" config > "$T"; mv "$T" config; stat -c %a config; cat config
600
NAME=shop
PORT=8080
$ chmod 644 config; T=$(mktemp config.XXXXXX); sed "s/^PORT=.*/PORT=9090/" config > "$T"; chmod --reference=config "$T"; mv "$T" config; stat -c %a config; cat config
644
NAME=shop
PORT=9090
~~~

**ليه كده:** [[mv]] مبيكتبش جوه الملف القديم، ده بيحط الملف الجديد مكانه، بصلاحياته هو. وملف mktemp صلاحياته 600، فـ config بقى 600 وأي برنامج تاني بيقراه (nginx مثلًا) هيقول Permission denied. [[chmod --reference=config "$T"]] بينسخ صلاحيات الأصلي على المؤقت قبل mv، فرجع 644.

**الغلطة اللي ظهرت:** بالظبط أول تشغيلة: الملف اتعدّل صح والصلاحيات اتغيرت من غير ما حد ياخد باله.` },
            { lvl: 'تحدي', t: R`[[update-list.sh URL FILE]]: نزّل نسخة جديدة بـ [[curl -fsS URL -o "$T"]] في ملف مؤقت جنب FILE، واستبدل القديم بس لو التحميل نجح والملف مش فاضي ([[test -s]])، و trap يمسح المؤقت. جرّب بسيرفر [[python3 -m http.server 8000]].`, done: R`برابط مش موجود curl بيقول [[The requested URL returned error: 404]] ويخرج [[22]]، و [[md5sum FILE]] قبل وبعد زي ما هو، ومفيش ملفات مؤقتة فاضلة جنبه. وبرابط صح المحتوى اتغير.`, sol: R`~~~bash update-list.sh
#!/usr/bin/env bash
# update-list.sh URL FILE: replace FILE with the download, only if it worked and isn't empty
set -euo pipefail
URL=$__{1:?Usage: update-list.sh URL FILE}
FILE=$__{2:?Usage: update-list.sh URL FILE}
T=$(mktemp "$FILE.XXXXXX")          # next to FILE: same disk, so mv is instant
trap 'rm -f "$T"' EXIT
curl -fsS "$URL" -o "$T"
test -s "$T" || { echo "empty download, keeping $FILE" >&2; exit 1; }
chmod --reference="$FILE" "$T" 2>/dev/null || chmod 644 "$T"
mv "$T" "$FILE"
echo "updated $FILE ($(wc -l < "$FILE") lines)"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ python3 -m http.server 8000 بيخدم فولدر فيه list.txt بسطرين و empty.txt فاضي)
$ printf "old\n" > list.txt; md5sum list.txt
814fa5ca98406a903e22b43d9b610105  list.txt
$ bash update-list.sh http://localhost:8000/nosuch.txt list.txt; echo "exit=$?"; md5sum list.txt; ls -A
curl: (22) The requested URL returned error: 404
exit=22
814fa5ca98406a903e22b43d9b610105  list.txt
list.txt
update-list.sh
$ bash update-list.sh http://localhost:8000/list.txt list.txt; echo "exit=$?"; cat list.txt; ls -A
updated list.txt (2 lines)
exit=0
one
two
list.txt
update-list.sh
$ : > ../srv/empty.txt; bash update-list.sh http://localhost:8000/empty.txt list.txt; echo "exit=$?"; ls -A
empty download, keeping list.txt
exit=1
list.txt
update-list.sh
~~~

**ليه كده:**
- **[[mktemp "$FILE.XXXXXX"]]:** المؤقت جنب الملف في نفس الفولدر، فـ mv بيبقى rename واحد على نفس الديسك: الملف عمره ما بيبقى نص مكتوب.
- **[[curl -fsS]]:** [[-f]] بيخلّي 404 فشل (كود 22) بدل ما يحفظ صفحة الغلط، و [[-sS]] ساكت إلا في الغلط. و set -e وقف السكربت عندها.
- **[[test -s]]:** الملف مش فاضي. التحميل الفاضي نجح عند curl، بس استبداله كان هيمسح اللستة.
- **[[trap 'rm -f "$T"' EXIT]]:** في كل الحالات (404 والفاضي والنجاح) مفيش ملف [[list.txt.XXXXXX]] فاضل، زي ما [[ls -A]] بيبين. و md5sum بعد الـ 404 هو هو.

**الغلطة الشائعة:** [[curl URL -o list.txt]] على الملف نفسه على طول: لو التحميل وقع في النص أو رجع 404، الملف القديم راح. وكمان من غير [[-f]] curl بيحفظ صفحة الـ 404 وبيرجّع 0 (اتشاف في وحدة مفاهيم الشبكات).` },
          ],
          flag: "script",
          mac: ["both", R`[[mktemp]] و [[mktemp -d]] شغالين على الماك، بس بيعملوا الملفات في فولدر مؤقت تاني غير [[/tmp]] (اللي في [[$TMPDIR]]). والقالب اللي فيه X شغال زي ما هو.`],
          deep: {
            why: R`ملفات مؤقتة بأسامي ثابتة بتعمل مشاكل بتظهر مرة كل شهر: تشغيلتين بيكتبوا على بعض، أو ملف قديم من تشغيلة وقعت بيتقري على إنه جديد. وتحديث ملف إعدادات بـ [[>]] مباشرة، لو السكربت وقع في النص (ديسك مليان، Ctrl+C)، بيسيب الملف نص مكتوب، والتطبيق اللي بيقراه يقع.`,
            how: R`[[mktemp]] بيعمل الملف فعلًا (مش بيقترح اسم بس) بصلاحية 600، ولو الاسم اتاخد بيجرّب غيره، فمستحيل اتنين ياخدوا نفس الملف. من غير قالب بيعمل [[/tmp/tmp.XXXXXXXXXX]]، ومع قالب بيبدّل الـ X الأخيرة بحروف عشوائية، وفي الفولدر اللي في القالب.

والـ trap بيمسح الفولدر المؤقت، وكمان [[$__{NEW:-}]]: لو السكربت وقع قبل الـ mv، الملف المؤقت اللي جنب config.txt بيتمسح. و [[:-]] لأن NEW لسه متعرّفش وقت ما الـ trap اتكتب، ومع [[set -u]] كان هيقع. وبعد الـ mv الملف مبقاش موجود، فـ [[rm -f]] بيعدّي ساكت.

ليه الملف الجديد في نفس فولدر config.txt مش في [[/tmp]]؟ لأن [[mv]] جوه نفس الديسك مجرد تغيير اسم لحظي (درس mv). لكن [[/tmp]] كتير بيبقى ديسك تاني (في الرام)، فالـ mv منه بيبقى نسخ ومسح، وفي النص فيه لحظة الملف فيها نص مكتوب.

وده كمان الحل الصح لـ [[sort file > file]] اللي بيفضّي الملف (درس «> و >>»): اكتب لملف مؤقت وبعدين mv.`,
            when: "أي ملف وسيط في سكربت (تحميل قبل ما تتأكد منه، تقسيم وترتيب). وأي سكربت بيعدّل ملف إعدادات أو ملف بيانات حد تاني بيقراه.",
            mistakes: R`أسامي ثابتة زي [[/tmp/out.txt]]. ونسيان الـ trap، فـ [[/tmp]] تتملي فولدرات مع كل تشغيلة. والـ mv من [[/tmp]] للهدف بدل ملف مؤقت جنبه. ونسيان [[chmod]]، فملف إعدادات Nginx أو الموقع يبقى 600 والبرنامج اللي بيقراه بيوزر تاني يطلّع Permission denied.`
          },
          teach: R`## الفكرة

السكربت بينضّف ملف [[config.txt]] (يشيل التعليقات ويرتّب ويشيل التكرار)، والشغل الوسيط في فولدر مؤقت، والنسخة الجديدة بتتبدّل بالقديمة في خطوة واحدة. اتجرب في container أوبونتو 24.04 كيوزر عادي، والملف في الأول:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ printf '# comment\nb\na\nb\nc\n' > config.txt; cat config.txt
# comment
b
a
b
c
~~~

---

## ١. [[WORK="$(mktemp -d)"]]

[[mktemp]] (make temporary) بيعمل ملف فاضي باسم عشوائي ويطبع مساره، و [[-d]] فولدر بدل ملف. جرّبناهم:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ f=$(mktemp); d=$(mktemp -d); echo "$f"; echo "$d"; umask; ls -ld "$f" "$d"; rm -rf "$f" "$d"
/tmp/tmp.0bxL0Yya3U
/tmp/tmp.DrO4BQVBGZ
0022
-rw------- 1 bob bob    0 Dec 24 03:34 /tmp/tmp.0bxL0Yya3U
drwx------ 2 bob bob 4096 Dec 24 03:34 /tmp/tmp.DrO4BQVBGZ
~~~

لاحظ الصلاحيات: [[rw-------]] (600) للملف و [[rwx------]] (700) للفولدر، يعني ليك انت بس، مهما كان الـ umask.

---

## ٢. [[trap 'rm -rf "$WORK"; rm -f "$__{NEW:-}"' EXIT]]

في الآخر بأي طريقة نفّذ أمرين، و [[;]] بتفصل بينهم:

- [[rm -rf "$WORK"]]: امسح الفولدر المؤقت.
- [[rm -f "$__{NEW:-}"]]: امسح الملف المؤقت التاني لو لسه موجود.

[[$__{NEW:-}]] معناها «قيمة NEW، ولو مش متعرّف حط فاضي». ليه؟ لأن [[set -u]] شغال، ولو السكربت وقع قبل سطر NEW، الـ trap هيقرا متغير مش متعرّف ويقع هو كمان. و [[rm -f ""]] بيعدّي ساكت.

---

## ٣. [[grep -v '^#' config.txt > "$WORK/clean.txt"]]

[[grep -v]] (invert) بيطبع السطور اللي **مش** مطابقة، و [[^#]] يعني «سطر بيبدأ بـ #». فالتعليقات بتتشال:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ grep -v '^#' config.txt
b
a
b
c
~~~

---

## ٤. [[sort -u]]

[[sort]] بيرتّب، و [[-u]] (unique) بيشيل المكرر:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ grep -v '^#' config.txt | sort -u
a
b
c
~~~

---

## ٥. [[NEW="$(mktemp config.txt.XXXXXX)"]]

لما تدي mktemp قالب، بيبدّل الـ X اللي في الآخر بحروف عشوائية، ويعمل الملف **في نفس الفولدر** اللي في القالب:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ n=$(mktemp config.txt.XXXXXX); echo "$n"; ls -l "$n"; rm "$n"
config.txt.7IWGIq
-rw------- 1 bob bob 0 Dec 24 03:34 config.txt.7IWGIq
~~~

ليه جنب config.txt مش في [[/tmp]]؟ عشان الخطوة الأخيرة.

---

## ٦. [[cp]] وبعدين [[chmod 644]]

[[cp "$WORK/sorted.txt" "$NEW"]] بيحط النسخة الكاملة في الملف المؤقت. والملف ده 600، فـ [[chmod 644]] بيرجّعه زي ملف عادي: [[6]] = قراية وكتابة لصاحبه، و [[4]] = قراية بس للجروب والباقيين.

---

## ٧. [[mv "$NEW" config.txt]]

[[mv]] جوه نفس الديسك مش بينسخ حاجة: بيغيّر الاسم بس، في خطوة واحدة. شوف رقم الـ inode (أول عمود في [[ls -li]]، رقم الملف جوه الديسك):

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob؛ قبل التشغيل)
$ ls -li config.txt
205963 -rw-r--r-- 1 bob bob 18 Dec 24 03:34 config.txt
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob؛ بعد bash clean.sh اللي في القسم ٨)
$ ls -li config.txt; cat config.txt
205974 -rw-r--r-- 1 bob bob 6 Dec 24 03:34 config.txt
a
b
c
~~~

رقم تاني: ده الملف المؤقت نفسه أخد الاسم. فأي برنامج بيقرا config.txt هيلاقي القديم كامل أو الجديد كامل. وده كمان سبب إن الصلاحيات بتيجي من الملف المؤقت: لما شلنا سطر chmod وشغّلنا تاني، config.txt بقى [[-rw-------]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ printf '# c\nz\ny\n' > config.txt; grep -v '^chmod' clean.sh > clean-nochmod.sh; bash clean-nochmod.sh; ls -l config.txt
working in /tmp/tmp.hnqQqCwPFe
-rw------- 1 bob bob 4 Dec 24 03:34 config.txt
~~~

---

## ٨. التشغيل كله

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob؛ clean.sh هو الـ example)
$ bash clean.sh; echo "exit=$?"
working in /tmp/tmp.DFBdRVzb0V
exit=0
~~~

و [[cat config.txt]] طبع [[a]] و [[b]] و [[c]] (في ناتج القسم ٧). ولما مسحنا config.txt وشغّلنا:

~~~text اتشغّل فعلًا (ubuntu:24.04، coreutils 9.4، يوزر bob)
$ rm config.txt; bash clean.sh; echo "exit=$?"; ls
working in /tmp/tmp.MOtEwPKvnL
grep: config.txt: No such file or directory
exit=2
clean-nochmod.sh
clean.sh
~~~

grep رجع 2 (يعني error مش «ملقتش»)، و [[set -e]] وقّف، والـ trap نضّف: [[ls]] مطلّعش غير السكربتين، ومفيش [[config.txt.XXXXXX]] فاضل.

---

## الخلاصة

| الخطوة | ليه |
|---|---|
| [[mktemp -d]] | فولدر شغل باسم مش هيتكرر وصلاحية 700 |
| trap EXIT | ينضّف مهما حصل، و [[:-]] عشان [[set -u]] |
| [[mktemp config.txt.XXXXXX]] | ملف جديد جنب الأصلي على نفس الديسك |
| [[chmod 644]] | mktemp بيعمله 600 |
| [[mv]] | تبديل لحظي، مفيش لحظة الملف فيها نص مكتوب |

على الماك [[mktemp]] من غير قالب بيعمل الملف في [[$TMPDIR]] مش [[/tmp]]، والقالب اللي فيه X شغال زي ما هو (من الـ man page، مش متجرّب هنا).`,
          lines: [
            "الوضع الصارم: [[-e]] يوقف السكربت لو أي خطوة فشلت قبل ما يوصل لـ [[mv]]، فـ config.txt الأصلي ميتلمسش، و [[-u]] يقف عند متغير مش متعرّف، و [[-o pipefail]] يحسب فشل أي أمر جوه pipe.",
            "اعمل فولدر شغل مؤقت باسم عشوائي في [[/tmp]] صلاحياته لصاحبه بس، واحفظ مساره في [[WORK]]. كل الملفات الوسطانية هتتعمل جواه.",
            "لما السكربت يخلص بأي طريقة: امسح فولدر الشغل، وامسح الملف المؤقت [[NEW]] لو لسه موجود (يعني السكربت فشل قبل [[mv]]). [[${NEW:-}]] بتطلع فاضي لو [[NEW]] لسه متعرّفش، عشان [[set -u]] ميوقفش الـ trap نفسه. والـ single quotes بتأجّل قراية المتغيرات لوقت الخروج، وده اللي بيخلي الـ trap يشوف [[NEW]] اللي اتعرّف بعده.",
            "اطبع مسار فولدر الشغل عشان تشوفه وانت بتجرّب. في السكربت النهائي ممكن تشيل السطر ده.",
            "[[-v]] بيعكس grep: يطبع السطور اللي **مش** مطابقة، و [[^#]] يعني سطر بيبدأ بـ #، فالناتج كل السطور من غير التعليقات، ويتحفظ في الفولدر المؤقت. وخلي بالك: لو الملف كله تعليقات، grep مش هيطبع حاجة ويرجع [[1]]، و [[set -e]] هيوقف السكربت هنا.",
            "[[sort]] بيرتب السطور، و [[-u]] (unique) بيشيل المتكرر منها. الناتج ملف جديد برضه في الفولدر المؤقت، ولسه مفيش حاجة اتغيرت في الأصلي.",
            "ملف مؤقت فاضي جنب config.txt في **نفس** الفولدر، والـ [[XXXXXX]] بتتبدّل بحروف عشوائية زي [[config.txt.0zbFJY]]. نفس الفولدر مهم عشان [[mv]] الأخير يبقى rename على نفس الديسك، وده بيحصل في خطوة واحدة.",
            "انسخ النسخة الجديدة الكاملة جوه الملف المؤقت. لحد دلوقتي config.txt الأصلي سليم، فلو أي حاجة وقعت هنا مفيش ضرر.",
            "[[mktemp]] بيعمل الملف بصلاحيات [[600]] (لصاحبه بس)، ولو بدّلنا بيه الأصلي كده البرامج التانية مش هتقدر تقراه. [[644]] يعني صاحبه يقرا ويكتب، والباقي يقرا بس.",
            "بدّل config.txt بالنسخة الجديدة. [[mv]] على نفس الديسك عبارة عن rename في خطوة واحدة، فأي برنامج بيقرا الملف هيلاقي يا القديم كامل يا الجديد كامل، عمره ما هيلاقي نص ملف."
          ],
          sol: R`بيطبع [[working in /tmp/tmp.IEKDGUE5QX]] (اسم عشوائي)، و [[cat config.txt]] بيطبع [[a]] و [[b]] و [[c]] (التعليق اتشال والتكرار راح)، و [[ls -l]] بيبين [[-rw-r--r--]]. و [[ls]] على المسار اللي اتطبع: [[No such file or directory]]، يعني الـ trap مسحه.

ومن غير سطر chmod، config.txt هيطلع [[-rw-------]] حتى لو كان 644 قبل كده، لأن mv بيحط الملف المؤقت نفسه مكان القديم بصلاحياته. ولو مفيش config.txt أصلًا، grep هيفشل و [[set -e]] يوقف السكربت، والـ trap برضه هينضّف.`,
          ref: [
            { t: R`mktemp(1)`, url: "https://man7.org/linux/man-pages/man1/mktemp.1.html" },
            { t: R`chmod(1): --reference`, url: "https://man7.org/linux/man-pages/man1/chmod.1.html" },
            { t: R`curl(1): -f و -sS`, url: "https://man7.org/linux/man-pages/man1/curl.1.html" },
          ],
          pre: [
            "bash/trap",
            "bash/chmod",
            "bash/curl",
          ],
        },
        {
          cmd: "heredoc و tee",
          title: "اكتب ملف كامل من السكربت",
          desc: "[[<<EOF]] بيكتب كل اللي بعده لحد سطر [[EOF]]. لو كتبتها بعلامات تنصيص [['EOF']] المتغيرات مش هتتفك. و [[sudo tee]] للملفات اللي محتاجة صلاحيات، لأن [[sudo cat > file]] مش هتشتغل: الـ [[>]] بيتنفذ بصلاحياتك انت. المثال التاني بيعمل إعداد logrotate عشان لوجات تطبيقك متاكلش الديسك.",
          example: R`cat > .env <<EOF
PORT=3000
NODE_ENV=production
CREATED=$(date +%F)
EOF

sudo tee /etc/logrotate.d/myapp > /dev/null <<'EOF'
/var/www/myapp/logs/*.log {
    daily
    rotate 7
    compress
    missingok
    notifempty
}
EOF`,
          try: "اعمل .env بالطريقة دي وافتحه.",
          practice: [
            { lvl: 'سريع', t: R`[[cat <<EOF]] فيه سطر [[home=$HOME]]، ونفس الكلام بـ [[<<'EOF']].`, done: R`الأول بيطبع المسار الحقيقي زي [[home=/home/ali]]، والتاني بيطبع [[home=$HOME]] زي ما هو.`, sol: R`~~~bash heredoc0.sh
cat <<EOF
home=$HOME
EOF
cat <<'EOF'
home=$HOME
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash heredoc0.sh
home=/home/ali
home=$HOME
~~~

**ليه كده:** heredoc من غير تنصيص بيتعامل زي نص بين علامات تنصيص مزدوجة: [[$HOME]] و [[$( )]] بيتفكوا. أي تنصيص على الكلمة نفسها ([[<<'EOF']]) بيقفل التفكيك خالص، فالنص بيطلع زي ما هو.

**الغلطة الشائعة:** تعمل مسافات قبل [[EOF]] اللي بيقفل عشان شكل الكود. bash بيدوّر على سطر فيه [[EOF]] لوحدها بالظبط، فمش هيلاقيه وهيكمّل لآخر الملف. [[<<-]] بيشيل tabs بس مش مسافات (حسب man bash، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`سكربت بيولّد سكربت: [[APP=/opt/myapp]]، وheredoc من غير علامات تنصيص بيكتب [[run.sh]] فيه [[cd $APP]] و [[echo "arg: \$1"]].`, done: R`[[cat run.sh]] فيه [[cd /opt/myapp]] (اتبدّل) و [[echo "arg: $1"]] (فضل زي ما هو بسبب [[\$]])، و [[bash -n run.sh]] مبيطبعش أخطاء.`, sol: R`~~~bash gen.sh
#!/usr/bin/env bash
APP=/opt/myapp
cat > run.sh <<EOF
#!/usr/bin/env bash
cd $APP
echo "arg: \$1"
EOF
echo "wrote run.sh"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash gen.sh; cat run.sh; bash -n run.sh && echo "syntax ok"
wrote run.sh
#!/usr/bin/env bash
cd /opt/myapp
echo "arg: $1"
syntax ok
~~~

**ليه كده:** الـ heredoc من غير تنصيص، فـ [[$APP]] اتبدّل بقيمته وقت توليد الملف ([[cd /opt/myapp]]). و [[\$1]] الشرطة المايلة بتمنع التفكيك، فاتكتب [[$1]] زي ما هو عشان يتفك لما run.sh نفسه يشتغل. و [[bash -n]] بيقرا الملف من غير ما ينفّذه ويقول لو فيه غلط syntax.

**الغلطة الشائعة:** تنسى الـ [[\]] قبل [[$1]]. ساعتها [[$1]] بيتفك وقت التوليد لأول argument بتاع gen.sh (فاضي غالبًا)، والسطر يتكتب [[echo "arg: "]]. ده نفس قاعدة الـ heredoc اللي في التمرين اللي فات، متجرّبش هنا بالـ $1.` },
            { lvl: 'تحدي', t: R`كيوزر عادي ليه sudo (في VM أو container مش على جهازك)، اكتب ملف في [[/etc]] مرة بـ [[sudo cat > /etc/myapp.conf <<EOF]] ومرة بـ [[sudo tee /etc/myapp.conf > /dev/null <<EOF]].`, done: R`الأولى بتقول [[/etc/myapp.conf: Permission denied]] و exit 1، لأن الـ [[>]] بيعمله الـ shell بتاعك مش sudo. التانية بتنجح و [[ls -l /etc/myapp.conf]] بيبين root صاحبه. امسحه بعدها بـ [[sudo rm]].`, sol: R`~~~bash
sudo cat > /etc/myapp.conf <<EOF
port=80
EOF
sudo tee /etc/myapp.conf > /dev/null <<EOF
port=80
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali ليه sudo، bash تفاعلي على pty؛ الـ > في أول السطور هو prompt الـ heredoc)
$ sudo cat > /etc/myapp.conf <<EOF
> port=80
> EOF
bash: /etc/myapp.conf: Permission denied
$ echo "exit=$?"
exit=1
$ sudo tee /etc/myapp.conf > /dev/null <<EOF
> port=80
> EOF
$ echo "exit=$?"; ls -l /etc/myapp.conf
exit=0
-rw-r--r-- 1 root root 8 Dec 23 23:10 /etc/myapp.conf
$ sudo rm /etc/myapp.conf
~~~

**ليه كده:** في الأولى، الـ [[>]] بيعمله الشيل بتاعك (يوزر ali) قبل ما sudo يشتغل أصلًا، و ali مش من حقه يكتب في [[/etc]]، فـ Permission denied والكود 1، و cat ما اشتغلش. في التانية tee هو اللي بيفتح الملف، و tee شغال كـ root بسبب sudo، فنجح والملف ملك root. و [[> /dev/null]] عشان tee بيطبع اللي بيكتبه كمان على الشاشة.

**الغلطة الشائعة:** [[sudo echo "x" >> /etc/file]]: نفس المشكلة بالظبط، الـ [[>>]] بتاع شيلك. الصح [[echo "x" | sudo tee -a /etc/file]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع ثم صلّح:** قبل ما تشغّل الملف ده، قول هيحصل إيه، وبعدين شغّل [[bash -n]] عليه وبعدين شغّله. وبعدين اكتبه بالطريقة الصح بحيث يطبع السطرين زي ما هم بالظبط ([[$USER]] حرفي).

~~~bash greet.sh
bash -c 'cat <<'"'"'E'"'"'
plain line
E'
bash -c 'cat <<'E'
don't touch $USER
E'
~~~`, done: R`توقعت إن الجزء الأول يشتغل والتاني يقع، و [[bash -n]] طلّع [[unexpected EOF]]، والنسخة الصح بتطبع [[plain line]] و [[don't touch $USER]].`, sol: R`~~~text الناتج (Git Bash)
$ bash -n greet.sh
greet.sh: line 6: unexpected EOF while looking for matching $__bt''
$ bash greet.sh
plain line
touch: line 2: warning: here-document at line 1 delimited by end-of-file (wanted $__btE')
dont
greet.sh: line 6: unexpected EOF while looking for matching $__bt''
~~~

**ليه:** في الجزء الأول كل [[']] جوه اتكتبت [['"'"']] (اقفل، [[']] جوه double quotes، افتح)، فوصل [[<<'E']] سليم. في التاني الـ [[']] حوالين [[E]] قفلت التنصيص، والـ [[']] في [[don't]] كمان، فـ [[bash -c]] استلم [[cat <<E⏎dont]]، والكلمة اللي بعدها [[touch]] بقت اسم السكربت ([[$0]]، عشان كده الرسالة بتبدأ بـ [[touch:]])، وبعدين [[E']] فتحت تنصيص لآخر الملف. و [[bash -n]] بيمسكها من غير ما يشغّل حاجة.

~~~bash greet-fixed.sh
cat > inner.sh <<'EOF'
cat <<'E'
plain line
don't touch $USER
E
EOF
bash inner.sh
~~~

~~~text الناتج
plain line
don't touch $USER
~~~

الغلطة الشائعة: تزوّد escapes لحد ما يشتغل. بيشتغل النهارده، وأول تعديل في النص بيبوّظه تاني. الملف مفيهوش غير طبقة واحدة.` },
          ],
          flag: "script",
          mac: ["both", "المثال التاني (logrotate) لسيرفر لينكس بس."],
          deep: {
            why: "السكربت محتاج يكتب ملف كامل: .env، أو ملف إعدادات Nginx، أو إعداد logrotate. تكتبه بعشرين أمر [[echo]]؟ الـ heredoc بيخليك تكتبه زي ما هو.",
            how: R`[[cat > file <<EOF]] بيقول: «كل السطور اللي جاية، لحد سطر فيه [[EOF]] لوحده، ابعتها لـ [[cat]]»، و [[cat]] بيكتبها في الملف. و [[EOF]] مجرد علامة، تقدر تستخدم أي كلمة، بس لازم تبقى لوحدها في آخر سطر ومن غير مسافات قبلها.

وجوه الـ heredoc، المتغيرات و [[$( )]] بتتبدّل بقيمها. زي [[CREATED=$(date +%F)]] في المثال، هتتكتب في الملف بتاريخ النهارده. لو عايز الكلام يتكتب حرفيًا (زي لما الملف نفسه فيه [[$]] زي إعدادات Nginx)، حط العلامة بين single quotes: [['EOF']].

والجزء التاني: كتابة ملف في [[/etc]] محتاجة صلاحيات root. بس [[sudo cat > /etc/file]] مش هتشتغل، لأن [[>]] بيعملها الشيل بتاعك بصلاحياتك قبل ما sudo يشتغل (شرحناها في sudo). الحل [[tee]]: برنامج بيقرا ويكتب في ملف، فتشغّله هو بـ sudo. و [[> /dev/null]] بعده عشان [[tee]] كمان بيطبع اللي كتبه على الشاشة، وانت مش محتاجه.

والمثال التاني بيعمل إعداد logrotate: برنامج على السيرفر بيقرا الإعداد ده كل يوم، ويقفل لوج النهارده ويبدأ واحد جديد، ويضغط القديم، ويمسح اللي أقدم من ٧ أيام. فلوجاتك متكبرش لحد ما تملى الديسك.`,
            when: "سكربتات تجهيز سيرفر بتكتب ملفات إعدادات. عمل .env من سكربت.",
            mistakes: R`مسافة قبل [[EOF]] الأخيرة، فـ bash ميلاقيهاش ويكمّل للآخر. ونسيان single quotes لما المحتوى فيه [[$]]، فيتبدّل بحاجة فاضية. وheredoc طويل جوه [[bash -c '...']] أو [[ssh host '...']] وفيه [[']]: الطبقة اللي بره بتقفل التنصيص عند أول [[']]، فجزء يشتغل غلط والباقي يقع بـ [[unexpected EOF while looking for matching]]، حتى مع [[<<'E']]. اكتب السكربت في ملف.`
          },
          teach: R`## الفكرة

المثال جزئين: الأول بيكتب ملف [[.env]] في الفولدر بتاعك، والتاني بيكتب ملف إعدادات في [[/etc]] اللي محتاج root. الاتنين بـ heredoc: طريقة تكتب بيها كذا سطر جوه السكربت زي ما هم. اتجرب في container أوبونتو 24.04 كيوزر عادي عنده sudo.

---

## ١. [[cat > .env <<EOF]]

السطر ده فيه ٣ حاجات:

| الحتة | معناها |
|---|---|
| [[cat]] | برنامج بيطبع اللي بيوصله |
| [[> .env]] | ناتج cat يروح الملف ده بدل الشاشة (ويمسح القديم) |
| [[<<EOF]] | الـ heredoc: السطور اللي جاية لحد سطر [[EOF]] لوحده، ابعتها لـ cat كأنها اتكتبت على الكيبورد |

و [[EOF]] (End Of File) مجرد علامة متفق عليها. أي كلمة تنفع، بشرط إن سطر النهاية يبقى هي لوحدها.

---

## ٢. السطور اللي جوه

~~~bash
PORT=3000
NODE_ENV=production
CREATED=$(date +%F)
EOF
~~~

أول سطرين بيتكتبوا زي ما هم. التالت فيه [[$(date +%F)]]، والعلامة [[EOF]] مكتوبة من غير علامات تنصيص، فالشيل بينفّذها الأول ([[%F]] = سنة-شهر-يوم). [[cat .env]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo؛ env.sh هو الجزء الأول من الـ example)
$ cat env.sh; bash env.sh; cat .env
cat > .env <<EOF
PORT=3000
NODE_ENV=production
CREATED=$(date +%F)
EOF
PORT=3000
NODE_ENV=production
CREATED=2026-12-24
~~~

ولو العلامة بين single quotes ([[<<'EOF']]) مفيش أي تبديل:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo)
$ cat <<'EOF'
CREATED=$(date +%F) HOME=$HOME
EOF
CREATED=$(date +%F) HOME=$HOME
~~~

---

## ٣. ليه [[sudo cat > /etc/x.txt]] مش بيشتغل؟

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo)
$ cat t4.sh; bash t4.sh; echo "exit=$?"
sudo cat > /etc/x.txt <<EOF
hi
EOF
t4.sh: line 1: /etc/x.txt: Permission denied
exit=1
~~~

الشيل بتاعك (بصلاحياتك انت) هو اللي بيفتح الملف عشان [[>]]، **قبل** ما sudo يشتغل. فـ sudo بيدّي root لـ cat بس، والـ [[>]] لسه بتاعك.

---

## ٤. [[sudo tee /etc/logrotate.d/myapp > /dev/null <<'EOF']]

[[tee]] برنامج بيقرا اللي جاله، ويكتبه في الملف **وكمان** يطبعه على الشاشة. ولأنه هو اللي بيفتح الملف، تشغّله بـ sudo فيكتب كـ root:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo)
$ echo hi | sudo tee /etc/logrotate.d/test1
ls -l /etc/logrotate.d/test1
hi
-rw-r--r-- 1 root root 3 Dec 24 03:35 /etc/logrotate.d/test1
~~~

[[hi]] اتطبعت على الشاشة، والملف ملك root. و [[> /dev/null]] في المثال بترمي النسخة اللي على الشاشة ([[/dev/null]] ملف بيبلع أي حاجة). و [['EOF']] بين علامات تنصيص لأن الإعداد فيه [[*]] ومش عايزين أي تبديل.

---

## ٥. إعداد logrotate نفسه

~~~text /etc/logrotate.d/myapp
/var/www/myapp/logs/*.log {
    daily
    rotate 7
    compress
    missingok
    notifempty
}
~~~

| السطر | معناه |
|---|---|
| [[/var/www/myapp/logs/*.log {]] | القواعد دي لكل ملف .log في الفولدر ده |
| [[daily]] | لف اللوج كل يوم: اقفل الحالي وابدأ واحد جديد |
| [[rotate 7]] | احتفظ بآخر ٧ نسخ، والأقدم يتمسح |
| [[compress]] | اضغط القديم بـ gzip |
| [[missingok]] | لو مفيش لوجات متطلّعش error |
| [[notifempty]] | لو اللوج فاضي متلفّوش |

وسطّبنا logrotate وجرّبنا الإعداد بـ [[logrotate -d]] (debug: بيقول هيعمل إيه من غير ما يعمل):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo، و logrotate 3.21.0؛ lr.sh هو الجزء التاني من الـ example، وفي الفولدر app.log فيه سطر)
$ bash lr.sh; cat /etc/logrotate.d/myapp
/var/www/myapp/logs/*.log {
    daily
    rotate 7
    compress
    missingok
    notifempty
}
$ sudo logrotate -d /etc/logrotate.d/myapp 2>&1 | grep -E 'rotating pattern|empty log|considering'
rotating pattern: /var/www/myapp/logs/*.log  after 1 days (7 rotations)
empty log files are not rotated, old logs are removed
considering log /var/www/myapp/logs/app.log
~~~

يعني فهم الإعداد صح. وعلى السيرفر بيشتغل لوحده كل يوم.

---

## ٦. الغلطة المشهورة: مسافة قبل [[EOF]]

جرّبنا heredoc سطر نهايته [[  EOF]] (بمسافتين):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo؛ cat -A بيوري المسافتين قبل EOF و $ آخر كل سطر)
$ cat -A b.sh; bash b.sh
cat <<EOF$
line$
  EOF$
b.sh: line 3: warning: here-document at line 1 delimited by end-of-file (wanted $__btEOF')
line
  EOF
~~~

bash ملقاش العلامة فكمّل لآخر الملف، و [[  EOF]] نفسها اتكتبت كجزء من الكلام.

---

## ٧. فخ: heredoc جوه [[bash -c '...']] وفيه [[']]

لما الأمر كله بيتبعت كنص لشيل تاني ([[bash -c '...']]، أو [[ssh server '...']]، أو أداة بتشغّل الأوامر بالنيابة عنك وبتلفّها في quotes)، فيه **طبقتين** بيقروا علامات التنصيص: الشيل اللي بره الأول، وبعدين bash اللي جوه. والـ heredoc بيحمي النص من الطبقة **اللي جوه** بس:

~~~bash outer2.sh
bash -c 'cat <<'E'
it's a note
E'
~~~

~~~text الناتج (Git Bash)
a: line 2: warning: here-document at line 1 delimited by end-of-file (wanted $__btE')
its
outer2.sh: line 3: unexpected EOF while looking for matching $__bt''
~~~

الشيل اللي بره قرا الـ quotes كده:

~~~text الطبقة اللي بره شافت إيه
'cat <<'          ← نص، والـ ' اللي بعد << قفلته
E                 ← كلمة عادية
'↵it'             ← نص تاني، والـ ' في it's قفلته
s a note          ← كلمات عادية: الأمر خلص هنا (السطر خلص)
E'↵...            ← ' بتفتح ومحدش بيقفلها لآخر الملف → unexpected EOF
~~~

يعني حصل حاجتين وحشين: جزء من الأمر **اشتغل غلط** ([[bash -c]] استلم [[cat <<E⏎its]] وطبع [[its]]، و [[a]] بقت اسم السكربت [[$0]] عشان كده الرسالة بتبدأ بـ [[a:]])، وبعدين الملف كله وقع. و [[<<'E']] مفرقتش، لأن الـ [['E']] نفسها اتاكلت في الطبقة اللي بره. وكل ما الأمر أطول، فرصة إن عدد الـ [[']] يطلع فردي في مكان ما أكبر.

[[bash -n outer2.sh]] (افحص من غير ما تشغّل) بيطلّع نفس [[unexpected EOF]]، فاستخدمه قبل ما تشغّل حاجة مش متأكد من تنصيصها.

### الحل: اكتب السكربت في ملف وشغّله

~~~bash fixed.sh
cat > note.sh <<'EOF'
cat <<'E'
it's a note, and $HOME stays as text
E
EOF
bash note.sh
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali عنده sudo؛ fixed.sh هو اللي فوق)
$ bash fixed.sh
it's a note, and $HOME stays as text
~~~

هنا الـ heredoc في الطبقة الوحيدة اللي فيه، فـ [[<<'EOF']] بيحمي كل اللي جواه: [[']] و [[$HOME]] اتكتبوا زي ما هم. ولو بتكتب السكربت من أداة أو محرر، اكتبه ملف بالأداة دي وبعدين [[bash note.sh]]، بدل ما تحشره في سطر واحد.

| الطريقة | إمتى |
|---|---|
| السكربت في ملف و [[bash file.sh]] | الأمر أطول من سطر، أو فيه [[']] أو [[$]]. الأضمن |
| [[bash -c "..."]] بـ double quotes بره | سطر قصير فيه [[']] ومفيهوش [[$]] (اتجرّب: [[it's inside double quotes]] طلعت صح) |
| [[bash -s < file.sh]] | السكربت بيتبعت على الـ stdin مش جوه الأمر (اتجرّب). ونفس الفكرة على سيرفر: [[ssh server 'bash -s' < file.sh]] |
| [['\'']] مكان كل [[']] | بيصلّح الطبقة اللي بره بس: [[bash -c 'echo it'\''s quoted']] وصّل [[echo it's quoted]] لـ bash اللي جوه، فوقع هو بـ [[bash: -c: line 1: unexpected EOF while looking for matching]]. كل طبقة محتاجة escape لوحدها، وده مستحيل يتقري |

---

## الخلاصة

- [[<<EOF]] المتغيرات و [[$( )]] بتتبدّل، و [[<<'EOF']] كل حاجة حرفية.
- سطر النهاية لوحده ومن غير مسافات.
- ملف محتاج root: [[sudo tee file > /dev/null]]، مش [[sudo cat > file]]. ولو عايز تضيف في الآخر: [[sudo tee -a]].
- على الماك الجزء الأول زي ما هو، والـ logrotate لسيرفر لينكس بس.`,
          lines: [
            "[[<<EOF]] بتدّي [[cat]] كل السطور اللي جاية لحد سطر [[EOF]] كأنها ملف، و [[> .env]] بتكتب الناتج في [[.env]] وتمسح أي محتوى قديم فيه. ولأن [[EOF]] من غير علامات تنصيص، أي [[$]] جوه بيتبدّل.",
            "أول سطر هيتكتب في الملف زي ما هو بالظبط: [[PORT=3000]]. أي سطر بين [[<<EOF]] و [[EOF]] بيتنقل حرفيًا، ما عدا الحاجات اللي بتبدأ بـ [[$]].",
            "سطر تاني بيتكتب حرفيًا. مفيش [[echo]] لكل سطر ولا علامات تنصيص، وده اللي بيخلي الـ heredoc مريح للملفات الطويلة.",
            "[[$(date +%F)]] بيتنفذ والناتج يتكتب مكانه، فالسطر في الملف يبقى زي [[CREATED=2026-10-29]] ([[%F]] = سنة-شهر-يوم). ده بيحصل لأن [[EOF]] اللي فوق من غير تنصيص.",
            "نهاية الكلام اللي داخل الملف. لازم تبقى لوحدها في السطر ومن غير مسافات قبلها، وإلا bash مش هيعرفها وهيكمّل يقرا.",
            "[[sudo cat > file]] مش هينفع، لأن الـ [[>]] بيعملها الشيل بتاعك العادي مش sudo. فـ [[sudo tee]] هو اللي بيفتح الملف المحمي ويكتب فيه، و [[> /dev/null]] بيرمي النسخة اللي tee بيطبعها على الشاشة. و [['EOF']] بعلامات تنصيص يعني ولا [[$]] هيتبدّل، كل حاجة حرفية.",
            "أول سطر في ملف logrotate: القاعدة اللي بين القوسين المعقوفين تتطبق على كل ملفات [[.log]] في الفولدر ده. والنجمة هنا logrotate هو اللي بيفكها مش الشيل، لأن الـ heredoc مش بيفك globs.",
            "لف اللوج كل يوم: logrotate يقفل الملف الحالي ويسميه باسم قديم ويبدأ ملف جديد فاضي، عشان ملف واحد ميكبرش للأبد.",
            "احتفظ بآخر ٧ نسخ قديمة بس، وأي نسخة أقدم تتمسح. مع [[daily]] يعني لوجات آخر أسبوع تقريبًا.",
            "اضغط النسخ القديمة بـ gzip ([[.gz]]) عشان تاخد مساحة أقل بكتير. الملف الحالي اللي التطبيق بيكتب فيه مش بيتضغط.",
            "لو مفيش ولا ملف log موجود، كمّل بهدوء بدل ما logrotate يطلع error كل يوم.",
            "لو اللوج فاضي متلفّوش، عشان الفولدر ميتملاش بنسخ قديمة فاضية ملهاش لازمة.",
            "قفلة القاعدة: كل الأوامر اللي بين القوسين بتخص ملفات اللوج دي بس.",
            "نهاية الـ heredoc التاني. بتتكتب [[EOF]] من غير علامات تنصيص هنا حتى لو البداية كانت [['EOF']]، ولوحدها في أول السطر."
          ],
          sol: R`[[cat .env]] بيطبع [[PORT=3000]] و [[NODE_ENV=production]] و [[CREATED=2026-09-30]] (تاريخ النهارده)، لأن [[<<EOF]] من غير تنصيص بيخلي الشيل ينفّذ [[$(date +%F)]] قبل ما يكتب.

لو كتبت [[<<'EOF']] بعلامات تنصيص هتلاقي [[CREATED=$(date +%F)]] حرفيًا في الملف. وأشهر رسالة: [[warning: here-document at line 1 delimited by end-of-file]]، ودي معناها إن سطر [[EOF]] الأخير فيه مسافة قبله أو بعده، أو مش موجود؛ لازم يبقى لوحده في أول السطر.`,
          ref: [
            { t: R`bash(1): Here Documents (التنصيص و <<-)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`tee(1): -a`, url: "https://man7.org/linux/man-pages/man1/tee.1.html" },
            { t: R`sudo(8)`, url: "https://man7.org/linux/man-pages/man8/sudo.8.html" },
          ],
          pre: [
            "bash/2>&1",
            "bash/sudo",
            "bash/$( )",
          ],
        },
        {
          cmd: "grep -q || echo >>",
          title: "سكربت تشغّله عشر مرات بنفس النتيجة",
          desc: R`سكربت التجهيز لازم يبقى idempotent: تشغّله مرة أو عشرة والنتيجة واحدة. [[grep -qxF 'السطر' file || echo ...]] بيضيف السطر لو مش موجود بس، و [[mkdir -p]] و [[test -f .env || cp ...]] نفس الفكرة. و [[2>/dev/null || true]] لأمر عادي إنه يفشل (زي مسح container مش موجود) عشان [[set -e]] ميوقفش السكربت.`,
          example: R`LINE='/swapfile none swap sw 0 0'
grep -qxF "$LINE" /etc/fstab || echo "$LINE" | sudo tee -a /etc/fstab
mkdir -p ~/backups ~/myapp/logs
test -f .env || cp .env.example .env
docker stop myapp 2>/dev/null || true
docker rm myapp 2>/dev/null || true
command -v jq >/dev/null || sudo apt install -y jq`,
          try: "اعمل ملف فيه سطرين، واكتب سطر [[grep -qxF ... || echo ... >>]] يضيف سطر تالت، وشغّله ٣ مرات، واتأكد بـ [[cat]] إنه اتضاف مرة واحدة.",
          practice: [
            { lvl: 'سريع', t: R`[[grep -qxF "alias gs='git status'" ~/lab/rc || echo "alias gs='git status'" >> ~/lab/rc]] تلات مرات (بعد [[touch ~/lab/rc]]).`, done: R`[[grep -c "alias gs=" ~/lab/rc]] بيطبع [[1]]. ولما يعجبك حطه بنفس الطريقة في [[~/.bashrc]].`, sol: R`~~~bash
for i in 1 2 3; do grep -qxF "alias gs='git status'" ~/lab/rc || echo "alias gs='git status'" >> ~/lab/rc; done
grep -c 'alias gs=' ~/lab/rc
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، ~/lab/rc فاضي في الأول)
$ for i in 1 2 3; do grep -qxF "alias gs='git status'" ~/lab/rc || echo "alias gs='git status'" >> ~/lab/rc; done; grep -c 'alias gs=' ~/lab/rc; cat ~/lab/rc
1
alias gs='git status'
~~~

**ليه كده:** أول لفة grep ملقاش السطر (كود 1)، فـ [[||]] شغّل echo. اللفتين التانيين لقاه (كود 0)، فـ echo متنفّذش. [[-q]] ساكت، و [[-x]] السطر كله بالظبط، و [[-F]] الكلام حرفي مش regex (عشان أي [[.]] أو [[*]] في السطر).

**الغلطة الشائعة:** تنسى [[-x]]. [[grep -qF "alias g='git'"]] مثلًا بيدوّر على جزء من سطر، فممكن يلاقيه جوه سطر تاني أطول ويقرر إنه موجود وهو مش موجود. ده من تعريف -x في man grep، متجرّبش هنا.` },
            { lvl: 'تطبيق', t: R`«حط القيمة دي» في .env: لو فيه سطر [[PORT=]] بدّل قيمته بـ [[sed -i]]، ولو مفيش زوّده. في سطر واحد: [[grep -q '^PORT=' .env && sed -i 's/^PORT=.*/PORT=8080/' .env || echo 'PORT=8080' >> .env]].`, done: R`شغّله ٣ مرات على ملف فيه [[PORT=3000]] و ٣ مرات على ملف مفيهوش PORT: في الاتنين [[grep -c '^PORT=' .env]] بيطبع [[1]] والقيمة 8080. وعلى الماك [[sed -i]] محتاج [[sed -i '']].`, sol: R`~~~bash
grep -q '^PORT=' .env && sed -i 's/^PORT=.*/PORT=8080/' .env || echo 'PORT=8080' >> .env
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ a.env فيه PORT=3000 و b.env مفيهوش PORT، كل واحد ٣ مرات)
$ for f in a.env b.env; do for i in 1 2 3; do grep -q '^PORT=' $f && sed -i 's/^PORT=.*/PORT=8080/' $f || echo 'PORT=8080' >> $f; done; echo "== $f: $(grep -c '^PORT=' $f) line(s)"; cat $f; done
== a.env: 1 line(s)
NAME=shop
PORT=8080
== b.env: 1 line(s)
NAME=shop
PORT=8080
~~~

**ليه كده:** [[A && B || C]]: لو PORT موجود grep بينجح، فـ sed بيبدّل القيمة. لو مش موجود grep بيفشل، فـ sed بيتعدّى و echo بيزوّد السطر. في التشغيلة التانية والتالتة السطر موجود، فبيتبدّل بنفس القيمة، والعدد فضل 1 في الملفين.

**الغلطة الشائعة:** [[A && B || C]] مش if/else. لو B نفسه فشل، C هيتنفّذ كمان. هنا sed فشل لأنه مش قادر يعمل ملفه المؤقت في فولدر read-only، فـ echo زوّد سطر تاني والملف بقى فيه PORT مرتين:

~~~text اتشغّل فعلًا (نفس الكونتينر، ro فولدر صلاحياته 555 فيه c.env بـ PORT=3000)
$ grep -q '^PORT=' ro/c.env && sed -i 's/^PORT=.*/PORT=8080/' ro/c.env || echo 'PORT=8080' >> ro/c.env; cat ro/c.env
sed: couldn't open temporary file ro/sedg6mWKi: Permission denied
PORT=3000
PORT=8080
~~~

في سكربت اكتبها [[if grep -q ...; then sed ...; else echo ...; fi]].` },
            { lvl: 'تحدي', t: R`[[ensure.sh]] بيتأكد من ٣ حاجات ويطبع لكل واحدة changed أو ok: فولدر [[logs]] موجود، و [[.env]] اتنسخ من [[.env.example]] لو مش موجود، وسطر [[LOG_DIR=./logs]] موجود في .env.`, done: R`أول تشغيلة فيها changed، والتانية كلها ok و exit 0، و [[md5sum .env]] قبل التانية وبعدها زي ما هو.`, sol: R`~~~bash ensure.sh
#!/usr/bin/env bash
# ensure.sh: make sure logs/, .env and LOG_DIR are there. Prints changed or ok for each.
set -euo pipefail
cd "$(dirname "$0")"
report() { printf '%-8s %s\n' "$1" "$2"; }

if [[ -d logs ]]; then report ok "logs/"; else mkdir logs; report changed "logs/"; fi

if [[ -f .env ]]; then report ok ".env"; else cp .env.example .env; report changed ".env (from .env.example)"; fi

if grep -qxF 'LOG_DIR=./logs' .env; then
  report ok "LOG_DIR in .env"
else
  echo 'LOG_DIR=./logs' >> .env
  report changed "LOG_DIR in .env"
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ فولدر فيه .env.example فيه PORT=3000 بس)
$ bash ensure.sh; echo "exit=$?"
changed  logs/
changed  .env (from .env.example)
changed  LOG_DIR in .env
exit=0
$ md5sum .env; bash ensure.sh; echo "exit=$?"; md5sum .env; cat .env
9c7e2dbfbe40aa52b71e58e3203fa8cd  .env
ok       logs/
ok       .env
ok       LOG_DIR in .env
exit=0
9c7e2dbfbe40aa52b71e58e3203fa8cd  .env
PORT=3000
LOG_DIR=./logs
~~~

**ليه كده:** كل خطوة بتسأل «الحاجة دي موجودة؟» الأول، ولو أيوه بتقول ok ومبتلمسش حاجة، ولو لأ بتعملها وتقول changed. فأول تشغيلة ٣ changed، والتانية ٣ ok والـ md5sum هو هو، يعني الملف ما اتكتبش. و [[cd "$(dirname "$0")"]] عشان يشتغل على الملفات اللي جنبه مهما شغّلته منين.

**الغلطة الشائعة:** [[.env.example]] من غير سطر جديد في آخره. ساعتها [[echo ... >> .env]] بيلزق [[LOG_DIR=./logs]] في آخر السطر الأخير ([[PORT=3000LOG_DIR=./logs]]). ده من طريقة [[>>]] (بيكمّل من آخر بايت)، متجرّبش هنا. لو مش ضامن الملف، [[tail -c1 .env | read -r _ || echo >> .env]] بيزوّد سطر جديد لو ناقص.` },
          ],
          mac: ["diff", "[[/etc/fstab]] والـ swap و apt لسيرفر لينكس. الفكرة نفسها ([[grep -q ... ||]]) شغالة على الماك عادي."],
          deep: {
            why: "سكربت تجهيز السيرفر مش بيتشغّل مرة واحدة: بيقع في النص فتصلّح وتشغّله تاني، أو تضيف له خطوة وتعيده. لو كل مرة بيضيف نفس السطر في [[/etc/fstab]] تاني، أو بيقع لأن الـ container موجود، يبقى مش ينفع تثق فيه.",
            how: R`الفكرة في كل سطر: «اسأل الأول، واعمل بس لو لازم».

[[grep -q]] بيدوّر من غير ما يطبع، ويرجع 0 لو لقى. فـ [[grep ... || echo ...]] معناها: لو لقيت السطر خلاص، لو ملقتهوش ضيفه. و [[-x]] يعني السطر كله يطابق مش جزء منه، و [[-F]] يعني النص حرفي مش regex (عشان النقط والنجوم متتفهمش غلط).

والإضافة بـ [[sudo tee -a]] مش [[sudo echo ... >>]]، لأن [[>>]] بيعملها الشيل بتاعك بصلاحياتك انت (نفس حكاية درس heredoc و tee).

[[mkdir -p]] أصلًا idempotent: مبيشتكيش لو الفولدر موجود. و [[test -f .env || cp ...]] بيعمل .env من المثال بس لو مفيش واحد، فمش هيدوس على الإعدادات الحقيقية.

و [[2>/dev/null || true]]: [[docker stop]] على container مش موجود بيفشل، ومع [[set -e]] السكربت كله هيقف. [[|| true]] بتقول «الفشل هنا متوقع وعادي»، و [[2>/dev/null]] بتخفي رسالة الـ error.

و [[command -v]] بيسأل «البرنامج ده متسطب؟» من غير ما يشغّله، فتسطّب بس لو ناقص.`,
            when: "أي سكربت setup أو preflight أو deploy هتشغّله أكتر من مرة، وده تقريبًا كل سكربت على سيرفر.",
            mistakes: R`في مشروع حقيقي كان الفحص [[grep -q '/swapfile' /etc/fstab]] من غير [[-x]]، وده بيلاقي السطر حتى لو متعلّق بـ [[#]] قدامه، فيفتكر إن الـ swap متظبط وهو متعطل. و [[|| true]] على أمر مهم بيخبّي فشل حقيقي: حطها بس على الحاجات اللي فشلها مش فارق. و [[echo ... >> /etc/fstab]] من غير فحص خالص بيزوّد سطر مكرر كل مرة السكربت يتعاد.`
          },
          teach: R`## الفكرة

كل سطر في المثال على نفس الشكل: «اسأل الأول، واعمل بس لو لازم». فلو شغّلت السكربت عشر مرات، النتيجة زي مرة واحدة (ده معنى idempotent). اتجرب في container أوبونتو 24.04 كيوزر عادي عنده sudo، وأوامر docker على Docker Desktop.

---

## ١. [[LINE='/swapfile none swap sw 0 0']]

السطر اللي عايزه في [[/etc/fstab]] (الملف اللي بيقول للينكس يركّب إيه وقت التشغيل)، في متغير عشان متكتبوش مرتين. والـ single quotes عشان مفيش أي تبديل جواه.

---

## ٢. السطر الأساسي

~~~bash
grep -qxF "$LINE" /etc/fstab || echo "$LINE" | sudo tee -a /etc/fstab
~~~

هنفكّه حتة حتة.

### [[grep -qxF]]

| الـ flag | معناه |
|---|---|
| [[-q]] | quiet: متطبعش حاجة، رجّع exit code بس (0 = لقيت، 1 = ملقتش) |
| [[-x]] | السطر **كله** لازم يطابق، مش جزء منه |
| [[-F]] | fixed: النص حرفي، مش regex |

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo؛ بعد ما السطر اتضاف)
$ grep -qxF "$LINE" /etc/fstab; echo "grep exit=$?"
grep exit=0
$ grep -qxF "/nothing here" /etc/fstab; echo "grep miss exit=$?"
grep miss exit=1
~~~

ليه [[-x]]؟ ملف فيه السطر متعلّق بـ [[#]] قدامه:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo)
$ printf "#%s\n" "$LINE" > commented.txt; cat commented.txt
#/swapfile none swap sw 0 0
$ grep -qF "$LINE" commented.txt; echo "no -x: $?"; grep -qxF "$LINE" commented.txt; echo "with -x: $?"
no -x: 0
with -x: 1
$ echo abc | grep -q 'a.c'; echo "regex: $?"; echo abc | grep -qF 'a.c'; echo "-F: $?"
regex: 0
-F: 1
~~~

من غير [[-x]] لقاه وافتكر إن الـ swap متظبط وهو متعطل. وليه [[-F]]؟ في الـ regex النقطة يعني «أي حرف»: [[grep -q 'a.c']] على [[abc]] رجع 0 (لقاه!)، ومع [[-F]] رجع 1.

### [[||]]

معناها «لو اللي قبلي فشل (رجع مش 0)، نفّذ اللي بعدي». فلو grep لقى السطر، خلاص. لو ملقاهوش، اكتبه.

### [[echo "$LINE" | sudo tee -a /etc/fstab]]

[[tee -a]] (append) بيضيف في آخر الملف، وبـ sudo لأن الملف ملك root (ونفس سبب درس heredoc و tee: [[sudo echo >>]] مش بتشتغل).

### شغّلناه مرتين

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo؛ fstab فيه سطر تعليق بس في الأول)
$ LINE='/swapfile none swap sw 0 0'
$ grep -qxF "$LINE" /etc/fstab || echo "$LINE" | sudo tee -a /etc/fstab; echo "run 1 exit=$?"
/swapfile none swap sw 0 0
run 1 exit=0
$ grep -qxF "$LINE" /etc/fstab || echo "$LINE" | sudo tee -a /etc/fstab; echo "run 2 exit=$?"
run 2 exit=0
$ cat /etc/fstab
# UNCONFIGURED FSTAB FOR BASE SYSTEM
/swapfile none swap sw 0 0
~~~

السطر اتطبع مرة واحدة بس (ده tee بيطبع اللي كتبه)، والمرة التانية grep لقاه فمحصلش حاجة. و [[cat /etc/fstab]] فيه السطر مرة واحدة.

---

## ٣. [[mkdir -p ~/backups ~/myapp/logs]]

[[-p]] (parents) بيعمل الفولدرات اللي في النص كمان، ومبيشتكيش لو موجود:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo؛ في فولدر تجربة بدل ~ عشان ~/backups كان موجود أصلًا)
$ mkdir -p backups/daily; echo "mkdir -p: exit=$?"; mkdir -p backups/daily; echo "again: exit=$?"
mkdir -p: exit=0
again: exit=0
$ mkdir backups; echo "exit=$?"
mkdir: cannot create directory ‘backups’: File exists
exit=1
~~~

---

## ٤. [[test -f .env || cp .env.example .env]]

[[test -f]] بيسأل «ده ملف موجود؟». لو مفيش، انسخ المثال. ولو فيه [[.env]] حقيقي (حطينا فيه [[PORT=9]])، فضل [[PORT=9]] بعد التشغيل، مش هيدوس عليه:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo)
$ echo PORT=3000 > .env.example; echo PORT=9 > .env
test -f .env || cp .env.example .env; cat .env
PORT=9
~~~

---

## ٥. [[docker stop myapp 2>/dev/null || true]]

جرّبنا على container مش موجود (على Docker Desktop):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo، و Docker 29؛ من غير الإضافات وبعدين معاها)
$ docker stop bash07-nothere; echo "exit=$?"
Error response from daemon: No such container: bash07-nothere
exit=1
$ docker stop bash07-nothere 2>/dev/null || true; echo "exit=$?"
exit=0
~~~

exit 1 مع [[set -e]] يوقف السكربت كله، مع إن الـ container مش موجود ده بالظبط اللي احنا عايزينه. فـ:

| الحتة | بتعمل إيه |
|---|---|
| [[2>/dev/null]] | ارمي رسالة الـ error (قناة 2) |
| [[|| true]] | لو فشل، شغّل [[true]] اللي بيرجع 0 دايمًا |

فالسطر كله بيرجع 0. ونفس الكلام لـ [[docker rm]].

---

## ٦. [[command -v jq >/dev/null || sudo apt install -y jq]]

[[command -v]] بيطبع مسار البرنامج لو موجود ويرجع 0، وإلا 1:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo)
$ command -v jq; echo "cmdv=$?"; command -v nope; echo "cmdv nope=$?"
/usr/bin/jq
cmdv=0
cmdv nope=1
~~~

و [[>/dev/null]] بيرمي المسار لأننا عايزين الإجابة بس. و [[-y]] مع apt يعني «yes لأي سؤال»، عشان السكربت ميقفش يستنى.

---

## ٧. حل التجربة

[[for _ in 1 2 3]] لوب ٣ مرات، و [[_]] اسم متغير معناه «مش محتاجه». وهنا [[>>]] عادي من غير sudo لأن الملف بتاعك.

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU grep 3.11، يوزر ali عنده sudo)
$ printf 'one\ntwo\n' > list.txt
for _ in 1 2 3; do
  grep -qxF "three" list.txt || echo "three" >> list.txt
done
cat list.txt
one
two
three
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| سطر في ملف مرة واحدة | [[grep -qxF "$L" f || echo "$L" >> f]] |
| فولدر | [[mkdir -p]] |
| ملف لو مش موجود | [[test -f f || cp ...]] |
| أمر فشله عادي | [[... 2>/dev/null || true]] |
| برنامج لو ناقص | [[command -v x >/dev/null || install]] |

على الماك [[grep -qxF]] و [[||]] زي ما هم؛ [[/etc/fstab]] و apt لسيرفر لينكس.`,
          lines: [
            "السطر اللي عايزه يتضاف في [[/etc/fstab]]، في متغير عشان نستخدم نفس النص بالظبط في الفحص وفي الإضافة. لو كتبته مرتين وغيّرت حرف في واحدة، الفحص مش هيلاقيه وهيضيفه تاني.",
            "[[grep -q]] بيدوّر من غير ما يطبع ويرجّع نجاح أو فشل بس، و [[-x]] لازم السطر كله يطابق، و [[-F]] النص حرفي مش regex. لو السطر مش موجود، [[||]] تنفذ اللي بعدها: [[echo]] بيبعت السطر لـ [[sudo tee -a]] اللي بيضيفه في آخر الملف كـ root. ولو موجود محصلش حاجة، فتشغيل السكربت عشر مرات بيسيب سطر واحد بس.",
            "[[-p]] بيعمل الفولدرات وأي فولدر أب ناقص (زي [[~/myapp]])، ومبيشتكيش لو موجودة فعلًا. من غيرها التشغيل التاني كان هيفشل بـ [[File exists]].",
            "[[test -f]] بيسأل «.env موجود كملف؟». لو لأ اعمله من [[.env.example]]، ولو موجود متلمسوش، عشان القيم اللي انت عدّلتها فيه متتمسحش.",
            "وقّف الـ container القديم. لو مش موجود، [[2>/dev/null]] بيخفي رسالة [[No such container]]، و [[|| true]] بيخلي السطر ينجح فـ [[set -e]] ميوقفش السكربت.",
            "امسح الـ container بعد ما وقف، عشان تقدر تعمل واحد جديد بنفس الاسم. ونفس الحماية: الرسالة تتخفي و [[|| true]] يخلي السطر ينجح لو مفيش container أصلًا.",
            "[[command -v jq]] بينجح لو [[jq]] موجود في الـ PATH، و [[>/dev/null]] بيخفي مساره. لو مش موجود سطّبه، و [[-y]] بترد «أيوه» على سؤال apt عشان السكربت ميقفش مستني."
          ],
          sol: R`بعد التلات مرات [[cat list.txt]] بيطبع [[one]] و [[two]] و [[three]]، و three مرة واحدة بس. أول مرة grep ملقاش السطر فرجع 1، فالـ [[||]] نفّذ echo. في المرتين التانيين لقاه فرجع 0 ومحصلش حاجة.

[[-x]] يعني السطر كله بالظبط، و [[-F]] يعني النص حرفي مش regex. لو شلت [[-x]] وعندك سطر [[threefold]] هيعتبره موجود ومش هيضيف. ولو آخر سطر في الملف الأصلي من غير newline، هتلاقي [[twothree]] لازقين؛ ده من الملف مش من الأمر.`,
          solCode: R`printf 'one\ntwo\n' > list.txt
for _ in 1 2 3; do
  grep -qxF "three" list.txt || echo "three" >> list.txt
done
cat list.txt`,
          ref: [
            { t: R`grep(1): -q و -x و -F و -c`, url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
            { t: R`bash(1): Lists (&& و ||)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/grep",
            "bash/sed",
            "bash/$?",
          ],
        },
        {
          cmd: "setup-env.sh",
          title: "اعمل .env بأسئلة ومن غير ما الأسرار تبان",
          desc: R`معالج صغير: لو .env موجود يسيبه، وإلا يسأل عن المفاتيح بـ [[read -rsp]] (الكتابة مش بتبان)، ويولّد الباسورد بنفسه، ويكتب الملف بـ heredoc جوه [[( umask 077; ... )]]، فيتولد بصلاحية 600 من أول لحظة، مش بعد [[chmod]].`,
          example: R`#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -f .env ]; then
  echo ".env already exists, not touching it"
  exit 0
fi

read -rp  "Domain: " DOMAIN
read -rsp "API key: " API_KEY; echo
DB_PASS="$(openssl rand -base64 24 | tr -d '/+=')"

(
  umask 077
  cat > .env <<EOF
DOMAIN=$DOMAIN
API_KEY=$API_KEY
DB_PASSWORD=$DB_PASS
EOF
)
ls -l .env`,
          try: "شغّله في فولدر فاضي، وبص على [[ls -l .env]] (لازم [[-rw-------]])، وبعدين شغّله تاني واتأكد إنه ملمسش الملف.",
          practice: [
            { lvl: 'سريع', t: R`شغّله من غير أسئلة زي ما هيحصل في CI: [[printf 'example.com\nkey123\n' | bash setup-env.sh]] والسكربت لوحده في فولدر فاضي.`, done: R`[[.env]] اتعمل جنب السكربت فيه [[DOMAIN=example.com]] و [[API_KEY=key123]] و [[DB_PASSWORD]] طويل، و [[ls -l .env]] بيبدأ بـ [[-rw-------]].`, sol: R`~~~bash
printf 'example.com\nkey123\n' | bash setup-env.sh
printf 'example.com\nkey123\n' | bash setup-env.sh
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، setup-env.sh = سكربت الدرس لوحده في فولدر فاضي؛ الباسورد اتخبى في العرض والطول بس اللي ظاهر)
$ printf 'example.com\nkey123\n' | bash setup-env.sh

-rw------- 1 ali ali 78 Dec 23 23:10 .env
$ sed "s/^DB_PASSWORD=.*/DB_PASSWORD=<hidden: $(grep -c . <(grep DB_PASSWORD .env | cut -d= -f2 | fold -w1)) chars>/" .env
DOMAIN=example.com
API_KEY=key123
DB_PASSWORD=<hidden: 31 chars>
$ printf 'example.com\nkey123\n' | bash setup-env.sh
.env already exists, not touching it
~~~

**ليه كده:** read بيقرا سطر لكل سؤال من الـ pipe: الدومين وبعده الـ key. الأسئلة نفسها مظهرتش لأن [[read -p]] مبيطبعش السؤال لما الإدخال مش ترمنال، والسطر الفاضي ده [[echo]] اللي بعد [[read -s]]. [[umask 077]] جوه [[( )]] خلّى الملف يتعمل [[-rw-------]]، وجوه الأقواس عشان الـ umask ميأثرش على باقي السكربت. والباسورد من [[openssl rand -base64 24]] (32 حرف) بعد ما [[tr -d '/+=']] شال الحروف دي، فطوله بيختلف من مرة للتانية (31 في التشغيلة دي). والتشغيلة التانية مبتلمسش الملف.

**الغلطة الشائعة:** تعمل الملف الأول وبعدين [[chmod 600]]. بين السطرين الملف بيبقى 644 فيه الباسورد، وأي يوزر على الجهاز يقدر يقراه في اللحظة دي. umask قبل الكتابة بيقفل الثغرة دي (حسب man bash umask، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`ضيف [[--force]]: لو .env موجود خد منه نسخة [[.env.bak-$(date +%F_%H-%M)]] بـ cp واعمل واحد جديد.`, done: R`بعد [[--force]] فيه ملف [[.env.bak-...]] بالقيم القديمة، والاتنين [[-rw-------]] (cp بياخد صلاحيات الملف الأصلي). ومن غير --force لسه بيقول already exists.`, sol: R`~~~bash setup-env.sh (الجزء اللي اتغير)
FORCE=0
[[ $__{1:-} == --force ]] && FORCE=1
if [ -f .env ]; then
  if (( ! FORCE )); then
    echo ".env already exists, not touching it (use --force to replace it)"
    exit 0
  fi
  BAK=".env.bak-$(date +%F_%H-%M)"
  cp .env "$BAK"
  echo "old .env saved as $BAK"
  rm .env
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، فولدر فاضي)
$ printf 'old.example.com\nk1\n' | bash setup-env-force.sh > /dev/null; printf 'new.example.com\nk2\n' | bash setup-env-force.sh; echo "exit=$?"
.env already exists, not touching it (use --force to replace it)
exit=0
$ printf 'x\ny\n' | bash setup-env-force.sh --force
old .env saved as .env.bak-2026-12-23_23-10

-rw------- 1 ali ali 63 Dec 23 23:10 .env
$ ls -l .env*; grep DOMAIN .env .env.bak-*
-rw------- 1 ali ali 63 Dec 23 23:10 .env
-rw------- 1 ali ali 77 Dec 23 23:10 .env.bak-2026-12-23_23-10
.env:DOMAIN=x
.env.bak-2026-12-23_23-10:DOMAIN=old.example.com
~~~

**ليه كده:** من غير [[--force]] لسه بيرفض. معاه بياخد نسخة بالتاريخ والوقت الأول، وبعدين بيعمل الجديد. النسخة [[-rw-------]] لأن cp بيعمل الملف الجديد بصلاحيات الأصلي (600) بعد الـ umask. و [[grep DOMAIN]] بيبين إن القديم فيه old.example.com والجديد فيه x.

**الغلطة الشائعة:** اسم النسخة بالدقيقة بس: تشغيلتين [[--force]] في نفس الدقيقة بيكتبوا نفس الاسم، والنسخة التانية بتمسح الأولى، يعني القيم الأصلية راحت. لو ده وارد زوّد الثواني ([[%H-%M-%S]]). ده من شكل الاسم، متجرّبش هنا.` },
            { lvl: 'تحدي', t: R`اسأل تاني لو الإجابة غلط: الدومين لازم يطابق regex بـ =~، والـ API key مينفعش يبقى فاضي، بحد أقصى ٣ محاولات وبعدها exit 1 من غير ما يتعمل .env. وزوّد [[.env]] في [[.gitignore]] لو مش موجود فيه (درس «grep -q || echo >>»).`, done: R`٣ إجابات فاضية للـ key بيخرج [[1]] و [[ls .env]] مبيلاقيهوش. و [[git check-ignore .env]] بيطبع [[.env]]، والـ key مبيظهرش في الترمنال وانت بتكتبه.`, sol: R`~~~bash setup-env.sh
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -f .env ]; then
  echo ".env already exists, not touching it"
  exit 0
fi

ask() {          # ask VAR "Prompt" CHECK [-s]: up to 3 tries; CHECK is a function that gets the answer
  local var=$1 prompt=$2 check=$3 flag=$__{4:-} answer try
  for try in 1 2 3; do
    read -r $flag -p "$prompt" answer || answer=""
    [[ $flag == -s ]] && echo
    if "$check" "$answer"; then printf -v "$var" '%s' "$answer"; return 0; fi
    echo "  not valid ($try/3)" >&2
  done
  echo "giving up, no .env written" >&2
  exit 1
}
is_domain()  { [[ $1 =~ ^[a-z0-9-]+(\.[a-z0-9-]+)+$ ]]; }
not_empty()  { [[ -n $1 ]]; }

ask DOMAIN  "Domain: "  is_domain
ask API_KEY "API key: " not_empty -s
DB_PASS="$(openssl rand -base64 24 | tr -d '/+=')"

(
  umask 077
  cat > .env <<EOF
DOMAIN=$DOMAIN
API_KEY=$API_KEY
DB_PASSWORD=$DB_PASS
EOF
)
grep -qxF '.env' .gitignore 2>/dev/null || echo '.env' >> .gitignore
ls -l .env
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، فولدر فيه git init؛ آخر تشغيلة في ترمنال حقيقي واتكتب فيها secret-key-42)
$ printf 'example.com\n\n\n\n' | bash setup-env-ask.sh; echo "exit=$?"; ls .env

  not valid (1/3)

  not valid (2/3)

  not valid (3/3)
giving up, no .env written
exit=1
ls: cannot access '.env': No such file or directory
$ printf 'not a domain\nexample.com\nkey123\n' | bash setup-env-ask.sh; echo "exit=$?"
  not valid (1/3)

-rw------- 1 ali ali 75 Dec 23 23:10 .env
exit=0
$ git check-ignore .env; cat .gitignore
.env
.env
$ bash setup-env-ask.sh
Domain: shop.example.com
API key: 
-rw------- 1 ali ali 91 Dec 23 23:10 .env
$ grep -c secret-key-42 .env
1
~~~

**ليه كده:**
- **[[ask]] فانكشن واحدة للسؤالين:** بتاخد اسم المتغير والسؤال واسم فانكشن الفحص، وبتلف ٣ مرات. [[printf -v "$var"]] بيحط الإجابة في المتغير اللي اسمه جوه [[$var]].
- **[[read ... || answer=""]]:** لما الـ input يخلص، read بيفشل، والسطر ده بيمنع set -e يقفل السكربت قبل ما يعد المحاولات.
- **ولا ملف اتعمل غير بعد ما كل الإجابات عدّت:** فالـ ٣ محاولات الفاضية خرجت 1 و [[ls .env]] ملقاهوش.
- **[[read -s]]:** في الترمنال الحقيقي الـ key مظهرش وانت بتكتبه (السطر فاضي بعد [[API key:]])، بس اتكتب في الملف (grep -c طبع 1).
- **[[.gitignore]] بـ grep -qxF || echo:** و [[git check-ignore .env]] طبع الاسم، يعني git هيتجاهله.

**الغلطة الشائعة:** تكتب [[.env]] الأول وبعدين تسأل عن الباقي. لو اليوزر قفل في النص يفضل ملف ناقص، والتشغيلة الجاية تقول already exists وتسيبه كده.` },
          ],
          flag: "script",
          mac: ["both", "شغال زي ما هو، و [[openssl]] موجود على الماك."],
          deep: {
            why: "كل حد بيستلم المشروع (أو انت على سيرفر جديد) محتاج يعمل .env. نسخ [[.env.example]] وتعديله بإيدك بيسيب قيم غلط، والباسوردات بتتكتب ضعيفة، والملف بيطلع مقروء لأي يوزر على السيرفر. السكربت ده بيعمل كل ده صح في مرة.",
            how: R`[[cd "$(dirname "$0")"]] بيدخل فولدر السكربت نفسه، فيشتغل صح مهما كنت واقف فين.

الشرط الأول بيحمي الملف الموجود: لو فيه .env يبقى فيه إعدادات حقيقية، والسكربت يطلع بـ 0 (مش فشل، مفيش حاجة محتاجة تتعمل).

[[read -rsp]]: [[-s]] بتخفي الكتابة، فالمفتاح مبيبانش على الشاشة ولا بيتسجل في الـ history. وبعدها [[echo]] فاضي عشان ينزل سطر.

والباسورد اللي محدش محتاج يفتكره السكربت بيولّده: [[openssl rand -base64 24]]، وبعدين [[tr -d]] يشيل الحروف اللي بتعمل مشاكل في الـ URLs.

والجزء المهم: [[umask]] هي «الصلاحيات اللي بتتشال» من أي ملف جديد. الافتراضي 022 فالملف بيطلع 644 (أي حد يقراه). [[umask 077]] بتشيل كل حاجة من الجروب والباقيين، فالملف يتولد 600. والأقواس [[( )]] بتشغّل الجزء ده في subshell، فالـ umask بيرجع زي ما كان بعدها. ولو عملت [[cat > .env]] وبعدين [[chmod 600]]، فيه لحظة الملف كان مقروء فيها.

و [[<<EOF]] من غير علامات تنصيص عشان [[$DOMAIN]] وأخواتها تتبدّل بقيمها.`,
            when: "في أي مشروع بتسلّمه لحد أو بتنزّله على سيرفر جديد. وحط اسمه في README بدل «انسخ .env.example وعدّله».",
            mistakes: R`في مشروع حقيقي كان سكربت بيسأل عن connection string فيه باسورد بـ [[read]] من غير [[-s]]، فالباسورد بيبان على الشاشة. وغلطة تانية: تاخد المفتاح كـ argument ([[./setup.sh MY_KEY]])، فيتحفظ في الـ history ويبان في [[ps]] لأي يوزر. وسكربت بيدوس على .env موجود من غير سؤال ممكن يضيّع أسرار الإنتاج.`
          },
          teach: R`## الفكرة

السكربت بيعمل [[.env]] مرة واحدة: يسأل عن الدومين والمفتاح، ويولّد باسورد لقاعدة البيانات، ويكتب الملف بصلاحية 600 من أول لحظة. اتجرب في container أوبونتو 24.04 كيوزر عادي، والإجابات اتبعتت بـ pipe ([[printf 'example.com\nsk-123\n' | bash setup-env.sh]]) بدل الكيبورد.

---

## ١. [[cd "$(dirname "$0")"]]

[[$0]] اسم السكربت زي ما اتشغّل، و [[dirname]] بيشيل آخر حتة من المسار ويسيب الفولدر:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob)
$ dirname /home/bob/lab/l6/setup-env.sh; dirname ./setup-env.sh; dirname setup-env.sh
/home/bob/lab/l6
.
.
~~~

فـ [[cd]] بيدخل فولدر السكربت، و [[.env]] بيتعمل جنبه مهما كنت واقف فين. شغّلناه من [[/tmp]] والملف اتعمل في [[/home/bob/lab/l6]] (القسم ٦).

---

## ٢. الحماية: لو [[.env]] موجود

~~~bash
if [ -f .env ]; then
  echo ".env already exists, not touching it"
  exit 0
fi
~~~

[[[ -f .env ]]] نفس [[test -f .env]]: ملف موجود؟ و [[exit 0]] لأن ده مش فشل، مفيش حاجة محتاجة تتعمل.

---

## ٣. [[read]]: السؤال

~~~bash
read -rp  "Domain: " DOMAIN
read -rsp "API key: " API_KEY; echo
~~~

| الـ flag | معناه |
|---|---|
| [[-r]] | raw: الـ backslash يتقري زي ما هو |
| [[-p "..."]] | prompt: اطبع السؤال ده قبل ما تستنى |
| [[-s]] | silent: متعرضش اللي بيتكتب على الشاشة |

وآخر كلمة اسم المتغير اللي الإجابة هتتحط فيه. و [[echo]] الفاضي بعد [[-s]] عشان Enter مش بيبان، فبينزّل سطر. جرّبناه:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob؛ السطر الفاضي من echo)
$ printf 'secret\n' | bash -c 'read -rsp "API key: " K; echo; echo "got $__{#K} chars"'

got 6 chars
~~~

المفتاح [[secret]] وصل (٦ حروف) ومتطبعش. وملحوظة: لما الإجابات جاية من pipe مش من ترمنال، bash مش بيطبع الـ prompt أصلًا، عشان كده ناتج التجربة مفيهوش [[Domain:]].

---

## ٤. [[DB_PASS="$(openssl rand -base64 24 | tr -d '/+=')"]]

من جوه لبرة:

### [[openssl rand -base64 24]]

٢٤ بايت عشوائي، مكتوبين بـ base64 (حروف وأرقام و [[+]] و [[/]] و [[=]]) فبيطلعوا ٣٢ حرف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob)
$ openssl rand -base64 24
m3SOqkf8wYtUjAKIRepI2woCYJ+QmO01
$ echo 'a/b+c=d=' | tr -d '/+='
abcd
$ p=$(openssl rand -base64 24 | tr -d '/+='); echo "$__{#p} $p"
32 BemSZ2nqMuJruf6B4FAI2WdF0PSlLWZa
~~~

### [[| tr -d '/+=']]

[[tr -d]] (translate, delete) بيمسح أي حرف من دول. [[echo 'a/b+c=d=' | tr -d '/+=']] طبع [[abcd]]. فالباسورد بيبقى حروف وأرقام بس (طوله ٣٢ أو أقل، حسب كام حرف من دول اتشال؛ في التجربة دي مفيش ولا واحد فطلع 32)، ومش هيبوّظ URL زي [[postgres://user:PASS@host]].

---

## ٥. الـ subshell و [[umask 077]]

~~~bash
(
  umask 077
  cat > .env <<EOF
...
EOF
)
~~~

### [[umask]]

الصلاحيات اللي **بتتشال** من أي ملف جديد. الافتراضي [[0022]]: يشيل الكتابة من الجروب والباقيين، فالملف بيطلع 644. [[077]] بتشيل كل حاجة منهم:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob)
$ ( umask 077; touch /tmp/bob-u1; mkdir /tmp/bob-u1d; umask ); touch /tmp/bob-u2; umask
ls -ld /tmp/bob-u1 /tmp/bob-u1d /tmp/bob-u2
0077
0022
-rw------- 1 bob bob    0 Dec 24 03:36 /tmp/bob-u1
drwx------ 2 bob bob 4096 Dec 24 03:36 /tmp/bob-u1d
-rw-r--r-- 1 bob bob    0 Dec 24 03:36 /tmp/bob-u2
~~~

### الأقواس [[( )]]

بتشغّل اللي جواها في subshell: نسخة من الشيل، وأي تغيير فيها (umask، cd، متغيرات) بيموت معاها. [[umask]] جوه طبعت [[0077]] وبعد القوسين [[0022]] تاني.

### الـ heredoc

[[<<EOF]] من غير علامات تنصيص، فـ [[$DOMAIN]] و [[$API_KEY]] و [[$DB_PASS]] بيتبدّلوا بقيمهم.

---

## ٦. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob؛ أول مرة، من /tmp، والسطر الفاضي من echo بعد read -s)
$ cd /tmp; printf 'example.com\nsk-123\n' | bash ~/lab/l6/setup-env.sh; echo "exit=$?"

-rw------- 1 bob bob 79 Dec 24 03:36 .env
exit=0
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob)
$ cat ~/lab/l6/.env; sha1sum ~/lab/l6/.env
DOMAIN=example.com
API_KEY=sk-123
DB_PASSWORD=3EDiYsQC8JxWw96yjbl1ay8hagFn0LDw
f9d77ab6d34bca582e434cb9336624c924a2d533  /home/bob/lab/l6/.env
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، OpenSSL 3.0.13، يوزر bob؛ تاني مرة بإجابات تانية)
$ printf 'other.com\nsk-999\n' | bash ~/lab/l6/setup-env.sh; echo "exit=$?"; sha1sum ~/lab/l6/.env
.env already exists, not touching it
exit=0
f9d77ab6d34bca582e434cb9336624c924a2d533  /home/bob/lab/l6/.env
~~~

و [[sha1sum .env]] (بصمة للملف) طلعت نفس الرقم قبل التشغيلة التانية وبعدها: الملف متلمسش.

---

## الخلاصة

| السطر | ليه |
|---|---|
| [[cd "$(dirname "$0")"]] | يشتغل من أي مكان |
| [[if [ -f .env ] ... exit 0]] | ميدوسش على أسرار موجودة |
| [[read -rsp]] | المفتاح ميبانش ولا يتسجل في الـ history |
| [[openssl rand ... | tr -d]] | باسورد قوي محدش محتاج يفتكره |
| [[( umask 077; cat > ... )]] | الملف 600 من أول لحظة، والـ umask يرجع بعدها |

على الماك نفس السكربت شغال، و [[openssl]] موجود هناك (من الـ docs، مش متجرّب هنا).`,
          lines: [
            "[[-e]]: أي أمر يفشل يقف السكربت، فمش هيكتب .env ناقص. [[-u]]: متغير مش متعرّف (زي غلطة في اسم) يوقفه بدل ما يكتب قيمة فاضية. [[-o pipefail]]: لو [[openssl]] فشل جوه الـ pipe السطر كله يفشل، بدل ما يطلع باسورد فاضي من [[tr]].",
            "[[$0]] مسار السكربت زي ما اتشغّل، و [[dirname]] بيشيل اسم الملف ويسيب الفولدر، و [[cd]] بيدخله. كده .env يتعمل جنب السكربت مهما كنت واقف فين وانت بتشغّله.",
            "[[-f]] بيسأل «.env موجود كملف عادي؟». الشكل ده بقوس مربع واحد هو أمر [[test]] نفسه، والمسافات حوالين الأقواس إجبارية.",
            "قول لليوزر بوضوح إنك شفت ملف موجود ومش هتغيّره، عشان ميستغربش إن السكربت مسألهوش حاجة.",
            "اخرج بنجاح من غير ما تكمّل. ده بيحمي الأسرار اللي في .env القديم من إنها تتمسح ويخلي تشغيل السكربت تاني آمن، ونجاح لأن وجود الملف مش غلطة.",
            "قفلة الـ [[if]]: لو .env مش موجود بنوصل هنا ونكمّل نسأل.",
            "[[-p]] بيطبع [[Domain:]] ويستنى، و [[-r]] بيسيب أي backslash زي ما هو، واللي اليوزر يكتبه يتحط في [[DOMAIN]].",
            "نفس السؤال بس [[-s]] (silent) بتخفي اللي بيتكتب، فالمفتاح مايبانش على الشاشة ولا لحد واقف جنبك. وعشان Enter نفسه مبيظهرش، [[echo]] بعد [[;]] بينزّل سطر جديد، وإلا الرسالة الجاية تتلزق في نفس السطر.",
            "[[openssl rand -base64 24]] بيولّد ٢٤ بايت عشوائي ويكتبهم نص base64 طوله ٣٢ حرف، و [[tr -d]] بيشيل [[/]] و [[+]] و [[=]] لأنهم بيعملوا مشاكل في URLs وملفات الإعدادات. الباسورد ممكن يطلع أقصر شوية بعد الشيل، ولسه طويل كفاية.",
            "[[(]] بتفتح subshell: الأوامر جواها بتشتغل في نسخة من الشيل، فأي تغيير زي [[umask]] بيختفي لما تتقفل. كده الصلاحيات الضيقة تتطبق على .env بس مش على باقي السكربت.",
            "[[umask]] بيحدد الصلاحيات اللي «تتشال» من أي ملف جديد. [[077]] بتشيل كل حاجة من الجروب والباقي، فالملف يتعمل [[600]]: صاحبه بس يقرا ويكتب. وده من لحظة ما الملف يتعمل، مش بـ [[chmod]] بعدين، فمفيش لحظة الملف فيها مكشوف.",
            "اكتب .env من الـ heredoc اللي جاي لحد [[EOF]]. ولأن [[EOF]] من غير تنصيص، [[$DOMAIN]] والباقيين بيتبدّلوا بقيمهم قبل الكتابة.",
            "السطر هيتكتب [[DOMAIN=]] وبعده اللي اليوزر كتبه، زي [[DOMAIN=example.com]]. الشمال نص ثابت واليمين متغير بيتبدّل.",
            "المفتاح السري اللي اتكتب مخفي بيتحط في الملف بس، ومبيتطبعش على الشاشة في أي مرحلة.",
            "الباسورد العشوائي اللي اتولّد. اسمه في الملف ([[DB_PASSWORD]]) مختلف عن اسمه في السكربت ([[DB_PASS]])، والمهم إن اللي في الملف هو الاسم اللي التطبيق بيدوّر عليه.",
            "نهاية الـ heredoc، لوحدها في أول السطر. الملف اتكتب دلوقتي بـ ٣ سطور.",
            "قفلة الـ subshell: الـ umask رجع زي ما كان (غالبًا [[0022]])، والملفات اللي السكربت يعملها بعد كده ترجع للصلاحيات العادية.",
            "اتأكد بعينك: لازم أول خانة تطلع [[-rw-------]]، يعني صاحب الملف بس يقرا ويكتب، وده دليل إن الـ umask اشتغل."
          ],
          sol: R`أول مرة هيسألك [[Domain:]] (بيظهر وانت بتكتب) و [[API key:]] (مش بيظهر)، وبعدين يطبع [[-rw------- 1 ali ali 79 ... .env]]. جوه الملف 3 سطور، و [[DB_PASSWORD]] حوالي 30 حرف عشوائي. تاني مرة: [[.env already exists, not touching it]] و exit 0، والملف زي ما هو (تقدر تتأكد بـ [[sha1sum .env]] قبل وبعد).

لو طلعت الصلاحيات [[-rw-r--r--]]، يبقى [[umask 077]] مش جوه نفس القوسين مع [[cat >]]، أو الملف كان موجود من قبل فالسكربت ما عملهوش. ولو السكربت وقف بـ [[openssl: command not found]]، سطّب openssl، و [[set -e]] هو اللي منعه يكمّل بباسورد فاضي.`,
          ref: [
            { t: R`bash(1): read (-p و -s) و umask`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`openssl-rand(1)`, url: "https://docs.openssl.org/3.0/man1/openssl-rand/" },
            { t: R`git-check-ignore(1)`, url: "https://git-scm.com/docs/git-check-ignore" },
          ],
          pre: [
            "bash/read",
            "bash/heredoc و tee",
            "bash/=~ و BASH_REMATCH",
          ],
        },
        {
          cmd: "preflight.sh",
          title: "افحص السيرفر قبل أول ديبلوي",
          desc: R`سكربت فحص بيطبع ok و FAIL بالألوان وبيعد، وفي الآخر بيرجع 1 لو فيه حاجة فشلت، فتقدر تحطه قبل الديبلوي في make أو CI. عن قصد من غير [[set -e]]، لأن الفحص لازم يكمّل لآخره ويوريك كل المشاكل مرة واحدة.`,
          example: R`#!/usr/bin/env bash
set -uo pipefail
PASS=0; FAIL=0
ok()  { echo -e "  \033[32mok\033[0m   $*"; PASS=$((PASS+1)); }
bad() { echo -e "  \033[31mFAIL\033[0m $*"; FAIL=$((FAIL+1)); }

if [ "$EUID" -eq 0 ]; then SUDO=""; else SUDO="sudo"; fi

[ "$(nproc)" -ge 2 ] && ok "$(nproc) cores" || bad "need 2+ cores"
FREE_GB=$(df -BG --output=avail / | tail -1 | tr -dc '0-9')
[ "$FREE_GB" -ge 20 ] && ok "$FREE_GB GB free" || bad "only $FREE_GB GB free"
command -v docker >/dev/null && ok "docker installed" || bad "docker missing"
$SUDO ss -ltnp | grep -qE '0\.0\.0\.0:5432|\[::\]:5432' && bad "postgres open to the internet" || ok "postgres private"
test -f .env && ok ".env exists" || bad ".env missing"
for k in DOMAIN POSTGRES_PASSWORD; do
  grep -qE "^$k=.+" .env 2>/dev/null && ok "$k set" || bad "$k empty"
done

echo "passed $PASS, failed $FAIL"
[ "$FAIL" -eq 0 ]`,
          try: "شغّله على سيرفر التجربة، وبعدين امسح قيمة DOMAIN من .env وشغّله تاني، واطبع [[echo $?]] بعده.",
          practice: [
            { lvl: 'سريع', t: R`ضيف فحص للرامات: [[awk '/MemTotal/ {print int($2/1024)}' /proc/meminfo]] لازم 1024 ميجا أو أكتر.`, done: R`سطر جديد ok أو FAIL فيه الرقم، والرقم نفس عمود total في [[free -m]].`, sol: R`~~~bash preflight.sh (السطرين الجداد)
MEM_MB=$(awk '/MemTotal/ {print int($2/1024)}' /proc/meminfo)
[ "$MEM_MB" -ge 1024 ] && ok "$MEM_MB MB RAM" || bad "only $MEM_MB MB RAM (need 1024)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ docker هنا ملف بديل في ~/bin عشان المعمل، و .env فيه DOMAIN و POSTGRES_PASSWORD؛ ^[ هو ESC بتاع الألوان)
$ bash preflight0.sh | cat -v; echo "exit=$?"
  ^[[32mok^[[0m   16 cores
  ^[[32mok^[[0m   15697 MB RAM
  ^[[32mok^[[0m   946 GB free
  ^[[32mok^[[0m   docker installed
  ^[[32mok^[[0m   postgres private
  ^[[32mok^[[0m   .env exists
  ^[[32mok^[[0m   DOMAIN set
  ^[[32mok^[[0m   POSTGRES_PASSWORD set
passed 8, failed 0
exit=0
$ free -m | awk 'NR==2 {print "free -m total:", $2}'
free -m total: 15697
~~~

**ليه كده:** [[/proc/meminfo]] فيه [[MemTotal]] بالكيلو. awk بيقسم على 1024 ويقرّب لتحت بـ [[int]]، فطلع نفس رقم عمود total في [[free -m]] (15697). وجوه container الرقم ده رامات الجهاز (أو الـ VM بتاعة Docker) كلها، مش حد للكونتينر.

**الغلطة الشائعة:** تقارن بـ [[free -h]] اللي بيطلّع [[15Gi]]: [[-ge]] بيقارن أرقام بس، والنص ده هيطلّع غلط integer expression expected. ده من man test، متجرّبش هنا.` },
            { lvl: 'تطبيق', t: R`ضيف فحص إن بورت 80 فاضي ([[ss -ltn | grep -q ':80 ']] معناها مشغول)، وجرّبه وانت شغّال [[sudo python3 -m http.server 80]] في ترمنال تاني.`, done: R`والسيرفر شغال، [[ss -ltn]] فيه [[0.0.0.0:80]] وسطر البورت FAIL و [[echo $?]] بعد السكربت [[1]]. ولما توقفه بيبقى ok.`, sol: R`~~~bash preflight.sh (السطر الجديد)
ss -ltn | grep -q ':80 ' && bad "port 80 is taken" || ok "port 80 free"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ sudo python3 -m http.server 80 شغال في الأول، وبعدين اتقفل قبل آخر أمر)
$ ss -ltn | grep ":80 "
LISTEN 0      5            0.0.0.0:80        0.0.0.0:*          
$ bash preflight1.sh | grep -a -e port -e passed; echo "exit=$__{PIPESTATUS[0]}"
  [31mFAIL[0m port 80 is taken
passed 8, failed 1
exit=1
$ bash preflight1.sh | grep -a -e port -e passed; echo "exit=$__{PIPESTATUS[0]}"
  [32mok[0m   port 80 free
passed 9, failed 0
exit=0
~~~

**ليه كده:** [[ss -ltn]] بيطبع البورتات اللي بتسمع، والعنوان [[0.0.0.0:80]] وبعده مسافات. [[':80 ']] بالمسافة عشان ميطابقش [[:8080]] أو [[:801]]. والسيرفر شغال سطر البورت FAIL والكود 1، ولما اتقفل بقى ok والكود 0. و [[$__{PIPESTATUS[0]}]] عشان الكود بتاع السكربت مش بتاع grep اللي بعده.

**الغلطة الشائعة:** تفحص بـ [[grep -q 80]] من غير النقطتين والمسافة: أي بورت أو رقم فيه 80 ([[8080]] أو عمود Recv-Q) هيقول «مشغول». ده من شكل ناتج ss، متجرّبش هنا.` },
            { lvl: 'تحدي', t: R`استخدمه كبوابة: [[./preflight.sh && ./deploy.sh]]، وزوّد [[--json]] بيطبع سطر واحد زي [[{"passed":5,"failed":1}]] بدل الألوان.`, done: R`لو فحص فشل، deploy مبيبدأش. و [[./preflight.sh --json | python3 -m json.tool]] بيطلّع JSON صالح، والـ exit code زي ما هو في الوضعين.`, sol: R`~~~bash preflight.sh
#!/usr/bin/env bash
set -uo pipefail
JSON=0
[[ $__{1:-} == --json ]] && JSON=1
PASS=0; FAIL=0
ok()  { (( JSON )) || echo -e "  \033[32mok\033[0m   $*"; PASS=$((PASS+1)); }
bad() { (( JSON )) || echo -e "  \033[31mFAIL\033[0m $*"; FAIL=$((FAIL+1)); }

if [ "$EUID" -eq 0 ]; then SUDO=""; else SUDO="sudo"; fi

[ "$(nproc)" -ge 2 ] && ok "$(nproc) cores" || bad "need 2+ cores"
MEM_MB=$(awk '/MemTotal/ {print int($2/1024)}' /proc/meminfo)
[ "$MEM_MB" -ge 1024 ] && ok "$MEM_MB MB RAM" || bad "only $MEM_MB MB RAM (need 1024)"
FREE_GB=$(df -BG --output=avail / | tail -1 | tr -dc '0-9')
[ "$FREE_GB" -ge 20 ] && ok "$FREE_GB GB free" || bad "only $FREE_GB GB free"
command -v docker >/dev/null && ok "docker installed" || bad "docker missing"
$SUDO ss -ltnp | grep -qE '0\.0\.0\.0:5432|\[::\]:5432' && bad "postgres open to the internet" || ok "postgres private"
ss -ltn | grep -q ':80 ' && bad "port 80 is taken" || ok "port 80 free"
test -f .env && ok ".env exists" || bad ".env missing"
for k in DOMAIN POSTGRES_PASSWORD; do
  grep -qE "^$k=.+" .env 2>/dev/null && ok "$k set" || bad "$k empty"
done

if (( JSON )); then
  printf '{"passed":%d,"failed":%d}\n' "$PASS" "$FAIL"
else
  echo "passed $PASS, failed $FAIL"
fi
[ "$FAIL" -eq 0 ]
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ آخر أمر شال .env مؤقتًا)
$ bash preflight2.sh --json | python3 -m json.tool; echo "exit=$__{PIPESTATUS[0]}"
{
    "passed": 9,
    "failed": 0
}
exit=0
$ bash preflight2.sh > /dev/null && echo "deploy would start"
deploy would start
$ mv .env .env.off; bash preflight2.sh --json; echo "exit=$?"; bash preflight2.sh > /dev/null && echo "deploy would start"; mv .env.off .env
{"passed":6,"failed":3}
exit=1
~~~

**ليه كده:**
- **[[--json]]:** نفس الفحوصات بالظبط، بس ok و bad مبيطبعوش ([[(( JSON )) ||]])، وفي الآخر سطر واحد بـ printf. و [[python3 -m json.tool]] قراه وطبعه منسّق، يعني JSON سليم.
- **آخر سطر (الفحص إن FAIL بصفر):** هو الـ exit code في الوضعين، فـ [[preflight.sh && deploy.sh]] بيبدأ deploy بس لو كله عدّى.
- من غير .env فشلت ٣ فحوصات والكود 1، و «deploy would start» مطلعتش.

**الغلطة الشائعة:** تطبع JSON بـ echo وتسيب الألوان شغالة. أي escape code في النص بيخلّي json.tool يرفضه، لأن ده مش JSON. ده من التصميم، متجرّبش هنا.` },
          ],
          flag: "script",
          mac: ["diff", "سكربت سيرفر لينكس: [[nproc]] و [[df -BG]] و [[ss]] مش موجودين على الماك (البدايل [[sysctl -n hw.ncpu]] و [[df -g]] و [[lsof -i]])."],
          deep: {
            why: "أول ديبلوي على سيرفر جديد بيقع لأسباب ملهاش علاقة بالكود: ديسك مليان، Docker مش متسطب، .env ناقصه متغير، بورت قاعدة البيانات مفتوح للنت. الأحسن تعرفهم كلهم في ثانيتين قبل ما تبدأ، مش واحد واحد وانت بتصلّح.",
            how: R`[[ok]] و [[bad]] فانكشنز صغيرين: كل واحد بيطبع سطر ملوّن ويزوّد عدّاده. [[\033[32m]] كود بيخلي الترمنال يكتب بالأخضر، و [[\033[31m]] أحمر، و [[\033[0m]] يرجّع اللون العادي. و [[-e]] مع echo عشان يفهم الـ backslash.

[[$EUID]] رقم اليوزر الحالي، و root رقمه 0. فالسكربت بيحط [[sudo]] في متغير لو مش root وفاضي لو root، ويكتب [[$SUDO]] قبل الأوامر اللي محتاجة صلاحيات. فيشتغل في الحالتين، ومش هيطلب sudo وهو root أصلًا (وده مهم في container أو سيرفر مفيهوش sudo).

كل فحص على شكل «شرط && ok || bad». وفحص البورت بيدوّر في [[ss -ltnp]] على 5432 سامع على [[0.0.0.0]] (كل الشبكات)، ولو لقاه يبقى قاعدة البيانات مكشوفة للنت.

[[grep -qE "^$k=.+"]] بيتأكد إن المتغير مش موجود بس، ده كمان ليه قيمة ([[.+]] حرف واحد على الأقل بعد [[=]]).

وآخر سطر مجرد شرط: لو FAIL صفر يرجع 0، وإلا 1. والسكربت بيطلع بالـ exit code بتاع آخر أمر، فـ make أو CI يوقفوا لو فيه فشل.`,
            when: "قبل أول ديبلوي على أي سيرفر، وبعد أي تغيير كبير (سيرفر جديد، دومين جديد). وحطه كـ target في Makefile: [[make preflight]].",
            mistakes: R`في مشروع حقيقي، سكربت الفحص كان بيقارن IP الدومين من [[getent hosts]] بـ IP السيرفر من خدمة خارجية، و [[getent]] ممكن يرجع IPv6 فالمقارنة تفشل والدومين سليم. ولو الخدمة الخارجية واقعة الـ IP بيرجع فاضي وكل الدومينات تطلع غلط، فخلّي أي فحص معتمد على النت يقول «مش عارف» مش «فشل». وكمان كان بيفحص [[sshd_config]] بس ومش بيبص على ملفات [[sshd_config.d]] اللي ممكن تغيّر الإعداد. وخلي بالك إن [[A && B || C]] مش if/else: لو B نفسه فشل، C هتتنفذ. آمن هنا بس عشان [[ok]] مبتفشلش.`
          },
          teach: R`## الفكرة

سكربت فحص: كل سطر بيسأل سؤال عن السيرفر ويطبع [[ok]] أو [[FAIL]]، وفي الآخر ملخص و exit code. اتجرب في container أوبونتو 24.04 كيوزر عادي عنده sudo، ومرة كـ root (و Docker متسطّب جوه الـ container ده، فالفحص بتاعه طلع ok).

---

## ١. [[set -uo pipefail]] من غير [[-e]]

قصد: فحص فاشل لازم ميوقفش السكربت، عايزين نشوف كل المشاكل مرة واحدة.

---

## ٢. العدّادات والفانكشنز

~~~bash
PASS=0; FAIL=0
ok()  { echo -e "  \033[32mok\033[0m   $*"; PASS=$((PASS+1)); }
bad() { echo -e "  \033[31mFAIL\033[0m $*"; FAIL=$((FAIL+1)); }
~~~

| الحتة | معناها |
|---|---|
| [[ok() { ...; }]] | تعريف فانكشن اسمها ok |
| [[echo -e]] | افهم الـ backslash ([[\033]] حرف Escape) |
| [[\033[32m]] | ابدأ أخضر، و [[31m]] أحمر |
| [[\033[0m]] | رجّع اللون العادي |
| [[$*]] | كل الكلام اللي اتبعت للفانكشن |
| [[$((PASS+1))]] | حساب: زوّد واحد |

لما بعتنا الناتج لـ [[cat -v]] (بيوري الحروف المخفية) شفنا الأكواد نفسها:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container؛ نفس الفانكشنز من غير العدّادات)
$ bash -c 'ok() { echo -e "  \033[32mok\033[0m   $*"; }; bad() { echo -e "  \033[31mFAIL\033[0m $*"; }; ok "$(nproc) cores"; bad "need 2+ cores"' | cat -v
  ^[[32mok^[[0m   16 cores
  ^[[31mFAIL^[[0m need 2+ cores
~~~

و [[^[]] هو حرف Escape، والترمنال بيفهم اللي بعده لون ومبيطبعوش.

---

## ٣. [[if [ "$EUID" -eq 0 ]; then SUDO=""; else SUDO="sudo"; fi]]

[[$EUID]] رقم اليوزر اللي بيشغّل (Effective User ID)، و root رقمه 0. اليوزر في التجربة:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container)
$ echo "EUID=$EUID"; sudo bash -c 'echo "EUID=$EUID"'
EUID=1001
EUID=0
~~~

العادي [[EUID=1001]] فـ [[SUDO="sudo"]]، وتحت sudo بقى 0. وبعدين [[$SUDO ss ...]] بيبقى [[sudo ss ...]] للعادي و [[ss ...]] لـ root.

---

## ٤. فحص الـ cores

~~~bash
[ "$(nproc)" -ge 2 ] && ok "$(nproc) cores" || bad "need 2+ cores"
~~~

[[nproc]] بيطبع عدد المعالجات ([[16]] هنا)، و [[-ge]] (greater or equal) أكبر من أو يساوي. والشكل [[شرط && ok || bad]]: لو الشرط صح نفّذ ok، لو غلط نفّذ bad.

---

## ٥. المساحة الفاضية

~~~bash
FREE_GB=$(df -BG --output=avail / | tail -1 | tr -dc '0-9')
~~~

خطوة خطوة، كل واحدة شغّلناها لوحدها:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container)
$ df -BG --output=avail /
Avail
 942G
~~~

[[-BG]] الأرقام بالجيجا، و [[--output=avail]] عمود المساحة الفاضية بس، و [[/]] الديسك اللي عليه النظام.

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container)
$ df -BG --output=avail / | tail -1
 942G
~~~

آخر سطر بس (من غير العنوان).

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container)
$ df -BG --output=avail / | tail -1 | tr -dc '0-9'; echo
942
~~~

[[-d]] امسح، و [[-c]] (complement) «أي حاجة **مش** في القايمة»، فبيفضل الأرقام بس: المسافة و [[G]] والسطر الجديد اتشالوا.

---

## ٦. Docker و البورت 5432

[[command -v docker >/dev/null]] (درس «grep -q || echo >>»): هنا طلع [[ok docker installed]]، ولو مش متسطّب الـ [[||]] بيشغّل [[bad "docker missing"]].

~~~bash
$SUDO ss -ltnp | grep -qE '0\.0\.0\.0:5432|\[::\]:5432' && bad "..." || ok "..."
~~~

[[ss]] (socket statistics) بيعرض البورتات: [[-l]] اللي سامعة بس، [[-t]] TCP، [[-n]] أرقام مش أسامي، [[-p]] البرنامج (محتاج root). و grep بيدوّر على 5432 (بورت PostgreSQL) سامع على [[0.0.0.0]] أو [[[::]]] يعني كل الشبكات. والـ [[\.]] نقطة حرفية، و [[|]] جوه [[-E]] يعني «أو». وهنا الترتيب معكوس: لو لقاه يبقى **bad**. شغّلنا سيرفر تجربة ([[python3 -m http.server 5432 --bind 0.0.0.0]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container؛ tr -s بيضم المسافات الكتير اللي ss بيحطها)
$ sudo ss -ltnp | grep 5432 | tr -s " "
LISTEN 0 5 0.0.0.0:5432 0.0.0.0:* users:(("python3",pid=205441,fd=3)) 
$ bash preflight.sh | sed "s/\x1b\[[0-9;]*m//g" | grep postgres
  FAIL postgres open to the internet
~~~

---

## ٧. [[.env]] ومتغيراته

~~~bash
for k in DOMAIN POSTGRES_PASSWORD; do
  grep -qE "^$k=.+" .env 2>/dev/null && ok "$k set" || bad "$k empty"
done
~~~

[[^DOMAIN=.+]]: السطر بيبدأ بالاسم و [[=]] وبعده حرف واحد على الأقل ([[.]] أي حرف، و [[+]] مرة أو أكتر). فـ [[DOMAIN=]] الفاضية مش هتطابق. و [[2>/dev/null]] لو مفيش [[.env]] أصلًا.

---

## ٨. الآخر

~~~bash
echo "passed $PASS, failed $FAIL"
[ "$FAIL" -eq 0 ]
~~~

آخر سطر مجرد شرط، والسكربت بيخرج بالـ exit code بتاعه:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container؛ .env كامل، و sed بيشيل أكواد الألوان عشان تتقري هنا)
$ bash preflight.sh | sed "s/\x1b\[[0-9;]*m//g"; echo "exit=$__{PIPESTATUS[0]}"
  ok   16 cores
  ok   942 GB free
  ok   docker installed
  ok   postgres private
  ok   .env exists
  ok   DOMAIN set
  ok   POSTGRES_PASSWORD set
passed 7, failed 0
exit=0
~~~

وبعد ما فضّينا [[DOMAIN=]]، وكـ root (آخر أمر) نفس النتيجة من غير sudo:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali عنده sudo، و Docker متسطّب جوه الـ container)
$ sed -i 's/^DOMAIN=.*/DOMAIN=/' .env; bash preflight.sh | sed "s/\x1b\[[0-9;]*m//g" | tail -3; echo "exit=$__{PIPESTATUS[0]}"
  FAIL DOMAIN empty
  ok   POSTGRES_PASSWORD set
passed 6, failed 1
exit=1
$ sudo bash preflight.sh | tail -1
passed 6, failed 1
~~~

---

## الخلاصة

- من غير [[-e]] عشان الفحص يكمّل، وآخر سطر [[[ "$FAIL" -eq 0 ]]] هو الحكم.
- [[$SUDO]] بيخلي السكربت يشتغل كـ root أو يوزر عادي.
- [[A && B || C]] آمن هنا بس لأن ok و bad مبيفشلوش.
- على الماك [[nproc]] و [[df -BG]] و [[ss]] مش موجودين: البدايل [[sysctl -n hw.ncpu]] و [[df -g]] و [[lsof -i]] (من الـ docs).`,
          lines: [
            "[[-u]] يقف عند متغير مش متعرّف و [[-o pipefail]] يحسب فشل أي أمر جوه pipe، بس من غير [[-e]] عن قصد: الفحص المفروض يلاقي مشاكل ويكمّل، عشان يطلعلك كل المشاكل مرة واحدة مش أول واحدة بس.",
            "عدّادين بيبدأوا من صفر: [[PASS]] لكل فحص نجح و [[FAIL]] لكل فحص فشل. و [[;]] بتخلي التعريفين في سطر واحد.",
            "فانكشن [[ok]]: [[echo -e]] بيفهم [[\\033]] كحرف ESC، فـ [[\\033[32m]] يلوّن [[ok]] بالأخضر و [[\\033[0m]] يرجّع اللون العادي، وبعده الكلام اللي اتبعت ([[$*]]). و [[PASS=$((PASS+1))]] بتزوّد عدّاد النجاح.",
            "فانكشن [[bad]]: نفس الفكرة بكلمة [[FAIL]] بالأحمر ([[31]])، وبتزوّد عدّاد الفشل. وجود الاتنين بيخلي كل فحص تحت سطر واحد قصير.",
            "[[EUID]] رقم اليوزر اللي شغّال، و root رقمه [[0]]. لو root مش محتاجين sudo فـ [[SUDO]] فاضي، وإلا [[SUDO=\"sudo\"]]، وبعدين بنحطه قبل الأوامر اللي محتاجة صلاحيات، فالسكربت يشتغل في الحالتين.",
            "[[nproc]] بيطبع عدد الـ CPU cores، و [[-ge 2]] يعني أكبر من أو يساوي ٢. لو صح [[&&]] تنادي [[ok]]، ولو غلط [[||]] تنادي [[bad]]. الشكل ده آمن هنا لأن [[ok]] دايمًا بتنجح، فـ [[bad]] مش هتتنفذ بعدها بالغلط.",
            "[[df -BG]] بيطبع المساحة بالجيجا، و [[--output=avail]] عمود المساحة الفاضية بس، و [[/]] الديسك الأساسي. الناتج سطرين ([[Avail]] وبعده رقم زي [[928G]])، فـ [[tail -1]] بياخد الأخير و [[tr -dc '0-9']] بيمسح أي حاجة مش رقم فيفضل [[928]].",
            "قارن الرقم بـ ٢٠ جيجا: كفاية للـ images والـ volumes واللوجات ولا لأ. الرسالة في الحالتين فيها الرقم الفعلي عشان تعرف عندك قد إيه.",
            "[[command -v docker]] بينجح لو أمر [[docker]] موجود في الـ PATH، و [[>/dev/null]] بيخفي مساره. فيطبع [[docker installed]] أو [[docker missing]].",
            "[[ss -ltnp]] بيطبع البورتات المفتوحة: [[-l]] اللي بتسمع، [[-t]] TCP، [[-n]] أرقام بدل أسامي، [[-p]] البرنامج (ومحتاج sudo). و [[grep -qE]] بيدوّر على 5432 (Postgres) على [[0.0.0.0]] أو [::]، يعني سامع على كل الشبكات ومكشوف للإنترنت، فده [[bad]]. و [[$SUDO]] من غير تنصيص عشان لو فاضي يختفي؛ لو اتكتب بتنصيص وهو فاضي bash كان هيحاول يشغّل أمر اسمه فاضي ويطلع [[command not found]].",
            "[[test -f .env]] بيسأل الملف موجود؟ والتطبيق مش هيقوم من غيره، فيطبع [[.env exists]] أو [[.env missing]].",
            "لف على أسامي المتغيرات اللي التطبيق مش هيشتغل من غيرها، واحد واحد في [[k]]. لو عندك متغير إجباري جديد، ضيف اسمه هنا بس.",
            "[[^$k=.+]] بيدوّر على سطر بيبدأ باسم المتغير وبعده [[=]] وحرف واحد على الأقل، فسطر [[DOMAIN=]] الفاضي ميعدّيش. والـ double quotes عشان [[$k]] يتبدّل، و [[2>/dev/null]] يخفي الـ error لو .env مش موجود أصلًا (الفحص اللي قبله هيقولك).",
            "قفلة اللوب بعد ما فحص كل المتغيرات.",
            "الملخص في الآخر، زي [[passed 6, failed 1]]، عشان تعرف بنظرة واحدة السيرفر جاهز ولا لأ.",
            "آخر أمر في السكربت، وكود خروجه هو كود خروج السكربت كله: [[0]] لو مفيش فشل و [[1]] لو فيه. كده سكربت ديبلوي أو CI يقدر يعمل [[./preflight.sh && ./deploy.sh]] ويقف لو الفحص فشل."
          ],
          sol: R`أول مرة كل سطر بـ [[ok]] أو [[FAIL]] وفي الآخر مثلًا [[passed 7, failed 0]] و [[echo $?]] = 0. بعد ما تخلي [[DOMAIN=]] فاضية: [[FAIL DOMAIN empty]] و [[passed 6, failed 1]] و [[echo $?]] = 1، لأن آخر سطر [[[ "$FAIL" -eq 0 ]]] هو اللي بيحدد exit code السكربت.

على سيرفر تجربة صغير ممكن تلاقي FAIL من غير ما تلمس حاجة (زي [[only 11 GB free]] أو [[need 2+ cores]])، وده السكربت شغال صح. ولو لسه طالع [[DOMAIN set]]، غالبًا فضلت مسافة بعد [[=]]، والنمط [[.+]] بيعتبرها قيمة. و [[echo $?]] لازم تبقى أول حاجة بعد السكربت، وإلا هتقرا exit code أمر تاني.`,
          ref: [
            { t: R`proc_meminfo(5): MemTotal`, url: "https://man7.org/linux/man-pages/man5/proc_meminfo.5.html" },
            { t: R`ss(8): -l و -t و -n و -H`, url: "https://man7.org/linux/man-pages/man8/ss.8.html" },
            { t: R`df(1): --output و -B`, url: "https://man7.org/linux/man-pages/man1/df.1.html" },
          ],
          pre: [
            "bash/ss / lsof",
            "bash/df / du",
            "bash/function",
          ],
        },
        {
          cmd: "backup.sh",
          title: "باك أب بيمسح القديم لوحده",
          desc: R`سكربت باك أب كامل تحطه في cron يشتغل كل يوم: بياخد فولدر، ويضغطه في ملف اسمه فيه التاريخ والساعة، ويمسح أي باك أب أقدم من ٧ أيام عشان الديسك ميتملاش.

[[$__{1:?Usage...}]] بيوقف السكربت برسالة لو مدتهوش فولدر. و [[basename]] بيجيب اسم الفولدر من غير مساره، و [[dirname]] المسار اللي فوقه. و [[tar -czf]] يضغط، و [[-C]] بيدخل الفولدر الأب الأول فالأرشيف ميبقاش جواه المسار الكامل. و [[find ... -mtime +7 -delete]] بيمسح اللي عدّى عليه أكتر من ٧ أيام.

باك أب على نفس السيرفر بس مش كفاية: انقل نسخة بره (درس [[openssl enc]] بيشفّرها قبل ما تطلع). وجرّب ترجّع باك أب كل فترة. وإزاي تجدوله في درس [[cron للسكربت]].`,
          example: R`#!/usr/bin/env bash
set -euo pipefail

SRC="$__{1:?Usage: backup.sh <folder>}"
DEST="$HOME/backups"
KEEP_DAYS=7

mkdir -p "$DEST"
NAME="$(basename "$SRC")-$(date +%F_%H-%M).tar.gz"
tar -czf "$DEST/$NAME" -C "$(dirname "$SRC")" "$(basename "$SRC")"
find "$DEST" -name "*.tar.gz" -mtime +"$KEEP_DAYS" -delete
echo "Saved $DEST/$NAME"`,
          try: "شغّله على ~/lab/app، وبعدين شغّل shellcheck عليه.",
          practice: [
            { lvl: 'سريع', t: R`بعد ما تعمل باك أب، [[tar -tzf ~/backups/app-*.tar.gz | head]].`, done: R`المسارات بتبدأ بـ [[app/]] مش [[/home/...]]، بسبب [[-C "$(dirname "$SRC")"]]: لما تفك الأرشيف في أي مكان بيعمل فولدر app بس.`, sol: R`~~~bash
bash backup.sh ~/lab/app
tar -tzf ~/backups/app-*.tar.gz | head
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، backup.sh سكربت الدرس، app فيه src/index.js و README.md)
$ bash backup.sh ~/lab/app
Saved /home/ali/backups/app-2026-12-23_23-10.tar.gz
$ tar -tzf ~/backups/app-*.tar.gz | head
app/
app/src/
app/src/index.js
app/README.md
~~~

**ليه كده:** [[-C "$(dirname "$SRC")"]] بيخلّي tar يدخل [[~/lab]] الأول، وبعدين يضيف [[app]] بالاسم النسبي. فكل المسارات جوه الأرشيف بتبدأ بـ [[app/]]، ولما تفكه في أي مكان بيعمل فولدر app بس.

**الغلطة الشائعة:** [[tar -czf out.tgz ~/lab/app]] من غير [[-C]]: tar بيشيل [[/]] اللي في الأول وبيقول [[Removing leading '/']]، والأرشيف جواه [[home/ali/lab/app/...]]، فلما تفكه بيعمل الشجرة دي كلها (حسب man tar، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`ضيف [[--exclude=node_modules --exclude=.git]] للـ tar، وجرّبه على مشروع فيه الاتنين.`, done: R`[[tar -tzf ... | grep -c node_modules]] بيطبع [[0]]، والأرشيف في [[ls -lh ~/backups]] أصغر بكتير من اللي قبله.`, sol: R`~~~bash backup.sh (سطر tar)
tar -czf "$DEST/$NAME" --exclude=node_modules --exclude=.git -C "$(dirname "$SRC")" "$(basename "$SRC")"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ app فيه node_modules بـ 3 ميجا و .git بنص ميجا بيانات عشوائية؛ before.tgz = نفس الباك أب من غير exclude)
$ bash backup.sh ~/lab/app > /dev/null; mv ~/backups/app-*.tar.gz ~/backups/before.tgz; bash backup-ex.sh ~/lab/app
Saved /home/ali/backups/app-2026-12-23_23-10.tar.gz
$ ls -lh ~/backups | tail -n +2; tar -tzf ~/backups/app-*.tar.gz | grep -c node_modules
-rw-r--r-- 1 ali ali  220 Dec 23 23:10 app-2026-12-23_23-10.tar.gz
-rw-r--r-- 1 ali ali 3.4M Dec 23 23:10 before.tgz
0
~~~

**ليه كده:** [[--exclude=PATTERN]] بيشيل أي ملف أو فولدر اسمه بيطابق، في أي عمق. الأرشيف نزل من 3.4M لـ 220 بايت، و [[grep -c node_modules]] صفر. والحاجتين دول بيترجعوا: node_modules بـ [[npm install]] و .git من الريبو.

**الغلطة الشائعة:** تحط [[--exclude]] بعد اسم الفولدر في آخر الأمر. GNU tar بيطبّق الـ exclude على الأسامي اللي بعده بس، فاللي قبله ممكن يدخل كامل (حسب دوكيومنتيشن GNU tar، متجرّبش هنا). خلّيها قبل [[-C]] زي هنا.` },
            { lvl: 'تحدي', t: R`اتأكد إن الباك أب سليم قبل ما تمسح القديم: بعد tar شغّل [[gzip -t]] على الأرشيف، ولو فشل امسحه واخرج 1. وبدل [[-mtime]] سيب آخر ٥ نسخ بالعدد ([[ls -1t ... | tail -n +6]]).`, done: R`أرشيف بوّظته بـ [[truncate -s 100]] بيخلّي [[gzip -t]] يقول [[unexpected end of file]] و exit 1، والسكربت مبيمسحش القديم. وبعد ١٠ باك أبات [[ls ~/backups | wc -l]] بيطبع [[5]] والأحدث هم اللي فاضلين.`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
set -euo pipefail

SRC="$__{1:?Usage: backup.sh <folder>}"
DEST="$HOME/backups"
KEEP=5

mkdir -p "$DEST"
NAME="$(basename "$SRC")-$(date +%F_%H-%M-%S).tar.gz"
tar -czf "$DEST/$NAME" --exclude=node_modules --exclude=.git -C "$(dirname "$SRC")" "$(basename "$SRC")"
[[ -n $__{BREAK:-} ]] && truncate -s 100 "$DEST/$NAME"      # test hook: break the archive on purpose

if ! gzip -t "$DEST/$NAME"; then
  rm -f "$DEST/$NAME"
  echo "archive is broken, deleted it, old backups untouched" >&2
  exit 1
fi
ls -1t "$DEST"/*.tar.gz | tail -n +$((KEEP + 1)) | xargs -r rm -f --
echo "Saved $DEST/$NAME"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ BREAK=1 بيبوّظ الأرشيف بـ truncate عشان التجربة)
$ for i in $(seq 10); do bash backup2.sh ~/lab/app > /dev/null; sleep 1; done; ls ~/backups | wc -l; ls ~/backups
5
app-2026-12-23_23-10-17.tar.gz
app-2026-12-23_23-10-18.tar.gz
app-2026-12-23_23-10-19.tar.gz
app-2026-12-23_23-10-20.tar.gz
app-2026-12-23_23-10-21.tar.gz
$ ls ~/backups > before.txt; BREAK=1 bash backup2.sh ~/lab/app; echo "exit=$?"; ls ~/backups | diff before.txt - && echo "old backups untouched"

gzip: /home/ali/backups/app-2026-12-23_23-10-23.tar.gz: unexpected end of file
archive is broken, deleted it, old backups untouched
exit=1
old backups untouched
$ cp "$(ls -1t ~/backups/*.tar.gz | head -1)" copy.tgz; truncate -s 100 copy.tgz; gzip -t copy.tgz; echo "exit=$?"

gzip: copy.tgz: unexpected end of file
exit=1
~~~

**ليه كده:**
- **الاسم بالثواني:** ١٠ تشغيلات بفرق ثانية = ١٠ أسامي مختلفة، والمسح بالعدد خلّى آخر ٥.
- **[[gzip -t]]:** بيقرا الأرشيف كله ويتأكد إن الضغط سليم من غير ما يفك حاجة. الأرشيف المقصوص قال [[unexpected end of file]]، فالسكربت مسحه وخرج 1 قبل سطر المسح، و diff بيبين إن الخمسة القدام هم هم.
- **[[ls -1t ... | tail -n +6 | xargs -r rm -f --]]:** الأحدث الأول، و [[tail -n +6]] من السادس لآخر، و [[-r]] عشان xargs ميشغّلش rm لو مفيش حاجة.

**الغلطة الشائعة:** تسيب الاسم بالدقيقة زي الدرس: كذا تشغيلة في نفس الدقيقة بيكتبوا فوق نفس الملف، فالعدد مبيوصلش ٥ أصلًا. (من شكل الاسم؛ التجربة هنا بالثواني بس.)` },
          ],
          flag: "script",
          deep: {
            why: "باك أب يدوي بيتنسي. سكربت باك أب يتشغّل كل يوم من cron، ويمسح القديم لوحده، فالديسك ميتملاش.",
            how: R`امشي عليه سطر سطر:

الدولار وأقواس معقوفة جواها [[1:?Usage...]] في أول سطر: لو مفيش argument، السكربت يقف ويطبع الرسالة. أمان، عشان ميعملش باك أب لحاجة فاضية.

[[KEEP_DAYS=7]] إعداد في أول السكربت، تغيّره من مكان واحد.

[[mkdir -p]] يعمل فولدر الباك أب لو مش موجود، ومش هيطلع error لو موجود.

الاسم فيه [[basename]] (اسم الفولدر من غير المسار) والتاريخ والوقت، فكل باك أب ليه اسم لوحده ومفيش حاجة تكتب فوق حاجة.

[[tar -C]]: من غيرها، الأرشيف هيبقى جواه المسار الكامل ([[var/www/myapp/...]]). مع [[-C]] بتدخل الفولدر الأب الأول، فالأرشيف يبقى جواه [[myapp/...]] بس، وده أنضف لما تفك.

و [[find ... -mtime +7 -delete]] بيمسح الباك أب اللي عدى عليه أكتر من ٧ أيام. فدايمًا عندك آخر أسبوع بس.`,
            when: "حطه في cron يشتغل كل يوم الساعة ٣ الفجر (في VPS المستوى ٣). وجرّبه بإيدك الأول.",
            mistakes: "باك أب على نفس السيرفر بس: لو السيرفر وقع، الباك أب وقع معاه. انقل نسخة بره كل فترة (بـ rsync أو scp). وباك أب عمرك ما جرّبت ترجّعه: جرّب تفك واحد وتتأكد إنه سليم."
          },
          teach: R`## الفكرة

[[backup.sh ~/lab/app]]: يضغط الفولدر في ملف اسمه فيه التاريخ والساعة جوه [[~/backups]]، ويمسح أي باك أب أقدم من ٧ أيام. اتجرب في container أوبونتو 24.04 كيوزر عادي، على فولدر [[~/lab/app]] فيه [[README.md]] و [[src/index.js]].

---

## ١. [[SRC="$__{1:?Usage: backup.sh <folder>}"]]

[[$1]] أول argument. و [[$__{1:?رسالة}]] معناها: لو [[$1]] فاضي أو مش موجود، اطبع الرسالة واقف السكربت. من غير argument:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh)
$ bash ~/bin/backup.sh; echo "exit=$?"
/home/bob/bin/backup.sh: line 4: 1: Usage: backup.sh <folder>
exit=1
~~~

---

## ٢. الإعدادات

[[DEST="$HOME/backups"]] مكان الحفظ، و [[KEEP_DAYS=7]] عدد الأيام، في أول السكربت عشان تغيّرهم من مكان واحد. و [[mkdir -p "$DEST"]] يعمل الفولدر لو مش موجود.

---

## ٣. [[NAME="$(basename "$SRC")-$(date +%F_%H-%M).tar.gz"]]

حتتين بيتنفذوا ويتلزقوا:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh)
$ basename /home/bob/lab/app; basename ~/lab/app/; date +%F_%H-%M
app
app
2026-12-24_03-38
~~~

[[basename]] آخر حتة في المسار (حتى لو فيه [[/]] في الآخر). و [[%H]] الساعة و [[%M]] الدقيقة. فالاسم: [[app-2026-12-24_03-38.tar.gz]].

---

## ٤. [[tar -czf "$DEST/$NAME" -C "$(dirname "$SRC")" "$(basename "$SRC")"]]

| الحتة | معناها |
|---|---|
| [[-c]] | create: اعمل أرشيف جديد |
| [[-z]] | اضغطه بـ gzip (عشان كده [[.gz]]) |
| [[-f ملف]] | file: اسم الأرشيف |
| [[-C /home/bob/lab]] | ادخل الفولدر ده الأول |
| [[app]] | وضيف ده من جواه |

و [[dirname /home/bob/lab/app]] = [[/home/bob/lab]]. الفرق بـ [[tar -tzf]] ([[-t]] اعرض اللي جوه):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh؛ مع -C)
$ tar -czf c.tgz -C ~/lab app; tar -tzf c.tgz
app/
app/src/
app/src/index.js
app/README.md
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh؛ من غير -C)
$ tar -czf x.tgz ~/lab/app; tar -tzf x.tgz
tar: Removing leading $__bt/' from member names
home/bob/lab/app/
home/bob/lab/app/src/
home/bob/lab/app/src/index.js
home/bob/lab/app/README.md
~~~

من غير [[-C]] لما تفك هيتعمل [[home/bob/lab/app]] كله.

---

## ٥. [[find "$DEST" -name "*.tar.gz" -mtime +"$KEEP_DAYS" -delete]]

[[find]] بيدوّر في [[$DEST]] على الملفات اللي اسمها بينتهي [[.tar.gz]]، و [[-mtime +7]] آخر تعديل من **أكتر** من ٧ أيام كاملة، و [[-delete]] امسح. جرّبنا بملفات بتواريخ مزيفة ([[touch -d "8 days ago"]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh؛ التواريخ متزيّفة بـ touch -d)
$ ls ~/backups; find ~/backups -name "*.tar.gz" -mtime +7 -print
old-1.tar.gz
seven.tar.gz
three.tar.gz
/home/bob/backups/old-1.tar.gz
~~~

[[seven.tar.gz]] (٧ أيام بالظبط) و [[three.tar.gz]] متمسكوش. وبعد ما شغّلنا السكربت، [[ls ~/backups]] مبقاش فيه [[old-1.tar.gz]].

---

## ٦. التشغيل و shellcheck

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh)
$ bash ~/bin/backup.sh ~/lab/app; echo "exit=$?"; ls ~/backups
Saved /home/bob/backups/app-2026-12-24_03-38.tar.gz
exit=0
app-2026-12-24_03-38.tar.gz
seven.tar.gz
three.tar.gz
~~~

[[shellcheck]] أداة بتقرا السكربت وتدوّر على غلطات ([[sudo apt install shellcheck]]). على السكربت ده مطبعتش حاجة و exit 0. وعلى سكربت فيه [[tar -czf out.tgz $SRC]] من غير علامات تنصيص:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU tar، يوزر bob، والسكربت في ~/bin/backup.sh، و ShellCheck 0.9.0)
$ shellcheck ~/bin/backup.sh; echo "exit=$?"
exit=0
$ cat /tmp/bad.sh; shellcheck /tmp/bad.sh; echo "exit=$?"
#!/usr/bin/env bash
SRC=$1
tar -czf out.tgz $SRC

In /tmp/bad.sh line 3:
tar -czf out.tgz $SRC
                 ^--^ SC2086 (info): Double quote to prevent globbing and word splitting.

Did you mean: 
tar -czf out.tgz "$SRC"

For more information:
  https://www.shellcheck.net/wiki/SC2086 -- Double quote to prevent globbing ...
exit=1
~~~

---

## الخلاصة

| السطر | بيعمل إيه |
|---|---|
| [[$__{1:?...}]] | الفولدر إجباري |
| [[mkdir -p]] | فولدر الحفظ |
| [[basename]] + [[date]] | اسم فريد لكل دقيقة |
| [[tar -czf ... -C]] | أرشيف مضغوط من غير المسار الكامل |
| [[find -mtime +7 -delete]] | يمسح الأقدم من أسبوع |

على الماك tar و find و basename موجودين بنفس الـ flags دي.`,
          lines: [
            "[[-e]] يوقف السكربت لو [[tar]] أو أي خطوة فشلت، بدل ما يكمّل يمسح القديم ويقولك [[Saved]]، و [[-u]] يقف عند متغير مش متعرّف، و [[-o pipefail]] يحسب فشل أي أمر جوه pipe.",
            "أول argument هو الفولدر اللي هيتعمله باك أب. ولو مفيش، [[:?]] بتوقف السكربت بكود [[1]] وتطبع الرسالة اللي بعدها (طريقة الاستخدام) على stderr.",
            "الفولدر اللي الأرشيفات هتتحفظ فيه: [[backups]] جوه الـ home بتاعك. استخدمنا [[$HOME]] بدل [[~]] لأن [[~]] مبتتفكش جوه علامات التنصيص.",
            "الأرشيفات اللي عدّى عليها أكتر من الرقم ده أيام هتتمسح. متغير فوق عشان لو عايز تغيّره تلاقيه بسهولة بدل ما تدوّر عليه جوه أمر find.",
            "اعمل فولدر الحفظ لو مش موجود. [[-p]] مبيشتكيش لو موجود، فالسكربت يشتغل أول مرة وكل مرة بعدها.",
            "[[basename]] بيطلع اسم الفولدر من غير مساره، و [[date +%F_%H-%M]] بيطبع زي [[2026-10-29_14-30]]، فالاسم يبقى زي [[myapp-2026-10-29_14-30.tar.gz]] ومش هيتكرر لو عملت كذا باك أب في نفس اليوم. والوقت بشرطة مش [[:]] لأن tar بيفهم [[:]] في اسم الأرشيف كاسم جهاز تاني.",
            "[[-c]] اعمل أرشيف، [[-z]] اضغطه بـ gzip، [[-f]] اسم ملف الأرشيف. و [[-C]] بتدخل الفولدر الأب الأول وبعدين بتضيف اسم الفولدر بس، فالأرشيف جواه [[myapp/...]] مش المسار الكامل من الـ root.",
            "دوّر في فولدر الباك أب على ملفات [[*.tar.gz]] (بتنصيص عشان الشيل ميفكش النجمة)، و [[-mtime +7]] يعني اتعدّلت من أكتر من ٧ أيام كاملة (find بيقرّب الأيام لتحت، فعمليًا ٨ أيام فأكتر)، و [[-delete]] يمسحهم. كده الفولدر ميتملاش للأبد.",
            "اطبع مسار الأرشيف الجديد. السطر ده بيتنفذ بس لو كل اللي فوق نجح، بسبب [[set -e]]."
          ],
          sol: R`بيطبع [[Saved /home/ali/backups/app-2026-09-30_14-05.tar.gz]]، و [[tar -tzf]] على الملف ده بيوريك [[app/]] و [[app/src/...]] من غير المسار الكامل (ده شغل [[-C]]). و [[shellcheck backup.sh]] مش بيطبع حاجة والـ exit code 0، لأن كل متغير متحط بين علامات تنصيص.

جرّب من غير argument: [[line 4: 1: Usage: backup.sh <folder>]] و exit 1، ودي رسالة [[:?]]. ولو شغّلته مرتين في نفس الدقيقة، التانية هتكتب فوق الأولى لأن الاسم بالدقيقة. ولو shellcheck اشتكى بـ SC2086، يبقى نسيت علامات تنصيص في مكان ما.`,
          ref: [
            { t: R`tar(1): -C و --exclude و -t`, url: "https://man7.org/linux/man-pages/man1/tar.1.html" },
            { t: R`gzip(1): -t`, url: "https://manpages.ubuntu.com/manpages/noble/man1/gzip.1.html" },
            { t: R`xargs(1): -r`, url: "https://man7.org/linux/man-pages/man1/xargs.1.html" },
          ],
          pre: [
            "bash/tar",
            "bash/find",
            "bash/set -euo pipefail",
          ],
        },
        {
          cmd: "deploy.sh",
          title: "سكربت ديبلوي كامل",
          desc: "بيجمع كل اللي فات: argument بقيمة افتراضية، و log بيكتب في ملف وعلى الشاشة بـ tee، و trap بيسجّل لو فشل، و health check في الآخر. [[--ff-only]] يمنع git يعمل merge غريب على السيرفر.",
          example: R`#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/myapp"
BRANCH="$__{1:-main}"
LOG="$HOME/deploy.log"

log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }
trap 'log "Deploy FAILED at line $LINENO"' ERR

log "Deploying $BRANCH"
cd "$APP_DIR"
git fetch origin
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"
docker compose up -d --build
docker image prune -f > /dev/null

sleep 5
if curl -fsS http://127.0.0.1:3000/health > /dev/null; then
  log "Deploy OK"
else
  log "Health check failed"
  exit 1
fi`,
          try: "اعمل endpoint اسمه /health في تطبيقك، وجرّب السكربت على سيرفر التجربة.",
          practice: [
            { lvl: 'سريع', t: R`ضيف وضع تجربة: [[run() { if [ -n "$__{DRY:-}" ]; then log "would run: $*"; else "$@"; fi; }]]، وحط [[run]] قبل أوامر git و docker.`, done: R`[[DRY=1 ./deploy.sh]] بيطبع سطر would run لكل أمر، و [[git log -1]] في فولدر التطبيق قبل وبعد زي ما هو.`, sol: R`~~~bash deploy.sh (الإضافة)
run() { if [ -n "$__{DRY:-}" ]; then log "would run: $*"; else "$@"; fi; }
run git fetch origin
run git checkout "$BRANCH"
run git pull --ff-only origin "$BRANCH"
run docker compose up -d --build
run docker image prune -f
if [ -n "$__{DRY:-}" ]; then log "dry run, nothing changed"; exit 0; fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ /var/www/myapp نسخة git من ريبو bare محلي)
$ git -C /var/www/myapp log -1 --format=%h; DRY=1 bash deploy-dry.sh; git -C /var/www/myapp log -1 --format=%h
6c1b9b3
[2026-12-23 23:10:31] Deploying main (dry run)
[2026-12-23 23:10:31] would run: git fetch origin
[2026-12-23 23:10:31] would run: git checkout main
[2026-12-23 23:10:31] would run: git pull --ff-only origin main
[2026-12-23 23:10:31] would run: docker compose up -d --build
[2026-12-23 23:10:31] would run: docker image prune -f
[2026-12-23 23:10:31] dry run, nothing changed
6c1b9b3
~~~

**ليه كده:** [[run]] بتاخد الأمر كـ arguments. في DRY بتطبعه بـ [[$*]]، ومن غيره بتنفّذه بـ [[$@]] (كل argument زي ما هو). و [[git log -1]] نفس الـ commit قبل وبعد. وزوّدنا خروج قبل الـ health check، لأن مفيش حاجة اتنشرت عشان تتفحص.

**الغلطة الشائعة:** [[run "git fetch origin"]] (الأمر كله نص واحد). [[$@]] هيدوّر على برنامج اسمه [[git fetch origin]] بالمسافات، ويقول command not found. ده من قواعد [[$@]]، متجرّبش هنا.` },
            { lvl: 'تطبيق', t: R`جرّب طريق الفشل على نسخة تجربة: [[./deploy.sh nosuch]] (branch مش موجود).`, done: R`git بيقول [[pathspec 'nosuch' did not match]]، و [[tail -n 2 ~/deploy.log]] فيه [[Deploying nosuch]] وبعده [[Deploy FAILED at line N]]، و [[echo $?]] بيطبع [[1]]، و docker ماتلمسش.`, sol: R`~~~bash
bash deploy.sh nosuch; echo "exit=$?"
tail -n 2 ~/deploy.log
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، deploy.sh سكربت الدرس، deploy.log فاضي في الأول)
$ bash deploy.sh nosuch; echo "exit=$?"
[2026-12-23 23:10:31] Deploying nosuch
error: pathspec 'nosuch' did not match any file(s) known to git
[2026-12-23 23:10:31] Deploy FAILED at line 14
exit=1
$ tail -n 2 ~/deploy.log; ls /tmp/app.pid 2>&1
[2026-12-23 23:10:31] Deploying nosuch
[2026-12-23 23:10:31] Deploy FAILED at line 14
ls: cannot access '/tmp/app.pid': No such file or directory
$ grep -n "git checkout" deploy.sh
14:git checkout "$BRANCH"
~~~

**ليه كده:** [[git checkout nosuch]] فشل، فالـ ERR trap كتب السطر في اللوج برقم السطر (14، زي grep -n)، و set -e قفل السكربت بـ 1. و [[/tmp/app.pid]] مش موجود، يعني docker (البديل في المعمل) متنداش خالص.

**الغلطة الشائعة:** git fetch اتعمل قبل ما نعرف إن الـ branch مش موجود. هنا مش مشكلة، بس لو فيه خطوات قبل checkout بتغيّر حاجة (زي إيقاف الخدمة) هتبقى اتعملت على الفاضي. عشان كده التمرين الجاي بيفحص بـ ls-remote الأول.` },
            { lvl: 'تحدي', t: R`بدل [[sleep 5]] مرة واحدة، الـ health check بيحاول لحد ١٠ مرات كل ثانيتين ويكتب رقم المحاولة. وقبل أي حاجة اتأكد إن الـ branch موجود على الـ remote بـ [[git ls-remote --exit-code --heads origin "$BRANCH"]].`, done: R`branch مش موجود بيخرج قبل ما يلمس الفولدر (ls-remote بيرجع [[2]] لما ميلاقيش). وتطبيق بيقوم بعد ٦ ثواني بيعدّي في محاولة من الأوايل بدل ما النشر يفشل.`, sol: R`~~~bash deploy.sh
#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/myapp"
BRANCH="$__{1:-main}"
LOG="$HOME/deploy.log"

log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }
trap 'log "Deploy FAILED at line $LINENO"' ERR

log "Deploying $BRANCH"
cd "$APP_DIR"
if ! git ls-remote --exit-code --heads origin "$BRANCH" > /dev/null; then
  log "no branch '$BRANCH' on origin, nothing touched"
  exit 2
fi
git fetch origin
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"
docker compose up -d --build
docker image prune -f > /dev/null

for try in $(seq 10); do
  if curl -fsS http://127.0.0.1:3000/health > /dev/null 2>&1; then
    log "Deploy OK (health passed on try $try)"
    exit 0
  fi
  log "health try $try/10 failed, waiting 2s"
  sleep 2
done
log "Health check failed after 10 tries"
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ docker هنا سكربت بديل بيشغّل python http.server على 3000 بعد APP_DELAY ثانية، و /health ملف في الريبو)
$ bash deploy2.sh nosuch; echo "exit=$?"; git -C /var/www/myapp log -1 --format=%h
[2026-12-23 23:10:36] Deploying nosuch
[2026-12-23 23:10:36] no branch 'nosuch' on origin, nothing touched
exit=2
6c1b9b3
$ APP_DELAY=6 bash deploy2.sh main; echo "exit=$?"
[2026-12-23 23:10:36] Deploying main
Already on 'main'
Your branch is up to date with 'origin/main'.
From /home/ali/remote/myapp
 * branch            main       -> FETCH_HEAD
Already up to date.
app restarted (lab stand-in)
[2026-12-23 23:10:36] health try 1/10 failed, waiting 2s
[2026-12-23 23:10:38] health try 2/10 failed, waiting 2s
[2026-12-23 23:10:40] health try 3/10 failed, waiting 2s
[2026-12-23 23:10:42] health try 4/10 failed, waiting 2s
[2026-12-23 23:10:44] Deploy OK (health passed on try 5)
exit=0
$ curl -s 127.0.0.1:3000/
<h1>shop v1</h1>
~~~

**ليه كده:**
- **[[git ls-remote --exit-code --heads origin "$BRANCH"]]:** بيسأل الـ remote من غير ما يغيّر حاجة محلي، وبيرجّع 2 لو ملقاش. جوه [[if !]] عشان set -e والـ ERR trap ميشتغلوش، فطلعت رسالة واضحة والكود 2 والـ commit زي ما هو.
- **لوب الـ health:** التطبيق قام بعد 6 ثواني، فأول ٤ محاولات فشلت (كل واحدة بعدها ثانيتين) والخامسة نجحت. مع [[sleep 5]] مرة واحدة كان النشر هيفشل على تطبيق سليم.
- **[[> /dev/null 2>&1]] على curl جوه اللوب:** عشان المحاولات الفاشلة متملاش الشاشة برسايل الاتصال، ورقم المحاولة في اللوج كفاية.

**الغلطة الشائعة:** لوب health من غير حد أقصى ([[until curl ...; do sleep 2; done]]). لو التطبيق مش هيقوم خالص النشر بيفضل معلّق للأبد ومحدش بيعرف. الحد (١٠) بيحوّله لفشل واضح بيتكتب في اللوج.` },
          ],
          flag: "script",
          mac: ["both", "معمول للسيرفر، بس هيشتغل على الماك عادي لو عندك نفس الفولدر و Docker."],
          deep: {
            why: "كل deploy بإيدك يعني نفس الـ ٦ أوامر، وأي خطوة تنساها أو تغلط فيها الموقع يقع. السكربت بيعملهم بنفس الترتيب كل مرة، ويسجّل، ويتأكد إن الموقع شغال في الآخر.",
            how: R`ده بيجمع كل حاجة اتعلمتها:

[[set -euo pipefail]]: أي خطوة تفشل، السكربت يقف فورًا، مش هيكمّل ببيانات بايظة.

[[BRANCH]] بقيمة افتراضية [[main]]، فتقدر تعمل deploy لـ branch تانية للتجربة.

فانكشن [[log]] بتطبع السطر على الشاشة، وكمان بتضيفه في ملف [[deploy.log]] بـ [[tee -a]]. فبعد أسبوع تقدر تعرف كل deploy حصل إمتى ونجح ولا لأ.

[[trap ... ERR]] لو أي أمر فشل، يسجّل في اللوج إنه فشل وفي أنهي سطر.

[[git pull --ff-only]] بيسحب التحديثات بس لو ممكن «fast-forward»، يعني من غير merge. لو حد عدّل حاجة على السيرفر نفسه بالغلط، مش هيعمل merge غريب، هيفشل ويقولك.

[[docker image prune -f]] بيمسح الصور القديمة عشان الديسك ميتملاش.

وفي الآخر health check: [[sleep 5]] يستنى التطبيق يقوم، و [[curl -fsS]] بيطلب [[/health]]، و [[-f]] بتخلي curl يفشل لو الرد 4xx أو 5xx. فالسكربت ميقولش «Deploy OK» غير لو الموقع رد فعلًا.`,
            when: "كل deploy. ولما تتعود عليه، تقدر تشغّله أوتوماتيك من GitHub Actions مع كل push.",
            mistakes: "إنك تشغّله أول مرة على الإنتاج. جرّبه على سيرفر التجربة. ومن غير endpoint [[/health]] في تطبيقك، الـ health check هيفشل دايمًا."
          },
          teach: R`## الفكرة

نفس خطوات الديبلوي اللي بتعملها بإيدك (اسحب الكود، ابني، شغّل، اتأكد إنه شغال)، في سكربت بيسجّل كل حاجة ويقف عند أول غلطة. جرّبناه في container أوبونتو 24.04: repo تجربة على [[/var/www/myapp]] بيسحب من repo تاني، و [[docker]] برنامج وهمي بيطبع الأمر بس (Docker مش جوه الـ container)، وسيرفر Python صغير بيرد على [[/health]].

---

## ١. الإعدادات

~~~bash
APP_DIR="/var/www/myapp"
BRANCH="$__{1:-main}"
LOG="$HOME/deploy.log"
~~~

[[$__{1:-main}]]: أول argument، ولو مفيش خد [[main]]. (الفرق عن [[:?]]: هنا قيمة افتراضية، مش وقف.)

---

## ٢. [[log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }]]

فانكشن بتطبع الرسالة وقبلها الوقت: [[%F]] التاريخ و [[%T]] الساعة كاملة. و [[tee -a]] بيطبعها على الشاشة **و** يضيفها في آخر [[deploy.log]]. فـ [[log "Deploying main"]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000)
$ LOG=/tmp/demo.log; log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }; log "Deploying main"
[2026-12-24 03:39:11] Deploying main
~~~

---

## ٣. [[trap 'log "Deploy FAILED at line $LINENO"' ERR]]

لو أي أمر فشل، سجّل في اللوج ورقم السطر (درس trap). و [[set -e]] بعدها يوقف السكربت.

---

## ٤. git: ٣ أوامر

~~~bash
cd "$APP_DIR"
git fetch origin
git checkout "$BRANCH"
git pull --ff-only origin "$BRANCH"
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git fetch origin]] | ينزّل الجديد من الـ remote من غير ما يغيّر ملفاتك |
| [[git checkout "$BRANCH"]] | روح للـ branch المطلوبة |
| [[git pull --ff-only]] | طبّق الجديد، بس لو ينفع «fast-forward» |

**fast-forward** يعني الكود اللي على السيرفر هو نفسه اللي على GitHub بس متأخر، فـ git بيقدّمه لقدام من غير merge. في أول تجربة:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000؛ /var/www/myapp متأخر commit واحد عن الـ origin)
$ command -v docker; bash deploy.sh; echo "exit=$?"
/home/ali/lab/d8/fakebin/docker
[2026-12-24 03:39:11] Deploying main
From /home/ali/lab/d8/origin
   c206aca..8166d2c  main       -> origin/main
Already on 'main'
Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.
  (use "git pull" to update your local branch)
From /home/ali/lab/d8/origin
 * branch            main       -> FETCH_HEAD
Updating c206aca..8166d2c
Fast-forward
 app.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
[fake docker] compose up -d --build
[2026-12-24 03:39:16] Deploy OK
exit=0
~~~

ولو حد عمل commit على السيرفر نفسه، الاتنين «diverged»، و [[--ff-only]] بيرفض بدل ما يعمل merge:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000؛ commit على السيرفر و commit تاني على الـ origin)
$ git -C /var/www/myapp log --oneline -1; bash deploy.sh; echo "exit=$?"
5d39a9f hotfix on server
[2026-12-24 03:39:28] Deploying main
From /home/ali/lab/d8/origin
   8166d2c..ec610b8  main       -> origin/main
Already on 'main'
Your branch and 'origin/main' have diverged,
and have 1 and 1 different commits each, respectively.
  (use "git pull" if you want to integrate the remote branch with yours)
From /home/ali/lab/d8/origin
 * branch            main       -> FETCH_HEAD
hint: Diverging branches can't be fast-forwarded, you need to either:
hint: 
hint: 	git merge --no-ff
hint: 
hint: or:
hint: 
hint: 	git rebase
hint: 
hint: Disable this message with "git config advice.diverging false"
fatal: Not possible to fast-forward, aborting.
[2026-12-24 03:39:28] Deploy FAILED at line 15
exit=128
~~~

ولـ branch مش موجودة ([[./deploy.sh nope]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000)
$ bash deploy.sh nope; echo "exit=$?"
[2026-12-24 03:39:27] Deploying nope
error: pathspec 'nope' did not match any file(s) known to git
[2026-12-24 03:39:27] Deploy FAILED at line 14
exit=1
~~~

---

## ٥. Docker

~~~bash
docker compose up -d --build
docker image prune -f > /dev/null
~~~

[[up]] شغّل الـ services اللي في [[compose.yaml]]، و [[-d]] (detached) في الخلفية، و [[--build]] ابني الـ images من الكود الجديد الأول. و [[docker image prune -f]] يمسح الـ images اللي ملهاش اسم ولا حد بيستخدمها (القديمة بعد البناء)، و [[-f]] من غير سؤال تأكيد. (ده من الـ docs، والتجربة كانت بـ docker وهمي.)

---

## ٦. الـ health check

~~~bash
sleep 5
if curl -fsS http://127.0.0.1:3000/health > /dev/null; then
  log "Deploy OK"
else
  log "Health check failed"
  exit 1
fi
~~~

[[sleep 5]] استنى ٥ ثواني التطبيق يقوم. و [[curl -fsS]]: [[-f]] يفشل لو 4xx/5xx، و [[-s]] ساكت، و [[-S]] بس اطبع الأخطاء. وجوه [[if]] فشل curl مش بيشغّل الـ ERR trap ولا [[set -e]]، فالسكربت هو اللي بيقرر.

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000)
$ curl -fsS http://127.0.0.1:3000/health; curl -fsS http://127.0.0.1:3000/nope; echo "exit=$?"
{"status":"ok"}
curl: (22) The requested URL returned error: 404
exit=22
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000؛ وقّفنا السيرفر)
$ bash deploy.sh; echo "exit=$?"
[2026-12-24 03:39:22] Deploying main
Already on 'main'
Your branch is up to date with 'origin/main'.
From /home/ali/lab/d8/origin
 * branch            main       -> FETCH_HEAD
Already up to date.
[fake docker] compose up -d --build
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
[2026-12-24 03:39:27] Health check failed
exit=1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000؛ تاني تشغيلة والسيرفر شغال)
$ bash deploy.sh; echo "exit=$?"
[2026-12-24 03:39:16] Deploying main
Already on 'main'
Your branch is up to date with 'origin/main'.
From /home/ali/lab/d8/origin
 * branch            main       -> FETCH_HEAD
Already up to date.
[fake docker] compose up -d --build
[2026-12-24 03:39:21] Deploy OK
exit=0
~~~

و [[cat ~/deploy.log]] فيه سطر لكل بداية ونهاية، فبعد أسبوع تعرف كل ديبلوي حصل إمتى:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر ali، و docker وهمي بيطبع الأمر، والسيرفر python3 -m http.server على 3000)
$ cat ~/deploy.log
[2026-12-24 03:39:11] Deploying main
[2026-12-24 03:39:16] Deploy OK
[2026-12-24 03:39:16] Deploying main
[2026-12-24 03:39:21] Deploy OK
[2026-12-24 03:39:22] Deploying main
[2026-12-24 03:39:27] Health check failed
[2026-12-24 03:39:27] Deploying nope
[2026-12-24 03:39:27] Deploy FAILED at line 14
[2026-12-24 03:39:28] Deploying main
[2026-12-24 03:39:28] Deploy FAILED at line 15
~~~

---

## ٧. حل التجربة: [[/health]] من غير مكتبة

[[http.createServer]] بيعمل سيرفر، والفانكشن بتتنادى مع كل طلب: [[req.url]] المسار، و [[res.writeHead(200, ...)]] الـ status والـ headers، و [[res.end(...)]] البودي. لو المسار [[/health]] رجّع [[{"status":"ok"}]]، وإلا 404، و [[.listen(3000)]] البورت.

---

## الخلاصة

| الجزء | ليه |
|---|---|
| [[set -euo pipefail]] + trap ERR | يقف ويسجّل فين |
| [[log]] بـ [[tee -a]] | شاشة ولوج مع بعض |
| [[git pull --ff-only]] | مفيش merge غريب على السيرفر |
| [[docker compose up -d --build]] | ابني وشغّل |
| [[curl -fsS .../health]] | «OK» بس لو الموقع رد فعلًا |

على الماك نفس السكربت يشتغل لو عندك نفس الفولدر و Docker.`,
          lines: [
            "[[-e]] يوقف الديبلوي عند أول خطوة تفشل (زي [[git pull]]) بدل ما يبني كود ناقص، و [[-u]] يقف عند متغير مش متعرّف، و [[-o pipefail]] يحسب فشل أي أمر جوه pipe. وفشل أي خطوة بيشغّل الـ trap اللي تحت.",
            "مسار المشروع على السيرفر، في متغير فوق عشان لو اتغيّر تعدّل سطر واحد بس.",
            "[[${1:-main}]] معناها «أول argument، ولو مفيش استخدم main». فـ [[./deploy.sh]] لوحدها تنزّل main، و [[./deploy.sh staging]] تنزّل staging.",
            "ملف اللوج اللي كل رسالة هتتضاف فيه، عشان تقدر تشوف بعدين إمتى حصل ديبلوي ونجح ولا فشل.",
            "فانكشن [[log]]: [[date '+%F %T']] بيدّي التاريخ والوقت زي [[2026-10-29 14:30:05]] والرسالة بعده. و [[tee -a]] بيطبعها على الشاشة ويضيفها في آخر ملف اللوج في نفس الوقت ([[-a]] = append، من غيرها الملف يتمسح كل مرة).",
            "لو أي أمر فشل، الـ trap بينادي [[log]] قبل ما [[set -e]] يقفل السكربت، فيتسجّل زي [[Deploy FAILED at line 13]]. و [[$LINENO]] بتتقري وقت الفشل لأنها جوه single quotes، فبتدّيك السطر اللي وقع.",
            "أول رسالة في اللوج: الديبلوي بدأ وعلى أنهي branch. لو حصل فشل بعدها، هتلاقي البداية والفشل جنب بعض بالوقت.",
            "ادخل فولدر المشروع، لأن أوامر git و docker compose بتشتغل على الفولدر الحالي. ولو الفولدر مش موجود [[cd]] بيفشل والسكربت يقف هنا بسبب [[set -e]].",
            "نزّل آخر commits من الـ remote [[origin]] (GitHub مثلًا) من غير ما يغيّر الملفات اللي على السيرفر. كده لو فيه branch جديدة على الـ remote، git يعرفها قبل الـ [[checkout]].",
            "روح للـ branch المطلوبة. لو مش موجودة locally بس موجودة على [[origin]]، git بيعملها ويربطها بيها تلقائيًا.",
            "اسحب الجديد وادمجه في الـ branch. [[--ff-only]] معناها «حرّك الـ branch لقدام بس»: لو حد عدّل على السيرفر نفسه والتاريخ اتفرّق، الأمر يفشل بدل ما يعمل merge commit من غير ما تاخد بالك.",
            "[[--build]] يبني الـ images من الكود الجديد قبل التشغيل، و [[-d]] يشغّل في الخلفية فالسكربت يكمّل. والـ containers اللي اتغيّرت بس هي اللي بتتعمل من جديد.",
            "امسح الـ images القديمة اللي ملهاش اسم (dangling) بعد ما الجديدة اتبنت، عشان الديسك ميتملاش مع كل ديبلوي. [[-f]] من غير ما يسألك تأكيد، و [[> /dev/null]] يخفي الناتج.",
            "استنى ٥ ثواني عشان التطبيق يلحق يقوم جوه الـ container. من غيرها الفحص اللي بعده ممكن يفشل بس لأن التطبيق لسه بيبدأ.",
            "اطلب [[/health]] من التطبيق على السيرفر نفسه. [[-f]] يخلي curl يفشل لو الرد error زي 500، و [[-s]] يسكّت شريط التقدم و [[-S]] يرجّع رسايل الأخطاء، و [[> /dev/null]] يرمي محتوى الرد. والفشل جوه شرط [[if]] مبيوقفش السكربت ولا بيشغّل الـ trap، فإحنا اللي بنقرر نعمل إيه.",
            "التطبيق رد صح: سجّل النجاح على الشاشة وفي اللوج. ده آخر سطر بيتنفذ في الديبلوي الناجح.",
            "[[else]]: الـ health check فشل، يعني التطبيق مقامش أو بيرد بـ error.",
            "سجّل السبب في اللوج، عشان لما تفتحه تعرف إن الكود اتنزّل والـ containers قامت بس التطبيق مش سليم.",
            "اخرج بكود فشل [[1]]، عشان أي حد شغّل السكربت (انت أو cron أو CI) يعرف إن الديبلوي فشل. و [[exit]] نفسه مبيشغّلش الـ trap بتاع [[ERR]]، وده سبب إننا سجّلنا الرسالة بإيدنا قبله.",
            "قفلة الـ [[if]] وآخر السكربت."
          ],
          sol: R`الـ endpoint زي الكود تحت: بيرجّع 200 و [[{"status":"ok"}]]. جرّبه لوحده الأول على السيرفر: [[curl -fsS http://127.0.0.1:3000/health]] بيطبع [[{"status":"ok"}]] و exit 0، وأي مسار مش موجود مع [[-f]] بيطلّع [[curl: (22) The requested URL returned error: 404]].

بعدها [[./deploy.sh main]] بيكتب في [[~/deploy.log]] سطور زي [[[2026-09-30 14:05:01] Deploying main]] وفي الآخر [[Deploy OK]]. لو طلع [[Health check failed]]، بص في [[docker compose logs app]]: غالبًا التطبيق جوه الـ container بيسمع على [[127.0.0.1]] بدل كل العناوين، أو البورت مش منشور، أو [[sleep 5]] مش كفاية (الحل الأحسن لوب الانتظار في درس «sleep & wait»).`,
          solCode: R`// في Express:
// app.get("/health", (req, res) => res.json({ status: "ok" }));

// أو من غير أي مكتبة:
const http = require("http");
http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  res.writeHead(404);
  res.end("not found");
}).listen(3000);`,
          ref: [
            { t: R`git-ls-remote: --exit-code و --heads`, url: "https://git-scm.com/docs/git-ls-remote" },
            { t: R`git-reset: --hard`, url: "https://git-scm.com/docs/git-reset" },
            { t: R`curl(1): -f`, url: "https://man7.org/linux/man-pages/man1/curl.1.html" },
          ],
          pre: [
            "bash/trap",
            "bash/preflight.sh",
            "bash/curl",
          ],
        }
      ]
    }
]);
