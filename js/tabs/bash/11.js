// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "الهاردوير والأداء",
      l: 2,
      n: "لينكس شايف الجهاز ده ولا لأ، والبطء من المعالج ولا الرام ولا الديسك، وشغلانة تقيلة من غير ما الجهاز يهنّج، وتحويل الفيديو، وفلاشة bootable",
      projects: [
        { lvl: 'صغير', t: R`بطاقة جهازك`, what: R`[[hwcard.sh]] بيطبع في ١٠ سطور: المعالج وعدد الأنوية ([[lscpu]] و [[nproc]])، والرام ([[free -h]])، والديسكات، وكارت الشاشة، وكارت الشبكة والـ driver بتاعه ([[lspci -k]]). من دروس «lsusb و lspci و lshw» و «free -h».`, done: R`[[./hwcard.sh]] بيطبع كل قسم في سطر بعنوان، من غير sudo، ولو أمر مش موجود (زي [[lspci]] في container) السطر بيقول «مش متاح» والسكربت بيكمّل و [[echo $?]] = 0.`, sol: R`**هتشوف إيه:** ٧ سطور بعناوين ثابتة العرض، واللي مش متاح (lspci في container) مكتوب جنبه «مش متاح»، وكود الخروج 0.

~~~bash hwcard.sh
#!/usr/bin/env bash
# hwcard.sh: بطاقة الجهاز في سطور، من غير sudo
# shellcheck disable=SC2317  # الفانكشنز دي بتتنادى من جوه line، shellcheck مش شايف ده
line() {                                  # line "العنوان" أمر...
  local title="$1" out; shift
  if command -v "$1" >/dev/null 2>&1 && out=$("$@" 2>/dev/null) && [[ -n "$out" ]]; then
    printf '%-10s %s\n' "$title:" "$out"
  else
    printf '%-10s %s\n' "$title:" "مش متاح"
  fi
}
cpu()  { lscpu | sed -n 's/^Model name: *//p'; }
gpu()  { lspci | grep -iE 'vga|3d|display' | sed 's/^[^ ]* //' | head -1; }
nic()  { lspci -k | grep -A3 -iE 'ethernet|network' | sed -n 's/.*Kernel driver in use: //p' | head -1; }
line "المعالج"  cpu
line "الأنوية"  nproc
line "الرام"    bash -c "free -h | awk '/^Mem:/ {print \$2 \" (متاح \" \$7 \")\"}'"
line "الديسكات" bash -c "lsblk -dno NAME,SIZE,TYPE | awk '\$3==\"disk\" {printf \"%s %s  \", \$1, \$2}'"
line "الشاشة"   gpu
line "الشبكة"   nic
line "الكيرنل"  uname -r
exit 0
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لمشاريع الوحدة في container أوبونتو 24.04 (16 core، فيه pciutils و sysstat)
$ ./hwcard.sh; echo "rc=$?"
المعالج: AMD Ryzen 9 5900HX with Radeon Graphics
الأنوية: 16
الرام: 15Gi (متاح 14Gi)
الديسكات: sda 356.9M  sdb 159.4M  sdc 4G  sdd 1T  sde 141M
الشاشة: 3D controller: Microsoft Corporation Basic Render Driver
الشبكة: مش متاح
الكيرنل: 6.18.33.2-microsoft-standard-WSL2
rc=0
~~~

**كل حتة (والغلطة اللي ظهرت):** أول نسخة كانت [[cut -d: -f3-]] لشيل رقم الـ slot، وطلّعت [[00.0 3D controller...]] لأن الـ slot هنا شكله [[50c4:00:00.0]] (فيه domain بـ [[:]] زيادة). [[sed 's/^[^ ]* //']] بيشيل أول كلمة أيًا كان شكلها. و [[line]] بتشغّل الأمر وتحط ناتجه بعد العنوان، ولو البرنامج مش موجود **أو** فشل **أو** طلّع فاضي بتكتب «مش متاح». الحاجات اللي محتاجة pipe في فانكشنز صغيرة ([[cpu]] و [[gpu]] و [[nic]]) أو [[bash -c]]. [[sed -n 's/^Model name: *//p']] بيطبع السطر بعد ما يشيل العنوان. [[lsblk -dno]] من غير عناوين، والـ loop devices (snap) اتشالت بشرط [[$3=="disk"]]. و [[exit 0]] في الآخر لأن آخر سطر ممكن يكون «مش متاح» وده مش فشل. (سطر المعالج اتخبّى في الناتج هنا.)

**الغلطة الشائعة:** [[set -e]] في سكربت زي ده: أول أمر مش موجود يقفل السكربت والبطاقة تطلع نصها.` },
        { lvl: 'صغير', t: R`صغّر فيديوهات الموبايل`, what: R`[[shrink.sh]] بيحوّل كل فيديو في فولدر لـ mp4 بـ [[-crf 28]] و [[-c:a aac -b:a 128k]]، ويطبع الحجم قبل وبعد ونسبة التوفير. من درس «ffmpeg».`, done: R`كل فيديو ليه [[NAME-small.mp4]] أصغر منه في [[ls -lh]]، وآخر سطر فيه المجموع قبل وبعد، وتشغيله تاني بيتعدّى اللي اتعمل.`, sol: R`**هتشوف إيه:** سطر لكل فيديو فيه الحجم قبل وبعد ونسبة التوفير، وفي الآخر المجموع، والتشغيل التاني بيقول «موجود، هعدّيه».

~~~bash shrink.sh
#!/usr/bin/env bash
# shrink.sh [DIR]: كل فيديو لـ NAME-small.mp4 بـ crf 28، والحجم قبل وبعد
dir="$__{1:-.}"
cd "$dir" || exit 1
shopt -s nullglob nocaseglob
before=0 after=0
for f in *.mp4 *.mov *.mkv *.avi; do
  [[ "$f" == *-small.mp4 ]] && continue
  out="$__{f%.*}-small.mp4"
  if [[ -s "$out" ]]; then echo "موجود، هعدّيه: $out"; continue; fi
  if ! ffmpeg -v error -nostdin -y -i "$f" -c:v libx264 -crf 28 -preset medium \
         -c:a aac -b:a 128k "$out.tmp.mp4"; then
    rm -f "$out.tmp.mp4"; echo "فشل: $f" >&2; continue
  fi
  mv "$out.tmp.mp4" "$out"
  a=$(stat -c %s "$f") b=$(stat -c %s "$out")
  before=$(( before + a )) after=$(( after + b ))
  printf '%-14s %7s -> %7s  (%d%% أقل)\n' "$f" "$(numfmt --to=iec "$a")" "$(numfmt --to=iec "$b")" $(( 100 - b * 100 / a ))
done
(( before )) && printf 'المجموع: %s -> %s\n' "$(numfmt --to=iec "$before")" "$(numfmt --to=iec "$after")"
exit 0
~~~

~~~text اتشغّل فعلًا: في Git Bash على ويندوز (ffmpeg 9.0.2)، جوه فولدر فيه فيديوهين تجربة بـ testsrc2، والسكربت في الفولدر اللي فوقه
$ bash ../shrink.sh
phone2.MP4        7.0M ->    1.6M  (79% أقل)
phone1.mov        5.9M ->    2.0M  (68% أقل)
المجموع: 13M -> 3.5M
$ bash ../shrink.sh
موجود، هعدّيه: phone2-small.mp4
موجود، هعدّيه: phone1-small.mp4
$ ls -lh | awk 'NR > 1 {print $5, $9}'
2.0M phone1-small.mp4
5.9M phone1.mov
1.6M phone2-small.mp4
7.0M phone2.MP4
~~~

**كل حتة:** [[nocaseglob]] عشان [[.MP4]] من الموبايل يتلقط زي [[.mp4]]، و [[nullglob]] عشان الأنواع اللي مش موجودة متتحسبش اسم ملف. اللي اسمه [[-small.mp4]] بيتعدّى عشان ميصغّرش الصغير. [[-crf 28]] جودة أقل شوية وحجم أصغر بكتير (كل ما الرقم يكبر الحجم يصغر)، و [[-c:a aac -b:a 128k]] صوت كفاية للكلام والموسيقى. [[numfmt --to=iec]] بيحوّل البايتات لـ K/M/G، والنسبة [[100 - b * 100 / a]] بالأرقام الصحيحة. لو ffmpeg فشل، الملف المؤقت بيتمسح والسكربت بيكمّل.

**الغلطة الشائعة:** [[for f in $(ls *.mp4)]]: أي فيديو اسمه فيه مسافة ([[VID 2024.mp4]]) بيتقسم لاسمين ويفشل.` },
        { lvl: 'متوسط', t: R`باك أب مؤدّب`, what: R`[[nicebackup.sh]] بيعمل [[tar -czf]] لفولدر كبير جوه [[ionice -c3 nice -n 19]]، وبيكتب في اللوج الـ PID والـ NI وكلاس الـ IO اللي اشتغل بيهم فعلًا (من [[ps]] و [[ionice -p]])، والوقت اللي أخده. من دروس «nice و renice و ionice» و «tar» و «vmstat و iostat».`, done: R`اللوج فيه [[NI=19]] و [[idle]]. وانت شغال حاجة تانية في نفس الوقت (مثلًا متصفح أو build) الجهاز مبيهنّجش، و [[tar -tzf]] على الناتج بيشتغل.`, sol: R`**هتشوف إيه:** السكربت بيطبع «الأرشيف سليم»، واللوج فيه سطر بالـ PID و [[NI=19]] و [[IO=idle]] وسطر بالوقت والحجم.

~~~bash nicebackup.sh
#!/usr/bin/env bash
# nicebackup.sh SRC OUT.tar.gz: باك أب بأقل أولوية، واللوج فيه الأولوية اللي اشتغل بيها فعلًا
set -euo pipefail
src="$__{1:?usage: nicebackup.sh SRC OUT.tar.gz}" out="$__{2:?usage: nicebackup.sh SRC OUT.tar.gz}"
log="$__{LOG:-nicebackup.log}"
start=$SECONDS
ionice -c3 nice -n 19 tar -czf "$out" -C "$(dirname "$src")" "$(basename "$src")" &
pid=$!
sleep 0.5
ni=$(ps -o ni= -p "$pid" 2>/dev/null | tr -d ' ') || ni="?"
io=$(ionice -p "$pid" 2>/dev/null) || io="?"
echo "$(date '+%F %T') PID=$pid NI=$__{ni:-?} IO=$io" >> "$log"
wait "$pid"
echo "$(date '+%F %T') خلص في $(( SECONDS - start )) ثانية، $(du -h "$out" | cut -f1)" >> "$log"
tar -tzf "$out" > /dev/null && echo "الأرشيف سليم"
~~~

~~~text اتشغّل فعلًا (نفس تشغيلة المشاريع، على /usr/lib)
$ ./nicebackup.sh /usr/lib lib.tgz
الأرشيف سليم
$ cat nicebackup.log
2026-12-24 08:27:48 PID=50 NI=19 IO=idle
2026-12-24 08:28:13 خلص في 26 ثانية، 233M
~~~

**كل حتة:** tar بيشتغل في الخلفية بـ [[&]] عشان نقدر نسأل عن أولويته وهو شغال: [[ps -o ni=]] و [[ionice -p]] على نفس الـ PID بعد نص ثانية، فاللوج بيسجّل اللي حصل **فعلًا** مش اللي احنا فاكرينه. [[|| ni="?"]] لو tar خلص قبل ما نسأل. [[wait "$pid"]] بيرجّع كود tar، ومع [[set -e]] لو tar فشل السكربت بيقف. [[-C "$(dirname)" "$(basename)"]] عشان المسارات في الأرشيف تبدأ باسم الفولدر.

**الغلطة الشائعة:** [[ionice -c3 nice -n 19 tar ... | gzip]]: الأولوية على tar بس، و gzip (اللي بياكل المعالج) شغال بأولوية عادية. استخدم [[-z]] جوه tar أو حط nice على الاتنين.` },
        { lvl: 'متوسط', t: R`ليه الجهاز بطيء؟`, what: R`[[diagnose.sh]] بيجمع في تقرير واحد: [[uptime]] والـ load مقارنةً بـ [[nproc]]، وحكم [[vmstat]] (معالج ولا ديسك ولا swap)، والرام من [[free]]، وأكبر ٣ عمليات CPU ورام، و [[iostat -xz]] لو موجود. من دروس «vmstat و iostat» و «free -h» و «ps».`, done: R`مع لوبات معالج شغالة التقرير بيقول «المعالج» وأول عملية في قايمة الـ CPU هي [[sh]]. والجهاز فاضي بيقول «مفيش ضغط». ومن غير [[sysstat]] متسطّب قسم iostat بيقول «مش متسطّب» والتقرير بيكمّل.`, sol: R`**هتشوف إيه:** تقرير بأقسام: الحمل مقارنةً بالأنوية، وحكم vmstat، والرام، وأكبر ٣ CPU ورام، و iostat. مع لوبات المعالج الحكم «المعالج» وأول عملية [[sh]] بـ 100٪.

~~~bash diagnose.sh
#!/usr/bin/env bash
# diagnose.sh: ليه الجهاز بطيء؟ تقرير واحد
cores=$(nproc)
echo "== الحمل"
read -r l1 l5 l15 _ < /proc/loadavg
echo "load: $l1 $l5 $l15 على $cores نواة"
awk -v l="$l1" -v c="$cores" 'BEGIN { if (l > c) print "⚠ الـ load أكبر من عدد الأنوية: فيه طابور على المعالج" }'
echo
echo "== vmstat (٥ ثواني)"
vmstat 1 6 | awk 'NR > 3 { cpu += $13 + $14; wa += $16; sw += $7 + $8; n++ }
  END { cpu /= n; wa /= n; sw /= n
        printf "us+sy=%.0f%% wa=%.0f%% si+so=%.0f\n", cpu, wa, sw
        if (sw > 10) v = "الرام (swap)"; else if (wa > 20) v = "الديسك"
        else if (cpu > 80) v = "المعالج"; else v = "مفيش ضغط"
        print "الحكم: " v }'
echo
echo "== الرام"
free -h | sed -n '1,2p'
echo
echo "== أكبر ٣ CPU"
ps -eo pid,%cpu,comm --sort=-%cpu | head -4
echo
echo "== أكبر ٣ رام"
ps -eo pid,rss,comm --sort=-rss | head -4
echo
echo "== iostat"
if command -v iostat >/dev/null; then iostat -xz 1 2 | tail -n +4; else echo "مش متسطّب (sudo apt install sysstat)"; fi
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة، الجهاز فاضي)
$ ./diagnose.sh
== الحمل
load: 0.73 0.58 0.34 على 16 نواة

== vmstat (٥ ثواني)
us+sy=0% wa=0% si+so=0
الحكم: مفيش ضغط

== الرام
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.2Gi        11Gi       3.7Mi       2.6Gi        14Gi

== أكبر ٣ CPU
    PID %CPU COMMAND
      1  0.0 bash
     12  0.0 su
     13  0.0 bash

== أكبر ٣ رام
    PID   RSS COMMAND
     12  4204 su
     80  4124 ps
     71  3460 bash

== iostat
           1.44    0.66    0.78    0.42    0.00   96.70

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
loop0            0.01      0.01     0.00   0.00    0.00     1.50    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.00
loop1            1.21    511.29     0.00   0.00    3.63   422.18    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.15
loop2            0.13      2.72     0.00   0.00    0.04    21.75    0.02      0.03     0.00   0.00    2.36     1.71    0.00      0.00     0.00   0.00    0.00     0.00    0.01    4.00    0.00   0.01
sda              0.89    206.37     0.58  39.52    0.50   232.45    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.03
sdb              0.11      5.80     0.09  44.81    0.41    52.34    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.00
sdc            197.22    805.85     3.88   1.93    0.24     4.09  226.65    932.91     6.58   2.82  141.96     4.12    0.00      0.00     0.00   0.00    0.00     0.00    0.00    7.00   32.22   4.38
sdd            218.06   2799.15     7.31   3.25    0.26    12.84  191.07   6571.99     7.85   3.94    0.55    34.40   11.32 1358593.23     0.77   6.40    0.08 120008.03    2.78    5.26    0.18   4.87
sde              0.48     38.11     0.16  25.46    0.90    79.87    0.09      0.09     0.00   2.74    3.21     0.97    0.01      2.14     0.00   0.00    0.33   273.33    0.01    2.82    0.00   0.01


avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.06    0.00    0.06    0.06    0.00   99.81

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sdd              0.00      0.00     0.00   0.00    0.00     0.00    2.00     52.00    11.00  84.62    2.00    26.00    0.00      0.00     0.00   0.00    0.00     0.00    2.00    2.00    0.01   0.40
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة، مع ١٦ لوب معالج؛ grep بيطلّع أجزاء من التقرير)
$ for i in $(seq "$(nproc)"); do sh -c 'while :; do :; done' & done
$ ./diagnose.sh | grep -A3 "الحكم\|أكبر ٣ CPU"
الحكم: المعالج

== الرام
               total        used        free      shared  buff/cache   available
--
== أكبر ٣ CPU
    PID %CPU COMMAND
     87 99.8 sh
     88 99.8 sh
$ kill $(jobs -p); wait 2>/dev/null
~~~

**كل حتة:** [[/proc/loadavg]] أول ٣ أرقام = متوسط ١ و ٥ و ١٥ دقيقة، و [[read]] بياخدهم من غير أوامر زيادة. المقارنة بالأنوية بـ awk لأن الـ load فيه كسور و bash مبيقارنش كسور. حكم vmstat نفس منطق why-slow. [[comm]] اسم البرنامج بس (أقصر من [[cmd]]). و iostat جوه [[command -v]] فالتقرير بيكمّل من غير sysstat. (الـ load في التشغيلة التانية لسه 0.71 لأنه متوسط دقيقة واللوبات كانت لسه بادئة.)

**الغلطة الشائعة:** تحكم بالـ load لوحده: load 8 على جهاز ١٦ نواة عادي، وعلى جهاز نواتين كارثة. دايمًا قارنه بـ [[nproc]].` },
        { lvl: 'كبير', t: R`صانع فلاشة آمن`, what: R`[[flash.sh ISO DEVICE]] بـ [[set -euo pipefail]]: بيرفض أي جهاز مش [[RM=1]] أو مش [[TRAN=usb]] (من [[lsblk -dno]])، أو عليه partition متركّبة، أو هو الديسك اللي عليه [[/]]. بيتحقق من [[sha256sum]] الـ ISO قدام ملف [[SHA256SUMS]]، وبيعرض الجهاز وحجمه ويطلب إنك تكتب اسمه بالظبط عشان يكمّل، وبعدين [[dd ... conv=fsync status=progress]]، وبعدين [[cmp]] للتأكد، ولوج بكل خطوة. ووضع [[--image FILE]] للتجربة على ملف بدل جهاز. من دروس «fdisk و mkfs و dd» و «df / du».`, done: R`[[flash.sh x.iso /dev/sda]] (الديسك الأساسي) بيرفض برسالة ويخرج بغير صفر من غير ما يكتب ولا بايت. ISO الـ hash بتاعه غلط بيترفض. وفي [[--image usb.img]] الكتابة بتعدّي، و [[cmp]] بيقول متطابق، والسكربت بيخرج 0. ولو كتبت اسم الجهاز غلط في التأكيد بيلغي.`, ext: R`زوّد تحميل الـ ISO و [[SHA256SUMS]] بـ [[curl]] لوحده، أو وضع «فرمتة exFAT» للفلاشة بعد ما تخلص منها، أو [[--verify-only]] يقارن فلاشة مكتوبة قبل كده بالـ ISO.`, sol: R`**هتشوف إيه:** في وضع [[--image]]: «الـ ISO سليم»، وسؤال التأكيد، وتقدّم dd، و «خلص ومتطابق» وكود 0. تأكيد غلط أو ISO الـ hash بتاعه غلط أو جهاز مش block device = «رفض:» وكود 1 من غير كتابة. وكل خطوة في [[flash.log]].

~~~bash flash.sh
#!/usr/bin/env bash
# flash.sh ISO DEVICE        يكتب ISO على فلاشة بعد فحوصات كتير
# flash.sh ISO --image FILE  نفس الخطوات على ملف (للتجربة)
set -euo pipefail
log="$__{LOG:-flash.log}"
say() { echo "$(date '+%F %T') $*" | tee -a "$log"; }
die() { say "رفض: $*"; exit 1; }

iso="$__{1:?usage: flash.sh ISO DEVICE | flash.sh ISO --image FILE}"
[[ -f "$iso" ]] || die "مفيش ملف: $iso"
if [[ "$__{2:-}" == --image ]]; then
  target="$__{3:?usage: flash.sh ISO --image FILE}"; mode=image
  [[ -f "$target" ]] || die "ملف الصورة مش موجود: $target (اعمله بـ truncate -s)"
else
  target="$__{2:?usage: flash.sh ISO DEVICE}"; mode=device
  [[ -b "$target" ]] || die "$target مش block device"
  read -r rm tran < <(lsblk -dno RM,TRAN "$target")
  [[ "$rm" == 1 ]]     || die "$target مش removable (RM=$rm)"
  [[ "$tran" == usb ]] || die "$target مش usb (TRAN=$__{tran:-فاضي})"
  root=$(lsblk -no PKNAME "$(findmnt -no SOURCE /)" 2>/dev/null || true)
  [[ "/dev/$root" != "$target" ]] || die "$target هو الديسك اللي عليه النظام"
  if lsblk -no MOUNTPOINTS "$target" | grep -q .; then die "فيه partition متركّبة على $target"; fi
fi

sums="$(dirname "$iso")/SHA256SUMS"
[[ -f "$sums" ]] || die "مفيش $sums جنب الـ ISO"
( cd "$(dirname "$iso")" && grep -F " $(basename "$iso")" SHA256SUMS | sha256sum -c --quiet ) \
  || die "الـ sha256 بتاع $(basename "$iso") مش مطابق"
say "الـ ISO سليم (sha256 مطابق)"

size=$(stat -c %s "$iso")
if [[ $mode == image ]]; then tsize=$(stat -c %s "$target"); else tsize=$(lsblk -bdno SIZE "$target"); fi
(( tsize >= size )) || die "الهدف أصغر من الـ ISO ($tsize < $size)"
echo "هيتمسح كل اللي على: $target ($(numfmt --to=iec "$tsize"))"
read -r -p "اكتب اسمه بالظبط عشان تكمّل: " ans
[[ "$ans" == "$target" ]] || die "التأكيد مش مطابق، اتلغى"

say "بكتب $iso على $target"
dd if="$iso" of="$target" bs=4M conv=notrunc,fsync status=progress
cmp -n "$size" "$iso" "$target" || die "اللي اتكتب مش مطابق للـ ISO!"
say "خلص ومتطابق: $target"
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة، على ملفات مش فلاشة)
$ head -c 20M /dev/urandom > distro.iso; sha256sum distro.iso > SHA256SUMS; truncate -s 64M usb.img
$ echo usb.img | ./flash.sh distro.iso --image usb.img
2026-12-24 08:28:30 الـ ISO سليم (sha256 مطابق)
هيتمسح كل اللي على: usb.img (64M)
2026-12-24 08:28:30 بكتب distro.iso على usb.img
5+0 records in
5+0 records out
20971520 bytes (21 MB, 20 MiB) copied, 0.0475766 s, 441 MB/s
2026-12-24 08:28:30 خلص ومتطابق: usb.img
$ echo nope | ./flash.sh distro.iso --image usb.img; echo "rc=$?"
2026-12-24 08:28:30 الـ ISO سليم (sha256 مطابق)
هيتمسح كل اللي على: usb.img (64M)
2026-12-24 08:28:30 رفض: التأكيد مش مطابق، اتلغى
rc=1
$ ./flash.sh distro.iso /tmp; echo "rc=$?"
2026-12-24 08:28:30 رفض: /tmp مش block device
rc=1
$ printf "Q" | dd of=distro.iso bs=1 seek=100 conv=notrunc status=none
$ echo usb.img | ./flash.sh distro.iso --image usb.img; echo "rc=$?"
distro.iso: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
2026-12-24 08:28:30 رفض: الـ sha256 بتاع distro.iso مش مطابق
rc=1
~~~

**كل حتة:**
- وضع الجهاز: [[-b]] = block device، و [[lsblk -dno RM,TRAN]] لازم 1 و usb، و [[findmnt -no SOURCE /]] + [[PKNAME]] = الديسك اللي عليه [[/]]، و [[MOUNTPOINTS]] مش فاضي = فيه حاجة متركّبة.
- [[grep -F " NAME" SHA256SUMS | sha256sum -c]] بيفحص سطر الـ ISO بس من ملف فيه هاشات كتير (زي ملفات التوزيعات).
- الهدف لازم أكبر من الـ ISO، والتأكيد بكتابة الاسم كامل (مش y)، لأن y بتتكتب من غير تفكير.
- [[dd ... conv=notrunc,fsync]] و [[cmp -n]] زي التمرين.
- [[die]] بتكتب في اللوج وتخرج 1، فكل رفض متسجّل.

**اللي ماتجرّبش على جهاز حقيقي:** وضع الجهاز (الرفض بـ [[مش removable]] على ديسك النظام) مكتوب من المنطق والدوكيومنتيشن، لأن التجربة عليه معناها تشغيل سكربت كتابة على ديسك حقيقي. ديسكات الـ lab كلها [[RM 0]] في [[lsblk]] (تمرين fdisk #0)، فأول فحص بيرفضهم.

**الغلطة الشائعة:** تعتمد على [[RM=1]] لوحده: فيه ديسكات خارجية SSD بتظهر [[RM 0]] وفلاشات قديمة بتظهر غلط. الفحوصات كلها مع بعض + التأكيد بالاسم.` },
        { lvl: 'فكرة', t: R`سجل أداء جهازك`, what: R`سكربت بيشتغل في الخلفية ويكتب كل دقيقة سطر CSV فيه الـ load والرام المتاحة واستخدام الديسك وحرارة المعالج ([[sensors]] لو موجود)، وبيطلّع ملخص يومي: أعلى قيمة وإمتى.`, done: R`بعد يوم تقدر تقول الجهاز كان أتقل إمتى وليه (معالج ولا رام)، من الملف بس.`, ext: R`ارسمه بـ [[gnuplot]] أو حوّله لصفحة HTML، أو خلّيه يحفظ أكبر ٣ عمليات لما الـ load يعدّي حد معين عشان تعرف مين السبب.`, sol: R`**هتشوف إيه:** [[run]] بيكتب سطر CSV كل EVERY ثانية، و [[summary]] بيطبع أعلى load وأقل رام متاحة والحرارة (أو «مفيش sensors») ووقت كل واحدة.

~~~bash perf-log.sh
#!/usr/bin/env bash
# perf-log.sh run|summary [CSV]
#   run: سطر كل دقيقة (EVERY ثانية): الوقت، load، الرام المتاحة MB، الديسك %، الحرارة
#   summary: لكل عمود أعلى (أو أقل) قيمة وإمتى
csv="$__{2:-$HOME/perf.csv}"
every="$__{EVERY:-60}"
sample() {
  local load avail disk temp
  read -r load _ < /proc/loadavg
  avail=$(awk '/^MemAvailable:/ {print int($2/1024)}' /proc/meminfo)
  disk=$(df --output=pcent / | tail -1 | tr -dc '0-9')
  temp=$(sensors 2>/dev/null | awk '/^(Package id 0|Tctl|temp1):/ {gsub(/[^0-9.]/, "", $NF); print $NF; exit}')
  echo "$(date '+%F %T'),$load,$avail,$disk,$__{temp:-}"
}
case "$__{1:-}" in
  run)
    [[ -s "$csv" ]] || echo "time,load,avail_mb,disk_pct,temp_c" > "$csv"
    while :; do sample >> "$csv"; sleep "$every"; done ;;
  summary)
    awk -F, 'NR == 1 { next }
      $2 > ml || ml == "" { ml = $2; tl = $1 }
      $3 < ma || ma == "" { ma = $3; ta = $1 }
      $5 != "" && ($5 > mt || mt == "") { mt = $5; tt = $1 }
      END {
        print "أعلى load:      " ml "  (" tl ")"
        print "أقل رام متاحة:  " ma " MB  (" ta ")"
        print "أعلى حرارة:     " (mt == "" ? "مفيش sensors" : mt "°C  (" tt ")")
      }' "$csv" ;;
  *) echo "usage: perf-log.sh run|summary [CSV]" >&2; exit 1 ;;
esac
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة: EVERY=1 لمدة ٧ ثواني، ولوب معالج في النص)
$ EVERY=1 timeout 7 ./perf-log.sh run perf.csv & sleep 3; sh -c "while :; do :; done" & sleep 3; kill $!; wait
$ cat perf.csv
time,load,avail_mb,disk_pct,temp_c
2026-12-24 08:28:30,1.90,14511,2,
2026-12-24 08:28:31,1.74,14510,2,
2026-12-24 08:28:32,1.74,14511,2,
2026-12-24 08:28:33,1.74,14511,2,
2026-12-24 08:28:34,1.74,14511,2,
2026-12-24 08:28:35,1.74,14511,2,
2026-12-24 08:28:36,1.68,14511,2,
$ ./perf-log.sh summary perf.csv
أعلى load:      1.90  (2026-12-24 08:28:30)
أقل رام متاحة:  14510 MB  (2026-12-24 08:28:31)
أعلى حرارة:     مفيش sensors
~~~

**كل حتة:** كل القيم من ملفات الكرنل مباشرة ([[/proc/loadavg]] و [[/proc/meminfo]]) أو أوامر سريعة، عشان السطر ياخد أجزاء من الثانية. [[sensors]] اختياري: لو مش موجود العمود بيفضل فاضي. awk بيمسك أعلى قيمة ووقتها في نفس اللفة. الـ load بيتحدث كل ٥ ثواني في الكرنل ومتوسط دقيقة، فلوب ٣ ثواني ملحقش يرفعه (الأرقام فضلت 1.78)، وده سبب إن السجل الحقيقي يبقى كل دقيقة لساعات. للتشغيل الدائم: [[nohup ./perf-log.sh run &]] أو user service.

**الغلطة الشائعة:** تسجّل كل ثانية لأيام: ملف بمئات آلاف السطور ومعظمه متكرر. دقيقة كفاية، ولو عايز تفاصيل أكتر سجّل لما الـ load يعدّي حد بس.` },
      ],
      items: [
        {
          cmd: "lsusb و lspci و lshw",
          title: "جهازك فيه إيه ولينكس شايفه ولا لأ",
          desc: R`[[lsusb]] بيعرض كل حاجة متوصلة USB، و [[lspci]] الكروت اللي جوه الجهاز (الشاشة والواي فاي والصوت والـ SSD)، و [[lshw]] ملخص كل الهاردوير. أول سؤال لما حاجة مش شغالة (واي فاي، أو طابعة USB، أو كارت شاشة): «لينكس شايفها أصلًا؟ وبيستخدم أنهي driver؟».

[[lsusb]] سطر لكل جهاز: [[Bus 001 Device 004: ID 046d:c52b Logitech, Inc. Unifying Receiver]]. والـ [[ID]] رقمين: الشركة (vendor) والمنتج (product)، ودول اللي تدوّر بيهم لو الاسم مش ظاهر. و [[-t]] شجرة مين متوصل في مين (والسرعة: 480M يعني USB 2، و 5000M أو أكتر USB 3)، و [[-v]] كل التفاصيل. افصل الجهاز ووصّله وقارن: لو السطر ظهر، لينكس شايفه والمشكلة في driver أو إعداد؛ لو مظهرش، المشكلة في الكابل أو المنفذ أو الجهاز. و [[sudo dmesg -w]] بيوريك رسايل الـ kernel لايف وانت بتوصّل.

[[lspci]] سطر لكل كارت: [[00:14.3 Network controller: Intel Corporation Wi-Fi 6 AX201]]. و [[-k]] (kernel) بيزوّد تحت كل كارت [[Kernel driver in use:]] (الـ driver الشغال فعلًا) و [[Kernel modules:]] (اللي ينفع). لو كارت الواي فاي أو الشاشة مفيش تحته [[driver in use]]، ده سبب المشكلة. و [[-nn]] بيطبع الأرقام بين أقواس زي [[[8086:a0f0]]] عشان تدوّر بيها.

[[sudo lshw -short]] جدول: [[H/W path]] و [[Device]] و [[Class]] (memory و processor و display و network و disk) و [[Description]]. و [[-C network]] (class) نوع واحد، و sudo لازم عشان التفاصيل تبقى كاملة. و [[inxi -Fxz]] ملخص أجمل: [[-F]] (full) كل الأقسام، و [[-x]] تفاصيل زيادة، و [[-z]] يخبي الـ MAC والـ IP والأرقام التسلسلية (مهم قبل ما تلزق الناتج في فوروم أو issue)، و [[-c0]] من غير ألوان.

الحرارة: [[sudo apt install lm-sensors]]، وبعدين [[sudo sensors-detect]] مرة واحدة (بيسأل أسئلة، و Enter على الإجابة الافتراضية آمن)، وبعدها [[sensors]] بيطبع حرارة المعالج ([[Tctl]] في AMD و [[Package id 0]] في Intel) والـ SSD ([[nvme]]) والمراوح. و [[watch -n 2 sensors]] (درس watch) وانت بتشغّل حاجة تقيلة. والديسكات: [[lsblk]] (شوف درس «lsblk / mount» في تاب «VPS»).

وجوه VM أو container أو WSL هتشوف الهاردوير «الافتراضي» مش جهازك. جربت الأوامر دي جوه container على Docker Desktop (WSL2): [[lsusb]] مطلعش ولا سطر، و [[lspci]] طلّع كروت Virtio و [[Microsoft Corporation Basic Render Driver]]، و [[sensors]] قال [[No sensors found!]]. بس [[lshw]] طلّع المعالج الحقيقي، لأنه بيقرا [[/proc/cpuinfo]].`,
          example: R`sudo apt install usbutils pciutils lshw inxi lm-sensors
lsusb
lsusb -t
lspci -k
lspci -nn | grep -i -E 'vga|network|audio'
sudo lshw -short
sudo lshw -C network -short
inxi -Fxz
sudo sensors-detect
sensors`,
          try: R`على جهازك الحقيقي (مش VM): اعمل [[lsusb]]، ووصّل فلاشة أو ماوس، واعمله تاني وشوف السطر الجديد. واعرف كارت الواي فاي بتاعك والـ driver بتاعه من [[lspci -k]]، وحرارة المعالج دلوقتي.`,
          ref: [
            { t: R`lsusb(8)`, url: "https://manpages.ubuntu.com/manpages/noble/man8/lsusb.8.html" },
            { t: R`lspci(8)`, url: "https://man7.org/linux/man-pages/man8/lspci.8.html" },
            { t: R`lshw(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/lshw.1.html" },
            { t: R`inxi(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/inxi.1.html" },
            { t: R`sensors(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/sensors.1.html" },
            { t: R`Get-PnpDevice`, url: "https://learn.microsoft.com/en-us/powershell/module/pnpdevice/get-pnpdevice" },
          ],
          pre: [
            { to: "bash/sudo", why: R`lshw و sensors-detect محتاجين sudo عشان يشوفوا كل حاجة` },
            { to: "bash/grep", why: R`بنفلتر ناتج lspci بـ grep -i -E` },
          ],
          practice: [
            { lvl: 'سريع', t: R`على جهازك الحقيقي: [[lspci -k]] ولاقي كارت الشبكة (Ethernet أو Network) والـ driver اللي ماسكه.`, done: R`تحت سطر الكارت فيه [[Kernel driver in use:]] واسم الـ driver. ولو السطر ده مش موجود تحت كارت معين، يبقى لينكس شايف الكارت بس مفيش driver شغّاله، ودي أول حاجة تدوّر عليها لما الواي فاي مش شغال.`, sol: R`~~~bash
lspci -k
lspci -k | grep -A3 -iE 'ethernet|network'
~~~

~~~text اتشغّل فعلًا: في container أوبونتو 24.04 بعد apt install pciutils (نفس تشغيلة الدرس فوق للأمر الأول)
$ lspci -k
lspci: Unable to load libkmod resources: error -2
00a1:00:00.0 System peripheral: Red Hat, Inc. Virtio file system (rev 01)
	Subsystem: Red Hat, Inc. Device 0040
	Kernel driver in use: virtio-pci
4f6e:00:00.0 3D controller: Microsoft Corporation Basic Render Driver
	Kernel driver in use: dxgkrnl
5582:00:00.0 SCSI storage controller: Red Hat, Inc. Virtio 1.0 console (rev 01)
	Subsystem: Red Hat, Inc. Device 0040
	Kernel driver in use: virtio-pci
70ee:00:00.0 3D controller: Microsoft Corporation Basic Render Driver
	Kernel driver in use: dxgkrnl
~~~

~~~text اتشغّل فعلًا: تشغيلة تانية في container زيه، الأمر التاني
$ lspci -k | grep -A3 -iE "ethernet|network"; echo "exit=$?"
lspci: Unable to load libkmod resources: error -2
exit=1
~~~

مفيش كارت شبكة PCI في الـ VM، فـ grep مطلعش حاجة وخرج بـ [[1]]: ده نفس شكل «لينكس مش شايف الكارت» على جهاز حقيقي.

~~~text شكل كارت واي فاي على لابتوب (من الدوكيومنتيشن)
02:00.0 Network controller: Intel Corporation Wi-Fi 6 AX201 (rev 20)
	Kernel driver in use: iwlwifi
	Kernel modules: iwlwifi
~~~

**ليه كده:** [[lspci]] بيقرا الكروت المتوصّلة على PCI من [[/sys/bus/pci]]، و [[-k]] بيزوّد تحت كل كارت الـ driver اللي ماسكه ([[Kernel driver in use]]) والـ modules اللي ممكن تمسكه ([[Kernel modules]]). [[grep -A3]] بيطبع السطر و ٣ بعده، فبتشوف الكارت والـ driver سوا. في الـ lab الكروت افتراضية بتاعة الـ VM ومفيش كارت شبكة PCI خالص (الشبكة هناك virtio مش PCI)، فـ grep على network مطلّعش حاجة؛ على جهازك الحقيقي هتلاقي سطر Ethernet أو Network.

**الغلطة الشائعة:** تشوف [[Kernel modules: iwlwifi]] وتفتكره شغال: السطر المهم [[Kernel driver in use]]. لو مش موجود، الـ module مش متحمّل (جرّب [[sudo modprobe iwlwifi]] و [[sudo dmesg | grep -i iwl]]).` },
            { lvl: 'تطبيق', t: R`اعمل ملف جرد للجهاز [[hw-report.txt]] فيه ٥ أقسام بعناوين: المعالج ([[lscpu | grep 'Model name']])، والرام ([[free -h]])، والديسكات ([[lsblk -d -o NAME,SIZE,MODEL]])، والشاشة ([[lspci | grep -i vga]])، والشبكة ([[sudo lshw -C network -short]]).`, done: R`الملف فيه ٥ عناوين وتحت كل واحد سطر معلومات على الأقل، ولو أمر مش متسطّب السكربت كتب «مش متسطّب» بدل ما يقع أو يسيب القسم فاضي. ده اللي هتبعته لما حد يسألك «جهازك مواصفاته إيه؟».`, sol: R`~~~bash hw-report.sh
#!/usr/bin/env bash
# hw-report.sh: جرد الجهاز في hw-report.txt
part() {                      # part "العنوان" أمر...
  echo "== $1"; shift
  if command -v "$1" >/dev/null 2>&1; then
    out=$("$@" 2>/dev/null)
    echo "$__{out:-(الأمر اشتغل بس مطلّعش حاجة)}"
  else
    echo "مش متسطّب ($1)"
  fi
  echo
}
{
  part "المعالج"  bash -c "lscpu | grep 'Model name'"
  part "الرام"    free -h
  part "الديسكات" lsblk -d -o NAME,SIZE,MODEL
  part "الشاشة"   lspci
  part "الشبكة"   lshw -C network -short
} > hw-report.txt
~~~

~~~text اتشغّل فعلًا: container أوبونتو 24.04 من غير pciutils و lshw
$ ./hw-report.sh; grep -c "^== " hw-report.txt; cat hw-report.txt
5
== المعالج
Model name:                              AMD Ryzen 9 5900HX with Radeon Graphics

== الرام
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.4Gi        11Gi       3.7Mi       2.6Gi        13Gi
Swap:          4.0Gi          0B       4.0Gi

== الديسكات
NAME    SIZE MODEL
loop0 745.3M
loop1 726.9M
sda   356.9M Virtual Disk
sdb   159.4M Virtual Disk
sdc       4G Virtual Disk
sdd       1T Virtual Disk
sde     141M Virtual Disk

== الشاشة
مش متسطّب (lspci)

== الشبكة
مش متسطّب (lshw)
~~~

~~~text اتشغّل فعلًا: تشغيلة تانية، container فيه pciutils و lshw (نفس السكربت)
$ ./hw-report.sh; grep -c "^== " hw-report.txt; cat hw-report.txt
5
== المعالج
Model name:                              AMD Ryzen 9 5900HX with Radeon Graphics

== الرام
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.4Gi        11Gi       3.7Mi       2.6Gi        13Gi
Swap:          4.0Gi          0B       4.0Gi

== الديسكات
NAME    SIZE MODEL
loop0 745.3M
loop1 726.9M
sda   356.9M Virtual Disk
sdb   159.4M Virtual Disk
sdc       4G Virtual Disk
sdd       1T Virtual Disk
sde     141M Virtual Disk

== الشاشة
00a1:00:00.0 System peripheral: Red Hat, Inc. Virtio file system (rev 01)
4f6e:00:00.0 3D controller: Microsoft Corporation Basic Render Driver
5582:00:00.0 SCSI storage controller: Red Hat, Inc. Virtio 1.0 console (rev 01)
70ee:00:00.0 3D controller: Microsoft Corporation Basic Render Driver

== الشبكة
H/W path  Device  Class      Description
========================================
~~~

قسم الشبكة طلع العناوين بس: lshw من غير sudo مبيشوفش كروت كتير (وطبع على الـ stderr سطرين: [[WARNING: you should run this program as super-user.]] و [[WARNING: output may be incomplete or inaccurate, you should run this program as super-user.]]، واتشالوا بـ [[2>/dev/null]]؛ اتجرّب لوحده بـ [[2>&1 >/dev/null]]). عشان كده الطلب بـ [[sudo lshw]].

**ليه كده:** [[part]] بتاخد العنوان وبعده الأمر، وبتتأكد بـ [[command -v]] إن البرنامج موجود قبل ما تشغّله. الأوامر اللي فيها pipe بتتبعت كـ [[bash -c "..."]]. كل الأقسام جوه [[{ } > file]] فالملف بيتفتح مرة واحدة. (في الطلب قسم الشبكة بـ [[sudo lshw]]؛ هنا من غير sudo لأن lshw مش متسطب أصلًا، وعلى جهازك [[sudo]] بيطلّع تفاصيل أكتر.)

**الغلطة الشائعة:** [[lspci | grep -i vga]] على طول في السكربت: لو lspci مش موجود، grep بيطبع ولا حاجة والقسم بيطلع فاضي من غير ما تعرف ليه.` },
            { lvl: 'تحدي', t: R`اعرف الجهاز اللي لسه موصّله: [[lsusb > before.txt]]، وصّل فلاشة أو ماوس، [[lsusb > after.txt]]، وبعدين [[diff before.txt after.txt]]. وبعدين [[lsusb -t]] تعرف الـ driver اللي مسكه.`, done: R`[[diff]] بيطلّع سطر واحد أوله [[>]] فيه [[ID xxxx:yyyy]] (رقم الشركة ورقم المنتج) واسم الجهاز، والرقم ده هو اللي هتدوّر بيه لو الجهاز محتاج driver. و [[lsusb -t]] بيوريك جنبه [[Driver=]] (مثلًا [[usb-storage]] للفلاشة).`, sol: R`~~~bash
lsusb > before.txt
# وصّل الفلاشة
lsusb > after.txt
diff before.txt after.txt
lsusb -t
~~~

~~~text شكل الناتج (من الدوكيومنتيشن: مفيش USB حقيقي في الـ lab)
3a4
> Bus 002 Device 004: ID 0781:5583 SanDisk Corp. Ultra Fit
/:  Bus 002.Port 001: Dev 001, Class=root_hub, Driver=xhci_hcd/10p, 10000M
    |__ Port 002: Dev 004, If 0, Class=Mass Storage, Driver=usb-storage, 5000M
~~~

**ليه كده:** [[diff]] بيطبع اللي اتغير بس: [[3a4]] = «بعد السطر ٣ في الأول اتضاف السطر ٤ من التاني»، و [[>]] = سطر موجود في التاني بس. [[ID 0781:5583]] = رقم الشركة:رقم المنتج، وده اللي بتدوّر بيه. [[lsusb -t]] شجرة: كل جهاز تحت الـ hub بتاعه، و [[Driver=usb-storage]] يعني لينكس مسكه كفلاشة.

**الغلطة الشائعة:** تقارن [[lsusb]] قبل وبعد وانت ناسي إن رقم [[Device]] بيتغير كل ما توصّل الجهاز تاني: دوّر بالـ ID مش بالرقم.` },
          ],
          mac: ["diff", R`مفيش الأوامر دي على الماك: [[system_profiler SPHardwareDataType]] ملخص الجهاز، و [[system_profiler SPDisplaysDataType]] الشاشة، و [[ioreg -p IOUSB]] أجهزة الـ USB. والحرارة مش متاحة من غير برامج إضافية.`],
          deep: {
            why: R`«الواي فاي مش ظاهر بعد ما سطّبت لينكس»، «الطابعة USB مش بتطبع»، «الجهاز سخن وبطيء». قبل ما تسطّب drivers عشوائي من شروحات، لازم تعرف الجهاز إيه بالظبط (الشركة والموديل والأرقام) ولينكس شايفه ولا لأ. والأرقام [[vendor:product]] هي اللي بتلاقي بيها الحل الصح.`,
            how: R`الأوامر دي بتقرا اللي الـ kernel اكتشفه: lsusb و lspci بيقروا من [[/sys/bus/usb]] و [[/sys/bus/pci]]، ويترجموا الأرقام لأسامي من قاعدة بيانات جاية معاهم ([[usb.ids]] و [[pci.ids]]). عشان كده جهاز جديد جدًا ممكن يظهر برقمه من غير اسم، بس لسه «لينكس شايفه».

والـ driver حاجة تانية: الـ kernel بيحاول يربط كل جهاز بـ module بيعرف يكلّمه. [[lspci -k]] بيوريك نجح ولا لأ. و [[sensors]] بيقرا حساسات الماذربورد والمعالج من [[/sys/class/hwmon]]، و [[sensors-detect]] بيدوّر على أنهي module محتاج يتحمّل عشان الحساسات تظهر.`,
            when: R`بعد تسطيب لينكس على جهاز جديد: [[lspci -k]] واتأكد كل حاجة ليها driver. جهاز USB مش شغال: [[lsusb]] قبل وبعد التوصيل و [[dmesg -w]]. بتكتب issue أو بتسأل في فوروم: [[inxi -Fxz]]. والجهاز سخن أو بيهدّي السرعة: [[sensors]].`,
            mistakes: R`تصدّق ناتج VM أو WSL وتفتكره جهازك. وتلزق [[inxi -F]] من غير [[-z]] فتنشر الـ MAC والسيريال. وتسطّب driver من شرح لموديل تاني من غير ما تقارن الأرقام [[vendor:product]]. وتنسى [[sudo]] مع lshw فتطلع بيانات ناقصة.`
          },
          teach: R`## ٣ أسئلة لأي جهاز مش شغال: متوصل؟ لينكس شايفه؟ وبيستخدم أنهي driver؟

[[lsusb]] = list USB، و [[lspci]] = list PCI (الكروت اللي جوه الجهاز)، و [[lshw]] = list hardware. المثال اتشغّل على أوبونتو 24.04 جوه Docker على لابتوب ويندوز (Docker شغال في VM بتاعة WSL2). يعني الناتج هنا **هاردوير افتراضي** مش اللابتوب نفسه، ودي أهم حاجة تتعلمها من الدرس: جوه VM أو container مش هتشوف جهازك.

---

## ١. [[sudo apt install usbutils pciutils lshw inxi lm-sensors]]

الأوامر مش متسطبة لوحدها دايمًا، والباكدج اسمه مختلف عن الأمر:

| الباكدج | فيه |
|---|---|
| [[usbutils]] | [[lsusb]] لأجهزة الـ USB |
| [[pciutils]] | [[lspci]] للكروت اللي جوه الجهاز |
| [[lshw]] | [[lshw]] بنفس الاسم، لكل الهاردوير |
| [[inxi]] | [[inxi]] بنفس الاسم، للملخص الكامل |
| [[lm-sensors]] | [[sensors]] و [[sensors-detect]] للحرارة والمراوح |

---

## ٢. [[lsusb]] و [[lsusb -t]]

جوه الـ container مفيش أي جهاز USB، فـ [[lsusb]] مطبعش ولا سطر وخرج بـ 1، و [[lsusb -t]] قال السبب:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في container أوبونتو 24.04 (Docker على WSL2، بعد apt install usbutils pciutils lshw inxi lm-sensors)
$ lsusb; echo "exit=$?"
exit=1
$ lsusb -t; echo "exit=$?"
/sys/bus/usb/devices: No such file or directory
exit=1
~~~

ده بيوريك هو بيقرا منين: الـ kernel بيكتب كل جهاز USB لقاه في [[/sys/bus/usb/devices]]، و lsusb بيقرا من هناك. على جهاز حقيقي كل سطر شكله كده (الشكل من الـ man page):

~~~text شكل السطر
Bus 001 Device 004: ID 046d:c52b Logitech, Inc. Unifying Receiver
~~~

| الحتة | معناها |
|---|---|
| [[Bus 001]] | أنهي USB controller |
| [[Device 004]] | رقم الجهاز عليه |
| [[046d]] | vendor ID: الشركة (046d = Logitech) |
| [[c52b]] | product ID: المنتج |

و [[-t]] (tree) بيرسم مين متوصل في مين، وجنب كل واحد سرعته: [[480M]] يعني USB 2، و [[5000M]] أو أكتر USB 3.

---

## ٣. [[lspci -k]]

[[-k]] (kernel) بيزوّد تحت كل كارت الـ driver:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ lspci -k
lspci: Unable to load libkmod resources: error -2
00a1:00:00.0 System peripheral: Red Hat, Inc. Virtio file system (rev 01)
	Subsystem: Red Hat, Inc. Device 0040
	Kernel driver in use: virtio-pci
4f6e:00:00.0 3D controller: Microsoft Corporation Basic Render Driver
	Kernel driver in use: dxgkrnl
5582:00:00.0 SCSI storage controller: Red Hat, Inc. Virtio 1.0 console (rev 01)
	Subsystem: Red Hat, Inc. Device 0040
	Kernel driver in use: virtio-pci
70ee:00:00.0 3D controller: Microsoft Corporation Basic Render Driver
	Kernel driver in use: dxgkrnl
~~~

| الحتة | معناها |
|---|---|
| [[5582:00:00.0]] | عنوان الكارت على الـ PCI bus |
| [[SCSI storage controller]] | نوع الكارت: هنا كنترولر بيتحكم في الديسكات |
| [[Red Hat, Inc. Virtio 1.0 console]] | الشركة والموديل (Virtio = هاردوير افتراضي بتاع الـ VM) |
| [[Kernel driver in use: virtio-pci]] | الـ driver اللي ماسكه دلوقتي. **لو السطر ده مش موجود، الكارت ملوش driver** |

وأول سطر [[lspci: Unable to load libkmod resources: error -2]] تحذير مش خطأ: الـ container مفيهوش ملفات الـ modules بتاعة الـ kernel (اتأكدنا: [[ls /lib/modules]] قال [[No such file or directory]])، فـ lspci مقدرش يقرا أسامي الـ modules، بس سطر [[Kernel driver in use]] جاي من [[/sys]] فطلع عادي. على جهاز حقيقي التحذير ده مش هيظهر.

و [[Basic Render Driver]] بتاع مايكروسوفت هو كارت الشاشة اللي WSL بيعدّيه للـ VM. على لابتوب حقيقي هتلاقي [[VGA compatible controller]] و [[Network controller]] بأسامي Intel أو AMD أو NVIDIA أو Realtek.

---

## ٤. [[lspci -nn | grep -i -E 'vga|network|audio']]

[[-nn]] بيطبع الأسامي **والأرقام**:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ lspci -nn | grep -i -E 'vga|network|audio'; echo "exit=$?"
exit=1
$ lspci -nn | grep -i -E 'vga|network|audio|3d'
4f6e:00:00.0 3D controller [0302]: Microsoft Corporation Basic Render Driver [1414:008e]
70ee:00:00.0 3D controller [0302]: Microsoft Corporation Basic Render Driver [1414:008e]
~~~

[[[0302]]] رقم النوع، و [[[1414:008e]]] الشركة:المنتج. ده اللي تدوّر بيه على النت.

و [[grep]]: [[-i]] من غير فرق كابيتال وسمول، و [[-E]] عشان [[|]] تبقى «أو». الكارت هنا [[3D controller]] مش VGA، فأول grep مطلعش حاجة وخرج بـ [[1]]، ولما زودنا [[3d]] للبحث طلع الكارتين (فوق في نفس التشغيلة).

---

## ٥. [[sudo lshw -short]] و [[-C network]]

[[-short]] جدول، سطر لكل حاجة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ sudo lshw -short
H/W path  Device  Class      Description
========================================
                  system     Computer
/0                bus        Motherboard
/0/0              memory     15GiB System memory
/0/1              processor  AMD Ryzen 9 5900HX with Radeon Graphics
/0/2              generic    Virtio file system
/0/2/0            generic    Virtual I/O device
/0/3              display    Basic Render Driver
/0/4              storage    Virtio 1.0 console
/0/4/0            generic    Virtual I/O device
/0/5              display    Basic Render Driver
/0/6              system     PnP device PNP0b00
$ sudo lshw -C network; echo "exit=$?"
exit=0
~~~

| العمود | معناه |
|---|---|
| [[H/W path]] | مكانه في شجرة الهاردوير |
| [[Device]] | اسمه في [[/dev]] لو ليه (زي [[/dev/sda]]) |
| [[Class]] | النوع: memory و processor و display و network و disk |
| [[Description]] | وصف بالكلام للحاجة دي، زي System Memory أو Ethernet interface |

[[15GiB]] دي الرام اللي WSL مدّيها للـ VM مش رام اللابتوب. بس [[processor]] هو المعالج الحقيقي، لأن الـ VM بتشوفه زي ما هو.

و [[-C network]] (class) نوع واحد بس. هنا مطبعش ولا سطر وخرج بـ [[0]]: lshw ملقاش كارت شبكة في الـ VM دي ([[eth0]] اللي في الـ container كارت افتراضي مش PCI). يعني «مفيش ناتج» هنا مش خطأ. و sudo لازمة على جهاز حقيقي عشان التفاصيل تبقى كاملة.

---

## ٦. [[inxi -Fxz]]

[[-F]] (full) كل الأقسام، و [[-x]] تفاصيل زيادة، و [[-z]] خبّي الـ MAC والـ IP. الناتج كله (مع [[-c0]] من غير ألوان):

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ inxi -Fxz -c0
System:
  Kernel: 6.18.33.2-microsoft-standard-WSL2 arch: x86_64 bits: 64 compiler: gcc v: 13.2.0
  Console: N/A Distro: Ubuntu 24.04.5 LTS (Noble Numbat)
Machine:
  Message: No machine data: try newer kernel. Is dmidecode installed? Try -M --dmidecode.
CPU:
  Info: 8-core model: AMD Ryzen 9 5900HX with Radeon Graphics bits: 64 type: MT MCP arch: Zen 3
    rev: 0 cache: L1: 512 KiB L2: 4 MiB L3: 16 MiB
  Speed (MHz): avg: 3294 min/max: N/A cores: 1: 3294 2: 3294 3: 3294 4: 3294 5: 3294 6: 3294
    7: 3294 8: 3294 9: 3294 10: 3294 11: 3294 12: 3294 13: 3294 14: 3294 15: 3294 16: 3294
    bogomips: 105403
  Flags: avx avx2 ht lm nx pae sse sse2 sse3 sse4_1 sse4_2 sse4a ssse3 svm
Graphics:
  Device-1: Microsoft Basic Render Driver driver: dxgkrnl v: 2.0.3 bus-ID: 4f6e:00:00.0
  Device-2: Microsoft Basic Render Driver driver: dxgkrnl v: 2.0.3 bus-ID: 70ee:00:00.0
  Display: server: No display server data found. Headless machine? tty: 80x40
  API: EGL v: 1.5 drivers: swrast platforms: active: surfaceless,device inactive: gbm,wayland,x11
  API: OpenGL v: 4.5 vendor: mesa v: 25.2.8-0ubuntu0.24.04.5 note: console (EGL sourced)
    renderer: llvmpipe (LLVM 20.1.2 256 bits)
Audio:
  Message: No device data found.
Network:
  Message: No PCI device data found.
  IF-ID-1: eth0 state: up speed: 10000 Mbps duplex: full mac: <filter>
Drives:
  Local Storage: total: 1 TiB used: 14.23 GiB (1.4%)
  ID-1: /dev/sda model: Virtual Disk size: 356.9 MiB
  ID-2: /dev/sdb model: Virtual Disk size: 159.4 MiB
  ID-3: /dev/sdc model: Virtual Disk size: 4 GiB
  ID-4: /dev/sdd model: Virtual Disk size: 1024 GiB
  ID-5: /dev/sde model: Virtual Disk size: 141 MiB
Partition:
  Message: No partition data found.
Swap:
  ID-1: swap-1 type: partition size: 4 GiB used: 0 KiB (0.0%) dev: /dev/sdc
Sensors:
  Src: lm-sensors+/sys Message: No sensor data found using /sys/class/hwmon or lm-sensors.
Info:
  Memory: total: 16 GiB note: est. available: 15.33 GiB used: 1.42 GiB (9.3%)
  Processes: 5 Uptime: 12h 7m Init: N/A
  Packages: 504 Compilers: N/A Client: shell wrapper v: 5.2.21-release inxi: 3.3.34
~~~

[[mac: <filter>]] ده شغل [[-z]]: الـ MAC اتخبى، فتقدر تلزق الناتج في فوروم. و [[type: MT]] يعني multi-threaded (كل core بـ 2 threads).

---

## ٧. [[sudo sensors-detect]] و [[sensors]]

[[sensors-detect]] بيدوّر على شرايح الحساسات ويسألك أسئلة (Enter على كل واحدة آمن)، فمشغّلناهوش هنا (الكلام عنه من الـ docs). و [[sensors]] جوه الـ container:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ sensors; echo "exit=$?"
No sensors found!
Make sure you loaded all the kernel drivers you need.
Try sensors-detect to find out which these are.
exit=1
~~~

طبيعي: الـ VM مفيهاش حساسات. على لابتوب حقيقي هتلاقي سطر زي [[Tctl: +52.0°C]] (AMD) أو [[Package id 0: +48.0°C]] (Intel).

---

| السؤال | الأمر |
|---|---|
| الجهاز الـ USB متوصل؟ | [[lsusb]] قبل وبعد ما توصّله |
| الكارت ليه driver؟ | [[lspci -k]] وبص على [[Kernel driver in use]] |
| أرقامه عشان أدوّر؟ | [[lspci -nn]] |
| ملخص الجهاز كله؟ | [[sudo lshw -short]] أو [[inxi -Fxz]] |
| الحرارة؟ | [[sensors]] |

> على الماك مفيش الأوامر دي: [[system_profiler SPHardwareDataType]] و [[ioreg -p IOUSB]] (من الـ docs). وعلى ويندوز: Device Manager، أو [[Get-PnpDevice -PresentOnly -Class Net]] في PowerShell (جربناها على ويندوز 11 وطلّعت [[Realtek PCIe GbE Family Controller]] بحالة [[OK]]).

## الخلاصة

[[lsusb]] و [[lspci -k]] يقولولك لينكس شايف الجهاز ولا لأ وبيستخدم أنهي driver. ومتصدقش الناتج جوه VM أو WSL أو container: ده هاردوير افتراضي.`,
          lines: [
            R`سطّب الأدوات (الأسامي: usbutils فيها lsusb، و pciutils فيها lspci).`,
            R`بيطبع سطر لكل جهاز USB متوصل (ماوس، كيبورد، فلاشة، كاميرا) وفيه رقم الـ bus والـ ID والشركة والموديل. أول حاجة تعملها لما جهاز توصّله ومش بيشتغل: لو مش ظاهر هنا يبقى المشكلة في التوصيل نفسه مش في الـ driver.`,
            R`[[-t]] = tree: نفس الأجهزة بس كشجرة بتوريك كل جهاز متوصل في أنهي port وبأنهي سرعة (زي [[480M]] لـ USB 2 و [[5000M]] لـ USB 3). مفيد لو فلاشة سريعة شغالة ببطء.`,
            R`كروت PCI، وتحت كل واحد الـ driver الشغال ([[-k]]).`,
            R`كارت الشاشة والشبكة والصوت بأرقامهم ([[-nn]]).`,
            R`[[-short]] بيطبع جدول مختصر بكل الهاردوير اللي lshw لقاه: المعالج والرام والديسكات وكروت الشبكة، سطر لكل حاجة. sudo لازم، لأن من غيره lshw مش هيقدر يقرا تفاصيل كتير ويحذرك إن الناتج ناقص.`,
            R`كروت الشبكة بس ([[-C]] class).`,
            R`ملخص كامل ([[-F]]) بتفاصيل ([[-x]]) ومن غير بيانات شخصية ([[-z]]).`,
            R`[[sensors-detect]] بيدوّر على شرايح الحساسات في الجهاز وبيسألك أسئلة (Enter = الإجابة الافتراضية). بتعمله مرة واحدة بعد التسطيب عشان [[sensors]] يعرف يقرا منها.`,
            R`[[sensors]] بيطبع حرارة المعالج والديسكات وسرعة المراوح من الحساسات اللي اتلقت. على VM أو WSL غالبًا هيقولك إنه ملقاش حساسات، لأن الجهاز الافتراضي مالوش حساسات حقيقية.`
          ],
          sol: R`ده ناتج حقيقي من container أوبونتو 24.04 بـ [[--privileged]] على Docker Desktop (VM بتاعة WSL2)، فالهاردوير افتراضي:
[[lsusb]]: مفيش أي سطر.
[[lspci -k]]: [[5582:00:00.0 SCSI storage controller: Red Hat, Inc. Virtio 1.0 console (rev 01)]] وتحته [[Kernel driver in use: virtio-pci]]، و [[7ce6:00:00.0 3D controller: Microsoft Corporation Basic Render Driver]] وتحته [[Kernel driver in use: dxgkrnl]].
[[sudo lshw -short]]:
[[/0/0                  memory     15GiB System memory]]
[[/0/1                  processor  AMD Ryzen 9 5900HX with Radeon Graphics]]
[[/0/7/0.0.3  /dev/sdd  volume     1TiB Virtual Disk]]
[[inxi -Fxz]]: [[Kernel 6.6.87.2-microsoft-standard-WSL2]] و [[Info 8-core model AMD Ryzen 9 5900HX]] و [[Message No machine data: try newer kernel. Is dmidecode installed?]]، ومن غير [[-c0]] الناتج كان فيه أكواد ألوان لأنه مش رايح لترمنال.
[[sensors]]: [[No sensors found!]] و [[Try sensors-detect to find out which these are.]]

على لابتوب حقيقي، [[lsusb]] بيطلّع سطور زي [[Bus 003 Device 002: ID 0bda:5634 Realtek Semiconductor Corp. Integrated_Webcam_HD]] (الكاميرا الداخلية غالبًا USB)، و [[sensors]] بيطلّع [[Tctl: +52.0°C]] أو [[Package id 0: +48.0°C]].`
        },
        {
          cmd: "nice و renice و ionice",
          title: "شغلانة تقيلة من غير ما الجهاز يهنّج",
          desc: R`[[nice]] بيشغّل أمر بأولوية أقل على المعالج، و [[renice]] بيغيّر أولوية عملية شغالة، و [[ionice]] نفس الفكرة للديسك. فتعمل ضغط أو build أو باك أب كبير، والجهاز أو السيرفر يفضل بيرد على الناس كويس.

الـ niceness من [[-20]] (أعلى أولوية) لـ [[19]] (أقل)، والافتراضي 0. والاسم جاي من إن العملية «لطيفة» مع غيرها: كل ما الرقم يكبر بتسيب المعالج للباقي. [[nice -n 19 tar ...]] يشغّل الأمر بـ 19، و [[nice]] لوحده بيطبع الـ niceness الحالي. وفي [[top]] (درس «top / htop») عمود [[NI]] هو الرقم ده، و [[PR]] = 20 + NI.

الأثر بيبان لما المعالج مشغول: جربت عمليتين بياكلوا CPU على نفس الـ core، واحدة 0 وواحدة 19: الأولى خدت حوالي 98% والتانية 1.3%. ولو المعالج فاضي، الـ 19 بتاخد كل اللي محتاجاه، يعني nice مبيبطّأش الشغلانة غير لما فيه زحمة.

[[renice +10 -p PID]] (أو [[renice -n 10 -p PID]]) يغيّر عملية شغالة، والـ PID تجيبه من [[ps]] أو [[pgrep]]، و [[-u ali]] كل عمليات يوزر. وقاعدة مهمة: اليوزر العادي يقدر «ينزّل» أولوية عملياته بس (يكبّر الرقم)، ومينفعش يرجّعها ولا يدّي رقم سالب: [[renice: failed to set priority for 1044 (process ID): Permission denied]]. root بس يقدر يرفع.

[[ionice]]: الديسك ليه طابور لوحده، و nice مش بيأثر عليه كتير. [[ionice -c3]] (class 3 = idle): العملية تقرا وتكتب على الديسك بس لما محدش تاني محتاجه. و [[-c2 -n7]] (best-effort، والأولوية من 0 لـ 7، و 7 الأقل) الوسط. و [[ionice -p PID]] يعرض الحالة. والاتنين مع بعض: [[ionice -c3 nice -n 19 أمر]]. والـ classes دي بتتطبّق كاملة مع scheduler اسمه BFQ، وجزئيًا مع [[mq-deadline]]، ومع [[none]] (الافتراضي على أغلب الـ NVMe) أثرها قليل. و [[cat /sys/block/sda/queue/scheduler]] بيقولك المستخدم بين أقواس.`,
          example: R`nice -n 19 tar -czf backup.tar.gz ~/projects
nice
ps -o pid,ni,cmd -p 1234
sudo renice +10 -p 1234
renice -n 15 -u $USER
ionice -c3 -p 1234
ionice -c3 nice -n 19 rsync -a ~/projects /mnt/backup/
cat /sys/block/sda/queue/scheduler`,
          try: R`شغّل في ترمنال [[sh -c 'while :; do :; done' &]] مرتين، واحدة عادي وواحدة بـ [[nice -n 19]]، وقيّدهم على core واحد بـ [[taskset -c 0]] قدام كل واحد. افتح [[top]] وقارن عمودي NI و %CPU. وبعدين [[renice]] العادية لـ 19 وشوف اتغيّر إيه، وفي الآخر [[kill %1 %2]].`,
          ref: [
            { t: R`nice(1)`, url: "https://man7.org/linux/man-pages/man1/nice.1.html" },
            { t: R`renice(1)`, url: "https://man7.org/linux/man-pages/man1/renice.1.html" },
            { t: R`ionice(1)`, url: "https://man7.org/linux/man-pages/man1/ionice.1.html" },
            { t: R`sched(7): nice value`, url: "https://man7.org/linux/man-pages/man7/sched.7.html" },
          ],
          pre: [
            { to: "bash/ps", why: R`بنشوف قيمة NI لكل عملية بـ ps` },
            { to: "bash/& و jobs و fg", why: R`بنشغّل الشغل التقيل في الخلفية` },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[nice -n 10 sleep 600 &]]، وبعدين [[ps -o pid,ni,cmd -p $!]].`, done: R`عمود [[NI]] فيه 10، والعملية العادية اللي من غير nice (جرّب [[ps -o ni= -p $$]] على الشل نفسه) فيها 0.`, sol: R`~~~bash
nice -n 10 sleep 600 &
ps -o pid,ni,cmd -p $!
ps -o ni= -p $$
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في container أوبونتو 24.04، كيوزر عادي
ali@lab:~$ nice -n 10 sleep 600 &
ali@lab:~$ ps -o pid,ni,cmd -p $!
    PID  NI CMD
     16  10 sleep 600
ali@lab:~$ ps -o ni= -p $$
  0
~~~

**ليه كده:** [[nice -n 10]] بيشغّل الأمر بـ niceness 10 (من -20 أعلى أولوية لـ 19 أقلها). [[NI]] في [[ps]] هو الرقم ده. الشيل نفسه ([[$$]]) بـ 0 لأنه اتشغّل عادي، وأي حاجة تشغّلها منه بتورث رقمه.

**الغلطة الشائعة:** [[nice -10 cmd]]: معناها [[-n 10]] مش سالب ١٠ (الشرطة هنا علامة خيار). عشان سالب: [[sudo nice -n -10 cmd]].` },
            { lvl: 'تطبيق', t: R`كيوزر عادي (مش root): [[sleep 600 &]]، وبعدين [[renice -n 5 -p $!]]، وبعدين حاول ترجّعه [[renice -n 0 -p $!]].`, done: R`الأولى بتشتغل وبتطبع إن الـ priority اتغيّرت من 0 لـ 5. التانية بتفشل بـ [[Permission denied]] و [[echo $?]] = 1: اليوزر العادي يقدر **يزوّد** الـ nice (يبقى أطيب) بس، والتقليل محتاج sudo.`, sol: R`~~~bash
sleep 600 &
renice -n 5 -p $!; echo $?
renice -n 0 -p $!; echo $?
ps -o ni= -p $!
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sleep 600 &
ali@lab:~$ renice -n 5 -p $!; echo $?
23 (process ID) old priority 0, new priority 5
0
ali@lab:~$ renice -n 0 -p $!; echo $?
renice: failed to set priority for 23 (process ID): Permission denied
1
ali@lab:~$ ps -o ni= -p $!
  5
~~~

**ليه كده:** اليوزر العادي يقدر يخلّي عملياته «أطيب» (رقم أكبر) بس، ومينفعش يرجّعها، حتى للرقم اللي كانت عليه. ده عشان محدش يرفع أولوية برامجه على حساب الباقي. [[ps]] أكّد إنها فضلت 5. بـ [[sudo renice -n 0 -p PID]] كانت هتنجح.

**الغلطة الشائعة (اتجرّبت):** تعمل renice لسكربت وتفتكر إن البرامج اللي هو شغّلها اتغيّرت معاه: [[renice -n 5 -p]] على [[bash -c 'sleep 60 & wait']] خلّى الـ bash بـ 5 والـ sleep اللي جواه فضل 0. الأولاد بيورثوا الرقم وقت ما بيتعملوا بس. لكل عمليات اليوزر: [[renice -n 5 -u $USER]].` },
            { lvl: 'تحدي', t: R`شغّل باك أب تقيل بأقل أولوية في المعالج والديسك: [[ionice -c3 nice -n 19 tar -czf /tmp/share.tgz /usr/share 2>/dev/null &]] (فولدر كبير عشان ياخد وقت)، واستنى ثانية، واتأكد من الاتنين وهو شغال، واتأكد إن الأرشيف سليم بعد ما يخلص، وامسحه.`, done: R`[[ionice -p $!]] بيطبع [[idle]]، و [[ps -o ni= -p $!]] بيطبع 19. (لو سألت في نفس اللحظة اللي شغّلته فيها ممكن تلحق [[none: prio 0]] قبل ما ionice يلحق يظبط نفسه، عشان كده الثانية.) وبعد [[wait]]، [[tar -tzf /tmp/share.tgz | head]] بيقرا الأرشيف عادي، يعني الأولوية الواطية مأثرتش على النتيجة، بس على السرعة لما الجهاز مشغول.`, sol: R`~~~bash
ionice -c3 nice -n 19 tar -czf /tmp/usr.tgz /usr 2>/dev/null &
sleep 1; ionice -p $!; ps -o ni= -p $!
wait $!; echo "rc=$?"
tar -tzf /tmp/usr.tgz | head -2
rm /tmp/usr.tgz
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة؛ /usr بدل /usr/share لأن /usr/share في الـ container صغير وبيخلص قبل الثانية)
ali@lab:~$ ionice -c3 nice -n 19 tar -czf /tmp/usr.tgz /usr 2>/dev/null &
ali@lab:~$ sleep 1; ionice -p $!; ps -o ni= -p $!
idle
 19
ali@lab:~$ wait $!; echo "rc=$?"
rc=0
ali@lab:~$ tar -tzf /tmp/usr.tgz | head -2
usr/
usr/bin/
ali@lab:~$ rm /tmp/usr.tgz
~~~

**ليه كده:** [[ionice -c3]] = كلاس idle: الديسك بيخدمه بس لما محدش تاني محتاجه. و [[nice -n 19]] أقل أولوية على المعالج. الاتنين بيتورثوا لـ tar. [[wait]] بيستنى الخلفية ويرجّع كودها (0). الأرشيف اتقري عادي: الأولوية بتأثر على السرعة لما الجهاز مشغول بس، مش على النتيجة.

**الغلطة اللي ظهرت في التجربة:** أول مرة على [[/usr/share]] tar خلص قبل الثانية، و [[ionice -p]] قال [[ioprio_get failed: No such process]] و [[ps]] مطبعش حاجة: العملية مبقتش موجودة. اسأل وهي شغالة، أو خلّي الشغلانة أطول.

**الغلطة الشائعة:** [[nice -n 19 ionice -c3 cmd]] مع ionice قديم أو scheduler مبيدعمش الكلاسات ([[none]] في [[/sys/block/*/queue/scheduler]]): الـ idle مالوش تأثير. شوف الـ scheduler الأول.` },
          ],
          mac: ["diff", R`[[nice]] و [[renice]] موجودين بنفس الشكل، ومفيش [[ionice]]: [[taskpolicy -b أمر]] بيشغّله في الخلفية بأقل أولوية للمعالج والديسك.`],
          deep: {
            why: R`على سيرفر عليه موقع، باك أب أو ضغط لوجات أو build بياكل المعالج والديسك فالموقع يبطّأ للزوار. وعلى جهازك، ترجمة مشروع كبير بتخلّي الماوس يتقّل. nice و ionice بيقولوا للـ kernel «الشغلانة دي مش مستعجلة»، فتخلص برضه، بس في الوقت الفاضي.`,
            how: R`الـ scheduler بتاع لينكس (EEVDF في الـ kernels الحديثة، و CFS قبله) بيوزّع وقت المعالج بالأوزان: كل niceness ليها وزن، والفرق بين كل رقم والتاني حوالي 10% من الوقت. فعمليتين 0 و 19 على نفس الـ core النسبة بينهم حوالي 70 لـ 1، وده اللي طلع في التجربة.

والـ niceness بتتورث: [[nice -n 19 bash]] وأي حاجة تشغّلها جواه بـ 19. وللديسك، ionice بيحط class وأولوية على العملية، والـ I/O scheduler بتاع الديسك هو اللي بيقرر يحترمها قد إيه.`,
            when: R`سكربت باك أب في cron: [[nice -n 19 ionice -c3]] قدامه. build تقيل وانت شغال على نفس الجهاز. عملية شغالة بالفعل وبتاكل الجهاز ومش عايز توقفها: [[renice +15]]. وقاعدة بيانات أو موقع لازم ياخدوا الأولوية: متلمسهمش، وقلّل أولوية الحاجات التانية.`,
            mistakes: R`إنك تتوقع nice يخلّي الشغلانة تخلص أسرع، هو بيخليها «أبطأ وألطف». وإنك تعمل [[renice]] لرقم أقل كيوزر عادي وتستغرب Permission denied. و [[nice -n -10]] لحاجة مش مهمة كـ root. وإنك تعتمد على nice لوحده لشغلانة ديسك (باك أب، find كبير) فالبطء يفضل.`
          },
          teach: R`## [[nice]] و [[renice]] للمعالج، و [[ionice]] للديسك: «الشغلانة دي مش مستعجلة»

الرقم اللي بنلعب بيه اسمه **niceness**: من [[-20]] (أعلى أولوية) لـ [[19]] (أقل)، والافتراضي [[0]]. كل الأوامر اتشغّلت على أوبونتو 24.04 جوه Docker كيوزر عادي [[ali]] عنده sudo. ملاحظة: Docker بيشيل صلاحية تغيير أولوية عمليات غيرك حتى من root (اسمها [[CAP_SYS_NICE]])، فالتشغيلة الأساسية متشغّلة بـ [[--cap-add SYS_NICE]] عشان تبقى زي أي لينكس عادي، والفرق ظاهر تحت في [[sudo renice]].

---

## ١. [[nice -n 19 tar -czf backup.tar.gz ~/projects]]

[[nice]] بيشغّل الأمر اللي بعده، بس بـ niceness أعلى. و [[-n 19]] الرقم (أقل أولوية خالص). اللي بعدها أمر [[tar]] عادي (درس tar).

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 بـ --cap-add SYS_NICE، كيوزر ali عنده sudo، و ~/projects فيه ملف 3MB)
ali@lab:~$ nice -n 19 tar -czf backup.tar.gz ~/projects; ls -lh backup.tar.gz | cut -d" " -f5-
tar: Removing leading $__bt/' from member names
2.9M Dec 24 06:33 backup.tar.gz
~~~

خلص عادي، والأرشيف اتعمل. الفرق مش هيبان هنا لأن المعالج كان فاضي: nice مش بيبطّأ الأمر، بيخليه **يتنازل** لما فيه حد تاني عايز المعالج.

---

## ٢. [[nice]] لوحده

من غير أمر بيطبع الـ niceness بتاع الشيل الحالي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nice
0
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nice -n 19 nice
19
~~~

التاني: شغّلنا [[nice]] نفسه جوه [[nice -n 19]]، فطبع الرقم اللي اتشغّل بيه. يعني أي برنامج بيتشغّل من nice بياخد الرقم ده، واللي بيشغّله هو كمان بيورثه.

---

## ٣. [[ps -o pid,ni,cmd -p 1234]]

[[ps]] بيعرض العمليات، و [[-o]] (output) الأعمدة اللي عايزها، و [[ni]] عمود الـ niceness، و [[-p]] رقم عملية معينة. جربنا عمليتين بياكلوا CPU على نفس الـ core ([[taskset -c 0]] بيقفلهم على core رقم 0)، واحدة عادي وواحدة بـ [[nice -n 19]]، وبعد ٥ ثواني:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ps -o pid,ni,pcpu,cmd -p 27,28
    PID  NI %CPU CMD
     27   0 98.1 sh -c while :; do :; done
     28  19  1.4 sh -c while :; do :; done
~~~

العادية خدت 98% والـ 19 خدت 1.3%. ونفس الكلام في [[top]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ top -b -n1 -p 27,28 | tail -3
    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
     27 ali       20   0    2808   1868   1768 R 100.0   0.0   0:06.11 sh
     28 ali       39  19    2808   1880   1776 R   0.0   0.0   0:00.09 sh
~~~

[[PR]] (priority) = 20 + [[NI]]، فـ 0 بقت 20 و 19 بقت 39. و [[TIME+]] وقت المعالج اللي خدته كل واحدة: 6 ثواني قصاد 0.09.

### ليه النسبة كبيرة كده؟

الـ scheduler بتاع لينكس بيدّي كل niceness «وزن»، وكل خطوة بتفرق حوالي 25% في الوزن. من 0 لـ 19 دي 19 خطوة، فالوزن بيبقى حوالي 1024 قصاد 15، يعني حوالي 70 لـ 1. وده اللي ظهر.

---

## ٤. [[sudo renice +10 -p 1234]]

[[renice]] بيغيّر عملية **شغالة**. [[+10]] الرقم الجديد (مش «زوّد 10»)، و [[-p]] (process) رقمها:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo renice +10 -p 35
35 (process ID) old priority 0, new priority 10
~~~

### اليوزر العادي ينزّل بس

كـ [[ali]] على عمليته:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ renice -n 10 -p 27
27 (process ID) old priority 0, new priority 10
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ renice -n 5 -p 27
renice: failed to set priority for 27 (process ID): Permission denied
~~~

نزّلها لـ 10 عادي، بس يرجّعها لـ 5 (أولوية أعلى) لأ. وكمان [[nice -n -5 true]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nice -n -5 true
nice: cannot set niceness: Permission denied
~~~

الرفع لـ root بس، عشان أي يوزر ميقدرش ياخد المعالج من الباقيين. ونفس الـ [[sudo renice]] في container عادي من غير الصلاحية دي:

~~~text اتشغّل فعلًا: تشغيلة تانية (نفس السكربت في container من غير --cap-add SYS_NICE)
ali@lab:~$ sudo renice +10 -p 35
renice: failed to set priority for 35 (process ID): Operation not permitted
~~~

root نفسه اترفض: Docker شايل [[CAP_SYS_NICE]].

---

## ٥. [[renice -n 15 -u $USER]]

[[-u]] (user) كل عمليات يوزر مرة واحدة، و [[$USER]] متغير فيه اسمك:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ renice -n 15 -u $USER
1001 (user ID) old priority 0, new priority 15
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ps -o pid,ni,cmd -u ali
    PID  NI CMD
     13  15 bash /tmp/lab.sh
     35  15 sleep 300
     48  15 ps -o pid,ni,cmd -u ali
~~~

[[1001]] رقم اليوزر ali. وحتى الشيل نفسه بقى 15. وخلي بالك: لما جربناه وكان فيه عملية لـ ali على 19، الأمر فشل بـ [[Permission denied]]، لأن نقلها من 19 لـ 15 «رفع»:

~~~text اتشغّل فعلًا (نفس التشغيلة، بعد ما شغّلنا nice -n 19 sleep 200 في الخلفية)
ali@lab:~$ renice -n 15 -u $USER
renice: failed to set priority for 1001 (user ID): Permission denied
~~~

---

## ٦. [[ionice -c3 -p 1234]]

[[ionice]] نفس الفكرة بس لطابور الديسك. [[-c]] (class):

| class | الاسم | معناه |
|---|---|---|
| [[0]] | none | الافتراضي: بيمشي حسب niceness المعالج |
| [[1]] | realtime | الأول دايمًا (root بس) |
| [[2]] | best-effort | عادي، ومعاه [[-n]] من 0 (أعلى) لـ 7 |
| [[3]] | idle | استخدم الديسك بس لما محدش تاني محتاجه |

[[ionice -p PID]] لوحده بيعرض:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ionice -p 35
none: prio 0
ali@lab:~$ ionice -c3 -p 35; ionice -p 35
idle
ali@lab:~$ ionice -c2 -n7 -p 35; ionice -p 35
best-effort: prio 7
~~~

---

## ٧. [[ionice -c3 nice -n 19 rsync -a ~/projects /mnt/backup/]]

أوامر جوه بعض: [[ionice -c3]] بيشغّل [[nice -n 19]]، اللي بيشغّل [[rsync]]. فالـ rsync بيورث الاتنين. جربناها على [[sh]] بيطبع حالته:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ionice -c3 nice -n 19 sh -c 'ionice -p $$; nice'
idle
19
~~~

[[$$]] جوه الـ sh هو رقم العملية نفسها. يعني اتشغّلت idle للديسك و 19 للمعالج.

---

## ٨. [[cat /sys/block/sda/queue/scheduler]]

ionice بيتطبّق حسب الـ I/O scheduler بتاع الديسك:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ls /sys/block | head -5
loop0
loop1
loop2
loop3
loop4
ali@lab:~$ cat /sys/block/sda/queue/scheduler
[none] mq-deadline kyber 
~~~

اللي بين الأقواس هو المستخدم: [[none]]، ومعاه ionice أثره قليل. الـ classes بتشتغل كاملة مع [[bfq]]. و [[sda]] اسم الديسك عندك ([[lsblk]] يقولك).

---

| عايز | اكتب |
|---|---|
| شغّل أمر بأقل أولوية | [[nice -n 19 أمر]] |
| عملية شغالة | [[renice -n 15 -p PID]] |
| الديسك كمان | [[ionice -c3 nice -n 19 أمر]] |
| تشوف الحالة | [[ps -o pid,ni,cmd -p PID]] و [[ionice -p PID]] |

> على الماك [[nice]] و [[renice]] بنفس الشكل، ومفيش [[ionice]] (من الـ man pages). وعلى ويندوز: [[start /low أمر]] في CMD، أو [[(Get-Process name).PriorityClass = 'Idle']] في PowerShell.

## الخلاصة

رقم أكبر = ألطف = أولوية أقل. اليوزر العادي يكبّر الرقم بس. و nice مبيبطّأش الشغلانة غير لما فيه زحمة.`,
          lines: [
            R`[[nice -n 19]] بيشغّل [[tar]] بأقل أولوية على المعالج (19 أقل حاجة). الضغط هياخد نفس الوقت لو الجهاز فاضي، بس لو انت شغال على حاجة تانية هي اللي هتاخد المعالج الأول.`,
            R`[[nice]] من غير أمر بعده بيطبع الـ niceness بتاع الشيل اللي انت فيه، غالبًا [[0]]، وأي برنامج تشغّله بيورثه.`,
            R`بص على الـ NI بتاع العملية 1234.`,
            R`قلّل أولويتها (رقم أكبر). الرفع محتاج root.`,
            R`[[-u $USER]] بيطبّق على كل العمليات اللي شغالة بيوزرك مرة واحدة بدل رقم رقم. تقدر تقلل أولويتك من غير sudo، بس عشان ترجّعها لورا محتاج sudo.`,
            R`العملية 1234 تستخدم الديسك لما يكون فاضي بس (class 3 = idle).`,
            R`باك أب بأقل أولوية للديسك والمعالج مع بعض.`,
            R`الـ I/O scheduler بتاع الديسك (اللي بين الأقواس).`
          ],
          sol: R`ناتج حقيقي من container أوبونتو 24.04 على جهاز فيه 16 core، والعمليتين مقيّدين على core 0 بـ [[taskset -c 0]]. [[top]] بعد ٥ ثواني:
[[  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND]]
[[ 1070 root      20   0    2804   1792   1792 R 100.0   0.0   0:05.12 sh]]
[[ 1071 root      39  19    2804   1536   1536 R   0.0   0.0   0:00.07 sh]]
و [[ps -o pid,ni,pcpu,cmd]] قال 98.2% و 1.3%.

[[renice +15 -p 1034]] طبع [[1034 (process ID) old priority 10, new priority 15]]. وكيوزر عادي: [[renice -n 19]] على عمليته نجح، و [[renice -n 5]] (رجوع) طبع [[renice: failed to set priority for 1044 (process ID): Permission denied]]، و [[nice -n -5 true]] طبع [[nice: cannot set niceness: Permission denied]].

[[ionice -p]] قبل: [[none: prio 0]]، وبعد [[-c3]]: [[idle]]، وبعد [[-c2 -n7]]: [[best-effort: prio 7]]. و [[cat /sys/block/sda/queue/scheduler]] طبع [[[none] mq-deadline kyber]] (none هو المستخدم).`
        },
        {
          cmd: "free -h",
          title: "الرام: مستخدمة ولا كاش",
          desc: R`[[free -h]] بيعرض الرام والـ swap: قد إيه موجود، وقد إيه مستخدم، وقد إيه «متاح» فعلًا. و [[-h]] (human) بالـ Gi و Mi. وأهم عمود فيه [[available]] مش [[free]]، ودي أشهر لخبطة في لينكس.

الأعمدة:
• [[total]] الرام كلها.
• [[used]] اللي البرامج حاجزاها فعلًا.
• [[free]] اللي محدش لامسه خالص.
• [[shared]] رام مشتركة (غالبًا tmpfs).
• [[buff/cache]] رام لينكس مستخدمها كاش للملفات اللي اتقرت أو اتكتبت مؤخرًا، عشان تتفتح أسرع المرة الجاية.
• [[available]] قد إيه برنامج جديد يقدر ياخد من غير swap: الفاضي + الكاش اللي ينفع يتشال.
وسطر [[Swap]]: جزء من الديسك بيتستخدم رام احتياطي (شوف درس «swap» في تاب «VPS»).

ليه free قليل والجهاز تمام؟ لينكس شايف إن الرام الفاضية رام ضايعة، فبيملاها كاش، وأول ما برنامج يحتاج بيرجّع منها على طول. جربت: كتبت ملف 1.5 جيجا، فـ [[buff/cache]] طلع من 597Mi لـ 2.1Gi و [[free]] نزل من 14Gi لـ 12Gi، و [[available]] فضل 14Gi. ولما مسحت الملف الكاش رجع.

إمتى تقلق فعلًا: [[available]] صغير (أقل من 10% مثلًا)، أو [[used]] في سطر Swap بيزيد باستمرار، أو [[vmstat]] بيوري [[si]] و [[so]] مش صفر (الدرس الجاي). وأقصى حالة: الـ kernel بيقتل أكبر برنامج (OOM killer)، و [[sudo dmesg | grep -i oom]] أو [[journalctl -k | grep -i oom]] بيقولك قتل مين.

[[-m]] بالميجا بالظبط (للسكربتات)، و [[-w]] (wide) يفصل buffers عن cache، و [[-s 2]] يعيد كل ثانيتين، و [[-c 3]] عدد المرات. والأرقام دي جاية من [[/proc/meminfo]] ([[MemAvailable]] هو [[available]]).`,
          example: R`free -h
free -m
free -h -s 2 -c 3
grep -E 'MemTotal|MemAvailable|SwapFree' /proc/meminfo
ps -eo pid,rss,cmd --sort=-rss | head -6
sudo dmesg | grep -i 'out of memory'`,
          try: R`اعرض [[free -h]] واكتب رقم [[buff/cache]] و [[available]]. اقرا ملف كبير ([[cat bigfile > /dev/null]] أو أي فيديو) واعرضه تاني: مين اتغيّر ومين لأ؟ وبعدين اعرف أكبر ٥ برامج بتاكل رام.`,
          ref: [
            { t: R`free(1)`, url: "https://man7.org/linux/man-pages/man1/free.1.html" },
            { t: R`proc_meminfo(5)`, url: "https://man7.org/linux/man-pages/man5/proc_meminfo.5.html" },
          ],
          pre: [
            { to: "bash/top / htop", why: R`نفس أرقام الرام اللي في رأس top` },
          ],
          practice: [
            { lvl: 'سريع', t: R`اطبع الرام المتاحة بالميجا كرقم واحد ينفع في سكربت: [[free -m | awk '/^Mem:/{print $7}']].`, done: R`بيطبع رقم واحد، وهو نفس الرقم اللي تحت [[available]] في [[free -m]] (العمود السابع في سطر [[Mem:]]).`, sol: R`~~~bash
free -m | awk '/^Mem:/{print $7}'
free -m | head -2
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في container أوبونتو 24.04
ali@lab:~$ free -m | awk '/^Mem:/{print $7}'
14574
ali@lab:~$ free -m | head -2
               total        used        free      shared  buff/cache   available
Mem:           15697        1123       12367           3        2431       14574
~~~

**ليه كده:** [[-m]] بالميجا كأرقام صحيحة (مش [[-h]] اللي فيه حروف). [[/^Mem:/]] السطر اللي أوله Mem، و [[$7]] العمود السابع = [[available]]. ده الرقم اللي يهمك: الرام اللي برنامج جديد يقدر ياخدها من غير swap (الفاضي + الكاش اللي ينفع يتساب).

**الغلطة الشائعة:** تاخد [[$4]] (free) في سكربت تنبيه: على سيرفر شغال من أيام بيبقى صغير جدًا لأن لينكس بيملا الفاضي كاش، فالتنبيه هيضرب طول الوقت.` },
            { lvl: 'تطبيق', t: R`شوف الكاش بعينك: [[free -m]] واكتب [[buff/cache]]، وبعدين اعمل ملف ١ جيجا ([[dd if=/dev/zero of=c.bin bs=1M count=1000 status=none]]) وبص تاني، وبعدين [[rm c.bin]] وبص تالت مرة.`, done: R`[[buff/cache]] زاد تقريبًا ١٠٠٠ ميجا بعد الـ dd، ورجع نزل بعد ما مسحت الملف. و [[used]] متغيّرش كتير، يعني لينكس بيستخدم الرام الفاضية كاش للملفات، وده مش «رام اتملت».`, sol: R`~~~bash
free -m | sed -n 2p
dd if=/dev/zero of=c.bin bs=1M count=1000 status=none; free -m | sed -n 2p
rm c.bin; free -m | sed -n 2p
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ free -m | sed -n 2p
Mem:           15697        1123       12366           3        2431       14573
ali@lab:~$ dd if=/dev/zero of=c.bin bs=1M count=1000 status=none; free -m | sed -n 2p
Mem:           15697        1146       11331           3        3456       14551
ali@lab:~$ rm c.bin; free -m | sed -n 2p
Mem:           15697        1119       12370           3        2431       14578
~~~

**ليه كده:** الملف اللي اتكتب فضل في الرام كـ page cache: [[buff/cache]] زاد من 2431 لـ 3456 (١٠٢٥ ميجا) و [[free]] نزل بنفس القدر تقريبًا (12366 ← 11331)، بس [[available]] متحركش تقريبًا (14573 ← 14551) لأن الكاش ده ينفع يتساب في أي لحظة. بعد [[rm]] الكاش بتاع الملف اتشال على طول ورجع 2431.

**الغلطة الشائعة:** [[echo 3 > /proc/sys/vm/drop_caches]] عشان «تنضّف الرام»: بيخلّي الجهاز أبطأ لحد ما الكاش يتملي تاني، ومفيش أي فايدة غير في قياسات الأداء.` },
            { lvl: 'تحدي', t: R`[[mem-alert.sh PERCENT]] بيقرا [[MemTotal]] و [[MemAvailable]] من [[/proc/meminfo]]، ولو المتاح أقل من النسبة دي من الكلي يطبع تحذير وأكبر ٥ عمليات بالرام ([[ps -eo pid,rss,cmd --sort=-rss]]) ويخرج 1.`, done: R`[[./mem-alert.sh 101]] (المتاح أكيد أقل من ١٠١٪) بيطبع التحذير وجدول ٥ عمليات و [[echo $?]] = 1. [[./mem-alert.sh 0]] مبيطبعش حاجة و [[echo $?]] = 0. والحساب بالأرقام الصحيحة بس (bash مبيعرفش كسور)، فاضرب في 100 قبل ما تقسم.`, sol: R`~~~bash mem-alert.sh
#!/usr/bin/env bash
# mem-alert.sh PERCENT: لو الرام المتاحة أقل من PERCENT% من الكلي: تحذير وأكبر ٥ ويخرج 1
min="$__{1:?usage: mem-alert.sh PERCENT}"
[[ "$min" =~ ^[0-9]+$ ]] || { echo "usage: mem-alert.sh PERCENT" >&2; exit 2; }
total=$(awk '/^MemTotal:/ {print $2}' /proc/meminfo)
avail=$(awk '/^MemAvailable:/ {print $2}' /proc/meminfo)
pct=$(( avail * 100 / total ))
(( pct >= min )) && exit 0
echo "⚠ الرام المتاحة $__{pct}% بس ($(( avail / 1024 )) من $(( total / 1024 )) ميجا)، الحد $__{min}%"
ps -eo pid,rss,cmd --sort=-rss | head -6
exit 1
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة؛ الـ container فيه عمليات قليلة، فأكبر ٥ هم الشِل والسكربت نفسه)
ali@lab:~$ ./mem-alert.sh 101; echo "rc=$?"
⚠ الرام المتاحة 92% بس (14578 من 15697 ميجا)، الحد 101%
    PID   RSS CMD
     12  4116 su - ali -c bash /tmp/lab.sh
     38  4108 ps -eo pid,rss,cmd --sort=-rss
     35  3536 bash ./mem-alert.sh 101
     13  3460 bash /tmp/lab.sh
      1  3424 bash -s
rc=1
ali@lab:~$ ./mem-alert.sh 0; echo "rc=$?"
rc=0
ali@lab:~$ bash -c 'echo $(( 3 / 4 * 100 )) $(( 3 * 100 / 4 ))'
0 75
~~~

**ليه كده:** [[/proc/meminfo]] بالـ KB، و awk بيطلّع الرقم من السطر. الحساب [[avail * 100 / total]]: الضرب الأول. آخر سطر بيوضح ليه: [[3 / 4]] في bash = 0 (قسمة صحيحة بتشيل الكسر) فالنتيجة 0، و [[3 * 100 / 4]] = 75. [[RSS]] بالـ KB والجدول مترتب من الأكبر.

**الغلطة الشائعة:** تقرا [[free -h]] بـ awk وتحسب على [[14Gi]]: حروف، و bash مبيعرفش يحسب عليها.` },
          ],
          mac: ["diff", R`مفيش [[free]] على الماك: [[vm_stat]] (بالـ pages، كل page 16384 byte على Apple Silicon)، و [[top -l 1 | grep PhysMem]] سطر ملخص، و Activity Monitor ← Memory فيه «Memory Pressure» وده الأوضح.`],
          deep: {
            why: R`أول حاجة بتبص عليها لما الجهاز أو السيرفر بطيء أو برنامج بيقع. وأول ما الناس تفتح free على لينكس بيتخضّوا: «16 جيجا والفاضي 500 ميجا!» وده غالبًا كاش طبيعي. الفرق بين free و available هو الفرق بين «محتاج رام أكتر» و «كله تمام».`,
            how: R`الـ kernel بيحتفظ بنسخة من أي جزء من ملف اتقرا أو اتكتب (page cache). القراية التانية من الرام بدل الديسك، فده بيسرّع كل حاجة. ولما برنامج يطلب رام والفاضي مش كفاية، الـ kernel بيرمي من الكاش اللي محدش بيستخدمه (اللي اتكتب على الديسك خلاص) ويدّيه.

و [[available]] تقدير الـ kernel نفسه ([[MemAvailable]] في [[/proc/meminfo]]) للي ينفع يتدّي من غير swap. ولو الرام خلصت فعلًا، بيبدأ ينقل صفحات قديمة للـ swap، ولو ده كمان مكفاش، الـ OOM killer بيختار عملية ويقتلها.`,
            when: R`السيرفر بطيء: [[free -h]] قبل أي حاجة. build أو container بيقع من غير سبب واضح: [[dmesg]] على OOM. قبل ما تزوّد رام لـ VPS: [[available]] بيقول محتاج ولا لأ. ومراقبة سريعة: [[watch -n 2 free -h]].`,
            mistakes: R`تحكم من عمود [[free]] وتعمل [[echo 3 > /proc/sys/vm/drop_caches]] «عشان تفضّي رام»: بتمسح الكاش والجهاز يبقى أبطأ. وتتجاهل [[Swap used]] اللي بيكبر. وتجمع أرقام RSS لكل البرامج وتلاقيها أكبر من الرام (الرام المشتركة بتتحسب أكتر من مرة).`
          },
          teach: R`## [[free -h]]: الرام كلها، والمستخدم، والأهم **المتاح**

كل الأوامر اتشغّلت على أوبونتو 24.04 جوه Docker. الـ container بيشوف رام الـ VM بتاعة Docker (حوالي 15 جيجا)، مش رام اللابتوب كلها.

---

## ١. [[free -h]]

[[-h]] = human: الأرقام بالـ [[Gi]] و [[Mi]].

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 جديد، كيوزر ali)
ali@lab:~$ free -h
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.7Mi       516Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi
~~~

### سطر [[Mem:]] عمود عمود

| العمود | الرقم | معناه |
|---|---|---|
| [[total]] | 15Gi | الرام كلها |
| [[used]] | 1.0Gi | اللي البرامج حاجزاه |
| [[free]] | 12Gi | اللي محدش لامسه خالص |
| [[shared]] | 30Mi | رام مشتركة (غالبًا tmpfs) |
| [[buff/cache]] | 2.1Gi | لينكس شايل فيها نسخ من ملفات اتقرت أو اتكتبت، عشان المرة الجاية تبقى أسرع |
| [[available]] | 14Gi | قد إيه برنامج جديد ياخد من غير swap: الفاضي + الكاش اللي ينفع يترمي |

### ليه [[Gi]] مش [[G]]؟

[[Gi]] = gibibyte = 1024 × 1024 × 1024 بايت. يعني نفس «الجيجا» اللي ويندوز بيحسبها. والـ [[i]] بتفرّقها عن الجيجا بتاعة شركات الديسكات (مليار بايت).

### وسطر [[Swap:]]

جزء من الديسك بيتستخدم رام احتياطي. هنا 4 جيجا ومستخدم منه [[0B]]، وده الكويس.

---

## ٢. [[free -m]]

[[-m]] كله بالميجا (MiB)، أرقام صحيحة من غير حروف، عشان السكربتات تقارن بيها:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ free -m
               total        used        free      shared  buff/cache   available
Mem:           15697        1072       14353           3         516       14625
Swap:           4096           0        4096
~~~

ودلوقتي الحساب باين: [[used]] في النسخة دي من free محسوب [[total - available]] = 15697 - 14625 = 1072 بالظبط. عشان كده لو جمعت used + free + buff/cache مش هيطلع total (طلع 15941): الكاش اللي مينفعش يترمي محسوب في used وفي buff/cache الاتنين. المهم: [[available]] (14625) أكبر من [[free]] (14353)، والفرق ده هو الكاش اللي ينفع يترمي (هنا صغير لأن الـ container لسه فاتح؛ على جهاز شغال من مدة بيبقى جيجات).

و [[-w]] (wide) بيفصل [[buff/cache]] لعمودين:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ free -h -w
               total        used        free      shared     buffers       cache   available
Mem:            15Gi       1.0Gi        14Gi       3.7Mi       1.2Mi       515Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi
~~~

---

## ٣. [[free -h -s 2 -c 3]]

[[-s 2]] (seconds) اعرض كل ثانيتين، و [[-c 3]] (count) ٣ مرات وبعدين اقف. بيطبع نفس الجدول ٣ مرات وبينهم سطر فاضي. من غير [[-c]] هيفضل شغال لحد Ctrl+C.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ free -h -s 2 -c 3
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.7Mi       516Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi

               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.7Mi       517Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi

               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.7Mi       517Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi
~~~

---

## ٤. [[grep -E 'MemTotal|MemAvailable|SwapFree' /proc/meminfo]]

[[free]] نفسه بيقرا من الملف ده. [[/proc/meminfo]] مش ملف على الديسك، الـ kernel بيكتبه لحظة ما تقراه. و [[grep -E]] بيسيب السطور اللي فيها أي واحدة من التلاتة ([[|]] = أو):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ grep -E 'MemTotal|MemAvailable|SwapFree' /proc/meminfo
MemTotal:       16074400 kB
MemAvailable:   14976112 kB
SwapFree:        4194304 kB
~~~

16074400 ÷ 1024 = 15697.6 ميجا، و [[free -m]] بيشيل الكسر: نفس رقم [[total]] (15697).

---

## ٥. [[ps -eo pid,rss,cmd --sort=-rss | head -6]]

| الحتة | معناها |
|---|---|
| [[-e]] | كل العمليات |
| [[-o pid,rss,cmd]] | الأعمدة: الرقم، والرام، والأمر |
| [[rss]] | resident set size: الرام اللي العملية واخداها فعلًا، بالكيلوبايت |
| [[--sort=-rss]] | رتّب بالـ rss، و [[-]] يعني من الأكبر |
| [[head -6]] | سطر العناوين + أكبر ٥ |

~~~text اتشغّل فعلًا (نفس التشغيلة؛ container فاضي تقريبًا)
ali@lab:~$ ps -eo pid,rss,cmd --sort=-rss | head -6
    PID   RSS CMD
     26  4072 ps -eo pid,rss,cmd --sort=-rss
     13  3464 bash /tmp/lab.sh
      1  3432 bash -s
     12  2864 su - ali -c bash /tmp/lab.sh
     27  1884 head -6
~~~

على جهازك هتلاقي المتصفح و VS Code فوق بمئات الآلاف.

---

## ٦. [[sudo dmesg | grep -i 'out of memory']]

لو الرام والـ swap خلصوا، الـ kernel بيقتل برنامج (OOM killer) ويكتب في سجله. [[dmesg]] بيطبع السجل ده. جوه الـ container حتى بـ sudo:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo dmesg | grep -i 'out of memory'
dmesg: read kernel buffer failed: Operation not permitted
~~~

Docker مش بيسمح للـ container يقرا سجل الـ kernel بتاع الـ host. على لينكس عادي [[sudo dmesg]] شغال، أو [[journalctl -k | grep -i oom]].

---

> على الماك مفيش [[free]]: [[vm_stat]] و [[top -l 1 | grep PhysMem]] (من الـ docs). وعلى ويندوز Task Manager ← Performance ← Memory، و «Available» هناك نفس فكرة [[available]].

## الخلاصة

بص على [[available]] مش [[free]]. [[free]] قليل و [[buff/cache]] كبير = لينكس بيستخدم الرام صح. القلق لما [[available]] يصغر أو [[Swap used]] يكبر.`,
          lines: [
            R`[[-h]] = human: بيطبع الرام والـ swap بوحدات مقروءة زي [[Gi]] و [[Mi]]. العمود اللي يهمك [[available]]: ده اللي برامج جديدة تقدر تاخده فعلًا، مش [[free]].`,
            R`[[-m]] نفس الجدول بس كل الأرقام بالميجا بالظبط من غير تقريب، مناسب لما تقارن رقمين أو تستخدم الناتج في سكربت.`,
            R`[[-s 2]] اطبع كل ثانيتين، و [[-c 3]] ٣ مرات وبعدين اقف. مفيد تشوف الرام بتزيد ولا بتقل وانت مشغّل حاجة.`,
            R`نفس الأرقام من مصدرها في الـ kernel.`,
            R`أكبر ٥ برامج في الرام ([[rss]] بالـ KB) مترتبين بالأكبر.`,
            R`هل الـ kernel قتل برنامج عشان الرام خلصت؟`
          ],
          sol: R`ناتج حقيقي من container أوبونتو 24.04 (بيشوف رام الـ VM كلها):
[[               total        used        free      shared  buff/cache   available]]
[[Mem:            15Gi       1.0Gi        14Gi        16Mi       597Mi        14Gi]]
[[Swap:          4.0Gi       3.4Mi       4.0Gi]]
وبعد ما كتبت ملف 1.5 جيجا:
[[Mem:            15Gi       999Mi        12Gi        16Mi       2.1Gi        14Gi]]
يعني الكاش كبر والفاضي قل، و [[available]] متحركش. وبعد مسح الملف رجع [[598Mi]] و [[14Gi]].

و [[grep]] على meminfo طبع [[MemTotal: 16074948 kB]] و [[MemAvailable: 15053316 kB]] و [[SwapFree: 4190812 kB]]. وفي container محدود بـ 200 ميجا رام واتملى، [[free -m]] بيّن [[Swap: 4096 327 3768]] (الـ swap اتستخدم) مع إن الـ VM كلها فيها 12 جيجا فاضيين: الحدود كانت على الـ container. ولو [[dmesg]] قالك [[dmesg: read kernel buffer failed: Operation not permitted]]، استخدم sudo.`
        },
        {
          cmd: "vmstat و iostat",
          title: "الجهاز بطيء: المعالج ولا الرام ولا الديسك؟",
          desc: R`[[vmstat]] بيطبع كل ثانية سطر فيه حالة المعالج والرام والـ swap والديسك مع بعض، و [[iostat]] بيفصّل الديسك: كل ديسك مشغول قد إيه، وكل عملية بتستنى قد إيه. مع بعض بيجاوبوا أول سؤال في أي بطء: الزنقة فين؟

[[vmstat 1 5]]: سطر كل ثانية، ٥ مرات. وأول سطر متوسط من ساعة ما الجهاز قام، فتجاهله. الأعمدة:
• [[r]] عمليات مستنية المعالج. لو أكبر من عدد الـ cores ([[nproc]]) باستمرار، المعالج هو الزنقة.
• [[b]] عمليات مستنية الديسك (blocked). لو مش صفر باستمرار، الديسك.
• [[swpd]] كام KB في الـ swap، و [[free]] الرام الفاضية، و [[buff]] و [[cache]] الكاش (درس «free -h»).
• [[si]] و [[so]] (swap in و out) KB في الثانية بتتنقل من وإلى الـ swap. أي رقم مستمر هنا = الرام مش مكفية، وده أوحش أنواع البطء.
• [[bi]] و [[bo]] (blocks in و out) KB في الثانية بتتقري وتتكتب على الديسك.
• [[in]] و [[cs]] الـ interrupts والـ context switches في الثانية.
• [[us]] نسبة وقت المعالج في برامجك، و [[sy]] في الـ kernel، و [[id]] فاضي، و [[wa]] مستني الديسك، و [[st]] (steal) وقت اتاخد منك لـ VM تانية على نفس الـ host؛ لو عالي على VPS، المشكلة عند الاستضافة مش عندك. و [[gu]] (في النسخ الجديدة زي أوبونتو 24.04) وقت VMs شغالة جوه جهازك انت.
و [[-S M]] الرام بالميجا بدل KB.

[[iostat]] من باكدج [[sysstat]]: [[-x]] (extended) الأعمدة المهمة، و [[-z]] يخبي الديسكات الواقفة، و [[1]] كل ثانية. وأول تقرير برضه متوسط من البداية. أهم الأعمدة:
• [[r/s]] و [[w/s]] عمليات قراية وكتابة في الثانية، و [[rkB/s]] و [[wkB/s]] الكمية.
• [[r_await]] و [[w_await]] متوسط وقت العملية بالمللي ثانية (على SSD المفروض أقل من ملي لحد كام ملي، وعلى HDD عشرات).
• [[aqu-sz]] طول الطابور.
• [[%util]] نسبة الوقت اللي الديسك كان مشغول فيه. قريبة من 100% على HDD يعني متشبّع، أما الـ NVMe فبيعمل حاجات كتير مع بعض، فممكن يبقى 100% ولسه عنده مساحة، فبص على await.

القرار:
• [[us]] + [[sy]] قريبين من 100 و [[r]] كبير: المعالج. [[top]] ورتّب بالـ CPU.
• [[si]] و [[so]] مش صفر و [[free]] صغير: الرام. [[free -h]] ودوّر مين بياكلها، أو زوّد swap أو رام.
• [[wa]] عالي، و [[b]] مش صفر، و [[%util]] أو [[await]] عاليين: الديسك. [[sudo iotop]] يقولك مين.
• كله هادي والبطء مستمر: الشبكة ([[nethogs]]) أو التطبيق نفسه مستني حاجة برّه (قاعدة بيانات أو API).`,
          example: R`nproc
vmstat 1 5
vmstat -S M 1 5
sudo apt install sysstat
iostat -xz 1 3
iostat -xz -d 2 3 nvme0n1`,
          try: R`افتح ترمنالين. في الأول [[vmstat 1]]. وفي التاني: مرة شغّل حمل على المعالج ([[sh -c 'while :; do :; done' &]] كذا مرة)، ومرة حمل على الديسك ([[dd if=/dev/zero of=big.bin bs=1M count=2000 oflag=direct]]). شوف أنهي أعمدة اتحركت في كل مرة، وامسح [[big.bin]] واقفل اللوب بـ [[kill]].`,
          ref: [
            { t: R`vmstat(8)`, url: "https://man7.org/linux/man-pages/man8/vmstat.8.html" },
            { t: R`iostat(1)`, url: "https://man7.org/linux/man-pages/man1/iostat.1.html" },
            { t: R`nproc(1)`, url: "https://man7.org/linux/man-pages/man1/nproc.1.html" },
          ],
          pre: [
            { to: "bash/free -h", why: R`أعمدة memory في vmstat هي نفس أرقام free` },
            { to: "bash/& و jobs و fg", why: R`الحمل بيتشغّل في الخلفية ويتقفل بـ kill $(jobs -p)` },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[vmstat 1 5]] واقرا العواميد [[r]] و [[us]] و [[id]] و [[wa]].`, done: R`فيه سطرين عناوين وتحتهم ٥ سطور أرقام، سطر كل ثانية، والأمر بيقف لوحده. أول سطر أرقام متوسط من وقت ما الجهاز قام، فالحالة «دلوقتي» في اللي بعده.`, sol: R`~~~bash
nproc
vmstat 1 5
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في container أوبونتو 24.04 (16 core، نفس تشغيلة الدرس)
ali@lab:~$ nproc
16
ali@lab:~$ vmstat 1 5
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 1  0      0 13913616  69108 1312160    0    0  9249 22071 3271    3  1  1 98  0  0  0
 0  0      0 13913364  69108 1312160    0    0     0     0  697  941  0  0 100  0  0  0
 0  0      0 13913364  69108 1312160    0    0     0     0  582  854  0  0 100  0  0  0
 0  0      0 13913364  69108 1312160    0    0     0     0  374  558  0  0 100  0  0  0
 0  1      0 13913364  69116 1312160    0    0     0    24  173  225  0  0 94  6  0  0
~~~

**ليه كده:** [[1 5]] = كل ثانية، ٥ مرات. [[r]] عمليات مستنية أو شغالة على المعالج، [[b]] مستنية ديسك. [[us]] وقت برامجك، [[sy]] الكرنل، [[id]] فاضي، [[wa]] مستني ديسك. أول سطر متوسط من وقت ما الجهاز قام (لاحظ [[bi]] 566 فيه بس)، والحالة الحقيقية في اللي بعده: الجهاز فاضي (id 100).

**الغلطة الشائعة:** تحكم من أول سطر لوحده ([[vmstat]] من غير أرقام): ده متوسط أيام، مش اللحظة.` },
            { lvl: 'تطبيق', t: R`حمل معالج: شغّل [[sh -c 'while :; do :; done' &]] بعدد [[nproc]]، وراقب [[vmstat 1 5]]، وبعدين اقفلهم كلهم بـ [[kill $(jobs -p)]] وراقب تاني.`, done: R`وهم شغالين، [[r]] بقى قريب من [[nproc]] أو أكتر، و [[us]] قرّب من 100 و [[id]] قرّب من 0. بعد الـ kill رجعوا: [[id]] عالي و [[r]] صغير. ده شكل «الجهاز بطيء بسبب المعالج».`, sol: R`~~~bash
for i in $(seq "$(nproc)"); do sh -c 'while :; do :; done' & done
vmstat 1 5
kill $(jobs -p)
vmstat 1 3
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة، ١٦ نواة)
ali@lab:~$ for i in $(seq "$(nproc)"); do sh -c 'while :; do :; done' & done
ali@lab:~$ vmstat 1 5
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
19  1      0 13911788  69116 1312220    0    0  9037 21566 3209    2  1  1 98  0  0  0
16  0      0 13911788  69116 1312220    0    0     0     0 4027  462 100  0  0  0  0  0
17  0      0 13911788  69116 1312220    0    0     0     0 3696  404 100  0  0  0  0  0
16  0      0 13911788  69116 1312220    0    0     0     0 3701  192 100  0  0  0  0  0
16  0      0 13911788  69116 1312220    0    0     0     0 3556  214 100  0  0  0  0  0
ali@lab:~$ kill $(jobs -p)
ali@lab:~$ vmstat 1 3
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 1  0      0 13911788  69116 1312220    0    0  8851 21122 3221    2  3  1 96  0  0  0
 0  0      0 13911376  69116 1312224    0    0     0     0 4603 7585  1  1 99  0  0  0
 0  0      0 13911376  69124 1312224    0    0     0    12  567  862  0  0 100  0  0  0
~~~

**ليه كده:** ١٦ لوب = ١٦ عملية عايزة معالج طول الوقت، فـ [[r]] بقى 16 (والسطر الأول 19 لأنه وقت التشغيل)، و [[us]] 99-100 و [[id]] 0. [[jobs -p]] أرقام كل اللي في الخلفية من الشيل ده، فـ [[kill]] قفلهم مرة واحدة، والأرقام رجعت ([[id]] 100). لو [[r]] أكبر من [[nproc]] باستمرار، فيه طابور.

**الغلطة الشائعة:** تشغّل اللوبات وتنسى تقفلهم: الجهاز يفضل سخن والمروحة شغالة. [[jobs]] يوريك إيه لسه شغال.` },
            { lvl: 'تحدي', t: R`[[why-slow.sh]] بيشغّل [[vmstat 1 6]]، ويتجاهل أول سطر أرقام، ويحسب بـ [[awk]] متوسط [[us+sy]] و [[wa]] و [[si+so]]، ويطبع حكم واحد: «المعالج» أو «الديسك» أو «الرام (swap)» أو «مفيش ضغط».`, done: R`وفيه لوبات المعالج اللي في التمرين اللي فات شغالة بيطبع «المعالج». والجهاز فاضي بيطبع «مفيش ضغط» ويخرج 0، وأي حكم تاني بيخرج 1. والسكربت بيخلص في حوالي ٥ ثواني (٦ عينات، بين كل اتنين ثانية).`, sol: R`~~~bash why-slow.sh
#!/usr/bin/env bash
# why-slow.sh: vmstat ٦ ثواني وحكم واحد: المعالج أو الديسك أو الرام (swap) أو مفيش ضغط
vmstat 1 6 | awk 'NR > 3 {
    cpu += $13 + $14; wa += $16; sw += $7 + $8; n++
  }
  END {
    cpu /= n; wa /= n; sw /= n
    printf "متوسط: us+sy=%.0f%% wa=%.0f%% si+so=%.0f\n", cpu, wa, sw
    if (sw > 10)       { print "الحكم: الرام (swap)"; exit 1 }
    else if (wa > 20)  { print "الحكم: الديسك"; exit 1 }
    else if (cpu > 80) { print "الحكم: المعالج"; exit 1 }
    else               { print "الحكم: مفيش ضغط"; exit 0 }
  }'
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ time ./why-slow.sh; echo "rc=$?"
متوسط: us+sy=0% wa=0% si+so=0
الحكم: مفيش ضغط

real	0m5.014s
user	0m0.008s
sys	0m0.005s
rc=0
ali@lab:~$ for i in $(seq "$(nproc)"); do sh -c 'while :; do :; done' & done
ali@lab:~$ ./why-slow.sh; echo "rc=$?"
متوسط: us+sy=100% wa=0% si+so=0
الحكم: المعالج
rc=1
ali@lab:~$ kill $(jobs -p); wait 2>/dev/null; jobs
~~~

**ليه كده:** [[NR > 3]] بيعدّي سطرين العناوين وأول سطر أرقام (المتوسط من وقت التشغيل). أرقام العواميد من سطر العناوين: [[si]] 7 و [[so]] 8 و [[us]] 13 و [[sy]] 14 و [[wa]] 16. الترتيب في الحكم مقصود: الـ swap الأول لأنه بيعمل [[wa]] و CPU عالي كأعراض جانبية. [[exit]] جوه awk هو كود السكربت لأن awk آخر أمر في الـ pipe.

**الغلطة الشائعة:** أرقام العواميد بتختلف بين النسخ: النسخة دي فيها عمود [[gu]] في الآخر، ونسخ قديمة مفيهاش [[st]]. لو هتشغّله على أجهزة مختلفة، دوّر على رقم العمود من سطر العناوين بدل ما تكتبه ثابت.` },
          ],
          mac: ["diff", R`على الماك [[vm_stat 1]] (بالـ pages مش KB، وأعمدة تانية) و [[iostat -w 1]] (نسخة BSD، أعمدة أقل)، و [[top -o cpu]]. والأوضح Activity Monitor.`],
          deep: {
            why: R`«السيرفر بطيء» ممكن يكون ١٠ أسباب، و top لوحده بيوريك البرامج مش نوع الزنقة. vmstat بيدّيك الصورة كلها في سطر كل ثانية، فتعرف تدوّر فين بدل ما تجرّب حلول عشوائية (تزوّد رام والمشكلة ديسك).`,
            how: R`الاتنين بيقروا عدّادات الـ kernel من [[/proc/stat]] و [[/proc/vmstat]] و [[/proc/diskstats]]: أرقام بتزيد من ساعة ما الجهاز قام. وكل ثانية بيطرحوا القراية القديمة من الجديدة ويقسموا على الوقت، فيطلع «في الثانية». عشان كده أول سطر (من غير قراية قبله) هو المتوسط من البداية.

و [[wa]] مش وقت «ضايع» بالظبط: معناه المعالج كان فاضي وفي نفس الوقت فيه عملية مستنية ديسك. ولو المعالج مشغول بحاجة تانية، wa ممكن يبقى صغير والديسك برضه زحمة، عشان كده بص على [[b]] و [[await]] كمان.`,
            when: R`أول دقيقة في أي «الموقع بطيء»: [[vmstat 1]] وانت بتعمل الطلب. VPS بطيء من غير سبب جوه: [[st]]. قاعدة بيانات بطيئة: [[iostat -xz 1]] على ديسكها. وقبل ما تكبّر السيرفر: تعرف تكبّر إيه بالظبط.`,
            mistakes: R`تقرا أول سطر وتبني عليه. وتفتكر [[free]] صغير يعني الرام خلصانة (بص على si و so و available). وتحكم على NVMe من [[%util]] لوحده. وتنسى [[-z]] فتغرق في ديسكات و loop devices واقفة.`
          },
          teach: R`## [[vmstat]] الصورة كلها في سطر كل ثانية، و [[iostat]] الديسك بالتفصيل

[[vmstat]] = virtual memory statistics، و [[iostat]] = input/output statistics. كل الأوامر اتشغّلت في تشغيلة واحدة على أوبونتو 24.04 جوه Docker على VM فيها 16 core، ومعاها حمل معالج وحمل ديسك عملناهم بإيدنا. حمل الرام بس في تشغيلة تانية (container محدود الرام).

---

## ١. [[nproc]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في container أوبونتو 24.04 (Docker على VM فيها 16 core، بعد apt install sysstat fio)
ali@lab:~$ nproc
16
~~~

عدد الـ cores (المنطقية). محتاجه عشان تقارن بيه عمود [[r]].

---

## ٢. [[vmstat 1 5]]

[[1]] كل ثانية، و [[5]] خمس مرات.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ vmstat 1 5
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 6  0      0 13991420  69028 1241072    0    0  7208    39 1546    1  0  1 99  0  0  0
 0  0      0 13990712  69028 1242748    0    0     0     0 1391 2268  0  0 100  0  0  0
 0  0      0 13990712  69028 1242748    0    0     0     0  532  725  0  0 100  0  0  0
 0  0      0 13990712  69028 1242748    0    0     0     0  198  266  0  0 100  0  0  0
 0  0      0 13990712  69028 1242748    0    0     0     0  383  542  0  0 100  0  0  0
~~~

### أول سطر غير الباقي

شوف [[bi 7208]] و [[bo 39]] في السطر الأول وصفر بعده. vmstat بيقرا عدّادات من الـ kernel بتزيد من ساعة ما الجهاز قام. كل سطر بعد الأول = (القراية دي − اللي قبلها) ÷ ثانية. والأول ملوش «قبله»، فهو متوسط من البداية. **تجاهله**.

### المجموعات

السطر الأول في الناتج أسامي مجموعات، والتاني أسامي الأعمدة:

| المجموعة | العمود | معناه | الوحدة |
|---|---|---|---|
| procs | [[r]] | عمليات جاهزة ومستنية المعالج | عدد |
| procs | [[b]] | عمليات مستنية الديسك (blocked) | عدد |
| memory | [[swpd]] | مستخدم من الـ swap | KB |
| memory | [[free]] و [[buff]] و [[cache]] | زي [[free]] (درس free -h) | KB |
| swap | [[si]] و [[so]] | swap in و out: رايح جاي من الـ swap | KB/ثانية |
| io | [[bi]] و [[bo]] | blocks in و out: قراية وكتابة على الديسك | KB/ثانية |
| system | [[in]] و [[cs]] | interrupts و context switches | في الثانية |
| cpu | [[us]] [[sy]] [[id]] [[wa]] [[st]] [[gu]] | user و system و idle و wait و steal و guest | % |

### ونقرا عمود الـ CPU

[[us 0 sy 1 id 99]] يعني المعالج 99% فاضي. [[wa]] وقت كان فاضي ومستني ديسك، و [[st]] (steal) وقت خدته منك VM تانية على نفس السيرفر (مهم على VPS)، و [[gu]] وقت VMs شغالة جوه جهازك.

---

## ٣. [[vmstat -S M 1 5]]

[[-S M]] (scale) الرام بالميجا بدل KB:

~~~text اتشغّل فعلًا (نفس التشغيلة): وفي الخلفية dd بيكتب 3000 ميجا
ali@lab:~$ dd if=/dev/zero of=big bs=1M count=3000 oflag=direct status=none &
ali@lab:~$ vmstat -S M 1 5
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 2  0      0  13661     67   1213    0    0  7029    38 1524    1  0  1 99  0  0  0
 0  0      0  13660     67   1213    0    0     0 3072000 6513 6275  0  2 96  2  0  0
 0  0      0  13660     67   1213    0    0     0   220  294  409  0  0 100  0  0  0
 0  0      0  13660     67   1213    0    0     0     0  259  384  0  0 100  0  0  0
 0  0      0  13660     67   1213    0    0     0     0  234  284  0  0 100  0  0  0
ali@lab:~$ wait; rm big
~~~

[[13661]] ميجا فاضي أسهل في القراية من [[13991420]]. و [[bo 3072000]] في السطر التاني: ده الـ dd (أعمدة io بتفضل KB حتى مع [[-S M]]): 3072000 KB = 3000 ميجا، يعني كل الملف اتكتب في الثانية دي، و [[wa 2]]. بعدها رجع صفر. ديسك VM على SSD سريع جدًا، فمتستغربش أرقام زي دي، وعلى ديسك عادي هتشوف الكتابة موزعة على ثواني كتير.

---

## ٤. نقرا vmstat تحت الحمل

| الحالة | اللي اتحرك |
|---|---|
| ٤ عمليات بتاكل CPU | [[r]] بقى 4، و [[us 25]]: 4 من 16 core = 25% |
| حمل ديسك (fio بيقرا ويكتب عشوائي) | [[bi]] و [[bo]] حوالي 40000 (٤٠ ميجا في الثانية كل واحدة)، و [[sy 6]]، بس [[b 0]] و [[wa 0]]: الـ SSD سريع فمحدش بيستنى. و iostat في نفس اللحظة: [[%util]] 96 و 99.6 |
| رام مش مكفية (container محدود بـ 200 ميجا وبرنامج عايز 600) | [[swpd]] بيزيد كل ثانية لحد 284916، و [[so]] حوالي 30000 (٣٠ ميجا في الثانية رايحة للـ swap)، و [[b 1]] و [[wa]] 3 لـ 5 |

~~~text اتشغّل فعلًا (نفس التشغيلة): ٤ لوبات معالج في الخلفية
ali@lab:~$ for i in 1 2 3 4; do sh -c 'while :; do :; done' & done
ali@lab:~$ vmstat 1 4
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 5  0      0 13988372  69040 1242896    0    0  6859 18681 1533    1  0  1 99  0  0  0
 4  0      0 13987940  69040 1243028    0    0     0     0 1443  118 25  0 75  0  0  0
 4  0      0 13987940  69040 1243028    0    0     0     0 1400  218 25  0 75  0  0  0
 4  0      0 13987436  69040 1243048    0    0     0     0 5545 7424 26  1 73  0  0  0
ali@lab:~$ kill $(jobs -p); wait 2>/dev/null
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة): fio في الخلفية ١٤ ثانية
ali@lab:~$ fio --name=rw --filename=fio.dat --size=512M --rw=randrw --bs=4k --direct=1 --ioengine=libaio --iodepth=4 --time_based --runtime=14 --output=/dev/null &
ali@lab:~$ sleep 3; vmstat 1 4
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 2  0      0 13921572  69064 1311840    0    0  7283 21389 1756    1  1  1 98  0  0  0
 0  0      0 13921572  69064 1311840    0    0 41276 40680 25433 38104  0  6 94  0  0  0
 1  0      0 13921572  69064 1311840    0    0 40404 41396 25674 39303  0  6 94  0  0  0
 1  0      0 13921572  69064 1311840    0    0 41864 40288 25387 38645  0  6 94  0  0  0
ali@lab:~$ iostat -xz 1 3
Linux 6.18.33.2-microsoft-standard-WSL2 (lab) 	12/24/26 	_x86_64_	(16 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.73    0.00    0.68    0.19    0.00   98.40

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
loop0            0.02      0.03     0.00   0.00    0.00     1.50    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.00
loop1            5.32   2255.54     0.00   0.00    3.65   423.77    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.02   0.66
sda              3.92    910.88     2.56  39.52    0.50   232.45    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.15
sdb              0.49     25.60     0.40  44.81    0.41    52.34    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.02
sdc              0.30      7.57     0.00   0.00    0.06    25.31    0.01      0.02     0.00   0.00    6.00     2.00    0.00      0.00     0.00   0.00    0.00     0.00    0.01    7.00    0.00   0.01
sdd            297.30   4501.67    17.99   5.71    0.29    15.14  271.81  21725.42     4.69   1.70    0.81    79.93    0.00      0.00     0.00   0.00    0.00     0.00    1.20    2.98    0.31   3.98
sde              2.11    168.20     0.72  25.46    0.90    79.87    0.39      0.40     0.01   2.86    3.25     1.01    0.03      9.44     0.00   0.00    0.33   273.33    0.05    3.00    0.00   0.05


avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.55    0.00    5.82    0.00    0.00   93.63

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sdd           8844.55  35382.18     0.00   0.00    0.22     4.00 8937.62  35758.42     1.98   0.02    0.14     4.00    0.00      0.00     0.00   0.00    0.00     0.00    1.98    2.50    3.18  96.24


avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.24    0.00    5.94    0.00    0.00   93.82

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sdd           10939.00  43752.00     0.00   0.00    0.19     4.00 10880.00  43520.00     0.00   0.00    0.11     4.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    3.25  99.60


ali@lab:~$ wait; rm fio.dat
~~~

[[%util]] قرّب من 100 والديسك مشغول طول الوقت، بس [[r_await 0.19]] و [[w_await 0.11]]: كل عملية بتخلص في أقل من ملي ثانية. يعني الديسك شغال على الآخر ومحدش مستنيه كتير. على ديسك عادي (HDD) نفس الحمل هيطلّع [[await]] بالعشرات و [[wa]] عالي.

~~~text اتشغّل فعلًا: تشغيلة تانية في container أوبونتو 24.04 بـ --memory 200m --memory-swap 1g
ali@lab:~$ cat /sys/fs/cgroup/memory.max /sys/fs/cgroup/memory.swap.max
209715200
864026624
ali@lab:~$ head -c 600M /dev/zero | tail > /dev/null &
ali@lab:~$ vmstat 1 6
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 3  0      0 13910016  69936 1311472    0    0  7754 18502 3082    2  4  1 95  0  0  0
 1  0  53096 13640900  69936 1311648   68 27044    68 27044 23035 37392  0  8 89  3  0  0
 0  1 117968 13620532  69936 1311648   20 32312    20 32316 46140 85641  0 10 85  4  0  0
 1  1 180024 13596860  69936 1311648    0 30908     0 30908 50883 90339  0  9 86  4  0  0
 5  0 237468 13588548  69936 1311596    0 28648     0 28732 36485 63508  0  7 89  4  0  0
 0  1 284916 13582000  69936 1311596    0 23656     0 23656 38723 69641  0  6 89  5  0  0
ali@lab:~$ wait; echo "exit=$?"
exit=0
ali@lab:~$ vmstat 1 2
procs -----------memory---------- ---swap-- -----io---- -system-- -------cpu-------
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st gu
 1  0    812 13721256  69952 1311604 2364 2745  9034 18660 4955    4  4  1 94  1  0  0
 0  0    812 13723380  69952 1311628    0    0     0     0  178  117  0  0 100  0  0  0
~~~

[[head -c 600M /dev/zero | tail]]: [[tail]] بيحتفظ بآخر سطور، والأصفار مفيهاش ولا سطر جديد، فبيحتفظ بالـ 600 ميجا كلها في الرام. الـ container مسموحله 200 ([[memory.max]] = 209715200)، فالباقي بيروح للـ swap: ده اللي شايفه في [[so]] و [[swpd]].

---

## ٥. [[sudo apt install sysstat]]

[[iostat]] جاي في باكدج اسمه [[sysstat]].

---

## ٦. [[iostat -xz 1 3]]

| الحتة | معناها |
|---|---|
| [[-x]] | extended: كل الأعمدة المهمة |
| [[-z]] | خبّي الديسكات اللي معملتش حاجة |
| [[1 3]] | كل ثانية، ٣ مرات |

~~~text اتشغّل فعلًا (نفس التشغيلة): الديسك هادي
ali@lab:~$ iostat -xz 1 3
Linux 6.18.33.2-microsoft-standard-WSL2 (lab) 	12/24/26 	_x86_64_	(16 CPU)

avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.71    0.00    0.94    0.18    0.00   98.17

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
loop0            0.02      0.03     0.00   0.00    0.00     1.50    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.00
loop1            5.03   2133.17     0.00   0.00    3.65   423.77    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.02   0.62
sda              3.71    861.46     2.42  39.52    0.50   232.45    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.14
sdb              0.46     24.21     0.38  44.81    0.41    52.34    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.02
sdc              0.28      7.16     0.00   0.00    0.06    25.31    0.01      0.02     0.00   0.00    6.00     2.00    0.00      0.00     0.00   0.00    0.00     0.00    0.01    7.00    0.00   0.01
sdd            780.20   6253.58    17.02   2.13    0.24     8.02  758.69  22553.29     4.46   0.58    0.36    29.73    0.00      0.00     0.00   0.00    0.00     0.00    1.16    2.97    0.47   9.06
sde              1.99    159.07     0.68  25.46    0.90    79.87    0.37      0.38     0.01   2.86    3.25     1.01    0.03      8.92     0.00   0.00    0.33   273.33    0.04    3.00    0.00   0.04


avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.00    0.00    0.06    0.00    0.00   99.94

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sdd              0.00      0.00     0.00   0.00    0.00     0.00    1.00     60.00    14.00  93.33    0.00    60.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.00


avg-cpu:  %user   %nice %system %iowait  %steal   %idle
           0.00    0.00    0.00    0.00    0.00  100.00

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sdd              0.00      0.00     0.00   0.00    0.00     0.00    1.00      4.00     0.00   0.00    4.00     4.00    0.00      0.00     0.00   0.00    0.00     0.00    2.00    2.00    0.01   0.40
~~~

[[avg-cpu]] نفس فكرة عمود cpu في vmstat. وتحته سطر لكل ديسك:

| العمود | معناه |
|---|---|
| [[r/s]] و [[w/s]] | عمليات قراية وكتابة في الثانية |
| [[rkB/s]] و [[wkB/s]] | كمية القراية والكتابة |
| [[r_await]] و [[w_await]] | العملية الواحدة بتاخد كام ملي ثانية (هنا [[sdd]]: 0.24 و 0.36) |
| [[aqu-sz]] | average queue size: طول الطابور |
| [[%util]] | الديسك كان مشغول كام % من الوقت |

وبرضه أول تقرير متوسط من البداية. التقارير اللي بعده فيها [[sdd]] بس (كتابة صغيرة: [[w/s 1.00]])، والباقي [[-z]] خبّاهم لأنهم كانوا واقفين.

---

## ٧. [[iostat -xz -d 2 3 nvme0n1]]

[[-d]] (device) الديسكات بس من غير [[avg-cpu]]، و [[2 3]] كل ثانيتين ٣ مرات، و [[nvme0n1]] اسم ديسك واحد. اسم ديسكك من [[lsblk]]. هنا خدنا أول ديسك في ناتج iostat بـ [[awk]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ lsblk -d -o NAME,SIZE,TYPE
NAME    SIZE TYPE
loop0 745.3M loop
loop1 726.9M loop
sda   356.9M disk
sdb   159.4M disk
sdc       4G disk
sdd       1T disk
sde     141M disk
ali@lab:~$ d=$(iostat -xz -d | awk '/^(sd|vd|nvme)/ {print $1; exit}'); echo $d
sda
ali@lab:~$ iostat -xz -d 2 2 $d
Linux 6.18.33.2-microsoft-standard-WSL2 (lab) 	12/24/26 	_x86_64_	(16 CPU)

Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sda              3.67    852.04     2.40  39.52    0.50   232.45    0.00      0.00     0.00   0.00    0.00     0.00    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.00   0.14


Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
~~~

سطر [[sda]] بس، والتقرير التاني عناوين من غير ولا سطر: [[sda]] مكانش بيعمل حاجة في الثانيتين دول، و [[-z]] خبّاه.

---

| لو شفت | الزنقة في |
|---|---|
| [[r]] أكبر من [[nproc]] و [[us]] + [[sy]] قريب من 100 | المعالج: فيه بروسيسز أكتر من الـ cores مستنية دورها والـ CPU مشغول على الآخر |
| [[si]] و [[so]] مش صفر | الرام: خلصت والنظام بينقل حاجات من وإلى الـ swap على الديسك |
| [[b]] مش صفر و [[wa]] و [[await]] عاليين | الديسك: البروسيسز واقفة مستنية الديسك يخلّص قراية أو كتابة |
| كله هادي | الشبكة أو حاجة برّه (قاعدة بيانات، API) |

> على الماك [[vm_stat 1]] و [[iostat -w 1]] بأعمدة مختلفة (من الـ man pages). وعلى ويندوز Task Manager ← Performance، أو [[Get-Counter '\Processor(_Total)\% Processor Time']] في PowerShell.

## الخلاصة

[[vmstat 1]] وتجاهل أول سطر: [[r]] للمعالج، و [[si]]/[[so]] للرام، و [[b]]/[[wa]] للديسك. ولو الديسك، [[iostat -xz 1]] يقولك أنهي ديسك وقد إيه بطيء.`,
          lines: [
            R`عدد الـ cores، عشان تقارن بيه عمود r.`,
            R`أول رقم ([[1]]) كل قد إيه يطبع بالثواني، والتاني ([[5]]) كام مرة. تجاهل أول سطر، لأنه متوسط من ساعة ما الجهاز اشتغل مش اللي بيحصل دلوقتي.`,
            R`نفس الكلام والرام بالميجا.`,
            R`[[iostat]] مش متسطب افتراضيًا، وبييجي في باكدج اسمها [[sysstat]] (معاه أدوات تانية زي [[mpstat]] و [[sar]]). اسم الباكدج غير اسم الأمر، فلو كتبت [[apt install iostat]] مش هيلاقيه.`,
            R`تفاصيل كل ديسك شغال ([[-x]] و [[-z]]) كل ثانية، ٣ مرات.`,
            R`ديسك واحد بس ([[-d]] من غير جزء المعالج)، كل ثانيتين.`
          ],
          sol: R`كل الأرقام من تشغيلة واحدة في container أوبونتو 24.04 على VM فيها 16 core (والرام من تشغيلة تانية محدودة)، والنواتج كاملة في الشرح خطوة بخطوة:
هادي: [[r 0 b 0 ... si 0 so 0 bi 0 bo 0 ... us 0 sy 0 id 100 wa 0]].
٤ عمليات بتاكل CPU: [[r]] بقى 4 و [[us 25 sy 0 id 75]] (4 من 16 core = 25%).
حمل ديسك (fio بيقرا ويكتب عشوائي): [[bi]] و [[bo]] حوالي 40000 و [[sy 6]]، و [[b 0]] و [[wa 0]]. و [[iostat -xz 1]] في نفس الوقت على [[sdd]]: [[r/s 10939.00]] و [[w/s 10880.00]] و [[r_await 0.19]] و [[w_await 0.11]] و [[aqu-sz 3.25]] و [[%util 99.60]]: الديسك مشغول على الآخر بس كل عملية بتخلص في أقل من ملي (SSD)، فمفيش [[%iowait]].
رام مش مكفية (container محدود بـ 200 ميجا وبرنامج عايز 600): [[so]] حوالي 30000 و [[swpd]] وصل 284916 في ٥ ثواني، و [[b 1]] و [[wa]] 3 لـ 5، مع إن [[us]] صفر.

ولو [[iostat]] قالك command not found، سطّب [[sysstat]]. ولو اسم الديسك مش [[nvme0n1]] عندك، [[lsblk]] يقولك اسمه.`
        },
        {
          cmd: "ffmpeg",
          title: "حوّل وصغّر وقص الفيديو والصوت",
          desc: R`[[ffmpeg]] بيعمل أي حاجة تقريبًا في الفيديو والصوت من الترمنال: يحوّل من صيغة لصيغة، ويصغّر الحجم، ويطلّع الصوت، ويقص جزء، ويغيّر المقاس، ويعمل GIF. ومعاه [[ffprobe]] اللي بيقولك الملف جواه إيه. وبرامج فيديو كتير بتستخدمه من جوه.

التسطيب: أوبونتو وديبيان [[sudo apt install ffmpeg]]. فيدورا: [[sudo dnf install ffmpeg]] بعد ما تفعّل RPM Fusion (اللي في repo فيدورا الرسمي اسمه [[ffmpeg-free]] ومن غير بعض الـ codecs زي H.264). الماك [[brew install ffmpeg]]، وويندوز [[winget install Gyan.FFmpeg]].

الشكل: [[-i]] الملف الداخل، وآخر حاجة الملف الخارج، وامتداده بيحدد النوع. وفي النص الإعدادات: [[-c:v]] الـ codec بتاع الفيديو و [[-c:a]] بتاع الصوت، و [[copy]] يعني انسخه زي ما هو من غير ما تعيد ضغطه (لحظي ومن غير ما الجودة تقل). و [[-y]] يكتب فوق الملف الخارج من غير سؤال، ومن غيرها بيسأل [[Overwrite? [y/N]]]. و [[-hide_banner]] يخبي معلومات النسخة الطويلة.

التحويل والضغط: [[ffmpeg -i in.mov out.mp4]] بيختار H.264 و AAC لوحده. وللضغط: [[-c:v libx264 -crf 28 -preset slow]]:
• [[-crf]] الجودة من 0 (من غير فقد) لـ 51، والافتراضي 23. وكل +6 تقريبًا نص الحجم، و 18 قريب من الأصل للعين، و 28 كويس للواتساب والإيميل.
• [[-preset]] من [[ultrafast]] لـ [[veryslow]]: الأبطأ بيطلّع ملف أصغر بنفس الجودة.
• [[-b:a 128k]] جودة الصوت.
جربت على فيديو تجربة 1080p عشر ثواني: الأصل 117 ميجا، والتحويل العادي 8.6 ميجا، و [[crf 28 slow]] طلع 3.6 ميجا.

الصوت: [[-vn]] (no video) شيل الفيديو. و [[-c:a copy audio.m4a]] بيطلّعه زي ما هو (AAC جوه m4a)، و [[-c:a libmp3lame -q:a 2]] يحوّله mp3 بجودة عالية ([[-q:a]] من 0 الأحسن لـ 9).

القص: [[-ss 00:01:30 -to 00:02:00]] من دقيقة ونص لدقيقتين، و [[-c copy]] من غير إعادة ضغط. المشكلة: الفيديو المضغوط فيه «keyframes» كل كام ثانية، وباقي الفريمات مجرد فروق عنها، فالنسخ من غير ضغط لازم يبدأ من keyframe. جربت قص من 2.5 لـ 6 ثواني بـ [[-c copy]] وأقرب keyframe قبله كان عند الصفر، فالملف طلع فيه 182 فريم بدل 105، والمشغّل يا إما بيخفي الزيادة يا إما بيعرض صورة واقفة في الأول. لو محتاج دقة: شيل [[-c copy]] وسيبه يعيد الضغط (أبطأ بس مظبوط على الفريم).

المقاس: [[-vf scale=1280:-2]]: [[-vf]] (video filter)، و 1280 العرض، و [[-2]] الطول يتحسب بنفس النسبة ويتقرّب لرقم زوجي، لأن H.264 لازم أبعاده زوجية. و [[-1]] ممكن يطلّع رقم فردي ويفشل بـ [[width not divisible by 2]] (جربتها بعرض 1001).

الـ GIF: [[fps=10]] فريمات أقل، و [[palettegen]] و [[paletteuse]] بيعملوا ألوان مخصوصة للفيديو ده (الـ GIF فيه 256 لون بس) فيطلع أنضف بكتير، و [[split]] بيعمل نسختين من الفيديو للخطوتين، و [[-loop 0]] يتكرر على طول، و [[-t 3]] مدة 3 ثواني.

[[ffprobe in.mov]] بيطبع المدة والـ bitrate وكل stream: [[Video: h264 ... 1920x1080 ... 30 fps]] و [[Audio: aac ...]]. و [[-v error -show_entries format=duration,size -of default=nw=1]] قيم بس للسكربتات. ولو هتحوّل فولدر كامل، نفس فكرة لوب «convert-all.sh».`,
          example: R`sudo apt install ffmpeg
ffprobe -hide_banner in.mov
ffmpeg -i in.mov out.mp4
ffmpeg -i in.mov -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 128k small.mp4
ffmpeg -i out.mp4 -vn -c:a copy audio.m4a
ffmpeg -i out.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3
ffmpeg -ss 00:01:30 -to 00:02:00 -i out.mp4 -c copy clip.mp4
ffmpeg -i out.mp4 -vf scale=1280:-2 -c:a copy out-720p.mp4
ffmpeg -ss 5 -t 3 -i out.mp4 -vf "fps=10,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 clip.gif
ffprobe -v error -show_entries format=duration,size -of default=nw=1 small.mp4`,
          try: R`لو معندكش فيديو، اعمل واحد تجربة: [[ffmpeg -f lavfi -i testsrc2=duration=10:size=1920x1080:rate=30 -f lavfi -i sine=frequency=440:duration=10 -c:v libx264 -c:a aac -shortest in.mov]]. بعدين جرّب كل سطر في المثال وقارن الأحجام بـ [[ls -lh]]، وشغّل الـ GIF في المتصفح.`,
          ref: [
            { t: R`ffmpeg documentation`, url: "https://ffmpeg.org/ffmpeg.html" },
            { t: R`ffmpeg filters`, url: "https://ffmpeg.org/ffmpeg-filters.html" },
            { t: R`ffprobe`, url: "https://ffmpeg.org/ffprobe.html" },
          ],
          pre: [
            { to: "bash/for", why: R`تحويل فولدر كامل بلوب` },
          ],
          practice: [
            { lvl: 'سريع', t: R`اعمل فيديو تجربة ١٠ ثواني بأمر الـ [[testsrc2]] اللي في الـ try، وبعدين اعرف مدته كرقم بس: [[ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mov]].`, done: R`بيطبع رقم واحد بس في سطر لوحده (المدة بالثواني بكسور، حوالي 10)، من غير كل البيانات اللي ffprobe بيطبعها عادةً، فتقدر تحطه في متغير في سكربت: [[d=$(ffprobe ...)]].`, sol: R`~~~bash
ffmpeg -v error -y -f lavfi -i testsrc2=duration=10:size=1920x1080:rate=30 -f lavfi -i sine=frequency=440:duration=10 -c:v libx264 -c:a aac -shortest in.mov
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mov
d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mov); echo "المدة: $d"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في Git Bash على ويندوز (ffmpeg 9.0.2، في فولدر فاضي)
$ ffmpeg -v error -y -f lavfi -i testsrc2=duration=10:size=1920x1080:rate=30 -f lavfi -i sine=frequency=440:duration=10 -c:v libx264 -c:a aac -shortest in.mov
$ ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mov
10.000000
$ d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mov); echo "المدة: $d"
المدة: 10.000000
~~~

**ليه كده:** [[-v error]] بيسكّت كل حاجة غير الأخطاء. [[-show_entries format=duration]] حقل واحد من قسم format. [[-of default=nw=1:nk=1]]: [[nw]] (noprint_wrappers) من غير «[FORMAT]» حواليه، و [[nk]] (nokey) القيمة من غير [[duration=]]. فالناتج رقم بس ينفع في متغير.

**الغلطة الشائعة:** تقرا المدة من [[ffmpeg -i in.mov 2>&1 | grep Duration]]: شكلها [[00:00:10.00]] ومحتاج تحوّلها، وشكل الناتج بيتغير بين النسخ.` },
            { lvl: 'تطبيق', t: R`قص ٥ ثواني من الثانية ٣ بطريقتين: [[ffmpeg -ss 3 -t 5 -i in.mov -c copy clipc.mov]] (من غير encode) و [[ffmpeg -ss 3 -t 5 -i in.mov clipr.mp4]] (بـ encode)، وقارن المدة بـ ffprobe والوقت اللي كل واحد أخده.`, done: R`الاتنين حوالي ٥ ثواني، بس [[-c copy]] خلص في لحظة لأنه بينسخ من غير ما يفك الفيديو، وأوله بيتحرك لأقرب keyframe فممكن يبدأ أبدر أو يطلع مختلف شوية. اللي بـ encode أبطأ بس بيبدأ في المكان اللي طلبته بالظبط.`, sol: R`~~~bash
time ffmpeg -v error -y -ss 3 -t 5 -i in.mov -c copy clipc.mov
time ffmpeg -v error -y -ss 3 -t 5 -i in.mov clipr.mp4
for f in clipc.mov clipr.mp4; do echo "$f $(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 $f)"; done
ffprobe -v error -select_streams v:0 -skip_frame nokey -show_entries frame=pts_time -of default=nw=1:nk=1 in.mov
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ time ffmpeg -v error -y -ss 3 -t 5 -i in.mov -c copy clipc.mov

real	0m0.073s
user	0m0.015s
sys	0m0.000s
$ time ffmpeg -v error -y -ss 3 -t 5 -i in.mov clipr.mp4

real	0m1.365s
user	0m0.000s
sys	0m0.015s
$ for f in clipc.mov clipr.mp4; do echo "$f $(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 $f)"; done
clipc.mov 5.066667
clipr.mp4 5.000000
$ ffprobe -v error -select_streams v:0 -skip_frame nokey -show_entries frame=pts_time -of default=nw=1:nk=1 in.mov
0.000000
8.333333
$ for f in clipc.mov clipr.mp4; do echo "$f $(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 $f) packets"; done; ls -lh clipc.mov clipr.mp4 | awk "{print \$5, \$9}"
clipc.mov 242 packets
clipr.mp4 150 packets
6.3M clipc.mov
3.7M clipr.mp4
~~~

**ليه كده:** [[-c copy]] بينسخ الـ packets زي ما هي من غير فك وتركيب، فخلص في 0.07 ثانية بدل 1.4. بس الفيديو المضغوط مينفعش يبدأ غير من keyframe، والـ keyframes في الملف ده عند 0 و 8.33 بس (آخر أمر). فالنسخة بـ copy بدأت فعلًا من 0 ومعاها علامة «اعرض من 3»، ومدتها 5.07، وفيها 242 كادر بدل 150 (اتعدّوا بـ [[-count_packets]])، وحجمها 6.3M مقابل 3.7M. اللي بـ encode مظبوط بالكادر (5.000).

**الغلطة الشائعة:** تقص بـ [[-c copy]] وتبعت المقطع لحد يرفعه على موقع بيتجاهل العلامة دي: يلاقي ٣ ثواني زيادة في الأول أو صورة واقفة.` },
            { lvl: 'تحدي', t: R`[[to720.sh]] بيلف على كل [[*.mov]] في الفولدر، ويحوّل كل واحد لـ [[NAME-720p.mp4]] بـ [[-vf scale=-2:720]]، ويتعدّى الملفات اللي اتحوّلت قبل كده، ويكتب لوج.`, done: R`[[ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 in-720p.mp4]] بيطبع 720. التشغيل التاني بيطبع «موجود، هعدّيه» لكل ملف وبيخلص في ثانية. وملف [[.mov]] بايظ بيتكتب في اللوج والسكربت بيكمّل على الباقي.`, sol: R`~~~bash to720.sh
#!/usr/bin/env bash
# to720.sh: كل *.mov في الفولدر لـ NAME-720p.mp4، ويعدّي اللي اتعمل، ولوج
log=to720.log
shopt -s nullglob
for f in *.mov; do
  out="$__{f%.mov}-720p.mp4"
  if [[ -s "$out" ]]; then
    echo "موجود، هعدّيه: $out"
    continue
  fi
  if ffmpeg -v error -nostdin -y -i "$f" -vf scale=-2:720 -c:v libx264 -crf 23 -c:a aac "$out.tmp.mp4" 2>> "$log"; then
    mv "$out.tmp.mp4" "$out"
    echo "$(date '+%F %T') OK $f -> $out" | tee -a "$log"
  else
    rm -f "$out.tmp.mp4"
    echo "$(date '+%F %T') FAIL $f" | tee -a "$log"
  fi
done
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة): a.mov و "b c.mov" نسخ من in.mov، و broken.mov أول 5000 بايت منه
$ cp in.mov a.mov; cp in.mov "b c.mov"; head -c 5000 in.mov > broken.mov; rm -f in.mov clipc.mov
$ time bash to720.sh
2026-12-24 10:17:23 OK a.mov -> a-720p.mp4
2026-12-24 10:17:25 OK b c.mov -> b c-720p.mp4
2026-12-24 10:17:25 FAIL broken.mov

real	0m3.031s
user	0m0.151s
sys	0m0.060s
$ ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 a-720p.mp4
720
$ time bash to720.sh
موجود، هعدّيه: a-720p.mp4
موجود، هعدّيه: b c-720p.mp4
2026-12-24 10:17:25 FAIL broken.mov

real	0m0.153s
user	0m0.045s
sys	0m0.060s
$ head -3 to720.log
2026-12-24 10:17:23 OK a.mov -> a-720p.mp4
2026-12-24 10:17:25 OK b c.mov -> b c-720p.mp4
[in#0 @ 000001ee1d8e31c0] moov atom not found
~~~

**ليه كده:** [[scale=-2:720]] الارتفاع 720 والعرض يتحسب بنفس النسبة ويتقرّب لرقم زوجي ([[-2]]، لأن h264 محتاج أبعاد زوجية). [[-nostdin]] مهم جوه لوب: من غيره ffmpeg بيقرا من الـ stdin ويبوّظ اللوب. الكتابة في [[.tmp.mp4]] وبعدين [[mv]]، فتحويل اتقطع ميتحسبش «موجود». و [[nullglob]] لو مفيش [[.mov]] اللوب ميلفّش على الكلمة [[*.mov]] نفسها. الملف البايظ: أخطاء ffmpeg في اللوج ([[moov atom not found]]) والسكربت كمّل.

**الغلطة الشائعة:** [[-vf scale=1280:720]] ثابت: فيديو موبايل طولي (1080×1920) هيتمط ويتشوّه.` },
          ],
          mac: ["both", R`[[brew install ffmpeg]] ونفس الأوامر بالظبط. وعلى ويندوز [[winget install Gyan.FFmpeg]] وبعدين افتح ترمنال جديد عشان الـ PATH يتحدّث.`],
          deep: {
            why: R`فيديو من الموبايل حجمه 500 ميجا ومحتاج تبعته، أو شرح متسجّل محتاج تقص أوله، أو فيديو لموقعك محتاج نسخة 720p أصغر، أو صوت محاضرة من فيديو. برامج الواجهة بتعمل ده بس ببطء وواحد واحد، و ffmpeg بيعمله بأمر واحد تقدر تحطه في سكربت على فولدر كامل أو على السيرفر.`,
            how: R`ملف الفيديو «container» (mp4 أو mov أو mkv) جواه streams: فيديو مضغوط بـ codec (H.264 أو H.265 أو VP9) وصوت (AAC أو MP3 أو Opus). ffmpeg بيفك الـ container، ويفك ضغط كل stream (decode)، ويعدّي الفريمات على الفلاتر (scale و fps)، ويضغطها تاني (encode)، ويحطها في container جديد. و [[copy]] بيتخطى الفك والضغط: بينقل البيانات المضغوطة زي ما هي، عشان كده سريع جدًا بس مينفعش معاه فلاتر ولا قص على فريم مش keyframe.

و [[-crf]] بيقول للـ encoder «حافظ على جودة ثابتة» بدل «حجم ثابت»، فالمشاهد البسيطة تاخد بيانات أقل والمعقدة أكتر.`,
            when: R`تصغير فيديو قبل ما تبعته أو ترفعه. قص من غير إعادة ضغط لتسجيل طويل. استخراج صوت لـ podcast أو تفريغ. نسخ بأحجام مختلفة لموقع. GIF لـ README أو issue. و [[ffprobe]] في سكربت يتأكد إن الملف المرفوع فيديو فعلًا ومدته أقل من حد معين.`,
            mistakes: R`[[-c copy]] مع [[-vf]] (الفلتر محتاج re-encode، فهيقولك error). والقص بـ copy وتستغرب البداية الواقفة. و [[scale=1280:-1]] فيطلع رقم فردي ويفشل. وترتيب الـ options: اللي قبل [[-i]] بيخص الملف الداخل واللي بعده للخارج. و ffmpeg جوه لوب [[while read]]: بياكل الـ stdin، فاستخدم [[-nostdin]].`
          },
          teach: R`## [[ffmpeg]]: ملف داخل، شوية إعدادات، ملف خارج

كل أوامر ffmpeg ليها نفس الهيكل:

~~~text
ffmpeg  [إعدادات الداخل]  -i in.mov  [إعدادات الخارج]  out.mp4
~~~

اللي قبل [[-i]] بيخص الملف الداخل، واللي بعده بيخص الخارج، وآخر كلمة اسم الملف الخارج وامتداده بيحدد نوعه. كل الأوامر اتشغّلت بـ ffmpeg 6.1.1 على أوبونتو 24.04 جوه Docker، على فيديو تجربة دقيقتين 1920x1080 اتعمل بـ [[testsrc2]] (فيديو اختبار ملوّن بيتحرك جاي مع ffmpeg، زي اللي في «جرّب»).

---

## ١. [[sudo apt install ffmpeg]]

بيسطّب [[ffmpeg]] و [[ffprobe]] مع بعض. اتأكد:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في container أوبونتو 24.04 (ffmpeg 6.1.1 من apt، في فولدر ~/v فيه in.mov دقيقتين اتعمل بـ testsrc2 و sine)
ali@lab:~/v$ ffmpeg -version | head -1
ffmpeg version 6.1.1-3ubuntu5 Copyright (c) 2000-2023 the FFmpeg developers
~~~

---

## ٢. [[ffprobe -hide_banner in.mov]]

[[ffprobe]] بيقرا الملف ويوصفه من غير ما يغيّر حاجة. و [[-hide_banner]] بيخفي سطور النسخة والـ libraries الطويلة.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffprobe -hide_banner in.mov
Input #0, mov,mp4,m4a,3gp,3g2,mj2, from 'in.mov':
  Metadata:
    major_brand     : qt
    minor_version   : 512
    compatible_brands: qt
    encoder         : Lavf60.16.100
  Duration: 00:02:00.00, start: 0.000000, bitrate: 9780 kb/s
  Stream #0:0[0x1]: Video: h264 (High) (avc1 / 0x31637661), yuv420p(progressive), 1920x1080 [SAR 1:1 DAR 16:9], 9067 kb/s, 30 fps, 30 tbr, 15360 tbn (default)
    Metadata:
      handler_name    : VideoHandler
      vendor_id       : FFMP
      encoder         : Lavc60.31.102 libx264
  Stream #0:1[0x2]: Audio: pcm_s16le (sowt / 0x74776F73), 44100 Hz, mono, s16, 705 kb/s (default)
    Metadata:
      handler_name    : SoundHandler
      vendor_id       : [0][0][0][0]
~~~

| الحتة | معناها |
|---|---|
| [[Duration: 00:02:00.00]] | المدة: دقيقتين |
| [[bitrate: 9780 kb/s]] | كام كيلوبت في الثانية للملف كله. الحجم ≈ bitrate × المدة |
| [[Stream #0:0]] | أول stream (العد من صفر): الفيديو |
| [[h264 (High)]] | الـ codec: طريقة ضغط الفيديو |
| [[1920x1080]] | العرض × الطول |
| [[30 fps]] | frames per second |
| [[Stream #0:1]] | التاني: الصوت |
| [[pcm_s16le]] | صوت من غير ضغط خالص، عشان كده 705 kb/s |
| [[44100 Hz, mono]] | عيّنات في الثانية، وقناة واحدة |

يعني الملف «container» (mov) جواه streams، وكل stream مضغوط بـ codec.

---

## ٣. [[ffmpeg -i in.mov out.mp4]]

من غير أي إعدادات، ffmpeg بيختار لـ mp4 الافتراضي: فيديو H.264 بـ [[libx264]] وصوت [[aac]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ SECONDS=0; ffmpeg -nostdin -i in.mov out.mp4 2>&1 | grep "kb/s:"; echo "took $__{SECONDS}s"
[libx264 @ 0x58e9bfb48600] kb/s:5584.61
took 28s
ali@lab:~/v$ ffprobe -v error -show_entries stream=codec_name,codec_type -of csv=p=0 out.mp4
h264,video
aac,audio
~~~

وفي الآخر بيطبع ملخص، وأهم رقم فيه:

سطر [[kb/s:5584.61]] ده الـ bitrate اللي طلع للفيديو. و [[took 28s]]: ٢٨ ثانية لفيديو دقيقتين ([[SECONDS]] متغير في bash بيعد الثواني من آخر مرة اتصفّر فيها).

---

## ٤. [[ffmpeg -i in.mov -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 128k small.mp4]]

| الحتة | معناها |
|---|---|
| [[-c:v libx264]] | codec الفيديو ([[:v]] = video): H.264 |
| [[-crf 28]] | constant rate factor: الجودة. 0 من غير فقد، 23 الافتراضي، 51 أوحش. أكبر = أصغر حجم |
| [[-preset slow]] | خد وقتك في الضغط، فالملف يصغر بنفس الجودة |
| [[-c:a aac]] | codec الصوت ([[:a]] = audio) |
| [[-b:a 128k]] | bitrate الصوت: 128 كيلوبت في الثانية |

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -i in.mov -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 128k small.mp4 2>&1 | grep "kb/s:"
[libx264 @ 0x5f8b88b1b6c0] kb/s:2646.37
~~~

الـ bitrate نزل من 5584 لـ 2646، تقريبًا النص.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ls -l in.mov out.mp4 small.mp4 | awk "{print \$5, \$9}"
146707157 in.mov
84936081 out.mp4
41746766 small.mp4
~~~

[[out.mp4]] صغر لحوالي ٥٨٪ من الأصل بس (من 147 لـ 85 ميجا) لأن [[testsrc2]] فيه حركة وتفاصيل في كل فريم وده أصعب حاجة تتضغط. وكمان [[in.mov]] نفسه مضغوط بـ H.264 جودة عالية ([[-crf 18]])، فمفيش «هوا» كتير يتشال. الفرق الكبير بيبان لما الأصل bitrate عالي جدًا (زي تسجيل شاشة أو كاميرا من غير ضغط):

~~~text اتشغّل فعلًا: تشغيلة تانية في Git Bash على ويندوز (ffmpeg 9.0.2): ١٠ ثواني lossless بـ -qp 0، وبعدين التحويل الافتراضي
$ ffmpeg -v error -y -f lavfi -i testsrc2=duration=10:size=1920x1080:rate=30 -c:v libx264 -qp 0 raw.mkv
$ ffmpeg -v error -y -i raw.mkv out.mp4
$ ls -l raw.mkv out.mp4 | awk "{print \$5, \$9}"
7961145 out.mp4
30879967 raw.mkv
~~~

من 30.9 ميجا لـ 8 ميجا، حوالي الربع.

---

## ٥. [[ffmpeg -i out.mp4 -vn -c:a copy audio.m4a]]

[[-vn]] (video no): متطلّعش فيديو. و [[-c:a copy]]: الصوت انسخه زي ما هو من غير ما تفكه وتضغطه تاني. فالصوت AAC اتحط في [[m4a]] (الـ container بتاع AAC):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -v error -i out.mp4 -vn -c:a copy audio.m4a; ffprobe -v error -show_entries stream=codec_name -of csv=p=0 audio.m4a
aac
ali@lab:~/v$ ffmpeg -nostdin -v error -i out.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3; ls -l audio.m4a audio.mp3 | awk "{print \$5, \$9}"
1060742 audio.m4a
591004 audio.mp3
~~~

[[copy]] لحظي، ومفيش خسارة في الجودة.

## ٦. [[ffmpeg -i out.mp4 -vn -c:a libmp3lame -q:a 2 audio.mp3]]

هنا محتاج تحويل فعلًا (AAC لـ MP3)، فـ [[libmp3lame]] الـ encoder بتاع mp3، و [[-q:a 2]] (quality) جودة متغيرة من 0 (الأحسن) لـ 9. والحجم: [[audio.mp3]] = 591004 بايت قصاد [[audio.m4a]] = 1060742.

---

## ٧. [[ffmpeg -ss 00:01:30 -to 00:02:00 -i out.mp4 -c copy clip.mp4]]

[[-ss]] (seek start) و [[-to]] قبل [[-i]]، يعني بيخصوا الداخل: ابدأ القراية من 1:30 لحد 2:00. و [[-c copy]] الفيديو والصوت من غير إعادة ضغط.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -v error -ss 00:01:30 -to 00:02:00 -i out.mp4 -c copy clip.mp4
ali@lab:~/v$ ffprobe -v error -select_streams v -show_entries stream=nb_frames:format=duration -of default=nw=1 clip.mp4
nb_frames=1100
duration=30.000000
~~~

30 ثانية × 30 fps = 900 فريم، بس الملف فيه 1100. ليه؟

### الـ keyframes

الفيديو المضغوط فيه فريمات كاملة (keyframes) كل شوية، والباقي «الفرق عن اللي قبله». [[copy]] مينفعش يبدأ من نص الفرق، لازم يبدأ من keyframe. سألنا ffprobe الـ keyframes فين في [[out.mp4]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of default=nw=1:nk=1 out.mp4 | xargs printf '%g '; echo
0 8.33333 16.6667 25 33.3333 41.6667 50 58.3333 66.6667 75 83.3333 91.6667 100 108.333 116.667
~~~

أقرب keyframe قبل 90 هو 83.33، يعني 6.67 ثانية زيادة = 200 فريم. المشغّل بيخفيهم أو بيعرض صورة واقفة في الأول. لو محتاج القص مظبوط: شيل [[-c copy]].

---

## ٨. [[ffmpeg -i out.mp4 -vf scale=1280:-2 -c:a copy out-720p.mp4]]

[[-vf]] (video filter) عدّي الفريمات على فلتر. [[scale=1280:-2]] العرض 1280، والطول [[-2]] = احسبه بنفس النسبة وقرّبه لرقم زوجي (H.264 محتاج أبعاد زوجية):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -v error -i out.mp4 -vf scale=1280:-2 -c:a copy out-720p.mp4; ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 out-720p.mp4
1280,720
~~~

1920 → 1280 يعني × ⅔، و 1080 × ⅔ = 720. و [[-c:a copy]] الصوت زي ما هو.

والفلتر محتاج يفك الفريمات، فمينفعش مع [[-c copy]] للفيديو. جربناها:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -v error -i out.mp4 -vf scale=1280:-2 -c copy bad.mp4; echo "exit=$?"
[vost#0:0/copy @ 0x5a11b8efcb80] Filtergraph 'scale=1280:-2' was specified, but codec copy was selected. Filtering and streamcopy cannot be used together.
Error opening output file bad.mp4.
Error opening output files: Function not implemented
exit=218
~~~

---

## ٩. الـ GIF

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffmpeg -nostdin -v error -ss 5 -t 3 -i out.mp4 -vf "fps=10,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 clip.gif
ali@lab:~/v$ ffprobe -v error -count_frames -show_entries stream=width,height,nb_read_frames -of default=nw=1 clip.gif; ls -l clip.gif | awk "{print \$5}"
width=480
height=270
nb_read_frames=30
459601
~~~

[[-ss 5]] ابدأ من الثانية 5، و [[-t 3]] (time) خد 3 ثواني. والفلتر سلسلة، كل حتة مفصولة بـ [[,]]، والـ [[;]] بتبدأ فرع جديد:

| الحتة | بتعمل |
|---|---|
| [[fps=10]] | 10 فريمات في الثانية بدل 30 |
| [[scale=480:-1:flags=lanczos]] | عرض 480، والطول بالنسبة ([[-1]] تمام هنا لأن GIF مش محتاج زوجي)، و [[lanczos]] طريقة تصغير أنضف |
| [[split[a][b]]] | اعمل نسختين من الفيديو اسمهم a و b |
| [[[a]palettegen[p]]] | من a اعمل لستة أحسن 256 لون للفيديو ده، واسمها p |
| [[[b][p]paletteuse]] | لوّن b بالـ palette دي |

و [[-loop 0]] يتكرر على طول.

3 ثواني × 10 = 30 فريم، و 270 = 1080 × (480 ÷ 1920). والحجم 459601 بايت (حوالي 450 كيلو لـ ٣ ثواني).

---

## ١٠. [[ffprobe -v error -show_entries format=duration,size -of default=nw=1 small.mp4]]

للسكربتات: [[-v error]] متطبعش غير الأخطاء، و [[-show_entries format=duration,size]] القيمتين دول بس من قسم format، و [[-of default=nw=1]] (output format، no wrappers) من غير [[[FORMAT]]] حواليهم:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/v$ ffprobe -v error -show_entries format=duration,size -of default=nw=1 small.mp4
duration=120.000000
size=41746766
~~~

---

| عايز | المفتاح |
|---|---|
| تعرف الملف جواه إيه | [[ffprobe]] |
| تصغّر | [[-crf]] أكبر و [[-preset slow]] |
| من غير إعادة ضغط | [[-c copy]] (ومن غير فلاتر) |
| الصوت بس | [[-vn]] |
| تقص | [[-ss]] و [[-to]] أو [[-t]] |
| مقاس | [[-vf scale=W:-2]] |

> على الماك [[brew install ffmpeg]] وعلى ويندوز [[winget install Gyan.FFmpeg]]، والأوامر نفسها بالظبط (من الـ docs). بس في PowerShell حط الفلتر الطويل بين single quotes.

## الخلاصة

[[-i]] الداخل، وآخر كلمة الخارج، و [[:v]] و [[:a]] للفيديو والصوت. [[copy]] سريع ومن غير خسارة، بس مينفعش معاه فلتر ولا قص مظبوط.`,
          lines: [
            R`بيسطّب [[ffmpeg]] من مستودعات أوبونتو، ومعاه [[ffprobe]] في نفس الباكدج. الأول بيحوّل ويقص، والتاني بيقرا معلومات الملف بس.`,
            R`الملف جواه إيه: المدة والـ codecs والمقاس.`,
            R`حوّله mp4 بالإعدادات الافتراضية (H.264 و AAC).`,
            R`صغّره: جودة 28، وضغط أبطأ وأصغر، وصوت 128k.`,
            R`طلّع الصوت زي ما هو من غير فيديو ([[-vn]]).`,
            R`[[-vn]] من غير فيديو، و [[-c:a libmp3lame]] اضغط الصوت mp3، و [[-q:a 2]] جودة متغيّرة عالية (الرقم الأصغر جودة أعلى وحجم أكبر). mp3 بيشتغل على أي جهاز تقريبًا.`,
            R`قص من 1:30 لـ 2:00 من غير إعادة ضغط (بيبدأ من أقرب keyframe).`,
            R`صغّر المقاس لعرض 1280، والطول بالنسبة ورقم زوجي.`,
            R`GIF لـ 3 ثواني من الثانية 5: 10 فريمات في الثانية، وعرض 480، وألوان مخصوصة، ويتكرر.`,
            R`[[-v error]] بيخفي كل الكلام غير الأخطاء، و [[-show_entries format=duration,size]] بيطلب المدة والحجم بس، و [[-of default=nw=1]] بيشيل سطور FORMAT اللي بتلف الناتج، فكل قيمة بتطلع في سطر لوحدها زي [[duration=12.5]]. سهل يتقري في سكربت.`
          ],
          sol: R`كل الأرقام من تشغيلة واحدة في container أوبونتو 24.04 (ffmpeg 6.1.1)، على [[in.mov]] دقيقتين 1920x1080 (H.264 بـ [[-crf 18]] وصوت [[pcm_s16le]] mono)، والنواتج كاملة في الشرح خطوة بخطوة:
[[ffprobe]]: [[Duration: 00:02:00.00, start: 0.000000, bitrate: 9780 kb/s]]، والفيديو [[9067 kb/s, 30 fps]] والصوت [[705 kb/s]].
الأحجام: [[in.mov]] = 146707157 byte (147 ميجا)، و [[out.mp4]] = 84936081 (85 ميجا) في 28 ثانية، و [[small.mp4]] = 41746766 (42 ميجا). الـ bitrate بتاع الفيديو [[5584.61]] للافتراضي و [[2646.37]] لـ [[-crf 28 -preset slow]].
الصوت: [[audio.m4a]] 1060742 byte و [[audio.mp3]] 591004.
القص بـ copy من 1:30 لـ 2:00: [[duration=30.000000]] و [[nb_frames=1100]] بدل 900، لأن أقرب keyframe قبل 90 هو 83.33.
[[scale=1280:-2]] طلّع [[1280,720]]، و [[-vf]] مع [[-c copy]] وقع بـ [[Filtering and streamcopy cannot be used together]] و [[exit=218]]. والـ GIF طلع [[480x270]] و 30 فريم و 459601 byte.
والتمارين اتشغّلت في Git Bash بـ ffmpeg 9.0.2 (النواتج جوه حل كل تمرين).`
        },
        {
          cmd: "fdisk و mkfs و dd",
          title: "فرمت فلاشة أو اعملها bootable",
          desc: R`[[fdisk]] بيقسّم الديسك أو الفلاشة لـ partitions، و [[mkfs]] بيعمل filesystem على partition (يعني «فرمتة»)، و [[dd]] بينسخ بايتات خام من ملف لجهاز، وبيه بتكتب ISO على فلاشة عشان تبوّت منها وتسطّب لينكس. التلاتة بيكتبوا على الجهاز مباشرة، ومفيش سلة مهملات ولا «متأكد؟».

تحذير كبير: لو كتبت اسم الجهاز غلط ([[/dev/sdX]])، هتمسح الديسك اللي عليه نظامك أو ملفاتك في ثانية، ومفيش رجوع. [[sda]] غالبًا الديسك الأساسي (و [[nvme0n1]] على اللابتوبات الحديثة)، والفلاشة غالبًا [[sdb]] أو [[sdc]]، بس «غالبًا» مش كفاية: اتأكد كل مرة، وفي كل الأوامر تحت [[sdX]] لازم تستبدله باسم فلاشتك.

تعرف الفلاشة: [[lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL,MOUNTPOINTS]]: [[TRAN]] (transport) بيقول [[usb]] للفلاشة، و [[RM]] (removable) 1، و [[SIZE]] و [[MODEL]] بيطابقوا اللي مكتوب عليها (29.3G و SanDisk مثلًا). وأضمن طريقة: [[lsblk]] قبل ما توصّلها وبعدها، والاسم الجديد هو هي. ولو متركّبة (عمود MOUNTPOINTS فيه حاجة): [[sudo umount /dev/sdX1]] الأول.

[[sudo wipefs -a /dev/sdX]] (all) يمسح علامات الـ filesystem وجدول الـ partitions القديم وبيطبع كل اللي مسحه. وده أنضف من [[dd]] بأصفار على أول ميجا: جدول GPT ليه نسخة احتياطية في آخر الديسك، و dd على الأول بيسيبها (جربتها: wipefs لسه لقى [[gpt]] في الآخر).

الـ partitions: [[sudo fdisk /dev/sdX]] ويفتح [[Command (m for help):]]: [[g]] جدول GPT جديد (أو [[o]] جدول MBR للأجهزة القديمة)، و [[n]] partition جديد (Enter على كل سؤال = الديسك كله)، و [[t]] النوع (لفلاشة هتفتح على ويندوز: Microsoft basic data، واكتب [[L]] للستة)، و [[p]] اعرض، و [[w]] اكتب واخرج. ولحد [[w]] مفيش حاجة اتكتبت، و [[q]] يخرج من غير حفظ. أو بأمر واحد من غير أسئلة: [[sudo parted -s /dev/sdX mklabel gpt mkpart usb 1MiB 100%]]: [[-s]] (script) من غير أسئلة، و [[mklabel gpt]] جدول جديد، و [[mkpart usb 1MiB 100%]] partition اسمه usb من أول ميجا لآخر الديسك.

الـ filesystem (على الـ partition [[sdX1]] مش الجهاز كله [[sdX]]):
• [[sudo mkfs.exfat -L MYUSB /dev/sdX1]]: exFAT بيفتح على ويندوز والماك ولينكس وبيقبل ملفات أكبر من 4 جيجا، فده الأنسب لفلاشة نقل (من باكدج [[exfatprogs]]).
• [[mkfs.vfat -F 32]] FAT32: للأجهزة القديمة والتلفزيونات، بس الملف الواحد ميعدّيش 4 جيجا.
• [[mkfs.ext4]] لو هتستخدمها على لينكس بس (باك أب مثلًا).
و [[-L]] (label) الاسم اللي بيظهر. و [[sudo blkid /dev/sdX1]] يأكد النوع والاسم والـ UUID.

فلاشة bootable: [[sudo dd if=ubuntu.iso of=/dev/sdX bs=4M status=progress conv=fsync]]:
• [[if]] (input file) الـ ISO، و [[of]] (output file) الفلاشة كلها [[sdX]] مش [[sdX1]]، لأن الـ ISO جواه جدول partitions بتاعه.
• [[bs=4M]] يقرا ويكتب ٤ ميجا في المرة (أسرع بكتير من الافتراضي 512 byte).
• [[status=progress]] يطبع التقدم وانت مستني.
• [[conv=fsync]] ميخلصش غير لما الداتا تتكتب فعلًا على الفلاشة مش في كاش الرام، فلما الـ prompt يرجع تقدر تشيلها.
والـ ISO اتأكد منه الأول بـ [[sha256sum]] (درس «sha256sum» في تاب «VPS»). ولو مش مرتاح لـ dd: «Startup Disk Creator» في أوبونتو أو balenaEtcher بيعملوا نفس الحاجة وبيخفوا ديسك النظام من الاختيارات.

وجربت كل ده على «فلاشة وهمية»، مش ديسك حقيقي: ملف 2 جيجا اتحوّل لجهاز بـ [[losetup]] جوه container. وتقدر تتدرّب بنفس الطريقة من غير أي خطر: [[truncate -s 2G usb.img]] و [[sudo losetup -fP --show usb.img]] بيطلّعلك [[/dev/loopN]] تجرّب عليه بدل sdX، و [[sudo losetup -d /dev/loopN]] لما تخلص.`,
          example: R`# بص مرتين: الاسم اللي هتكتبه بدل sdX بيتمسح كله
lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL,MOUNTPOINTS
sudo umount /dev/sdX1
sudo wipefs -a /dev/sdX
sudo parted -s /dev/sdX mklabel gpt mkpart usb 1MiB 100%
sudo mkfs.exfat -L MYUSB /dev/sdX1
sudo blkid /dev/sdX1
# أو فلاشة bootable من ISO (بتمسح اللي فوق ده كله)
sha256sum ubuntu.iso
sudo dd if=ubuntu.iso of=/dev/sdX bs=4M status=progress conv=fsync
sync`,
          try: R`من غير فلاشة حقيقية: [[truncate -s 2G usb.img]] و [[sudo losetup -fP --show usb.img]]، واستخدم الـ [[/dev/loopN]] اللي طلع مكان sdX في كل الأوامر: امسحه، واعمل partition بـ fdisk بإيدك (g و n و w)، وفرمته exFAT، واقرا [[blkid]]. وفي الآخر [[sudo losetup -d]] وامسح [[usb.img]].`,
          ref: [
            { t: R`lsblk(8)`, url: "https://man7.org/linux/man-pages/man8/lsblk.8.html" },
            { t: R`fdisk(8)`, url: "https://man7.org/linux/man-pages/man8/fdisk.8.html" },
            { t: R`wipefs(8)`, url: "https://man7.org/linux/man-pages/man8/wipefs.8.html" },
            { t: R`mkfs.exfat(8)`, url: "https://manpages.ubuntu.com/manpages/noble/man8/mkfs.exfat.8.html" },
            { t: R`dd(1)`, url: "https://man7.org/linux/man-pages/man1/dd.1.html" },
            { t: R`losetup(8)`, url: "https://man7.org/linux/man-pages/man8/losetup.8.html" },
          ],
          pre: [
            { to: "bash/df / du", why: R`تعرف الديسكات والمساحة قبل ما تقسّم` },
            { to: "bash/sudo", why: R`كل أوامر الديسك الحقيقي محتاجة sudo` },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL]] قبل وبعد ما توصّل فلاشة.`, done: R`الفلاشة بتظهر سطر جديد نوعه [[disk]] وفيه [[RM]] = 1 و [[TRAN]] = usb وحجمها قريب من المكتوب عليها، وده الاسم اللي هتكتبه بدل sdX. والديسك اللي عليه النظام [[RM]] = 0. لو اتلخبطت بين الاتنين، وقّف.`, sol: R`~~~bash
lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في container أوبونتو 24.04 بـ --privileged (نفس تشغيلة الدرس)
ali@lab:~$ lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL
NAME    SIZE TYPE TRAN RM MODEL
loop0 745.3M loop       0
loop1 726.9M loop       0
sda   356.9M disk       0 Virtual Disk
sdb   159.4M disk       0 Virtual Disk
sdc       4G disk       0 Virtual Disk
sdd       1T disk       0 Virtual Disk
sde     141M disk       0 Virtual Disk
~~~

~~~text شكل السطر الجديد بعد ما توصّل فلاشة (من الدوكيومنتيشن)
sdb    28.7G disk usb   1 Ultra Fit
~~~

**ليه كده:** [[TYPE disk]] جهاز كامل (مش partition)، [[TRAN]] طريقة التوصيل (usb أو sata أو nvme)، [[RM 1]] = removable. فلاشة 32G بتظهر حوالي 28.7G لأن الشركة بتحسب الجيجا 1000 مش 1024. كل ديسكات الـ container [[RM 0]] و [[TRAN]] فاضي، وده بالظبط اللي يخلّي السكربت يرفضهم.

**الغلطة الشائعة:** تفتكر إن الفلاشة دايمًا [[sdb]]: الاسم بيتحدد بترتيب التوصيل، وممكن يتغير بعد ريستارت. اتأكد كل مرة.` },
            { lvl: 'تطبيق', t: R`جدول partitions على ملف بدل فلاشة (مش محتاج root): [[truncate -s 1G disk.img]]، وبعدين [[parted -s disk.img mklabel gpt mkpart data ext4 1MiB 100%]]، وبعدين [[fdisk -l disk.img]].`, done: R`[[fdisk -l]] بيقول [[Disklabel type: gpt]]، وتحته partition واحدة اسمها [[disk.img1]] بتبدأ من sector 2048 (يعني ١ ميجا بالظبط، 2048 × 512 بايت). امسح [[disk.img]] في الآخر.`, sol: R`~~~bash
truncate -s 1G disk.img
parted -s disk.img mklabel gpt mkpart data ext4 1MiB 100%
fdisk -l disk.img
rm disk.img
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ truncate -s 1G disk.img
ali@lab:~$ parted -s disk.img mklabel gpt mkpart data ext4 1MiB 100%
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
ali@lab:~$ fdisk -l disk.img
Disk disk.img: 1 GiB, 1073741824 bytes, 2097152 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: 0BEB6006-00DC-41FC-97AA-945906652815

Device     Start     End Sectors  Size Type
disk.img1   2048 2095103 2093056 1022M Linux filesystem
ali@lab:~$ rm disk.img
~~~

**ليه كده:** [[mklabel gpt]] جدول partitions جديد، و [[mkpart data ext4 1MiB 100%]] partition اسمها data من ١ ميجا لآخر الديسك ([[ext4]] هنا «نوع مقصود» بس، مش فرمتة). البداية 2048 × 512 = 1048576 = 1MiB بالظبط (عشان المحاذاة). الحجم 1022M لأن GPT بياخد مساحة صغيرة في الأول والآخر. كل ده على ملف عادي فمش محتاج root.

**الغلطة الشائعة:** [[mkpart ... 0 100%]]: البداية مش متحاذية، و parted بيحذّر إن الأداء هيبقى أسوأ.` },
            { lvl: 'تحدي', t: R`اكتب «ISO» على «فلاشة» واتأكد إن الكتابة سليمة: [[head -c 50M /dev/urandom > test.iso]] و [[truncate -s 100M usb.img]]، وبعدين [[dd if=test.iso of=usb.img bs=4M conv=notrunc,fsync status=progress]]، وبعدين قارن بـ [[cmp -n "$(stat -c %s test.iso)" test.iso usb.img]]. وجرّب كمان من غير [[notrunc]].`, done: R`[[cmp]] مبيطبعش حاجة و [[echo $?]] = 0، يعني أول ٥٠ ميجا في الفلاشة هم الـ ISO بالظبط. ومع [[notrunc]] [[ls -l usb.img]] لسه 104857600 (١٠٠ ميجا). من غيره، dd **قص** الملف لحجم الـ ISO: على ملف عادي dd بيقص، وعلى جهاز حقيقي زي [[/dev/sdX]] مفيش قص.`, sol: R`~~~bash
head -c 50M /dev/urandom > test.iso; truncate -s 100M usb.img
dd if=test.iso of=usb.img bs=4M conv=notrunc,fsync status=progress
cmp -n "$(stat -c %s test.iso)" test.iso usb.img; echo $?; ls -l usb.img | awk '{print $5}'
truncate -s 100M usb3.img; dd if=test.iso of=usb3.img bs=4M conv=fsync status=none; ls -l usb3.img | awk '{print $5}'
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ head -c 50M /dev/urandom > test.iso; truncate -s 100M usb.img
ali@lab:~$ dd if=test.iso of=usb.img bs=4M conv=notrunc,fsync status=progress
12+1 records in
12+1 records out
52428800 bytes (52 MB, 50 MiB) copied, 0.112899 s, 464 MB/s
ali@lab:~$ cmp -n "$(stat -c %s test.iso)" test.iso usb.img; echo $?; ls -l usb.img | awk '{print $5}'
0
104857600
ali@lab:~$ truncate -s 100M usb3.img; dd if=test.iso of=usb3.img bs=4M conv=fsync status=none; ls -l usb3.img | awk '{print $5}'
52428800
~~~

**ليه كده:** [[bs=4M]] بيقرا ويكتب ٤ ميجا كل مرة (أسرع من الافتراضي 512 بايت). [[12+1 records]] = ١٢ قطعة كاملة وواحدة ناقصة (50 = 12×4 + 2). [[conv=fsync]] بيستنى لحد ما الداتا توصل للجهاز فعلًا قبل ما يخرج، فمتشيلش الفلاشة والكتابة لسه في الرام. [[cmp -n SIZE]] بيقارن أول SIZE بايت بس (الفلاشة أكبر من الـ ISO)، وساكت + 0 = متطابق. من غير [[notrunc]]، dd قص ملف usb3.img لـ 52428800 (حجم الـ ISO).

**الغلطة الشائعة:** [[of=/dev/sdb1]] (partition) بدل [[of=/dev/sdb]] (الجهاز كله): الفلاشة مش هتعمل boot لأن الـ ISO فيه جدول partitions خاص بيه لازم يتكتب في أول الجهاز.` },
          ],
          flag: "danger",
          mac: ["diff", R`على الماك الأسامي [[/dev/disk4]] مثلًا: [[diskutil list]] تعرف الفلاشة، و [[diskutil eraseDisk ExFAT MYUSB GPT /dev/disk4]] تفرمتها. وللـ ISO: [[diskutil unmountDisk /dev/disk4]] وبعدين [[sudo dd if=ubuntu.iso of=/dev/rdisk4 bs=4m]] ([[rdisk]] أسرع، و [[m]] صغيرة، و Ctrl+T يوريك التقدم).`],
          deep: {
            why: R`فلاشة اتبوّظت أو مش بتفتح على جهاز، أو محتاج فلاشة exFAT تنقل بيها ملف 8 جيجا، أو بتسطّب لينكس على جهاز جديد ومحتاج فلاشة bootable. وعلى سيرفر الأوامر دي نفسها هي اللي بتجهّز ديسك جديد. والفرق بين إنك تعرفها وإنك تنسخها من شرح هو الفرق بين فلاشة متفرمتة وديسك ضاع.`,
            how: R`في لينكس كل ديسك ملف في [[/dev]]: [[sdb]] الجهاز كله، و [[sdb1]] أول partition. أول حتة في الجهاز فيها جدول الـ partitions (MBR أو GPT): «partition 1 من هنا لهنا». fdisk و parted بيكتبوا الجدول ده بس. و mkfs بيكتب جوه partition البنية اللي بتنظّم الملفات (filesystem). و wipefs بيمسح «التوقيعات» اللي البرامج بتعرف منها نوع اللي موجود.

و dd مبيفهمش ملفات ولا partitions: بيقرا bytes من [[if]] ويكتبها في [[of]] بالترتيب. عشان كده ISO على الجهاز كله بيطلع نسخة طبق الأصل (جدول partitions وكل حاجة)، وعشان كده الغلطة في [[of]] بتكتب فوق أي حاجة من غير ما يسأل.`,
            when: R`فلاشة نقل بين ويندوز وماك ولينكس: exFAT. فلاشة لتلفزيون قديم: FAT32. تسطيب لينكس: dd أو Startup Disk Creator. ديسك جديد على سيرفر: نفس الخطوات بـ ext4 (وبعدها fstab، درس «lsblk / mount» في تاب «VPS»). وفلاشة bootable عايز ترجّعها عادية: wipefs وبعدين partition و mkfs.`,
            mistakes: R`الاسم الغلط في [[of=]] أو [[wipefs]] أو [[mkfs]]: أخطر غلطة في الدرس كله. و [[of=/dev/sdX1]] للـ ISO فالفلاشة متبوّتش. ونسيان [[conv=fsync]] أو [[sync]] وتشيل الفلاشة والكتابة لسه في الرام. و mkfs على [[sdX]] بدل [[sdX1]]. وإنك تنسخ [[sdb]] من شرح وانت عندك sdb هو ديسك الداتا.`
          },
          teach: R`## الترتيب: اعرف الفلاشة، فكها، امسحها، قسّمها، فرمتها. أو اكتب عليها ISO

كل أمر هنا بيكتب على الجهاز مباشرة. عشان كده **ماجربناش ولا أمر على ديسك حقيقي**: الأوامر اتشغّلت على أوبونتو 24.04 جوه Docker على **ملفات** بتمثّل فلاشة ([[usb.img]] 2 جيجا اتعمل بـ [[truncate]])، لأن parted و fdisk و mkfs و dd بيشتغلوا على ملف زي ما بيشتغلوا على جهاز. وسطر [[wipefs -a]] ناتجه من الحل (اتجرب على loop device). وفي كل الأوامر: **[[sdX]] لازم يتبدل باسم فلاشتك**.

---

## ١. [[lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL,MOUNTPOINTS]]

[[lsblk]] = list block devices (الديسكات وأجزاءها). و [[-o]] (output) الأعمدة:

| العمود | معناه | الفلاشة |
|---|---|---|
| [[NAME]] | الاسم في [[/dev]] | غالبًا [[sdb]] أو [[sdc]] |
| [[SIZE]] | الحجم | قريب من المكتوب عليها (32 جيجا = حوالي 29.3G) |
| [[TYPE]] | [[disk]] الجهاز كله، و [[part]] partition | |
| [[TRAN]] | transport: متوصل بإيه | [[usb]] |
| [[RM]] | removable | [[1]] |
| [[MODEL]] | الموديل | SanDisk مثلًا |
| [[MOUNTPOINTS]] | متركّب فين | |

جوه الـ container (ديسكات الـ VM):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في container أوبونتو 24.04 بـ --privileged (عشان losetup)، على ملفات مش ديسك حقيقي
ali@lab:~$ lsblk -o NAME,SIZE,TYPE,TRAN,RM,MODEL,MOUNTPOINTS
NAME    SIZE TYPE TRAN RM MODEL            MOUNTPOINTS
loop0 745.3M loop       0
loop1 726.9M loop       0
sda   356.9M disk       0 Virtual Disk
sdb   159.4M disk       0 Virtual Disk
sdc       4G disk       0 Virtual Disk     [SWAP]
sdd       1T disk       0 Virtual Disk     /etc/hosts
                                           /etc/hostname
                                           /etc/resolv.conf
sde     141M disk       0 Virtual Disk
~~~

مفيش ولا واحد [[usb]] ولا [[RM 1]]. لو ده كان جهازك، يبقى مفيش فلاشة متوصلة، ومتكملش.

---

## ٢. [[sudo umount /dev/sdX1]]

[[umount]] (من غير n) بيفك تركيب الـ partition عشان محدش يكون بيكتب فيها وانت بتمسح. [[sdX]] الجهاز كله، و [[sdX1]] أول partition عليه.

---

## ٣. [[sudo wipefs -a /dev/sdX]]

[[wipefs]] من غير [[-a]] بيعرض بس العلامات اللي لقاها (آمن). جربناه على [[usb.img]] بعد ما عملنا عليه جدول GPT:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ truncate -s 2G usb.img; parted -s usb.img mklabel gpt mkpart usb 1MiB 100%
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
ali@lab:~$ wipefs usb.img
DEVICE  OFFSET     TYPE UUID LABEL
usb.img 0x200      gpt
usb.img 0x7ffffe00 gpt
usb.img 0x1fe      PMBR
ali@lab:~$ wipefs -a usb.img; echo "exit=$?"
wipefs: usb.img: ignoring nested "gpt" partition table on non-whole disk device
wipefs: usb.img: ignoring nested "gpt" partition table on non-whole disk device
wipefs: usb.img: ignoring nested "PMBR" partition table on non-whole disk device
wipefs: Use the --force option to force erase.
exit=0
~~~

تلات علامات: جدول GPT في الأول ([[0x200]] = بايت 512)، ونسخته الاحتياطية في **آخر** الديسك ([[0x7ffffe00]] = قبل 2 جيجا بـ 512 بايت)، و [[PMBR]] (protective MBR) عشان البرامج القديمة متفتكرش الديسك فاضي.

و [[-a]] (all) بيمسحهم كلهم. على الملف نفسه رفض (فوق: [[Use the --force option to force erase]]، وخرج بـ 0 مع إنه ممسحش حاجة). فعملنا منه loop device (ملف بيتعامل كأنه ديسك) بـ [[losetup]]:

~~~text اتشغّل فعلًا (نفس التشغيلة): بـ sudo على loop device
ali@lab:~$ dev=$(sudo losetup -f --show usb.img); echo $dev
/dev/loop2
ali@lab:~$ sudo wipefs -a $dev; sudo losetup -d $dev
/dev/loop2: 8 bytes were erased at offset 0x00000200 (gpt): 45 46 49 20 50 41 52 54
/dev/loop2: 8 bytes were erased at offset 0x7ffffe00 (gpt): 45 46 49 20 50 41 52 54
/dev/loop2: 2 bytes were erased at offset 0x000001fe (PMBR): 55 aa
/dev/loop2: calling ioctl to re-read partition table: Invalid argument
~~~

[[45 46 49 20 50 41 52 54]] حروف [[EFI PART]] بالـ hex: ده «توقيع» جدول GPT. وآخر سطر [[calling ioctl to re-read partition table: Invalid argument]]: wipefs طلب من الـ kernel يقرا جدول الـ partitions تاني، والـ loop device معمول من غير [[-P]] (من غير partitions) فرفض. المسح نفسه تم: التلات سطور اللي قبله. و [[losetup -d]] فك الـ loop device.

---

## ٤. [[sudo parted -s /dev/sdX mklabel gpt mkpart usb 1MiB 100%]]

| الحتة | معناها |
|---|---|
| [[parted]] | برنامج تقسيم زي fdisk بس بياخد أوامره في نفس السطر |
| [[-s]] | script: متسألش أسئلة |
| [[mklabel gpt]] | اعمل جدول partitions جديد نوعه GPT |
| [[mkpart usb]] | اعمل partition اسمه usb |
| [[1MiB 100%]] | من أول ميجا لآخر الديسك |

ليه نسيب أول ميجا؟ فيها الجدول نفسه، وبتخلي الـ partition يبدأ على حدود مظبوطة. وبعدها:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ parted -s usb.img mklabel gpt mkpart usb 1MiB 100%; parted -s usb.img unit MiB print
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
systemd-udevd is not running.
Model:  (file)
Disk /home/ali/usb.img: 2048MiB
Sector size (logical/physical): 512B/512B
Partition Table: gpt
Disk Flags:

Number  Start    End      Size     File system  Name  Flags
 1      1.00MiB  2047MiB  2046MiB               usb
~~~

و [[File system]] فاضي: لسه مفيش فرمتة. وسطور [[systemd-udevd is not running.]]: parted بعد ما يكتب بيستنى udev (البرنامج اللي بيعمل [[/dev/sdX1]] لما partition تظهر)، والـ container مفيهوش udev شغال. على ملف ملهاش أي أثر، وعلى جهاز حقيقي مش هتظهر.

### نفس الكلام بـ [[fdisk]] بالحروف

[[sudo fdisk /dev/sdX]] بيسألك [[Command (m for help):]] وانت ترد بحرف. جربناها على الملف بـ [[g]] و [[n]] و Enter ٣ مرات و [[t]] و [[11]] و [[p]] و [[w]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ printf 'g\nn\n\n\n\nt\n11\np\nw\n' | fdisk usb.img

Welcome to fdisk (util-linux 2.39.3).
Changes will remain in memory only, until you decide to write them.
Be careful before using the write command.


Command (m for help): Created a new GPT disklabel (GUID: 9368A81C-736E-428B-94C8-5582FCE933E8).

Command (m for help): Partition number (1-128, default 1): First sector (2048-4194270, default 2048): Last sector, +/-sectors or +/-size{K,M,G,T,P} (2048-4194270, default 4192255):
Created a new partition 1 of type 'Linux filesystem' and of size 2 GiB.

Command (m for help): Selected partition 1
Partition type or alias (type L to list all): Changed type of partition 'Linux filesystem' to 'Microsoft basic data'.

Command (m for help): Disk usb.img: 2 GiB, 2147483648 bytes, 4194304 sectors
Units: sectors of 1 * 512 = 512 bytes
Sector size (logical/physical): 512 bytes / 512 bytes
I/O size (minimum/optimal): 512 bytes / 512 bytes
Disklabel type: gpt
Disk identifier: 9368A81C-736E-428B-94C8-5582FCE933E8

Device     Start     End Sectors Size Type
usb.img1    2048 4192255 4190208   2G Microsoft basic data

Command (m for help): The partition table has been altered.
Syncing disks.
~~~

| الحرف | بيعمل |
|---|---|
| [[g]] | جدول GPT جديد |
| [[n]] | partition جديد (Enter = الافتراضي = الديسك كله) |
| [[t]] | النوع ([[11]] في اللستة دي = Microsoft basic data، و [[L]] يعرض اللستة) |
| [[p]] | اطبع الجدول زي ما هيتكتب، عشان تراجعه قبل [[w]] |
| [[w]] | اكتب واخرج. قبلها مفيش حاجة اتكتبت، و [[q]] يخرج من غير حفظ |

[[Start 2048]]: القطاع 2048 × 512 بايت = 1 ميجا، نفس الـ [[1MiB]] بتاع parted.

---

## ٥. [[sudo mkfs.exfat -L MYUSB /dev/sdX1]]

[[mkfs]] = make filesystem، و [[.exfat]] النوع، و [[-L]] (label) الاسم اللي هيظهر. على partition ([[sdX1]]) مش الجهاز كله. جربناه على ملف 100 ميجا:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ truncate -s 100M part.img; mkfs.exfat -L MYUSB part.img
exfatprogs version : 1.2.2
Creating exFAT filesystem(part.img, cluster size=4096)

Writing volume boot record: done
Writing backup volume boot record: done
Fat table creation: done
Allocation bitmap creation: done
Upcase table creation: done
Writing root directory entry: done
Synchronizing...

exFAT format complete!
~~~

---

## ٦. [[sudo blkid /dev/sdX1]]

[[blkid]] = block id: بيقرا النوع والاسم:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ blkid part.img
part.img: LABEL="MYUSB" UUID="FB3C-F6A1" BLOCK_SIZE="512" TYPE="exfat"
ali@lab:~$ mkfs.vfat -F 32 -n OLDTV part.img > /dev/null; blkid part.img
part.img: LABEL_FATBOOT="OLDTV" LABEL="OLDTV" UUID="6A20-10CE" BLOCK_SIZE="512" TYPE="vfat"
ali@lab:~$ mkfs.ext4 -q -F -L BACKUP part.img; blkid part.img
part.img: LABEL="BACKUP" UUID="b7bca97d-164d-4c25-940f-2f896e78fdc9" BLOCK_SIZE="4096" TYPE="ext4"
~~~

[[UUID]] رقم بيتعمل عشوائي مع كل فرمتة. وجربنا الأنواع التانية على نفس الملف:

| الأمر | blkid طلّع |
|---|---|
| [[mkfs.vfat -F 32 -n OLDTV]] | [[TYPE="vfat"]] (يعني FAT32) و [[LABEL="OLDTV"]] |
| [[mkfs.ext4 -L BACKUP]] | [[TYPE="ext4"]] (نوع لينكس) و [[LABEL="BACKUP"]] |

(في vfat الاسم بـ [[-n]] مش [[-L]].)

---

## ٧. [[sha256sum ubuntu.iso]]

بيحسب «بصمة» الملف. لو حرف واحد في الملف اتغير البصمة كلها بتتغير، فقارنها بالرقم اللي على موقع التحميل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ mkdir -p isodir && echo hello > isodir/README.txt && genisoimage -quiet -V UBUNTU_TEST -o ubuntu.iso isodir; ls -l ubuntu.iso | cut -d" " -f5
358400
ali@lab:~$ sha256sum ubuntu.iso
11fa4eeab8585480cf5b119cabdaf420f747cf8ddebd0f1264e8e1dee3eeb14c  ubuntu.iso
~~~

---

## ٨. [[sudo dd if=ubuntu.iso of=/dev/sdX bs=4M status=progress conv=fsync]]

| الحتة | معناها |
|---|---|
| [[if=]] | input file: اقرا من الـ ISO |
| [[of=]] | output file: اكتب على الفلاشة **كلها** ([[sdX]] مش [[sdX1]]) |
| [[bs=4M]] | block size: 4 ميجا في المرة |
| [[status=progress]] | اطبع كام اتكتب والسرعة وانت مستني، بدل ما يفضل ساكت دقايق |
| [[conv=fsync]] | متخلصش غير لما البيانات تتكتب فعلًا على الجهاز |

جربناه على ملف بدل فلاشة (وزودنا [[notrunc]] عشان dd ميقصّش الملف لحجم الـ ISO):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ truncate -s 10M fake-usb.img; dd if=ubuntu.iso of=fake-usb.img bs=4M status=progress conv=fsync,notrunc
0+1 records in
0+1 records out
358400 bytes (358 kB, 350 KiB) copied, 0.00755016 s, 47.5 MB/s
~~~

[[0+1 records]]: صفر بلوك كامل (4 ميجا) وبلوك واحد ناقص، لأن الـ ISO أصغر من 4 ميجا. و [[blkid]] على الملف بعدها:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ blkid fake-usb.img
fake-usb.img: BLOCK_SIZE="2048" UUID="2026-12-24-08-24-02-00" LABEL="UBUNTU_TEST" TYPE="iso9660"
ali@lab:~$ cmp -n $(stat -c %s ubuntu.iso) ubuntu.iso fake-usb.img && echo same
same
ali@lab:~$ sync; echo "exit=$?"
exit=0
~~~

بقى ISO بالظبط، و [[cmp]] أكّد إن البايتات زي الأصل. dd مش بيفهم ملفات ولا partitions: بيقرا بايتات من [[if]] ويكتبها في [[of]] بالترتيب.

## ٩. [[sync]]

بيكتب أي حاجة لسه في كاش الرام على الديسكات. ميطبعش حاجة. بعدها تشيل الفلاشة.

---

> على الماك: [[diskutil list]] و [[diskutil eraseDisk ExFAT MYUSB GPT /dev/disk4]]، و dd على [[/dev/rdisk4]] بـ [[bs=4m]] (من الـ docs). وعلى ويندوز: Disk Management أو [[diskpart]]، وللـ ISO برنامج زي Rufus.

## الخلاصة

[[lsblk]] قبل أي حاجة، و [[sdX]] في الأوامر بيتبدل بالاسم اللي اتأكدت منه. partition وفرمتة على [[sdX1]]، و ISO بـ dd على [[sdX]] كله.`,
          lines: [
            R`كل الديسكات: الحجم والنوع، و usb و RM=1 للفلاشة، والموديل، ومتركّبة فين.`,
            R`فك تركيب الفلاشة لو متركّبة.`,
            R`امسح علامات الـ filesystem والجدول القديم من الفلاشة كلها.`,
            R`جدول GPT جديد و partition واحد على كل المساحة، من غير أسئلة.`,
            R`exFAT على الـ partition الأول باسم MYUSB.`,
            R`اتأكد: النوع exfat والاسم MYUSB.`,
            R`اتأكد إن الـ ISO سليم (قارن بالرقم اللي على موقع التحميل).`,
            R`اكتب الـ ISO على الفلاشة كلها، ٤ ميجا في المرة، بالتقدم، ومتخلصش غير لما يتكتب فعلًا.`,
            R`اتأكد إن مفيش حاجة لسه في الكاش قبل ما تشيلها.`
          ],
          sol: R`ناتج حقيقي على ملف 2 جيجا متحوّل لـ [[/dev/loop3]] بـ losetup جوه container أوبونتو 24.04 بـ [[--privileged]] (مش فلاشة حقيقية). [[wipefs -a]] طبع:
[[/dev/loop3: 8 bytes were erased at offset 0x00000200 (gpt): 45 46 49 20 50 41 52 54]]
[[/dev/loop3: 8 bytes were erased at offset 0x7ffffe00 (gpt): 45 46 49 20 50 41 52 54]]
[[/dev/loop3: 2 bytes were erased at offset 0x000001fe (PMBR): 55 aa]]
(الأرقام [[45 46 49 20 50 41 52 54]] هي «EFI PART»، والسطر التاني نسخة GPT اللي في آخر الديسك).

fdisk بالحروف g و n و t و p و w طبع [[Created a new GPT disklabel]] و [[Created a new partition 1 of type 'Linux filesystem' and of size 2 GiB.]] و [[Changed type of partition 'Linux filesystem' to 'Microsoft basic data'.]] و [[The partition table has been altered.]]. و [[parted -s ... print]]: [[1 1049kB 2146MB 2145MB data]].

[[mkfs.exfat -L MYUSB]] خلص بـ [[exFAT format complete!]]، و [[blkid]]: [[/dev/loop3p1: LABEL="MYUSB" UUID="EEFF-B927" BLOCK_SIZE="512" TYPE="exfat" PARTLABEL="data"]]. والـ dd لـ ISO تجربة 300 ميجا: [[314949632 bytes (315 MB, 300 MiB) copied, 1.1086 s, 284 MB/s]] (فلاشة USB حقيقية أبطأ بكتير، 10 لـ 40 ميجا في الثانية غالبًا)، و [[blkid /dev/loop3]] بقى [[TYPE="iso9660" LABEL="UBUNTU_TEST"]]، و [[cmp]] أكّد إن البايتات زي الـ ISO بالظبط.

ملاحظات: [[lsblk -f]] في الـ container مطلّعش النوع لأن مفيش udev، و [[blkid]] قراه صح. و [[mount]] لـ exFAT قال [[unknown filesystem type 'exfat']] لأن kernel الـ WSL مفيهوش exFAT؛ على أوبونتو عادي بيتركّب لوحده.`
        },
        {
          cmd: "ffmpeg: افحص فيديو من غير ما تتفرج عليه",
          title: "تفحص فيديو بالأرقام والصور: صفحة كادرات (tile)، وكادر برقمه، وعدد الفريمات، ومستوى الصوت في جزء، ومقارنة فيديوهين (hstack و ssim). ومعاهم «Unrecognized option 'vsync'» في ffmpeg 9",
          learn: R`تشوف فيديو طويل في صورة واحدة ([[fps]] أو [[select]] + [[tile]])، وتطلّع كادر برقمه ([[select=eq(n\,15)]])، وتعدّ الفريمات فعلًا ([[ffprobe -count_frames]])، وتقيس الصوت في جزء ([[volumedetect]] مع [[-ss]] و [[-t]])، وتقارن فيديوهين جنب بعض ([[hstack]]) وبرقم ([[ssim]]) بعد ما تظبط بدايتهم. وتعرف إن [[-vsync]] اتشال في ffmpeg 9 واللي مكانه [[-fps_mode]]، وإن الفاصلة جوه تعبير الفلتر لازم تتحمي.`,
          out: R`[[-vsync vfr]]: [[Unrecognized option 'vsync'.]] و [[Error splitting the argument list: Option not found]] و [[exit=8]]. بـ [[-fps_mode vfr]]: صورة [[1280,360]] فيها ٨ كادرات. [[ssim]] بين فيديو ونفسه [[All:1.000000]]، ومع نسخة متأخرة ثانية [[0.858]]، وبعد ما تظبط البداية [[0.996]].`,
          desc: R`عندك فيديو (تسجيل شاشة، أو ناتج برنامج بيصدّر فيديو، أو مقطع من حد) ومحتاج تعرف فيه إيه من غير ما تتفرج عليه كله: فيه كام فريم؟ الصوت واطي فين؟ النسختين زي بعض؟ وعايز صورة واحدة تبصلها بعينك.
- **صفحة كادرات:** [[fps=2,scale=160:-1,tile=8x2]] = كادرين كل ثانية في شبكة ٨×٢ = صورة واحدة.
- **كادر برقمه:** [[select=eq(n\,15)]] و [[-frames:v 1]].
- **أرقام:** [[ffprobe -count_frames]] بيعدّ فعلًا (مش بيصدّق الـ header)، و [[volumedetect]] بيطبع [[mean_volume]] و [[max_volume]].
- **مقارنة:** [[hstack]] جنب بعض، و [[ssim]] رقم من ٠ لـ ١، بعد [[trim]] و [[setpts=PTS-STARTPTS]] عشان الاتنين يبدأوا من نفس الكادر.
- **الفخ:** أمر قديم فيه [[-vsync vfr]] وقع على ffmpeg 9. أول خطوة: [[ffmpeg -version]].`,
          example: R`ffmpeg -y -v error -i in.mp4 -vf "fps=2,scale=160:-1,tile=8x2" -frames:v 1 sheet.jpg
ffmpeg -y -v error -i in.mp4 -vf "select='not(mod(n,30))',scale=320:-1,tile=4x2" -frames:v 1 -fps_mode vfr strip.png
ffmpeg -y -v error -i in.mp4 -vf "select=eq(n\,15),scale=420:-1" -frames:v 1 f15.png
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of compact=p=0 in.mp4
ffmpeg -ss 2.2 -i in.mp4 -t 0.6 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"
ffmpeg -i in.mp4 -i low.mp4 -filter_complex "[0:v][1:v]ssim" -f null - 2>&1 | grep -o "SSIM.*"`,
          lines: [
            R`[[fps=2]] بياخد كادرين من كل ثانية، و [[scale=160:-1]] بيصغّر كل كادر (العرض ١٦٠ والطول بالنسبة)، و [[tile=8x2]] بيرصّهم ٨ في الصف وصفين. [[-frames:v 1]] = صورة واحدة بس.`,
            R`[[select]] بيختار الكادرات اللي رقمها [[n]] بيقبل القسمة على ٣٠ (كادر كل ثانية في فيديو ٣٠ fps). الـ single quotes حوالين التعبير بتحمي الفاصلة اللي جوه [[mod(n,30)]]. و [[-fps_mode vfr]] بيقول للـ muxer ميكررش كادرات عشان يملا الفراغات.`,
            R`[[eq(n\,15)]] = الكادر رقم ١٥ بالظبط (العد من صفر). الـ [[\,]] بديل تاني للـ quotes عشان الفاصلة متتقريش كفاصل بين فلترين.`,
            R`[[-count_frames]] بيفك الفيديو كله ويعدّ، و [[nb_read_frames]] الناتج. [[-select_streams v]] = الفيديو بس.`,
            R`[[-ss 2.2]] قبل [[-i]] = ابدأ من ٢.٢ ثانية، و [[-t 0.6]] = مدة ٠.٦، و [[volumedetect]] بيقيس الصوت في الجزء ده، و [[-f null -]] = متكتبش ملف. الناتج على stderr، فـ [[2>&1]] قبل [[grep]].`,
            R`[[ssim]] بيقارن كل كادر من الأول بنفس رقمه في التاني، وفي الآخر بيطبع المتوسط: [[All:]] من ٠ لـ ١، و ١ = متطابقين.`,
          ],
          try: R`اعمل فيديو تجربة بـ [[testsrc2]] (الأمر في القسم ١)، وطلّع منه صفحة كادرات، وافتحها. بعدين غيّر [[tile=8x2]] لـ [[tile=4x4]]: الصورة اتغيرت إزاي؟ وليه عدد الكادرات اللي فيها مش لازم يتغير؟`,
          teach: R`## ١. فيديو تجربة

كل الأوامر هنا على فيديو مولّد، عشان تقدر تعيدها بالظبط:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز (ffmpeg 9.0.2، في فولدر فاضي؛ اسم اليوزر في المسارات اتغيّر لـ student)
$ ffmpeg -y -v error -f lavfi -i testsrc2=duration=8:size=640x360:rate=30 -f lavfi -i "sine=frequency=440:duration=8" -af "volume=enable='between(t,2,3)':volume=0.1" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest in.mp4
$ ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,nb_frames,r_frame_rate,duration -of compact=p=0 in.mp4
codec_name=h264|codec_type=video|width=640|height=360|r_frame_rate=30/1|duration=8.000000|nb_frames=240
codec_name=aac|codec_type=audio|r_frame_rate=0/0|duration=8.000000|nb_frames=346
~~~

- [[-f lavfi -i testsrc2=…]]: فيديو ألوان وعدّاد بيتولد، ٨ ثواني، ٣٠ كادر في الثانية.
- [[sine=frequency=440]]: صفارة ٤٤٠ Hz.
- [[volume=enable='between(t,2,3)':volume=0.1]]: الصوت بيوطى لـ ١٠٪ من الثانية ٢ لـ ٣ بس. ده «العيب» اللي هندوّر عليه.
- [[-of compact=p=0]]: كل stream في سطر، بـ [[key=value]] و [[|]] بينهم، من غير اسم القسم.

## ٢. صفحة كادرات: الفيديو كله في صورة

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -vf "fps=2,scale=160:-1,tile=8x2" -frames:v 1 sheet.jpg
$ ffprobe -v error -show_entries stream=width,height -of csv=p=0 sheet.jpg
1280,180
~~~

٨ ثواني × ٢ = ١٦ كادر، كل واحد ١٦٠×٩٠، في ٨×٢ = ١٢٨٠×١٨٠. لو الفيديو أطول من الشبكة، [[tile]] بيعمل صورة تانية وتالتة، و [[-frames:v 1]] بياخد أول واحدة بس. للفيديو الطويل: قلّل [[fps]] (مثلًا [[fps=1/10]] = كادر كل ١٠ ثواني) أو كبّر الشبكة.

## ٣. كادر كل N، والفخ: [[-vsync]]

لو عايز «كل ٣٠ كادر» بدل «كل نص ثانية»، [[select]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -version | head -1
ffmpeg version 9.0.2-full_build-www.gyan.dev Copyright (c) 2000-2026 the FFmpeg developers
$ ffmpeg -y -v error -i in.mp4 -vf "select='not(mod(n\,30))',scale=320:-1,tile=4x2" -frames:v 1 -vsync vfr strip.png; echo "exit=$?"
Unrecognized option 'vsync'.
Error splitting the argument list: Option not found
exit=8
~~~

الأمر ده منقول من شرح قديم. [[-vsync]] كان متعلّم «deprecated» في نسخ قبل كده، واتشال في ffmpeg 9 (حسب الـ changelog). البديل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -vf "select='not(mod(n\,30))',scale=320:-1,tile=4x2" -frames:v 1 -fps_mode vfr strip.png; echo "exit=$?"
exit=0
$ ffprobe -v error -show_entries stream=width,height -of csv=p=0 strip.png
1280,360
~~~

- **[[Error splitting the argument list]]:** ffmpeg بيقسم الأوامر قبل ما يبدأ أي شغل، فخيار مش معروف بيوقف كل حاجة. أول ما تشوفها: [[ffmpeg -version]]، وبعدين دوّر على الخيار في [[ffmpeg -h full | grep -A2 fps_mode]].
- **[[-fps_mode vfr]]:** [[select]] بيشيل كادرات، والـ muxer لما يكون الإخراج بمعدل ثابت ممكن يكرر كادرات عشان يملا الفراغ. [[vfr]] = سيب التوقيتات زي ما هي.

## ٤. الفاصلة جوه الفلتر: تلات أشكال

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -vf "select='not(mod(n,30))',scale=320:-1,tile=4x2" -frames:v 1 -fps_mode vfr s1.png; echo "exit=$?"
exit=0
$ ffmpeg -y -v error -i in.mp4 -vf "select=not(mod(n\,30)),scale=320:-1,tile=4x2" -frames:v 1 -fps_mode vfr s2.png; echo "exit=$?"
exit=0
$ ffmpeg -y -v error -i in.mp4 -vf "select=not(mod(n,30)),scale=320:-1,tile=4x2" -frames:v 1 -fps_mode vfr s3.png; echo "exit=$?"
[AVFilterGraph @ 000001775d814840] No such filter: '30))'
Error opening output file s3.png.
Error opening output files: Filter not found
exit=8
~~~

جوه [[-vf]] الفاصلة بتفصل فلتر عن فلتر. في التالت ffmpeg قسم عند [[mod(n,]]، فاعتبر [[30))]] اسم فلتر. تحميها بـ single quotes حوالين التعبير (الأول) أو [[\,]] (التاني). والـ double quotes بره كلها للشيل: بتمنع bash يقسم السطر، ومش بتوصل لـ ffmpeg.

## ٥. كادر واحد برقمه

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -vf "select=eq(n\,15),scale=420:-1" -frames:v 1 f15.png; echo "exit=$?"
exit=0
~~~

مفيد لما اختبار بيقول «الكادر ١٥ غلط»: طلّعه وبصله. ([[n]] بيبدأ من صفر.) ولو عايزه بالوقت: [[-ss 0.5 -i in.mp4 -frames:v 1 t.png]].

## ٦. عد الكادرات فعلًا

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of compact=p=0 in.mp4
nb_read_frames=240
$ ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,r_frame_rate -of compact=p=0 in.mp4
r_frame_rate=30/1|nb_read_packets=240
$ ffmpeg -y -v error -i in.mp4 -vf "fps=10,scale=200:-1" -t 2 out.gif
$ ffprobe -v error -count_frames -show_entries stream=nb_read_frames -of compact=p=0 out.gif
nb_read_frames=20
~~~

- [[nb_frames]] (في القسم ١) رقم مكتوب في الملف، وفي صيغ كتير (GIF، webm، فيديو مقطوع) مش موجود أو غلط.
- [[-count_frames]] بيفك كل كادر ويعدّه: أبطأ وأصدق. [[-count_packets]] بيعدّ الحزم من غير فك: أسرع، وفي H.264 العادي كل حزمة = كادر.
- الـ GIF: ثانيتين × ١٠ = [[20]]. لو اختبارك متوقع رقم، ده الأمر اللي يتأكد.

## ٧. الصوت: فين واطي؟

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -i in.mp4 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"
[Parsed_volumedetect_0 @ 000002ee2a1f3100] mean_volume: -21.6 dB
[Parsed_volumedetect_0 @ 000002ee2a1f3100] max_volume: -11.8 dB
$ ffmpeg -ss 2.2 -i in.mp4 -t 0.6 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume"
[Parsed_volumedetect_0 @ 0000019a43a1ee80] mean_volume: -41.1 dB
[Parsed_volumedetect_0 @ 0000019a43a1ee80] max_volume: -38.0 dB
~~~

- الأرقام بالـ dB تحت أعلى صوت ممكن ([[0 dB]]): [[-11.8]] عالي، و [[-38]] واطي.
- الجزء من ٢.٢ لـ ٢.٨ أوطى بـ ٢٦ dB تقريبًا = الـ ١٠٪ اللي عملناها (١٠٪ = [[-20 dB]]، والمتوسط بيتأثر بالشكل).
- [[-vn]] = سيب الفيديو (أسرع)، و [[-f null -]] = احسب ومتكتبش.

## ٨. مقارنة فيديوهين

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -c:v libx264 -crf 45 -an low.mp4
$ ffmpeg -i in.mp4 -i in.mp4 -filter_complex "[0:v][1:v]ssim" -f null - 2>&1 | grep -o "SSIM.*"
SSIM Y:1.000000 (inf) U:1.000000 (inf) V:1.000000 (inf) All:1.000000 (inf)
$ ffmpeg -i in.mp4 -i low.mp4 -filter_complex "[0:v][1:v]ssim" -f null - 2>&1 | grep -o "SSIM.*"
SSIM Y:0.924386 (11.213994) U:0.953304 (13.307192) V:0.962455 (14.254463) All:0.935551 (11.907814)
~~~

- [[-filter_complex]]: فلتر بياخد أكتر من مدخل. [[[0:v]]] = فيديو الملف الأول، و [[[1:v]]] التاني.
- [[ssim]] (structural similarity): بيقارن الشكل مش البايتات. [[All:1]] = متطابقين، وكل ما ينزل الفرق بيبان أكتر. الرقم بين القوسين نفس المعنى بالـ dB.
- [[low.mp4]] نفس الفيديو بضغط عالي ([[-crf 45]]): [[0.936]].

**جنب بعض بعينك:**

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -i in.mp4 -i low.mp4 -filter_complex "[0:v]trim=end_frame=60,setpts=PTS-STARTPTS[a];[1:v]trim=end_frame=60,setpts=PTS-STARTPTS[b];[a][b]hstack" -an side.mp4
$ ffprobe -v error -show_entries stream=width,height,nb_frames -of csv=p=0 side.mp4
1280,360,60
~~~

- [[trim=end_frame=60]]: أول ٦٠ كادر بس من كل واحد.
- [[setpts=PTS-STARTPTS]]: يخلّي وقت أول كادر صفر. من غيرها لو قصيت من النص، الفيديو يبدأ بفراغ.
- [[[a][b]hstack]]: جنب بعض أفقيًا (لازم نفس الطول). [[vstack]] فوق بعض.

**الفخ: فيديو متأخر**

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -y -v error -ss 1 -i in.mp4 -an -c:v libx264 late.mp4
$ ffmpeg -i in.mp4 -i late.mp4 -filter_complex "[0:v][1:v]ssim" -f null - 2>&1 | grep -o "All:[^ ]*"
All:0.858463
$ ffmpeg -i in.mp4 -i late.mp4 -filter_complex "[0:v]trim=start_frame=30,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]ssim" -f null - 2>&1 | grep -o "All:[^ ]*"
All:0.996068
~~~

[[late.mp4]] نفس الفيديو بس بادئ من الثانية ١. من غير ظبط، [[ssim]] بيقارن كادر ٠ بكادر ٣٠: [[0.858]]، وتفتكر إن الجودة وحشة. بعد ما تشيل أول ٣٠ كادر من الأول: [[0.996]]. يعني قبل أي رقم مقارنة، اتأكد إن الاتنين بيبدأوا من نفس اللحظة (صفحة كادرات للاتنين بتبيّنها بسرعة).

## ٩. فخ ويندوز: الملف «مش موجود» على الـ Desktop

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ls -d ~/Desktop ~/OneDrive/Desktop
ls: cannot access '/c/Users/student/Desktop': No such file or directory
/c/Users/student/OneDrive/Desktop
$ pwsh -NoProfile -Command "[Environment]::GetFolderPath('Desktop')"
C:\Users\student\OneDrive\Desktop
~~~

لو OneDrive شغال بيعمل backup للـ Desktop، الفولدر الحقيقي بيبقى جوه [[OneDrive]]، و [[~/Desktop]] مش موجود. [[GetFolderPath('Desktop')]] بيقولك المكان الحقيقي.`,
          deep: {
            why: R`الفرجة بطيئة وبتفوّت حاجات: كادر غلط في ثانية، أو صوت وطي نص ثانية، أو نسختين «شكلهم زي بعض». الأرقام ([[nb_read_frames]] و [[mean_volume]] و [[SSIM]]) بتتقارن في سكربت، والصورة الواحدة بتتشاف في ثانية. الاتنين مع بعض: الرقم بيقولك فيه مشكلة، والصورة بتقولك هي إيه.`,
            how: R`(١) [[ffprobe]] بالأرقام الأساسية. (٢) صفحة كادرات للفيديو كله، وبصلها. (٣) لو حاجة غريبة في مكان: [[select=eq(n\,N)]] لكادرها، أو [[-ss]] و [[-t]] مع [[volumedetect]] للصوت. (٤) نسختين: ظبّط البداية بـ [[trim]] و [[setpts=PTS-STARTPTS]]، و [[hstack]] للعين و [[ssim]] للرقم. (٥) خيار وقع: [[ffmpeg -version]] و [[ffmpeg -h full]]. والترتيب مهم: الأرقام الأول لأنها رخيصة وبتتكتب في سكربت يتعاد، والصورة بعدها لأنها بتوريك اللي الأرقام مبتعرفش تقوله (شخصية اختفت، لون غلط، كادر مقلوب)، والمقارنة في الآخر لأنها محتاجة تظبط البداية الأول وإلا الرقم بيكدب عليك.`,
            when: R`اختبار end-to-end لبرنامج بيصدّر فيديو أو GIF، وفحص تسجيل قبل ما ترفعه، ومقارنة إعدادات ضغط، وتأكيد إن تعديل في الكود مغيّرش الناتج (SSIM قبل وبعد)، وقراية مقطع طويل بسرعة.`,
            mistakes: R`- تصدّق [[nb_frames]] من الـ header بدل [[-count_frames]].
- تقارن فيديوهين مش بادئين من نفس الكادر وتحكم إن الجودة وحشة.
- تنسخ أمر بـ [[-vsync]] من شرح قديم وتفتكر الـ ffmpeg بايظ.
- فاصلة جوه تعبير الفلتر من غير quotes ولا [[\,]].
- [[2>&1]] تتنسى قبل [[grep]]: نواتج ffmpeg التشخيصية على stderr.`,
          },
          sol: R`اتجرّب بـ ffmpeg 9.0.2 (Gyan build) على ويندوز من Git Bash، على فيديو مولّد بـ [[testsrc2]]. جملة إن [[-vsync]] كان deprecated في النسخ اللي قبل 9 من الـ changelog (معمل [[alpine]] بـ ffmpeg أقدم مكملش لأن التحميل خد أكتر من ٣ دقايق). مسار الـ Desktop اتغيّر اسم المستخدم فيه لـ [[student]].`,
          ref: [
            { t: "FFmpeg filters: tile, select, trim, setpts, hstack, ssim, volumedetect", url: "https://ffmpeg.org/ffmpeg-filters.html" },
            { t: "ffmpeg: -fps_mode", url: "https://ffmpeg.org/ffmpeg.html#Advanced-options" },
            { t: "ffprobe (-count_frames, -show_entries)", url: "https://ffmpeg.org/ffprobe.html" },
            { t: "FFmpeg filtergraph escaping", url: "https://ffmpeg.org/ffmpeg-filters.html#Notes-on-filtergraph-escaping" },
          ],
          pre: [{ to: "bash/ffmpeg", why: R`أساسيات ffmpeg (الداخل والخارج والفلاتر) اللي الدرس ده بيبني عليها` }],
          practice: [
            { lvl: 'سريع', t: R`الأمر ده وقع: [[ffmpeg -i in.mp4 -vf "select=not(mod(n,30)),tile=4x2" -frames:v 1 -vsync vfr a.png]]. فيه غلطتين. صلّحهم من غير ما تشيل حاجة من اللي الأمر بيعمله.`, done: R`الأمر نجح وطلّع صورة [[2560,720]] (الكادرات بمقاسها الأصلي).`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في Git Bash على ويندوز (ffmpeg 9.0.2، في فولدر الدرس اللي فيه in.mp4): الأمر الأصلي، وبعده بعد أول تصليح
$ ffmpeg -y -v error -i in.mp4 -vf "select=not(mod(n,30)),tile=4x2" -frames:v 1 -vsync vfr a.png; echo "exit=$?"
Unrecognized option 'vsync'.
Error splitting the argument list: Option not found
exit=8
$ ffmpeg -y -v error -i in.mp4 -vf "select=not(mod(n,30)),tile=4x2" -frames:v 1 -fps_mode vfr a.png; echo "exit=$?"
[AVFilterGraph @ 000001d0adc16300] No such filter: '30))'
Error opening output file a.png.
Error opening output files: Filter not found
exit=8
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة): بعد التصليحين
$ ffmpeg -y -v error -i in.mp4 -vf "select='not(mod(n,30))',tile=4x2" -frames:v 1 -fps_mode vfr a.png; echo "exit=$?"
exit=0
$ ffprobe -v error -show_entries stream=width,height -of csv=p=0 a.png
2560,720
~~~

- الغلطة الأولى: [[-vsync]] مش موجود في ffmpeg 9 ([[Unrecognized option 'vsync'.]])، والبديل [[-fps_mode vfr]].
- التانية: الفاصلة في [[mod(n,30)]] كانت هتقسم الفلتر ([[No such filter: '30))']]). الـ single quotes حواليه حلّتها.
- بس الأمر الأصلي بيقع على الأولى قبل ما يوصل للتانية، لأن ffmpeg بيقرا الخيارات الأول. صلّحت واحدة؟ شغّل تاني، هتطلعلك التانية.
- [[640×4 = 2560]] و [[360×2 = 720]]: مفيش [[scale]] فالكادرات بمقاسها.` },
            { lvl: 'تطبيق', t: R`اعمل [[sheet.sh FILE]]: بيطلّع صفحة كادرات فيها ١٦ كادر بالظبط موزعين على طول الفيديو أيًا كانت مدته، في شبكة ٤×٤، كل كادر عرضه ٢٤٠. جرّبه على [[in.mp4]] (٨ ثواني).`, done: R`الصورة [[960,540]] وفيها ١٦ كادر.`, sol: R`~~~bash sheet.sh
f=$__{1:?usage: sheet.sh FILE}
d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")
rate=$(awk -v d="$d" 'BEGIN { printf "%.4f", 16 / d }')
ffmpeg -y -v error -i "$f" -vf "fps=$rate,scale=240:-1,tile=4x4" -frames:v 1 "$__{f%.*}-sheet.jpg"
ffprobe -v error -show_entries stream=width,height -of csv=p=0 "$__{f%.*}-sheet.jpg"
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ bash sheet.sh in.mp4
960,540
$ ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 in.mp4
8.000000
~~~

- المدة من [[ffprobe]] كرقم بس ([[nk=1]] = من غير اسم المفتاح): [[8.000000]].
- [[16 / d]] = كام كادر في الثانية عشان يطلع ١٦: هنا [[2]]. فيديو ساعة = [[0.0044]] (كادر كل ٢٢٥ ثانية).
- [[awk]] للقسمة لأن bash أرقام صحيحة بس.
- [[$__{f%.*}]] = اسم الملف من غير الامتداد، فالناتج [[in-sheet.jpg]].
- ٢٤٠×٤ = ٩٦٠، و ١٣٥×٤ = ٥٤٠.` },
            { lvl: 'تطبيق', t: R`عندك تسجيل الصوت فيه بيوطى في مكان مش عارفه. اكتب حلقة بتقيس [[mean_volume]] لكل نص ثانية في [[in.mp4]] وتطبع الأماكن اللي أوطى من [[-30 dB]] (باقي الفيديو حوالين [[-21]]).`, done: R`الحلقة طبعت الجزئين اللي من [[2.0]] لـ [[3]] بس.`, sol: R`~~~bash
for t in $(seq 0 0.5 7.5); do
  v=$(ffmpeg -ss "$t" -i in.mp4 -t 0.5 -af volumedetect -vn -f null - 2>&1 | grep -o "mean_volume: [-0-9.]*" | grep -o "[-0-9.]*$")
  awk -v t="$t" -v v="$v" 'BEGIN { if (v < -30) printf "%s-%s s: %s dB\n", t, t + 0.5, v }'
done
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
2.0-2.5 s: -34.2 dB
2.5-3 s: -32.5 dB
~~~

- [[seq 0 0.5 7.5]]: بدايات كل نص ثانية.
- أول [[grep -o]] بيطلّع [[mean_volume: -21.6]]، والتاني الرقم بس.
- المقارنة في [[awk]] لأن [[test]] في bash مبيقارنش كسور.
- الرقم هنا [[-34]] مش [[-41]] زي القياس من [[2.2]] لـ [[2.8]] في الشرح: الجزء اللي بتقيسه بيلمس حافة التغيير، والضغط (AAC) بيعمل انتقال ناعم. عشان كده الحد [[-30]] مش [[-40]]: اختار الحد من القياس، مش من الرقم اللي في دماغك. و [[awk]] طبع [[3]] مش [[3.0]] لأن [[2.5 + 0.5]] رقم.
- ده ١٦ تشغيل لـ ffmpeg. لتسجيل طويل: فلتر [[astats]] مع [[ametadata=print]] بيطبع قياس لكل جزء في تشغيل واحد (من الوثائق).` },
            { lvl: 'تحدي', t: R`عندك [[in.mp4]] و [[late.mp4]] (نسخة بادئة متأخرة بعدد كادرات مش معروف). لاقي الإزاحة بالتجربة: جرّب [[trim=start_frame=K]] لـ K من ٠ لـ ٤٠ كل ١٠، وخد اللي [[SSIM]] بتاعه أعلى.`, done: R`الأعلى عند [[K=30]] بـ [[0.996]].`, sol: R`~~~bash
for k in 0 10 20 30 40; do
  s=$(ffmpeg -i in.mp4 -i late.mp4 -filter_complex "[0:v]trim=start_frame=$k,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]ssim" -f null - 2>&1 | grep -o "All:[0-9.]*")
  echo "K=$k $s"
done
~~~

~~~text اتشغّل فعلًا (في نفس الفولدر بعد تشغيلة الدرس؛ late.mp4 اتعمل هناك بـ -ss 1)
K=0 All:0.858463
K=10 All:0.856982
K=20 All:0.861699
K=30 All:0.996068
K=40 All:0.860556
~~~

- [[late.mp4]] اتعمل بـ [[-ss 1]] = ٣٠ كادر متأخر، والقمة عند ٣٠ بالظبط.
- كل الإزاحات الغلط حوالين [[0.86]]، والصح بس قفز لـ [[0.996]]: القفزة الواضحة دي بتقولك إنك لقيت الإزاحة مش صدفة.
- بعد ما تلاقي الإزاحة التقريبية، جرّب ٢٧ لـ ٣٣ واحد واحد. وبعدها أي مقارنة جودة لازم تكون بالإزاحة دي.` },
          ],
        },
        {
          cmd: "نزّل مقطع وحلّله من الترمنال: yt-dlp في فولدر لوحده و ffprobe و tile",
          title: "تنزّل مقطع عام وتحلله من الترمنال من غير ما تلمس Python الجهاز: pip install --target، و PYTHONPATH، و yt-dlp -F و --print و -f و -o، وبعدين ffprobe وصفحة كادرات. وفخ: python -I بيتجاهل PYTHONPATH فيشغّل نسخة تانية",
          learn: R`تسطّب أداة Python في فولدر مؤقت بـ [[pip install --target]] وتشغّلها منه بـ [[PYTHONPATH]]، فتتمسح بمسح الفولدر. تعرض صيغ مقطع بـ [[yt-dlp -F]]، وتقرا بياناته من غير تنزيل بـ [[--skip-download --print]]، وتنزّل صيغة واحدة باسم مضبوط بـ [[-f]] و [[-o]]، وتحلل الملف بـ [[ffprobe -count_packets]] و [[tile]]. وتعرف إن [[-I]] بيتجاهل [[PYTHONPATH]]، فلو الأداة متسطبة على الجهاز كمان هتشتغل النسخة الغلط من غير أي خطأ.`,
          out: R`[[PYTHONPATH=tools py -m yt_dlp --version]] = [[2026.12.12]] (النسخة اللي في الفولدر)، و [[py -I -m yt_dlp --version]] = [[2026.10.26]] (نسخة الجهاز). [[--print]] طبع [[talk | NA | mp4]]، والتنزيل [[dl/mp4.mp4]]، و [[nb_read_packets=240]]، وصفحة ٢٤ كادر متتالي [[1278,480]].`,
          desc: R`محتاج تحلل مقطع منشور (عدد الكادرات، الحركة كادر بكادر) ومش عايز تسطّب أدوات على Python الجهاز.
1. **الأداة في فولدر لوحده:** [[py -m pip install --target tools yt-dlp]]: كل ملفاتها في [[tools/]]، ومسحه = مسحها.
2. **تشغيلها:** [[PYTHONPATH=tools py -m yt_dlp …]]: Python بيدوّر في [[tools]] الأول.
3. **قبل التنزيل:** [[-F]] الصيغ المتاحة، و [[--skip-download --print]] البيانات بس.
4. **التنزيل:** [[--no-playlist -f ID -o "dl/%(format_id)s.%(ext)s"]]: صيغة واحدة، في فولدر لوحده، باسم مضبوط.
5. **التحليل:** [[ffprobe -count_packets]] للعدد، و [[-ss T … tile=6x4]] لكادرات متتالية.
6. **الفخ:** [[-I]] (وضع معزول) بيتجاهل [[PYTHONPATH]]: لو yt-dlp متسطب على الجهاز، هتشتغل نسخته وانت فاكر إنها نسختك.`,
          example: R`py -m pip install -q --target tools yt-dlp
PYTHONPATH=tools py -m yt_dlp -F "$URL"
PYTHONPATH=tools py -m yt_dlp --skip-download --print "%(id)s | %(duration)s | %(ext)s" "$URL"
PYTHONPATH=tools py -m yt_dlp -q --no-playlist -f "b[ext=mp4]" -o "dl/%(format_id)s.%(ext)s" "$URL"
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,r_frame_rate -of compact=p=0 dl/mp4.mp4
ffmpeg -y -v error -ss 3 -i dl/mp4.mp4 -vf "scale=213:-1,tile=6x4" -frames:v 1 run.png`,
          lines: [
            R`بيسطّب yt-dlp في فولدر [[tools]] بدل مكتبات Python العامة. [[py]] هو مشغّل Python على ويندوز (على لينكس [[python3]]). [[-q]] بيسكّت الناتج.`,
            R`[[PYTHONPATH=tools]] قبل الأمر = متغير بيئة للأمر ده بس: Python بيدوّر على المكتبات في [[tools]] الأول. [[-m yt_dlp]] بيشغّل المكتبة كبرنامج. [[-F]] بيعرض جدول الصيغ.`,
            R`[[--skip-download]] = متنزّلش، و [[--print]] بيطبع قالب من بيانات المقطع: [[id]] و [[duration]] (بالثواني، و [[NA]] لو الموقع مبيقولهاش) و [[ext]].`,
            R`[[--no-playlist]]: لو الرابط جوه قايمة، المقطع ده بس. [[-f]] الصيغة (هنا «أحسن صيغة فيها صوت وصورة وامتدادها mp4»). [[-o]] الاسم: فولدر [[dl/]] واسم الصيغة والامتداد.`,
            R`[[-count_packets]] بيعدّ الحزم من غير فك (أسرع من [[-count_frames]])، و [[r_frame_rate]] الكادرات في الثانية. [[240]] على [[30/1]] = ٨ ثواني.`,
            R`من الثانية ٣، أول ٢٤ كادر ورا بعض (من غير [[fps]] = كل كادر) في شبكة ٦×٤: تشوف الحركة كادر بكادر في صورة واحدة.`,
          ],
          try: R`صوّر مقطع قصير بموبايلك (أو اعمل واحد بـ [[testsrc2]])، وحطه في فولدر [[site]] وشغّل [[py -m http.server 8790 --bind 127.0.0.1 --directory site &]]. نزّله بـ yt-dlp من [[http://127.0.0.1:8790/…]] وحلّله. وبعدين شغّل [[py -I -m yt_dlp --version]]: نفس الرقم؟`,
          teach: R`## ١. المعمل

عشان نجرّب كل حاجة من غير ما نعتمد على موقع بعينه، المقطع على سيرفر محلي (مقطع من عملك انت، أو مولّد بـ [[testsrc2]] زي الدرس اللي قبله):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز (Python 3.14، ffmpeg 9.0.2، في فولدر فيه in.mp4 بتاع الدرس اللي قبله؛ اسم اليوزر في المسارات اتغيّر لـ student)
$ mkdir -p site dl tools && cp in.mp4 site/talk.mp4
$ py -m http.server 8790 --bind 127.0.0.1 --directory site > server.log 2>&1 &
$ URL=http://127.0.0.1:8790/talk.mp4
$ curl -sI "$URL" | head -1
HTTP/1.0 200 OK
~~~

- [[--directory site]]: السيرفر بيقدّم ملفات [[site]] بس، مش الفولدر كله. و [[--bind 127.0.0.1]]: الجهاز ده بس يقدر يفتحه، مش أي حد على الشبكة.
- [[> server.log 2>&1 &]]: لوج السيرفر في ملف، و [[&]] بيشغّله في الخلفية فالترمنال يفضل فاضي لأوامرك. [[sleep]] ثواني قليلة قبل أول طلب، لأنه محتاج وقت يفتح الـ port.
- [[curl -sI]]: يطلب الـ headers بس. [[200 OK]] = السيرفر شغال والملف موجود.

**قاعدة الفولدرات:** الأداة في [[tools/]]، والتنزيلات في [[dl/]] لوحدها، والسكربتات بتاعتك بره الاتنين. الملف اللي نزل من النت ميبقاش جنب كود هيتشغّل.

## ٢. الأداة في فولدر لوحده

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ py -m pip install -q --target tools yt-dlp

[notice] A new release of pip is available: 25.3 -> 26.3.1
[notice] To update, run: C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\python.exe -m pip install --upgrade pip
$ ls tools
bin
share
yt_dlp
yt_dlp-2026.12.12.dist-info
$ PYTHONPATH=tools py -m yt_dlp --version
2026.12.12
~~~

- [[--target tools]]: بدل ما pip يحطها في [[site-packages]] بتاع Python الجهاز (اللي كل البرامج بتشوفه)، بيحطها هنا. خلصت؟ [[rm -rf tools]].
- [[PYTHONPATH=tools]]: Python بيضيف [[tools]] لأول قايمة الأماكن اللي بيدوّر فيها على [[import yt_dlp]].
- لو عايز كاش pip نفسه ميكبرش على الجهاز: [[PIP_CACHE_DIR=./pipcache]] قبل الأمر.

## ٣. الفخ: [[-I]] بيشغّل نسخة تانية

القاعدة الكويسة: Python اللي بيقرا ملفات نازلة من النت يشتغل بـ [[-I]] (isolated): مبيقراش [[PYTHONPATH]] ولا الفولدر الحالي، فملف اسمه [[json.py]] في فولدر التنزيلات ميتحمّلش بدل المكتبة. بس شوف:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ PYTHONPATH=tools py -m yt_dlp --version
2026.12.12
$ PYTHONPATH=tools py -I -m yt_dlp --version
2026.10.26
$ py -c "import yt_dlp; print(yt_dlp.__file__)"
C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\yt_dlp\__init__.py
~~~

مفيش خطأ. [[-I]] اتجاهل [[PYTHONPATH]]، ولقى yt-dlp قديم متسطب على الجهاز من زمان، فشغّله. لو مكانش متسطب كان هيقول [[No module named yt_dlp]] وكنت هتاخد بالك. الخطر إنه **موجود**.

الحل لما محتاج الاتنين (عزل + فولدرك):

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ py -I -c "import sys; sys.path.insert(0, 'tools'); import yt_dlp; print(yt_dlp.version.__version__)"
2026.12.12
~~~

[[-I]] شال كل الأماكن «الضمنية»، وانت ضفت فولدرك بإيدك بمسار معروف. وفي حالتنا هنا (yt-dlp بيكتب ملف فيديو ومبيعملوش import) [[PYTHONPATH]] من غير [[-I]] كفاية لو شغّلت الأمر من فولدر مفيهوش ملفات نازلة.

## ٤. قبل التنزيل: الصيغ والبيانات

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ PYTHONPATH=tools py -m yt_dlp -F "$URL"
[generic] Extracting URL: http://127.0.0.1:8790/talk.mp4
[generic] talk: Downloading webpage
[info] Available formats for talk:
ID  EXT RESOLUTION | PROTO | VCODEC  ACODEC
--------------------------------------------
mp4 mp4 unknown    | http  | unknown unknown
$ PYTHONPATH=tools py -m yt_dlp --skip-download --print "%(id)s | %(duration)s | %(ext)s" "$URL"
talk | NA | mp4
~~~

- **[[-F]]:** جدول الصيغ. هنا صيغة واحدة ([[mp4]]) لأنه ملف مباشر. في مواقع الفيديو الكبيرة الجدول طويل: صيغ فيديو بس (video only) بكل مقاس، وصيغ صوت بس، وكل واحدة ليها [[ID]] رقم (مثلًا في يوتيوب [[136]] = فيديو 720p mp4 من غير صوت، حسب وثائق yt-dlp؛ الأرقام بتاعة الموقع مش ثابتة بين المواقع).
- **[[--print]]:** قالب بأسماء الحقول بين [[%(…)s]]. [[NA]] = الحقل مش متاح (السيرفر المحلي مبيقولش المدة). عشان تعرف الحقول المتاحة: [[--dump-json]] بيطبع كل البيانات JSON.

## ٥. التنزيل

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ PYTHONPATH=tools py -m yt_dlp -q --no-playlist -f "b[ext=mp4]" -o "dl/%(format_id)s.%(ext)s" "$URL"; echo "exit=$?"
exit=0
$ ls dl
mp4.mp4
~~~

- [[-f "b[ext=mp4]"]]: [[b]] = best (أحسن صيغة فيها صوت وصورة)، واللي بين الأقواس المربعة فلتر: امتدادها [[mp4]]. لو كتبت [[-f mp4]] بس، yt-dlp بيحذّر:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ PYTHONPATH=tools py -m yt_dlp --no-playlist -f mp4 -o "dl/w.%(ext)s" "$URL" | grep WARNING
WARNING: "-f mp4" selects the best pre-merged mp4 format which is often not what's intended.
         Pre-merged mp4 formats are not available from all sites, or may only be available in lower quality.
         To prioritize the best h264 video and aac audio in an mp4 container, use "-t mp4" instead.
         If you know what you are doing and want a pre-merged mp4 format, use "-f b[ext=mp4]" instead to suppress this warning
$ rm -f dl/w.mp4
~~~

يعني: [[-f mp4]] بيدوّر على ملف mp4 «جاهز» فيه صوت وصورة مع بعض، ومواقع كتير مبتديهوش أو بتديه بجودة أقل. عايز أحسن فيديو h264 وصوت aac في ملف mp4؟ [[-t mp4]]. عايز الملف الجاهز زي هنا؟ [[-f "b[ext=mp4]"]] ومفيش تحذير.
- لصيغة فيديو بس برقمها: [[-f 136]]. لفيديو وصوت منفصلين يتدمجوا: [[-f "136+140"]] (محتاج ffmpeg).
- [[-o "dl/%(format_id)s.%(ext)s"]]: الاسم من البيانات. الافتراضي العنوان وبعده الـ id بين أقواس مربعة، وفيه مسافات وحروف غريبة بتتعبك في الأوامر اللي بعدها.

## ٦. التحليل

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets,r_frame_rate -of compact=p=0 dl/mp4.mp4
r_frame_rate=30/1|nb_read_packets=240
$ ffmpeg -y -v error -ss 3 -i dl/mp4.mp4 -vf "scale=213:-1,tile=6x4" -frames:v 1 run.png
$ ffprobe -v error -show_entries stream=width,height -of csv=p=0 run.png
1278,480
~~~

- [[240]] حزمة على [[30]] في الثانية = ٨ ثواني، حتى لو [[duration]] كانت [[NA]] في yt-dlp.
- [[-ss 3]] قبل [[-i]]: ابدأ من الثانية ٣. ومن غير [[fps]]، [[tile=6x4]] بياخد ٢٤ كادر **ورا بعض** = ٠.٨ ثانية. ده اللي تحتاجه لما تحلل حركة سريعة.
- لصفحة للمقطع كله: [[-vf "fps=RATE,scale=426:-1,tile=4x6"]] (الدرس اللي قبله بيحسب [[RATE]] من المدة).

## ٧. التنضيف

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ kill %1; sleep 2; jobs
[1]+  Terminated                 py -m http.server 8790 --bind 127.0.0.1 --directory site > server.log 2>&1
$ curl -s -o /dev/null -w "%{http_code}\n" "$URL"; echo "exit=$?"
000
exit=7
$ rm -rf tools dl pipcache site
$ ls
in.mp4
run.png
server.log
~~~

- [[kill %1]]: يوقف أول job في الخلفية (السيرفر)، و [[jobs]] بيأكد إنه [[Terminated]].
- [[curl]] بعدها طلّع [[000]] و [[exit=7]] (معرفش يتصل) = مفيش حد بيسمع على الـ port. **اتأكد دايمًا بالطريقة دي**، لأن ده بيحصل:

~~~text اتشغّل فعلًا: تشغيلة تانية من سكربت في Git Bash، والسيرفر اتشغّل بـ cd قبله
$ cd site && py -m http.server 8790 --bind 127.0.0.1 > ../server.log 2>&1 &
$ kill $!; sleep 2
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8790/
200
$ pwsh -NoProfile -c 'Get-NetTCPConnection -LocalPort 8790 -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess }'
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8790/; echo "exit=$?"
000
exit=7
~~~

[[cd site && py … &]]: الـ [[&]] بيبعت **السطر كله** ([[cd]] و [[py]] مع بعض) للخلفية في subshell، فـ [[$!]] رقم الـ subshell مش رقم السيرفر. [[kill]] قتل الـ subshell، والسيرفر فضل يرد [[200]]. وكذلك [[(cd site && py … &)]]: مفيش [[$!]] أصلًا في الشِل بتاعك. عشان كده الدرس بيستخدم [[--directory site]] بدل [[cd]]: أمر واحد في الخلفية، و [[kill %1]] أو [[kill $!]] بيوصلوله هو.

لو فضل يرد، وقّفه بالـ port من PowerShell زي ما في التشغيلة دي: [[Get-NetTCPConnection]] بيلاقي البرنامج اللي فاتح الـ port، و [[Stop-Process]] بيوقفه هو بس.

مفيش حاجة اتسطبت على الجهاز، فمفيش حاجة تتشال من مكان تاني. ([[server.log]] و [[run.png]] فاضلين عشان تشوفهم؛ امسحهم لما تخلص.)

## ٨. حدود

- نزّل اللي من حقك تنزّله: مقطع منشور تحليله مسموح، أو بتاعك. شروط المواقع بتختلف.
- مواقع الفيديو الكبيرة بتغيّر طريقتها كل فترة، و yt-dlp بيتحدّث بسرعة. لو وقع بخطأ غريب: [[py -m pip install --target tools -U yt-dlp]] الأول.`,
          deep: {
            why: R`[[pip install]] العادي بيعدّل Python اللي كل البرامج على الجهاز بتستخدمه، فممكن يكسر أداة تانية محتاجة نسخة تانية من نفس المكتبة، ونسخة الأداة بتفضل على الجهاز بعد ما تخلص. [[--target]] + [[PYTHONPATH]] = الأداة موجودة للأمر ده بس. و [[-I]] بيحميك من ملفات في الفولدر الحالي، بس بنفس الطريقة بيقفل الباب على [[PYTHONPATH]]، فالاتنين لازم يتفهموا مع بعض.`,
            how: R`(١) فولدرات: [[tools]] و [[dl]] والسكربتات بره. (٢) [[pip install --target tools]]. (٣) اتأكد من النسخة: [[PYTHONPATH=tools py -m yt_dlp --version]] = النسخة اللي لسه مسطّبها. (٤) [[-F]] و [[--print]] قبل أي تنزيل. (٥) [[-f]] و [[-o]] بأسماء بسيطة. (٦) [[ffprobe]] و [[ffmpeg]] على الملف. (٧) امسح الفولدرات. ولو هتستخدم [[-I]]: [[sys.path.insert(0, 'tools')]] جوه الكود بدل [[PYTHONPATH]]. وأهم خطوة فيهم التالتة: لو رقم النسخة اللي طلع مش اللي لسه مسطّبها، يبقى فيه نسخة تانية بتتحمّل قبلها، ووقف هنا ودوّر عليها قبل ما تكمّل، لأن كل اللي بعد كده هيتبني على أداة غير اللي فاكرها.`,
            when: R`تحليل حركة أو أداء في مقطع (كادر بكادر)، وأداة CLI مكتوبة بـ Python محتاجها مرة واحدة، وجهاز مش عايز تعدّل فيه حاجة، وCI بيسطّب أداة لخطوة واحدة.`,
            mistakes: R`- [[pip install yt-dlp]] على Python الجهاز وتنساها، وبعد سنة نسخة قديمة بتشتغل بدل الجديدة (زي اللي ظهر هنا).
- [[-I]] مع [[PYTHONPATH]] وتفتكر انت بتشغّل نسختك.
- التنزيل في نفس فولدر السكربتات.
- [[-f mp4]] وتستغرب إن الجودة أقل: دي «أحسن mp4 جاهز» مش «أحسن جودة».`,
          },
          sol: R`اتجرّب على ويندوز من Git Bash: Python 3.14 عن طريق [[py]]، و yt-dlp 2026.12.12 في فولدر المعمل، والمقطع فيديو مولّد بـ [[testsrc2]] على [[py -m http.server]] محلي. أرقام صيغ يوتيوب ([[136]] و [[140]]) من وثائق yt-dlp، مش من تنزيل. مسار نسخة الجهاز اتغيّر اسم المستخدم فيه لـ [[student]].`,
          ref: [
            { t: "pip install (--target)", url: "https://pip.pypa.io/en/stable/cli/pip_install/" },
            { t: "Python command line (-I, PYTHONPATH)", url: "https://docs.python.org/3/using/cmdline.html" },
            { t: "yt-dlp README (format selection, output template)", url: "https://github.com/yt-dlp/yt-dlp#readme" },
            { t: "ffprobe", url: "https://ffmpeg.org/ffprobe.html" },
          ],
          pre: [{ to: "bash/ffmpeg: افحص فيديو من غير ما تتفرج عليه", why: R`صفحة الكادرات وعد الكادرات اللي هنا بيتشرحوا هناك بالتفصيل` }],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: [[PYTHONPATH=tools py -I -m yt_dlp --version]] هيطبع إيه لو yt-dlp **مش** متسطب على الجهاز؟ ولو متسطب نسخة قديمة؟ وبعدين اعرف عندك إيه بـ [[py -c "import yt_dlp; print(yt_dlp.__file__)"]].`, done: R`عرفت إن الأولى خطأ والتانية النسخة القديمة من غير خطأ، وعرفت مكان نسخة جهازك (أو إنها مش موجودة).`, sol: R`**الإجابة:**

- مش متسطب: [[-I]] بيتجاهل [[PYTHONPATH]]، فمش هيلاقي المكتبة ويقول [[No module named yt_dlp]]. نفس الشكل بالظبط لأي مكتبة مش موجودة:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في Git Bash على ويندوز (Python 3.14، yt-dlp 2026.12.12، السيرفر المحلي شغال على talk.mp4؛ مسار الفولدر اتقصّر لـ C:\Users\student\l7)
$ py -I -m no_such_tool_xyz
C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\python.exe: No module named no_such_tool_xyz
~~~

  خطأ واضح، وده الأحسن.
- متسطب قديم: بيطبع رقم النسخة القديمة ويكمّل عادي. ده الخطير.

~~~text اتشغّل فعلًا (نفس التشغيلة، بعد ما grab.sh بتاع التمرين التاني سطّب yt-dlp في tools)
$ py -c "import yt_dlp; print(yt_dlp.__file__)"
C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\Lib\site-packages\yt_dlp\__init__.py
$ PYTHONPATH=tools py -c "import yt_dlp; print(yt_dlp.__file__)"
C:\Users\student\l7\tools\yt_dlp\__init__.py
~~~

- [[__file__]] بيقولك المكتبة اتحمّلت منين فعلًا. اسأله كل ما تشك في النسخة.` },
            { lvl: 'تطبيق', t: R`اكتب [[grab.sh URL]]: بيسطّب yt-dlp في فولدر مؤقت لو مش موجود، ويطبع [[id]] و [[ext]] من غير تنزيل، وينزّل في [[dl/]] باسم [[ID.ext]]، ويطبع عدد الكادرات من ffprobe. جرّبه على السيرفر المحلي.`, done: R`طبع [[talk | mp4]] وبعدين [[dl/talk.mp4]] و [[240]].`, sol: R`~~~bash grab.sh
set -eu
url=$__{1:?usage: grab.sh URL}
[ -d tools/yt_dlp ] || py -m pip install -q --target tools yt-dlp
yt() { PYTHONPATH=tools py -m yt_dlp "$@"; }
yt --skip-download --print "%(id)s | %(ext)s" "$url"
yt -q --no-playlist -f "b[ext=mp4]" -o "dl/%(id)s.%(ext)s" --print after_move:filepath "$url"
f=$(ls -t dl/* | head -1)
ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of default=nw=1:nk=1 "$f"
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة، مرتين ورا بعض)
$ bash grab.sh http://127.0.0.1:8790/talk.mp4

[notice] A new release of pip is available: 25.3 -> 26.3.1
[notice] To update, run: C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\python.exe -m pip install --upgrade pip
talk | mp4
C:\Users\student\l7\dl\talk.mp4
240
$ bash grab.sh http://127.0.0.1:8790/talk.mp4
talk | mp4
C:\Users\student\l7\dl\talk.mp4
240
~~~

- سطر [[test -d tools/yt_dlp]] (مكتوب بالأقواس المربعة): بيسطّب مرة واحدة بس. باين في التشغيلة: أول مرة فيها رسالة pip (السطر الفاضي وسطرين [[notice]] جايين من pip)، والتانية من غيرها.
- التنزيل التاني منزّلش تاني: yt-dlp شاف إن الملف موجود وطبع نفس المسار. ومن غير [[-q]] بيقولها صريحة (اتجرّب بعدها في نفس الفولدر): [[dl\talk.mp4 has already been downloaded]].
- [[yt()]]: function صغيرة عشان [[PYTHONPATH]] متتكررش في كل سطر.
- [[--print after_move:filepath]]: بيطبع المسار الكامل للملف النهائي بعد التنزيل (على ويندوز بـ [[\]]). أنا استخدمت [[ls -t]] بعده كطريقة تانية تجيب أحدث ملف.
- [[nk=1]]: الرقم بس من غير [[nb_read_packets=]].` },
            { lvl: 'تحدي', t: R`مقطع فيه حركة سريعة في الثانية ٣ تقريبًا. طلّع صفحتين: واحدة للمقطع كله (١٦ كادر)، وواحدة لكل كادر من [[2.8]] لحد [[3.6]] ثانية. وقول كل صفحة فيها كام كادر ومقاسها.`, done: R`الأولى [[1280,180]] بـ ١٦ كادر، والتانية ٢٤ كادر [[1278,480]].`, sol: R`~~~text اتشغّل فعلًا (نفس التشغيلة، على الملف اللي grab.sh نزّله)
$ ffmpeg -y -v error -i dl/talk.mp4 -vf "fps=2,scale=160:-1,tile=8x2" -frames:v 1 all.png
$ ffmpeg -y -v error -ss 2.8 -i dl/talk.mp4 -t 0.8 -vf "scale=213:-1,tile=6x4" -frames:v 1 run.png
$ for f in all.png run.png; do echo "$f $(ffprobe -v error -show_entries stream=width,height -of csv=p=0 $f)"; done
all.png 1280,180
run.png 1278,480
~~~

- الأولى: ٨ ثواني × [[fps=2]] = ١٦، في ٨×٢، كل واحد ١٦٠×٩٠.
- التانية: ٠.٨ ثانية × ٣٠ = ٢٤ كادر ورا بعض، في ٦×٤، كل واحد ٢١٣×١٢٠.
- [[-t 0.8]] بيضمن إن الشبكة متتملاش بكادرات من بعد اللحظة اللي عايزها. ولو المقطع ٦٠ كادر في الثانية، نفس الـ [[0.8]] = ٤٨ كادر، فكبّر الشبكة لـ [[8x6]].` },
          ],
        },
        {
          cmd: "ffmpeg مع برنامجك: صور وصوت خام وفريمات في pipe وقص عند السكتات",
          title: "ffmpeg كجزء من برنامج: فيديو ← صور بعدد فريمات ثابت جوه إطار، وصوت ← أرقام float خام على stdout، وبرنامج بيبعت فريمات rawvideo على stdin (وفخ الـ deadlock لو محدش بيقرا الـ stderr)، وقص كلام عند سكتاته بـ silencedetect و afade. ومعاهم «Invalid value NaN for volume» و «width not divisible by 2»",
          learn: R`تستخدم ffmpeg من برنامج مش بإيدك: تطلّع صور بعدد ثابت في الثانية ومقاس جوه إطار من غير ما الصورة تتمط ([[fps]] و [[force_original_aspect_ratio=decrease]])، وتطلّع الصوت أرقام خام على الـ stdout ([[-f f32le -]]) وتتأكد من المدة بعدد البايتات، وتبعت فريمات من برنامجك لـ ffmpeg على الـ stdin ([[-f rawvideo -i -]]) وتعرف ليه البرنامج ممكن يعلّق للأبد لو الـ stderr متقراش، وتلاقي السكتات في تسجيل ([[silencedetect]]) وتقص من غير طقطقة ([[afade]]).`,
          out: R`[[72]] صورة لـ ٣ ثواني × ٢٤، والإطار [[1350,1080]] لصورة ١٠٠٠×٨٠٠. الصوت: [[576000]] بايت = ٣ × ٤٨٠٠٠ × ٤. الفريمات: [[h264,video,64,48,12]] (٦٣×٤٧ اتزوّدت بكسل). الـ stderr المتسابة: البرنامج علّق لحد [[timeout]] والملف [[48]] بايت. السكتات: [[silence_start: 1.002667]] و [[silence_end: 1.514667]].`,
          desc: R`لما برنامج (Python، Node، Rust) محتاج يقرا فيديو أو صوت أو يكتبه، أسهل طريق إنه يشغّل ffmpeg ويكلّمه بالـ pipes بدل مكتبة. أربع حركات بتتكرر:
1. **فيديو ← صور:** [[-vf "fps=24,scale=1920:1080:force_original_aspect_ratio=decrease"]] و [[out/%06d.jpg]]. عدد الصور = المدة × الـ fps.
2. **صوت ← أرقام:** [[-vn -ac 1 -ar 48000 -f f32le -]]: كل ٤ بايت = عينة واحدة (رقم عشري)، على الـ stdout من غير ملف وسيط.
3. **برنامجك ← فيديو:** [[-f rawvideo -pix_fmt rgba -s WxH -r 12 -i -]]: كل فريم بالظبط عرض × طول × ٤ بايت على الـ stdin، وقفل الـ stdin = «خلصت».
4. **قص عند السكتات:** [[silencedetect]] بيطبع أماكن السكوت على الـ stderr، وتقص بينهم بـ [[-ss]] و [[-to]] ومعاهم [[afade]] صغير في الأول والآخر.

والفخ اللي بيوقّف البرامج: لو الـ stderr بتاع ffmpeg راح لـ pipe ومحدش بيقراه، الـ pipe بيتملي، ffmpeg بيقف، وبرنامجك واقف مستنيه. الاتنين مستنيين بعض للأبد.`,
          example: R`ffmpeg -v error -nostdin -y -i in.mp4 -vf "fps=24,scale=1920:1080:force_original_aspect_ratio=decrease" -q:v 3 out/%06d.jpg
ffmpeg -v error -nostdin -i voice.mp3 -vn -ac 1 -ar 48000 -f f32le - | wc -c
ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 63x47 -r 12 -i - -c:v libx264 -crf 18 -pix_fmt yuv420p -vf "pad=ceil(iw/2)*2:ceil(ih/2)*2" -movflags +faststart clip.mp4
ffprobe -v error -count_frames -show_entries stream=codec_name,codec_type,width,height,nb_read_frames -of csv=p=0 clip.mp4
ffmpeg -hide_banner -nostdin -i talk.ogg -af silencedetect=noise=-32dB:d=0.22 -f null - 2>&1 | grep -oE 'silence_(start|end): [0-9.]+'
ffmpeg -v error -nostdin -y -ss 1.514667 -to 2.517333 -i talk.ogg -af "afade=t=in:d=0.02,afade=t=out:st=0.963:d=0.04" part2.wav`,
          lines: [
            R`[[fps=24]]: ٢٤ صورة في الثانية مهما كان الفيديو الأصلي (هنا ٣٠). [[force_original_aspect_ratio=decrease]]: صغّر لحد ما الصورة **تدخل** الإطار من غير ما تتمط. [[-q:v 3]] جودة الـ JPG (٢ أحسن، ٣١ أوحش). [[%06d]] = ترقيم بست خانات من [[000001]]. و [[-nostdin]] عشان ffmpeg ميستناش كيبورد لما برنامج يشغّله.`,
            R`[[-vn]] من غير فيديو، [[-ac 1]] قناة واحدة، [[-ar 48000]] ٤٨ ألف عينة في الثانية، [[-f f32le]] أرقام float 32-bit بترتيب little-endian، و [[-]] = الـ stdout. [[wc -c]] بيعدّ البايتات عشان نتأكد من المدة.`,
            R`[[-f rawvideo -pix_fmt rgba -s 63x47 -r 12 -i -]]: «اللي جاي على الـ stdin فريمات خام، كل بكسل ٤ بايت (أحمر، أخضر، أزرق، شفافية)، ٦٣×٤٧، ١٢ في الثانية». [[pad=ceil(iw/2)*2:ceil(ih/2)*2]] بيزوّد بكسل لو الطول أو العرض فردي، لأن [[yuv420p]] محتاجهم زوجي. [[+faststart]] بيحط الفهرس في أول الملف عشان المتصفح يشغّله قبل ما ينزل كله.`,
            R`[[-count_frames]] بيعدّ الفريمات فعلًا، و [[csv=p=0]] بيطبع القيم مفصولة بفاصلة من غير اسم القسم. والقيم بتطلع بترتيب ffprobe، مش بالترتيب اللي كتبته.`,
            R`[[silencedetect]] بيعتبر أي حاجة أوطى من [[-32dB]] لمدة [[0.22]] ثانية أو أكتر سكوت، وبيطبع البداية والنهاية على الـ stderr (عشان كده [[2>&1]]). [[-f null -]] = حلّل ومتكتبش ملف.`,
            R`قص من نهاية السكتة الأولى لبداية التانية، و [[afade]] بيعلّي الصوت من صفر في أول ٢٠ مللي ثانية ويوطّيه في آخر ٤٠. [[st]] = المدة ناقص ٠.٠٤.`,
          ],
          try: R`اعمل فيديو تجربة ٣ ثواني بـ [[testsrc2]] وطلّع منه صور بـ [[fps=24]]: لازم يطلع [[72]]. وبعدين طلّع صوت [[sine]] ٣ ثواني كـ [[f32le]] وعدّ البايتات: لازم [[576000]].`,
          pre: [{ to: "bash/ffmpeg", why: R`[[-i]] و [[-vf]] و [[-c:v]] و [[testsrc2]] أول مرة` }, { to: "bash/ffmpeg: افحص فيديو من غير ما تتفرج عليه", why: R`[[ffprobe -count_frames]] و [[select]] و [[volumedetect]]` }, { to: "bash/2>&1", why: R`الـ stdout للبيانات والـ stderr للرسايل` }],
          mac: ["both", "ffmpeg من [[brew install ffmpeg]] بنفس الأوامر. و [[wc -c]] على الماك بيحط مسافات قبل الرقم."],
          teach: R`## ١. فيديو ← صور بعدد ثابت ومقاس جوه إطار

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز (ffmpeg 9.0.2 و Node، في فولدر فاضي)
$ ffmpeg -v error -nostdin -y -f lavfi -i "testsrc2=size=1280x720:rate=30:duration=3" -c:v libx264 -pix_fmt yuv420p in.mp4
$ mkdir -p out
$ ffmpeg -v error -nostdin -y -i in.mp4 -vf "fps=24,scale=1920:1080:force_original_aspect_ratio=decrease" -q:v 3 out/%06d.jpg
$ ls out | wc -l; ls out | head -2; ls out | tail -1
72
000001.jpg
000002.jpg
000072.jpg
$ ffprobe -v error -show_entries stream=width,height -of csv=p=0 out/000001.jpg
1920,1080
~~~

- ٣ ثواني × ٢٤ = **٧٢**. ده التأكيد: لو العدد مختلف، المدة أو الـ fps مش زي ما انت فاكر. والفيديو الأصلي كان ٣٠ في الثانية، و [[fps=24]] بيسيب فريمات عشان يوصل لـ ٢٤.
- الترقيم بيبدأ من **1** مش 0. لو برنامجك بيدوّر على [[000000.jpg]] مش هيلاقيه.
- [[1280x720]] بقت [[1920,1080]]: نفس النسبة (16:9)، فكبرت لحد الإطار بالظبط.

والفرق الحقيقي لما النسبة مختلفة (صورة ١٠٠٠×٨٠٠):

~~~text اتشغّل فعلًا (تشغيلة تانية بعدها في نفس الفولدر): صورة ١٠٠٠×٨٠٠
$ ffmpeg -v error -nostdin -y -f lavfi -i "testsrc2=size=1000x800" -frames:v 1 photo.png
$ ffmpeg -v error -nostdin -y -i photo.png -vf "scale=1920:1080:force_original_aspect_ratio=decrease" fit.png; ffprobe -v error -show_entries stream=width,height -of csv=p=0 fit.png
1350,1080
$ ffmpeg -v error -nostdin -y -i photo.png -vf "scale=1920:1080" stretch.png; ffprobe -v error -show_entries stream=width,height -of csv=p=0 stretch.png
1920,1080
$ ffmpeg -v error -nostdin -y -i photo.png -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" boxed.png; ffprobe -v error -show_entries stream=width,height -of csv=p=0 boxed.png
1920,1080
~~~

[[decrease]] صغّر/كبّر لحد ما الطول بقى ١٠٨٠ والعرض ١٣٥٠ (نفس نسبة ١٠٠٠:٨٠٠)، فالصورة جوه الإطار من غير تشويه. ولو محتاج المقاس ١٩٢٠×١٠٨٠ بالظبط، زوّد [[pad=1920:1080:(ow-iw)/2:(oh-ih)/2]] بعدها (شرايط سودا على الجنبين).

صورة واحدة بس (غلاف مثلًا): [[-frames:v 1]] من غير [[fps]].

## ٢. صوت ← أرقام خام على الـ stdout

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -v error -nostdin -y -f lavfi -i "sine=frequency=220:sample_rate=44100:duration=3" -c:a libmp3lame -q:a 2 voice.mp3
$ ffmpeg -v error -nostdin -i voice.mp3 -vn -ac 1 -ar 48000 -f f32le - | wc -c
576000
~~~

**التأكيد بالحساب:** ٣ ثواني × ٤٨٠٠٠ عينة × ٤ بايت = ٥٧٦٠٠٠. الصوت الأصلي ٤٤١٠٠، و [[-ar 48000]] حوّله.

أي برنامج يقدر يقرا البايتات دي كأرقام. ده برنامج Node صغير بيقرا من الـ stdin ويطبع أعلى قيمة في كل فترة:

~~~js peaks.js
// read raw f32le mono 48 kHz from stdin, print the peak of every N seconds (default 0.5)
const chunks = []; process.stdin.on('data', d => chunks.push(d)).on('end', () => {
  const b = Buffer.concat(chunks), n = b.length / 4, per = +(process.argv[2] || 0.5) * 48000, out = [];
  for (let s = 0; s < n; s += per) { let m = 0; for (let i = s; i < Math.min(n, s + per); i++) m = Math.max(m, Math.abs(b.readFloatLE(i * 4))); out.push(m.toFixed(3)); }
  console.log($__bt$__{n} samples = $__{(n / 48000).toFixed(3)} s; peaks: $__{out.join(' ')}$__bt);
});
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -v error -nostdin -f lavfi -i "sine=frequency=220:sample_rate=44100:duration=3" -ac 1 -ar 48000 -f f32le - | node peaks.js
144000 samples = 3.000 s; peaks: 0.125 0.125 0.125 0.125 0.125 0.125
~~~

- [[readFloatLE(i * 4)]]: العينة رقم [[i]] تبدأ عند البايت [[i × 4]]، و LE = little-endian (نفس [[f32le]]).
- [[0.125]] = ١/٨. صوت [[sine]] الافتراضي واطي (أعلى قيمة ممكنة ١). لو رسمت الموجة دي على مقياس من -١ لـ ١ هتطلع شبه خط. ظبّط الرسمة على أعلى قيمة فعلية، أو زوّد [[volume=8]].

### صوت بيعلى وبيوطى (زي الكلام) وفخ NaN

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -v error -nostdin -f lavfi -i "sine=frequency=220:sample_rate=44100:duration=3" -af "volume='0.1+0.9*abs(sin(2*PI*0.5*t))'" -ac 1 -ar 48000 -f f32le - | node peaks.js
[Parsed_volume_0 @ 0000014df49f1280] Invalid value NaN for volume
[Parsed_volume_0 @ 0000014df49f1280] Failed to configure output pad on Parsed_volume_0
[af#0:0 @ 0000014df49d9a00] Error reinitializing filters!
[af#0:0 @ 0000014df49d9a00] Task finished with error code: -22 (Invalid argument)
[af#0:0 @ 0000014df49d9a00] Terminating thread with return code -22 (Invalid argument)
[aost#0:0/pcm_f32le @ 0000014df49d9340] [enc:pcm_f32le @ 0000014df49a7400] Could not open encoder before EOF
[aost#0:0/pcm_f32le @ 0000014df49d9340] Task finished with error code: -22 (Invalid argument)
[aost#0:0/pcm_f32le @ 0000014df49d9340] Terminating thread with return code -22 (Invalid argument)
[out#0/f32le @ 0000014df4930b00] Nothing was written into output file, because at least one of its streams received no packets.
0 samples = 0.000 s; peaks: 
~~~

فلتر [[volume]] بيحسب الـ expression **مرة واحدة** وقت التجهيز (ده الافتراضي [[eval=once]])، ووقتها [[t]] (الوقت) لسه مالوش قيمة = [[NaN]]. عشان يتحسب لكل frame:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -v error -nostdin -f lavfi -i "sine=frequency=220:sample_rate=44100:duration=1" -af "volume='0.1+0.9*abs(sin(2*PI*0.5*t))':eval=frame" -ac 1 -ar 48000 -f f32le - | node peaks.js 0.1
48000 samples = 1.000 s; peaks: 0.045 0.074 0.099 0.119 0.125 0.125 0.121 0.104 0.082 0.053
~~~

طلع ونزل زي جملة. ولاحظ إن الـ pipe كمّل و [[node]] طبع [[0 samples]] لما ffmpeg فشل: برنامجك لازم يتأكد إن البايتات مش صفر (أو يشوف رقم خروج ffmpeg)، مش يكمّل بصوت فاضي.

## ٣. برنامجك ← فيديو: فريمات خام على الـ stdin

~~~js frames.js
// draws W x H RGBA frames (a square moving right) and pipes them into ffmpeg's stdin
// node frames.js <out.mp4> <stderr: file|pipe-unread> [frames]
const { spawn } = require('child_process'), fs = require('fs');
const [out, mode = 'file'] = process.argv.slice(2), W = 63, H = 47, N = +(process.argv[4] || 12);
const err = mode === 'file' ? fs.openSync('ffmpeg.log', 'w') : 'pipe';
const ff = spawn('ffmpeg', ['-y', '-loglevel', mode === 'file' ? 'error' : 'debug',
  '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', $__bt$__{W}x$__{H}$__bt, '-r', '12', '-i', '-',
  '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p',
  '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2', '-movflags', '+faststart', out],
  { stdio: ['pipe', 'ignore', err] });
for (let f = 0; f < N; f++) {
  const px = Buffer.alloc(W * H * 4, 255);                    // white, opaque
  for (let y = 10; y < 30; y++) for (let x = (f * 4) % 51; x < (f * 4) % 51 + 12; x++) {
    const i = (y * W + x) * 4; px[i] = 220; px[i + 1] = 40; px[i + 2] = 40;  // red square
  }
  ff.stdin.write(px);                                        // exactly W*H*4 bytes per frame
}
ff.stdin.on('error', e => console.log('stdin:', e.code));
ff.stdin.end();                                              // EOF = "no more frames", ffmpeg finishes the file
ff.on('exit', code => console.log($__btffmpeg exit $__{code}, wrote $__{N} frames of $__{W * H * 4} bytes$__bt));
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ node frames.js clip.mp4 file
ffmpeg exit 0, wrote 12 frames of 11844 bytes
$ ffprobe -v error -count_frames -show_entries stream=codec_name,codec_type,width,height,nb_read_frames -of csv=p=0 clip.mp4
h264,video,64,48,12
~~~

- كل فريم = ٦٣ × ٤٧ × ٤ = **١١٨٤٤** بايت بالظبط. بايت زيادة أو ناقص، وكل الفريمات اللي بعده هتتزحلق وتطلع ألوان مكسّرة.
- [[stdio: ['pipe', 'ignore', err]]]: الـ stdin pipe (هنكتب فيه)، والـ stdout متجاهل (ffmpeg بيكتب في ملف)، والـ stderr لملف [[ffmpeg.log]].
- [[ff.stdin.end()]]: قفل الـ stdin = «مفيش فريمات تاني». من غيره ffmpeg هيفضل مستني، والملف عمره ما هيتقفل.
- [[64,48]]: الـ [[pad]] زوّد بكسل لكل بُعد. ومن غيره:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ head -c $((63*47*4*2)) /dev/zero | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 63x47 -r 12 -i - -c:v libx264 -pix_fmt yuv420p odd.mp4
[libx264 @ 0000014f7b773380] width not divisible by 2 (63x47)
[vost#0:0/libx264 @ 0000014f7b773140] [enc:libx264 @ 0000014f7b75be80] Error while opening encoder - maybe incorrect parameters such as bit_rate, rate, width or height.
[vf#0:0 @ 0000014f7b773dc0] Error sending frames to consumers: Generic error in an external library
[vf#0:0 @ 0000014f7b773dc0] Task finished with error code: -542398533 (Generic error in an external library)
[vf#0:0 @ 0000014f7b773dc0] Terminating thread with return code -542398533 (Generic error in an external library)
[vost#0:0/libx264 @ 0000014f7b773140] [enc:libx264 @ 0000014f7b75be80] Could not open encoder before EOF
[vost#0:0/libx264 @ 0000014f7b773140] Task finished with error code: -22 (Invalid argument)
[vost#0:0/libx264 @ 0000014f7b773140] Terminating thread with return code -22 (Invalid argument)
[out#0/mp4 @ 0000014f7b6e1340] Nothing was written into output file, because at least one of its streams received no packets.
~~~

**فخ ترتيب ffprobe:** طلبت الحقول بالعكس:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffprobe -v error -count_frames -show_entries stream=nb_read_frames,height,width,codec_type,codec_name -of csv=p=0 clip.mp4
h264,video,64,48,12
~~~

نفس الترتيب. ffprobe بيطبع الحقول بترتيبه هو، مش بترتيبك. اختبار بيقارن [[12,48,64,…]] هيفشل. لو برنامجك بيقرا القيم، استخدم [[-of default=nw=1]] ([[width=64]] سطر لكل حقل) أو [[-of json]] واقرا بالاسم.

### فخ الـ deadlock: الـ stderr اللي محدش بيقراه

نفس البرنامج بـ [[pipe-unread]]: الـ stderr بقى pipe، وffmpeg بيكتب لوج كتير ([[debug]])، والبرنامج مبيقراهوش:

~~~text اتشغّل فعلًا (نفس التشغيلة، وبعدها wc -c على الملف)
$ time (timeout 15 node frames.js stuck.mp4 pipe-unread 600; echo "exit=$?")
stdin: EOF
ffmpeg exit 143, wrote 600 frames of 11844 bytes
exit=124

real	0m15.106s
user	0m0.045s
sys	0m0.015s
$ wc -c < stuck.mp4
48
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة): نفس الـ 600 فريم والـ stderr لملف
$ time (node frames.js big.mp4 file 600)
ffmpeg exit 0, wrote 600 frames of 11844 bytes

real	0m0.197s
user	0m0.015s
sys	0m0.000s
~~~

اللي حصل:

1. الـ pipe ليه مساحة صغيرة في نظام التشغيل (عشرات الكيلوبايت).
2. ffmpeg بيكتب لوج على الـ stderr، والمساحة اتملت، فـ ffmpeg **وقف** عند الكتابة مستني حد يقرا.
3. ffmpeg واقف = مبيقراش الـ stdin. وبرنامجك مستني ffmpeg يخلص.
4. محدش هيتحرك. فضل واقف لحد ما [[timeout]] قتله بعد ١٥ ثانية ([[exit=124]])، والملف [[48]] بايت بس (header من غير فيديو).

في Node الكتابة async فالبرنامج نفسه مبيتجمدش، بس بيفضل عايش للأبد. في Python بـ [[proc.stdin.write]] عادي البرنامج نفسه بيقف على السطر ده.

**الحل:** الـ stderr يروح لملف (زي [[mode=file]])، أو [[DEVNULL]] مع [[-v error]]، أو thread/event بيقراه طول الوقت. وفي Python: [[proc.communicate()]] بيقرا الاتنين مع بعض.

### تراك صوت من ملف خام

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -v error -nostdin -f lavfi -i "sine=frequency=440:duration=1" -ac 1 -ar 48000 -f f32le - > sound.f32
$ ffmpeg -v error -nostdin -y -i clip.mp4 -f f32le -ar 48000 -ac 1 -i sound.f32 -map 0:v -map 1:a -c:v copy -c:a aac -shortest withsound.mp4
$ ffprobe -v error -show_entries stream=codec_type,codec_name -of csv=p=0 withsound.mp4
h264,video
aac,audio
~~~

الملف الخام مالوش header، فلازم تقول لـ ffmpeg شكله **قبل** [[-i]] بتاعه ([[-f f32le -ar 48000 -ac 1]]). من غيرهم:

~~~text اتشغّل فعلًا (نفس التشغيلة): نفس الأمر من غير -f f32le -ar 48000 -ac 1
$ ffmpeg -v error -nostdin -y -i clip.mp4 -i sound.f32 -map 0:v -map 1:a -c:v copy -c:a aac -shortest bad.mp4
[in#1 @ 000001f7767acc00] Error opening input: Invalid data found when processing input
Error opening input file sound.f32.
Error opening input files: Invalid data found when processing input
~~~

و [[-map 0:v -map 1:a]] = الفيديو من أول ملف والصوت من التاني.

## ٤. قص كلام عند السكتات

تسجيل معمل: نغمة ٤ ثواني، فيها سكوت من ١.٠ لـ ١.٥ ومن ٢.٥ لـ ٣.٠:

~~~text اتشغّل فعلًا (نفس التشغيلة، وبعدها نفس الأمر بـ 2>/dev/null)
$ ffmpeg -v error -nostdin -y -f lavfi -i "sine=frequency=300:sample_rate=48000:duration=4" -af "volume=0:enable='between(t,1.0,1.5)+between(t,2.5,3.0)'" -c:a libopus talk.ogg
$ ffmpeg -hide_banner -nostdin -i talk.ogg -af silencedetect=noise=-32dB:d=0.22 -f null - 2>&1 | grep silencedetect
[Parsed_silencedetect_0 @ 00000287d67f9a80] silence_start: 1.002667
[Parsed_silencedetect_0 @ 00000287d67f9a80] silence_end: 1.514667 | silence_duration: 0.512
[Parsed_silencedetect_0 @ 00000287d67f9a80] silence_start: 2.517333
[Parsed_silencedetect_0 @ 00000287d67f9a80] silence_end: 3.008 | silence_duration: 0.490667
$ ffmpeg -hide_banner -nostdin -i talk.ogg -af silencedetect=noise=-32dB:d=0.22 -f null - 2>/dev/null | wc -c
0
~~~

- [[noise=-32dB]]: أوطى من كده = سكوت. تسجيل فيه دوشة خلفية محتاج رقم أعلى (-25dB مثلًا). جرّب على عينة.
- [[d=0.22]]: أقل مدة تتحسب سكتة. أقل من كده بيقطع الكلمات في النص (الوقفة بين حرفين).
- الناتج على الـ **stderr**: [[2>/dev/null | wc -c]] طلّع [[0]]. برنامجك يقرا الـ stderr، مش الـ stdout.

القيم بس، كل سكتة في سطر:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ffmpeg -hide_banner -nostdin -i talk.ogg -af silencedetect=noise=-32dB:d=0.22 -f null - 2>&1 | grep -oE 'silence_(start|end): [0-9.]+' | paste - -
silence_start: 1.002667	silence_end: 1.514667
silence_start: 2.517333	silence_end: 3.008
~~~

الجملة التانية = من [[1.514667]] (آخر السكتة الأولى) لـ [[2.517333]] (أول التانية):

~~~text اتشغّل فعلًا (نفس التشغيلة، وبعدها echo للقيم المحسوبة)
$ s=1.514667 e=2.517333; d=$(node -p "($e-$s).toFixed(3)"); st=$(node -p "($d-0.04).toFixed(3)")
$ ffmpeg -v error -nostdin -y -ss $s -to $e -i talk.ogg -af "afade=t=in:d=0.02,afade=t=out:st=$st:d=0.04" part2.wav
$ ffmpeg -v error -nostdin -y -ss $s -to $e -i talk.ogg part2-raw.wav
$ s=1.514667 e=2.517333; d=$(node -p "($e-$s).toFixed(3)"); st=$(node -p "($d-0.04).toFixed(3)"); echo "d=$d st=$st"
d=1.003 st=0.963
~~~

~~~text اتشغّل فعلًا (تشغيلة تانية بعدها في نفس الفولدر): أعلى قيمة في كل ١٠ مللي ثانية، أول ٣
$ ffprobe -v error -show_entries stream=sample_rate,channels -of csv=p=0 part2.wav
48000,1
$ for f in part2-raw.wav part2.wav; do printf "%-14s" $f; ffmpeg -v error -nostdin -i $f -f f32le - | node peaks.js 0.01 | cut -d" " -f7-9; done
part2-raw.wav 0.126 0.127 0.126
part2.wav     0.060 0.122 0.126
~~~

من غير [[afade]] الصوت بيبدأ من [[0.126]] فجأة: السماعة بتنط من صفر لقيمة عالية في عينة واحدة = **طقطقة**. مع [[afade]] أول ١٠ مللي ثانية [[0.060]] (لسه طالع). و [[-ss]] قبل [[-i]] بيخلّي وقت الملف الخارج يبدأ من صفر، فـ [[st]] محسوب من أول القطعة ([[d - 0.04]] = [[0.963]]) مش من أول التسجيل.

## ٥. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تحفظ كل حاجة في ملفات وسيطة وتقراها | بيشتغل، بس أبطأ وبيملا الديسك (فيديو خام = ميجات لكل فريم). الـ pipe مباشر |
| [[stderr=PIPE]] ومتقراهوش | الـ deadlock اللي فوق |
| تثق في الـ fps اللي في الملف | [[fps=24]] صريح، وعدّ الصور بعدها |
| [[scale=1920:1080]] لوحده | بيمط الصورة لو النسبة مختلفة |
| تقص من غير fade | طقطقة في أول وآخر كل مقطع |`,
          deep: {
            why: R`ffmpeg بيعرف كل الصيغ، وبرنامجك عايز حاجة واحدة بسيطة: بكسلات أو أرقام صوت. الـ pipes بتخلي ffmpeg يعمل الجزء الصعب (فك وضغط)، وبرنامجك يتعامل مع بايتات بشكل ثابت ومعروف ([[rgba]]، [[f32le]]). والثمن إنك مسؤول عن الحجم بالظبط (بايتات الفريم)، وعن قراية الـ stderr، وعن قفل الـ stdin.`,
            how: R`(١) دايمًا [[-nostdin]] (لو مش بتبعت على الـ stdin) و [[-v error]]. (٢) صور: [[fps]] ثم [[scale=…:force_original_aspect_ratio=decrease]]، والتأكيد العدد = المدة × fps. (٣) صوت: [[-f f32le -ac 1 -ar 48000 -]]، والتأكيد بايتات ÷ ٤ ÷ ٤٨٠٠٠ = المدة. (٤) فريمات: [[-f rawvideo -pix_fmt rgba -s WxH -r FPS -i -]] و [[pad]] للزوجي، والـ stderr لملف، و [[end()]] في الآخر، والتأكيد [[ffprobe -count_frames]]. (٥) سكتات: [[silencedetect]] من الـ stderr، وقص بـ [[afade]].`,
            when: R`برنامج بيصدّر رسوم متحركة كفيديو، أو بيرسم موجة الصوت، أو بيحلل كلام (تقطيع تسجيل لجمل)، أو بيعمل صور مصغّرة لفيديوهات، أو أداة بتجهّز فيديو لموقع بعدد كادرات ثابت.`,
            mistakes: R`- [[stderr=PIPE]] من غير ما تقراه.
- فريم حجمه غلط ببايت.
- طول أو عرض فردي مع [[yuv420p]].
- تنسى [[-f f32le -ar -ac]] قبل [[-i]] الملف الخام.
- [[volume='…t…']] من غير [[eval=frame]].
- تقرا [[silencedetect]] من الـ stdout.
- تقارن ناتج [[ffprobe csv]] بترتيب الحقول اللي كتبتها.
- ترقيم الصور تفتكره من صفر.`,
          },
          sol: R`اتجرّب بـ ffmpeg 9.0.2 (Gyan build) و Node 24 على ويندوز من Git Bash، على فيديو وصوت متولّدين ([[testsrc2]] و [[sine]]). الـ deadlock اتعاد بـ [[-loglevel debug]] و ٦٠٠ فريم وقفه [[timeout 15]]. سلوك Python ([[communicate]]) من وثائق [[subprocess]].`,
          ref: [
            { t: "ffmpeg: scale (force_original_aspect_ratio), fps, pad", url: "https://ffmpeg.org/ffmpeg-filters.html#scale-1" },
            { t: "ffmpeg: volume (eval)", url: "https://ffmpeg.org/ffmpeg-filters.html#volume" },
            { t: "ffmpeg: silencedetect, afade", url: "https://ffmpeg.org/ffmpeg-filters.html#silencedetect" },
            { t: "ffmpeg formats: rawvideo, f32le (raw PCM)", url: "https://ffmpeg.org/ffmpeg-formats.html#rawvideo" },
            { t: "ffprobe (-count_frames, -show_entries, -of)", url: "https://ffmpeg.org/ffprobe.html" },
            { t: "Python subprocess: communicate() and deadlocks", url: "https://docs.python.org/3/library/subprocess.html#subprocess.Popen.communicate" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**احسب قبل ما تشغّل:** فيديو مدته ٢.٥ ثانية، وطلّعت منه صور بـ [[fps=12]]: كام صورة؟ وصوت ٢.٥ ثانية بـ [[-ac 2 -ar 44100 -f s16le]] (عينات 16-bit، قناتين): كام بايت؟ وبعدين شغّل الاتنين واتأكد.`, done: R`توقعت [[30]] صورة و [[441000]] بايت، والتشغيل طلّع نفس الأرقام.`, sol: R`**الحساب:** ٢.٥ × ١٢ = **٣٠** صورة. والصوت: ٢.٥ × ٤٤١٠٠ عينة × ٢ قناة × ٢ بايت = **٤٤١٠٠٠** بايت.

~~~bash
ffmpeg -v error -nostdin -y -f lavfi -i "testsrc2=size=320x240:rate=30:duration=2.5" -c:v libx264 -pix_fmt yuv420p short.mp4
mkdir -p f12 && ffmpeg -v error -nostdin -y -i short.mp4 -vf fps=12 f12/%04d.png && ls f12 | wc -l
ffmpeg -v error -nostdin -f lavfi -i "sine=frequency=330:duration=2.5" -ac 2 -ar 44100 -f s16le - | wc -c
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل التمارين في Git Bash على ويندوز (ffmpeg 9.0.2 و Node، في فولدر الدرس اللي فيه talk.ogg و peaks.js)
30
441000
~~~

- [[s16le]]: كل عينة ٢ بايت (رقم صحيح)، مش ٤ زي [[f32le]].
- مع قناتين العينات بتتداخل: يسار، يمين، يسار، يمين. برنامجك لازم يعرف ده وهو بيقرا.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** السكربت ده المفروض يقص الجملة التانية من [[talk.ogg]] ويطلع ملف فيه صوت، بس الملف بيطلع فيه طقطقة في الآخر، والـ fade out مش بيبان. لاقي الغلط وصلّحه: [[ffmpeg -v error -y -ss 1.514667 -to 2.517333 -i talk.ogg -af "afade=t=in:d=0.02,afade=t=out:st=2.477:d=0.04" bad.wav]]`, done: R`آخر ١٠ مللي ثانية في الملف المصلّح قيمتها صغيرة (بيوطى)، مش [[0.125]].`, sol: R`**الغلط:** [[st=2.477]] محسوب من أول **التسجيل** (2.517 - 0.04). بس [[-ss]] قبل [[-i]] بيخلّي وقت القطعة يبدأ من صفر، والقطعة كلها ١.٠٠٣ ثانية، فـ [[st=2.477]] بعد آخرها: الـ fade عمره ما بيبدأ.

~~~bash
for f in bad fixed; do
  st=$([ $f = bad ] && echo 2.477 || echo 0.963)
  ffmpeg -v error -nostdin -y -ss 1.514667 -to 2.517333 -i talk.ogg -af "afade=t=in:d=0.02,afade=t=out:st=$st:d=0.04" $f.wav
  printf '%-6s last 3 x 10ms: ' $f; ffmpeg -v error -nostdin -i $f.wav -ac 1 -ar 48000 -f f32le - | node peaks.js 0.01 | grep -oE '[0-9.]+ [0-9.]+ [0-9.]+$'
done
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
bad    last 3 x 10ms: 0.125 0.125 0.126
fixed  last 3 x 10ms: 0.068 0.037 0.006
~~~

- [[st]] = مدة القطعة ([[e - s]]) ناقص مدة الـ fade، مش وقت النهاية في التسجيل الأصلي.
- البديل اللي ميحتاجش حساب: [[areverse,afade=t=in:d=0.04,areverse]] (اقلب، اعمل fade in، اقلب تاني)، بس ده بيحمّل الصوت كله في الذاكرة.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[split-talk.sh]] بياخد ملف صوت، ويلاقي السكتات، ويقص كل جملة بين سكتتين لملف [[part-01.wav]] و [[part-02.wav]] … بـ fade في الأول والآخر، ويطبع مدة كل جزء. (الجملة الأولى من صفر لأول سكتة، والأخيرة من آخر سكتة لنهاية الملف.) جرّبه على [[talk.ogg]].`, done: R`٣ ملفات، مدتهم تقريبًا [[1.003]] و [[1.003]] و [[0.992]].`, sol: R`~~~bash split-talk.sh
in=$1
end=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
marks=$(ffmpeg -hide_banner -nostdin -i "$in" -af silencedetect=noise=-32dB:d=0.22 -f null - 2>&1 |
        grep -oE 'silence_(start|end): [0-9.]+' | awk '{print $2}')
set -- 0 $marks $end                       # cut points: 0, start1, end1, start2, end2, ..., END
i=0
while [ $# -ge 2 ]; do
  s=$1 e=$2; shift 2; i=$((i + 1))
  d=$(node -p "($e-$s).toFixed(3)"); st=$(node -p "Math.max(0,$d-0.04).toFixed(3)")
  out=$(printf 'part-%02d.wav' $i)
  ffmpeg -v error -nostdin -y -ss "$s" -to "$e" -i "$in" -af "afade=t=in:d=0.02,afade=t=out:st=$st:d=0.04" "$out"
  echo "$out $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")"
done
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة): bash split-talk.sh talk.ogg
part-01.wav 1.002667
part-02.wav 1.002667
part-03.wav 0.992000
~~~

- الفكرة: النقط [[0, start1, end1, start2, end2, END]]. كل زوج متتالي بعد الأول (0 مع start1، و end1 مع start2، و end2 مع END) = جملة.
- [[set --]] بيحط النقط في [[$1 $2 …]]، و [[shift 2]] بيمشي زوج زوج.
- [[Math.max(0, …)]]: جملة أقصر من ٤٠ مللي ثانية متطلعش [[st]] بالسالب.
- لو الملف بيبدأ بسكتة، أول زوج هيطلع جزء سكوت قصير. سكربت حقيقي يتخطى الأجزاء اللي أقصر من حد معين.` },
          ],
        },
      ]
    }
]);
