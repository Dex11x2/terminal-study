// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "الشبكة والسيرفرات",
      l: 2,
      n: "اتصال وتحميل ونقل ملفات",
      projects: [
        { lvl: 'صغير', t: R`موقعي شغال؟`, what: R`[[sites.sh]] بيقرا [[sites.txt]] (URL في كل سطر)، ولكل واحد بيطبع الكود والوقت بـ [[curl -s -o /dev/null -w]] و [[--max-time 5]]، والمواقع الواقعة بكلمة DOWN في الأول. من درس «curl».`, done: R`[[./sites.sh]] على ٣ مواقع منهم [[http://127.0.0.1:9/]]: سطرين فيهم 200 أو 301 وسطر DOWN، والسكربت بيخرج 1 لو فيه ولو واحد DOWN و 0 لو كله تمام. وسطر فاضي أو بادئ بـ [[#]] في الملف بيتعدّى.`, sol: R`**هتشوف إيه:** سطر لكل موقع فيه الحالة والكود والوقت، والسطور الفاضية والتعليقات بتتعدّى، والموقع الواقع أوله DOWN وكود curl، والسكربت بيخرج 1 لو فيه واحد واقع.

~~~bash sites.sh
#!/usr/bin/env bash
# sites.sh [sites.txt]: الكود والوقت لكل موقع؛ بيخرج 1 لو فيه ولو موقع واحد DOWN
list="$__{1:-sites.txt}"
down=0
while read -r url; do
  [[ -z "$url" || "$url" == \#* ]] && continue
  out=$(curl -s -o /dev/null --max-time 5 -w '%{http_code} %{time_total}' "$url")
  rc=$?
  read -r code secs <<<"$out"
  if (( rc != 0 )) || [[ ! "$code" =~ ^[23] ]]; then
    printf 'DOWN  %-3s %6ss  %s  (curl exit %d)\n' "$code" "$secs" "$url" "$rc"
    down=1
  else
    printf 'ok    %-3s %6ss  %s\n' "$code" "$secs" "$url"
  fi
done < "$list"
exit "$down"
~~~

~~~text الناتج (اتجرّب: sites.txt فيه تعليق وسطر فاضي و ٣ مواقع)
$ cat sites.txt
# مواقعي
https://example.com

http://127.0.0.1:8000/blog
http://127.0.0.1:9/
$ ./sites.sh; echo "rc=$?"
ok    200 0.229185s  https://example.com
ok    301 0.001069s  http://127.0.0.1:8000/blog
DOWN  000 0.000152s  http://127.0.0.1:9/  (curl exit 7)
rc=1
$ ./sites.sh ok.txt; echo "rc=$?"
ok    200 0.223937s  https://example.com
ok    200 0.003085s  http://127.0.0.1:8000/
rc=0
~~~

**كل حتة:** أول سطر في اللوب (الشرط بـ [[-z]] و [[== \#*]] وبعده [[continue]]) بيعدّي الفاضي والتعليق. [[-w '%{http_code} %{time_total}']] الاتنين في سطر و [[read]] بيقسمهم. DOWN لو curl نفسه فشل (الكود 000 = مفيش رد خالص) أو الكود مش 2xx/3xx. [[printf '%-3s %6s']] بيثبّت عرض الأعمدة عشان تتقري. و [[down]] بيبدأ 0 ويبقى 1 مع أول واقع، وهو كود الخروج، فتقدر تكتب [[./sites.sh || notify-send "موقع واقع"]].

**الغلطة الشائعة:** ملف [[sites.txt]] اتكتب على ويندوز وفي آخر كل سطر [[\r]]: curl بيقول [[URL rejected: Malformed input]] أو يكلّم عنوان غلط. نضّفه بـ [[dos2unix]] أو [[tr -d '\r']].` },
        { lvl: 'صغير', t: R`مين فاتح بورتات على جهازي؟`, what: R`[[ports.sh]] بيحوّل [[ss -tlnp]] لجدول نضيف: البورت، والعنوان، واسم البرنامج، وعلامة تحذير جنب أي حاجة سامعة على [[0.0.0.0]] أو [[::]] (IPv6). من درس «ss / lsof».`, done: R`مع [[python3 -m http.server 8000]] و [[python3 -m http.server 8001 --bind 127.0.0.1]] شغالين: 8000 عليه تحذير و 8001 لأ، واسم [[python3]] ظاهر قدام الاتنين.`, sol: R`**هتشوف إيه:** جدول مرتب بالبورت: العنوان واسم البرنامج، وعلامة ⚠ جنب أي حاجة سامعة على [[0.0.0.0]] أو «[::]».

~~~bash ports.sh
#!/usr/bin/env bash
# ports.sh: البورتات اللي سامعة (TCP) في جدول، وتحذير جنب اللي مفتوح للشبكة
printf '%-6s %-16s %-14s %s\n' PORT ADDRESS PROGRAM ""
ss -tlnpH | while read -r _ _ _ local _ users; do
  port="$__{local##*:}"
  addr="$__{local%:*}"
  prog=$(grep -o '"[^"]*"' <<<"$users" | head -1 | tr -d '"')
  warn=""
  case "$addr" in 0.0.0.0|\[::\]|\*) warn="⚠ مفتوح للشبكة" ;; esac
  printf '%-6s %-16s %-14s %s\n' "$port" "$addr" "$__{prog:--}" "$warn"
done | sort -n -k1,1 -k2,2
~~~

~~~text الناتج (اتجرّب: 8000 من غير --bind و 8001 بـ --bind 127.0.0.1)
$ ./ports.sh
PORT   ADDRESS          PROGRAM
22     0.0.0.0          -              ⚠ مفتوح للشبكة
22     [::]             -              ⚠ مفتوح للشبكة
8000   0.0.0.0          python3        ⚠ مفتوح للشبكة
8001   127.0.0.1        python3
8080   0.0.0.0          python3        ⚠ مفتوح للشبكة
8090   0.0.0.0          -              ⚠ مفتوح للشبكة
~~~

**كل حتة:** [[ss -tlnpH]] من غير عناوين. [[$__{local##*:}]] البورت (بعد آخر [[:]]) و [[$__{local%:*}]] العنوان (قبله)، فـ «[::]:22» اتقسم صح. [[grep -o '"[^"]*"']] بيطلّع أول اسم بين علامتين من عمود [[users:(("python3",...))]]. [[sort -n -k1,1 -k2,2]] بالبورت كرقم وبعدين بالعنوان. البرامج اللي مش بتاعتك (sshd و خدمة على 8090 شغالة كـ root) اسمها [[-]]: شغّله بـ [[sudo]] عشان تشوفهم.

**الغلطة اللي ظهرت في التجربة:** أول نسخة كانت [[sort -u -k1,1]] عشان تشيل التكرار، فشالت سطر «[::]:22» لأنه نفس البورت. سطر IPv6 مش تكرار: ده باب تاني مفتوح.

**الغلطة الشائعة:** تفتكر إن [[127.0.0.1]] كفاية حماية لـ Docker: بورت متنشر بـ [[-p 8000:8000]] بيسمع على [[0.0.0.0]] وبيعدّي الـ firewall بتاع ufw. استخدم [[-p 127.0.0.1:8000:8000]].` },
        { lvl: 'متوسط', t: R`سيرفراتك في ssh config`, what: R`مفتاح ed25519 لكل سيرفر (أو واحد للكل)، و [[Host]] لكل سيرفر في [[~/.ssh/config]]، وسكربت [[ssh-check.sh]] بيلف عليهم بـ [[BatchMode=yes]] و [[ConnectTimeout=5]] ويطبع لكل واحد: وصلت ولا لأ، و [[uptime]] و [[df -h /]]. من دروس «ssh» و «ping» و «curl».`, done: R`[[ssh -G NAME]] لكل سيرفر بيطلّع الـ HostName والـ User الصح، و [[ssh-check.sh]] مبياخدش أكتر من حوالي ٥ ثواني (الـ ConnectTimeout) لكل سيرفر حتى الواقع، ومبيسألش عن باسورد أبدًا، وبيخرج 1 لو فيه سيرفر مش واصل.`, sol: R`**هتشوف إيه:** [[ssh -G]] بيطلّع لكل اسم الـ hostname والـ user، و [[ssh-check.sh]] بيطبع ✓ ومعاه الـ uptime والديسك، أو ✗ ومعاه سبب الفشل ووقته، ومبيسألش باسورد.

~~~text ~/.ssh/config (أسامي lab، السيرفرين على نفس الجهاز في التجربة)
Host lab-web lab-db
    User deploy
    IdentityFile ~/.ssh/lab_key

Host lab-nokey
    HostName 127.0.0.1
    User nokey
    IdentityFile ~/.ssh/lab_key

Host lab-down
    HostName 192.0.2.10
~~~

~~~bash ssh-check.sh
#!/usr/bin/env bash
# ssh-check.sh [servers.txt]: لكل سيرفر: وصلت؟ و uptime و df؛ بيخرج 1 لو فيه سيرفر مش واصل
list="$__{1:-servers.txt}"
bad=0
while read -r host; do
  [[ -z "$host" || "$host" == \#* ]] && continue
  start=$SECONDS
  if out=$(ssh -n -o BatchMode=yes -o ConnectTimeout=5 "$host" \
             'echo "up: $(uptime -p)"; df -h / | tail -1' 2>&1); then
    echo "✓ $host"
  else
    echo "✗ $host (بعد $(( SECONDS - start )) ثانية)"
    bad=1
  fi
  printf '%s\n' "$out" | sed 's/^/    /'
done < "$list"
exit "$bad"
~~~

~~~text الناتج (اتجرّب)
$ for h in lab-web lab-db lab-down; do ssh -G $h 2>/dev/null | grep -E "^(hostname|user) " | tr "\n" " "; echo "<- $h"; done
user deploy hostname lab-web <- lab-web
user deploy hostname lab-db <- lab-db
user ali hostname 192.0.2.10 <- lab-down
$ time ./ssh-check.sh; echo "rc=$?"
✓ lab-web
    up: up 1 hour, 43 minutes
    overlay        1007G  8.7G  947G   1% /
✓ lab-db
    up: up 1 hour, 43 minutes
    overlay        1007G  8.7G  947G   1% /
✗ lab-nokey (بعد 0 ثانية)
    nokey@127.0.0.1: Permission denied (publickey,password).
✗ lab-down (بعد 5 ثانية)
    ssh: connect to host 192.0.2.10 port 22: Connection timed out
rc=1

real	0m5.567s
~~~

**كل حتة:** المفتاح اتعمل بـ [[ssh-keygen -t ed25519]] واتحط على السيرفر بـ [[ssh-copy-id -i ~/.ssh/lab_key.pub deploy@SERVER]] (في الـ lab اتنسخ لـ [[authorized_keys]] بـ 600). [[Host lab-web lab-db]] سطر واحد لأكتر من اسم. [[lab-down]] من غير User فـ ssh -G طلّع [[user ali]] (اليوزر المحلي). الأوامر على السيرفر بين [[' ']] فبتتفك هناك. [[if out=$(ssh ...)]] بيحفظ الناتج ويشوف الكود في خطوة واحدة. [[SECONDS]] بيقيس كل سيرفر خد قد إيه. و [[-n]] عشان ssh ميكلش [[servers.txt]].

**الغلطة الشائعة:** صلاحيات [[~/.ssh/config]] أو [[authorized_keys]] مفتوحة (مثلًا 664): ssh بيرفض يقراها ([[Bad owner or permissions]]) أو sshd بيتجاهل المفتاح ويطلب باسورد. 600 للملفات و 700 للفولدر.` },
        { lvl: 'متوسط', t: R`deploy بـ rsync`, what: R`[[deploy.sh]]: يعمل [[rsync -avz --delete --exclude-from=.deployignore --dry-run]] ويعرض اللي هيتغيّر، ويسألك [[read -p]] «أكمّل؟»، وبعدين التشغيل الحقيقي، وفي الآخر [[curl]] على الموقع يتأكد إنه بيرد 200. من دروس «scp / rsync» و «curl» و «ssh».`, done: R`لو رديت بلأ مفيش ولا ملف اتغيّر على السيرفر. الملفات اللي في [[.deployignore]] (زي [[node_modules]] و [[.env]]) مش بتتنقل. تشغيله مرتين ورا بعض: التانية الـ dry-run فاضية تقريبًا. ولو الـ health check فشل السكربت بيخرج بغير صفر ويقول كده.`, sol: R`**هتشوف إيه:** قايمة باللي هيتغير ([[*deleting]] و [[<f+++++++++]] للجديد)، وسؤال. بـ n مفيش حاجة بتتغير، وبـ y بينقل ويقول ✓ 200. تاني مرة الـ dry-run فاضي، و health check فاشل بيخرج 1.

~~~text .deployignore
node_modules/
.env
*.log
~~~

~~~bash deploy.sh
#!/usr/bin/env bash
# deploy.sh: يعرض اللي هيتغيّر، يسأل، ينقل، ويتأكد إن الموقع بيرد 200
set -euo pipefail
src="./site/"                         # الشرطة في الآخر = اللي جوه الفولدر
dest="lab-web:app/"
health="$__{HEALTH_URL:-http://lab-web:8100/}"
opts=(-az --delete --exclude-from=.deployignore)

echo "== اللي هيتغيّر (dry-run):"
rsync "$__{opts[@]}" --dry-run --itemize-changes "$src" "$dest"
read -r -p "أكمّل؟ [y/N] " ans
[[ "$ans" == y ]] || { echo "اتلغى، مفيش حاجة اتغيّرت"; exit 0; }

rsync "$__{opts[@]}" "$src" "$dest"
echo "== اتنقل. بفحص $health"
code=$(curl -s -o /dev/null --max-time 5 -w '%{http_code}' "$health") || true
if [[ "$code" == 200 ]]; then
  echo "✓ الموقع بيرد 200"
else
  echo "✗ الـ health check فشل (الكود: $__{code:-مفيش رد})" >&2
  exit 1
fi
~~~

~~~text الناتج (اتجرّب: السيرفر فيه old.html، و site فيه index.html و css/a.css و .env و node_modules)
$ echo n | ./deploy.sh; echo "rc=$?"
== اللي هيتغيّر (dry-run):
*deleting   old.html
.d...p..... ./
<f+++++++++ index.html
cd+++++++++ css/
<f+++++++++ css/a.css
اتلغى، مفيش حاجة اتغيّرت
rc=0
$ ssh lab-web "ls -A app"
old.html
$ echo y | ./deploy.sh; echo "rc=$?"
== اللي هيتغيّر (dry-run):
*deleting   old.html
.d...p..... ./
<f+++++++++ index.html
cd+++++++++ css/
<f+++++++++ css/a.css
== اتنقل. بفحص http://lab-web:8100/
✓ الموقع بيرد 200
rc=0
$ ssh lab-web "ls -A app; ls -A app/css"
css
index.html
a.css
$ echo n | ./deploy.sh
== اللي هيتغيّر (dry-run):
اتلغى، مفيش حاجة اتغيّرت
$ echo y | HEALTH_URL=http://lab-web:8199/ ./deploy.sh; echo "rc=$?"     # بعد تعديل index.html
== اللي هيتغيّر (dry-run):
<f..t...... index.html
== اتنقل. بفحص http://lab-web:8199/
✗ الـ health check فشل (الكود: 000)
rc=1
~~~

**كل حتة:** الخيارات في array [[opts]] عشان الـ dry-run والتشغيل الحقيقي يبقوا **نفس** الخيارات بالظبط. [[--itemize-changes]] بيطبع سطر لكل تغيير: [[<f]] ملف رايح للسيرفر، [[+++++++++]] جديد، [[c]] فولدر هيتعمل، [[t]] الوقت اتغير، [[p]] الصلاحيات. [[read -r -p]] والافتراضي «لأ». [[.env]] و [[node_modules]] مظهروش في أي سطر لأنهم في [[--exclude-from]]. [[curl ... || true]] عشان [[set -e]] ميقفلش السكربت قبل ما يطبع سبب الفشل. والـ health check الفاشل بعد ما الملفات اتنقلت فعلًا: الكود 1 بيقولك «اتنقل بس الموقع مش بيرد».

**الغلطة الشائعة:** [[.env]] مش في [[.deployignore]] و [[--delete]] شغال: ملف الإعدادات اللي على السيرفر (فيه باسوردات الإنتاج) يتمسح أو يتبدّل بنسختك المحلية.` },
        { lvl: 'كبير', t: R`باك أب snapshots من السيرفر`, what: R`[[pull-backup.sh]] بـ [[set -euo pipefail]]: بيسحب فولدر من السيرفر بـ [[rsync -a -e ssh --link-dest]] لفولدر بالتاريخ والوقت، بيكتب الأول في [[NAME.partial]] وبعدين [[mv]] (عشان باك أب اتقطع ميبانش كامل)، وبيحدّث رابط [[latest]]، وبيسيب آخر ٧ بس، وبيقفل نفسه بـ [[flock]] عشان ميتشغّلش مرتين، وكل خطوة في لوج بالوقت والحجم. من دروس «scp / rsync» و «ssh» ودروس «df / du» و [[ln -s]].`, done: R`تشغيلتين ورا بعض: فيه فولدرين، و [[stat -c %h]] على ملف متغيرش بيطبع 2 أو أكتر. لو قطعته بـ Ctrl+C في النص، مفيش غير [[.partial]] والتشغيل الجاي بيمسحه ويكمّل. بعد ٩ تشغيلات فيه ٧ فولدرات بس. تشغيلتين في نفس الوقت: التانية بتطبع «شغال بالفعل» وتخرج. و [[readlink latest]] بيشاور على آخر واحد.`, ext: R`زوّد [[--dry-run]]، أو تحقق بعد كل باك أب بـ [[rsync -n --checksum]] إن مفيش فرق، أو جدوله بـ cron وابعت تنبيه لو فشل أو لو الحجم نزل فجأة.`, sol: R`**هتشوف إيه:** كل تشغيلة بتعمل فولدر بالتاريخ والوقت وسطرين في اللوج (بدأ وخلص وحجم الجديد بس)، و [[latest]] بيشاور على آخر واحد، والملف اللي متغيرش عدد لينكاته 2. القطع بيسيب [[.partial]] بس، والتشغيلة الجاية بتمسحه. أكتر من ٧ بيتمسح الأقدم. وتشغيلة تانية في نفس الوقت بتقول «شغال بالفعل».

~~~bash pull-backup.sh
#!/usr/bin/env bash
# pull-backup.sh: snapshot من السيرفر بـ rsync --link-dest، ويسيب آخر KEEP بس
set -euo pipefail
src="$__{SRC:-lab-web:data/}"
root="$__{ROOT:-$HOME/backups}"
keep="$__{KEEP:-7}"
bw="$__{BWLIMIT:-}"                      # KB/s، عشان الباك أب ميخنقش الشبكة (فاضي = من غير حد)
log="$root/backup.log"
mkdir -p "$root"

exec 9> "$root/.lock"                  # file descriptor 9 مربوط بملف القفل
if ! flock -n 9; then
  echo "شغال بالفعل (فيه نسخة تانية ماسكة $root/.lock)" >&2
  exit 1
fi

say() { echo "$(date '+%F %T') $*" | tee -a "$log"; }

rm -rf "$root"/*.partial               # بقايا تشغيلة اتقطعت
name=$(date +%F_%H%M%S)
[[ -e "$root/$name" ]] && { say "الاسم $name موجود، استنى ثانية"; exit 1; }

link=() extra=()
[[ -d "$root/latest" ]] && link=(--link-dest="$root/latest/")
[[ -n "$bw" ]] && extra=(--bwlimit="$bw")
say "بدأ $name من $src"
rsync -a -e "ssh -o BatchMode=yes -o ConnectTimeout=5" "$__{link[@]}" "$__{extra[@]}" "$src" "$root/$name.partial/"
mv "$root/$name.partial" "$root/$name"
if [[ -d "$root/latest" ]]; then       # du على الاتنين سوا بيعد المشترك مرة: السطر التاني = الجديد بس
  size=$(du -sh "$root/latest/" "$root/$name" | tail -1 | cut -f1)
else
  size=$(du -sh "$root/$name" | cut -f1)
fi
ln -sfn "$name" "$root/latest"         # -n: متدخلش جوه الرابط القديم
say "خلص $name (الجديد فيه $size)"

mapfile -t old < <(find "$root" -mindepth 1 -maxdepth 1 -type d -name '20*' -printf '%f\n' | sort | head -n -"$keep")
for d in "$__{old[@]}"; do
  rm -rf "$__{root:?}/$d"
  say "اتمسح القديم $d"
done
~~~

~~~text الناتج (اتجرّب: السيرفر lab-web فيه data/big.txt و data/docs/note.txt، والملاحظة اتغيرت بين التشغيلتين)
$ ./pull-backup.sh
2026-12-23 11:10:04 بدأ 2026-12-23_111004 من lab-web:data/
2026-12-23 11:10:04 خلص 2026-12-23_111004 (الجديد فيه 1.3M)
$ ./pull-backup.sh
2026-12-23 11:10:06 بدأ 2026-12-23_111006 من lab-web:data/
2026-12-23 11:10:06 خلص 2026-12-23_111006 (الجديد فيه 12K)
$ ./pull-backup.sh; echo "rc=$?"          # ونسخة تانية ماسكة القفل
شغال بالفعل (فيه نسخة تانية ماسكة /home/ali/backups/.lock)
rc=1
$ BWLIMIT=2000 timeout -s INT 3 ./pull-backup.sh; echo "rc=$?"    # ملف 30M بسرعة محدودة، واتقطع
2026-12-23 11:10:07 بدأ 2026-12-23_111007 من lab-web:data/
rsync error: unexplained error (code 255) at rsync.c(895) [generator=3.2.8]
rsync: [generator] write error: Broken pipe (32)
rsync error: received SIGINT, SIGTERM, or SIGHUP (code 20) at io.c(543) [receiver=3.2.8]
rc=124
$ ls ~/backups
2026-12-23_111004
2026-12-23_111006
2026-12-23_111007.partial
backup.log
latest
$ ./pull-backup.sh
2026-12-23 11:10:12 بدأ 2026-12-23_111012 من lab-web:data/
2026-12-23 11:10:12 خلص 2026-12-23_111012 (الجديد فيه 29M)
$ ls ~/backups
2026-12-23_111004
2026-12-23_111006
2026-12-23_111012
backup.log
latest
$ stat -c "%h %n" ~/backups/20*/big.txt ~/backups/20*/docs/note.txt
3 /home/ali/backups/2026-12-23_111004/big.txt
3 /home/ali/backups/2026-12-23_111006/big.txt
3 /home/ali/backups/2026-12-23_111012/big.txt
1 /home/ali/backups/2026-12-23_111004/docs/note.txt
2 /home/ali/backups/2026-12-23_111006/docs/note.txt
2 /home/ali/backups/2026-12-23_111012/docs/note.txt
~~~

~~~text بعد ٩ تشغيلات من الأول (اتجرّب: for i in 1..9 مع sleep 1)
$ ls -d ~/backups/20* | wc -l
7
$ tail -3 ~/backups/backup.log
2026-12-23 11:34:17 بدأ 2026-12-23_113417 من lab-web:data/
2026-12-23 11:34:17 خلص 2026-12-23_113417 (الجديد فيه 8.0K)
2026-12-23 11:34:17 اتمسح القديم 2026-12-23_113408
$ readlink ~/backups/latest
2026-12-23_113417
~~~

**كل حتة:**
- [[exec 9> .lock]] بيفتح ملف القفل على رقم 9 طول عمر السكربت، و [[flock -n 9]] بياخد القفل أو يفشل على طول ([[-n]] = متستناش). القفل بيتفك لوحده لما السكربت يموت بأي طريقة، حتى kill -9.
- الكتابة في [[NAME.partial]] وبعدين [[mv]]: الـ mv في نفس الديسك لحظي، فمفيش لحظة فيها فولدر باسم نهائي ونصه ناقص. أول السكربت بيمسح أي [[.partial]] قديم.
- [[--link-dest="$root/latest/"]] مسار كامل (مش نسبي) عشان يتحسب صح. أول مرة مفيش latest فالـ array فاضي ومبيتبعتش.
- [[ln -sfn]]: [[-f]] يكتب فوق الرابط، و [[-n]] يعامل [[latest]] كرابط مش كفولدر (من غيره بيعمل الرابط الجديد **جوه** الفولدر القديم).
- التنضيف: الأسامي بالتاريخ فـ [[sort]] العادي = الأقدم الأول، و [[head -n -7]] = كله ما عدا آخر ٧.
- [[BWLIMIT]] اختياري بالـ KB/s عشان باك أب كبير ميخنقش شبكة السيرفر.

**الغلطة اللي ظهرت في التجربة:** أول نسخة كانت بتكتب الحجم بـ [[du -sh "$root/$name"]] وطلّعت 1.3M لكل تشغيلة (و 30M بعد ما الملف الكبير اتضاف) حتى لو مفيش حاجة اتغيرت. [[du]] على فولدر لوحده بيعد الـ hard links كاملة. [[du -sh latest/ new]] في أمر واحد بيعد المشترك مرة، فالسطر التاني = الجديد بس (12K).

**الغلطة الشائعة:** الباك أب على نفس ديسك السيرفر أو مفيش حد بيتأكد منه: اعمل restore تجربة كل فترة ([[rsync -an --checksum latest/ lab-web:data/]] المفروض ميطلّعش فرق).` },
        { lvl: 'فكرة', t: R`مراقب uptime شخصي`, what: R`أداة بتلف على مواقعك وسيرفراتك كل دقيقة ([[curl]] للمواقع و [[ping]] و [[ssh]] للسيرفرات)، وبتحفظ النتايج في CSV، ومبتنبّهكش غير لما الحالة **تتغيّر** (وقع أو رجع)، وفي الآخر بتطبع نسبة الـ uptime لكل واحد.`, done: R`وقوع موقع بيطلّع تنبيه واحد، ورجوعه بيطلّع تنبيه واحد، وتقدر تقول نسبة الـ uptime لأي موقع في آخر ٢٤ ساعة من الـ CSV.`, ext: R`اعمل منه صفحة HTML ثابتة بتتولّد من الـ CSV، أو ابعت التنبيهات لموبايلك، أو زوّد فحص لتاريخ انتهاء شهادة HTTPS.`, sol: R`**هتشوف إيه:** [[check]] مبيطبعش حاجة طول ما مفيش تغيير، وبيطبع ALERT مرة واحدة بس لما موقع يقع أو يرجع. [[report]] بيطبع نسبة الـ uptime لكل هدف من الـ CSV.

~~~text targets.txt
url http://127.0.0.1:8005/
ping 127.0.0.1
ssh lab-web
ssh lab-nokey
~~~

~~~bash uptime-mon.sh
#!/usr/bin/env bash
# uptime-mon.sh check|report [targets.txt]
#   targets.txt: سطر لكل هدف: "url https://..." أو "ping HOST" أو "ssh HOST"
#   check: يفحص الكل مرة، يكتب في checks.csv، وينبّه لو الحالة اتغيرت بس
#   report [HOURS]: نسبة الـ uptime لكل هدف في آخر HOURS ساعة (افتراضي 24)
set -uo pipefail
dir="$__{MON_DIR:-$HOME/.uptime}"
csv="$dir/checks.csv" state="$dir/state"
mkdir -p "$dir"; touch "$state"
[[ -s "$csv" ]] || echo "epoch,kind,target,status" > "$csv"

probe() {                              # probe KIND TARGET: 0 = up
  case "$1" in
    url)  curl -sf -o /dev/null --max-time 5 "$2" ;;
    ping) ping -c 1 -W 2 "$2" >/dev/null 2>&1 ;;
    ssh)  ssh -n -o BatchMode=yes -o ConnectTimeout=5 "$2" true 2>/dev/null ;;
    *)    return 2 ;;
  esac
}

alert() {
  echo "ALERT $(date +%T) $*"
  notify-send -u critical "uptime" "$*" 2>/dev/null || true
}

check() {
  local kind target now status prev
  now=$(date +%s)
  while read -r kind target; do
    [[ -z "$kind" || "$kind" == \#* ]] && continue
    if probe "$kind" "$target"; then status=up; else status=down; fi
    echo "$now,$kind,$target,$status" >> "$csv"
    prev=$(awk -v t="$target" '$1 == t { print $2 }' "$state")
    if [[ -n "$prev" && "$prev" != "$status" ]]; then
      alert "$target بقى $status"
    fi
    { awk -v t="$target" '$1 != t' "$state"; echo "$target $status"; } > "$state.new"
    mv "$state.new" "$state"
  done < "$__{1:-targets.txt}"
}

report() {
  local since=$(( $(date +%s) - $__{1:-24} * 3600 ))
  awk -F, -v s="$since" 'NR > 1 && $1 >= s { n[$3]++; if ($4 == "up") u[$3]++ }
    END { for (t in n) printf "%6.1f%%  %3d فحص  %s\n", 100 * u[t] / n[t], n[t], t }' "$csv" | sort -k3
}

case "$__{1:-}" in
  check)  check "$__{2:-targets.txt}" ;;
  report) report "$__{2:-24}" ;;
  *)      echo "usage: uptime-mon.sh check [targets.txt] | report [HOURS]" >&2; exit 1 ;;
esac
~~~

~~~text الناتج (اتجرّب: ٥ فحوصات، السيرفر على 8005 اشتغل بعد الأول واتقفل بعد التالت)
$ ./uptime-mon.sh check
$ ./uptime-mon.sh check
ALERT 11:10:21 http://127.0.0.1:8005/ بقى up
$ ./uptime-mon.sh check
$ ./uptime-mon.sh check
ALERT 11:10:22 http://127.0.0.1:8005/ بقى down
$ ./uptime-mon.sh check
$ cat ~/.uptime/state
http://127.0.0.1:8005/ down
127.0.0.1 up
lab-web up
lab-nokey down
$ head -3 ~/.uptime/checks.csv
epoch,kind,target,status
1798024219,url,http://127.0.0.1:8005/,down
1798024219,ping,127.0.0.1,up
$ ./uptime-mon.sh report
 100.0%    5 فحص  127.0.0.1
  40.0%    5 فحص  http://127.0.0.1:8005/
   0.0%    5 فحص  lab-nokey
 100.0%    5 فحص  lab-web
~~~

**كل حتة:**
- [[probe]] فانكشن واحدة لكل أنواع الفحص بترجّع 0 أو غيره، فالباقي مش فارق معاه النوع.
- ملف [[state]] فيه آخر حالة لكل هدف، والتنبيه بس لما الجديدة غير القديمة. أول فحص مفيش قديمة فمفيش تنبيه (lab-nokey واقع من الأول ومنبّهش).
- التحديث بـ [[awk '$1 != t']] لملف جديد وبعدين [[mv]]: مقارنة بالكلمة الأولى كلها، فـ [[lab-web]] مش هيمسح [[lab-web2]].
- الـ CSV فيه الوقت كـ epoch (ثواني) عشان [[report]] يفلتر آخر ٢٤ ساعة بمقارنة أرقام. والنسبة = عدد up ÷ عدد الفحوصات.
- يتشغّل كل دقيقة من cron: [[* * * * * $HOME/bin/uptime-mon.sh check $HOME/targets.txt >> $HOME/.uptime/alerts.log]].

**التوسعة:** صفحة HTML من الـ CSV بـ awk بيطبع جدول، أو فحص انتهاء الشهادة بـ [[curl -vI https://site 2>&1 | grep 'expire date']].

**الغلطة الشائعة:** تنبّه على كل فحص فاشل: نت متقطع ثانية واحدة يطلّع إنذار. ممكن تزود شرط «فشل مرتين ورا بعض» قبل ما تعتبره down.` },
      ],
      items: [
        {
          cmd: "curl",
          title: "كلّم أي API من الترمنال",
          desc: R`[[curl]] بيعمل طلب HTTP زي المتصفح ويطبع الرد نص، فتكلّم أي API أو موقع من الترمنال من غير Postman. من غير flags بيبعت GET ويطبع البودي.

[[-I]] (كابيتال) الهيدرز بس، تعرف منها الـ status والتحويلات. [[-X POST]] نوع الطلب، و [[-H]] تضيف header زي [[Content-Type: application/json]]، و [[-d]] البيانات اللي في البودي. و [[-o logo.png]] (من output) بيحفظ الرد في ملف بدل الشاشة. وفي السكربتات [[-s]] بيخفي شريط التقدم، و [[-L]] بيتبع التحويلات (301).

حط الـ JSON بين single quotes من بره و double جوه: [['{"name":"test"}']]، وإلا الشيل هيلخبط علامات التنصيص.`,
          example: R`curl https://api.github.com/users/octocat
curl -I https://google.com
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"test"}'
curl -o logo.png https://example.com/logo.png`,
          try: "هات بيانات يوزر GitHub بتاعك، وبعدين اعرض الهيدرز بس لموقع من مواقعك.",
          ref: [
            { t: R`curl(1)`, url: "https://curl.se/docs/manpage.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعرف كود الرد بس من غير الصفحة: [[curl -s -o /dev/null -w '%{http_code}\n' https://example.com]].`, done: R`بيطبع 200 لوحده في سطر، من غير HTML. وجرّب نفس الأمر على [[https://example.com/nope]] وشوف الكود اتغيّر لإيه.`, sol: R`~~~bash
curl -s -o /dev/null -w '%{http_code}\n' https://example.com
curl -s -o /dev/null -w '%{http_code}\n' https://example.com/nope
~~~

~~~text الناتج (اتجرّب)
200
404
~~~

**ليه كده:** [[-o /dev/null]] بيرمي جسم الصفحة (الـ HTML)، و [[-s]] بيسكّت عدّاد التحميل، و [[-w]] بيطبع اللي انت عايزه **بعد** ما الطلب يخلص: [[%{http_code}]] = كود الرد. الـ [[\n]] عشان الـ prompt ميلزقش في الرقم. الصفحة المش موجودة بترجع 404، بس [[curl]] نفسه خرج بـ 0 في الحالتين: هو وصل للسيرفر واستلم رد، والرد نفسه هو اللي بيقول «مش موجود».

**الغلطة الشائعة:** تعتمد على [[echo $?]] بعد curl عشان تعرف الصفحة سليمة: 404 و 500 بيرجعوا 0. يا تقرا [[%{http_code}]] يا تزود [[-f]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** API محلي تجرّب عليه: في فولدر فيه [[data.json]] (مثلًا [[{"a":1}]]) شغّل [[python3 -m http.server 8000]]، وكلّمه بـ [[curl -s 127.0.0.1:8000/data.json | jq .]]، وبص على الهيدرز بـ [[-I]]، واطلب ملف مش موجود.`, done: R`الـ JSON بيطلع متنسّق، و [[curl -sI 127.0.0.1:8000/data.json | grep -i content-type]] بيقول [[application/json]]. الملف المش موجود: [[-w '%{http_code}']] بيطبع 404، و [[curl -sf]] عليه مبيطبعش حاجة و [[echo $?]] = 22.`, sol: R`~~~bash
mkdir api && cd api
echo '{"a":1,"list":[1,2]}' > data.json
python3 -m http.server 8000 --bind 127.0.0.1 &
curl -s 127.0.0.1:8000/data.json | jq .
curl -sI 127.0.0.1:8000/data.json
curl -sI 127.0.0.1:8000/data.json | grep -i content-type
curl -s -o /dev/null -w '%{http_code}\n' 127.0.0.1:8000/nope.json
curl -sf 127.0.0.1:8000/nope.json; echo $?
~~~

~~~text الناتج (اتجرّب)
{
  "a": 1,
  "list": [
    1,
    2
  ]
}
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.12.3
Date: Wed, 23 Dec 2026 11:05:07 GMT
Content-type: application/json
Content-Length: 21
Last-Modified: Wed, 23 Dec 2026 11:05:06 GMT

Content-type: application/json
404
22
~~~

**ليه كده:** [[jq .]] بيقرا JSON ويطبعه متنسّق (الـ [[.]] = «الكل زي ما هو»). [[-I]] بيبعت طلب [[HEAD]]: الهيدرز بس من غير جسم. السيرفر عرف إنه JSON من الامتداد [[.json]]. [[grep -i]] لأن اسم الهيدر هنا [[Content-type]] بحرف t صغير، وأسامي الهيدرز في HTTP مش حساسة لحالة الحروف. [[-f]] بيخلّي curl يعتبر أي كود 400 أو أكتر فشل: مبيطبعش صفحة الغلط ويخرج 22.

**الغلطة الشائعة:** [[grep content-type]] من غير [[-i]]: سيرفر بيكتبه [[Content-Type]] والتاني [[content-type]]، فالسكربت يشتغل على واحد ويقع على التاني.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** شغّل [[python3 -m http.server 8000]] في فولدر فيه فولدر [[docs]]. من [[curl --help all]] لاقي الفلاج اللي بيتبع الـ redirect، وقارن [[curl -s -o /dev/null -w '%{http_code}\n' 127.0.0.1:8000/docs]] بنفس الأمر ومعاه الفلاج.`, done: R`[[-L]]. من غيره طبع [[301]] (السيرفر بيقول روح [[/docs/]])، ومعاه طبع [[200]] بعد ما اتبع التحويل. أي سكربت فحص من غير [[-L]] ممكن يشوف 301 ويفتكر الموقع تمام أو بايظ.`, sol: R`~~~bash
mkdir -p docs && echo hi > docs/index.html      # في نفس فولدر السيرفر
curl --help all | grep -E -- '-L, |--location'
curl -s -o /dev/null -w '%{http_code}\n' 127.0.0.1:8000/docs
curl -sL -o /dev/null -w '%{http_code}\n' 127.0.0.1:8000/docs
curl -sI 127.0.0.1:8000/docs | grep -i location
curl -sL -o /dev/null -w '%{http_code} %{num_redirects} %{url_effective}\n' 127.0.0.1:8000/docs
~~~

~~~text الناتج (اتجرّب)
 -L, --location    Follow redirects
     --location-trusted Like --location, and send auth to other hosts
301
200
Location: /docs/
200 1 http://127.0.0.1:8000/docs/
~~~

**ليه كده:** [[curl --help]] لوحده بيطبع أهم الخيارات بس، و [[--help all]] بيطبعهم كلهم، و [[grep -E -- ...]] الـ [[--]] عشان grep ميفتكرش [[-L]] خيار ليه. السيرفر رد على [[/docs]] بـ 301 وهيدر [[Location: /docs/]] (الفولدر لازم ينتهي بـ [[/]]). من غير [[-L]] curl بيوقف عند أول رد، ومعاه بيروح للعنوان الجديد. [[%{num_redirects}]] = اتحوّل كام مرة، و [[%{url_effective}]] = آخر عنوان وصله.

**الغلطة الشائعة:** سكربت فحص بيعتبر 301 «تمام» من غير [[-L]]: الموقع ممكن يحوّل لصفحة واقعة (500) والسكربت مش شايف.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[check-url.sh URL]] بـ [[--max-time 5]]: يطبع الكود والوقت ([[%{time_total}]])، ويخرج 0 لو الكود 2xx أو 3xx، و 1 لو غير كده أو لو [[curl]] نفسه فشل (ويقول ليه).`, done: R`على [[https://example.com]] بيطبع 200 والوقت بالثواني و [[echo $?]] = 0. على [[http://127.0.0.1:9/]] (بورت مقفول) [[curl]] بيفشل بكود 7، والسكربت بيقول «مش واصل» ويخرج 1. وعلى ملف مش موجود في السيرفر المحلي بيطبع 404 ويخرج 1.`, sol: R`~~~bash check-url.sh
#!/usr/bin/env bash
# check-url.sh URL: الكود والوقت؛ 0 لو 2xx/3xx، و 1 لو غير كده أو curl فشل
url="$__{1:?usage: check-url.sh URL}"
out=$(curl -s -o /dev/null --max-time 5 -w '%{http_code} %{time_total}' "$url")
rc=$?
read -r code secs <<<"$out"
if (( rc != 0 )); then
  case $rc in
    6)  why="مش لاقي الاسم (DNS)" ;;
    7)  why="مش واصل (البورت مقفول أو السيرفر واقع)" ;;
    28) why="الوقت خلص (أكتر من ٥ ثواني)" ;;
    *)  why="curl فشل" ;;
  esac
  echo "FAIL $url: $why (curl exit $rc)"
  exit 1
fi
echo "$code $__{secs}s $url"
[[ "$code" =~ ^[23] ]]
~~~

~~~text الناتج (اتجرّب)
$ ./check-url.sh https://example.com; echo $?
200 0.224257s https://example.com
0
$ ./check-url.sh http://127.0.0.1:9/; echo $?
FAIL http://127.0.0.1:9/: مش واصل (البورت مقفول أو السيرفر واقع) (curl exit 7)
1
$ ./check-url.sh http://127.0.0.1:8000/nope; echo $?
404 0.000836s http://127.0.0.1:8000/nope
1
$ ./check-url.sh http://no.such.host.invalid/; echo $?
FAIL http://no.such.host.invalid/: مش لاقي الاسم (DNS) (curl exit 6)
1
~~~

**ليه كده:** [[rc=$?]] لازم على طول بعد [[$( )]]: كود الـ command substitution هو كود curl. الكودين في سطر واحد فـ [[read -r code secs]] بيقسمهم. أكواد curl المهمة: 6 الاسم مش موجود، 7 الاتصال اترفض، 28 الوقت خلص (من [[--max-time]]). آخر سطر (مقارنة الكود بـ «=~ ^[23]») هو آخر أمر، فكوده (0 أو 1) هو كود السكربت من غير [[if]].

**الغلطة الشائعة:** من غير [[--max-time]]، سيرفر بيقبل الاتصال ومبيردش بيعلّق السكربت دقايق (curl ملوش timeout افتراضي للرد).` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[curl -d "{"name":"ali"}" -H 'Content-Type: application/json' URL]] والسيرفر بيرد إن الـ JSON غلط. شوف curl استلم إيه فعلًا بـ [[echo "{"name":"ali"}"]]، وصلّحه.`, done: R`[[echo]] طبع [[{name:ali}]]: الشيل شال علامات التنصيص اللي جوه قبل ما curl يشوفها. بـ single quotes [[echo '{"name":"ali"}']] طبع [[{"name":"ali"}]] زي ما هو، فالصح [[curl -d '{"name":"ali"}' ...]].`, sol: R`~~~bash
echo "{"name":"ali"}"
echo '{"name":"ali"}'
curl -s -d "{"name":"ali"}" -H 'Content-Type: application/json' 127.0.0.1:8002/
curl -s -d '{"name":"ali"}' -H 'Content-Type: application/json' 127.0.0.1:8002/
~~~

~~~text الناتج (اتجرّب على سيرفر تجربة صغير بيرد بـ 400 لو الـ JSON غلط)
{name:ali}
{"name":"ali"}
{"error":"invalid JSON: {name:ali}"}
{"ok":true}
~~~

**ليه كده:** الشيل بيقرا [[ "{"name":"ali"}" ]] كده: تنصيص بيتقفل عند أول [["]] جوه، فبقى [[{]] + [[name]] + [[:]] + [[ali]] + [[}]] ملزوقين من غير علامات تنصيص. curl استلم [[{name:ali}]] وده مش JSON. بين [[' ']] الشيل مبيلمسش أي حرف، فالـ [["]] بتوصل زي ما هي.

**الغلطة الشائعة:** محتاج متغير جوه الـ JSON فترجع لـ [["]]: الأسلم [[jq -n --arg n "$NAME" '{name:$n}']] يبني الـ JSON ويهرّب أي حرف غريب في الاسم، وتبعته بـ [[-d @-]].` },
          ],
          deep: {
            why: "عشان تكلّم أي موقع أو API من الترمنال من غير متصفح: تجرب الـ API بتاعك قبل ما الـ frontend يبقى جاهز، وتتأكد إن الموقع شغال من السيرفر نفسه، وتنزّل ملفات.",
            how: R`[[curl]] بيعمل بالظبط اللي المتصفح بيعمله لما تفتح لينك: يبني طلب HTTP، ويبعته، ويستلم الرد. بس بدل ما يرسم الصفحة، بيطبع الرد نص زي ما هو.

الافتراضي إنه يبعت GET ويطبع البودي بس. وبالاختيارات بتتحكم في كل جزء من الطلب: [[-X]] نوع الطلب (POST أو PUT أو DELETE)، و [[-H]] تضيف header، و [[-d]] تبعت بيانات في البودي، ولما تستخدمها curl بيحوّل الطلب لـ POST لوحده.

وفي الرد: [[-i]] يوريك الـ status والـ headers قبل البودي، و [[-I]] يوريك الـ headers بس. و [[-L]] مهمة جدًا: لو الموقع بيحوّلك لعنوان تاني (301)، curl مش بيتبعه لوحده، فهتلاقي رد قصير فيه «Moved» أو فاضي بدل الصفحة الحقيقية. [[-L]] بيخليه يتبع التحويل زي المتصفح.

و [[-s]] بيخفي شريط التحميل، و [[-f]] بيخليه «يفشل» لو الرد 4xx أو 5xx، ودي مفيدة في السكربتات عشان تعرف إن فيه مشكلة.`,
            when: "تجرب API بتاعك: [[curl -i localhost:3000/api/users]]. تتأكد من السيرفر إن التطبيق شغال قبل ما تلوم Nginx. health check في سكربت: [[curl -fsS url > /dev/null]].",
            mistakes: R`نسيان [[-L]] مع موقع بيعمل redirect، فتفتكر إنه مش شغال. وعلامات التنصيص في الـ JSON: بره حط single quote وجوه double quote: [['{"name":"test"}']]، وإلا الشيل هيلخبطهم.`
          },
          teach: R`## [[curl]] بيعمل طلب HTTP ويطبع الرد زي ما هو

[[curl]] = client URL. بتديله عنوان، فيبعت طلب للسيرفر ده ويطبع اللي رجع على الشاشة نص. كل الأوامر تحت اتشغّلت على أوبونتو 24.04 جوه Docker (curl 8.5.0)، والـ API بتاع POST كان سيرفر Python صغير شغال على بورت 3000 جوه نفس الـ container.

---

## ١. [[curl https://api.github.com/users/octocat]]

من غير أي flag، curl بيبعت **GET** (يعني «هاتلي») ويطبع البودي:

~~~text الناتج (مختصر)
{
  "login": "octocat",
  "id": 583231,
  "name": "The Octocat",
  "public_repos": 8,
  "followers": 24448,
  "created_at": "2011-01-25T18:44:36Z",
  ...
}
~~~

ده JSON، الصيغة اللي أغلب الـ APIs بترد بيها: [["مفتاح": قيمة]] جوه [[{ }]].

> لو الناتج رايح لـ pipe أو ملف، curl بيطبع على الـ stderr جدول تقدّم ([[% Total % Received ...]]). [[-s]] (silent) بيخفيه، عشان كده هتلاقيها في كل سكربت.

---

## ٢. [[curl -I https://google.com]]

[[-I]] (كابيتال، من head) يعني «ابعت طلب HEAD»: السيرفر يرد بالـ headers بس من غير الصفحة.

~~~text الناتج (أول السطور)
HTTP/2 301
location: https://www.google.com/
content-type: text/html; charset=UTF-8
date: Tue, 06 Oct 2026 08:23:37 GMT
server: gws
content-length: 220
~~~

| السطر | معناه |
|---|---|
| [[HTTP/2 301]] | بروتوكول HTTP/2، والـ status code [[301]] = «اتنقل على طول» |
| [[location:]] | العنوان الجديد اللي المفروض تروحله |
| [[content-type:]] | نوع البودي |
| [[content-length: 220]] | حجم البودي بالبايت |

يعني [[google.com]] مش الصفحة نفسها، ده تحويل لـ [[www.google.com]]. ومع [[-L]] (location) curl بيمشي ورا التحويل:

~~~bash
curl -sIL https://google.com | grep -iE '^(HTTP|location)'
~~~

~~~text الناتج
HTTP/2 301
location: https://www.google.com/
HTTP/2 200
~~~

طلبين: الأول رجّع 301، والتاني على العنوان الجديد رجّع [[200]] (تمام).

---

## ٣. طلب POST بـ JSON

~~~bash
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"test"}'
~~~

نفكّه حتة حتة:

| الحتة | معناها |
|---|---|
| [[-X POST]] | نوع الطلب (method): POST يعني «خد البيانات دي» |
| [[http://localhost:3000/api/users]] | [[localhost]] جهازك نفسه، و [[3000]] البورت، و [[/api/users]] المسار |
| [[-H "Content-Type: application/json"]] | header بيقول للسيرفر «البودي ده JSON» |
| [[-d '{"name":"test"}']] | البيانات (data) اللي في البودي |

السيرفر التجريبي بيرجّع اللي وصله:

~~~text الناتج
{"received": {"name": "test"}, "content_type": "application/json"}
~~~

ولو عايز تشوف اللي curl بعته فعلًا، [[-v]] (verbose) بيطبع الطلب بـ [[>]] والرد بـ [[<]]:

~~~text curl -v (السطور المهمة)
> POST /api/users HTTP/1.1
> Host: localhost:3000
> User-Agent: curl/8.5.0
> Content-Type: application/json
> Content-Length: 15
<
< HTTP/1.0 201 Created
< Content-Type: application/json
~~~

[[Content-Length: 15]] هو طول [[{"name":"test"}]] بالظبط. و [[201 Created]] رد السيرفر.

### ليه single quotes بره و double جوه؟

الـ JSON لازم يكون فيه [["]]. لو حطيته بين double quotes، الشيل هيفهم أول [["]] جوه إنها قفلة النص. الـ single quotes بتقول للشيل «متلمسش اللي جوايا»، فالـ [["]] توصل لـ curl زي ما هي.

---

## ٤. [[curl -o logo.png URL]]

[[-o]] (output) بيكتب الرد في ملف بدل الشاشة. جربناها على لوجو جوجل:

~~~text ls -l logo.png
-rw-r--r-- 1 root root 5969 Oct  6 08:23 logo.png
~~~

من غير [[-o]] كان هيطبع بايتات الصورة على الترمنال كلام ملخبط. و [[-O]] الكابيتال بيحفظ بنفس اسم الملف اللي في الرابط.

---

| flag | من | بيعمل |
|---|---|---|
| [[-I]] | head | الـ headers بس |
| [[-i]] | include | الـ headers وبعدها البودي |
| [[-L]] | location | امشي ورا التحويلات |
| [[-X]] | request | نوع الطلب |
| [[-H]] | header | زوّد header |
| [[-d]] | data | بودي (وبيخلي الطلب POST لوحده) |
| [[-o]] | output | احفظ في ملف |
| [[-s]] | silent | من غير شريط تقدّم |
| [[-f]] | fail | exit code مش صفر لو الرد 4xx أو 5xx |

> على الماك curl موجود بنفس الـ flags (من الـ man page). وعلى ويندوز 11 فيه [[C:\WINDOWS\system32\curl.exe]]، بس في Windows PowerShell 5.1 كلمة [[curl]] لوحدها alias لـ [[Invoke-WebRequest]] (جربناها: [[(Get-Alias curl).Definition]] طلّع [[Invoke-WebRequest]])، فاكتب [[curl.exe]]. في PowerShell 7 الـ alias ده مش موجود.

## flags تانية

السيرفر هنا برنامج python صغير على نفس الـ container (اسمه [[api.lab]]) بيرد بالطلب اللي وصله: الـ method والمسار والـ headers المهمة والـ body، فتشوف كل flag غيّر إيه في الطلب. وعلى بورت 8443 نفس السيرفر بـ HTTPS بشهادة self-signed:

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، curl 8.5.0، كيوزر ali)
ali@lab:~/x$ curl -s http://api.lab/hello
GET /hello
Host: api.lab
Accept: */*
ali@lab:~/x$ curl -v http://api.lab/hello 2>&1 | grep -E "^[*<>] (Connected|GET|Host|HTTP|Content-Length)"
* Connected to api.lab (127.0.0.1) port 80
> GET /hello HTTP/1.1
> Host: api.lab
< HTTP/1.1 200 OK
< Content-Length: 37
ali@lab:~/x$ curl -s -G -d q=bash -d page=2 http://api.lab/search
GET /search?q=bash&page=2
Host: api.lab
Accept: */*
ali@lab:~/x$ curl -s -G --data-urlencode "q=cats & dogs" http://api.lab/search
GET /search?q=cats+%26+dogs
Host: api.lab
Accept: */*
ali@lab:~/x$ curl -s -d "note=a+b&c" http://api.lab/save; curl -s --data-urlencode "note=a+b&c" http://api.lab/save
POST /save
Host: api.lab
Content-Type: application/x-www-form-urlencoded
Accept: */*
body: note=a+b&c
POST /save
Host: api.lab
Content-Type: application/x-www-form-urlencoded
Accept: */*
body: note=a%2Bb%26c
ali@lab:~/x$ curl -s --json "{\"name\":\"ali\"}" http://api.lab/users
POST /users
Host: api.lab
Content-Type: application/json
Accept: application/json
body: {"name":"ali"}
ali@lab:~/x$ echo "id,name" > users.csv; curl -s -F "file=@users.csv" -F "kind=import" http://api.lab/upload | tr -d "\r" | grep -v "^Host\|^Accept"
POST /upload
Content-Type: multipart/form-data; boundary=------------------------au4yii2S4SXWIDRBrVYNSp
body: --------------------------au4yii2S4SXWIDRBrVYNSp
Content-Disposition: form-data; name="file"; filename="users.csv"
Content-Type: application/octet-stream

id,name

--------------------------au4yii2S4SXWIDRBrVYNSp
Content-Disposition: form-data; name="kind"

import
--------------------------...
ali@lab:~/x$ curl -s -c jar.txt http://api.lab/login > /dev/null; grep session jar.txt | cut -f6,7
session	abc123
ali@lab:~/x$ curl -s -b jar.txt http://api.lab/profile
GET /profile
Host: api.lab
Cookie: session=abc123
Accept: */*
ali@lab:~/x$ curl -s -b "theme=dark" http://api.lab/profile | grep Cookie
Cookie: theme=dark
ali@lab:~/x$ curl -s -e "https://shop.lab/cart" http://api.lab/checkout | grep Referer
Referer: https://shop.lab/cart
ali@lab:~/x$ curl -s http://api.lab/gz/page | head -3; curl -s -H "Accept-Encoding: gzip" http://api.lab/gz/page | head -c 20 | od -c | head -1
GET /gz/page
Host: api.lab
Accept: */*
0000000 037 213  \b  \0 374 351   ,   k 002 377   s   w  \r   Q 320   O
ali@lab:~/x$ curl -s --compressed http://api.lab/gz/page | head -3
GET /gz/page
Host: api.lab
Accept: */*
ali@lab:~/x$ curl -s https://api.lab:8443/secure; echo "exit=$?"
exit=60
ali@lab:~/x$ curl -sS https://api.lab:8443/secure 2>&1 | head -1
curl: (60) SSL certificate problem: self-signed certificate
ali@lab:~/x$ curl -s -k https://api.lab:8443/secure
GET /secure
Host: api.lab:8443
Accept: */*
ali@lab:~/x$ curl -s -x http://api.lab:80 http://inside.invalid/page
GET http://inside.invalid/page
Host: inside.invalid
Accept: */*
ali@lab:~/x$ time curl -s http://api.lab/slow1 http://api.lab/slow2 | grep GET
GET /slow1
GET /slow2

real	0m2.113s
user	0m0.013s
sys	0m0.055s
ali@lab:~/x$ time curl -s -Z --parallel-immediate http://api.lab/slow1 http://api.lab/slow2 | grep GET
GET /slow1
GET /slow2

real	0m1.016s
user	0m0.004s
sys	0m0.014s
ali@lab:~/x$ time curl -sS --connect-timeout 2 http://192.0.2.1/; echo "exit=$?"
curl: (28) Failed to connect to 192.0.2.1 port 80 after 2002 ms: Timeout was reached

real	0m2.014s
user	0m0.003s
sys	0m0.011s
exit=28
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[curl -v]] | verbose: يطبع الاتصال ([[*]])، والطلب اللي راح ([[>]])، والرد ([[<]]) على الـ stderr. أول حاجة تعملها لما طلب مش شغال |
| [[curl -G -d q=bash -d page=2]] | [[-d]] لوحده بيعمل POST؛ [[-G]] يحوّله GET ويحط البيانات في الرابط ([[?q=bash&page=2]]) |
| [[curl --data-urlencode "q=cats & dogs"]] | يعمل encode للقيمة: المسافة [[+]] و [[&]] بقت [[%26]]. مع [[-d]] العادي [[a+b&c]] راحت زي ما هي فالسيرفر هيفهم [[+]] مسافة و [[&c]] حقل تاني |
| [[curl --json '{"name":"ali"}']] | POST بـ JSON في سطر: بيحط [[Content-Type: application/json]] و [[Accept: application/json]] لوحده (curl 7.82+) |
| [[curl -F "file=@users.csv" -F "kind=import"]] | form زي فورم رفع ملف في المتصفح ([[multipart/form-data]]): الـ [[@]] = ارفع محتوى الملف، والحقل التاني نص عادي |
| [[curl -c jar.txt]] | cookie jar: يحفظ الكوكيز اللي السيرفر بعتها ([[Set-Cookie]]) في ملف |
| [[curl -b jar.txt]] | يبعت الكوكيز من الملف، فالسيرفر شايفك «عامل login». و [[-b "theme=dark"]] يبعت كوكي تكتبها بإيدك |
| [[curl -e "https://shop.lab/cart"]] | referer: يقول للسيرفر «جاي من الصفحة دي». سيرفرات بترفض طلبات من غيره (أو بترجع 403) |
| [[curl --compressed]] | يطلب الرد مضغوط ويفكه لوحده. لو طلبت gzip بـ [[-H]] بس هتاخد bytes مضغوطة ([[037 213]] = بداية أي ملف gzip) |
| [[curl -k]] | insecure: يكمّل مع شهادة HTTPS مش موثوقة. من غيره exit 60 و [[self-signed certificate]]. للتجربة على سيرفرك بس، **مش** حل لمشكلة شهادة في production |
| [[curl -x http://api.lab:80]] | proxy: الطلب يروح للبروكسي، والبروكسي هو اللي يوصّل. السيرفر استلم الرابط كامل ([[GET http://inside.invalid/page]]) وده شكل الطلب لما بيعدي على proxy |
| [[curl -Z --parallel-immediate]] | يجيب الروابط مع بعض: طلبين كل واحد ثانية خلصوا في 1.0 ثانية بدل 2.0. [[--parallel-immediate]] يفتح الاتصالات فورًا بدل ما يستنى يشوف هل ينفع يستخدم اتصال واحد |
| [[curl --connect-timeout 2]] | أقصى وقت لفتح الاتصال بس. [[192.0.2.1]] مبيردش فوقف بعد 2002ms و exit 28. من غيره ممكن يستنى دقيقتين في سكربت |

## الخلاصة

[[curl URL]] = GET. [[-I]] تشوف الـ status والتحويل، و [[-L]] تمشي وراه، و [[-X]] و [[-H]] و [[-d]] تبني الطلب، و [[-o]] تحفظ.`,
          lines: [
            "اعمل طلب GET واطبع الرد (بيانات JSON عن يوزر في GitHub).",
            "[[-I]] الـ headers بس، من غير الصفحة.",
            "طلب POST ([[-X]])، معاه header بيقول «اللي باعته JSON» ([[-H]])، والبيانات نفسها ([[-d]] من data).",
            "نزّل ملف واحفظه باسم logo.png ([[-o]] من output)."
          ],
          sol: R`[[curl https://api.github.com/users/USERNAME]] (حط اسمك) بيرجّع JSON فيه [["login"]] و [["id"]] و [["name"]] و [["public_repos"]] و [["created_at"]]. ولو الاسم غلط هيرجّع [[{"message": "Not Found", ...}]]؛ الـ status هنا 404، بس curl مش بيعتبرها غلطة إلا لو زوّدت [[-f]].

و [[curl -I https://yoursite.com]] بيطبع الهيدرز بس: أولها [[HTTP/2 200]] وبعدين [[content-type]] و [[date]] وغيرهم. لو أول سطر [[HTTP/1.1 301 Moved Permanently]] ومعاه [[location:]]، يبقى الموقع بيحوّلك (غالبًا من http لـ https أو من غير www)؛ زوّد [[-L]] عشان curl يمشي ورا التحويل.`
        },
        {
          cmd: "ping",
          title: "السيرفر ده بيرد",
          desc: R`[[ping]] بيبعت رسالة صغيرة لجهاز تاني ويستنى الرد، فيجاوب على سؤالين: الجهاز ده بيرد؟ والاتصال سريع ولا بطيء؟ الوقت بيظهر في كل سطر بالـ ms (جزء من ألف من الثانية)؛ أقل من 50 ممتاز.

[[-c 4]] (من count) يبعت ٤ مرات ويقف ويطبع ملخص فيه نسبة الرسايل اللي ضاعت (packet loss). من غيرها على لينكس هيفضل شغال لحد Ctrl+C. ولو اشتغل بالدومين، يبقى كمان الـ DNS شغال، لأنه بيحوّل الاسم لـ IP الأول ويطبعه.

مفيش رد مش معناه إن السيرفر واقع: سيرفرات وفايروولات كتير بتقفل ping عن قصد. اتأكد بـ [[curl]] أو [[nc -zv]].`,
          example: "ping -c 4 google.com",
          try: "اعمل ping على IP السيرفر بتاعك وشوف الـ time.",
          ref: [
            { t: R`ping(8)`, url: "https://man7.org/linux/man-pages/man8/ping.8.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[ping -c 4 127.0.0.1]] واقرا آخر سطرين.`, done: R`الأمر بيقف لوحده بعد ٤ ردود، وآخر سطرين: [[4 packets transmitted, 4 received, 0% packet loss]] وسطر [[rtt min/avg/max/mdev]] بأرقام صغيرة جدًا (أقل من ملّي ثانية) لأنك بتكلّم جهازك.`, sol: R`~~~bash
ping -c 4 127.0.0.1
~~~

~~~text الناتج (اتجرّب)
PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.
64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.139 ms
64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.042 ms
64 bytes from 127.0.0.1: icmp_seq=3 ttl=64 time=0.033 ms
64 bytes from 127.0.0.1: icmp_seq=4 ttl=64 time=0.072 ms

--- 127.0.0.1 ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3052ms
rtt min/avg/max/mdev = 0.033/0.071/0.139/0.041 ms
~~~

**ليه كده:** [[-c 4]] = ٤ محاولات ويقف (على لينكس من غيره بيفضل شغال لحد Ctrl+C). [[icmp_seq]] رقم المحاولة، [[time]] وقت الرحلة رايح جاي. آخر سطرين الملخص: اتبعت ٤ ووصل ٤ و 0% فقد، و [[rtt]] أقل/متوسط/أكبر/تذبذب بالملّي ثانية. أرقام زي 0.07 ms لأن الطلب مخرجش من الجهاز أصلًا.

**على ويندوز (من الدوكيومنتيشن):** [[ping]] بتاع ويندوز بيقف بعد ٤ لوحده، والعدد بـ [[-n]] مش [[-c]].

**الغلطة الشائعة:** سيرفر مبيردش على ping فتقول «واقع»: سيرفرات كتير وخدمات cloud بتقفل ICMP بالـ firewall وهي شغالة عادي. افحص الخدمة نفسها ([[curl]] أو [[ssh]]).` },
            { lvl: 'تطبيق', t: R`ملف [[hosts.txt]] فيه ٣ أسماء أو IPs (منهم [[127.0.0.1]] واسم غلط زي [[no.such.host.invalid]]). لكل واحد: [[ping -c 1 -W 2 HOST >/dev/null]] واطبع up أو down وكود الخروج.`, done: R`[[127.0.0.1]] بيطلع up على طول بكود 0. والاسم الغلط بيطلع down بكود 2 (مش عارف يحوّل الاسم لـ IP)، وده غير كود 1 اللي بيطلع لما الجهاز موجود بس مبيردش. يعني الكود بيقولك المشكلة في الـ DNS ولا في السيرفر.`, sol: R`~~~bash
printf '127.0.0.1\nno.such.host.invalid\n192.0.2.10\n' > hosts.txt
while read -r h; do
  ping -c 1 -W 2 "$h" >/dev/null 2>&1
  rc=$?
  if (( rc == 0 )); then s=up; else s=down; fi
  echo "$h $s (exit $rc)"
done < hosts.txt
~~~

~~~text الناتج (اتجرّب)
127.0.0.1 up (exit 0)
no.such.host.invalid down (exit 2)
192.0.2.10 down (exit 1)
~~~

~~~text الرسالة لكل واحد من غير التحويل
$ ping -c 1 -W 2 no.such.host.invalid; echo $?
ping: no.such.host.invalid: Name or service not known
2
$ ping -c 1 -W 2 192.0.2.10; echo $?
PING 192.0.2.10 (192.0.2.10) 56(84) bytes of data.

--- 192.0.2.10 ping statistics ---
1 packets transmitted, 0 received, 100% packet loss, time 0ms

1
~~~

**ليه كده:** [[-W 2]] = استنى الرد ثانيتين بالكتير. [[192.0.2.10]] عنوان محجوز للأمثلة، الاسم اتحوّل لـ IP عادي بس محدش رد، فالكود 1. الاسم الـ [[.invalid]] محجوز إنه ميتحلّش أبدًا، فـ ping ملقاش IP أصلًا وخرج 2 من غير ما يبعت حاجة. [[rc=$?]] على طول بعد ping عشان الـ [[if]] ميضيّعهوش.

**الغلطة الشائعة:** [[if ping ...; then up; else down; fi]] من غير ما تفرّق بين 1 و 2: كل مشكلة DNS هتبان كأنها «السيرفر واقع» وتدوّر في المكان الغلط.` },
            { lvl: 'تحدي', t: R`[[ping-log.sh]] بيعمل [[ping -c 5 -q]] لكل host في [[hosts.txt]] ويكتب سطر CSV: الوقت، والـ host، ونسبة الفقد، ومتوسط الوقت (بـ [[awk]] من آخر سطرين). وشغّله كل دقيقة بـ [[watch -n 60]] أو لوب.`, done: R`[[head -3 ping.csv]]: أول سطر عناوين ([[time,host,loss,avg]])، وبعده سطور زي [[...,127.0.0.1,0,0.045]]. والـ host اللي مبيردش خالص بيطلع loss 100 والمتوسط فاضي (لأن ping مبيطبعش سطر rtt أصلًا لما مفيش ولا رد)، والسكربت ميقعش بسببه.`, sol: R`~~~bash ping-log.sh
#!/usr/bin/env bash
# ping-log.sh [hosts.txt] [ping.csv]: سطر CSV لكل host: الوقت، الاسم، نسبة الفقد، متوسط الوقت
hosts="$__{1:-hosts.txt}" csv="$__{2:-ping.csv}"
[[ -s "$csv" ]] || echo "time,host,loss,avg" > "$csv"
while read -r h; do
  [[ -z "$h" || "$h" == \#* ]] && continue
  out=$(ping -c 5 -q -W 2 "$h" 2>&1)
  loss=$(awk -F', ' '/packet loss/ { sub(/%.*/, "", $3); print $3 }' <<<"$out")
  avg=$(awk -F'/' '/^rtt/ { print $5 }' <<<"$out")
  echo "$(date +%FT%T),$h,$__{loss:-100},$avg" >> "$csv"
done < "$hosts"
~~~

~~~text الناتج (اتجرّب: تشغيلتين ورا بعض)
$ ping -c 5 -q 127.0.0.1 | tail -2
5 packets transmitted, 5 received, 0% packet loss, time 4097ms
rtt min/avg/max/mdev = 0.026/0.036/0.049/0.008 ms
$ ping -c 2 -q -W 1 192.0.2.10 | tail -2
2 packets transmitted, 0 received, 100% packet loss, time 1021ms

$ ./ping-log.sh; ./ping-log.sh; cat ping.csv
time,host,loss,avg
2026-12-23T11:05:42,127.0.0.1,0,0.038
2026-12-23T11:05:42,no.such.host.invalid,100,
2026-12-23T11:05:48,192.0.2.10,100,
2026-12-23T11:05:52,127.0.0.1,0,0.042
2026-12-23T11:05:53,no.such.host.invalid,100,
2026-12-23T11:05:59,192.0.2.10,100,
~~~

**ليه كده:** [[-q]] بيطبع الملخص بس. سطر الفقد متقسّم بـ [[, ]]، فالحقل التالت [[0% packet loss]] و [[sub(/%.*/, "")]] بيشيل كل حاجة من [[%]] لآخره فيفضل الرقم. سطر الـ rtt متقسّم بـ [[/]]: الحقل الخامس هو المتوسط. لما مفيش ولا رد، ping مبيطبعش سطر rtt خالص فـ [[avg]] فاضي، والاسم الغلط مبيطبعش حتى سطر الفقد فـ [[$__{loss:-100}]] بيحط 100. سطر العناوين بيتكتب مرة واحدة بس ([[-s]] = الملف موجود ومش فاضي). للتكرار كل دقيقة: [[while :; do ./ping-log.sh; sleep 60; done]].

**الغلطة الشائعة:** تقرا المتوسط بـ [[cut -d/ -f5]] على الناتج كله: هياخد الحقل الخامس من سطور تانية فيها [[/]] أو يطبع حاجة غلط لما سطر rtt مش موجود. [[awk '/^rtt/']] بيشتغل على السطر الصح بس.` },
          ],
          deep: {
            why: "أبسط سؤال في الشبكات: الجهاز ده بيرد عليا؟ وقد إيه الاتصال سريع؟",
            how: R`[[ping]] بيبعت رسالة صغيرة جدًا للجهاز التاني بتقول «انت موجود؟»، والجهاز بيرد «أيوه». و [[ping]] بيقيس الوقت من ساعة ما بعت لحد ما الرد وصل، وده اللي بيظهر في الآخر بالـ ms (جزء من ألف من الثانية).

أقل من 50ms ممتاز. 100 لـ 200 عادي لسيرفر في قارة تانية. أكتر من كده والاتصال بطيء. ولو فيه رسايل مرجعتش خالص، ده اسمه packet loss، والنسبة بتظهر في الآخر.

وأول حاجة [[ping]] بيعملها إنه يحوّل الدومين لـ IP، فلو اشتغل، بتعرف كمان إن الـ DNS شغال.

و [[-c 4]] بيوقفه بعد ٤ مرات. من غيره هيفضل شغال لحد Ctrl+C.`,
            when: "النت واقع؟ جرّب [[ping google.com]]. الدومين بيشاور على IP صح؟ [[ping]] بيطبعه في أول سطر. الاتصال بسيرفرك بطيء ولا لأ.",
            mistakes: "إنك تفتكر السيرفر واقع عشان [[ping]] مبيردش. سيرفرات وفايروولات كتير بتقفل الـ ping عن قصد، والسيرفر شغال عادي. اتأكد بطريقة تانية: [[curl]] للموقع، أو [[nc -zv]] للبورت."
          },
          teach: R`## [[ping]] بيسأل جهاز «انت موجود؟» ويقيس الرد خد قد إيه

سطر واحد: [[ping -c 4 google.com]]. اتشغّل على أوبونتو 24.04 جوه Docker (باكدج [[iputils-ping]]، لأنه مش جاي في صورة Docker الصغيرة).

---

## ١. الحتت

| الحتة | معناها |
|---|---|
| [[ping]] | ابعت رسالة ICMP echo request (رسالة صغيرة نوعها «رد عليا») |
| [[-c 4]] | count: ابعت ٤ بس واقف |
| [[google.com]] | الجهاز اللي بنسأله (اسم أو IP) |

---

## ٢. الناتج سطر سطر

~~~text الناتج
PING google.com (142.250.74.78) 56(84) bytes of data.
64 bytes from 142.250.74.78: icmp_seq=1 ttl=63 time=115 ms
64 bytes from 142.250.74.78: icmp_seq=2 ttl=63 time=45.0 ms
64 bytes from 142.250.74.78: icmp_seq=3 ttl=63 time=68.8 ms
64 bytes from 142.250.74.78: icmp_seq=4 ttl=63 time=215 ms

--- google.com ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3003ms
rtt min/avg/max/mdev = 44.977/110.826/214.978/65.123 ms
~~~

### أول سطر

[[(142.250.74.78)]] ده الـ IP اللي الاسم اتحوّل له. يعني قبل أي رسالة، ping سأل الـ DNS ونجح. و [[56(84) bytes]]: 56 بايت بيانات، و 84 بعد ما يتزوّد عليهم header الـ ICMP (8) و header الـ IP (20).

### سطر لكل رد

| الحتة | معناها |
|---|---|
| [[64 bytes]] | حجم الرد (56 + 8 header) |
| [[icmp_seq=1]] | رقم الرسالة. لو رقم ناقص في النص، الرسالة دي ضاعت |
| [[ttl=63]] | time to live: عداد بيقل ١ مع كل راوتر في الطريق |
| [[time=45.0 ms]] | الرحلة رايح جاي بالمللي ثانية (ms = جزء من ألف من الثانية) |

### الملخص

[[0% packet loss]] كل الرسايل رجعت. و [[rtt]] (round-trip time): أقل وقت 44.977، والمتوسط 110.826، والأكبر 214.978، و [[mdev]] قد إيه الأرقام بتتهز حوالين المتوسط.

> الأرقام هنا متلخبطة (من 45 لـ 215) لأن الطلب طالع من container جوه VM على لابتوب على واي فاي. على اتصال سلكي هادي بتبقى قريبة من بعض.

---

## ٣. من غير [[-c]]

على لينكس والماك ping بيفضل يبعت كل ثانية لحد ما تدوس Ctrl+C، وبعدها يطبع نفس الملخص. وعلى ويندوز [[ping]] بيبعت ٤ لوحده، والعدد بيتحدد بـ [[-n]] مش [[-c]]:

| النظام | ٤ مرات | لحد ما توقفه |
|---|---|---|
| لينكس | [[ping -c 4 host]] | [[ping host]] |
| الماك | [[ping -c 4 host]] | [[ping host]] |
| ويندوز | [[ping host]] | [[ping -t host]] |

(الماك وويندوز من الـ docs.)

---

## الخلاصة

[[ping -c 4 host]]: لو رجع [[0% packet loss]] الجهاز بيرد والـ DNS شغال، والـ [[time]] بيقولك الاتصال سريع ولا لأ. ولو [[100% packet loss]]، مش شرط السيرفر واقع: ممكن الفايروول قافل ICMP، فجرّب [[curl -I]].`,
          lines: ["ابعت ٤ رسايل ([[-c 4]]) لـ google.com واعرف بيرد في قد إيه."],
          sol: R`هتشوف سطر لكل رد: [[64 bytes from 203.0.113.10: icmp_seq=1 ttl=54 time=38.2 ms]]. الـ time هو وقت الرحلة رايح جاي بالملّي ثانية، وكل ما السيرفر أبعد جغرافيًا الرقم بيزيد. وفي الآخر ملخص فيه [[0% packet loss]] و [[min/avg/max]].

من غير [[-c 4]] على لينكس هيفضل شغال لحد Ctrl+C. ولو مفيش ولا رد ([[100% packet loss]]) مش شرط السيرفر واقع: firewalls وشركات cloud كتير بتقفل ICMP. اتأكد بطريقة تانية زي [[nc -zv IP 22]] أو [[curl -I]].`
        },
        {
          cmd: "ss / lsof",
          title: "مين ماسك البورت",
          desc: R`لما تشغّل تطبيقك ويقولك [[EADDRINUSE]] أو «Address already in use»، يبقى فيه برنامج تاني ماسك البورت، لأن النظام بيسمح لبرنامج واحد بس على البورت. الأمرين دول بيقولولك مين.

[[ss -tulpn]] كل البورتات اللي فيها برامج بتسمع: [[-t]] اتصالات TCP، و [[-u]] UDP، و [[-l]] اللي بتسمع بس (listening)، و [[-p]] اسم البرنامج ورقمه، و [[-n]] الأرقام زي ما هي. ومع [[| grep 3000]] تسيب البورت اللي يهمك. شغّله بـ [[sudo]]، وإلا اسم البرنامج مش هيظهر للبرامج اللي مش بتاعتك.

[[lsof -i :3000]] (من list open files) بيقولك مين ماسك بورت معين، وده الموجود على الماك. وبعدها توقفه بـ [[kill]] والـ PID.`,
          example: R`sudo ss -tulpn
sudo ss -tulpn | grep 3000
lsof -i :3000`,
          try: "شغّل [[python3 -m http.server 3000]] واعرف الـ PID بتاعه من البورت.",
          ref: [
            { t: R`ss(8)`, url: "https://man7.org/linux/man-pages/man8/ss.8.html" },
            { t: R`lsof(8)`, url: "https://manpages.ubuntu.com/manpages/noble/man8/lsof.8.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[python3 -m http.server 8000 &]]، وبعدين [[ss -tlnp | grep 8000]] وقارن الرقم بـ [[echo $!]].`, done: R`سطر فيه [[LISTEN]] و [[0.0.0.0:8000]] وفي آخره [[users:(("python3",pid=...]] بنفس الرقم اللي طبعه [[echo $!]]. (من غير sudo [[ss]] بيوريك اسم البرنامج للبرامج بتاعتك انت بس.)`, sol: R`~~~bash
python3 -m http.server 8000 > /dev/null 2>&1 &
echo $!
ss -tlnp | grep 8000
~~~

~~~text الناتج (اتجرّب)
4459
LISTEN 0      5            0.0.0.0:8000      0.0.0.0:*    users:(("python3",pid=4459,fd=3))
~~~

**ليه كده:** [[-t]] TCP، [[-l]] اللي سامع (LISTEN) بس، [[-n]] أرقام البورتات من غير ما يحوّلها لأسامي (8000 مش [[irdmi]])، [[-p]] البرنامج. [[0.0.0.0:8000]] = سامع على كل الكروت، و [[fd=3]] رقم الملف المفتوح جوه البرنامج. الرقم 4459 هو نفس [[$!]].

**الغلطة الشائعة:** من غير sudo، [[ss -p]] بيسيب عمود البرنامج فاضي لأي حاجة مش بتاعتك (زي sshd)، فتفتكر «مفيش حد على البورت ده». البورت ظاهر، الاسم بس اللي مستخبي.` },
            { lvl: 'تطبيق', t: R`«Address already in use»: والسيرفر اللي فات شغال، شغّل [[python3 -m http.server 8000]] تاني في ترمنال تاني. اقرا الغلطة، ولاقي رقم الأول بـ [[lsof -t -i :8000]] واقفله.`, done: R`التاني بيقع وآخر سطر فيه [[Address already in use]] (Errno 98). [[lsof -t -i :8000]] بيطبع رقم واحد بس من غير جدول (عشان تحطه في [[kill $(...)]] على طول). وبعد الـ kill [[ss -tln | grep -c ':8000 ']] بيطبع 0.`, sol: R`~~~bash
python3 -m http.server 8000 2>&1 | tail -1      # والأول لسه شغال
lsof -i :8000
lsof -t -i :8000
kill $(lsof -t -i :8000); sleep 0.5; ss -tln | grep -c ':8000 '
~~~

~~~text الناتج (اتجرّب)
OSError: [Errno 98] Address already in use
COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
python3 4459  ali    3u  IPv4 136262      0t0  TCP *:8000 (LISTEN)
4459
0
~~~

**ليه كده:** بورت واحد ميسمعش عليه غير برنامج واحد على نفس العنوان، فالتاني وقع بـ Errno 98. [[lsof -i :8000]] جدول بكل اللي فاتح البورت، و [[-t]] (terse) الأرقام بس، سطر لكل رقم، فينفع جوه [[kill $(...)]]. و [[grep -c ':8000 ']] بالمسافة عشان ميعدّش [[:80001]] أو [[:8000x]]، وطلع 0 = البورت فضي.

**الغلطة الشائعة:** [[kill -9]] على طول: السيرفر ميلحقش يقفل الاتصالات والملفات. [[kill]] العادي (TERM) الأول، و [[-9]] لو فضل عايش بعد ثواني.` },
            { lvl: 'تحدي', t: R`سكربت [[port-check.sh PORT]]: يقول البورت فاضي ويخرج 0، أو مين ماسكه (اسم البرنامج والـ PID) ويخرج 1، ويقول كمان هو سامع على [[0.0.0.0]] (أي حد على الشبكة يوصله) ولا على [[127.0.0.1]] بس.`, done: R`سيرفر بـ [[python3 -m http.server 8001 --bind 127.0.0.1]] السكربت بيقول «محلي بس» و [[python3]]، وعلى 8000 من غير [[--bind]] بيقول «مفتوح للشبكة»، وعلى بورت فاضي [[echo $?]] = 0. و [[ss -tln]] بيأكد: [[127.0.0.1:8001]] و [[0.0.0.0:8000]].`, sol: R`~~~bash port-check.sh
#!/usr/bin/env bash
# port-check.sh PORT: فاضي (0) ولا مين ماسكه (1) وسامع على إيه
port="$__{1:?usage: port-check.sh PORT}"
[[ "$port" =~ ^[0-9]+$ ]] || { echo "رقم بورت غلط: $port" >&2; exit 2; }
lines=$(ss -tlnpH "sport = :$port")
if [[ -z "$lines" ]]; then
  echo "البورت $port فاضي"
  exit 0
fi
while read -r _ _ _ local _ users; do
  addr="$__{local%:*}"
  prog=$(grep -o '"[^"]*",pid=[0-9]*' <<<"$users" | head -1 | tr -d '"' | sed 's/,pid=/ (pid /; s/$/)/')
  case "$addr" in
    127.0.0.1|\[::1\]) where="محلي بس" ;;
    0.0.0.0|\[::\]|\*) where="مفتوح للشبكة" ;;
    *)                 where="على $addr بس" ;;
  esac
  echo "البورت $port مع $__{prog:-برنامج مش بتاعك (جرّب sudo)}: $where ($local)"
done <<<"$lines"
exit 1
~~~

~~~text الناتج (اتجرّب: 8000 من غير --bind و 8001 بـ --bind 127.0.0.1)
$ ./port-check.sh 8001; echo $?
البورت 8001 مع python3 (pid 4483): محلي بس (127.0.0.1:8001)
1
$ ./port-check.sh 8000; echo $?
البورت 8000 مع python3 (pid 4482): مفتوح للشبكة (0.0.0.0:8000)
1
$ ./port-check.sh 8009; echo $?
البورت 8009 فاضي
0
$ ./port-check.sh 22; echo $?
البورت 22 مع برنامج مش بتاعك (جرّب sudo): مفتوح للشبكة (0.0.0.0:22)
البورت 22 مع برنامج مش بتاعك (جرّب sudo): مفتوح للشبكة ([::]:22)
1
$ ./port-check.sh abc; echo $?
رقم بورت غلط: abc
2
$ ss -tln | grep -E ':800[01] '
LISTEN 0      5          127.0.0.1:8001      0.0.0.0:*
LISTEN 0      5            0.0.0.0:8000      0.0.0.0:*
~~~

**ليه كده:** [[ss]] عنده فلتر خاص بيه: [[sport = :8000]] = البورت المحلي بالظبط، فمش محتاج [[grep]] اللي ممكن يلقط 80001. [[-H]] من غير سطر العناوين. [[read -r _ _ _ local _ users]] بياخد العمود الرابع (العنوان:البورت) والباقي في [[users]]، و [[$__{local%:*}]] بيشيل آخر [[:]] وما بعدها، فبيشتغل مع IPv6 زي «[::]:22» كمان. البورت 22 طالع مرتين: سطر IPv4 وسطر IPv6.

**الغلطة الشائعة:** تقسم بـ [[cut -d: -f1]]: عنوان IPv6 فيه [[:]] كتير فبيتقطع غلط. شيل **آخر** [[:]] بس.` },
          ],
          mac: ["diff", "مفيش [[ss]] على الماك، استخدم [[lsof -i :3000]]."],
          deep: {
            why: "الرسالة «EADDRINUSE» أو «Address already in use» معناها إن فيه برنامج تاني ماسك البورت اللي تطبيقك عايزه. محتاج تعرف مين، عشان توقفه.",
            how: R`لما برنامج يبدأ يستقبل اتصالات، بيطلب من النظام «احجزلي بورت 3000». والنظام بيسمح لبرنامج واحد بس على نفس البورت، عشان لما يجي اتصال يعرف يوديه لمين. عشان كده التاني بيفشل.

[[ss]] بيقرا جدول الاتصالات من النظام نفسه. والاختيارات: [[-t]] اتصالات TCP (المواقع وقواعد البيانات)، و [[-u]] UDP، و [[-l]] اللي بتسمع بس (listening، يعني مستنية حد يكلّمها)، و [[-p]] اسم البرنامج ورقمه، و [[-n]] الأرقام زي ما هي بدل أسامي البورتات.

و [[lsof]] اسمه list open files. في لينكس الاتصالات بتتعامل كأنها ملفات، فـ [[lsof -i :3000]] معناها «مين فاتح ملف من نوع اتصال على بورت 3000».`,
            when: "EADDRINUSE وانت بتشغّل مشروعك. تتأكد إن تطبيقك شغال وبيسمع فعلًا على البورت. تعرف إيه البورتات المفتوحة على سيرفرك.",
            mistakes: "تشغيله من غير [[sudo]]، فعمود اسم البرنامج يطلع فاضي للبرامج اللي مش بتاعتك. استخدم [[sudo ss -tulpn]]."
          },
          teach: R`## مين ماسك البورت؟ [[ss]] بيعرض الكل و [[lsof]] بيسأل عن بورت واحد

جربنا على أوبونتو 24.04 جوه Docker: شغّلنا [[python3 -m http.server 3000]] (سيرفر ملفات صغير جاي مع Python) في الخلفية، وبعدين سألنا مين على 3000. وشغّلنا كمان SSH على 22 و 2222 عشان اللستة يبقى فيها أكتر من سطر.

---

## الأول: الغلطة اللي بتجيبك هنا

لما حاولنا نشغّل سيرفر تاني على نفس البورت:

~~~text الناتج
    self.socket.bind(self.server_address)
OSError: [Errno 98] Address already in use
~~~

[[bind]] يعني «احجز البورت ده». و Node بيقول نفس الكلام باسم [[EADDRINUSE]] (Error ADDRess IN USE).

---

## ١. [[sudo ss -tulpn]]

[[ss]] = socket statistics. والحروف بعد الشرطة كل واحد لوحده:

| الحرف | من | معناه |
|---|---|---|
| [[t]] | tcp | اتصالات TCP (المواقع وقواعد البيانات و SSH) |
| [[u]] | udp | اتصالات UDP (DNS مثلًا) |
| [[l]] | listening | اللي بتسمع بس، مستنية حد يكلّمها |
| [[p]] | processes | اسم البرنامج والـ PID |
| [[n]] | numeric | [[22]] بدل [[ssh]] و IP بدل اسم |

~~~text الناتج
Netid State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
tcp   LISTEN 0      128          0.0.0.0:2222      0.0.0.0:*    users:(("sshd",pid=3827,fd=3))
tcp   LISTEN 0      5            0.0.0.0:3000      0.0.0.0:*    users:(("python3",pid=3955,fd=3))
tcp   LISTEN 0      128          0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=3825,fd=3))
tcp   LISTEN 0      128             [::]:22           [::]:*    users:(("sshd",pid=3825,fd=4))
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[Netid]] | tcp ولا udp |
| [[State]] | [[LISTEN]] مستني اتصالات |
| [[Recv-Q]] و [[Send-Q]] | لبرنامج بيسمع: Send-Q أقصى طابور اتصالات مستنية (python حاطه 5، و sshd حاطه 128) |
| [[Local Address:Port]] | سامع فين. [[0.0.0.0]] كل الـ IPs بتاعة الجهاز (IPv4)، و [[[::]]] نفس الكلام لـ IPv6، و [[127.0.0.1]] لو كان هيبقى من الجهاز نفسه بس |
| [[Peer Address:Port]] | الطرف التاني. [[*]] يعني أي حد |
| [[users:(("python3",pid=3955,fd=3))]] | اسم البرنامج، ورقمه [[pid]]، و [[fd=3]] رقم الملف المفتوح جوه البرنامج للبورت ده |

---

## ٢. ليه [[sudo]]؟

جربنا السيرفر شغال كـ root، واليوزر العادي [[ali]] سأل:

~~~text ss -tulpn | grep 3000 (من غير sudo)
tcp   LISTEN 0      5            0.0.0.0:3000      0.0.0.0:*
~~~

~~~text sudo ss -tulpn | grep 3000
tcp   LISTEN 0      5            0.0.0.0:3000      0.0.0.0:*    users:(("python3",pid=3764,fd=3))
~~~

البورت ظاهر في الحالتين، بس جزء [[users:]] بيختفي لو البرنامج مش بتاعك. لينكس مش بيوري يوزر عادي تفاصيل عمليات يوزر تاني.

---

## ٣. [[| grep 3000]]

[[|]] (pipe) بيبعت ناتج [[ss]] لـ [[grep]]، و [[grep 3000]] بيسيب السطور اللي فيها 3000 بس. فبيفضل سطر واحد بدل الجدول كله.

---

## ٤. [[lsof -i :3000]]

[[lsof]] = list open files. في لينكس البورتات المفتوحة بتتعامل كملفات، فـ [[-i]] (internet) معناها «الملفات اللي هي اتصالات شبكة»، و [[:3000]] على البورت ده بس.

~~~text الناتج
COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME
python3 3955 root    3u  IPv4 243516      0t0  TCP *:3000 (LISTEN)
~~~

| العمود | معناه |
|---|---|
| [[COMMAND]] | اسم البرنامج |
| [[PID]] | رقمه، وده اللي هتدّيه لـ [[kill]] |
| [[USER]] | شغال باسم مين |
| [[FD]] | [[3u]]: الملف رقم 3، و [[u]] مفتوح قراية وكتابة |
| [[NAME]] | [[*:3000 (LISTEN)]] سامع على 3000 من أي IP |

ونفس مشكلة الصلاحيات، بس أوضح: [[ali]] من غير sudo على سيرفر root **مطلّعش ولا سطر**، وخرج بـ exit code 1. يعني [[lsof]] الفاضي مش معناه إن البورت فاضي. شغّله بـ [[sudo lsof -i :3000]].

---

## بعدها: وقّفه

~~~bash
kill 3955
~~~

[[kill]] بيبعت للبرنامج رسالة «اقفل» (درس [[kill]]).

مين على 3000 في كل نظام:

- لينكس: [[sudo ss -tulpn | grep 3000]] أو [[sudo lsof -i :3000]].
- الماك: [[sudo lsof -i :3000]]، ومفيش [[ss]] (من الـ man page).
- ويندوز (PowerShell): [[Get-NetTCPConnection -LocalPort 3000 -State Listen]]، والـ PID في عمود [[OwningProcess]] (جربناها على ويندوز 11 على بورت 135).

## الخلاصة

[[sudo ss -tulpn]] كل اللي بيسمع، و [[sudo lsof -i :PORT]] مين على بورت واحد. ومن غير sudo ممكن تشوف البورت من غير صاحبه، أو متشوفش حاجة خالص.`,
          lines: [
            "اعرض كل البورتات اللي فيها برامج بتسمع ([[-tulpn]]: tcp و udp و listening و processes و numbers).",
            R`نفس اللستة، والـ [[|]] بيبعتها لـ [[grep]] اللي بيسيب السطور اللي فيها 3000 بس. كده تعرف البرنامج اللي ماسك البورت ده من غير ما تدوّر في لستة طويلة، ولو مفيش ناتج يبقى محدش بيسمع عليه.`,
            "مين ماسك بورت 3000؟ بيطبع اسم البرنامج ورقمه."
          ],
          sol: R`[[sudo ss -tulpn | grep 3000]] بيطلع سطر زي [[tcp LISTEN 0 5 0.0.0.0:3000 0.0.0.0:* users:(("python3",pid=10481,fd=3))]]، والـ PID بعد [[pid=]]. و [[lsof -i :3000]] بيطلع جدول فيه [[python3 10481 ali 3u IPv4 ... TCP *:3000 (LISTEN)]]، والـ PID في العمود التاني.

لو [[ss]] طلّع السطر من غير جزء [[users:]]، يبقى نسيت sudo والعملية مش بتاعتك. ولو مطلعش حاجة خالص، اتأكد إن السيرفر لسه شغال في الترمنال التاني وإنه مطلّعش [[Address already in use]]. وعلى الماك مفيش ss، استخدم [[lsof -i :3000]].`
        },
        {
          cmd: "ssh",
          title: "ادخل السيرفر",
          desc: R`[[ssh]] بيدخلك على السيرفر بترمنال متشفّر، فأي أمر تكتبه بيتنفذ هناك. الشكل [[ssh user@IP]]، و [[-p 2222]] لو SSH على السيرفر شغال على بورت غير 22.

أأمن طريقة للدخول بالمفاتيح بدل الباسورد، ومرة واحدة بس: [[ssh-keygen -t ed25519]] بيعمل زوج مفاتيح ([[-t]] النوع، و ed25519 الأحدث). المفتاح الخاص [[~/.ssh/id_ed25519]] بيفضل عندك ومتبعتوش لحد أبدًا، والعام اللي آخره [[.pub]] بيتحط على السيرفر. و [[ssh-copy-id]] بيعمل ده، وبعدها مش هتكتب باسورد تاني.

وفي [[~/.ssh/config]] تقدر تسمّي السيرفر اسم قصير فتدخل بـ [[ssh myvps]] (الشكل في الحل، وفيه تاب كامل اسمه «ssh config»).`,
          example: R`ssh-keygen -t ed25519
ssh-copy-id root@203.0.113.10
ssh root@203.0.113.10
ssh -p 2222 user@203.0.113.10`,
          try: "اعمل مفتاح وادخل سيرفرك بيه، وبعدين اعمل alias في [[~/.ssh/config]] (Host، HostName، User) وادخل بـ [[ssh myvps]].",
          ref: [
            { t: R`ssh(1)`, url: "https://man7.org/linux/man-pages/man1/ssh.1.html" },
            { t: R`ssh_config(5)`, url: "https://man7.org/linux/man-pages/man5/ssh_config.5.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**ابني:** اعمل مفتاح للتجربة من غير باسورد: [[ssh-keygen -t ed25519 -f ~/.ssh/lab_key -N '' -C lab]]، وبعدين اعرض بصمته بـ [[ssh-keygen -lf ~/.ssh/lab_key.pub]].`, done: R`فيه ملفين [[lab_key]] و [[lab_key.pub]]، و [[stat -c %a ~/.ssh/lab_key]] بيطبع 600 (انت بس اللي تقراه)، والبصمة سطر أوله [[256 SHA256:]] وآخره [[lab (ED25519)]].`, sol: R`~~~bash
ssh-keygen -t ed25519 -f ~/.ssh/lab_key -N '' -C lab
ls -l ~/.ssh
stat -c %a ~/.ssh/lab_key ~/.ssh/lab_key.pub ~/.ssh
ssh-keygen -lf ~/.ssh/lab_key.pub
~~~

~~~text الناتج (اتجرّب، المفتاح ده اتعمل للتجربة واتمسح)
Created directory '/home/ali/.ssh'.
Generating public/private ed25519 key pair.
Your identification has been saved in /home/ali/.ssh/lab_key
Your public key has been saved in /home/ali/.ssh/lab_key.pub
The key fingerprint is:
SHA256:TUdkv/XiuLVVF70jgnBK2M3FWDdUv45rmrM/cUvYgKI lab
The key's randomart image is:
+--[ED25519 256]--+
|          ++=+.. |
|      o o..+... o|
...
+----[SHA256]-----+
-rw------- 1 ali ali 387 Dec 23 11:06 lab_key
-rw-r--r-- 1 ali ali  85 Dec 23 11:06 lab_key.pub
600
644
700
256 SHA256:TUdkv/XiuLVVF70jgnBK2M3FWDdUv45rmrM/cUvYgKI lab (ED25519)
~~~

**ليه كده:** [[-t ed25519]] النوع الحديث (صغير وسريع)، [[-f]] اسم الملف بدل الافتراضي [[id_ed25519]]، [[-N '']] باسورد فاضي (للتجربة بس)، [[-C lab]] تعليق بيظهر في آخر المفتاح العام. ssh-keygen عمل [[~/.ssh]] بـ 700 والمفتاح الخاص بـ 600 لوحده. [[-l]] بيطبع البصمة: 256 = طول المفتاح بالبت، وبعدها SHA256، والتعليق، والنوع. البصمة دي اللي بتقارنها لما حد يقولك «ده مفتاحي».

**الغلطة الشائعة:** تبعت [[lab_key]] بدل [[lab_key.pub]] لحد عشان يضيفك: الملف اللي من غير [[.pub]] هو المفتاح السري، واللي معاه يدخل مكانك.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** في [[~/.ssh/config]] اعمل [[Host myvps]] فيه [[HostName]] و [[User]] و [[Port]] و [[IdentityFile ~/.ssh/lab_key]]. وقبل ما تتصل، اعرف ssh هيستخدم إيه فعلًا بـ [[ssh -G myvps]].`, done: R`[[ssh -G myvps | grep -E '^(hostname|user|port|identityfile) ']] بيطبع ٤ سطور بالقيم اللي كتبتها بالظبط، من غير ما يحاول يتصل. ولو عندك سيرفر حقيقي، [[ssh myvps hostname]] بيطبع اسم السيرفر ويرجّعك للترمنال على طول.`, sol: R`~~~text ~/.ssh/config
Host myvps
    HostName 203.0.113.10
    User deploy
    Port 2222
    IdentityFile ~/.ssh/lab_key
~~~

~~~bash
chmod 600 ~/.ssh/config
ssh -G myvps | grep -E '^(hostname|user|port|identityfile) '
~~~

~~~text الناتج (اتجرّب)
user deploy
hostname 203.0.113.10
port 2222
identityfile ~/.ssh/lab_key
~~~

**ليه كده:** [[ssh -G]] بيقرا الإعدادات كلها ([[~/.ssh/config]] وبعدين [[/etc/ssh/ssh_config]]) ويطبع القيم النهائية اللي هيستخدمها، **من غير ما يتصل**. فتعرف لو فيه [[Host *]] تحت أو فوق غيّر حاجة. الأسامي بتطلع بحروف صغيرة. (في الـ lab طلع قبلهم سطر [[Pseudo-terminal will not be allocated because stdin is not a terminal.]] لأن التجربة كانت من غير ترمنال، ومالوش علاقة بالنتيجة.)

**مع سيرفر حقيقي (اتجرّب على سيرفر lab محلي):** أول اتصال بـ [[BatchMode=yes]] قال [[Host key verification failed.]] وخرج 255، لأن ssh عايز يسألك «تثق في السيرفر ده؟» و BatchMode ممنوع يسأل. [[ssh-keyscan -t ed25519 lab-web >> ~/.ssh/known_hosts]] (بعد ما تتأكد من البصمة من صاحب السيرفر) وبعدها [[ssh lab-web hostname]] طبع [[lab]] ورجع على طول.

**الغلطة الشائعة:** أول [[Host]] بيطابق هو اللي بيكسب لكل إعداد. لو حطيت [[Host *]] فيه [[User root]] **فوق** [[Host myvps]]، الـ User هيبقى root. العام دايمًا في الآخر.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تطبع الـ home بتاع اليوزر على السيرفر: [[ssh lab-web "echo $HOME"]]. قارنه بـ [[ssh lab-web 'echo $HOME']] وصلّح الأول.`, done: R`الأول طبع الـ home بتاعك انت على جهازك (في الـ lab طلع [[/home/ali]]، ولو انت root هيطلع [[/root]]): الشيل بتاعك فك [[$HOME]] قبل ما يبعت. والتاني طبع [[/home/deploy]] (الـ home على السيرفر). القاعدة: الأمر اللي هيتنفذ على السيرفر بين single quotes، إلا لو عايز تبعت قيمة من عندك.`, sol: R`~~~bash
ssh lab-web "echo $HOME"
ssh lab-web 'echo $HOME'
ssh lab-web "echo \$HOME"
~~~

~~~text الناتج (اتجرّب: انت ali وعلى السيرفر deploy)
/home/ali
/home/deploy
/home/deploy
~~~

**ليه كده:** بين [["]] الشيل بتاعك بيفك [[$HOME]] **قبل** ما ssh يشتغل، فالسيرفر استلم [[echo /home/ali]] وطبعه. بين [[']] السيرفر استلم [[echo $HOME]] بالحرف، وفكّه هو بـ home بتاع deploy. والتالتة [[\$]] بتعمل نفس الحاجة جوه [["]]: مفيدة لو الأمر فيه متغير من عندك ومتغير من السيرفر في نفس الوقت: [[ssh lab-web "tar czf /tmp/$NAME.tgz \$HOME/app"]].

**الغلطة الشائعة:** [[ssh server "rm -rf $DIR/*"]] و [[DIR]] فاضي عندك: السيرفر بيستلم [[rm -rf /*]].` },
            { lvl: 'تحدي', t: R`**مسألة:** [[run-all.sh 'df -h /']] بيشغّل الأمر على كل سيرفر في [[servers.txt]] بـ [[ssh -o BatchMode=yes -o ConnectTimeout=5]] (عشان ميقفش يسأل عن باسورد)، ويطبع اسم كل سيرفر قبل ناتجه، وفي الآخر لستة اللي فشلوا ويخرج 1 لو فيه حد فشل.`, done: R`سيرفر مش موجود أو مقفول بيفشل في خلال ٥ ثواني بالكتير، وسيرفر مفيهوش مفتاحك بيفشل على طول بـ [[Permission denied]] من غير ما يسأل باسورد. في الحالتين [[ssh]] بيرجع 255، والسكربت بيكمّل على الباقي ويطبع لستة الفاشلين في الآخر.`, sol: R`~~~bash run-all.sh
#!/usr/bin/env bash
# run-all.sh 'CMD' [servers.txt]: شغّل أمر على كل السيرفرات، وفي الآخر لستة الفاشلين
cmd="$__{1:?usage: run-all.sh 'CMD' [servers.txt]}"
list="$__{2:-servers.txt}"
failed=()
while read -r host; do
  [[ -z "$host" || "$host" == \#* ]] && continue
  echo "=== $host"
  ssh -n -o BatchMode=yes -o ConnectTimeout=5 "$host" "$cmd"
  rc=$?
  if (( rc != 0 )); then
    echo "!!! $host فشل (exit $rc)" >&2
    failed+=("$host")
  fi
done < "$list"
if (( $__{#failed[@]} )); then
  echo "فشلوا: $__{failed[*]}" >&2
  exit 1
fi
echo "كله تمام"
~~~

~~~text الناتج (اتجرّب: lab-web و lab-db شغالين، lab-nokey يوزر مفيهوش المفتاح، lab-down عنوان مبيردش)
$ time ./run-all.sh 'df -h / | tail -1'; echo "rc=$?"
=== lab-web
overlay        1007G  8.7G  947G   1% /
=== lab-db
overlay        1007G  8.7G  947G   1% /
=== lab-nokey
nokey@127.0.0.1: Permission denied (publickey,password).
!!! lab-nokey فشل (exit 255)
=== lab-down
ssh: connect to host 192.0.2.10 port 22: Connection timed out
!!! lab-down فشل (exit 255)
فشلوا: lab-nokey lab-down

real	0m5.562s
rc=1
~~~

**ليه كده:** [[BatchMode=yes]] = ممنوع يسأل عن أي حاجة، فاليوزر اللي مفيهوش مفتاح فشل على طول بدل ما يستنى باسورد. [[ConnectTimeout=5]] بيقطع السيرفر الواقع بعد ٥ ثواني (من الـ 5.5 ثانية الكلية). [[rc=$?]] بعد ssh على طول: لو الأمر وصل، الكود هو كود الأمر على السيرفر ([[exit 3]] هناك = 3 هنا)، و 255 = ssh نفسه فشل.

**الغلطتين اللي ظهروا في التجربة:**
- من غير [[-n]] السكربت اشتغل على **أول سيرفر بس** وقال «كله تمام». ssh بيقرا من الـ stdin، والـ stdin بتاع اللوب هو [[servers.txt]]، فأكل باقي السطور. [[-n]] بيدّيه [[/dev/null]] بدل كده.
- أول نسخة كانت [[if ! ssh ...; then echo "exit $?"]] وطبعت [[exit 0]] لكل فاشل: الـ [[!]] بتقلب الكود، فـ [[$?]] جوه الـ then بقى 0. اتجرّب: [[bash -c 'if ! false; then echo "exit $?"; fi']] طبع [[exit 0]].

**الغلطة الشائعة:** تشغّل السكربت ده من cron ومفتاحك عليه باسورد: BatchMode هيفشل على كل السيرفرات. لـ cron استخدم مفتاح مخصص من غير باسورد وصلاحياته محدودة.` },
            { lvl: 'تحدي', t: R`**محاكاة:** الأداة اللي بتشغّل منها الأوامر بتقطع أي أمر بعد وقت. مثّلها بـ [[timeout 5]]: [[timeout 5 ssh lab-web 'bash build.sh'; echo $?]] على بيلد بياخد ١٢ ثانية، وبعدين [[ssh lab-web 'pgrep -af build.sh']]. وبعدين اعملها صح بالطريقة اللي في قسم «٤» في درس nohup.`, done: R`الأولى طبعت [[Building ...]] وبعدها 124 بعد ٥ ثواني بالظبط، و [[pgrep]] على السيرفر لسه بيطبع [[bash build.sh]]: البيلد مكمّل من وراك ومحدش هيشوف ناتجه. بـ [[ssh lab-web '( nohup bash build.sh > build.log 2>&1 & )']] رجع في حوالي 0.2 ثانية، والحلقة [[until ssh lab-web 'tail -2 build.log | grep -q Built'; do sleep 3; done]] خلصت لما البيلد خلص.`, sol: R`~~~bash
# على السيرفر: build.sh بيطبع Building ... وينام ١٢ ثانية ويطبع Built
timeout 5 ssh lab-web 'bash build.sh'; echo $?
ssh lab-web 'pgrep -fx "bash build.sh"; echo $?'
# بعد ١٠ ثواني كمان:
ssh lab-web 'pgrep -fx "bash build.sh"; echo $?'
# الطريقة الصح:
time ssh lab-web '( nohup bash build.sh > build.log 2>&1 & )'
until ssh lab-web 'tail -2 build.log | grep -q Built'; do sleep 3; done
ssh lab-web 'cat build.log'
~~~

~~~text الناتج (اتجرّب)
Building ...
124
5003
0
1
real	0m0.201s
Building ...
Built
~~~

**ليه كده:** [[timeout]] قتل ssh اللي عندك بعد ٥ ثواني (124)، بس [[bash build.sh]] على السيرفر مكمّل (pgrep لقاه، رقم 5003) ومحدش بيستقبل ناتجه؛ بعد ما وقته خلص اختفى. الطريقة الصح: [[nohup]] + [[&]] جوه [[( )]] + تحويل الناتج لملف: ssh رجع في 0.2 ثانية، واللوب بيسأل كل ٣ ثواني لحد ما [[Built]] تظهر في اللوج (خلص في حوالي ١٣ ثانية). [[pgrep -fx]] بيطابق سطر الأوامر كله بالظبط، عشان ميلقطش أمر الـ ssh نفسه اللي فيه كلمة build.sh.

**الغلطة اللي ظهرت في التجربة:** [[ssh lab-web 'nohup bash build.sh &']] من غير تحويل الناتج: ssh فضل مستني ١٢ ثانية كاملة وطبع [[Building ...]] و [[Built]]. ssh مبيقفلش طول ما فيه برنامج ماسك الـ stdout بتاع الجلسة، و [[&]] لوحده مبيقفلوش. التحويل لـ [[build.log]] هو اللي بيحرر الجلسة.

**الغلطة الشائعة:** تفتكر إن قطع الاتصال لغى الشغلانة، فتشغّلها تاني: كده بقى فيه بيلدين شغالين على نفس الفولدر.` },
          ],
          deep: {
            why: "عشان تدخل على السيرفر وتتحكم فيه من الترمنال بتاعك، بطريقة آمنة محدش يقدر يتجسس عليها.",
            how: R`[[ssh]] بيعمل اتصال مشفّر بين جهازك والسيرفر، وأي حاجة تكتبها بتروح متشفّرة وبتتنفذ هناك.

وأأمن طريقة للدخول هي «المفاتيح»، وبتشتغل بزوج مفاتيح: مفتاح خاص (private) بيفضل على جهازك بس ومحدش يشوفه أبدًا، ومفتاح عام (public، الملف اللي آخره .pub) بتحطه على السيرفر. تقدر تدّي المفتاح العام لأي حد، مش خطر.

لما تدخل، السيرفر بيبعتلك «سؤال» متشفّر بالمفتاح العام، ومفيش حد يقدر يحله غير اللي معاه المفتاح الخاص. جهازك بيحله ويرد، فالسيرفر يعرف إنك انت. والمفتاح الخاص نفسه عمره ما بيتبعت على النت.

[[ssh-keygen]] بيعمل الزوج، و [[ssh-copy-id]] بيحط المفتاح العام على السيرفر في ملف اسمه [[~/.ssh/authorized_keys]].

وأول مرة تدخل أي سيرفر، [[ssh]] هيسألك «متأكد؟» ويوريك بصمة السيرفر. لما توافق، بيحفظها. ولو بعدين البصمة اتغيرت، هيوقفك بتحذير كبير، لأن ده معناه إما السيرفر اتعمل من جديد، أو حد بيحاول ينتحل شخصيته.`,
            when: "كل مرة تدخل سيرفرك. ولما تربط جهازك بـ GitHub عشان تعمل push من غير باسورد.",
            mistakes: "إنك تبعت المفتاح الخاص (الملف اللي مالوش .pub) لحد، أو ترفعه على GitHub. ده زي ما تدّي حد مفتاح بيتك. ولو ضيّعت المفتاح ومفيش باسورد، هتتقفل بره السيرفر، فاحفظ نسخة منه في مكان آمن. وأغلب شركات الاستضافة عندها «console» من الموقع ممكن تنقذك."
          },
          teach: R`## [[ssh]] بيفتحلك ترمنال على جهاز تاني، والمفاتيح بتدخلك من غير باسورد

المثال ٤ سطور: تعمل مفتاح، تحطه على السيرفر، تدخل، وتدخل على بورت تاني. جربناهم كلهم على أوبونتو 24.04 جوه Docker: اليوزر [[ali]] هو «جهازك»، ويوزر [[deploy]] على نفس الـ container هو «السيرفر» ([[127.0.0.1]] بدل [[203.0.113.10]])، و sshd شغال على 22 و 2222.

---

## ١. [[ssh-keygen -t ed25519]]

[[ssh-keygen]] = SSH key generator. و [[-t]] (type) نوع المفتاح، و [[ed25519]] نوع حديث: مفتاحه قصير وسريع وآمن. هيسألك مكان الحفظ (Enter = الافتراضي) و passphrase (باسورد بيحمي المفتاح نفسه لو حد سرقه).

~~~text الناتج
Generating public/private ed25519 key pair.
Your identification has been saved in /home/ali/.ssh/id_ed25519
Your public key has been saved in /home/ali/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:sUxx0w0zrxRYRztrmcG2Zb7eMZ8MotDt6JV76SeP568 ali@0b9ebb01efed
~~~

اتعمل ملفين:

~~~text ls -l ~/.ssh
-rw------- 1 ali ali 411 Oct  6 08:26 id_ed25519
-rw-r--r-- 1 ali ali  98 Oct  6 08:26 id_ed25519.pub
~~~

| الملف | إيه | مين يشوفه |
|---|---|---|
| [[id_ed25519]] | المفتاح الخاص (private) | انت بس: الصلاحيات [[-rw-------]] |
| [[id_ed25519.pub]] | المفتاح العام (public) | أي حد، ده اللي بيتحط على السيرفر |

المفتاح العام سطر واحد:

~~~text cat ~/.ssh/id_ed25519.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIN7CzXuZ6hBE0sipcVS30lETGlsBqdCIPBWpM3/K9uKi ali@0b9ebb01efed
~~~

النوع، وبعدين المفتاح نفسه، وبعدين تعليق ([[ali@اسم_الجهاز]]) عشان تعرف ده مفتاح مين. و [[fingerprint]] اللي اتطبع «بصمة» قصيرة للمفتاح تفرّق بيها بين المفاتيح.

---

## ٢. [[ssh-copy-id root@203.0.113.10]]

بيدخل السيرفر **بالباسورد** مرة أخيرة، ويزوّد مفتاحك العام في آخر ملف [[~/.ssh/authorized_keys]] هناك:

~~~text الناتج
/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "/home/ali/.ssh/id_ed25519.pub"
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys

Number of key(s) added: 1
~~~

وعلى السيرفر:

~~~text ls -la /home/deploy/.ssh
drwx------ 2 deploy deploy 4096 Oct  6 08:26 .
-rw------- 1 deploy deploy   98 Oct  6 08:26 authorized_keys
~~~

نفس السطر بتاع [[.pub]] بالظبط، وبصلاحيات 700 للفولدر و 600 للملف. لو الصلاحيات أوسع من كده، sshd بيتجاهل الملف وهيرجع يسألك باسورد.

---

## ٣. [[ssh root@203.0.113.10]]

الشكل [[يوزر@عنوان]]. أول مرة على أي سيرفر هيسألك:

~~~text الناتج
The authenticity of host '127.0.0.1 (127.0.0.1)' can't be established.
ED25519 key fingerprint is SHA256:4ziKlm2hJtl5NOYnVW4NP2pMVqsIae3aWFDixnnFLvk.
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
~~~

ده مفتاح **السيرفر** نفسه (مش مفتاحك). لو كتبت [[yes]] بيتحفظ في [[~/.ssh/known_hosts]]، ولو [[no]] بيطلع [[Host key verification failed.]] ويقفل. والمرة الجاية لو البصمة اتغيرت، ssh هيوقفك بتحذير.

بعدها أي أمر بتكتبه بيتنفذ هناك. وتقدر تدّيله أمر واحد في الآخر ينفّذه ويرجع:

~~~bash
ssh deploy@127.0.0.1 "whoami; hostname; pwd"
~~~

~~~text الناتج
deploy
0b9ebb01efed
/home/deploy
~~~

من غير ما يسأل باسورد، لأن المفتاح اتحط.

---

## ٤. [[ssh -p 2222 user@203.0.113.10]]

[[-p]] (port) بورت SSH على السيرفر لو مش 22. جربناه على sshd التاني:

~~~text ssh -p 2222 deploy@127.0.0.1 whoami
deploy
~~~

> خلي بالك: [[scp]] بياخد البورت بـ [[-P]] كابيتال (الدرس الجاي).

---

## الملف [[~/.ssh/config]] (في الحل)

بدل ما تفتكر الـ IP واليوزر، تسمّي السيرفر:

~~~text ~/.ssh/config
Host myvps
    HostName 127.0.0.1
    User deploy
    IdentityFile ~/.ssh/id_ed25519
~~~

| السطر | معناه |
|---|---|
| [[Host myvps]] | الاسم القصير اللي هتكتبه |
| [[HostName]] | العنوان الحقيقي |
| [[User]] | اليوزر |
| [[IdentityFile]] | أنهي مفتاح خاص يستخدمه |

وبعدها [[ssh myvps]] طبع [[deploy]]، و [[ssh -G myvps]] (بيطبع الإعدادات اللي ssh فهمها من غير ما يتصل):

~~~text ssh -G myvps | grep -E '^(hostname|user|port) '
user deploy
hostname 127.0.0.1
port 22
~~~

---

| النظام | الفرق |
|---|---|
| الماك | نفس الأوامر والملفات بالظبط (OpenSSH جاي معاه، من الـ docs) |
| ويندوز 10 و 11 | [[ssh]] و [[ssh-keygen]] موجودين في PowerShell، والملفات في [[C:\Users\اسمك\.ssh]]. بس مفيش [[ssh-copy-id]]: انسخ محتوى [[.pub]] لآخر [[authorized_keys]] على السيرفر بإيدك |

## flags تانية

المعمل 3 containers: [[client]] (إنت)، و [[jump]] عليه sshd وشايف الشبكتين، و [[target]] عليه sshd وسيرفر ويب داخلي ومش باين غير من [[jump]]. المفتاح [[~/.ssh/lab_key]] متسجل على الاتنين:

~~~text اتشغّل فعلًا: تشغيلة واحدة (3 containers أوبونتو 24.04، OpenSSH 9.6، كيوزر ali على client)
ali@client:~$ ssh -o StrictHostKeyChecking=accept-new jump hostname; echo "exit=$?"
Warning: Permanently added 'jump' (ED25519) to the list of known hosts.
Permission denied, please try again.
Permission denied, please try again.
ali@jump: Permission denied (publickey,password).
exit=255
ali@client:~$ ssh -i ~/.ssh/lab_key jump hostname
jump
ali@client:~$ ssh -o UserKnownHostsFile=/tmp/kh2 -o StrictHostKeyChecking=accept-new -i ~/.ssh/lab_key jump hostname
Warning: Permanently added 'jump' (ED25519) to the list of known hosts.
jump
ali@client:~$ rm -f /tmp/kh2; ssh -q -o UserKnownHostsFile=/tmp/kh2 -o StrictHostKeyChecking=accept-new -i ~/.ssh/lab_key jump hostname
jump
ali@client:~$ ssh -i ~/.ssh/lab_key -l ali jump whoami
ali
ali@client:~$ printf "Host j\n  HostName jump\n  User ali\n  IdentityFile ~/.ssh/lab_key\n" > lab_config; ssh -F lab_config j hostname
jump
ali@client:~$ ssh -v -F lab_config j true 2>&1 | grep -E "Reading configuration|Offering public key|Authenticated to"
debug1: Reading configuration data lab_config
debug1: Offering public key: /home/ali/.ssh/lab_key ED25519 SHA256:9TgsvtlBeI7rbyKBXlnxS5T8303y/NPiRy8mpCXUjjI explicit
Authenticated to jump ([10.20.1.20]:22) using "publickey".
ali@client:~$ time ssh -o ConnectTimeout=2 -i ~/.ssh/lab_key 10.20.2.30 hostname; echo "exit=$?"
ssh: connect to host 10.20.2.30 port 22: Connection timed out

real	0m2.008s
user	0m0.000s
sys	0m0.005s
exit=255
ali@client:~$ cp lab_config ~/.ssh/config; ssh -J j -o StrictHostKeyChecking=accept-new -i ~/.ssh/lab_key target hostname
Warning: Permanently added 'target' (ED25519) to the list of known hosts.
target
ali@client:~$ ssh j tty; ssh -t j tty; ssh -tt j tty
not a tty
Pseudo-terminal will not be allocated because stdin is not a terminal.
not a tty
/dev/pts/0
Connection to jump closed.
ali@client:~$ ssh -T j "echo no tty: \$(tty)"
no tty: not a tty
ali@client:~$ ssh -v -C j true 2>&1 | grep -i "compression"
debug1: kex: server->client cipher: chacha20-poly1305@openssh.com MAC: <implicit> compression: zlib@openssh.com
debug1: kex: client->server cipher: chacha20-poly1305@openssh.com MAC: <implicit> compression: zlib@openssh.com
debug1: Enabling compression.
ali@client:~$ ssh -f -N -D 1080 j; sleep 0.5; curl -s --max-time 3 http://target/; echo "direct: exit=$?"; curl -s --socks5-hostname localhost:1080 http://target/
direct: exit=28
internal page on target
ali@client:~$ ssh -f -N -R 9000:localhost:8000 j; sleep 0.5; ssh j "curl -s localhost:9000"
page served on client:8000
ali@client:~$ ssh j "ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new target hostname"; echo "exit=$?"
Warning: Permanently added 'target' (ED25519) to the list of known hosts.
ali@target: Permission denied (publickey,password).
exit=255
ali@client:~$ eval "$(ssh-agent -s)" > /dev/null; ssh-add -q ~/.ssh/lab_key; ssh -A j "ssh-add -l | cut -d\" \" -f3; ssh -o StrictHostKeyChecking=accept-new target hostname"
ali@client
target
ali@client:~$ ssh j "ssh-add -l"; echo "exit=$?"
Could not open a connection to your authentication agent.
exit=2
ali@client:~$ ssh -X j "echo DISPLAY=\$DISPLAY"
DISPLAY=
ali@client:~$ pkill -u ali -f "ssh -f -N"; ssh-agent -k > /dev/null
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[ssh -o StrictHostKeyChecking=accept-new]] | [[-o]] أي إعداد من [[ssh_config]] في سطر الأمر. ده بالذات يقبل مفتاح السيرفر أول مرة من غير سؤال (ويرفض لو اتغير بعد كده). من غير [[-i]] ssh جرّب مفاتيحه الافتراضية بس وبعدين باسورد، فـ [[Permission denied]] و exit 255 |
| [[ssh -i ~/.ssh/lab_key]] | identity: استخدم المفتاح ده. لازم لما المفتاح مش باسم افتراضي ([[id_ed25519]]) |
| [[ssh -q]] | quiet: يسكّت التحذيرات زي [[Permanently added]]: نفس الأمر من غير [[-q]] طبعها، وبـ [[-q]] لأ. مفيد في السكربتات |
| [[ssh -l ali jump]] | login name: زي [[ali@jump]] |
| [[ssh -F lab_config j]] | ملف إعدادات تاني بدل [[~/.ssh/config]]: [[j]] اسم مختصر فيه السيرفر واليوزر والمفتاح |
| [[ssh -v]] | debug: بيقرا أنهي config، وبيجرب أنهي مفتاح، ودخل بإيه. أول حاجة لما الدخول يفشل. [[-vvv]] أكتر |
| [[ssh -o ConnectTimeout=2]] | أقصى وقت للاتصال: [[target]] مش واصل من client مباشرة فوقف بعد ثانيتين بدل دقيقتين |
| [[ssh -J j target]] | jump: ادخل [[target]] **من خلال** [[j]] في أمر واحد. الاتصال مشفّر لحد target، والمفتاح بيفضل على جهازك |
| [[ssh -t]] و [[ssh -tt]] | يطلب terminal على السيرفر (محتاجه لبرامج تفاعلية زي [[top]] و [[sudo]] اللي بيسأل باسورد). من غير terminal [[tty]] قال [[not a tty]]؛ [[-t]] رفض لأن الـ stdin هنا مش terminal، و [[-tt]] أجبره ([[/dev/pts/0]]) |
| [[ssh -T]] | العكس: من غير terminal أبدًا. للأوامر في السكربتات ولـ [[git]] على ssh |
| [[ssh -C]] | compression: يضغط البيانات ([[zlib@openssh.com]] و [[Enabling compression]]). مفيد على نت بطيء ونصوص كتير، ومالوش لازمة على شبكة سريعة |
| [[ssh -f -N -D 1080 j]] | SOCKS proxy على جهازك: أي برنامج يبعت من خلاله بيطلع من [[j]]. [[curl]] مباشر لـ [[target]] فشل بـ exit 28 (timeout: client مش واصل لـ target ولا عارف يحل اسمه)، ومن خلال البروكسي جاب الصفحة الداخلية. [[--socks5-hostname]] = الاسم يتحل عند [[j]]. و [[-f]] خلفية، و [[-N]] من غير أوامر |
| [[ssh -f -N -R 9000:localhost:8000 j]] | remote forward، عكس [[-L]]: بورت 9000 **على السيرفر** يوصل لبورت 8000 **على جهازك**. [[curl localhost:9000]] على jump جاب صفحة client. تعرض شغلك المحلي لسيرفر |
| [[ssh -A j]] | agent forwarding: السيرفر يستخدم مفاتيحك اللي في [[ssh-agent]] عندك من غير ما المفتاح يتنسخ له. من jump لوحده target رفض ([[Permission denied]])، وبـ [[-A]] دخل. من غيره [[ssh-add -l]] على jump: [[Could not open a connection]]. استخدمه مع سيرفرات تثق فيها بس: root عليها يقدر يستخدم الـ agent بتاعك وإنت متصل |
| [[ssh -X j]] | يشغّل برامج بشاشة (X11) على السيرفر وتظهر عندك. هنا [[DISPLAY]] فاضي لأن client نفسه مفيهوش شاشة؛ على desktop عليه X بيبقى زي [[localhost:10.0]] (من الدليل) |

## الخلاصة

مرة واحدة: [[ssh-keygen -t ed25519]] و [[ssh-copy-id user@IP]]. وبعد كده [[ssh user@IP]] (أو [[ssh myvps]]). الملف اللي من غير [[.pub]] عمره ما يخرج من جهازك.`,
          lines: [
            "اعمل مفتاح SSH جديد نوعه ed25519 (الأحدث والأأمن). مرة واحدة بس.",
            "ابعت المفتاح العام للسيرفر عشان تدخل بعد كده من غير باسورد.",
            R`بيفتح شيل على السيرفر كيوزر root. بعد [[ssh-copy-id]] مش هيسألك باسورد، وأول مرة بس بيسألك تأكد بصمة السيرفر ([[yes]])، وبيحفظها في [[~/.ssh/known_hosts]]. [[exit]] بيرجعك لجهازك.`,
            "ادخل سيرفر شغال على بورت غير 22 ([[-p]] port)."
          ],
          sol: R`بعد [[ssh-keygen -t ed25519]] (Enter على المسار، وحط passphrase) هيتعمل [[~/.ssh/id_ed25519]] و [[~/.ssh/id_ed25519.pub]]. [[ssh-copy-id root@IP]] بيسألك باسورد السيرفر مرة أخيرة، وبعدها [[ssh root@IP]] بيدخلك من غير باسورد. والـ config زي الكود تحت، وبعده [[ssh myvps]] بيدخل على طول. وتقدر تشوف ssh فهم إيه من غير ما يتصل: [[ssh -G myvps | grep -E '^(hostname|user|port) ']].

لو لسه بيسألك باسورد، غالبًا صلاحيات [[~/.ssh]] على السيرفر واسعة (لازم 700 للفولدر و 600 لـ [[authorized_keys]])؛ [[ssh -v myvps]] بيوريك هو جرّب إيه. ولو [[Could not resolve hostname myvps]]، يبقى الملف مش في [[~/.ssh/config]] بالظبط، أو كلمة Host مكتوبة غلط.`,
          solCode: R`# ~/.ssh/config
Host myvps
    HostName 203.0.113.10
    User root
    IdentityFile ~/.ssh/id_ed25519
    # Port 2222   لو غيّرت بورت SSH`
        },
        {
          cmd: "scp / rsync",
          title: "انقل ملفات من وإلى السيرفر",
          desc: R`الاتنين بينقلوا ملفات بين جهازك والسيرفر فوق ssh، والمسار على السيرفر بيتكتب بعد اسمه ونقطتين: [[root@IP:/var/www/]]. أول حاجة المصدر وبعدين الهدف، فالرفع والتنزيل نفس الأمر بترتيب معكوس، و [[.]] يعني «هنا».

[[scp]] بسيط: بينسخ كل حاجة كل مرة. [[rsync]] أذكى: بيقارن وينقل اللي اتغير بس، فتاني مرة بتاخد ثواني. [[-a]] بيحافظ على الصلاحيات والتواريخ والفولدرات، و [[-v]] يوريك بيعمل إيه، و [[-z]] يضغط وهو بينقل، و [[--exclude node_modules]] يستبعد، و [[--dry-run]] يوريك هينقل إيه من غير ما ينقل.

في rsync الـ [[/]] في آخر المصدر بتفرق: [[./]] أو [[src/]] ينقل اللي جوه، و [[src]] ينقل الفولدر نفسه. جرّب بـ [[--dry-run]] الأول دايمًا.`,
          example: R`scp dist.zip root@203.0.113.10:/var/www/
scp root@203.0.113.10:/var/log/nginx/error.log .
rsync -avz --exclude node_modules ./ root@203.0.113.10:/var/www/app/
rsync -avz --dry-run ./ root@203.0.113.10:/var/www/app/`,
          try: "اعمل rsync بـ [[--dry-run]] لفولدر lab على السيرفر وشوف هينقل إيه.",
          ref: [
            { t: R`scp(1)`, url: "https://man7.org/linux/man-pages/man1/scp.1.html" },
            { t: R`rsync(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/rsync.1.html" },
          ],
          pre: [
            { to: "bash/ssh", why: R`scp و rsync بيشتغلوا فوق ssh` },
          ],
          practice: [
            { lvl: 'سريع', t: R`الشَرطة اللي في الآخر: اعمل [[src]] فيه ملفين، وبعدين [[rsync -a src/ dst1/]] و [[rsync -a src dst2/]]، وبص على الاتنين بـ [[ls]].`, done: R`[[ls dst1]] بيطلّع الملفين على طول، و [[ls dst2]] بيطلّع فولدر اسمه [[src]] والملفين جواه. يعني [[src/]] معناها «اللي جوه src» و [[src]] معناها «الفولدر نفسه».`, sol: R`~~~bash
mkdir src && echo a > src/a && echo b > src/b
rsync -a src/ dst1/
rsync -a src dst2/
ls dst1
ls dst2
ls dst2/src
~~~

~~~text الناتج (اتجرّب)
a
b
src
a
b
~~~

**ليه كده:** [[src/]] بالشَرطة = «اللي جوه src»، فالملفين اتنسخوا في [[dst1]] على طول. [[src]] من غيرها = «الفولدر src نفسه»، فاتعمل [[dst2/src]]. الشَرطة على المصدر بس هي اللي بتفرق؛ على الهدف ([[dst1/]] أو [[dst1]]) نفس النتيجة. [[-a]] (archive) بيحافظ على الصلاحيات والوقت واللينكات وبينزل في الفولدرات الفرعية.

**الغلطة الشائعة:** deploy بـ [[rsync -a dist user@server:/var/www/app/]] من غير شَرطة: الموقع بقى في [[/var/www/app/dist/]] والسيرفر لسه بيعرض النسخة القديمة.` },
            { lvl: 'تطبيق', t: R`مزامنة زي الـ deploy: امسح ملف من [[src]]، وبعدين [[rsync -av --delete --exclude node_modules --dry-run src/ dst1/]]، وبعد ما تقرا الناتج شغّلها من غير [[--dry-run]].`, done: R`الـ dry-run بيطبع سطر [[deleting b]] (اسم الملف اللي مسحته) وفي الآخر [[(DRY RUN)]]، و [[ls dst1]] لسه فيه الملف. بعد التشغيل الحقيقي الملف اتمسح من [[dst1]]، و [[node_modules]] مبيتنقلش ولا بيتمسح.`, sol: R`~~~bash
# src فيه a و b و node_modules، واتنسخ لـ dst1 قبل كده (و dst1/node_modules فيه keep.js)
rm src/b
rsync -av --delete --exclude node_modules --dry-run src/ dst1/
ls dst1
rsync -av --delete --exclude node_modules src/ dst1/
ls -R dst1
~~~

~~~text الناتج (اتجرّب)
sending incremental file list
deleting b

sent 67 bytes  received 17 bytes  168.00 bytes/sec
total size is 2  speedup is 0.02 (DRY RUN)
a
b
node_modules
sending incremental file list
deleting b

sent 67 bytes  received 17 bytes  168.00 bytes/sec
total size is 2  speedup is 0.02
dst1:
a
node_modules

dst1/node_modules:
keep.js
~~~

**ليه كده:** [[--delete]] بيمسح من الهدف اللي مبقاش موجود في المصدر ([[deleting b]]). [[--dry-run]] (أو [[-n]]) بيعمل نفس الحساب ويطبعه من غير ما يلمس حاجة، و [[(DRY RUN)]] في الآخر علامة. [[--exclude node_modules]] بيخلّيه ميبعتهوش **ومبيمسحهوش** من الهدف كمان: [[keep.js]] فضل. من غير الـ exclude نفس الأمر كان هيقول [[deleting node_modules/keep.js]] (اتجرّب بـ dry-run).

**الغلطة الشائعة:** [[--delete]] والهدف غلط (مثلًا [[/var/www/]] بدل [[/var/www/app/]]): هيمسح كل المواقع التانية. أول مرة دايمًا بـ [[--dry-run]] واقرا سطور [[deleting]].` },
            { lvl: 'تحدي', t: R`نسخ باك أب كل يوم من غير ما تاخد مساحة كل يوم: [[rsync -a --mkpath src/ snaps/d1/]] ([[--mkpath]] بيعمل [[snaps]] لو مش موجود، أو اعمله الأول بـ [[mkdir -p snaps]])، وبعدين [[rsync -a --link-dest=../d1 src/ snaps/d2/]] (المسار نسبةً لـ [[d2]]).`, done: R`[[stat -c '%h %n' snaps/d2/a]] بيطبع 2 (نفس الملف متربط في النسختين، مش متنسخ). و [[du -sh snaps/d1 snaps/d2]] في أمر واحد بيعدّ المشترك مرة واحدة، فـ [[d2]] بيطلع حجمها صغير جدًا. وتعديل ملف في [[src]] وعمل [[d3]] بيخلّي الملف ده بس جديد.`, sol: R`~~~bash
mkdir src && seq 100000 > src/a && echo b > src/b
rsync -a --mkpath src/ snaps/d1/
rsync -a --link-dest=../d1 src/ snaps/d2/
stat -c '%h %n' snaps/d2/a snaps/d1/a
du -sh snaps/d1 snaps/d2
du -sh snaps/d2
echo changed >> src/b
rsync -a --link-dest=../d2 src/ snaps/d3/
stat -c '%h %i %n' snaps/*/a snaps/*/b
~~~

~~~text الناتج (اتجرّب، rsync 3.2.8)
2 snaps/d2/a
2 snaps/d1/a
584K	snaps/d1
4.0K	snaps/d2
584K	snaps/d2
3 98025 snaps/d1/a
3 98025 snaps/d2/a
3 98025 snaps/d3/a
2 98026 snaps/d1/b
2 98026 snaps/d2/b
1 98029 snaps/d3/b
~~~

**ليه كده:** [[--link-dest]] بيقول لـ rsync: أي ملف زي اللي في الفولدر ده بالظبط، متنسخوش، اعمله hard link. فـ [[a]] بقى نفس الـ inode (98025) في التلات نسخ وعدد اللينكات 3، و [[b]] اللي اتغير بس اتعمل جديد (98029، لينك واحد). [[du]] على الفولدرين في أمر واحد بيعد المشترك مرة: d2 طلعت 4K. لوحدها [[du -sh snaps/d2]] بتقول 584K، لأنها نسخة كاملة فعلًا (امسح d1 وd2 لسه سليمة).

**الغلطات اللي ظهرت في التجربة:**
- من غير [[--mkpath]] و [[snaps]] مش موجود: [[mkdir "/home/ali/lab/r2/snaps/d1" failed: No such file or directory]] وكود 11. rsync بيعمل آخر فولدر في المسار بس، مش اللي قبله.
- [[--link-dest=d2]] (من غير [[../]]): قال [[--link-dest arg does not exist: .../snaps/d4/d2]] **وكمّل** نسخ كامل (اللينكات 1). المسار النسبي بيتحسب من فولدر الهدف، فالأسلم مسار كامل: [[--link-dest="$PWD/snaps/d2"]].

**الغلطة الشائعة:** تعدّل ملف جوه snapshot قديم: هو نفس الـ inode في كل النسخ، فالتعديل بيظهر في كلهم.` },
          ],
          deep: {
            why: "محتاج تنقل ملفات بين جهازك والسيرفر: ترفع ملفات الموقع، أو تنزّل لوج أو باك أب.",
            how: R`الاتنين بيشتغلوا فوق [[ssh]]، يعني نفس الاتصال المشفّر ونفس المفاتيح. والمسار على السيرفر بيتكتب بعد اسم السيرفر ونقطتين: [[deploy@IP:/var/www]].

[[scp]] بسيط: بينسخ الملفات كلها كل مرة.

[[rsync]] أذكى: قبل ما يبعت، بيقارن الملفات عندك بالملفات اللي هناك (الحجم وتاريخ التعديل)، ويبعت بس اللي اتغير. فأول مرة بياخد وقت، وبعد كده لو عدّلت ملفين من ألف، هيبعت الاتنين بس، في ثواني.

واختيارات rsync: [[-a]] يحافظ على كل حاجة (الصلاحيات والتواريخ والفولدرات)، و [[-v]] يوريك بيعمل إيه، و [[-z]] يضغط وهو بيبعت.

والأهم في rsync: الـ [[/]] في آخر المصدر بتفرق. [[rsync -a src/ dest/]] معناها «انسخ اللي جوه src لجوه dest». إنما [[rsync -a src dest/]] معناها «انسخ فولدر src نفسه لجوه dest»، فيبقى عندك [[dest/src]].`,
            when: "ترفع build الموقع للسيرفر: [[rsync -avz dist/ deploy@IP:/var/www/site/]]. تنزّل لوج أو باك أب من السيرفر عشان تفحصه.",
            mistakes: "الـ [[/]] في rsync زي ما شرحنا، فجرّب الأول بـ [[--dry-run]] يوريك هيعمل إيه. و [[--delete]] بيمسح من الهدف أي حاجة مش في المصدر، ولو عكست المصدر والهدف بالغلط، هيمسح ملفاتك. ولو السيرفر SSH بتاعه على بورت غير 22: [[scp]] بياخد البورت بـ [[-P]] كابيتال ([[scp -P 2222 app.zip deploy@203.0.113.10:/opt/myapp/]])، عكس [[ssh -p]] الصغيرة. و [[-p]] الصغيرة في scp معناها «حافظ على التواريخ»، فمش هيطلع error، هيحاول يتصل على 22 ويفشل. و rsync بياخدها كده: [[rsync -e 'ssh -p 2222']]."
          },
          teach: R`## [[scp]] و [[rsync]]: [[cp]] بس بين جهازين، فوق ssh

الاتنين شكلهم [[أمر  المصدر  الهدف]] زي [[cp]]، والفرق إن أي مسار على جهاز تاني بيتكتب [[يوزر@عنوان:مسار]]. جربناهم على أوبونتو 24.04 جوه Docker: [[ali]] هو جهازك و [[deploy@127.0.0.1]] هو السيرفر (بدل [[root@203.0.113.10]])، وفولدر [[~/app]] فيه [[index.html]] و [[src/s.js]] و [[node_modules/lib/a.js]].

---

## نقرا العنوان الأول

~~~text
root@203.0.113.10:/var/www/
~~~

| الحتة | معناها |
|---|---|
| [[root]] | اليوزر على السيرفر |
| [[@203.0.113.10]] | عنوان السيرفر (IP أو دومين)، و [[@]] بتفصل بينه وبين اليوزر |
| [[:]] | من هنا ورا ده مسار **على السيرفر** |
| [[/var/www/]] | الفولدر على السيرفر اللي الملف هيتحط فيه |

من غير [[:]] الكلام ده كله هيتفهم اسم ملف عادي على جهازك.

---

## ١. [[scp dist.zip root@203.0.113.10:/var/www/]]

[[scp]] = secure copy. المصدر ملف عندك، والهدف فولدر هناك (رفع):

~~~text ls -l /var/www/ على السيرفر بعدها
-rw-rw-r-- 1 deploy deploy  259 Oct  6 08:26 dist.zip
~~~

الملف بقى ملك اليوزر اللي دخلت بيه ([[deploy]]).

## ٢. [[scp root@203.0.113.10:/var/log/nginx/error.log .]]

نفس الأمر بالعكس: المصدر على السيرفر، والهدف [[.]] (الفولدر اللي انت فيه). يعني تنزيل:

~~~text ls -l error.log
-rw-r--r-- 1 ali ali 19 Oct  6 08:26 error.log
~~~

---

## ٣. [[rsync -avz --exclude node_modules ./ root@203.0.113.10:/var/www/app/]]

| الحتة | معناها |
|---|---|
| [[-a]] | archive: الفولدرات اللي جوه (زي [[-r]])، والصلاحيات، والتواريخ، والـ links |
| [[-v]] | verbose: اطبع كل ملف |
| [[-z]] | اضغط البيانات وهي ماشية على الشبكة |
| [[--exclude node_modules]] | متقربش من أي حاجة اسمها كده |
| [[./]] | المصدر: **اللي جوه** الفولدر الحالي |
| [[...:/var/www/app/]] | الهدف على السيرفر |

أول مرة:

~~~text الناتج
sending incremental file list
./
index.html
src/
src/s.js

sent 231 bytes  received 65 bytes  592.00 bytes/sec
total size is 5  speedup is 0.02
~~~

[[node_modules]] مش في اللستة. و [[total size]] حجم الملفات كلها، و [[speedup]] = total size ÷ اللي اتبعت فعلًا: رقم صغير هنا لأن الملفات صغيرة جدًا وكلام البروتوكول نفسه أكبر منها.

### المرة التانية: الفرق بس

عدّلنا [[src/s.js]] بس وعملنا نفس الأمر:

~~~text الناتج
sending incremental file list
src/s.js

sent 193 bytes  received 42 bytes  156.67 bytes/sec
~~~

rsync قارن الحجم وتاريخ التعديل لكل ملف، ولقى واحد بس اتغير. ده الفرق الكبير عن [[scp]] اللي بيبعت كل حاجة كل مرة.

---

## ٤. [[--dry-run]]

نفس الأمر، بس «وريني هتعمل إيه» من غير ما ينقل حاجة:

~~~text rsync -avz --dry-run ./ deploy@127.0.0.1:/var/www/app/
sending incremental file list
./
index.html
node_modules/
node_modules/lib/
node_modules/lib/a.js
src/
src/s.js

total size is 9  speedup is 0.03 (DRY RUN)
~~~

[[(DRY RUN)]] في الآخر بتأكدلك إن مفيش حاجة اتنقلت. وهنا [[node_modules]] ظاهرة لأن السطر ده من غير [[--exclude]].

---

## الـ [[/]] في آخر المصدر

جربنا [[app]] من غير [[/]]:

~~~text rsync -av --dry-run app deploy@127.0.0.1:/var/www/x/
created directory /var/www/x
app/
app/index.html
~~~

اتنقل الفولدر نفسه، فهيبقى [[/var/www/x/app/index.html]]. أما [[app/]] بـ [[/]] فبينقل اللي جواه، فيبقى [[/var/www/x/index.html]].

---

## البورت

| الأداة | بورت 2222 |
|---|---|
| [[ssh]] | [[-p 2222]] سمول |
| [[scp]] | [[-P 2222]] كابيتال (جربناها ونجحت) |
| [[rsync]] | [[-e 'ssh -p 2222']]: بتقوله يستخدم ssh بالبورت ده |

> على الماك [[scp]] و [[rsync]] موجودين بنفس الشكل (من الـ man pages). وعلى ويندوز [[scp]] موجود في PowerShell جنب [[ssh]]، و [[rsync]] مش موجود (استخدمه من WSL).

## الخلاصة

[[scp]] لملف مرة واحدة، و [[rsync -avz]] لفولدر بتحدّثه كل شوية. جرّب بـ [[--dry-run]] الأول، وبص على الـ [[/]] في آخر المصدر.`,
          lines: [
            "secure copy: ارفع dist.zip من جهازك لفولدر /var/www على السيرفر. بعد النقطتين المسار على السيرفر.",
            "العكس: نزّل ملف من السيرفر لهنا ([[.]]).",
            "[[rsync]] بينقل الفرق بس. [[-a]] archive (يحافظ على كل حاجة)، [[-v]] verbose (يوريك بيعمل إيه)، [[-z]] يضغط وهو بينقل.",
            "[[--dry-run]] وريني هتنقل إيه من غير ما تنقل فعلًا."
          ],
          sol: R`[[rsync -avz --dry-run ~/lab/ root@IP:/root/lab/]] بيطبع [[sending incremental file list]] وبعدها لستة الملفات اللي كان هينقلها، وفي الآخر [[total size is ... speedup is ... (DRY RUN)]]. مفيش ولا ملف اتنقل فعلًا. ولو نقلت مرة من غير [[--dry-run]] وبعدين رجعت عملت dry-run، اللستة هتبقى شبه فاضية، لأن rsync بينقل اللي اتغير بس.

خلي بالك من الـ [[/]] في آخر المصدر: [[~/lab/]] بينقل اللي جوه lab، و [[~/lab]] بينقل الفولدر نفسه فيبقى [[/root/lab/lab]] على السيرفر. وده بالظبط اللي الـ dry-run بيكشفه قبل ما يحصل.`
        },
        {
          cmd: "curl رجّع 403 للينك سليم",
          title: "curl بيرجّع 403 (أو 000) للينك بيفتح عادي في المتصفح: السيرفر بيرفض اللي شكله سكربت. اعرف ده من -w (الكود والنوع والحجم)، وغيّر الـ User-Agent بس وقارن، واعرف الملف من content_type و file. وسكربت فحص اللينكات يقول «مش متأكد» بدل «مكسور»",
          learn: R`تعرف تفرّق بين «الصفحة اتمسحت» و «السيرفر رافضني أنا»: [[-w "%{http_code} %{content_type} %{size_download}"]] بيبيّن إن الرد صفحة HTML صغيرة مش الملف، وتغيير [[-A]] لوحده بيثبت إن السبب الـ User-Agent، و [[%{exitcode}]] بيفرّق [[000]] بتاع «مفيش سيرفر» عن «السيرفر قفل في وشّي». وتعرف نوع ملف نازل من لينك ملوش امتداد من [[content_type]] وأول بايتات الملف ([[file]]). وتكتب لوب فحص لينكات بيحط [[403]] و [[000]] في خانة «مش متأكد».`,
          out: R`[[403 text/html 80]] لـ curl العادي، و [[000 0]] و [[exit=52]] بـ UA متصفح من غير headers متصفح، و [[200 application/pdf 5009]] لما الـ headers بقت زي المتصفح. اللينك اللي ملوش امتداد: [[spreadsheetml.sheet]] و [[Zip archive data]] و [[P K 003 004]]. واللوب: [[ok 200]] و [[BROKEN 404]] و [[UNSURE 403]] و [[UNSURE 000]].`,
          desc: R`لوب بيفحص لينكات المراجع: ٢٠ لينك [[200]]، ولينك واحد [[403]]. اللينك ده بيفتح عادي في المتصفح، وكان [[200]] امبارح.
1. **العَرَض:** [[curl -sIL URL]] ← [[HTTP/1.1 403 Forbidden]] و [[content-type: text/html]]، والمتوقع PDF.
2. **التضييق:** [[-w "%{http_code} %{content_type} %{size_download}"]] ← [[403 text/html 80]]: صفحة HTML ٨٠ بايت، يعني صفحة «ممنوع»، مش الملف ومش 404.
3. **غيّر حاجة واحدة:** نفس الأمر بـ [[-A "Mozilla/5.0 …"]]. لو الرد اتغيّر، السيرفر بيحكم على الطلب من شكله.
4. **السبب:** حماية على السيرفر (bot protection) بترفض الـ User-Agent بتاع [[curl/8.x]]، وساعات بتقفل الاتصال لو الطلب مش شبه المتصفح في باقي الـ headers.
5. **الحل:** السكربت ميحكمش على [[403]] و [[000]] إنهم «مكسورين». يطبعهم لوحدهم، وتتأكد منهم من متصفح.
6. **الحد:** ده عشان تتأكد من لينك عام أو تنزّل ملف عام ببلاش. مش عشان تعدّي حماية موقع قاصد يمنع السكربتات أو تخالف شروطه.`,
          example: R`curl -sIL "$URL" | head -3
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" "$URL"
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" -A "$UA" "$URL"
curl -s -o /dev/null -w "%{http_code} exit=%{exitcode} %{errormsg}\n" -A "$UA" "$URL"
curl -sS -o dl.bin -w "%{http_code} %{content_type}\n" -A "$UA" -H "Accept-Language: en" "$DL"
file dl.bin`,
          lines: [
            R`[[-I]] بيطلب الـ headers بس (HEAD)، و [[-L]] بيتبع أي تحويل. أول ٣ سطور: الحالة والنوع والتاريخ.`,
            R`[[-o /dev/null]] بيرمي الجسم، و [[-w]] بيطبع متغيرات curl بعد ما الطلب يخلص: الكود، ونوع الرد، وعدد البايتات اللي نزلت. ده أسرع سطر يقولك «اللي جالك ده إيه».`,
            R`نفس السطر، والفرق الوحيد [[-A]] (الـ User-Agent). تغيير حاجة واحدة بس هو اللي بيخليك تقول «السبب هو دي».`,
            R`[[%{exitcode}]] رقم خروج curl و [[%{errormsg}]] رسالته: [[000]] لوحده ممكن يعني «مفيش سيرفر» أو «السيرفر قفل»، والرقم بيفرّق.`,
            R`تنزيل فعلي بـ headers زي المتصفح. [[-sS]]: ساكت إلا لو حصل خطأ.`,
            R`[[file]] بيقرا أول بايتات الملف (مش الامتداد) ويقول نوعه.`,
          ],
          try: R`شغّل سيرفر المعمل ([[guard.js]])، وجرّب اللينك بـ curl العادي، وبعدين بـ [[-A]] بس، وبعدين بـ [[-A]] و [[-H "Accept-Language: en"]]. اكتب الكود والنوع والحجم في كل مرة، وقول السيرفر بيحكم على إيه.`,
          pre: [{ to: "bash/curl", why: R`[[-I]] و [[-L]] و [[-o]] أول مرة` }, { to: "bash/&& و || و ;", why: R`اللوب و [[case]] بيستخدموا أرقام الخروج` }],
          mac: ["both", "نفس الـ curl على الماك. و [[file]] موجود."],
          teach: R`## ١. المعمل: سيرفر عليه «حماية من البوتات»

~~~js guard.js
// lab site behind a "bot guard": blocks clients that look like scripts
const http = require('http');
const xlsx = require('fs').readFileSync('sheet.xlsx');           // an .xlsx file is a zip inside
http.createServer((req, res) => {
  const ua = req.headers['user-agent'] || '';
  console.log(req.method, req.url, JSON.stringify(ua));
  if (/curl\/|python-requests|wget/i.test(ua)) {             // script-looking UA: a small HTML page, not the file
    res.writeHead(403, { 'content-type': 'text/html' });
    return res.end('<html><body><h1>Access denied</h1><p>Checking your browser...</p></body></html>\n');
  }
  if (!req.headers['accept-language']) return req.socket.destroy();   // "browser" UA but no browser headers: drop it
  if (req.url === '/docs/report.pdf') { res.writeHead(200, { 'content-type': 'application/pdf' }); return res.end('%PDF-1.7\n' + 'x'.repeat(5000)); }
  if (req.url === '/dl/16809ed2c7') {
    res.writeHead(200, { 'content-type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    return res.end(xlsx);
  }
  res.writeHead(404, { 'content-type': 'text/plain' }); res.end('not found\n');
}).listen(+process.argv[2] || 8795, () => console.log('guard on', +process.argv[2] || 8795));
~~~

- سطر الـ [[regex]]: أي User-Agent فيه [[curl/]] أو [[python-requests]] أو [[wget]] ياخد [[403]] وصفحة HTML صغيرة. ده أبسط شكل لحماية حقيقية (الحقيقية بتبص على حاجات أكتر بكتير).
- [[accept-language]]: المتصفح دايمًا بيبعت اللغات اللي بيفضّلها. طلب بيقول إنه متصفح ومش باعتها = مشكوك فيه، فالسيرفر بيقفل الاتصال من غير رد.
- [[sheet.xlsx]]: ملف zip صغير اتعمل بـ [[System.IO.Compression.ZipFile]] في PowerShell، بيترد على لينك ملوش امتداد.

~~~bash
node guard.js 8795 &
URL=http://127.0.0.1:8795/docs/report.pdf
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'
~~~

## ٢. العَرَض: 403 من curl

~~~text curl -sIL "$URL" | head -3   (curl 8.23.0، Git Bash)
HTTP/1.1 403 Forbidden
content-type: text/html
Date: Wed, 23 Dec 2026 00:16:31 GMT
~~~

[[403]] = «فهمت طلبك ومش هديك». بس مين اللي مش هيديك؟ الصفحة ممنوعة على الكل، ولا عليك انت بس؟

## ٣. التضييق: كود ونوع وحجم، وبعدين غيّر حاجة واحدة

~~~bash
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" "$URL"
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" -A "$UA" "$URL"; echo "exit=$?"
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" -A "$UA" -H "Accept-Language: en-US,en;q=0.9" "$URL"
~~~

~~~text
403 text/html 80
000  0
exit=52
200 application/pdf 5009
~~~

اقرا التلات سطور:

| الطلب | الناتج | معناه |
|---|---|---|
| curl عادي | [[403 text/html 80]] | صفحة HTML صغيرة. اللينك عايز PDF، فده مش الملف، ده صفحة «ممنوع» |
| [[-A]] متصفح بس | [[000]] و 0 بايت و [[exit=52]] | السيرفر قفل الاتصال من غير ما يرد ([[curl: (52) Empty reply from server]]). الـ UA عدّى، وحاجة تانية لأ |
| [[-A]] و [[Accept-Language]] | [[200 application/pdf 5009]] | الملف نفسه |

يعني اللينك سليم، والسيرفر بيحكم على **شكل الطلب**. ولوج السيرفر بيأكّد:

~~~text guard.log
HEAD /docs/report.pdf "curl/8.23.0"
GET /docs/report.pdf "curl/8.23.0"
GET /docs/report.pdf "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
~~~

**ليه حاجة واحدة في كل مرة؟** لو غيّرت الـ UA والـ headers مع بعض ونجح، مش هتعرف مين فيهم اللي فرق. وفي الحالة الحقيقية [[-A]] لوحده عدّى عند سيرفر، ورجّع [[000]] عند سيرفر تاني.

## ٤. 000 مش رقم واحد: exitcode بيفرّق

~~~bash
for u in http://127.0.0.1:8799/down "$URL"; do
  curl -s -o /dev/null -A "$UA" -w "%{http_code} exit=%{exitcode} %{errormsg}\n" "$u"
done
~~~

~~~text
000 exit=7 Failed to connect to 127.0.0.1:8799 after 0 ms: Could not connect to server
000 exit=52 Empty reply from server
~~~

- [[exit=7]]: مفيش حد بيسمع على البورت ده خالص (السيرفر واقف، أو العنوان غلط).
- [[exit=52]]: فيه سيرفر، وقبل الاتصال، وقفله من غير رد. ده شكل حماية أو بروكسي، مش لينك ميت.
- [[%{exitcode}]] و [[%{errormsg}]] موجودين في curl 7.75 والأحدث. في نسخة أقدم: [[echo $?]] بعد الأمر.

## ٥. الملف اللي ملوش امتداد

لينك تنزيل زي [[/dl/16809ed2c7]]: نزل ملف، بس ده إيه؟

~~~bash
curl -sS -o dl.bin -w "%{http_code} %{content_type} %{size_download}\n" -A "$UA" -H "Accept-Language: en" http://127.0.0.1:8795/dl/16809ed2c7
file dl.bin
head -c 4 dl.bin | od -c | head -1
~~~

~~~text
200 application/vnd.openxmlformats-officedocument.spreadsheetml.sheet 266
dl.bin: Zip archive data, made by v2.0, extract using at least v2.0, last modified Dec 23 2026 02:16:52, uncompressed size 4, method=deflate
0000000   P   K 003 004
~~~

- [[content_type]] من السيرفر: [[spreadsheetml.sheet]] = ملف Excel الحديث ([[.xlsx]]).
- [[file]] بيقرا أول بايتات ويقول [[Zip archive data]]: ملفات [[.xlsx]] و [[.docx]] و [[.pptx]] كلها zip من جوه. ([[file]] بيقول [[Microsoft Excel 2007+]] لما يلاقي ملفات Excel الحقيقية جوه الـ zip، وملف المعمل ده بسيط فشافه zip بس.)
- [[PK 003 004]]: أول ٤ بايتات في أي zip (الحرفين [[PK]] من اسم صاحب الصيغة).
- الاتنين متفقين، فـ [[mv dl.bin report.xlsx]]. ولو [[file]] قال [[HTML document]] يبقى اللي نزل صفحة خطأ، مش الملف، حتى لو الكود [[200]].

## ٦. PowerShell: نفس السيرفر

~~~text pwsh 7.7
PS> try { Invoke-WebRequest $URL } catch { "{0} {1}" -f [int]$_.Exception.Response.StatusCode, $_.Exception.Message }
0 An error occurred while sending the request.
PS> (Invoke-WebRequest $URL -Headers @{ 'Accept-Language' = 'en' }).Headers['Content-Type']
application/pdf
~~~

والـ UA اللي PowerShell بعته (من لوج السيرفر): [[Mozilla/5.0 (Windows NT 10.0; Microsoft Windows 10.0.26300; en-US) PowerShell/7.7.1]]. بيبدأ بـ [[Mozilla/5.0]]، فعدّى أول فحص، ووقع في التاني. يعني نفس الرابط ممكن يقع مع أداة وينجح مع تانية لسبب مالوش علاقة بالرابط.

## ٧. سكربت فحص اللينكات: «مكسور» ولا «مش متأكد»؟

~~~bash links.sh
while read -r url; do
  code=$(curl -s -o /dev/null -L --max-time 10 -w "%{http_code}" "$url")
  case $code in
    2??)             echo "ok      $code $url" ;;
    404|410)         echo "BROKEN  $code $url" ;;
    401|403|429|000) echo "UNSURE  $code $url  (open it in a browser before calling it broken)" ;;
    *)               echo "CHECK   $code $url" ;;
  esac
done < links.txt
~~~

~~~text bash links.sh
ok      200 http://127.0.0.1:8796/guide
BROKEN  404 http://127.0.0.1:8796/gone
UNSURE  403 http://127.0.0.1:8795/docs/report.pdf  (open it in a browser before calling it broken)
UNSURE  000 http://127.0.0.1:8799/down  (open it in a browser before calling it broken)
~~~

- [[404]] و [[410]]: السيرفر قال صراحة إن الصفحة مش موجودة. ده «مكسور».
- [[401]] و [[403]] و [[429]] (كتير عليك، استنى) و [[000]]: السيرفر رفضك **انت** أو مارد. ده «مش متأكد»، ويتأكد من متصفح حقيقي أو من أرشيف الويب.
- [[--max-time 10]]: سيرفر بيعلّق ميوقفش اللوب كله.
- [[case]] مع [[2??]]: أي كود بيبدأ بـ 2.

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تمسح اللينك من المراجع لأنه 403 | اللينك شغال. السكربت هو اللي اترفض |
| تحط UA متصفح في كل سكربت وتقفل الموضوع | ممكن يعدّي فحص ويقع في التاني (زي [[000]] هنا)، وفيه مواقع قاصدة تمنع السكربتات، واحترام ده جزء من الشغل |
| تصدّق [[200]] من غير ما تبص على النوع | صفحات خطأ كتير بترجع [[200]] و [[text/html]]. [[content_type]] و [[file]] بيكشفوها |`,
          deep: {
            why: R`الكود لوحده بيقول السيرفر قرّر إيه، مش ليه. والحماية من البوتات بتحكم على الطلب من شكله (الـ User-Agent، والـ headers، وترتيبهم، وسرعة الطلبات)، فنفس اللينك بيرد مختلف حسب مين بيسأل. علشان كده [[403]] من سكربت معناه «السيرفر مش عايز يكلّم السكربت ده»، مش «الصفحة مش موجودة».`,
            how: R`(١) [[-w "%{http_code} %{content_type} %{size_download}"]]: الرد صفحة صغيرة ولا الملف؟ (٢) غيّر [[-A]] بس، وبعدها header واحد كمان لو لزم. (٣) [[000]]: بص على [[%{exitcode}]] (7 = مفيش سيرفر، 52 = قفل من غير رد، 28 = timeout). (٤) ملف من غير امتداد: [[content_type]] و [[file]] و أول بايتات. (٥) في السكربت: [[403/401/429/000]] = UNSURE.`,
            when: R`فحص لينكات مراجع أو documentation، وتنزيل ملفات عامة (PDF، Excel) في سكربت، و CI بيفحص اللينكات الميتة، وأي مرة لينك «شغال في المتصفح ومش شغال في الترمنال».`,
            mistakes: R`- تحكم إن اللينك ميت من [[403]].
- تغيّر كذا حاجة مع بعض، فمتعرفش مين اللي فرق.
- تحفظ صفحة HTML باسم [[.pdf]] لأن الكود كان [[200]].
- تعتبر [[000]] كله واحد.
- تستخدم UA متصفح عشان تعدّي حماية موقع قافل السكربتات قاصد.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (curl 8.23.0، و [[file]] بتاع Git Bash) وفي pwsh 7.7.1 ([[Invoke-WebRequest]])، بسيرفر Node المعمل على [[127.0.0.1]]. السيرفر بيقلّد حماية بسيطة بس، والحمايات الحقيقية بتبص على حاجات أكتر (من وثائقها، مش متجرّبة هنا). معنى أكواد الخروج 7 و 52 و 28 من صفحة exit codes في وثائق curl.`,
          ref: [
            { t: "curl man page (-A, -H, -w, --max-time)", url: "https://curl.se/docs/manpage.html" },
            { t: "curl --write-out variables (http_code, content_type, exitcode)", url: "https://everything.curl.dev/usingcurl/verbose/writeout.html" },
            { t: "curl exit codes", url: "https://curl.se/libcurl/c/libcurl-errors.html" },
            { t: "MDN: 403 Forbidden", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/403" },
            { t: "file(1)", url: "https://man7.org/linux/man-pages/man1/file.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وحلّل:** فحص لينك طلّع السطر ده: [[403 text/html 80]]، ونفس اللينك بـ [[-A "Mozilla/5.0 …"]] طلّع [[200 application/pdf 5009]]. اللينك مكسور؟ ولو تاني سطر كان [[403 text/html 80]] برضه، تعمل إيه؟`, done: R`قلت إن الأول مش مكسور (السيرفر بيرفض الـ UA)، وفي التاني جرّبت header زيادة ومتصفح قبل ما تحكم.`, sol: R`**الإجابة:**

- **مش مكسور.** الفرق الوحيد بين الطلبين هو الـ User-Agent، والتاني جاب الـ PDF نفسه ([[application/pdf]] و ٥٠٠٩ بايت). السيرفر بيرفض شكل curl.
- لو الاتنين [[403]]: لسه مش «مكسور». جرّب header تاني بيبعته المتصفح ([[Accept-Language]])، وبعدين افتحه في متصفح حقيقي. في المعمل، الـ UA لوحده رجّع [[000]] و [[exit=52]]، والـ UA مع [[Accept-Language]] رجّع [[200]].
- لو المتصفح كمان قال 403 أو «Access denied»: الصفحة فعلًا ممنوعة (محتاجة تسجيل دخول، أو اتقفلت).` },
            { lvl: 'تطبيق', t: R`**ابني:** وسّع [[links.sh]] بحيث يطبع في سطر الـ UNSURE رقم خروج curl ورسالته، ويطبع في الآخر عدد كل نوع (ok، BROKEN، UNSURE). جرّبه على نفس [[links.txt]].`, done: R`سطر الـ [[000]] فيه [[exit=7]] ورسالة [[Failed to connect]]، وسطر الـ [[403]] فيه [[exit=0]]، وفي الآخر [[ok=1 BROKEN=1 UNSURE=2]].`, sol: R`~~~bash links2.sh
declare -A n
while read -r url; do
  read -r code ex msg < <(curl -s -o /dev/null -L --max-time 10 -w "%{http_code} %{exitcode} %{errormsg}\n" "$url")
  case $code in
    2??)             k=ok ;;
    404|410)         k=BROKEN ;;
    401|403|429|000) k=UNSURE ;;
    *)               k=CHECK ;;
  esac
  n[$k]=$(( $__{n[$k]:-0} + 1 ))
  if [ "$k" = UNSURE ]; then echo "UNSURE  $code $url  exit=$ex $msg"; else echo "$k  $code $url"; fi
done < links.txt
echo "ok=$__{n[ok]:-0} BROKEN=$__{n[BROKEN]:-0} UNSURE=$__{n[UNSURE]:-0}"
~~~

~~~text bash links2.sh
ok  200 http://127.0.0.1:8796/guide
BROKEN  404 http://127.0.0.1:8796/gone
UNSURE  403 http://127.0.0.1:8795/docs/report.pdf  exit=0 
UNSURE  000 http://127.0.0.1:8799/down  exit=7 Failed to connect to 127.0.0.1:8799 after 0 ms: Could not connect to server
ok=1 BROKEN=1 UNSURE=2
~~~

- [[read -r code ex msg < <(…)]]: سطر الـ [[-w]] فيه ٣ أجزاء، و [[read]] بيقسمهم: أول كلمة للكود، والتانية لرقم الخروج، والباقي كله (بمسافاته) لـ [[msg]].
- [[exit=0]] مع [[403]]: curl نفسه نجح (وصل واستلم رد). الـ 403 قرار السيرفر. [[exit]] مش صفر = الطلب نفسه ماكملش.
- [[declare -A n]]: مصفوفة بأسماء (bash 4 والأحدث، ومش موجودة في bash 3.2 بتاع الماك القديم). [[$__{n[$k]:-0}]] = صفر لو لسه متعدّش.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك + بيانات:** نزّل ملف من لينك ملوش امتداد في المعمل ([[/dl/16809ed2c7]])، واكتب سكربت [[name-it.sh]] بياخد الملف ويختار الامتداد الصح من [[content_type]] (اللي curl رجّعه)، ويرفض لو الملف طلع HTML. مستعيناً بـ [[man curl]]: إزاي تخلي curl نفسه يكتب الـ [[content_type]] في متغير وانت بتنزّل؟`, done: R`[[report.xlsx]] اتعمل، وصفحة الـ 403 اترفضت برسالة.`, sol: R`~~~bash name-it.sh
url=$1 base=$2
ct=$(curl -sS -o dl.tmp -w "%{content_type}" -A "$UA" -H "Accept-Language: en" "$url") || exit 1
case $ct in
  application/pdf*)                                   ext=pdf ;;
  *spreadsheetml.sheet*)                              ext=xlsx ;;
  *wordprocessingml.document*)                        ext=docx ;;
  text/html*) echo "got an HTML page, not a file ($ct)" >&2; rm -f dl.tmp; exit 2 ;;
  *) echo "unknown type: $ct" >&2; exit 3 ;;
esac
mv dl.tmp "$base.$ext" && echo "saved $base.$ext ($(wc -c < "$base.$ext" | tr -d ' ') bytes)"
~~~

~~~text
$ bash name-it.sh http://127.0.0.1:8795/dl/16809ed2c7 report
saved report.xlsx (266 bytes)
$ UA=curl/8 bash name-it.sh http://127.0.0.1:8795/docs/report.pdf guide
got an HTML page, not a file (text/html)
~~~

- من [[man curl]] (قسم [[-w, --write-out]]): [[-w "%{content_type}"]] بيطبع النوع **بعد** ما التنزيل يخلص، و [[-o]] بيكتب الجسم في ملف، فالـ stdout فيه النوع بس، و [[ct=$(…)]] بياخده.
- [[case]] بـ [[*spreadsheetml.sheet*]]: النوع ممكن ييجي معاه [[; charset=…]]، فالنجوم بتخلي المقارنة تشتغل.
- رفض [[text/html]] أهم سطر: من غيره صفحة «Access denied» كانت هتتحفظ باسم [[guide.pdf]].
- [[UA=curl/8]]: عشان نشوف حالة الرفض، شغّلناه بـ UA شكله سكربت.` },
          ],
        },
        {
          cmd: "curl لملف متشارك: اللي نزل ده الملف؟",
          title: "العميل بعت لينك Drive للوجو، و curl نزّل logo.png وقال كله تمام، والصورة مبتفتحش: خمس حاجات ممكن تنزل مكان الملف، وسكربت بيرفضهم",
          learn: R`تنزّل ملف من لينك مشاركة بـ [[curl]] وتعرف من أول بايتات إنه هو. وتفهم ليه [[-L]] و [[-f]] والاقتباس حوالين اللينك مش زينة. وتكمّل تحميل اتقطع، وتعمل سكربت مبيدّيش الملف اسمه غير لما يتأكد منه.`,
          out: R`[[not a pdf: 200 text/html …/login]] و [[the page says: Sign in to continue]] بدل ملف اسمه [[prices.pdf]] جواه صفحة تسجيل دخول.`,
          desc: R`العميل بعت لينك فيه اللوجو. دوست كليك يمين ← Copy link، وكتبت:

~~~bash
curl -s -o logo.png "https://…/file/logo-9f2/view"; echo $?
~~~

طبع [[0]]، يعني نجح. حطيت الصورة في الموقع: مربع مكسور. فتحتها ببرنامج الصور: «ملف تالف». العميل بيقول شغالة عنده.

محدش كداب. [[curl]] نزّل اللي اللينك بيشاور عليه، واللينك ده بيشاور على **صفحة فيها الصورة**، مش على الصورة. والامتداد [[.png]] انت اللي كتبته.`,
          example: R`curl -s -o 1.png "$U/file/logo-9f2/view"; file 1.png
curl -s -o 2.png "$U/uc?export=download&id=logo-9f2"; file 2.png
curl -sL -o 3.png "$U/uc?export=download&id=logo-9f2"; file 3.png
curl -sfL -o 8.png "$U/uc?export=download&id=gone"; echo "exit=$?"
curl -sSL -C - -o 9.gz "$U/uc?export=download&id=orders-4c1&confirm=t"; gzip -t 9.gz
bash get.sh "$U/uc?id=logo-9f2" logo.png`,
          lines: [
            R`لينك العرض. [[file]] بيقرا أول بايتات ويقول النوع الحقيقي، ومبيبصش على الامتداد.`,
            R`لينك التحميل من غير [[-L]]: السيرفر قال «روح العنوان التاني» و [[curl]] مراحش. ملف فاضي.`,
            R`[[-L]] = امشي ورا التحويلات. دي أول مرة الملف ينزل فعلًا.`,
            R`[[-f]] = لو السيرفر رد بخطأ (404)، متكتبش صفحة الخطأ في الملف واخرج بـ [[22]].`,
            R`[[-C -]] = كمّل من مكان ما وقفت: بيبص على حجم الملف اللي عندك ويطلب الباقي. وبعدها [[gzip -t]] بيقرا الملف المضغوط لآخره ويتأكد إنه كامل.`,
            R`السكربت بتاع الدرس: كل ده مع بعض.`,
          ],
          try: R`افتح فولدر Downloads وشغّل [[file *]] (Git Bash أو لينكس أو ماك). فيه حاجة اسمها [[.pdf]] أو [[.zip]] و [[file]] بيقول عليها [[HTML document]]؟`,
          pre: ["bash/curl", { to: "web/الرابط بيرجّع 200 والملف مش موجود", why: R`نفس الفكرة لما بتفحص لينك من غير ما تنزّله` }, { to: "files/magic bytes", why: R`أول بايتات في الملف = نوعه الحقيقي` }],
          teach: R`## ٠. المعمل

محتاجين خدمة مشاركة نجرّب عليها من غير حساب ولا ملفات حد. دي نسخة صغيرة على جهازك بتتصرف زيهم:

~~~js share.mjs
// share.mjs : خدمة مشاركة ملفات مخترعة على جهازك، فيها اللي بيقابلك في الخدمات الحقيقية
import http from "node:http";
import zlib from "node:zlib";

// صورة PNG حقيقية: لون واحد، 240 في 80
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(zlib.crc32(body), body.length + 4);
  return out;
};
const size = Buffer.from([0, 0, 0, 240, 0, 0, 0, 80, 8, 2, 0, 0, 0]);
const rows = Buffer.concat(Array.from({ length: 80 }, () => Buffer.from([0, ...Array(240).fill([30, 110, 90]).flat()])));
const png = Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", size), chunk("IDAT", zlib.deflateSync(rows)), chunk("IEND", Buffer.alloc(0))]);
// ملف طلبات كبير مضغوط
const csv = Array.from({ length: 200_000 }, (_, i) => $__bt$__{i},P-$__{(i * 7919) % 100_003},$__{(i * 31) % 97}$__bt).join("\n");

const files = {
  "logo-9f2": { name: "logo final.png", type: "image/png", body: png },
  "orders-4c1": { name: "orders.csv.gz", type: "application/gzip", body: zlib.gzipSync(csv), big: true },
  "prices-77a": { locked: true },
};

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost"), query = url.searchParams;
  const file = files[query.get("id") ?? url.pathname.split("/")[2]];
  const html = (code, title) => { res.writeHead(code, { "content-type": "text/html" }); res.end($__bt<!doctype html><title>$__{title}</title>$__bt); };
  const go = (to) => { res.writeHead(302, { location: to }); res.end(); };

  if (url.pathname === "/login") return html(200, "Sign in to continue");
  if (!file) return html(404, "File not found");
  if (file.locked) return go("/login");
  if (url.pathname.startsWith("/file/")) return html(200, $__bt$__{file.name} - viewer$__bt);
  if (url.pathname === "/uc") return go($__bt/download$__{url.search}$__bt);
  if (file.big && query.get("confirm") !== "t") return html(200, "Too large to scan for viruses. Download anyway?");

  const from = Number(/bytes=(\d+)-/.exec(req.headers.range ?? "")?.[1] ?? 0), rest = file.body.subarray(from);
  const head = { "content-type": file.type, "content-length": rest.length, "content-disposition": $__btattachment; filename="$__{file.name}"$__bt };
  if (from) head["content-range"] = $__btbytes $__{from}-$__{file.body.length - 1}/$__{file.body.length}$__bt;
  res.writeHead(from ? 206 : 200, head);
  if (!query.has("cut") || from) return res.end(rest);
  res.write(rest.subarray(0, 500_000));                 // cut: النت قطع في النص
  setTimeout(() => res.destroy(), 300);
}).listen(4893, () => console.log("ready"));
~~~

~~~bash
node share.mjs                       # ترمنال لوحده. محتاج Node 22.2 أو أحدث (zlib.crc32)
U=http://localhost:4893              # في الترمنال التاني، في فولدر فاضي
~~~

مش محتاج تفهم حتة الـ PNG: بتعمل صورة حقيقية من غير مكتبات. المهم اللي تحت: لينك عرض ([[/file/…/view]])، ولينك تحميل ([[/uc]]) بيحوّل لعنوان تاني، وملف كبير بيطلب تأكيد، وملف مقفول بيحوّل لتسجيل الدخول، وملف اتمسح.

---

## ١. خمس حاجات بتنزل مكان الملف

**الأولى: صفحة العرض.**

~~~text
$ curl -s -o 1.png "$U/file/logo-9f2/view"; file 1.png
1.png: HTML document, ASCII text, with no line terminators
~~~

**التانية: ولا حاجة.** عدّلنا للينك التحميل:

~~~text
$ curl -s -o 2.png "$U/uc?export=download&id=logo-9f2"; file 2.png
2.png: empty
~~~

السيرفر رد [[302]]: «الملف في العنوان ده». المتصفح بيروح لوحده، و [[curl]] لأ غير لما تقوله [[-L]]:

~~~text
$ curl -sL -o 3.png "$U/uc?export=download&id=logo-9f2"; file 3.png
3.png: PNG image data, 240 x 80, 8-bit/color RGB, non-interlaced
~~~

ده الملف. [[file]] قال النوع والمقاس كمان.

**التالتة: سؤال.** نفس الشكل مع ملف كبير:

~~~text
$ curl -sL -o 4.gz "$U/uc?export=download&id=orders-4c1"; file 4.gz; cat 4.gz
4.gz: HTML document, ASCII text, with no line terminators
<!doctype html><title>Too large to scan for viruses. Download anyway?</title>
~~~

الخدمة بتسأل «أنزّله من غير ما أفحصه من الفيروسات؟» وده زرار في صفحة. في معملنا الإجابة [[&confirm=t]] في اللينك. افهم السؤال قبل ما تجاوب: الملف ده محدش فحصه، فاعمله انت.

**الرابعة: صفحة تسجيل دخول.** ملف مش متشارك مع «أي حد معاه اللينك»:

~~~text
$ curl -sL -o 6.png "$U/uc?export=download&id=prices-77a"; file 6.png
6.png: HTML document, ASCII text, with no line terminators
~~~

عند العميل شغال لأنه داخل بحسابه. الحل عنده هو: يغيّر المشاركة. متطلبش باسورده.

**الخامسة: صفحة «مش موجود».** هنا بس فيه خيار بيمسكها:

~~~text
$ curl -sL  -o 7.png "$U/uc?export=download&id=gone"; echo "exit=$?"    exit=0    وصفحة HTML في 7.png
$ curl -sfL -o 8.png "$U/uc?export=download&id=gone"; echo "exit=$?"    exit=22   ومفيش ملف
~~~

**[[-f]] مسكت الخامسة بس.** الأولى والتالتة والرابعة كودهم [[200]]: السيرفر شايف إنه رد صح. اللي بيمسكهم هو محتوى الملف.

---

## ٢. اللينك من غير اقتباس

~~~text
$ curl -sL -o amp.gz http://localhost:4893/uc?export=download&id=logo-9f2
exit=0 id=logo-9f2
amp.gz: HTML document, ASCII text, with no line terminators
~~~

[[&]] في الشِل معناها «شغّل اللي قبلي في الخلفية». فاللي اتبعت [[…/uc?export=download]] من غير رقم، والباقي [[id=logo-9f2]] بقى **متغير** في الترمنال. (طبعته في السطر التاني.) أي لينك فيه [[?]] أو [[&]] يتحط بين علامتين، دايمًا.

---

## ٣. التحميل اتقطع

~~~text
$ curl -sSL -o 9.gz "$U/uc?…&id=orders-4c1&confirm=t&cut=1"
curl: (18) end of response with 828471 bytes missing          exit=18
$ file 9.gz
9.gz: gzip compressed data, from TOPS/20, original size modulo 2^32 1686568357
$ gzip -t 9.gz
gzip: 9.gz: unexpected end of file
~~~

- [[file]] قال [[gzip]]، **وهو مقطوع**. أول البايتات سليمة، وهو مبيبصش أبعد. [[file]] بيجاوب «نوعه إيه؟» مش «كامل؟».
- [[curl]] عرف لأن السيرفر قال الحجم في الأول ([[Content-Length]]). [[-S]] هي اللي خلّته يطبع السبب مع [[-s]].
- رقم الخروج ١٨. اللي بيتجاهل [[$?]] عنده ملف نصه ضايع.

~~~text
$ curl -sSL -C - -o 9.gz "$U/uc?…&id=orders-4c1&confirm=t"
$ gzip -t 9.gz && cmp 9.gz 5.gz && echo same
same
~~~

كمّل ونزّل الناقص بس، والناتج زي النسخة الكاملة بالبايت. **متستخدمش [[-C -]] غير لو متأكد إن اللي عندك أول نفس الملف:** لو كان صفحة HTML، هيلزق باقي الملف وراها.

---

## ٤. السكربت

~~~bash get.sh
#!/usr/bin/env bash
# get.sh <اللينك> <الملف> : نزّل، واتأكد من النوع من أول بايتات، وبعدها بس سمّيه باسمه
set -euo pipefail
url=$1 out=$2 part=$2.$$.part
[ -e "$out" ] && { echo "$out is already here" >&2; exit 1; }
case $(printf %s "$out" | tr 'A-Z' 'a-z') in
  *.png) want=89504e47 ;; *.jpg | *.jpeg) want=ffd8ff ;; *.pdf) want=25504446 ;;
  *.zip | *.docx | *.xlsx) want=504b0304 ;; *.gz) want=1f8b ;;
  *) echo "no signature for $out" >&2; exit 2 ;;
esac
trap 'rm -f -- "$part"' EXIT
info=$(curl -fsSL --proto '=http,https' --connect-timeout 10 --retry 2 -o "$part" -w '%{http_code} %{content_type} %{url_effective}' --url "$url")
got=$(head -c 4 "$part" 2> /dev/null | od -An -tx1 | tr -d ' \n') || true
if [[ $got != "$want"* ]]; then
  echo "not a $__{out##*.}: $info" >&2
  echo "the page says: $(grep -aoiE '<title>[^<]*' "$part" 2> /dev/null | head -1 | cut -c8-)" >&2
  exit 3
fi
mv -- "$part" "$out"
echo "$out $(wc -c < "$out" | tr -d ' ') bytes, $info"
~~~

بالترتيب:

1. **[[set -euo pipefail]]**: أي أمر يفشل يوقف السكربت. فلو [[curl]] خرج بـ ١٨ أو ٢٢ مبنكملش.
2. الاسم موجود؟ ارفض. مبنكتبش فوق ملف عندك.
3. **[[want]]**: أول بايتات كل نوع، بالـ hex. [[docx]] و [[xlsx]] جواهم zip. ونوع مش في القايمة؟ مش هنخمّن. ([[tr]] بيخلّي الاسم حروف صغيرة عشان [[LOGO.PNG]]. فيه اختصار [[$__{out,,}]] بس مش شغال في bash القديم بتاع الماك.)
4. **[[$part]]**: التحميل باسم مؤقت، و [[trap]] بيمسحه مهما حصل. **الاسم الحقيقي بيتاخد في الآخر بس**، فوجود [[logo.png]] معناه إنه اتفحص. و [[$$]] رقم التشغيلة دي، فلو شغّلت السكربت مرتين مع بعض كل واحدة بتكتب في ملف لوحدها.
   - **[[--proto '=http,https']]** و **[[--url "$url"]]**: اللينك جاي من بره. من غيرهم «لينك» زي [[file:///…]] بينسخ ملف من **جهازك انت**، و «لينك» أوله [[-]] بيتقري كأنه خيار لـ [[curl]].
5. **[[od -An -tx1]]**: أول ٤ بايت بالـ hex، و [[tr]] بيشيل المسافات.
6. مش مطابق؟ اطبع الكود والنوع والعنوان **الأخير**، وعنوان الصفحة. غالبًا عنوان الصفحة بيقولك تعمل إيه.

~~~text الخمس حالات
$ bash get.sh "$U/uc?id=logo-9f2" logo.png
logo.png 301 bytes, 200 image/png http://localhost:4893/download?id=logo-9f2

$ bash get.sh "$U/file/logo-9f2/view" logo2.png
not a png: 200 text/html http://localhost:4893/file/logo-9f2/view
the page says: logo final.png - viewer

$ bash get.sh "$U/uc?id=orders-4c1" orders.csv.gz
not a gz: 200 text/html http://localhost:4893/download?id=orders-4c1
the page says: Too large to scan for viruses. Download anyway?

$ bash get.sh "$U/uc?id=prices-77a" prices.pdf
not a pdf: 200 text/html http://localhost:4893/login
the page says: Sign in to continue

$ bash get.sh "$U/uc?id=gone" gone.pdf
curl: (22) The requested URL returned error: 404
~~~

> **حدوده:** بيثبت إن الملف **من النوع ده** ووصل كامل **لو السيرفر قال الحجم**. سيرفر مبيبعتش [[Content-Length]] وقطع في النص، [[curl]] ميعرفش، فاقرا الملف لآخره: [[gzip -t]] أو [[unzip -t]]. مبيثبتش إنه آمن، ولا إنه الملف الصح. ملف zip فيه فيروس هيعدّي. افتحه في فولدر لوحده، ومتشغّلش اللي جواه.

---

## ٥. على Google Drive الحقيقي

اللينك اللي بيتنسخ شكله [[drive.google.com/file/d/<ID>/view]]، والـ [[<ID>]] هو اللي بين [[/d/]] و [[/view]]. والمعروف بين الناس:

~~~bash
bash get.sh "https://drive.google.com/uc?export=download&id=<ID>" logo.png
~~~

الشكل ده **مش مكتوب في وثائق جوجل للمطورين**، وممكن يتغيّر في أي يوم. جرّبته برقم مخترع ورجّع [[404]] عادي؛ مجرّبتوش على ملف حقيقي هنا. لسكربت بيشتغل كل يوم، الطريق الرسمي هو Drive API (الرابط تحت). ولملف مرة واحدة: نزّله من المتصفح، وشغّل عليه [[file]] برضه.`,
          deep: {
            why: R`ملف غلط بالاسم الصح أسوأ من ملف ناقص. الناقص بيوقف السكربت؛ الغلط بيعدّي، وبيترفع، وبيتعمله backup، ويبان عند الزائر.`,
            how: R`رقم خروج [[curl]] بيجاوب سؤال واحد: «النقل تم؟». الكود [[200]] بيجاوب: «السيرفر عنده رد؟». ولا واحد فيهم بيقول «ده اللي انت عايزه». دي إجابتها في الملف نفسه، عشان كده بنقرا أول بايتات. PNG بيبدأ دايمًا بـ [[89 50 4e 47]]، وبايتات [[50 4e 47]] هي حروف PNG.`,
            when: R`أي [[curl]] أو [[wget]] في سكربت، أو Dockerfile، أو CI. ولو صاحب الملف ناشر [[sha256]]، قارن بيه: ده بيثبت إنه **نفس** الملف، وأقوى من كل اللي فوق.`,
            mistakes: R`- [[curl -O]] على لينك عرض.
- لينك فيه [[&]] من غير اقتباس.
- [[-s]] من غير [[-S]]: بيسكّت الأخطاء كمان.
- تتأكد بالحجم أو بالامتداد.
- [[-J]] في فولدر شغلك: **السيرفر** هو اللي بيختار الاسم. خد فولدر فاضي (التمرين التاني).`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز 11: curl 8.23.0 و Node 24. وسكربت [[get.sh]] اتجرّب كمان على bash 3.2 (نسخة الماك) في كونتينر بملفات جاهزة بدل التحميل، ومتجرّبش على ماك نفسه. نص رسايل [[curl]] بيختلف بين النسخ، وأرقام الخروج (١٨ و ٢٢ و ٢٣) ثابتة ومكتوبة في الـ man page. واللينكات اللي فيها [[…]] مختصرة عشان الشاشة، والكامل في المثال فوق.`,
          ref: [
            { t: "curl man page: -L و -f و -C و -J وأرقام الخروج", url: "https://curl.se/docs/manpage.html" },
            { t: "Google Drive API: Download files", url: "https://developers.google.com/workspace/drive/api/guides/manage-downloads" },
            { t: "RFC 6266: Content-Disposition", url: "https://www.rfc-editor.org/info/rfc6266/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت قديم فيه [[curl -s -o app.zip $LINK && unzip app.zip]]. قول تلات حالات الجزء الأول «ينجح» فيها و [[unzip]] يقع، وأقل تعديل يمسك كل واحدة.`, done: R`تلات حالات مختلفة، ولكل واحدة خيار أو فحص.`, sol: R`1. **تحويل:** [[app.zip]] فاضي. الحل [[-L]].
2. **404 أو 500:** صفحة خطأ جوه [[app.zip]]. الحل [[-f]].
3. **200 وصفحة HTML** (تأكيد أو تسجيل دخول): مفيش خيار في [[curl]] بيمسكها. الحل [[head -c 2 app.zip]] لازم تطلع [[PK]].

~~~bash
curl -fsSL -o app.zip "$LINK" && [ "$(head -c 2 app.zip)" = PK ] && unzip app.zip
~~~

و [["$LINK"]] بين علامتين كمان: من غيرهم، لينك فيه مسافة أو [[*]] بيتقسم أو يتفك. ([[&]] جوه **متغير** مبتشتغلش كخلفية، دي بس لما تكتبها بإيدك.)` },
            { lvl: 'تطبيق', t: R`**خلّي السيرفر يسمّي:** عايز الملف باسمه الأصلي عند العميل. استخدم [[-OJ]] في فولدر جديد، وشغّل الأمر مرتين. إيه اللي بيحصل في التانية؟ وليه لازم فولدر جديد؟`, done: R`ملف اسمه [[logo final.png]]، والمرة التانية [[exit=23]] والملف الأول سليم.`, sol: R`~~~bash
mkdir in && cd in
curl -sSL -OJ "$U/uc?export=download&id=logo-9f2"; echo "exit=$?"; ls
curl -sSL -OJ "$U/uc?export=download&id=logo-9f2"; echo "exit=$?"
~~~

~~~text الناتج
exit=0
logo final.png
curl: (23) client returned ERROR on write of 60 bytes
exit=23
~~~

- [[-O]] = احفظ باسم، و [[-J]] = الاسم من [[Content-Disposition]] اللي السيرفر بعته، مش من آخر اللينك.
- المرة التانية [[curl]] رفض يكتب فوق ملف موجود. الرسالة مش واضحة، و ٢٣ معناها «معرفتش أكتب».
- **فولدر جديد** لأن الاسم جاي من بره: ممكن يبقى [[.bashrc]] أو [[.npmrc]]، وفي فولدر شغلك ده ملف بيتقري لوحده. وبعدها اسم فيه مسافة: متنساش العلامتين.` },
            { lvl: 'تطبيق', t: R`**كمّل المقطوع:** نزّل [[orders-4c1]] بـ [[&cut=1]] (بيقطع عند نص مليون بايت)، واثبت إن [[file]] مبيكشفوش، وكمّله، واثبت إنه بقى زي نسخة نزلت مرة واحدة.`, done: R`[[500000]] وبعدها [[1328471]]، و [[same]].`, sol: R`~~~bash
curl -sSL -o whole.gz "$U/uc?id=orders-4c1&confirm=t"
curl -sSL -o part.gz "$U/uc?id=orders-4c1&confirm=t&cut=1"; echo "exit=$?"; wc -c < part.gz
file part.gz; gzip -t part.gz
curl -sSL -C - -o part.gz "$U/uc?id=orders-4c1&confirm=t"; wc -c < part.gz
cmp whole.gz part.gz && echo same
~~~

~~~text الناتج
curl: (18) end of response with 828471 bytes missing
exit=18
500000
part.gz: gzip compressed data, from TOPS/20, original size modulo 2^32 1686568357
gzip: part.gz: unexpected end of file
1328471
same
~~~

وراه: [[curl]] بعت [[Range: bytes=500000-]]، والسيرفر رد [[206]] بالباقي. سيرفر مبيفهمش [[Range]] مش هيعرف يكمّل، وساعتها نزّل من الأول.

[[original size]] في سطر [[file]] رقم خيالي (١٫٦ جيجا)، لأنه بيقرا آخر ٤ بايت في الملف على إنهم الحجم، ودول بقوا بايتات عشوائية من النص. علامة صغيرة إن الملف مقطوع.` },
            { lvl: 'تحدي', t: R`**قايمة كاملة:** العميل بعت [[links.tsv]]: كل سطر لينك، و TAB، والاسم المطلوب. اكتب [[batch.sh]] ينزّل كله بـ [[get.sh]] في فولدر جديد، وميقفش عند أول غلطة، ويطلع بقايمة تبعتها للعميل.`, done: R`اتنين نزلوا واتنين في قايمة «اسأل عليهم»، والفولدر مفيهوش غير السليم، ورقم الخروج 1.`, sol: R`~~~bash batch.sh
#!/usr/bin/env bash
# batch.sh <links.tsv> <فولدر جديد> : كل سطر «لينك TAB اسم». مبيقفش عند أول غلطة
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd)
list=$(cat "$1") || exit 1
mkdir "$2" && cd "$2" || exit 1
good=0 bad=0
while IFS=$'\t' read -r url out; do
  [ -n "$url" ] || continue
  case $out in "" | */* | .*) echo "  bad name: $out" >&2; bad=$((bad + 1)); continue ;; esac
  if bash "$here/get.sh" "$url" "$out" < /dev/null; then good=$((good + 1)); else bad=$((bad + 1)); echo "  ^ $out: $url" >&2; fi
done <<< "$list"
echo "$good downloaded, $bad to ask about"
[ "$bad" -eq 0 ]
~~~

~~~bash
printf '%s\t%s\n' "$U/uc?id=logo-9f2" logo.png "$U/uc?id=orders-4c1&confirm=t" orders.csv.gz \
  "$U/uc?id=prices-77a" prices.pdf "$U/uc?id=gone" old.png > links.tsv
bash batch.sh links.tsv client-1
~~~

~~~text الناتج
logo.png 301 bytes, 200 image/png http://localhost:4893/download?id=logo-9f2
orders.csv.gz 1328471 bytes, 200 application/gzip http://localhost:4893/download?id=orders-4c1&confirm=t
not a pdf: 200 text/html http://localhost:4893/login
the page says: Sign in to continue
  ^ prices.pdf: http://localhost:4893/uc?id=prices-77a
curl: (22) The requested URL returned error: 404
  ^ old.png: http://localhost:4893/uc?id=gone
2 downloaded, 2 to ask about
~~~

- هنا **من غير** [[-e]]: عايزين نكمّل بعد الغلطة ونعدّها. جوه [[get.sh]] العكس.
- [[case $out in]]: الاسم جاي من ملف العميل. [[../site/logo.png]] كان هيتكتب بره الفولدر الجديد، فأي اسم فيه [[/]] أو أوله نقطة بيترفض.
- [[mkdir "$2"]] من غير [[-p]]: لو الفولدر موجود يقف، فمش هنخلط تسليم بتسليم.
- [[< /dev/null]]: عشان [[get.sh]] ميبلعش باقي القايمة لو حاجة جواه بتقرا من الـ stdin.
- [[printf '%s\t%s\n']] مع ٨ قيم بيكرر الشكل ٤ مرات.
- سطر [[the page says]] هو اللي هتنسخه للعميل: «ملف الأسعار محتاج تفتح المشاركة».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > s.mjs <<'X'
import http from "node:http";
const png = Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), Buffer.alloc(400)]);
http.createServer((q, r) => {
  const id = new URL(q.url, "http://x").searchParams.get("id");
  if (q.url === "/login") { r.writeHead(200, { "content-type": "text/html" }); return r.end("<title>Sign in</title>"); }
  if (id === "locked" || (id === "logo" && q.url.startsWith("/uc"))) { r.writeHead(302, { location: id === "locked" ? "/login" : "/d?id=logo" }); return r.end(); }
  if (id === "logo") { r.writeHead(200, { "content-type": "image/png" }); return r.end(png); }
  r.writeHead(404, { "content-type": "text/html" }); r.end("<title>gone</title>");
}).listen(4894, "127.0.0.1", () => console.log("ready"));
X
node s.mjs > ready.txt & server=$!
for i in $(seq 1 50); do grep -q ready ready.txt && break; sleep 0.2; done
U=http://127.0.0.1:4894; first() { head -c 4 "$1" | od -An -tx1 | tr -d ' \n'; }
curl -s -o a.png "$U/uc?id=logo"; echo "no -L: $(wc -c < a.png | tr -d ' ') bytes"
curl -sL -o b.png "$U/uc?id=logo"; echo "with -L: $(first b.png)"
curl -sfL -o c.png "$U/uc?id=locked"; echo "login page: exit=$? $(head -c 7 c.png)"
curl -sfL -o d.png "$U/uc?id=gone"; echo "gone: exit=$?"
kill $server`, expect: [R`no -L: 0 bytes`, R`with -L: 89504e47`, R`login page: exit=0 <title>`, R`gone: exit=22`] },
          ],
        },
      ]
    }
]);
