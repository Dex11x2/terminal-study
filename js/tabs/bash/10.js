// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "المساحة والضغط",
      l: 2,
      n: "الديسك اتملى؟ ابدأ من هنا",
      projects: [
        { lvl: 'صغير', t: R`تقرير المساحة`, what: R`[[space.sh]] بيطبع [[df -h]] للديسكات الحقيقية بس ([[-x tmpfs -x devtmpfs]] أو [[--output]])، وتحته أكبر ٥ فولدرات في الـ home بـ [[du -sh]] و [[sort -h]]. من درس «df / du».`, done: R`[[./space.sh]] مفيهوش سطور tmpfs، والقسم التاني ٥ سطور مترتبين من الأكبر، والأخطاء بتاعة الفولدرات اللي مش مسموحلك تقراها مش ظاهرة ([[2>/dev/null]]).`, sol: R`**هتشوف إيه:** قسم الديسكات من غير tmpfs، وتحته ٥ سطور بأكبر حاجات في الـ home مترتبة من الأكبر، من غير أي [[Permission denied]].

~~~bash space.sh
#!/usr/bin/env bash
# space.sh: الديسكات الحقيقية، وأكبر ٥ فولدرات في الـ home
echo "== الديسكات"
df -h -x tmpfs -x devtmpfs -x squashfs --output=source,size,used,avail,pcent,target 2>/dev/null \
  || df -h -x tmpfs -x devtmpfs
echo
echo "== أكبر ٥ في $HOME"
du -sh "$HOME"/* "$HOME"/.[!.]* 2>/dev/null | sort -rh | head -5
~~~

~~~text الناتج (اتجرّب في container فيه ~/projects بـ 3M)
== الديسكات
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G  8.9G  947G   1% /
/dev/sdd       1007G  8.9G  947G   1% /etc/hosts

== أكبر ٥ في /home/ali
2.9M	/home/ali/projects
4.0K	/home/ali/lab
4.0K	/home/ali/.profile
4.0K	/home/ali/.bashrc
4.0K	/home/ali/.bash_logout
~~~

**كل حتة:** [[-x TYPE]] بيستبعد نوع filesystem (tmpfs و devtmpfs في الرام، و squashfs بتاع snap). [[--output]] بيختار الأعمدة، ولو [[df]] قديم مبيدعموش، الـ [[||]] بيشغّل النسخة البسيطة. [[.[!.]*]] = الملفات المخفية من غير [[.]] و [[..]]. [[sort -rh]] من الأكبر، و [[head -5]]. (في container، [[/etc/hosts]] بيبان كديسك لأن Docker بيركّبه من برا؛ على جهاز عادي هتشوف [[/]] و [[/boot]] وأي ديسك تاني.)

**الغلطة الشائعة:** [[df -h | grep -v tmpfs]]: بيشيل أي سطر فيه الكلمة حتى لو اسم ديسك، و [[-x]] أدق.` },
        { lvl: 'صغير', t: R`zip للتسليم`, what: R`[[pack.sh]] بيعمل [[NAME-$(date +%F).zip]] من فولدر مشروع من غير [[node_modules]] و [[.git]] و [[.env]] و [[*.log]]، وبيطبع عدد الملفات والحجم في الآخر. من درس «zip / unzip».`, done: R`[[unzip -l]] على الملف الناتج مفيهوش ولا سطر فيه [[node_modules]] أو [[.env]] ([[grep -c]] بيطبع 0)، و [[unzip -t]] بيقول مفيش أخطاء.`, sol: R`**هتشوف إيه:** سطر واحد فيه اسم الـ zip بتاريخ النهارده وعدد الملفات والحجم، والـ zip مفيهوش node_modules ولا .git ولا .env ولا لوجات.

~~~bash pack.sh
#!/usr/bin/env bash
# pack.sh DIR: يعمل NAME-YYYY-MM-DD.zip من غير الحاجات اللي ملهاش لازمة
set -euo pipefail
dir="$__{1:?usage: pack.sh DIR}"
[[ -d "$dir" ]] || { echo "مفيش فولدر: $dir" >&2; exit 1; }
name="$(basename "$(realpath "$dir")")"
out="$PWD/$name-$(date +%F).zip"
rm -f "$out"
( cd "$(dirname "$(realpath "$dir")")" &&
  zip -qr "$out" "$name" -x '*/node_modules/*' '*/.git/*' '*/.env' '*.log' )
unzip -tq "$out" >/dev/null
files=$(unzip -Z1 "$out" | grep -vc '/$')
echo "$(basename "$out"): $files ملف، $(du -h "$out" | cut -f1)"
~~~

~~~text الناتج (اتجرّب: shop فيه src/a.js و README.md و .env و debug.log و node_modules و .git)
$ ./pack.sh shop
shop-2026-12-23.zip: 2 ملف، 4.0K
$ unzip -l shop-*.zip
Archive:  shop-2026-12-23.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2026-12-23 11:17   shop/
        0  2026-12-23 11:17   shop/src/
        2  2026-12-23 11:17   shop/src/a.js
        2  2026-12-23 11:17   shop/README.md
---------                     -------
        4                     4 files
$ unzip -l shop-*.zip | grep -cE 'node_modules|\.env|\.git/|\.log'
0
$ unzip -tq shop-*.zip
No errors detected in compressed data of shop-2026-12-23.zip.
~~~

**كل حتة:** [[realpath]] عشان [[pack.sh .]] كمان يطلع اسم الفولدر الحقيقي مش [[.]]. الـ zip بيتعمل من الفولدر الأب ([[cd "$(dirname ...)"]]) عشان كل المسارات تبدأ بـ [[shop/]]، والـ [[( )]] عشان الـ cd ميأثرش على باقي السكربت. [[-x '*/node_modules/*']] بالنجوم من الناحيتين عشان يطابق في أي مستوى. [[rm -f "$out"]] الأول لأن zip على ملف موجود **بيضيف** عليه مش بيبدأ من جديد. [[grep -vc '/$']] = عدد السطور اللي مش فولدرات.

**الغلطة الشائعة:** تنسى الـ [[rm -f]]: تاني تسليم في نفس اليوم فيه ملفات اتمسحت من المشروع لسه جوه الـ zip.` },
        { lvl: 'متوسط', t: R`أرشفة اللوجات القديمة`, what: R`[[archive-logs.sh DIR]]: بيلاقي ملفات [[*.log]] اللي أقدم من ٧ أيام بـ [[find -mtime +7]]، ويحطهم في [[logs-$(date +%F).tar.gz]]، ويتأكد بـ [[gzip -t]] وإن عدد الملفات في [[tar -tzf]] نفس اللي لقاهم، وبعدين بس يمسح الأصليين. من دروس «tar» و «df / du».`, done: R`جهّز التجربة بـ [[touch -d '10 days ago' old1.log old2.log]] وملف جديد: بعد التشغيل الأرشيف فيه الاتنين القدام بس، والجديد لسه مكانه. ولو بوظت الأرشيف قبل خطوة الفحص (أو خليت الفحص يفشل) الملفات الأصلية مبتتمسحش.`, sol: R`**هتشوف إيه:** اللوجات القديمة بس اتأرشفت واتمسحت، والجديد وأي حاجة مش [[.log]] فضلوا. ولو الأرشيف بايظ مفيش حاجة بتتمسح.

~~~bash archive-logs.sh
#!/usr/bin/env bash
# archive-logs.sh DIR: يأرشف *.log الأقدم من ٧ أيام، ويمسح الأصليين بس لو الأرشيف سليم
set -euo pipefail
dir="$__{1:?usage: archive-logs.sh DIR}"
cd "$dir"
mapfile -t files < <(find . -maxdepth 1 -name '*.log' -mtime +7 -printf '%f\n' | sort)
(( $__{#files[@]} )) || { echo "مفيش لوجات أقدم من ٧ أيام"; exit 0; }
out="logs-$(date +%F).tar.gz"
[[ -e "$out" ]] && { echo "$out موجود قبل كده، مش هكتب فوقه" >&2; exit 1; }

tar -czf "$out" -- "$__{files[@]}"
"$__{CORRUPT_TEST:-true}" "$out"          # للتجربة بس: CORRUPT_TEST=./corrupt.sh يبوّظ الأرشيف

if ! gzip -t "$out" 2>/dev/null; then
  rm -f "$out"; echo "الأرشيف بايظ (واتمسح هو)، الأصليين زي ما هم" >&2; exit 1
fi
n=$(tar -tzf "$out" | wc -l)
if (( n != $__{#files[@]} )); then
  rm -f "$out"; echo "العدد مش مظبوط ($n من $__{#files[@]})، الأصليين زي ما هم" >&2; exit 1
fi
rm -- "$__{files[@]}"
echo "اتأرشف $__{#files[@]} ملف في $out واتمسحوا: $__{files[*]}"
~~~

~~~text الناتج (اتجرّب: old1.log و old2.log عمرهم ١٠ أيام بـ touch -d، و new.log جديد)
$ CORRUPT_TEST=$PWD/corrupt.sh ./archive-logs.sh logs; echo "rc=$?"; ls logs
الأرشيف بايظ (واتمسح هو)، الأصليين زي ما هم
rc=1
new.log
old1.log
old2.log
$ ./archive-logs.sh logs; echo "rc=$?"
اتأرشف 2 ملف في logs-2026-12-23.tar.gz واتمسحوا: old1.log old2.log
rc=0
$ ls logs
logs-2026-12-23.tar.gz
new.log
$ tar -tzf logs/logs-*.tar.gz
old1.log
old2.log
$ ./archive-logs.sh logs
مفيش لوجات أقدم من ٧ أيام
~~~

**كل حتة:** [[-mtime +7]] = آخر تعديل من أكتر من ٧ أيام كاملة. [[-maxdepth 1]] عشان ميدخلش فولدرات فرعية. [[mapfile]] بيحط الأسامي في array فالمسافات في الأسامي سليمة. [[--]] قبل الأسامي عشان ملف اسمه [[-x.log]] ميتفهمش خيار. الفحص على مرحلتين: [[gzip -t]] (الملف سليم) وعدد العناصر = عدد الملفات (مفيش حاجة وقعت). [[corrupt.sh]] للتجربة بس: [[truncate -s 20]] بيقص الأرشيف بعد ما اتعمل. و [[rm]] آخر خطوة خالص.

**الغلطة اللي ظهرت في التجربة:** أول نسخة لما الأرشيف كان بايظ سابته مكانه، والتشغيلة الجاية قالت «موجود قبل كده» ورفضت. دلوقتي الأرشيف البايظ بيتمسح هو، والأصليين بيفضلوا.

**الغلطة الشائعة:** [[find ... -mtime +7 -delete]] في نفس الأمر بعد tar: لو tar فشل في النص، [[-delete]] بيمسح برضه.` },
        { lvl: 'متوسط', t: R`تنبيه الديسك`, what: R`[[disk-alert.sh PERCENT]]: بيقرا Use% بـ [[df --output=pcent /]]، ولو عدّى النسبة يطبع تحذير وأكبر ١٠ فولدرات في [[/var]] و [[~]] ويخرج 1. من دروس «df / du» و «notify-send و spd-say» لو على ديسكتوب.`, done: R`[[./disk-alert.sh 1]] (أكيد عدّاها) بيطبع التحذير والقايمة و [[echo $?]] = 1. [[./disk-alert.sh 100]] ساكت و [[echo $?]] = 0. ورقم مش صحيح زي [[abc]] بيطبع طريقة الاستخدام ويخرج 2.`, sol: R`**هتشوف إيه:** نسبة أقل من الحد = ساكت وكود 0. نسبة عدّت = تحذير وقايمة بأكبر ١٠ وكود 1. رقم غلط = طريقة الاستخدام وكود 2.

~~~bash disk-alert.sh
#!/usr/bin/env bash
# disk-alert.sh PERCENT: لو / عدّى النسبة: تحذير وأكبر ١٠ فولدرات ويخرج 1
max="$__{1:-}"
if [[ ! "$max" =~ ^[0-9]+$ ]] || (( max > 100 )); then
  echo "usage: disk-alert.sh PERCENT   (رقم من 0 لـ 100)" >&2
  exit 2
fi
use=$(df --output=pcent / | tail -1 | tr -dc '0-9')
(( use < max )) && exit 0
echo "⚠ الديسك / مليان $__{use}% (الحد $__{max}%)"
notify-send -u critical "الديسك $__{use}%" 2>/dev/null || true
echo "== أكبر ١٠ في /var و $HOME"
du -xsh /var/* "$HOME"/* 2>/dev/null | sort -rh | head -10
exit 1
~~~

~~~text الناتج (اتجرّب)
$ ./disk-alert.sh 1; echo "rc=$?"
⚠ الديسك / مليان 1% (الحد 1%)
== أكبر ١٠ في /var و /home/ali
63M	/var/lib
30M	/home/ali/backups
25M	/var/log
13M	/home/ali/lab
1.7M	/var/cache
24K	/var/spool
12K	/home/ali/notes-bak
8.0K	/var/tmp
8.0K	/home/ali/notes
8.0K	/home/ali/logs
rc=1
$ ./disk-alert.sh 100; echo "rc=$?"
rc=0
$ ./disk-alert.sh abc; echo "rc=$?"
usage: disk-alert.sh PERCENT   (رقم من 0 لـ 100)
rc=2
~~~

**كل حتة:** [[df --output=pcent /]] عمود النسبة بس، و [[tail -1]] يشيل العنوان، و [[tr -dc '0-9']] يشيل المسافات والـ [[%]]. ٣ أكواد مختلفة عشان cron أو سكربت تاني يفرّق: 0 تمام، 1 الديسك عدّى، 2 انت كتبت غلط. [[du -x]] ميعدّيش لديسك تاني متركّب جوه [[/var]]. [[notify-send ... || true]] عشان على سيرفر من غير شاشة ميبقاش غلط.

**الغلطة الشائعة:** «if [ "$use" > "$max" ]»: الـ [[>]] جوه القوسين المفردين تحويل لملف اسمه الرقم، مش مقارنة. استخدم [[(( ))]] أو [[-gt]].` },
        { lvl: 'كبير', t: R`باك أب يومي بدوران`, what: R`[[backup.sh]] بـ [[set -euo pipefail]]: بيعمل [[NAME-$(date +%F).tar.gz]] لفولدرات من ملف config مع [[--exclude]]، بيتأكد من الأرشيف ([[gzip -t]] و [[tar -tzf]])، بيكتب [[sha256sum]] جنبه، بيسيب آخر ٧ بس، ولو باك أب النهارده موجود وسليم ميعملوش تاني. ولوج بوقت كل خطوة وحجم الأرشيف، وقفل بـ [[flock]]، وبيتشغّل بـ [[nice -n 19]] و [[ionice -c3]]. من دروس «tar» و «df / du» و «nice و renice و ionice».`, done: R`تشغيلتين في نفس اليوم: التانية بتطبع «موجود وسليم» ومبتعملش ملف جديد. [[sha256sum -c]] على ملف الـ hash بيقول OK. لو غيّرت التاريخ (أو عملت ٩ نسخ بأسماء مختلفة للتجربة) بيفضل ٧ بس. لو الديسك اللي هيحفظ عليه مش موجود بيقف برسالة واضحة من غير أرشيف نص كامل. واللوج فيه سطر بداية ونهاية وحجم.`, ext: R`زوّد [[--restore DATE]] بيفك نسخة معينة في [[/tmp]] ويعمل [[diff -r]]، أو ابعت النسخة لسيرفر تاني بـ [[rsync]]، أو شفّرها بـ [[gpg]] قبل ما تخرج من الجهاز.`, sol: R`**هتشوف إيه:** أول تشغيلة: سطر «بدأ» و «خلص» بالحجم وعدد العناصر. التانية في نفس اليوم: «موجود وسليم». [[sha256sum -c]] = OK. بعد ٩ أيام ٧ أرشيفات بس. مكان حفظ مش موجود = رسالة وكود 2 من غير أي ملف. وأرشيف اتبوظ بيتعمل تاني.

~~~text ~/.config/backup.conf
/home/ali/lab/q4/docs
# تعليق
exclude node_modules
exclude *.tmp
~~~

~~~bash backup.sh
#!/usr/bin/env bash
# backup.sh: tar.gz يومي للفولدرات اللي في الـ config، بفحص و sha256 ودوران آخر 7
#   الـ config: سطر لكل فولدر، وسطور "exclude PATTERN"
set -euo pipefail
conf="$__{CONF:-$HOME/.config/backup.conf}"
dest="$__{DEST:-/mnt/backup}"
keep="$__{KEEP:-7}"
name="$__{NAME:-home}"
day="$__{DAY:-$(date +%F)}"               # DAY للتجربة بس (تمثيل أيام تانية)
out="$dest/$name-$day.tar.gz"

[[ -r "$conf" ]] || { echo "مفيش config: $conf" >&2; exit 2; }
[[ -d "$dest" && -w "$dest" ]] || { echo "مكان الحفظ مش موجود أو مش قابل للكتابة: $dest" >&2; exit 2; }

exec 9> "$dest/.backup.lock"
flock -n 9 || { echo "فيه باك أب شغال بالفعل" >&2; exit 1; }

log="$dest/backup.log"
say() { echo "$(date '+%F %T') $*" | tee -a "$log"; }

verify() {                              # verify FILE: gzip + tar + sha256 لو موجود
  gzip -t "$1" 2>/dev/null && tar -tzf "$1" >/dev/null 2>&1 || return 1
  [[ ! -f "$1.sha256" ]] || ( cd "$(dirname "$1")" && sha256sum -c --quiet "$(basename "$1").sha256" )
}

dirs=() excl=()
while read -r a b; do
  [[ -z "$a" || "$a" == \#* ]] && continue
  if [[ "$a" == exclude ]]; then excl+=(--exclude="$b")
  elif [[ "$a" == /* ]]; then dirs+=("$__{a#/}")          # من غير أول / ، وtar هيبدأ من / بـ -C
  else echo "المسار لازم يبقى كامل (يبدأ بـ /): $a" >&2; exit 2; fi
done < "$conf"
(( $__{#dirs[@]} )) || { echo "الـ config مفيهوش فولدرات" >&2; exit 2; }

if [[ -f "$out" ]] && verify "$out"; then
  say "باك أب $day موجود وسليم، مش هعمله تاني"
  exit 0
fi

say "بدأ $out ($__{dirs[*]})"
nice -n 19 ionice -c3 tar -czf "$out.part" "$__{excl[@]}" -C / -- "$__{dirs[@]}"
mv "$out.part" "$out"
( cd "$dest" && sha256sum "$(basename "$out")" > "$(basename "$out").sha256" )
verify "$out" || { say "الأرشيف طلع بايظ!"; exit 1; }
say "خلص $(basename "$out") ($(du -h "$out" | cut -f1)، $(tar -tzf "$out" | wc -l) عنصر)"

mapfile -t old < <(printf '%s\n' "$dest/$name"-*.tar.gz | sort | head -n -"$keep")
for f in "$__{old[@]}"; do
  rm -f -- "$f" "$f.sha256"
  say "اتمسح القديم $(basename "$f")"
done
~~~

~~~text الناتج (اتجرّب، DEST=~/bk)
$ ./backup.sh
2026-12-23 11:17:47 بدأ /home/ali/bk/home-2026-12-23.tar.gz (home/ali/lab/q4/docs)
2026-12-23 11:17:47 خلص home-2026-12-23.tar.gz (108K، 5 عنصر)
$ ./backup.sh
2026-12-23 11:17:47 باك أب 2026-12-23 موجود وسليم، مش هعمله تاني
$ tar -tzf ~/bk/home-*.tar.gz
home/ali/lab/q4/docs/
home/ali/lab/q4/docs/projects/
home/ali/lab/q4/docs/projects/app/
home/ali/lab/q4/docs/projects/app/main.js
home/ali/lab/q4/docs/notes.md
$ cd ~/bk && sha256sum -c home-*.tar.gz.sha256
home-2026-12-23.tar.gz: OK
$ for d in 01 02 03 04 05 06 07 08 09; do DAY=2026-12-$d ./backup.sh > /dev/null; done
$ ls ~/bk | grep -c "tar.gz$"
7
$ tail -3 ~/bk/backup.log
2026-12-23 11:34:19 بدأ /home/ali/bk/home-2026-12-09.tar.gz (home/ali/lab/q4/docs)
2026-12-23 11:34:19 خلص home-2026-12-09.tar.gz (108K، 5 عنصر)
2026-12-23 11:34:19 اتمسح القديم home-2026-12-02.tar.gz
$ DEST=/mnt/nosuch ./backup.sh; echo "rc=$?"
مكان الحفظ مش موجود أو مش قابل للكتابة: /mnt/nosuch
rc=2
$ truncate -s 100 ~/bk/home-2026-12-23.tar.gz; DAY=2026-12-23 ./backup.sh | tail -1
2026-12-23 11:17:48 خلص home-2026-12-23.tar.gz (108K، 5 عنصر)
$ ./backup.sh; echo "rc=$?"          # ونسخة تانية ماسكة القفل
فيه باك أب شغال بالفعل
rc=1
$ CONF=rel.conf ./backup.sh; echo "rc=$?"       # فيه "docs" من غير /
المسار لازم يبقى كامل (يبدأ بـ /): docs
rc=2
~~~

**كل حتة:**
- الفحوصات قبل أي حاجة: الـ config موجود، ومكان الحفظ موجود وقابل للكتابة (لو ديسك خارجي مش متركّب، [[/mnt/backup]] بيبقى فولدر فاضي أو مش موجود).
- [[flock -n 9]] قفل زي مشروع rsync.
- [[verify]] بيتأكد على ٣ مستويات: gzip سليم، tar بيقرا القايمة، و sha256 مطابق لو الملف بتاعه موجود. نفس الفانكشن بتقرر «موجود وسليم» وبتفحص الجديد.
- المسارات من الـ config بتتشال منها الـ [[/]] الأولى ويتبعت [[-C /]]، فـ tar ميطبعش [[Removing leading]] والأرشيف بيتفك في أي مكان بـ [[-C]].
- [[nice -n 19 ionice -c3]] أقل أولوية على الـ CPU والديسك، فالجهاز ميتقلش وانت شغال.
- الكتابة في [[.part]] وبعدين [[mv]]، و sha256 بيتكتب بالاسم بس (من جوه الفولدر) عشان [[sha256sum -c]] يشتغل لو نقلت الفولدر.
- الدوران: الأسامي فيها التاريخ فـ [[sort]] = من الأقدم، و [[head -n -7]] = كله ما عدا آخر ٧.

**الغلطات اللي ظهرت في التجربة:**
- النسخة الأولى كانت بتبعت المسارات كاملة، وكل تشغيلة طبعت [[tar: Removing leading $__bt/' from member names]].
- فحص «موجود وسليم» كان قبل قراءة الـ config، فـ config فيه مسار غلط عدّى بكود 0 في يوم عنده أرشيف. دلوقتي الـ config بيتفحص الأول.

**الغلطة الشائعة:** الباك أب على نفس الديسك اللي عليه الداتا: لو الديسك مات الاتنين راحوا. ابعت نسخة لمكان تاني (التوسعة بـ rsync).` },
        { lvl: 'فكرة', t: R`مين أكل الديسك؟`, what: R`أداة بتفتكر حجم كل فولدر مهم كل يوم (من [[du -s]]) في ملف، وتقولك مين كبر أكتر من آخر مرة وبكام، عشان تعرف المشكلة قبل ما الديسك يتملى.`, done: R`تقدر تقول أنهي فولدر زاد أكتر في آخر أسبوع وبقد إيه، من غير ما تلف على الفولدرات بإيدك.`, ext: R`اعرضها كرسم بسيط بحروف في الترمنال، أو ضيف اقتراحات تنظيف (كاش npm وصور Docker القديمة و [[journalctl --vacuum-size]]) بس **بتسأل** قبل أي مسح.`, sol: R`**هتشوف إيه:** [[snap]] بيضيف سطر لكل فولدر في ملف CSV، و [[top]] بيطبع مين كبر أكتر في آخر N يوم بعلامة + أو -.

~~~bash du-watch.sh
#!/usr/bin/env bash
# du-watch.sh snap|top [DAYS]
#   snap: يسجّل حجم كل فولدر من الـ config في ~/.du-history.csv (تاريخ,KB,فولدر)
#   top [DAYS]: مين كبر أكتر في آخر DAYS يوم (افتراضي 7)
set -uo pipefail
hist="$__{HIST:-$HOME/.du-history.csv}"
conf="$__{CONF:-$HOME/.config/du-watch.conf}"
today="$__{DAY:-$(date +%F)}"

case "$__{1:-}" in
  snap)
    while read -r d; do
      [[ -z "$d" || "$d" == \#* ]] && continue
      kb=$(du -sk "$d" 2>/dev/null | cut -f1) || continue
      echo "$today,$__{kb:-0},$d"
    done < "$conf" >> "$hist" ;;
  top)
    since=$(date -d "$today - $__{2:-7} days" +%F)
    awk -F, -v s="$since" '$1 >= s {
        if (!($3 in first)) first[$3] = $2
        last[$3] = $2
      }
      END { for (d in last) printf "%d %s\n", last[d] - first[d], d }' "$hist" |
    sort -rn | head -5 |
    while read -r kb d; do
      sign=+; (( kb < 0 )) && sign=-
      printf '%s%-6s %s\n' "$sign" "$(numfmt --to=iec --from-unit=1024 -- "$__{kb#-}")" "$d"
    done ;;
  *) echo "usage: du-watch.sh snap | top [DAYS]" >&2; exit 1 ;;
esac
~~~

~~~text الناتج (اتجرّب: ٣ snapshots بتواريخ 16 و 20 و 23 بـ DAY، والـ cache كبر، واللوج اتمسح)
$ cat ~/.du-history.csv
2026-12-16,4,~/lab/q5/cache
2026-12-16,4,~/lab/q5/logs
2026-12-16,4,~/lab/q5/app
2026-12-20,4888,~/lab/q5/cache
2026-12-20,200,~/lab/q5/logs
2026-12-20,4,~/lab/q5/app
2026-12-23,34188,~/lab/q5/cache
2026-12-23,4,~/lab/q5/logs
2026-12-23,984,~/lab/q5/app
$ ./du-watch.sh top 7
+34M    ~/lab/q5/cache
+980K   ~/lab/q5/app
+0      ~/lab/q5/logs
$ ./du-watch.sh top 3
+29M    ~/lab/q5/cache
+980K   ~/lab/q5/app
-196K   ~/lab/q5/logs
~~~

**كل حتة:** [[du -sk]] بالـ KB كرقم (مش [[-h]]) عشان نطرح. الـ CSV بالتاريخ [[YYYY-MM-DD]] فـ awk بيقارن التواريخ كنص صح. [[date -d "$today - 7 days"]] بداية الفترة. awk بيحفظ أول قيمة وآخر قيمة لكل فولدر في الفترة ويطبع الفرق، و [[sort -rn]] الأكبر زيادة الأول. [[numfmt --to=iec --from-unit=1024]] بيحوّل الـ KB لـ K/M/G، والعلامة بتتحط بإيدنا لأن numfmt مبيقبلش سالب هنا. يتشغّل يوميًا من cron: [[0 3 * * * $HOME/bin/du-watch.sh snap]].

**التوسعة:** رسم بالحروف: [[printf '%*s' $((kb/1024)) '' | tr ' ' '#']] بيطبع شريط طوله بالميجا.

**الغلطة الشائعة:** تخزّن [[du -sh]] (زي «4.8M») في الـ CSV: مينفعش تطرح نصوص، وتحويلها بعدين وجع دماغ.` },
      ],
      items: [
        {
          cmd: "df / du",
          title: "المساحة",
          desc: R`لما يطلعلك «No space left on device»، الأمرين دول بيقولولك المساحة راحت فين. [[df]] (من disk free) بيطبع كل ديسك: حجمه، والمستخدم، والفاضي، ونسبة الامتلاء. و [[-h]] (human) بيكتب الأحجام بالـ G و M بدل البايت.

[[du]] (من disk usage) بيدخل الفولدر ويجمع حجم كل اللي جواه، و [[-s]] (summary) بيطبع الإجمالي بس. [[du -sh *]] حجم كل حاجة في الفولدر الحالي، ومع [[| sort -h]] تترتب من الأصغر للأكبر ([[-h]] في sort بيفهم K و M و G)، و [[tail]] يسيب الأكبر.

الطريقة: [[df -h]] يقولك أنهي ديسك مليان، وبعدين [[du -sh]] وتدخل في أكبر فولدر وتكرر لحد ما تلاقي المتهم.`,
          example: R`df -h
du -sh node_modules
du -sh * | sort -h
du -sh /var/log/* | sort -h | tail`,
          try: "اعرف أكبر 3 فولدرات في الـ home بتاعك.",
          ref: [
            { t: R`df(1)`, url: "https://man7.org/linux/man-pages/man1/df.1.html" },
            { t: R`du(1)`, url: "https://man7.org/linux/man-pages/man1/du.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[df -h /]] عشان تعرف الديسك فاضل فيه قد إيه، وبعدين أكبر ٣ حاجات في الـ home: [[du -sh ~/* 2>/dev/null | sort -h | tail -3]].`, done: R`[[df]] بيطلّع سطر عناوين وسطر واحد فيه Size و Used و Avail و Use% للديسك اللي عليه [[/]]. و [[du]] بيطلّع ٣ سطور آخرهم الأكبر، وكل سطر حجم بحرف (K أو M أو G) وجنبه المسار.`, sol: R`~~~bash
df -h /
du -sh ~/* 2>/dev/null | sort -h | tail -3
~~~

~~~text الناتج (اتجرّب في container)
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G  8.9G  947G   1% /
12K	/home/ali/notes-bak
9.9M	/home/ali/lab
30M	/home/ali/backups
~~~

**ليه كده:** [[df]] بيقرا من الـ filesystem نفسه (المساحة الكلية والمستخدمة) فبيرد على طول. [[-h]] بالـ K/M/G. [[du -s]] بيلف على كل ملف جوه كل فولدر ويجمع، فممكن ياخد وقت على فولدرات كبيرة. [[sort -h]] بيفهم إن 9.9M أكبر من 12K (الـ sort العادي مش بيفهم الحروف)، و [[tail -3]] الأكبر في الآخر. [[2>/dev/null]] بيشيل [[Permission denied]] لو فيه فولدرات مش بتاعتك. (هنا [[overlay]] لأن ده container؛ على جهاز عادي هتشوف حاجة زي [[/dev/sda2]] أو [[/dev/nvme0n1p2]].)

**الغلطة الشائعة:** [[du -sh ~/*]] مبيشوفش الفولدرات المخفية ([[~/.cache]] و [[~/.local]] و [[~/.npm]])، ودول غالبًا الأكبر. زوّد [[~/.[!.]*]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** «ليه [[ls]] و [[du]] مختلفين؟»: اعمل ملفين بـ [[truncate -s 100M sparse.img]] و [[fallocate -l 100M real.img]]، وقارن [[ls -lh]] بـ [[du -h]] على الاتنين.`, done: R`[[ls -lh]] بيقول 100M للاتنين، لكن [[du -h]] بيقول 100M لـ [[real.img]] و 0 لـ [[sparse.img]]: [[ls]] بيعرض الحجم «المعلن» و [[du]] بيعرض اللي واخده فعلًا على الديسك. وده نفس اللي بيحصل مع ديسكات الـ VMs وملفات الداتابيز. امسحهم في الآخر.`, sol: R`~~~bash
truncate -s 100M sparse.img
fallocate -l 100M real.img
ls -lh sparse.img real.img
du -h sparse.img real.img
du -h --apparent-size sparse.img
rm sparse.img real.img
~~~

~~~text الناتج (اتجرّب)
-rw-r--r-- 1 ali ali 100M Dec 23 11:16 real.img
-rw-r--r-- 1 ali ali 100M Dec 23 11:16 sparse.img
0	sparse.img
100M	real.img
100M	sparse.img
~~~

**ليه كده:** [[truncate -s]] بيغيّر الحجم «المعلن» بس من غير ما يكتب ولا بايت، فالملف sparse: ثقوب بتتقري أصفار بس مش واخدة مكان. [[fallocate]] بيحجز البلوكات فعلًا. [[ls]] بيعرض الحجم المعلن، و [[du]] بيعرض البلوكات المستخدمة. [[--apparent-size]] بيخلّي [[du]] يعرض المعلن زي [[ls]].

**الغلطة الشائعة:** تنسخ ديسك VM sparse بـ [[cp]] عادي لمكان تاني أو تبعته بـ [[scp]]: بيتحوّل لملف كامل بالحجم المعلن. [[cp --sparse=always]] أو [[rsync -S]] بيحافظوا عليه.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[du --help]] لاقي الفلاج اللي بيحدد العمق بدل [[-s]] لكل حاجة. اطبع أكبر ٣ فولدرات جوه [[/usr]] على مستوى واحد.`, done: R`[[-d]] (أو [[--max-depth]]). [[du -h -d 1 /usr 2>/dev/null | sort -h | tail -3]] على ubuntu:24.04 الخام طبع [[19M /usr/bin]] و [[49M /usr/lib]] و [[79M /usr]] (آخر سطر هو الفولدر نفسه بالمجموع). على الماك [[du -d]] موجود بس [[sort -h]] محتاج نسخة GNU.`, sol: R`~~~bash
du --help | grep -E -- '-d, |max-depth'
du -h -d 1 /usr 2>/dev/null | sort -h | tail -3
~~~

~~~text الناتج (اتجرّب على ubuntu:24.04 الخام)
  -d, --max-depth=N     print the total for a directory (or file, with --all)
                          line argument;  --max-depth=0 is the same as
19M	/usr/bin
49M	/usr/lib
79M	/usr
~~~

**ليه كده:** [[-d 1]] = اطبع مجموع كل فولدر على مستوى واحد تحت [[/usr]] (ومعاهم [[/usr]] نفسه بالمجموع الكلي، وده آخر سطر لأنه الأكبر). [[-d 0]] = نفس [[-s]]. نفس الأمر في الـ container اللي فيه أدوات زيادة طلّع [[63M /usr/bin]] و [[153M /usr/lib]] و [[245M /usr]]، يعني الأرقام بتعتمد على اللي متسطب.

**على Mac (من الدوكيومنتيشن):** [[du -d 1]] موجود في BSD، بس [[sort -h]] محتاج [[gsort -h]] من coreutils (brew).

**الغلطة الشائعة:** تقرا آخر سطر على إنه «أكبر فولدر»: ده المجموع بتاع الفولدر اللي انت سألت عليه. الأكبر فعلًا هو اللي قبله.` },
            { lvl: 'تحدي', t: R`**محاكاة:** «مسحت الملف والديسك مفضيش»: [[dd if=/dev/zero of=big.bin bs=1M count=500]]، وبعدين [[tail -f big.bin > /dev/null &]] (برنامج ماسك الملف)، وبعدين [[rm big.bin]]. لاقي مين ماسكه ورجّع المساحة.`, done: R`بعد [[rm]] الـ Used في [[df -h .]] متغيّرش. [[lsof +L1]] بيطلّع [[tail]] وجنب اسم الملف [[(deleted)]]. وبعد [[kill]] للـ tail الـ Used بيقل حوالي 500M. ده بالظبط اللي بيحصل لما تمسح لوج كبير والسيرفر لسه كاتب فيه.`, sol: R`~~~bash
dd if=/dev/zero of=big.bin bs=1M count=500 status=none; df -h . | tail -1
tail -f big.bin > /dev/null &
rm big.bin; df -h . | tail -1
lsof +L1 2>/dev/null | grep -E "COMMAND|deleted"
ls -l /proc/$!/fd | grep deleted
kill $!; sleep 0.5; df -h . | tail -1
~~~

~~~text الناتج (اتجرّب)
overlay        1007G  9.4G  947G   1% /
overlay        1007G  9.4G  947G   1% /
COMMAND  PID USER   FD   TYPE DEVICE  SIZE/OFF NLINK  NODE NAME
tail    6630  ali    3r   REG   0,91 524288000     0 98018 /home/ali/lab/d3/big.bin (deleted)
lr-x------ 1 ali ali 64 Dec 23 11:16 3 -> /home/ali/lab/d3/big.bin (deleted)
overlay        1007G  8.9G  947G   1% /
~~~

**ليه كده:** [[rm]] بيشيل **الاسم** من الفولدر بس. الملف نفسه بيفضل على الديسك طول ما فيه برنامج فاتحه، فالـ Used فضل 9.4G. [[lsof +L1]] = الملفات المفتوحة اللي عدد أساميها أقل من 1 (يعني اتمسحت)، وعمود [[NLINK]] صفر و [[(deleted)]] جنب الاسم. [[/proc/PID/fd]] نفس المعلومة من غير lsof. بعد [[kill]] البرنامج قفل الملف، فالكرنل رجّع المساحة ونزل لـ 8.9G (حوالي 500M).

**لو مش عايز تقفل البرنامج (سيرفر شغال):** [[: > /proc/PID/fd/3]] بيفضّي الملف وهو مفتوح (من الدوكيومنتيشن، الأسلم ريستارت للخدمة).

**الغلطة الشائعة:** تمسح لوج nginx كبير بـ [[rm]] والديسك يفضل مليان. فضّيه بـ [[truncate -s 0 file]] أو [[: > file]] بدل [[rm]]، أو اعمل reload للخدمة بعد المسح.` },
            { lvl: 'تحدي', t: R`**اشرحها:** السيرفر بيقول [[No space left on device]] و [[df -h]] بيقول الديسك مليان ٤٠٪ بس. اكتب لزميلك في ٣ سطور السبب المحتمل والأمر اللي يتأكد بيه.`, done: R`الشرح: كل ملف بياخد inode، وعددهم محدود من وقت ما الديسك اتعمل، فملايين الملفات الصغيرة (cache أو sessions) بتخلّصهم قبل المساحة. الأمر [[df -i /]] وعمود [[IUse%]] (في container التجربة كان [[1%]]، ولو قرب من 100٪ هو ده السبب). والحل تمسح الملفات الصغيرة، مش الكبيرة.`, sol: R`~~~bash
df -i / | head -2
~~~

~~~text الناتج (اتجرّب)
Filesystem       Inodes  IUsed    IFree IUse% Mounted on
overlay        67108864 109121 66999743    1% /
~~~

**الشرح لزميلك في ٣ سطور:**
١. كل ملف (حتى لو فاضي) بياخد inode، وعدد الـ inodes بيتحدد لما الديسك يتعمل (ext4).
٢. ملايين الملفات الصغيرة (sessions أو cache أو mail queue) بتخلّص الـ inodes والمساحة لسه فاضية، فيطلع [[No space left on device]].
٣. اتأكد بـ [[df -i /]]: لو [[IUse%]] قريب من 100٪ هو ده، ولاقي الفولدر بـ [[du --inodes -d 1 /var 2>/dev/null | sort -n | tail]].

**ليه كده:** [[-i]] بيخلّي [[df]] يعد inodes بدل bytes: [[IUsed]] المستخدم و [[IFree]] الفاضي. هنا 1٪ بس.

**الغلطة الشائعة:** تمسح الملفات الكبيرة عشان «تفضّي مكان»: المساحة كانت فاضية أصلًا، والـ inodes لسه مخلّصة.` },
          ],
          deep: {
            why: "لما الديسك يتملى، حاجات كتير بتقع مرة واحدة: قاعدة البيانات مش قادرة تكتب، واللوجات بتفشل، والموقع بيطلع errors غريبة. والرسالة «No space left on device». محتاج تعرف المساحة راحت فين.",
            how: R`[[df]] (من disk free) بيسأل النظام عن كل ديسك: حجمه كام، ومستخدم منه كام، وفاضل كام. سريع جدًا لأنه بيقرا الأرقام من الديسك نفسه. و [[-h]] يكتب الأحجام بالـ G و M.

[[du]] (من disk usage) بيعمل حاجة مختلفة: بيدخل الفولدر ويعد حجم كل ملف ويجمعهم. عشان كده ممكن ياخد وقت على فولدرات كبيرة. [[-s]] بيدّيك الإجمالي بس من غير كل فولدر فرعي.

فالطريقة: [[df -h]] يقولك «الديسك مليان»، وبعدين [[du -sh /*]] وبعدين تدخل أكبر فولدر وتكرر، لحد ما تلاقي الحاجة اللي واكلة المساحة.

وفيه حالة غريبة لازم تعرفها: ممكن تمسح ملف لوج ضخم، و [[df]] يفضل يقول إن المساحة مش فاضية. ده لأن برنامج لسه فاتح الملف وبيكتب فيه، والنظام مش هيحرر المساحة غير لما البرنامج يقفله.`,
            when: "«No space left on device». وكل كام أسبوع تبص على السيرفر قبل ما يتملى. وأشهر المتهمين: اللوجات، وصور Docker القديمة، و node_modules.",
            mistakes: "مسح لوج مفتوح زي ما شرحنا. الصح إنك تفضّيه بدل ما تمسحه: [[truncate -s 0 app.log]]، أو تعمل ريستارت للبرنامج بعد المسح."
          },
          teach: R`## [[df]] يقولك أنهي ديسك مليان، و [[du]] يقولك مين اللي ماليه

اتشغّلوا على أوبونتو 24.04 جوه Docker، في فولدر تجربة [[proj]] فيه [[node_modules]] (حوالي 29 ميجا) و [[src]] (2 ميجا) و [[README.md]] (500 بايت).

---

## ١. [[df -h]]

[[df]] = disk free، و [[-h]] = human (أحجام بـ K و M و G بدل البايت).

~~~text الناتج
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G   15G  942G   2% /
tmpfs            64M     0   64M   0% /dev
shm              64M     0   64M   0% /dev/shm
C:\             302G  255G   48G  85% /s
~~~

| العمود | معناه |
|---|---|
| [[Filesystem]] | الديسك أو الـ partition (على جهاز عادي [[/dev/sda1]] أو [[/dev/nvme0n1p2]]) |
| [[Size]] | حجمه |
| [[Used]] | المستخدم |
| [[Avail]] | الفاضي اللي تقدر تكتب فيه |
| [[Use%]] | نسبة الامتلاء. فوق 90% ابدأ تدوّر |
| [[Mounted on]] | الفولدر اللي الديسك ده ظاهر فيه |

[[tmpfs]] و [[shm]] مش ديسك، دول جزء من الرام متركّب كفولدر. والسطر [[C:\]] هو درايف ويندوز متركّب جوه الـ container. على سيرفر عادي بص على سطر [[/]] الأول.

> [[Size]] مش بالظبط [[Used]] + [[Avail]]: ext4 بيحجز حوالي 5% لـ root عشان النظام يفضل شغال لو اليوزرز ملوا الديسك.

---

## ٢. [[du -sh node_modules]]

[[du]] = disk usage. بيدخل الفولدر ويجمع حجم كل ملف جواه. [[-s]] (summary) الإجمالي بس من غير كل فولدر فرعي، و [[-h]] نفس معنى df.

~~~text الناتج
29M	node_modules
~~~

ومن غير [[-h]] الرقم بالكيلوبايت: [[29308	node_modules]].

---

## ٣. [[du -sh * | sort -h]]

نفكه بالترتيب:

### [[*]]

الشيل بيبدّلها بأسامي كل حاجة في الفولدر **قبل** ما du يشتغل، فالأمر الحقيقي بقى:

~~~text اللي اتنفذ فعلًا
du -sh README.md node_modules src
~~~

### [[du -sh ...]]

سطر لكل واحد.

### [[| sort -h]]

[[sort]] بيرتب السطور، و [[-h]] بيفهم إن [[M]] أكبر من [[K]]:

~~~text الناتج
4.0K	README.md
2.0M	src
29M	node_modules
~~~

الأكبر في الآخر. وليه مش [[sort -n]]؟ جربناها:

~~~text du -sh * | sort -n
2.0M	src
4.0K	README.md
29M	node_modules
~~~

[[-n]] بيبص على الرقم بس (2 و 4 و 29) ومش فاهم الحرف، فـ 4 كيلو جت بعد 2 ميجا.

> وليه [[README.md]] 500 بايت طلع [[4.0K]]؟ لأن du بيعد المساحة اللي الملف واخدها فعلًا على الديسك، والديسك بيدّي مساحة في بلوكات 4 كيلو.

---

## ٤. [[du -sh /var/log/* | sort -h | tail]]

نفس الفكرة على فولدر اللوجات، و [[tail]] بيسيب آخر ١٠ سطور، يعني الأكبر:

~~~text الناتج (container جديد، اللوجات صغيرة)
0	/var/log/wtmp
8.0K	/var/log/alternatives.log
40K	/var/log/apt
60K	/var/log/bootstrap.log
184K	/var/log/dpkg.log
~~~

على سيرفر بقاله شهور هتلاقي [[journal]] أو [[nginx]] بالميجات أو الجيجات. ولو فولدر منهم كبير، [[du -sh /var/log/nginx/* | sort -h]] وانزل جواه. ولو فيه ملفات مش من حقك تقراها، du بيطبع [[Permission denied]]، فاستخدم [[sudo]] أو زوّد [[2>/dev/null]].

---

الطريقة كلها:

1. أنهي ديسك مليان؟ [[df -h]].
2. أنهي فولدر في أوله؟ [[sudo du -sh /* | sort -h]].
3. ادخل الأكبر وكرر: [[sudo du -sh /var/* | sort -h]]، وهكذا.

> على الماك [[df -h]] و [[du -sh]] و [[sort -h]] بنفس الشكل (من الـ man pages). وعلى ويندوز (PowerShell): [[Get-PSDrive C]] زي df.

## flags تانية لـ df و du

فولدر [[site]] متعمل للتجربة: صور، ولوج نصي، و [[node_modules]] تقيل، وملف [[sparse.img]] اتعمل بـ [[truncate -s 50M]] (حجمه «50M» بس مفيش ولا بايت مكتوب فيه):

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الـ flags في الوحدة دي (container أوبونتو 24.04، coreutils 9.4 و tar 1.35 و gzip و bzip2 و xz-utils، كيوزر ali في ~/x)
ali@lab:~/x$ df -k / | tail -1 | awk "{print \$1, \$2}"; df -h / | tail -1 | awk "{print \$1, \$2}"
overlay 1055762868
overlay 1007G
ali@lab:~/x$ df -i / | tail -1 | awk "{print \"inodes:\", \$2, \"used:\", \$3}"
inodes: 67108864 used: 215524
ali@lab:~/x$ df --output=target,pcent,avail -h / /tmp
Mounted on Use% Avail
/            2%  942G
/            2%  942G
ali@lab:~/x$ du -a site | sort -n
4	site/index.html
40	site/img/b.png
108	site/logs/app.log
112	site/logs
296	site/img/a.png
340	site/img
492	site/node_modules/pkg/big.bin
496	site/node_modules/pkg
500	site/node_modules
960	site
ali@lab:~/x$ du -sh site/logs; du -sh --apparent-size site/logs
112K	site/logs
107K	site/logs
ali@lab:~/x$ ls -lh sparse.img | awk "{print \$5}"; du -h sparse.img; du -h --apparent-size sparse.img
50M
0	sparse.img
50M	sparse.img
ali@lab:~/x$ du -ch site/img/*.png
296K	site/img/a.png
40K	site/img/b.png
336K	total
ali@lab:~/x$ du -h -t 100K site/*
340K	site/img
112K	site/logs
496K	site/node_modules/pkg
500K	site/node_modules
ali@lab:~/x$ du -sh --exclude=node_modules site
460K	site
ali@lab:~/x$ du -h -d 1 site
112K	site/logs
340K	site/img
500K	site/node_modules
960K	site
ali@lab:~/x$ du --inodes -s site; find site | wc -l
10	site
10
ali@lab:~/x$ du -x -sh / 2>/dev/null; du -sh / 2>/dev/null
328M	/
328M	/
ali@lab:~/x$ du -0 -s site/img site/logs | tr "\0" "\n"
340	site/img
112	site/logs
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[df -k /]] | الأحجام بالكيلوبايت (1K blocks). أسهل في السكربت من [[-h]] لأنه رقم صافي تقارنه، و [[-h]] للعين |
| [[df -i /]] | inodes بدل المساحة: عدد الملفات اللي الديسك يقدر يشيلها. الديسك ممكن يبقى فاضي وتطلع «No space left on device» لأن الـ inodes خلصت (ملايين ملفات صغيرة زي cache أو sessions) |
| [[df --output=target,pcent,avail]] | تختار الأعمدة بنفسك وبالترتيب اللي عايزه. هنا [[/tmp]] طلع [[/]] لأنه مش partition لوحده في الـ container |
| [[du -a site]] | all: كل ملف مش الفولدرات بس. مع [[sort -n]] الأكبر يبقى تحت |
| [[du --apparent-size]] | الحجم الحقيقي للبيانات بدل المساحة المحجوزة على الديسك. [[sparse.img]]: [[du]] قال 0 لأن مفيش بلوكات اتحجزت، و [[--apparent-size]] قال 50M زي [[ls]]. والعكس في اللوج: [[du]] بيقرّب لمضاعفات البلوك (4K) فطلع أكبر |
| [[du -ch site/img/*.png]] | total: سطر [[total]] في الآخر بمجموع الملفات اللي اديتهاله |
| [[du -h -t 100K site/*]] | threshold: يطبع بس اللي حجمه 100K أو أكتر. [[index.html]] (4K) اختفى. [[-t -100K]] بالسالب = الأصغر من كده |
| [[du -sh --exclude=node_modules site]] | يتجاهل أي حاجة اسمها كده: 960K بقوا 460K. ينفع تكرره وتستخدم [[*]] |
| [[du -h -d 1 site]] | max depth: مستوى واحد تحت الفولدر بس، بدل ما يطبع كل فولدر جوه فولدر. [[-d 0]] = زي [[-s]] |
| [[du --inodes -s site]] | عدد الملفات والفولدرات بدل الحجم (زي [[find site \| wc -l]]). هو اللي يلاقيلك الفولدر اللي خلّص الـ inodes |
| [[du -x -sh /]] | one file system: مايعدّيش على partition تاني متركّب جوه الفولدر (زي [[/mnt/backup]] أو [[/proc]]). هنا نفس الرقم لأن الـ container فيه partition واحد بس |
| [[du -0 -s]] | يفصل السطور بـ [[\0]] بدل [[\n]]: آمن مع أسامي فيها سطر جديد لو هتبعتها لـ [[xargs -0]] أو [[sort -z]] |

## الخلاصة

[[df -h]] للديسكات، و [[du -sh * | sort -h]] لأكبر حاجة في الفولدر، وانزل لحد ما تلاقيها. والملفات المخفية مش جوه [[*]].`,
          lines: [
            "disk free: المساحة المستخدمة والفاضية في كل ديسك.",
            "disk usage: حجم فولدر node_modules. [[-s]] summary (الإجمالي بس).",
            "حجم كل حاجة هنا ([[*]])، ومترتبة من الأصغر للأكبر.",
            "نفسه لفولدر اللوجات، وآخر ١٠ بس (الأكبر)."
          ],
          sol: R`[[du -sh ~/* | sort -h | tail -3]] بيطبع آخر 3 سطور وهما الأكبر، زي [[1.2G  /home/ali/projects]]. [[sort -h]] بيفهم الـ K و M و G، عشان كده مش [[sort -n]] (اللي هيحط 900K بعد 2G).

بس [[~/*]] مش بتشمل الفولدرات المخفية، وهي كتير الأكبر ([[.cache]] و [[.npm]] و [[.local]]). الأشمل: [[du -sh ~/* ~/.[!.]* 2>/dev/null | sort -h | tail -3]]. ولو الأمر قعد شوية ده طبيعي في home كبير.`
        },
        {
          cmd: "tar",
          title: "اضغط وفك",
          desc: R`[[tar]] بيجمع فولدر كامل بآلاف الملفات في ملف واحد، ومع الضغط بيبقى [[.tar.gz]]، وده الشكل المعتاد للباك أب ونقل المشاريع على لينكس.

الحروف بعد الشرطة: [[c]] اعمل أرشيف (create)، و [[x]] فك (extract)، و [[t]] اعرض اللي جواه من غير ما تفك، و [[z]] اضغط أو فك بـ gzip، و [[v]] اطبع أسامي الملفات وهي بتتعمل، و [[f]] اسم ملف الأرشيف. احفظها: [[-czvf]] للضغط و [[-xzvf]] للفك.

[[f]] لازم تبقى آخر حرف عشان اسم الملف ييجي بعدها على طول. و [[-C /tmp/restore]] بيفك جوه الفولدر ده بدل اللي انت فيه (لازم يكون موجود، عشان كده [[mkdir -p]] قبله). والفك بيكتب فوق الملفات اللي بنفس الاسم من غير ما يسأل، فشوف المحتوى بـ [[-t]] الأول.`,
          example: R`tar -czvf backup.tar.gz app/
tar -tzf backup.tar.gz
mkdir -p /tmp/restore
tar -xzvf backup.tar.gz -C /tmp/restore`,
          try: "اضغط فولدر app، امسح الأصلي، وفك الضغط ورجعه.",
          ref: [
            { t: R`GNU tar manual`, url: "https://www.gnu.org/software/tar/manual/tar.html" },
            { t: R`gzip(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/gzip.1.html" },
            { t: R`xz(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/xz.1.html" },
          ],
          pre: [
            { to: "bash/df / du", why: R`بنقيس الحجم قبل وبعد الضغط` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[tar -czf lab.tar.gz lab/]]، وبعدين اعرض اللي جواه من غير ما تفكه بـ [[tar -tzf lab.tar.gz]].`, done: R`كل المسارات في القايمة بتبدأ بـ [[lab/]] (يعني لما تفكه هيطلع فولدر واحد مش ملفات متبعترة)، وعددهم ([[tar -tzf lab.tar.gz | wc -l]]) نفس [[find lab | wc -l]].`, sol: R`~~~bash
mkdir -p lab/sub; echo a > lab/a.txt; echo b > lab/sub/b.txt
tar -czf lab.tar.gz lab/
tar -tzf lab.tar.gz
tar -tzf lab.tar.gz | wc -l; find lab | wc -l
~~~

~~~text الناتج (اتجرّب)
lab/
lab/a.txt
lab/sub/
lab/sub/b.txt
4
4
~~~

**ليه كده:** [[c]] create، [[z]] gzip، [[f]] اسم الملف (لازم يبقى بعدها على طول)، [[t]] list. كل المسارات بتبدأ بـ [[lab/]] لأنك أرشفت الفولدر نفسه، فالفك هيعمل فولدر واحد. العدد 4 = الفولدرين + الملفين، زي [[find]] بالظبط.

**الغلطة الشائعة:** [[tar -cfz lab.tar.gz lab/]]: الـ [[f]] خدت [[z]] كاسم ملف! الـ [[f]] دايمًا آخر حرف قبل الاسم.` },
            { lvl: 'تطبيق', t: R`**ابني:** باك أب لمشروع من غير الحاجات اللي بتتعمل تاني: [[tar --exclude=node_modules --exclude=.git -czf app-$(date +%F).tar.gz app/]].`, done: R`اسم الملف فيه تاريخ النهارده بصيغة [[2025-01-31]] (سنة-شهر-يوم، فبيترتبوا صح بـ [[ls]])، و [[tar -tzf app-*.tar.gz | grep -c node_modules]] بيطبع 0، والحجم ([[ls -lh]]) أصغر بكتير من [[du -sh app]].`, sol: R`~~~bash
tar --exclude=node_modules --exclude=.git -czf app-$(date +%F).tar.gz app/
ls -lh app-*.tar.gz | awk '{print $5, $9}'
tar -tzf app-*.tar.gz | grep -c node_modules
du -sh app
~~~

~~~text الناتج (اتجرّب: node_modules فيه 2M)
164 app-2026-12-23.tar.gz
0
2.0M	app
~~~

**ليه كده:** [[--exclude]] بيطابق اسم أي ملف أو فولدر في أي مستوى، فـ [[node_modules]] اتشال بكل اللي جواه. [[date +%F]] = [[2026-12-23]] (سنة-شهر-يوم)، فالترتيب بالاسم = الترتيب بالتاريخ. الأرشيف 164 بايت والفولدر 2M لأن كل الحجم كان في node_modules.

**الغلطة الشائعة (اتجرّبت على tar 1.35):** [[--exclude]] **بعد** الفولدر ([[tar -czf a.tgz app/ --exclude=node_modules]]): tar قال [[tar: --exclude ‘node_modules’ has no effect]] وخرج بغلط، والأرشيف اتعمل **وفيه** [[app/node_modules/i.js]]. الخيارات دي بتأثر على اللي بعدها بس، فحطها قبل الفولدر.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[tar -czf b.tgz /tmp/home-x/app]] بمسار كامل، وبعدين [[tar -tzf b.tgz]] وفكه في [[r]]: [[tar -xzf b.tgz -C r]] و [[find r -type f]]. صلّحه عشان الأرشيف يبدأ بـ [[app/]].`, done: R`طبع [[tar: Removing leading $__bt/' from member names]]، والمسارات جوه [[tmp/home-x/app/...]]، والفك عمل [[r/tmp/home-x/app/a.txt]]. الصح [[tar -czf b.tgz -C /tmp/home-x app]]: [[-C]] بيدخل الفولدر الأول، و [[tar -tzf]] بقى يطبع [[app/]] و [[app/a.txt]].`, sol: R`~~~bash
mkdir -p /tmp/home-x/app r; echo a > /tmp/home-x/app/a.txt
tar -czf b.tgz /tmp/home-x/app
tar -tzf b.tgz
tar -xzf b.tgz -C r; find r -type f
# الصح:
tar -czf b.tgz -C /tmp/home-x app
tar -tzf b.tgz
~~~

~~~text الناتج (اتجرّب)
tar: Removing leading $__bt/' from member names
tmp/home-x/app/
tmp/home-x/app/a.txt
r/tmp/home-x/app/a.txt
app/
app/a.txt
~~~

**ليه كده:** tar بيشيل الـ [[/]] الأولانية عشان الفك ميكتبش فوق ملفات النظام، بس بيسيب باقي المسار، فالفك عمل [[r/tmp/home-x/app]]. [[-C DIR]] بيخلّي tar يدخل الفولدر **قبل** ما يقرا الأسامي اللي بعده، فالمسار في الأرشيف بقى [[app/]].

**الغلطة الشائعة:** تفك أرشيف مش عارف شكله في [[/]] أو في الـ home على طول. [[tar -tzf]] الأول، وفك في فولدر فاضي بـ [[-C]].` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اتأكد إن الباك أب سليم قبل ما تحتاجه: فكه في [[/tmp/r]] وقارنه بالأصل بـ [[diff -r]]، ورجّع ملف واحد بس منه ([[tar -xzf ... -C /tmp/one app/config.json]])، واعمل نسخة بايظة بنص حجمه ([[head -c $(( $(stat -c %s app.tar.gz) / 2 )) app.tar.gz > bad.tgz]]) واختبرها بـ [[gzip -t]].`, done: R`[[diff -r app /tmp/r/app]] مبيطبعش حاجة و [[echo $?]] = 0. [[find /tmp/one]] فيه [[config.json]] بس. و [[gzip -t bad.tgz]] بيطبع [[unexpected end of file]] و [[echo $?]] = 1، يعني تقدر تحطه في سكربت يتأكد قبل ما يمسح النسخ القديمة.`, sol: R`~~~bash
tar -czf app.tar.gz app
mkdir -p /tmp/r /tmp/one
tar -xzf app.tar.gz -C /tmp/r; diff -r app /tmp/r/app; echo $?
tar -xzf app.tar.gz -C /tmp/one app/config.json; find /tmp/one
head -c 100 app.tar.gz > bad.tgz; gzip -t bad.tgz; echo $?
~~~

~~~text الناتج (اتجرّب: app.tar.gz كله 197 بايت فالبايظ أول 100 منه)
0
/tmp/one
/tmp/one/app
/tmp/one/app/config.json

gzip: bad.tgz: unexpected end of file
1
~~~

**ليه كده:** [[diff -r]] بيقارن فولدرين ملف بملف، وساكت + 0 = متطابقين. اسم الملف بعد اسم الأرشيف = فك ده بس، والاسم لازم يبقى **بالظبط** زي اللي في [[tar -tzf]] ([[app/config.json]] مش [[config.json]]). [[gzip -t]] بيقرا الملف كله ويتأكد من الـ checksum من غير ما يكتب حاجة. (نص الحجم مش رقم ثابت: أرشيف صغير زي ده 197 بايت، فـ [[head -c 1000]] كان هيطلّع نسخة كاملة سليمة و [[gzip -t]] ينجح. هنا 100 بايت تقريبًا النص.)

**الغلطة الشائعة:** تختبر الباك أب بـ [[ls -lh]] («الحجم معقول يبقى سليم»): أرشيف اتقطع في النص حجمه برضه معقول.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[tar --help]] لاقي الفلاج اللي بيختار الضغط من الامتداد لوحده، واللي بيشيل أول فولدر من المسارات وانت بتفك. جرّب [[tar -caf x.tar.xz app]] و [[file x.tar.xz]]، وبعدين فكه في [[out]] من غير [[app/]].`, done: R`[[-a]] (auto-compress) و [[--strip-components]]. [[file]] طبع [[XZ compressed data, checksum CRC64]] من غير ما تكتب [[-J]]، و [[tar -xf x.tar.xz --strip-components=1 -C out]] حط [[src/m.js]] على طول في [[out]]. نفس الناتج في Git Bash.`, sol: R`~~~bash
tar --help | grep -E -- '-a, |strip-components'
tar -caf x.tar.xz app; file x.tar.xz
mkdir -p out; tar -xf x.tar.xz --strip-components=1 -C out; find out
~~~

~~~text الناتج (اتجرّب)
  -a, --auto-compress        use archive suffix to determine the compression
      --strip-components=NUMBER   strip NUMBER leading components from file
x.tar.xz: XZ compressed data, checksum CRC64
out
out/src
out/src/m.js
~~~

**ليه كده:** [[-a]] بيختار الضغط من الامتداد ([[.xz]] = xz، [[.gz]] = gzip، [[.zst]] = zstd). وفي الفك مش محتاج تقول النوع خالص: [[tar -xf]] بيعرفه لوحده. [[--strip-components=1]] بيشيل أول جزء من كل مسار ([[app/]])، فـ [[app/src/m.js]] بقى [[out/src/m.js]].

**الغلطة الشائعة:** [[-a]] من غير أداة الضغط متسطبة: في container التجربة [[xz]] مكانش موجود أصلًا واتسطب بـ [[apt install xz-utils]] قبلها.` },
          ],
          deep: {
            why: "عشان تجمع فولدر كامل فيه آلاف الملفات في ملف واحد مضغوط، تنقله أو تعمله باك أب بسهولة.",
            how: R`[[tar]] اسمه جاي من tape archive، لأنه اتعمل زمان عشان يحفظ على شرايط. وظيفته الأساسية إنه يلزق ملفات كتير ورا بعض في ملف واحد، ومعاها أساميها وصلاحياتها وفولدراتها. ده لوحده مش بيضغط حاجة.

الضغط بيحصل بـ [[z]]، اللي بيعدّي الملف على برنامج ضغط اسمه gzip. عشان كده الامتداد [[.tar.gz]]: اتجمع بـ tar واتضغط بـ gzip.

والحروف: [[c]] اعمل أرشيف، و [[x]] فك، و [[t]] اعرض اللي جواه من غير ما تفك. و [[z]] الضغط، و [[v]] اطبع أسامي الملفات وهي بتتعمل، و [[f]] اسم ملف الأرشيف.

والحرف [[f]] لازم اسم الملف ييجي بعده على طول، عشان كده دايمًا آخر حرف في المجموعة: [[-czvf backup.tar.gz]].

و [[-C]] مع الفك معناها «فك جوه الفولدر ده» بدل الفولدر الحالي.`,
            when: "باك أب لمشروع أو فولدر uploads. نقل مشروع بين سيرفرين. تنزيل برامج بتيجي كـ .tar.gz وفكها.",
            mistakes: "ترتيب غلط زي [[-cfzv]]، فـ [[f]] تاخد [[zv]] على إنها اسم الملف. خلّي [[f]] الأخيرة. والفك في مكان فيه ملفات بنفس الأسامي، لأنه بيكتب فوقها من غير ما يسأل. اعرض المحتوى الأول بـ [[-t]]."
          },
          teach: R`## [[tar]] بيجمع فولدر في ملف واحد، و [[z]] بيضغطه

المثال ٤ سطور: اضغط، اعرض اللي جوه، اعمل فولدر، فك فيه. اتشغّلوا على أوبونتو 24.04 جوه Docker على فولدر [[app]] فيه [[index.html]] و [[src/s.js]].

---

## الحروف اللي بعد الشرطة

[[-czvf]] مش كلمة، دي ٤ اختيارات ورا بعض:

| الحرف | من | معناه |
|---|---|---|
| [[c]] | create | اعمل أرشيف جديد |
| [[x]] | extract | فك أرشيف |
| [[t]] | list | اعرض اللي جوه |
| [[z]] | gzip | اضغط أو فك ضغط بـ gzip |
| [[v]] | verbose | اطبع كل ملف |
| [[f]] | file | اسم ملف الأرشيف **هو الكلمة اللي بعدي** |

واحد بس من [[c]] و [[x]] و [[t]] في كل أمر، ده «الشغلانة».

---

## ١. [[tar -czvf backup.tar.gz app/]]

اعمل ([[c]]) أرشيف مضغوط ([[z]])، واطبع ([[v]])، واسمه ([[f]]) [[backup.tar.gz]]، وجواه [[app/]]:

~~~text الناتج
app/
app/index.html
app/src/
app/src/s.js
~~~

~~~text ls -l backup.tar.gz
-rw-rw-r-- 1 ali ali 218 Oct  6 08:30 backup.tar.gz
~~~

الامتداد [[.tar.gz]] بيقول القصة: اتجمع بـ tar، واتضغط بـ gzip.

### ليه [[f]] آخر حرف؟

لأن الكلمة اللي بعدها على طول هي اسم الملف. جربنا الترتيب الغلط [[tar -cfzv x.tar app/]]:

~~~text الناتج
tar: x.tar: Cannot stat: No such file or directory
tar: Exiting with failure status due to previous errors
~~~

و [[ls]] بعدها لقى ملف جديد اسمه [[zv]]. [[f]] خدت [[zv]] (باقي الحروف) كاسم الأرشيف، و [[x.tar]] بقى ملف مطلوب يتحط جواه ومش موجود.

---

## ٢. [[tar -tzf backup.tar.gz]]

اعرض ([[t]]) اللي جوه أرشيف مضغوط ([[z]]) اسمه ([[f]]) ده، من غير ما تفك حاجة:

~~~text الناتج
app/
app/index.html
app/src/
app/src/s.js
~~~

ومع [[v]] بيطبع زي [[ls -l]]:

~~~text tar -tzvf backup.tar.gz
drwxrwxr-x ali/ali           0 2026-10-06 08:30 app/
-rw-rw-r-- ali/ali          12 2026-10-06 08:30 app/index.html
drwxrwxr-x ali/ali           0 2026-10-06 08:30 app/src/
-rw-rw-r-- ali/ali          15 2026-10-06 08:30 app/src/s.js
~~~

يعني tar حافظ الصلاحيات والمالك والتاريخ لكل ملف.

---

## ٣. [[mkdir -p /tmp/restore]]

[[-C]] في السطر الجاي لازم الفولدر يكون موجود. جربنا من غيره:

~~~text tar -xzvf backup.tar.gz -C /tmp/nope
tar: /tmp/nope: Cannot open: No such file or directory
tar: Error is not recoverable: exiting now
~~~

و [[-p]] في mkdir: اعمل الفولدرات اللي قبله لو ناقصة، ومتطلعش error لو موجود.

---

## ٤. [[tar -xzvf backup.tar.gz -C /tmp/restore]]

فك ([[x]])، و [[-C /tmp/restore]] (change directory) يعني «ادخل الفولدر ده الأول وفك فيه»:

~~~text ls -R /tmp/restore
/tmp/restore:
app

/tmp/restore/app:
index.html
src

/tmp/restore/app/src:
s.js
~~~

الفولدر رجع بنفس شكله، جوه [[/tmp/restore]] بدل الفولدر الحالي.

---

## المسار الكامل

جربنا [[tar -czf b.tar.gz /home/ali/app]]:

~~~text الناتج
tar: Removing leading $__bt/' from member names
~~~

~~~text tar -tzf b.tar.gz
home/ali/app/
home/ali/app/index.html
~~~

tar شال الـ [[/]] الأولانية عشان الفك ميكتبش فوق ملفات النظام. ولما تفكه هيتعمل [[home/ali/app]] جوه المكان اللي انت فيه.

---

| عايز | اكتب |
|---|---|
| تضغط | [[tar -czvf name.tar.gz folder/]] |
| تشوف اللي جوه | [[tar -tzf name.tar.gz]] |
| تفك هنا | [[tar -xzvf name.tar.gz]] |
| تفك في فولدر | [[tar -xzvf name.tar.gz -C dir]] |

> على الماك [[tar]] بنفس الحروف (bsdtar، من الـ man page). وعلى ويندوز 10 و 11 فيه [[tar.exe]] جاي مع النظام وبيفهم نفس الحروف.

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ mkdir -p arc; chmod 750 site/logs; tar -czf arc/s.tgz site; tar -cjf arc/s.tbz2 site; tar -cJf arc/s.txz site; ls -l arc | awk "NR>1{print \$5, \$9}"
879057 s.tbz2
888684 s.tgz
848412 s.txz
ali@lab:~/x$ tar -caf arc/auto.tar.xz site; file arc/auto.tar.xz | cut -c1-40
arc/auto.tar.xz: XZ compressed data, che
ali@lab:~/x$ tar -czf arc/small.tgz --exclude=node_modules --exclude="*.png" site; tar -tzf arc/small.tgz
site/
site/logs/
site/logs/app.log
site/img/
site/index.html
ali@lab:~/x$ chmod 775 site/logs; tar -czf arc/p.tgz site/logs; umask 077; mkdir -p out1 out2; tar -xzf arc/p.tgz -C out1; tar -xpzf arc/p.tgz -C out2; stat -c "%A %n" out1/site/logs out2/site/logs; umask 002
drwx------ out1/site/logs
drwxrwxr-x out2/site/logs
ali@lab:~/x$ head -c 200M /dev/zero > live.log; (while :; do echo more >> live.log; done) & sleep 0.2; tar -cf arc/live.tar live.log; echo "exit=$?"
tar: live.log: file changed as we read it
exit=1
ali@lab:~/x$ tar -cf arc/live2.tar --warning=no-file-changed live.log; echo "exit=$?"; kill %1; rm -f arc/live*.tar live.log
exit=1
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[tar -cjf s.tbz2 site]] | [[-j]] = bzip2. أبطأ من gzip وبيضغط أحسن شوية |
| [[tar -cJf s.txz site]] | [[-J]] (كابيتال) = xz: أبطأ واحد وأصغر ناتج. هنا الفرق صغير لأن معظم الفولدر صور وbinary عشوائي ومفيش حاجة تتضغط فيه؛ على النص الفرق ضخم (شوف جدول gzip تحت) |
| [[tar -caf auto.tar.xz site]] | auto-compress: يختار الضغط من امتداد اسم الملف. [[file]] أكد إنه xz. ولو اسمه [[.tgz]] يبقى gzip |
| [[tar --exclude=node_modules --exclude="*.png"]] | يسيب حاجات برا الأرشيف. حط الـ pattern بين quotes عشان الشيل مايفكّش [[*.png]] قبل ما tar يشوفه |
| [[tar -xpzf p.tgz]] | preserve permissions: يرجّع الصلاحيات زي ما اتحفظت. مع [[umask 077]] من غير [[-p]] الفولدر بقى [[drwx------]]، وبـ [[-p]] رجع [[drwxrwxr-x]] زي الأصل. root بيعمل كده لوحده |
| [[tar --warning=no-file-changed]] | يسكّت تحذير معيّن. [[file changed as we read it]] بيطلع لما ملف بيتكتب فيه وإنت بتعمل أرشيف (لوج شغال)، والتحذير اختفى بس **الـ exit لسه 1**، فلو سكربت الباك أب بيقف عند أي exit مش صفر لازم تتعامل مع 1 بنفسك |

## [[gzip]] و [[gunzip]] و [[xz]] لملف واحد

[[tar]] بيجمّع كذا ملف في ملف، والضغط نفسه بيعمله برنامج زي دول. على ملف واحد (لوج مثلًا) بتستخدمهم على طول:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ cp site/logs/app.log a.log; ls -l a.log | awk "{print \$5}"; gzip a.log; ls -l a.log*
108894
-rw-rw-r-- 1 ali ali 45010 Dec 24 08:59 a.log.gz
ali@lab:~/x$ gzip -l a.log.gz
         compressed        uncompressed  ratio uncompressed_name
              45010              108894  58.7% a.log
ali@lab:~/x$ gunzip a.log.gz; ls a.log*
a.log
ali@lab:~/x$ gzip -k -9 a.log; ls a.log*
a.log
a.log.gz
ali@lab:~/x$ zcat a.log.gz | tail -1
20000
ali@lab:~/x$ xz -k a.log; ls -l a.log* | awk "{print \$5, \$9}"
108894 a.log
45010 a.log.gz
4948 a.log.xz
ali@lab:~/x$ xz -d -c a.log.xz | wc -l
20000
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gzip a.log]] | يضغط ويبدّل الملف: [[a.log]] اختفى وبقى [[a.log.gz]] (108894 → 45010 بايت) |
| [[gzip -l a.log.gz]] | list: الحجم قبل وبعد ونسبة التوفير من غير ما تفك |
| [[gunzip a.log.gz]] | يفك ويرجّع الأصل (زي [[gzip -d]]) |
| [[gzip -k -9 a.log]] | [[-k]] keep: يسيب الأصل. [[-9]] أقوى ضغط وأبطأ، [[-1]] أسرع |
| [[zcat a.log.gz]] | يقرا المضغوط من غير ما يفكه على الديسك (وفيه [[zgrep]] و [[zless]]) |
| [[xz -k a.log]] | ضغط أقوى بكتير على النص: 4948 بايت قدام 45010 لـ gzip، بس أبطأ. ده اللي بيخلي أرشيفات السورس كود [[.tar.xz]] |
| [[xz -d -c a.log.xz]] | [[-d]] فك و [[-c]] للشاشة من غير ما يلمس الملف (زي [[xzcat]]) |

## الخلاصة

[[c]] أو [[x]] أو [[t]]، وبعدها [[z]] للـ gzip و [[v]] لو عايز تشوف، و [[f]] آخر حرف وبعدها اسم الملف.`,
          lines: [
            "اضغط فولدر app في ملف. [[c]] create، [[z]] gzip، [[v]] اعرض اللي بيحصل، [[f]] اسم الملف.",
            "[[t]] اعرض اللي جوه الملف من غير ما تفكه.",
            "اعمل الفولدر اللي هنفك فيه.",
            "[[x]] extract (فك). و [[-C]] فك جوه الفولدر ده."
          ],
          sol: R`[[tar -czvf backup.tar.gz app/]] بيطبع [[app/]] و [[app/src/]] وكل ملف جواه. بعد [[rm -rf app]] (جوه lab بس)، [[ls app]] بيقول No such file or directory. وبعدين [[tar -xzvf backup.tar.gz]] بيطبع نفس اللستة ويرجّع الفولدر زي ما كان بالظبط.

قبل ما تمسح الأصلي، اتأكد إن الأرشيف سليم بـ [[tar -tzf backup.tar.gz]]؛ دي عادة كويسة مع أي باك أب. ولو ضغطت بمسار كامل زي [[tar -czf b.tar.gz /home/ali/lab/app]]، tar هيشيل الـ [[/]] الأولانية ويطبع [[Removing leading '/' from member names]]، ولما تفك هيتعمل [[home/ali/lab/app]] جوه الفولدر اللي انت فيه، مش في مكانه الأصلي.`
        },
        {
          cmd: "zip / unzip",
          title: "زيب عادي",
          desc: R`[[zip]] بيضغط بالصيغة اللي ويندوز والماك بيفتحوها بدبل كليك، فاستخدمه لما تبعت ملفات لحد مش مطور أو ترفعها على لوحة تحكم استضافة. على لينكس [[tar]] أشهر.

[[zip -r site.zip dist/]]: أول اسم ملف الـ zip، وبعده اللي هيتضغط. و [[-r]] (recursive) لازم مع الفولدرات، ومن غيرها هيضغط الفولدر فاضي. و [[unzip site.zip -d out/]] بيفك، و [[-d]] (directory) الفولدر اللي هيفك جواه، وبيتعمل لو مش موجود.

[[unzip -l]] بيعرض اللي جوه من غير ما يفك. وممكن ميكونش متسطب على أوبونتو: [[sudo apt install zip unzip]].`,
          example: R`zip -r site.zip dist/
unzip site.zip -d out/`,
          try: "اعمل zip لفولدر وفكه في فولدر تاني.",
          ref: [
            { t: R`zip(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/zip.1.html" },
            { t: R`unzip(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/unzip.1.html" },
          ],
          pre: [
            { to: "bash/tar", why: R`zip البديل اللي ويندوز بيفهمه` },
          ],
          practice: [
            { lvl: 'سريع', t: R`اعمل [[dist]] فيه [[index.html]] وفولدر [[js]] جواه ملف، وبعدين [[zip -r site.zip dist/]] و [[unzip -l site.zip]].`, done: R`[[unzip -l]] بيعرض كل ملف بحجمه وتاريخه، والفولدرات نفسها كمان (آخرها [[/]])، وآخر سطر فيه الحجم الكلي وعدد العناصر، والعدد ده نفس [[find dist | wc -l]].`, sol: R`~~~bash
mkdir -p dist/js; echo h > dist/index.html; echo j > dist/js/app.js; echo m > dist/js/app.js.map
zip -r site.zip dist/
unzip -l site.zip
find dist | wc -l
~~~

~~~text الناتج (اتجرّب)
  adding: dist/ (stored 0%)
  adding: dist/js/ (stored 0%)
  adding: dist/js/app.js.map (stored 0%)
  adding: dist/js/app.js (stored 0%)
  adding: dist/index.html (stored 0%)
Archive:  site.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2026-12-23 11:16   dist/
        0  2026-12-23 11:16   dist/js/
        2  2026-12-23 11:16   dist/js/app.js.map
        2  2026-12-23 11:16   dist/js/app.js
        2  2026-12-23 11:16   dist/index.html
---------                     -------
        6                     5 files
5
~~~

**ليه كده:** [[-r]] بيدخل الفولدرات (من غيره بيضيف الفولدر فاضي). [[stored 0%]] = اتحط من غير ضغط، لأن ملف 2 بايت مفيش فايدة من ضغطه. [[unzip -l]] بيعرض المحتوى من غير ما يفك، والفولدرات ليها سطور آخرها [[/]]، والعدد 5 زي [[find]] (اللي بيعد [[dist]] نفسه).

**الغلطة الشائعة:** [[zip site.zip dist]] من غير [[-r]]: الـ zip فيه سطر واحد [[dist/]] فاضي، وبيتبعت للعميل كده.` },
            { lvl: 'تطبيق', t: R`zip للتسليم من غير الحاجات اللي ملهاش لازمة: [[zip -r site.zip dist -x '*.map']]، وفكه في فولدر تاني بـ [[unzip site.zip -d out/]].`, done: R`[[unzip -l site.zip | grep -c '\.map']] بيطبع 0، و [[ls out]] فيه [[dist]] بكل اللي جواه ما عدا ملفات [[.map]].`, sol: R`~~~bash
zip -r site.zip dist -x '*.map'
unzip -l site.zip | grep -c '\.map'
unzip -q site.zip -d out/; find out
~~~

~~~text الناتج (اتجرّب)
  adding: dist/ (stored 0%)
  adding: dist/js/ (stored 0%)
  adding: dist/js/app.js (stored 0%)
  adding: dist/index.html (stored 0%)
0
out
out/dist
out/dist/js
out/dist/js/app.js
out/dist/index.html
~~~

**ليه كده:** [[-x]] بياخد patterns على المسار الكامل جوه الـ zip، و [[*]] في zip بتطابق [[/]] كمان، فـ [['*.map']] شالت [[dist/js/app.js.map]]. التنصيص مهم: من غيره الشيل كان هيفك [[*.map]] على ملفات الفولدر الحالي قبل zip. [[-d out/]] = فك هنا، و [[-q]] من غير سطر لكل ملف.

**الغلطة الشائعة:** [[-x node_modules]] عشان تستبعد فولدر: مبيطابقش حاجة، لأن المسارات جوه [[dist/node_modules/...]]. الصح [['*/node_modules/*']].` },
            { lvl: 'تحدي', t: R`[[safe-unzip.sh FILE.zip]]: يختبر الملف الأول بـ [[unzip -t]]، ويبص بـ [[unzip -Z1]] هل كل الملفات جوه فولدر واحد. لو آه يفكه مكانه، ولو لأ يفكه في فولدر باسم الـ zip، عشان ميتبعترش في الفولدر اللي انت فيه.`, done: R`[[unzip -t]] على zip سليم آخر سطر فيه [[No errors detected in compressed data of]] واسم الملف. zip فيه ملفات من غير فولدر بيطلع في [[NAME/]]، و zip فيه فولدر واحد بيطلع الفولدر ده بس، وفي الحالتين [[ls]] قبل وبعد فرقه عنصر واحد. وملف بايظ بيوقف السكربت بكود غير صفر من غير ما يفك حاجة.`, sol: R`~~~bash safe-unzip.sh
#!/usr/bin/env bash
# safe-unzip.sh FILE.zip: اختبر، ولو الملفات مش جوه فولدر واحد فكّها في فولدر باسم الـ zip
set -euo pipefail
zip="$__{1:?usage: safe-unzip.sh FILE.zip}"
unzip -tq "$zip" || { echo "الملف بايظ، مفيش حاجة اتفكت: $zip" >&2; exit 1; }

tops=$(unzip -Z1 "$zip" | cut -d/ -f1 | sort -u)
first=$(unzip -Z1 "$zip" | head -1)
if [[ $(wc -l <<<"$tops") -eq 1 && "$first" == */* ]]; then
  echo "كله جوه $tops/ ، بفكه هنا"
  unzip -q "$zip"
else
  dest="$(basename "$zip" .zip)"
  [[ -e "$dest" ]] && { echo "موجود قبل كده: $dest" >&2; exit 1; }
  echo "ملفات متبعترة، بفكها في $dest/"
  unzip -q "$zip" -d "$dest"
fi
~~~

~~~text الناتج (اتجرّب: wrapped.zip كله جوه proj/، و loose.zip ملفين من غير فولدر، و one-dir.zip اتعمل من جوه الفولدر، و broken.zip أول 150 بايت)
$ unzip -Z1 wrapped.zip; unzip -Z1 loose.zip
proj/
proj/src/
proj/src/a.js
proj/README.md
loose1.txt
loose2.txt
$ ls | wc -l; ./safe-unzip.sh wrapped.zip; ls | wc -l
4
No errors detected in compressed data of wrapped.zip.
كله جوه proj/ ، بفكه هنا
5
$ ./safe-unzip.sh loose.zip; ls loose
No errors detected in compressed data of loose.zip.
ملفات متبعترة، بفكها في loose/
loose1.txt
loose2.txt
$ ./safe-unzip.sh one-dir.zip; ls one-dir
No errors detected in compressed data of one-dir.zip.
ملفات متبعترة، بفكها في one-dir/
README.md
src
$ ./safe-unzip.sh broken.zip; echo "rc=$?"
[broken.zip]
  End-of-central-directory signature not found.  Either this file is not
  a zipfile, or it constitutes one disk of a multi-part archive.  ...
الملف بايظ، مفيش حاجة اتفكت: broken.zip
rc=1
~~~

**ليه كده:** [[unzip -tq]] بيختبر كل ملف جوه ويطبع سطر الملخص بس. [[unzip -Z1]] اسم في كل سطر من غير جدول، و [[cut -d/ -f1 | sort -u]] = أول جزء من كل مسار من غير تكرار. لو طلع اسم واحد **وأول عنصر فيه [[/]]** يبقى فولدر ونفكه مكانه. التاني مهم: zip فيه ملف واحد [[README.md]] برضه بيطلّع اسم واحد بس هو مش فولدر. و [[basename "$zip" .zip]] = اسم الفولدر الجديد. كل حالة زوّدت عنصر واحد في [[ls]].

**الغلطة الشائعة:** تفك zip نازل من النت في الـ Downloads على طول: ٥٠ ملف متبعترين وسط ملفاتك ومش عارف مين جه منين.` },
          ],
          deep: {
            why: "نفس فكرة tar، بس الصيغة اللي ويندوز والماك بيفتحوها بدبل كليك. لو هتبعت ملفات لحد مش مطور، أو ترفعها على لوحة تحكم استضافة، zip أسهل.",
            how: R`zip بيضغط كل ملف لوحده، وبيحط في آخر الملف فهرس بأسامي كل حاجة جواه. عشان كده تقدر تطلّع ملف واحد من غير ما تفك الباقي.

و [[-r]] لازمة مع الفولدرات: من غيرها هيضغط الفولدر فاضي من غير اللي جواه. و [[unzip -l]] يعرض اللي جوه من غير ما يفك، و [[-d]] يفك جوه فولدر معين.

و zip مش متسطب دايمًا على أوبونتو: [[sudo apt install zip unzip]].`,
            when: "تبعت مشروع أو ملفات لعميل. ترفع موقع على استضافة من لوحة التحكم. تفك ملفات نزلت zip.",
            mistakes: R`نسيان [[-r]]. وضغط حاجات مالهاش لازمة: [[zip -r site.zip . -x "node_modules/*" ".git/*"]] بيستثني الحاجات التقيلة.`
          },
          teach: R`## [[zip]] يضغط، و [[unzip]] يفك، بالصيغة اللي أي جهاز بيفتحها

سطرين. اتشغّلوا على أوبونتو 24.04 جوه Docker بعد [[apt install zip unzip]] (مش جايين في صورة Docker)، على فولدر [[dist]] فيه [[index.html]] و [[css/a.css]].

---

## ١. [[zip -r site.zip dist/]]

| الحتة | معناها |
|---|---|
| [[zip]] | البرنامج |
| [[-r]] | recursive: ادخل الفولدر وكل اللي جواه |
| [[site.zip]] | **أول** اسم: ملف الـ zip اللي هيتعمل |
| [[dist/]] | اللي هيتضغط |

خلي بالك إن الترتيب هنا عكس [[cp]]: الهدف الأول وبعدين المصدر.

~~~text الناتج
  adding: dist/ (stored 0%)
  adding: dist/css/ (stored 0%)
  adding: dist/css/a.css (stored 0%)
  adding: dist/index.html (stored 0%)
~~~

[[stored 0%]] يعني الملف اتحط زي ما هو من غير ضغط، لأنه صغير جدًا والضغط مش هيوفّر حاجة. ملف نص كبير هتلاقي جنبه [[deflated]] ونسبة، يعني اتضغط وصغر بالنسبة دي.

### من غير [[-r]]

جربنا [[zip site2.zip dist/]]:

~~~text الناتج
  adding: dist/ (stored 0%)
~~~

~~~text unzip -l site2.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2026-10-06 08:30   dist/
---------                     -------
        0                     1 file
~~~

الفولدر بس، فاضي. ومفيش أي تحذير.

---

## [[unzip -l]]: اللي جوه من غير ما تفك

[[-l]] (list):

~~~text unzip -l site.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  2026-10-06 08:30   dist/
        0  2026-10-06 08:30   dist/css/
        5  2026-10-06 08:30   dist/css/a.css
        7  2026-10-06 08:30   dist/index.html
---------                     -------
       12                     4 files
~~~

[[Length]] الحجم الأصلي بالبايت لكل ملف.

---

## ٢. [[unzip site.zip -d out/]]

[[-d]] (directory) فك جوه [[out/]]، وبيعمله لو مش موجود:

~~~text الناتج
Archive:  site.zip
   creating: out/dist/
   creating: out/dist/css/
 extracting: out/dist/css/a.css
 extracting: out/dist/index.html
~~~

[[ls out]] طبع [[dist]]: يعني المسارات اللي جوه الـ zip بتتحط زي ما هي تحت [[out]].

### لو فكيت تاني في نفس المكان

[[unzip]] (عكس [[tar]]) بيسأل:

~~~text الناتج
replace out/dist/css/a.css? [y]es, [n]o, [A]ll, [N]one, [r]ename:
~~~

[[y]] الملف ده، و [[A]] الكل، و [[N]] ولا واحد. و [[-o]] (overwrite) بيكتب فوق من غير سؤال، و [[-n]] (never) عمره ما يكتب فوق.

---

| عايز | اكتب |
|---|---|
| تضغط فولدر | [[zip -r name.zip folder/]] |
| تستثني | [[zip -r name.zip . -x "node_modules/*"]] |
| تشوف اللي جوه | [[unzip -l name.zip]] |
| تفك في فولدر | [[unzip name.zip -d dir/]] |

> على الماك [[zip]] و [[unzip]] جايين مع النظام (من الـ docs). وعلى ويندوز (PowerShell): [[Compress-Archive dist site.zip]] و [[Expand-Archive site.zip out]].

## الخلاصة

[[zip -r]] (اسم الـ zip الأول) و [[unzip -d]]. ومن غير [[-r]] الفولدر بيتضغط فاضي من غير ما يقولك.`,
          lines: [
            "اضغط فولدر dist بكل اللي فيه ([[-r]]) في site.zip.",
            "فك site.zip جوه فولدر out ([[-d]] directory)."
          ],
          sol: R`[[zip -r site.zip app/]] بيطبع [[adding: app/ (stored 0%)]] لكل ملف، و [[unzip site.zip -d out/]] بيعمل [[out/]] لو مش موجود ويطبع [[creating: out/app/]] و [[extracting: out/app/src/s.js]]. [[ls out]] هيوريك [[app]] جواه.

لو نسيت [[-r]]، الـ zip هيبقى فيه الفولدر فاضي من غير اللي جواه. ولو عايز تشوف اللي جوه الـ zip من غير ما تفكه: [[unzip -l site.zip]].`
        }
      ]
    }
]);
